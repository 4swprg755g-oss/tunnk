// All client timestamps and counters are advisory. Only the server clock
// and a single conditional SQL write can grant an export.
const json=(v,status=200)=>Response.json(v,{status,headers:{
 'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'
}})
const error=(status,message)=>json({message},status)
const encoder=new TextEncoder()
const digest=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(s)))
const hex=a=>Array.from(a,n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()
const validID=s=>typeof s==='string'&&/^[0-9A-F]{20}$/.test(s)
const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max
const features=new Set(['home','avatar','body','wifi','settings','import','compare','history','profiles','peers','target','music','video','wallpaper','resources','glb','weather','vpn','measure',
 ...[1,2,11,12,14,15,16,17,20,21,22,23].map(n=>'preset.'+n)])
const validLocks=v=>Array.isArray(v)&&v.length<=features.size&&new Set(v).size===v.length&&v.every(s=>features.has(s))
const adminDevice=d=>{
 if(!d)return null
 const {undo_state,...fields}=d
 const old=JSON.parse(undo_state||'{}')
 return {...fields,locks:JSON.parse(d.locks),...(old.revision===d.revision&&old.until?{undo_until:old.until,undo_mode:old.mode,undo_expires:old.expires,undo_quota:old.quota}:{})}
}
// Random initial versions prevent a stale editor from changing a re-enrolled device.
const initialRevision=()=>1+crypto.getRandomValues(new Uint32Array(1))[0]%1000000000
const nicknameOf=value=>{
 if(typeof value!=='string'||/[\p{Cc}\p{Zl}\p{Zp}\u202A-\u202E\u2066-\u2069]/u.test(value))return null
 const name=value.normalize('NFC').trim()
 return [...name].length<=60?name:null
}
const serviceFields='revision,paused,waiting,notice,update_url,default_create,default_export,background,avatar,min_build,file_policy'
const serviceDefault={min_build:0,revision:0,paused:0,waiting:0,notice:'',update_url:'',default_create:0,default_export:0,background:''}
const getService=async(db,all=false)=>{
 const result=await db.prepare('SELECT '+serviceFields+(all?',files':'')+' FROM service WHERE id=1').first()
 // Keep the optional format marker out of the public array dictionary.
 const policy=JSON.parse(result?.file_policy??'{}')
 const {_layout,...avatar}=JSON.parse(result?.avatar??'{}')
 const magic_layout=avatar['20'] && _layout===136 ? 136:135
 const {file_policy,files,...service}=result||serviceDefault
 return {...service,avatar,magic_layout,download_limit:-1,create_locked:false,catalog_locked:false,
  maintenance_theme:'stars',locked_files:[],...policy,...(all?{files:JSON.parse(files??'[]')}:{})}
}
// Per-device caps intersect the assigned grant. They never confer permission.
function quotaFor(d,s,state){
 const base=(!d||d.mode==='pending')?(state==='active'&&s.default_export?-1:0):d.quota
 return s.download_limit<0?base:base<0?s.download_limit:Math.min(s.download_limit,base)
}
const grants=(d,s,now)=>{
 if(d?.banned)return 'banned'
 if(s.paused)return 'paused'
 if(!inHours(d?.hours,now))return 'waiting'
 if(!d||d.mode==='pending'){
  if(s.waiting)return 'waiting'
  return s.default_create||s.default_export?'active':'pending'
 }
 if(d.expires>0&&d.expires<=now)return 'expired'
 return d.mode==='full'?'active':d.mode
}
// Remote configuration is a bounded table of Float32 values only. The
// client owns all bone selection, structure checks and transformation logic.
function cleanAvatar(input,layout){
 if(!input||typeof input!=='object'||Array.isArray(input))return null
 const output={}
 for(const [key,rows] of Object.entries(input)){
  if(!features.has('preset.'+key)||!Array.isArray(rows))return null
  const pose=['1','12','21'].includes(key)
  if(rows.length!==(pose?1:2))return null
  output[key]=[]
  for(const row of rows){
   if(!Array.isArray(row)||row.length!==(pose?4:10))return null
   if(row.some((v,i)=>!Number.isFinite(v)||Math.abs(v)>(pose?[80,45,55,85][i]:(key==='20'&&layout===136&&i===8?14:10))||
     (v!==0&&Math.fround(v)===0)||(!pose&&i>=7&&v<.1)))return null
   const f=row.map(Math.fround)
   if(!pose&&f.slice(3,7).every(x=>x===0))return null
   output[key].push(f)
  }
 }
 return output
}
const validFiles=files=>{
 if(!Array.isArray(files)||files.length>8)return false
 const names=new Set()
 for(const f of files){
  if(!f||typeof f.name!=='string'||!/^[\p{L}\p{N}_ -]{1,60}\.(txt|json|csv)$/iu.test(f.name)||names.has(f.name.toLowerCase()))return false
  names.add(f.name.toLowerCase())
  if(typeof f.text!=='string'||f.text.includes('\0')||encoder.encode(f.text).length>49152)return false
  if(/\.json$/i.test(f.name)){try{JSON.parse(f.text)}catch{return false}}
 }
 return encoder.encode(JSON.stringify(files)).length<=262144
}
const safeLink=s=>{
 if(s==='')return true
 if(typeof s!=='string'||s.length>500)return false
 try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&u.hostname.length>0}catch{return false}
}
const conflict=()=>error(409,'Dữ liệu đã thay đổi. Tải lại trước khi lưu.')
async function bodyOf(req,max){
 if(!req.headers.get('content-type')?.startsWith('application/json')||Number(req.headers.get('content-length'))>max)return null
 try{
  const reader=req.body?.getReader()
  if(!reader)return null
  const dec=new TextDecoder()
  let n=0,s=''
  for(;;){
   const {done,value}=await reader.read()
   if(done)break
   n+=value.byteLength
   if(n>max){await reader.cancel();return null}
   s+=dec.decode(value,{stream:true})
  }
  const b=JSON.parse(s+dec.decode())
  return b&&typeof b==='object'&&!Array.isArray(b)?b:null
 }catch{return null}
}
// Activity is limited to the newest 100 entries for a registered device.
// Authentication secrets, personal notices and file contents never enter the log.
async function recordEvents(db,ids,now,action){
 if(!ids.length)return
 const input=JSON.stringify(ids)
 await db.batch([
  db.prepare('INSERT INTO activity(device,at,action) SELECT id,?,? FROM devices WHERE id IN (SELECT value FROM json_each(?))').bind(now,action,input),
  db.prepare('DELETE FROM activity WHERE seq IN (SELECT seq FROM (SELECT seq,row_number() OVER(PARTITION BY device ORDER BY seq DESC) n FROM activity WHERE device IN (SELECT value FROM json_each(?))) WHERE n>100)').bind(input)
 ])
}
async function audit(db,ids,now,action){
 try{await recordEvents(db,ids,now,action)}catch{console.warn('Activity log unavailable')}
}
const tokens=()=>hex(crypto.getRandomValues(new Uint8Array(16)))
const vfields='cohort,stack,id,suffix,issued,deadline,duration,quota,can_create,redeemed,owner,revoked'
async function redeem(db,raw,id,now,build){
 if(typeof raw!=='string')return false
 const code=raw.toUpperCase().replace(/[-\s]/g,'')
 if(!/^[A-F0-9]{32}$/.test(code))return false
 const fingerprint=hex(await digest(code)),nonce=tokens(),rev=initialRevision()
 // Batch is a single D1 transaction. A racing claimant cannot reuse a receipt.
 const [,grant]=await db.batch([
  db.prepare(`UPDATE vouchers SET owner=?,redeemed=?,claim=? WHERE digest=? AND revoked=0 AND redeemed=0 AND deadline>?
    AND NOT EXISTS (SELECT 1 FROM service WHERE paused=1 OR min_build>?)
    AND (cohort='' OR EXISTS(SELECT 1 FROM devices WHERE id=? AND cohort=vouchers.cohort))
    AND NOT EXISTS (SELECT 1 FROM devices WHERE id=? AND (banned=1 OR (mode!='pending' AND NOT(mode='full' AND expires>0 AND (expires<=? OR vouchers.stack=1)))))`)
    .bind(id,now,nonce,fingerprint,now,build,id,id,now),
  db.prepare(`INSERT INTO devices(id,revision,mode,can_create,quota,expires,seen,changed,build,undo_state)
     SELECT ?,?,'full',can_create,quota,CASE WHEN duration=0 THEN 0 ELSE ?+duration END,?,?,?,? FROM vouchers WHERE digest=? AND claim=?
     ON CONFLICT(id) DO UPDATE SET undo_state=${snapshot},mode='full',
       can_create=CASE WHEN devices.mode='full' AND devices.expires>excluded.changed THEN max(devices.can_create,excluded.can_create) ELSE excluded.can_create END,
       expires=CASE WHEN excluded.expires>0 AND devices.mode='full' THEN excluded.expires+max(0,devices.expires-excluded.changed) ELSE excluded.expires END,
       quota=CASE WHEN devices.mode='full' AND devices.expires>excluded.changed THEN CASE WHEN min(devices.quota,excluded.quota)<0 THEN -1 ELSE min(1000000,max(0,devices.quota-devices.used)+excluded.quota) END ELSE excluded.quota END,used=0,revision=devices.revision+1,changed=excluded.changed,seen=excluded.seen,build=excluded.build
     RETURNING id`).bind(id,rev,now,now,now,build,initialSnapshot(rev,now),fingerprint,nonce,now+600)
 ])
 if(!grant.results.length)return false
 await audit(db,[id],now,'Kích hoạt bằng mã')
 return true
}
function uniqueRows(items){
 return Array.isArray(items)&&items.length>0&&items.length<=100&&items.every(d=>d&&validID(d.id))&&new Set(items.map(d=>d.id)).size===items.length
}
// Public messages are available on the waiting screen too. Only the owner
// receives the contents of a private message. Keep receipts out of status.
async function inbox(db,id){
 const rows=await db.prepare(`SELECT m.seq,m.sent,m.body,CASE WHEN m.audience='' THEN '' ELSE 'group' END audience,(m.target IS NULL AND m.audience='') AS broadcast,
    coalesce(r.opened,0) opened FROM messages m
    LEFT JOIN message_reads r ON r.seq=m.seq AND r.device=?
    WHERE ((m.target IS NULL AND m.audience='') OR m.target=? OR m.seq IN
     (SELECT seq FROM message_members WHERE device=?)) AND m.withdrawn=0 ORDER BY m.seq DESC LIMIT 30`)
    .bind(id,id,id).all()
 return rows.results
}
async function markRead(db,id,seq,now){
 if(!int(seq,1,Number.MAX_SAFE_INTEGER))return error(400,'Mã thông báo không hợp lệ.')
 const receipt=await db.prepare(`INSERT INTO message_reads(seq,device,opened)
  SELECT seq,?,? FROM messages WHERE seq=? AND ((target IS NULL AND audience='') OR target=?
   OR seq IN (SELECT seq FROM message_members WHERE device=?)) AND withdrawn=0
   AND EXISTS (SELECT 1 FROM devices WHERE id=?)
  ON CONFLICT(seq,device) DO UPDATE SET opened=message_reads.opened RETURNING seq`)
  .bind(id,now,seq,id,id,id).first()
 return receipt?json(receipt):error(404,'Tin không còn trong hộp thư.')
}
async function mailAdmin(db,route,b,now){
 if(route==='notify'){
  const target=b.target
  if(target!==null&&(!validID(target)||!int(b.revision,1,2147483647)))return error(400,'Chọn thiết bị trước khi gửi.')
  if(typeof b.nonce!=='string'||!/^[A-F0-9]{32}$/.test(b.nonce))return error(400,'Thiếu mã gửi.')
  const text=typeof b.text==='string'?b.text.trim():''
  if(!text||text.includes('\0')||[...text].length>800)return error(400,'Nội dung cần từ 1 đến 800 ký tự.')
  // Retry with the same nonce returns the original receipt. A new explicit
  // send with identical text must receive a new sequence number.
  const [write,lookup]=await db.batch([
    db.prepare(`INSERT INTO messages(target,nonce,sent,body)
     SELECT ?,?,?,? WHERE ? IS NULL OR EXISTS (SELECT 1 FROM devices WHERE id=? AND revision=?)
     ON CONFLICT(nonce) DO NOTHING RETURNING seq`).bind(target,b.nonce,now,text,target,target,b.revision??0),
    db.prepare('SELECT seq,target,sent,body,withdrawn,audience FROM messages WHERE nonce=?').bind(b.nonce),
    db.prepare('DELETE FROM messages WHERE seq IN (SELECT seq FROM messages WHERE target IS ? AND audience=? ORDER BY seq DESC LIMIT -1 OFFSET 10)').bind(target,'')
  ])
  const sent=lookup.results[0]
  if(!sent||sent.audience||sent.target!==target||sent.body!==text||sent.withdrawn)return conflict()
  if(write.results.length&&target)await audit(db,[target],now,'Gửi thông báo riêng')
  return json({seq:sent.seq,sent:sent.sent})
 }
 if(route==='sent'){
  const before=b.before??Number.MAX_SAFE_INTEGER
  if(!int(before,1,Number.MAX_SAFE_INTEGER))return error(400,'Mốc tin không hợp lệ.')
  const result=await db.prepare(`SELECT m.seq,m.target,m.sent,m.body,m.audience,m.audience_size,d.nickname,
    (SELECT COUNT(*) FROM message_reads r WHERE r.seq=m.seq) readers
    FROM messages m LEFT JOIN devices d ON d.id=m.target
    WHERE m.withdrawn=0 AND m.seq<? ORDER BY m.seq DESC LIMIT 31`).bind(before).all()
  return json({items:result.results.slice(0,30),more:result.results.length>30})
 }
 if(route==='withdraw'){
  if(!int(b.seq,1,Number.MAX_SAFE_INTEGER))return error(400,'Mã thông báo không hợp lệ.')
  const row=await db.prepare("UPDATE messages SET withdrawn=1,body='' WHERE seq=? RETURNING seq").bind(b.seq).first()
  return row?json(row):conflict()
 }
 return null
}

// Snapshot and grant share the same SQL write. No profile, ban or other
// setting is rolled back. Never refund an export made after the grant.
const snapshot=`json_object('revision',revision+1,'until',?,'mode',mode,'expires',expires,
 'quota',quota,'used',used,'exports',exports,'can_create',can_create,'locks',locks)`
const initialSnapshot=(revision,now)=>JSON.stringify({revision,until:now+600,mode:'pending',expires:0,quota:0,used:0,exports:0,can_create:0,locks:'[]'})
async function undoGrant(db,id,revision,now){
 const row=await db.prepare(`UPDATE devices SET mode=json_extract(undo_state,'$.mode'),
   expires=json_extract(undo_state,'$.expires'),quota=json_extract(undo_state,'$.quota'),
   can_create=json_extract(undo_state,'$.can_create'),locks=json_extract(undo_state,'$.locks'),
   used=json_extract(undo_state,'$.used')+max(0,exports-json_extract(undo_state,'$.exports')),
   undo_state='{}',changed=?,revision=revision+1
   WHERE id=? AND revision=? AND revision=json_extract(undo_state,'$.revision')
   AND json_extract(undo_state,'$.until')>? RETURNING *`).bind(now,id,revision,now).first()
 if(!row)return error(409,'Hết 10 phút hoặc quyền vừa thay đổi. Hãy kiểm tra lại thiết bị.')
 await audit(db,[id],now,'Hoàn tác cấp quyền')
 return json({now,device:adminDevice(row)})
}
const localDay=now=>new Date((now+25200)*1000).toISOString().slice(0,10)
async function logUsage(db,kind,now){
 await db.batch([
  db.prepare('INSERT INTO usage_totals(action,total) VALUES(?,1) ON CONFLICT(action) DO UPDATE SET total=total+1').bind(kind),
  db.prepare(`INSERT INTO usage_daily(day,creates,exports) VALUES(?,?,?)
    ON CONFLICT(day) DO UPDATE SET creates=creates+excluded.creates,exports=exports+excluded.exports`)
   .bind(localDay(now),kind==='create'?1:0,kind==='export'?1:0)
 ])
}
async function trends(db,now){
 const date=localDay(now)
 const days=Array.from({length:14},(_,i)=>localDay(now-(13-i)*86400))
 const t=new Date(date+'T00:00:00Z')
 const months=Array.from({length:12},(_,i)=>new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()-11+i,1)).toISOString().slice(0,7))
 const {results}=await db.prepare('SELECT * FROM usage_daily WHERE day>=? AND day<=? ORDER BY day').bind(months[0]+'-01',date).all()
 const collect=key=>results.filter(row=>row.day.startsWith(key)).reduce((s,r)=>({key,creates:s.creates+r.creates,exports:s.exports+r.exports}),{key,creates:0,exports:0})
 return json({days:days.map(collect),months:months.map(collect)})
}
// Freeze recipients in one transaction. A later join or retry cannot
// deliver an earlier message to a new member.
async function sendGroup(db,b,now){
 const name=nicknameOf(b.group)
 const body=typeof b.text==='string'?b.text.trim():''
 if(!name||!int(b.size,1,1000000)||typeof b.nonce!=='string'||!/^[A-F0-9]{32}$/.test(b.nonce)
    ||!body||body.includes('\0')||[...body].length>800)return error(400,'Kiểm tra nhóm và nội dung tin.')
 const tag=tokens()
 const [,,receipt]=await db.batch([
  db.prepare(`INSERT INTO messages(nonce,sent,body,audience,audience_size,send_token)
   SELECT ?,?,?,?,?,? WHERE (SELECT count(*) FROM devices WHERE cohort=?)=?
   ON CONFLICT(nonce) DO NOTHING`).bind(b.nonce,now,body,name,b.size,tag,name,b.size),
  db.prepare(`INSERT INTO message_members(seq,device) SELECT m.seq,d.id FROM messages m JOIN devices d ON d.cohort=m.audience
   WHERE m.nonce=? AND m.send_token=?`).bind(b.nonce,tag),
  db.prepare('SELECT seq,sent,body,audience,audience_size,withdrawn FROM messages WHERE nonce=?').bind(b.nonce),
  db.prepare('DELETE FROM messages WHERE seq IN (SELECT seq FROM messages WHERE audience=? ORDER BY seq DESC LIMIT -1 OFFSET 10)').bind(name)
 ])
 const m=receipt.results[0]
 if(!m||m.withdrawn||m.body!==body||m.audience!==name||m.audience_size!==b.size)
  return error(409,'Nhóm vừa thay đổi. Hãy làm mới danh sách rồi chọn lại nhóm.')
 return json({seq:m.seq,sent:m.sent,count:m.audience_size})
}

// No public file URLs. Only the device can submit its explicitly chosen
// copy. Both the insert and the export charge run in one transaction.
async function shareFile(db,b,id,now,version,s,d){
 const features=b.features??[]
 if(s.download_limit===0)return error(403,'Admin đã khóa tải tệp.')
 if(!validLocks(features)||!d||d.mode!=='full'||grants(d,s,now)!=='active'||version<s.min_build||
    JSON.parse(d.locks).some(lock=>lock==='history'||features.includes(lock)))
  return error(403,'Cần quyền riêng và quyền sử dụng Thư viện.')
 if(typeof b.nonce!=='string'||!/^[A-F0-9]{32}$/.test(b.nonce)||typeof b.name!=='string'||!b.name.trim()||
    b.name.length>200||b.name.startsWith('.')||/[\\/\p{Cc}\u202A-\u202E\u2066-\u2069]/u.test(b.name))
  return error(400,'Tên tệp hoặc mã gửi không hợp lệ.')
 if(typeof b.payload!=='string'||!b.payload.length||b.payload.length>1398104)return error(413,'Tệp cần từ 1 byte đến 1 MiB.')
 let raw
 try{raw=atob(b.payload)}catch{return error(400,'Tệp không hợp lệ.')}
 if(!raw.length||raw.length>1048576||btoa(raw)!==b.payload)return error(400,'Kiểm tra kích thước và dữ liệu tệp.')
 const stamp=tokens()
 const [,,charge,receipt]=await db.batch([
  db.prepare('DELETE FROM shared_files WHERE sent<=?').bind(now-604800),
  db.prepare(`INSERT INTO shared_files(owner,nonce,stamp,name,bytes,sent,payload)
   SELECT id,?,?,?,?,?,? FROM devices WHERE id=? AND revision=? AND mode='full' AND banned=0
    AND (expires=0 OR expires>?) AND (quota=-1 OR used<quota) AND (?<0 OR used<?)
    AND NOT EXISTS(SELECT 1 FROM service WHERE paused=1 OR min_build>? OR revision!=?)
    AND (SELECT count(*) FROM shared_files WHERE owner=?)<10
   ON CONFLICT(owner,nonce) DO NOTHING`).bind(b.nonce,stamp,b.name,raw.length,now,b.payload,id,d.revision,now,s.download_limit,s.download_limit,version,s.revision,id),
  db.prepare(`UPDATE devices SET used=used+1,exports=exports+1
   WHERE id=? AND EXISTS(SELECT 1 FROM shared_files WHERE owner=? AND nonce=? AND stamp=?) RETURNING id`).bind(id,id,b.nonce,stamp),
  db.prepare('SELECT seq,sent FROM shared_files WHERE owner=? AND nonce=? AND name=? AND payload=?').bind(id,b.nonce,b.name,b.payload)
 ])
 const result=receipt.results[0]
 if(!result)return error(409,'Kiểm tra quyền, số lượt và giới hạn 10 bản chia sẻ trên mỗi máy.')
 if(charge.results.length){
  try{await logUsage(db,'export',now)}catch{console.warn('Usage summary unavailable')}
  await audit(db,[id],now,'Chia sẻ bản sao với Admin')
 }
 return json(result)
}
async function shared(db,route,b,now,owner=null){
 if(route==='shared'){
  const before=b.before??Number.MAX_SAFE_INTEGER
  if(!clean(b.q??'',100)||!int(before,1,Number.MAX_SAFE_INTEGER))return error(400,'Mốc không hợp lệ.')
  if(owner===null)await cleanCopies(db,now)
  const {results}=await db.prepare(`SELECT f.seq,f.name,f.bytes,f.sent,f.owner,d.nickname,f.hits,f.expires,f.limit_count,
   (f.verifier!='') protected,(f.fingerprint!='') segmented
   FROM shared_files f JOIN devices d ON f.owner=d.id
   WHERE f.sent>? AND (f.expires=0 OR f.expires>?) AND f.seq<? AND (? IS NULL OR f.owner=?) AND instr(lower(f.name||' '||d.nickname||' '||f.owner),lower(?))>0 ORDER BY f.seq DESC LIMIT 31`)
   .bind(now-604800,now,before,owner,owner,b.q??'').all()
  return json({items:results.slice(0,30),more:results.length>30})
 }
 if(!int(b.seq,1,Number.MAX_SAFE_INTEGER))return error(400,'Thiếu mã tệp.')
 if(route==='remove-file'){
  const row=await db.prepare('DELETE FROM shared_files WHERE seq=? AND (? IS NULL OR owner=?) RETURNING seq').bind(b.seq,owner,owner).first()
  if(row)await cleanCopies(db,now)
  return row?json(row):error(404,'Tệp đã gỡ hoặc không thuộc máy này.')
 }
 if(route==='file'&&owner===null){
  const row=await db.prepare('SELECT seq,name,bytes,payload FROM shared_files WHERE seq=? AND expires=0 AND sent>?').bind(b.seq,now-604800).first()
  return row?json(row):error(404,'Tệp đã hết hạn hoặc bị gỡ.')
 }
 return error(404,'Không tìm thấy thao tác.')
}

async function management(db,route,b,now){
 if(['shared','file','remove-file'].includes(route))return shared(db,route,b,now)
 if(route==='notify-group')return sendGroup(db,b,now)
 if(route==='trends')return trends(db,now)
 if(route==='upcoming'){
  const {results}=await db.prepare("SELECT id,nickname,expires FROM devices WHERE mode='full' AND banned=0 AND expires>? ORDER BY expires,id LIMIT 40").bind(now).all()
  return json({now,items:results})
 }
 if(['notify','sent','withdraw'].includes(route))return mailAdmin(db,route,b,now)
 if(route==='summary'){
  const stats=await db.prepare(`SELECT count(*) total, count(*) FILTER (WHERE seen>?) online,
   count(*) FILTER (WHERE mode='pending' AND banned=0) pending,
   count(*) FILTER (WHERE expires>0 AND expires<=? AND banned=0) expired,
   coalesce((SELECT total FROM usage_totals WHERE action='create'),0) creates,
   coalesce((SELECT total FROM usage_totals WHERE action='export'),0) exports FROM devices`).bind(now-45,now).first()
  const groups=await db.prepare("SELECT cohort,count(*) AS size FROM devices WHERE cohort!='' GROUP BY cohort ORDER BY cohort").all()
  return json({now,...stats,groups:groups.results})
 }
 if(route==='activity'){
  if(!validID(b.id))return error(400,'Chọn một thiết bị.')
  const events=await db.prepare('SELECT seq,at,action FROM activity WHERE device=? ORDER BY seq DESC LIMIT 100').bind(b.id).all()
  return json({events:events.results})
 }
 if(route==='issue'){
  if(!int(b.valid,60,31536000)||!int(b.duration,0,315360000)||!int(b.quota,-1,1000000)||typeof b.create!=='boolean')return error(400,'Kiểm tra hạn và số lượt của mã.')
  const group=nicknameOf(b.group??'')
  if(group===null||b.stack!==undefined&&typeof b.stack!=='boolean')return error(400,'Kiểm tra nhóm và cộng dồn.')
  const quantity=b.quantity??1
  if(!int(quantity,1,20))return error(400,'Chọn từ 1 đến 20 mã.')
  const rows=[],batch=[]
  for(let i=0;i<quantity;i++){
   const code=tokens(),id=tokens()
   batch.push(db.prepare('INSERT INTO vouchers(id,digest,suffix,issued,deadline,duration,quota,can_create,cohort,stack) VALUES(?,?,?,?,?,?,?,?,?,?)')
    .bind(id,hex(await digest(code)),code.slice(-6),now,now+b.valid,b.duration,b.quota,b.create?1:0,group,b.stack?1:0))
   rows.push({code:code.match(/.{4}/g).join('-'),id})
  }
  await db.batch(batch)
  return json({...rows[0],codes:rows.map(r=>r.code)})
 }
 if(route==='codes'){
  const skip=b.skip??0
  if(!int(skip,0,10000000))return error(400,'Trang không hợp lệ.')
  const page=await db.prepare('SELECT '+vfields+' FROM vouchers ORDER BY issued DESC,id LIMIT 101 OFFSET ?').bind(skip).all()
  return json({now,items:page.results.slice(0,100),more:page.results.length>100})
 }
 if(route==='revoke'){
  if(typeof b.id!=='string'||!/^[A-F0-9]{32}$/.test(b.id))return error(400,'Mã không hợp lệ.')
  const row=await db.prepare('UPDATE vouchers SET revoked=1 WHERE id=? AND redeemed=0 AND revoked=0 RETURNING id').bind(b.id).first()
  return row?json({count:1}):conflict()
 }
 if(route==='bulk'){
  if(!uniqueRows(b.items)||b.items.some(d=>!int(d.revision,1,2147483647)))return error(400,'Chọn từ 1 đến 100 máy khác nhau.')
  const input=JSON.stringify(b.items.map(({id,revision})=>({id,revision})))
  let clause,args,action
  if(b.operation==='grant'&&int(b.seconds,0,315360000)&&int(b.quota,-1,1000000)&&typeof b.create==='boolean'){
   clause="mode='full',expires=?,quota=?,can_create=?,used=0"
   args=[b.seconds?now+b.seconds:0,b.quota,b.create?1:0]
   action='Cấp quyền theo nhóm'
  }else if(b.operation==='extend'&&int(b.seconds,60,315360000)){
   clause='expires=max(expires,?)+?'
   args=[now,b.seconds]
   action='Gia hạn theo nhóm'
  }else if(b.operation==='group'&&nicknameOf(b.group)!=null){
   clause='cohort=?';args=[nicknameOf(b.group)];action='Đổi nhóm'
  }else return error(400,'Kiểm tra thao tác và hạn mức.')
  const eligible=b.operation==='extend'?" AND d.mode='full' AND d.expires>0 AND d.banned=0":b.operation==='grant'?' AND d.banned=0':''
  if(b.operation!=='group'){clause+=',undo_state='+snapshot;args.push(now+600)}
  const result=await db.prepare(`WITH selection AS MATERIALIZED
   (SELECT d.id FROM devices d JOIN json_each(?) j ON d.id=json_extract(j.value,'$.id')
    WHERE d.revision=json_extract(j.value,'$.revision')${eligible})
   UPDATE devices SET ${clause},changed=?,revision=revision+1
   WHERE id IN (SELECT id FROM selection) AND (SELECT count(*) FROM selection)=? RETURNING id`)
   .bind(input,...args,now,b.items.length).all()
  if(result.results.length!==b.items.length)return error(409,'Chưa áp dụng. Tải lại danh sách, kiểm tra máy bị cấm hoặc chưa có hạn để gia hạn.')
  await audit(db,result.results.map(d=>d.id),now,action)
  return json({count:result.results.length})
 }
 if(route==='backup'){
  const after=b.after??''
  if(after!==''&&!validID(after))return error(400,'Mốc sao lưu không hợp lệ.')
  const result=await db.prepare('SELECT id,nickname,cohort,mode,banned,expires,quota,used,can_create,locks,creates,exports FROM devices WHERE id>? ORDER BY id LIMIT 101').bind(after).all()
  return json({items:result.results.slice(0,100).map(adminDevice),more:result.results.length>100,now})
 }
 if(route==='restore'){
  const rows=b.items
  if(b.format!==132||!uniqueRows(rows)||rows.some(d=>
    nicknameOf(d.nickname)==null||nicknameOf(d.cohort)==null||!validLocks(d.locks)||
    !['pending','preview','full','waiting'].includes(d.mode)||!int(d.banned,0,1)||!int(d.can_create,0,1)||
    !int(d.expires,0,4102444800)||!int(d.quota,-1,1000000)||!int(d.used,0,2147483647)||
    !int(d.creates,0,2147483647)||!int(d.exports,0,2147483647)))return error(400,'Bản sao có dữ liệu không hợp lệ.')
  // A restore is additive. Live quotas, newer edits and bans always win.
  const packed=JSON.stringify(rows.map(d=>({...d,nickname:nicknameOf(d.nickname),cohort:nicknameOf(d.cohort),revision:initialRevision()})))
  const inserted=await db.prepare(`INSERT INTO devices(id,nickname,cohort,mode,banned,expires,quota,used,can_create,locks,creates,exports,revision,changed)
   SELECT json_extract(value,'$.id'),json_extract(value,'$.nickname'),json_extract(value,'$.cohort'),json_extract(value,'$.mode'),
    json_extract(value,'$.banned'),json_extract(value,'$.expires'),json_extract(value,'$.quota'),json_extract(value,'$.used'),
    json_extract(value,'$.can_create'),json_extract(value,'$.locks'),json_extract(value,'$.creates'),json_extract(value,'$.exports'),
    json_extract(value,'$.revision'),? FROM json_each(?) WHERE 1 ON CONFLICT(id) DO NOTHING RETURNING id`).bind(now,packed).all()
  await audit(db,inserted.results.map(d=>d.id),now,'Khôi phục thiết bị')
  return json({count:inserted.results.length})
 }
 return null
}

async function handle(req,env){
 const now=Math.floor(Date.now()/1000),path=new URL(req.url).pathname
 if(req.method==='GET'&&(path==='/'||path==='/health'))return json({service:'Infinity Access',version:8,now})
 if(req.method!=='POST')return error(405,'Phương thức không hợp lệ.')
 const db=env.DB
 const build=req.headers.get('X-Infinity-Build')
 const version=/^\d{1,6}$/.test(build??'')?Number(build):0
 const modern=version>=130
 const get=id=>db.prepare('SELECT * FROM devices WHERE id=?').bind(id).first()
 if(['/v1/start-copy','/v1/segment','/v1/finish-copy','/v1/community','/v1/vote','/v1/support','/v1/metric','/v1/share-file','/v1/shared','/v1/remove-file','/v1/status','/v1/read','/v1/request','/v1/redeem','/v1/create','/v1/export','/v1/resources'].includes(path)){
  const token=req.headers.get('X-Infinity-Device')
  if(!token||!/^[0-9a-f]{64}$/.test(token))return error(401,'Thiếu mã thiết bị.')
  const id=hex(await digest('Infinity-v1:'+token)).slice(0,20)
  const body=await bodyOf(req,path==='/v1/share-file'||path==='/v1/segment'?1410000:4096)
  if(!body)return error(400,'Yêu cầu không hợp lệ.')
  if(path==='/v1/shared'||path==='/v1/remove-file')return shared(db,path.slice(4),body,now,id)
  if(path==='/v1/read')return markRead(db,id,body.seq,now)
  const s=await getService(db)
  let d=await get(id)
  const view=await effective(db,d,s,now)
  if(path==='/v1/share-file')return shareFile(db,body,id,now,version,s,d?{...d,locks:JSON.stringify(view.locks)}:null)
  if(['start-copy','segment','finish-copy','community','vote','support','metric'].includes(path.slice(4))){
   if(!d||d.banned||s.paused||version<s.min_build)return error(403,'Thiết bị chưa được đăng ký hoặc đang bị khóa.')
   return phonePro(db,path.slice(4),body,now,version,s,d,view)
  }
  const outdated=version<s.min_build
  if(path==='/v1/redeem'){
   if(outdated||s.paused||d?.banned||!inHours(d?.hours,now)||!await redeem(db,body.code,id,now,version))
    return error(403,'Mã đã dùng, hết hạn hoặc thiết bị chưa đủ điều kiện. Kiểm tra quyền hiện tại.')
   d=await get(id)
  }
  if(path==='/v1/request'&&!d&&!s.paused&&!outdated){
   await db.prepare("INSERT OR IGNORE INTO devices(id,quota,mode,can_create,changed,revision) SELECT ?,0,'pending',0,?,? WHERE (SELECT count(*) FROM devices WHERE mode='pending')<500 AND (SELECT count(*) FROM devices WHERE mode='pending' AND changed>?)<30").bind(id,now,initialRevision(),now-60).run()
   d=await get(id)
   if(!d)return error(429,'Danh sách chờ đang đầy. Gửi UUID trực tiếp cho Admin.')
   await audit(db,[id],now,'Gửi yêu cầu cấp quyền')
  }
  if(d&&d.registered===0)await db.prepare('UPDATE devices SET registered=? WHERE id=? AND registered=0').bind(now,id).run()
  if(d&&(d.seen<=now-15||d.build!==version)){
   const row=await db.prepare('UPDATE devices SET seen=?,build=? WHERE id=? AND seen=? RETURNING id').bind(now,version,id,d.seen).first()
   if(row&&d.seen<=now-45)await audit(db,[id],now,'Kết nối · bản '+(version||'cũ'))
  }
  let state=grants(d,s,now)
  if(outdated&&!d?.banned&&!s.paused)state='update'
  const {locks,ui,reason}=path==='/v1/redeem'?await effective(db,d,s,now):view
  const inherited=!d||d.mode==='pending'
  const create=!s.create_locked&&(inherited?!!s.default_create:!!d.can_create)
  const quota=quotaFor(d,s,state)
  let inheritedUsed=0
  if(inherited&&quota>0){
   inheritedUsed=(await db.prepare('SELECT used FROM inherited_exports WHERE id=?').bind(id).first())?.used??0
  }
  if(!modern&&state==='active'&&(inherited||!create||locks.length))state='update'
  let granted=false,file
  if(path==='/v1/create'||path==='/v1/export'||path==='/v1/resources'){
   const tags=body.features??[]
   if(!validLocks(tags))return error(400,'Chức năng chưa hợp lệ.')
   const ok=state==='active'&&!tags.some(f=>locks.includes(f))
   if(path==='/v1/create'){
    granted=ok&&create&&tags.length>0
    if(granted&&d){
     const receipt=await db.prepare('UPDATE devices SET creates=creates+1 WHERE id=? AND revision=? AND banned=0 AND (expires=0 OR expires>?) AND NOT EXISTS(SELECT 1 FROM service WHERE paused=1 OR min_build>? OR revision!=?) RETURNING id')
      .bind(id,d.revision,now,version,s.revision).first()
     granted=!!receipt
    }
   }else if(path==='/v1/resources'){
    if(!ok||s.catalog_locked||locks.includes('resources')||locks.includes('settings'))return error(403,'Admin chưa mở kho tệp.')
    const current=await getService(db,true)
    if(current.paused||current.revision!==s.revision)return conflict()
    return json({names:current.files.filter(f=>!current.locked_files.includes(f.name)).map(f=>f.name),revision:current.revision})
   }else if(ok){
    if(body.resource!==undefined){
     if(s.catalog_locked||s.locked_files.includes(body.resource)||locks.includes('resources')||locks.includes('settings'))return error(403,'Admin đã khóa kho tệp.')
     const current=await getService(db,true)
     file=current.files.find(f=>f.name===body.resource)
     if(!file||current.revision!==body.catalogRevision||current.paused)return conflict()
    }
    if(inherited){
     // Do not add unknown devices to the inbox on a status check or download.
     // Recheck the policy and any newly assigned override at the point of export.
     if(quota===-1){
      const allow=await db.prepare("SELECT 1 AS allowed FROM service WHERE id=1 AND revision=? AND waiting=0 AND paused=0 AND default_export=1 AND NOT EXISTS(SELECT 1 FROM devices WHERE id=? AND (mode!='pending' OR banned=1))").bind(s.revision,id).first()
      if(!allow)return conflict()
      if(d)await db.prepare("UPDATE devices SET exports=exports+1 WHERE id=? AND mode='pending'").bind(id).run()
      granted=true
     }else if(quota>0){
      // No new inbox entries on download. Authorize and debit in a single SQL statement.
      const charge=await db.prepare(`INSERT INTO inherited_exports(id,used)
       SELECT ?,1 FROM service WHERE id=1 AND revision=? AND paused=0 AND waiting=0 AND default_export=1
       AND NOT EXISTS(SELECT 1 FROM devices WHERE id=? AND (mode!='pending' OR banned=1))
       ON CONFLICT(id) DO UPDATE SET used=used+1 WHERE used<? RETURNING used`).bind(id,s.revision,id,quota).first()
      granted=!!charge
      if(charge){
       inheritedUsed=charge.used
       if(d)await db.prepare("UPDATE devices SET exports=exports+1 WHERE id=? AND mode='pending'").bind(id).run()
      }else inheritedUsed=(await db.prepare('SELECT used FROM inherited_exports WHERE id=?').bind(id).first())?.used??0
     }
    }else{
     const row=await db.prepare("UPDATE devices SET used=used+1,exports=exports+1 WHERE id=? AND revision=? AND banned=0 AND mode='full' AND (expires=0 OR expires>?) AND (quota=-1 OR used<quota) AND (?<0 OR used<?) AND NOT EXISTS(SELECT 1 FROM service WHERE id=1 AND (paused=1 OR min_build>? OR revision!=?)) RETURNING *").bind(id,d.revision,now,quota,quota,version,s.revision).first()
     granted=!!row
     if(row)d=row
     else if((await get(id))?.revision!==d.revision)return conflict()
    }
   }
  }
  if(granted){
   const kind=path==='/v1/create'?'create':'export'
   try{await logUsage(db,kind,now)}
   catch{console.warn('Usage summary unavailable')}
   if(d)await audit(db,[id],now,kind==='create'?'Duyệt tạo tệp':'Duyệt tải hoặc lưu')
  }
  const allowed=version>=131&&['active','pending','preview'].includes(state)&&!locks.includes('avatar')
  if(s.magic_layout===136&&version<136)delete s.avatar['20']
  s.avatar=allowed?Object.fromEntries(Object.entries(s.avatar).filter(([k])=>!locks.includes('preset.'+k))):{}
  let latest=d?.private_note??''
  let messages
  if(path==='/v1/status'&&version>=132){
   const list=await inbox(db,id)
   if(version>=133)messages=list
   else {
    latest=list.find(m=>!m.broadcast)?.body??latest
    s.notice=list.find(m=>m.broadcast)?.body??s.notice
   }
  }
  delete s.locked_files
  return json({id,now,state,reason,ui,messages,file:granted?file:undefined,expires:d?.expires??0,quota,used:inherited?inheritedUsed:d?.used??0,granted,inherited,
   private_note:latest,canCreate:state==='active'&&create,locks,requested:d?.mode==='pending',service:s})
 }
 if(!path.startsWith('/v1/admin/'))return error(404,'Không tìm thấy dịch vụ.')
 const route=path.slice('/v1/admin/'.length)
 const access=await auth(req,env,route,now)
 if(!access)return error(401,'Khóa hoặc phiên đã hết hiệu lực. Hãy đăng nhập lại.')
 const body=await bodyOf(req,route==='design'?16000:path==='/v1/admin/publish'||path==='/v1/admin/restore'?300000:path==='/v1/admin/bulk'?20000:path.startsWith('/v1/admin/notify')?10000:4096)
 if(!body)return error(400,'Yêu cầu không hợp lệ.')
 if(['sessions','login','logout','enroll','unenroll','rotate'].includes(route))return security(db,route,body,now,access,env.ADMIN_KEY)
 const pro=await proAdmin(db,route,body,now)
 if(pro)return pro
 const managed=await management(db,path.slice('/v1/admin/'.length),body,now)
 if(managed)return managed
 if(path==='/v1/admin/service')return json(await getService(db,true))
 if(path==='/v1/admin/publish'){
  const {revision,paused,waiting,notice,update_url,files}=body
  if(!int(revision,0,2147483647)||typeof paused!=='boolean'||typeof waiting!=='boolean'||typeof notice!=='string'||notice.length>800||!safeLink(update_url)||!validFiles(files))
   return error(400,'Kiểm tra thông báo, liên kết HTTPS và tệp TXT, CSV hoặc JSON.')
  // Old Admin versions cannot see automatic grants. Never let an old form
  // enable a policy silently, or wipe the chosen background.
  const previous=await getService(db)
  if(previous.revision!==revision)return conflict()
  const {default_create=false,default_export=false,background=previous.background}=body
  if((body.default_create===undefined||body.default_export===undefined)&&(previous.default_create||previous.default_export))
   return error(409,'Cập nhật Admin 131 để quản lý quyền mặc định.')
  if(typeof default_create!=='boolean'||typeof default_export!=='boolean'||(waiting&&(default_create||default_export))||
     typeof background!=='string'||!/^($|#[0-9a-fA-F]{6}$)/.test(background))
   return error(400,'Kiểm tra quyền mặc định và màu nền.')
  const minimum=body.min_build===undefined?previous.min_build:body.min_build
  if(!int(minimum,0,999999)||(minimum>0&&!update_url))return error(400,'Phiên bản bắt buộc cần liên kết HTTPS.')
  const layout=body.magic_layout===undefined?previous.magic_layout:body.magic_layout
  if(layout!==135&&layout!==136)return error(400,'Định dạng AIMMAGIC không hợp lệ.')
  const avatar=cleanAvatar(body.avatar===undefined?previous.avatar:body.avatar,layout)
  if(!avatar)return error(400,'Thông số Float32 của mẫu Avatar chưa hợp lệ.')
  if(avatar['20']&&layout===136)avatar._layout=136
  const {download_limit=previous.download_limit,create_locked=previous.create_locked,
   catalog_locked=previous.catalog_locked,maintenance_theme=previous.maintenance_theme,
   locked_files=previous.locked_files}=body
  if(!int(download_limit,-1,1000000)||typeof create_locked!=='boolean'||typeof catalog_locked!=='boolean'||
     !['stars','color'].includes(maintenance_theme)||!Array.isArray(locked_files)||locked_files.length>8||
     new Set(locked_files).size!==locked_files.length||locked_files.some(n=>!files.some(f=>f.name===n)))
   return error(400,'Kiểm tra giới hạn, nền bảo trì và danh sách tệp khóa.')
  const policy=JSON.stringify({download_limit,create_locked,catalog_locked,maintenance_theme,locked_files})
  const params=[paused?1:0,waiting?1:0,notice,update_url,JSON.stringify(files),default_create?1:0,default_export?1:0,background.toUpperCase(),JSON.stringify(avatar),minimum,policy]
  const row=revision===0?
   await db.prepare('INSERT INTO service(id,revision,paused,waiting,notice,update_url,files,default_create,default_export,background,avatar,min_build,file_policy) VALUES(1,1,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING RETURNING revision').bind(...params).first():
   await db.prepare('UPDATE service SET revision=revision+1,paused=?,waiting=?,notice=?,update_url=?,files=?,default_create=?,default_export=?,background=?,avatar=?,min_build=?,file_policy=? WHERE id=1 AND revision=? RETURNING revision').bind(...params,revision).first()
  if(!row)return conflict()
  return json(await getService(db,true))
 }
 if(path==='/v1/admin/list'){
  const skip=body.skip??0
  if(!int(skip,0,10000000))return error(400,'Số trang không hợp lệ.')
  const term=nicknameOf(body.term??''),group=nicknameOf(body.group??'')
  if(term===null||group===null)return error(400,'Kiểm tra từ khóa tìm kiếm.')
  const status=body.status??''
  if(!['','pending','online','expired','expiring','banned','off7','off30','off60','stars','beta','empty','forever'].includes(status))return error(400,'Bộ lọc không hợp lệ.')
  const sort={deadline:'(expires=0),expires',recent:'seen DESC',used:'exports DESC',name:'nickname COLLATE NOCASE',normal:"(mode='pending' AND banned=0) DESC,changed DESC"}
  const order=body.order??'normal'
  if(typeof order!=='string'||!Object.hasOwn(sort,order))return error(400,'Thứ tự không hợp lệ.')
  const {results}=await db.prepare(`SELECT * FROM devices WHERE (?='' OR cohort=?) AND
   (?='' OR (?='stars' AND star=1) OR (?='beta' AND beta=1) OR (?='empty' AND mode='full' AND quota>=0 AND used>=quota)
   OR (?='forever' AND mode='full' AND expires=0) OR (? IN ('off7','off30','off60') AND coalesce(nullif(seen,0),changed)<=?) OR (?='pending' AND mode='pending' AND banned=0) OR (?='online' AND seen>?) OR
    (?='expired' AND banned=0 AND expires>0 AND expires<=?) OR (?='banned' AND banned=1) OR
    (?='expiring' AND mode='full' AND banned=0 AND expires>? AND expires<=?)) AND
   (?='' OR instr(upper(id),upper(?))>0 OR instr(lower(nickname),lower(?))>0 OR instr(lower(cohort),lower(?))>0 OR instr(lower(tags),lower(?))>0 OR instr(lower(memo),lower(?))>0)
   ORDER BY star DESC,${sort[order]},id ASC LIMIT 101 OFFSET ?`)
   .bind(group,group,status,status,status,status,status,status,now-86400*({off7:7,off30:30,off60:60}[status]||0),status,status,now-45,status,now,status,status,now,now+604800,term,term.replace(/-/g,''),term,term,term,term,skip).all()
  return json({now,devices:results.slice(0,100).map(adminDevice),more:results.length>100})
 }
 const {id,revision,seconds,quota,reset,banned}=body
 if(!validID(id))return error(400,'ID máy không hợp lệ.')
 if(path==='/v1/admin/find')return json({now,device:adminDevice(await get(id))})
 if(!int(revision,0,2147483647))return error(400,'Thiếu phiên bản cài đặt.')
 if(path==='/v1/admin/undo')return undoGrant(db,id,revision,now)
 let updated
 if(path==='/v1/admin/delete'){
  if(revision===0)return error(400,'Chưa chọn thiết bị.')
  const old=await get(id)
  if(!old||old.revision!==revision)return conflict()
  const [,removal]=await db.batch([
   db.prepare('INSERT OR REPLACE INTO recycle(id,removed,data) SELECT id,?,? FROM devices WHERE id=? AND revision=? AND used=? AND exports=?').bind(now,JSON.stringify(old),id,revision,old.used,old.exports),
   db.prepare('DELETE FROM devices WHERE id=? AND revision=? AND used=? AND exports=? RETURNING id').bind(id,revision,old.used,old.exports)])
  const removed=removal.results[0]
  if(!removed)return conflict()
  await db.prepare("DELETE FROM entries WHERE kind='support' AND owner=?").bind(id).run()
  await cleanCopies(db,now)
  return json({now,deleted:removed.id})
 }
 if(path==='/v1/admin/message'){
  if(typeof body.note!=='string'||body.note.length>800||body.note.includes('\0'))return error(400,'Thông báo riêng tối đa 800 ký tự.')
  updated=await db.prepare('UPDATE devices SET private_note=?,revision=revision+1,changed=? WHERE id=? AND revision=? RETURNING *')
   .bind(body.note.trim(),now,id,revision).first()
 }else if(path==='/v1/admin/rename'){
  const name=nicknameOf(body.nickname)
  if(name===null||revision===0)return error(400,'Chọn một thiết bị và nhập tên tối đa 60 ký tự.')
  updated=await db.prepare('UPDATE devices SET nickname=?,revision=revision+1,changed=? WHERE id=? AND revision=? RETURNING *')
   .bind(name,now,id,revision).first()
 }else if(path==='/v1/admin/ban'){
  if(typeof banned!=='boolean'||revision===0)return error(400,'Chọn một ID có trong danh sách.')
  updated=await db.prepare('UPDATE devices SET banned=?,revision=revision+1,changed=? WHERE id=? AND revision=? RETURNING *')
   .bind(banned?1:0,now,id,revision).first()
 }else if(path==='/v1/admin/save'){
  if(!int(seconds,-1,315360000)||!int(quota,-1,1000000)||typeof reset!=='boolean'||(revision===0&&seconds<0))return error(400,'Kiểm tra thời hạn và số lượt.')
  const expiry=seconds>0?now+seconds:seconds
  const old=revision>0?await get(id):null
  const mode=body.mode??old?.mode??'full',create=body.canCreate??!!(old?.can_create??1),locks=body.locks??JSON.parse(old?.locks??'[]')
  if(!['full','preview','waiting'].includes(mode)||typeof create!=='boolean'||!validLocks(locks))return error(400,'Vui lòng dùng Admin 130 và kiểm tra quyền.')
  const name=nicknameOf(body.nickname===undefined?old?.nickname??'':body.nickname)
  if(name===null)return error(400,'Tên thiết bị tối đa 60 ký tự, trên một dòng.')
  const fields=[mode,create?1:0,JSON.stringify(locks.sort()),name]
  if(revision===0){
   const rev=initialRevision()
   updated=await db.prepare('INSERT INTO devices(id,expires,quota,changed,mode,can_create,locks,nickname,revision,undo_state) VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING RETURNING *')
    .bind(id,expiry,quota,now,...fields,rev,initialSnapshot(rev,now)).first()
  }else{
   updated=await db.prepare(`UPDATE devices SET undo_state=${snapshot},expires=CASE WHEN ?=-1 THEN expires ELSE ? END,quota=?,used=CASE WHEN ?=1 THEN 0 ELSE used END,revision=revision+1,changed=?,mode=?,can_create=?,locks=?,nickname=? WHERE id=? AND revision=? RETURNING *`)
    .bind(now+600,expiry,expiry,quota,reset?1:0,now,...fields,id,revision).first()
  }
 }else return error(404,'Không tìm thấy thao tác.')
 if(!updated)return conflict()
 const label={message:body.note?.trim?.()?'Đặt thông báo riêng':'Gỡ thông báo riêng',rename:'Đổi tên',ban:banned?'Cấm sử dụng':'Bỏ cấm',save:'Lưu quyền và thời hạn'}
 await audit(db,[id],now,label[path.split('/').pop()])
 return json({now,device:adminDevice(updated)})
}
export default {async fetch(req,env){
 try{return await handle(req,env)}catch{return error(503,'Máy chủ tạm thời không phản hồi.')}
}}

// Admin 135. Store only hashes of bearer keys. No session or OTP is logged.
const equal=(a,b)=>{let n=a.length^b.length;for(let i=0;i<a.length;i++)n|=a.charCodeAt(i)^b.charCodeAt(i);return !n}
const fingerprint=async s=>hex(await digest(s))
const base32='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
async function totp(secret,step){
 let bits=''
 for(const letter of secret)bits+=base32.indexOf(letter).toString(2).padStart(5,'0')
 const bytes=Uint8Array.from(bits.match(/.{8}/g),s=>parseInt(s,2))
 const key=await crypto.subtle.importKey('raw',bytes,{name:'HMAC',hash:'SHA-1'},false,['sign'])
 const input=new ArrayBuffer(8)
 new DataView(input).setBigUint64(0,BigInt(step))
 const result=new Uint8Array(await crypto.subtle.sign('HMAC',key,input))
 return String((new DataView(result.buffer).getUint32(result[19]&15)&2147483647)%1000000).padStart(6,'0')
}
async function auth(req,env,route,now){
 const raw=req.headers.get('X-Infinity-Admin')||''
 if(!/^(s\.)?[a-fA-F0-9]{64}$/.test(raw))return null
 const db=env.DB
 const cfg=await db.prepare('SELECT * FROM security WHERE id=1').first()??{generation:1}
 const hash=await fingerprint(raw)
 if(raw.startsWith('s.')){
  const row=await db.prepare('SELECT id FROM logins WHERE secret=? AND revoked=0 AND until>?').bind(hash,now).first()
  return row?{cfg,id:row.id}:null
 }
 if(!cfg.key_hash&&!env.ADMIN_KEY)return null
 if(!equal(hash,cfg.key_hash||await fingerprint(env.ADMIN_KEY)))return null
 if(cfg.otp&&route!=='login')return null
 return {cfg,id:''}
}
async function security(db,route,b,now,{cfg,id},root){
 const gen=cfg.generation
 const refused=()=>error(401,'Cần đăng nhập lại bằng khóa Admin và mã xác thực nếu đã bật.')
 if(route==='login'){
  if(id)return refused()
  const label=nicknameOf(b.label??'iPhone')
  if(!label)return error(400,'Tên phiên không hợp lệ.')
  await db.prepare('INSERT OR IGNORE INTO security(id) VALUES(1)').run()
  if(cfg.otp){
   if(!b.code)return error(403,'Nhập mã 6 số từ ứng dụng xác thực.')
   if(cfg.retry>now)return error(429,'Đợi 60 giây rồi nhập mã mới.')
   const step=Math.floor(now/30)
   let good=0
   for(const k of [step-1,step,step+1]){
    if(k>cfg.last_tick&&equal(await totp(cfg.otp,k),String(b.code)))good=k
   }
   if(!good){
    await db.prepare('UPDATE security SET failures=(failures+1)%5,retry=CASE WHEN failures>=4 THEN ? ELSE retry END WHERE id=1').bind(now+60).run()
    return error(403,'Mã sai hoặc đã dùng. Hãy đợi mã tiếp theo.')
   }
   if(!await db.prepare('UPDATE security SET failures=0,last_tick=? WHERE id=1 AND generation=? AND last_tick<? AND retry<=? RETURNING id').bind(good,gen,good,now).first())return refused()
  }
  const session='s.'+tokens()+tokens()
  const row=await db.prepare('INSERT INTO logins(id,secret,label,issued,until) SELECT ?,?,?,?,? FROM security WHERE id=1 AND generation=? RETURNING id')
   .bind(tokens(),await fingerprint(session),label,now,now+2592000,gen).first()
  if(!row)return refused()
  await db.prepare('DELETE FROM logins WHERE until<=?').bind(now).run()
  return json({session})
 }
 if(!id)return refused()
 if(route==='sessions'){
  const page=await db.prepare('SELECT id,label,issued,until,revoked FROM logins WHERE until>? ORDER BY issued DESC LIMIT 100').bind(now).all()
  return json({current:id,otp:!!cfg.otp,items:page.results})
 }
 if(route==='logout'){
  const which=b.id??id
  if(typeof which!=='string')return error(400,'Chọn phiên.')
  const rows=await db.prepare("UPDATE logins SET revoked=1 WHERE revoked=0 AND (id=? OR (?='others' AND id<>?)) RETURNING id").bind(which,which,id).all()
  return json({count:rows.results.length})
 }
 const enabled=route==='enroll'
 if(typeof b.key!=='string'||!equal(await fingerprint(b.key),cfg.key_hash||await fingerprint(root)))return refused()
 if(enabled){
  if(cfg.otp||typeof b.seed!=='string'||!/^[A-Z2-7]{32}$/.test(b.seed)||!equal(await totp(b.seed,Math.floor(now/30)),String(b.code)))
   return error(400,'Kiểm tra mã 6 số, thời gian và trạng thái xác thực.')
 }else if(route==='rotate'){
  if(typeof b.next!=='string'||!/^[a-fA-F0-9]{64}$/.test(b.next)||b.next===b.key)return error(400,'Cần một khóa mới khác khóa cũ.')
 }else if(route!=='unenroll'||!cfg.otp)return conflict()
 const hash=route==='rotate'?await fingerprint(b.next):cfg.key_hash
 const seed=enabled?b.seed:route==='unenroll'?'':cfg.otp
 const [result]=await db.batch([
  db.prepare('UPDATE security SET otp=?,key_hash=?,generation=generation+1,last_tick=? WHERE id=1 AND generation=? AND EXISTS(SELECT 1 FROM logins WHERE id=? AND revoked=0) RETURNING id')
   .bind(seed,hash,enabled?Math.floor(now/30):cfg.last_tick,gen,id),
  db.prepare('UPDATE logins SET revoked=1 WHERE id!=? AND EXISTS(SELECT 1 FROM security WHERE generation=?) AND EXISTS(SELECT 1 FROM logins WHERE id=? AND revoked=0)').bind(id,gen+1,id)
 ])
 return result.results.length?json({count:1}):conflict()
}
const tabs=['home','avatar','body','wifi','settings']
const studio=async db=>{
 const row=await db.prepare('SELECT * FROM studio WHERE id=1').first()
 return row?{...JSON.parse(row.layout),revision:row.revision}:{revision:0,order:tabs,hidden:[],labels:{},headline:'',banner:'',beta:false}
}
const clean=(s,n)=>typeof s==='string'&&s.length<=n&&!s.includes('\0')
async function design(db,b){
 if(!int(b.revision,0,2147483647)||!Array.isArray(b.order)||b.order.length!==5||!tabs.every(t=>b.order.includes(t))||
 !validLocks(b.hidden)||b.hidden.includes('settings')||!clean(b.headline,80)||!clean(b.banner,500)||typeof b.beta!=='boolean'||
 !b.labels||typeof b.labels!=='object'||Array.isArray(b.labels)||Object.entries(b.labels).some(([k,v])=>!features.has(k)||!clean(v,32)))return error(400,'Kiểm tra tên, thứ tự thẻ và nội dung trang chủ.')
 const {order,hidden,labels,headline,banner,beta}=b
 const layout=JSON.stringify({order,hidden,labels,headline,banner,beta})
 const row=b.revision?await db.prepare('UPDATE studio SET revision=revision+1,layout=? WHERE id=1 AND revision=? RETURNING revision').bind(layout,b.revision).first():await db.prepare('INSERT OR IGNORE INTO studio(id,revision,layout) VALUES(1,1,?) RETURNING revision').bind(layout).first()
 return row?json({count:1}):conflict()
}
function inHours(schedule,now){
 if(!schedule)return true
 const [a,b]=schedule.split('-').map(v=>Number(v.slice(0,2))*60+Number(v.slice(3)))
 const t=Math.floor((now+25200)/60)%1440
 return a<b?t>=a&&t<b:t>=a||t<b
}
async function effective(db,d,s,now){
 const layout=await studio(db)
 const ui=layout.beta&&!d?.beta?null:layout
 const locks=Array.from(new Set([...JSON.parse(d?.locks??'[]'),...(ui?.hidden??[])]))
 const state=grants(d,s,now)
 const inherited=!d||d.mode==='pending'
 if(s.catalog_locked&&!locks.includes('resources'))locks.push('resources')
 const canCreate=state==='active'&&!s.create_locked&&!!(inherited?s.default_create:d.can_create)
 const quota=quotaFor(d,s,state)
 const reason=d?.banned?'Admin đã cấm thiết bị.':s.paused?'Hệ thống đang bảo trì.':state==='expired'?'Gói đã hết hạn.':!inHours(d?.hours,now)?'Ngoài khung giờ '+d.hours+' (giờ Việt Nam).':state!=='active'?'Chưa được cấp đầy đủ quyền.':!canCreate?'Quyền tạo tệp đã tắt.':quota>=0&&quota<=(d?.used??0)?'Hết lượt xuất hoặc chưa mở tải.':''
 return {ui,locks,state,canCreate,quota,reason,inherited}
}

const kinds=['order','dealer','debt','coupon','template','news','poll','support','plan','task']
const voteCounts=`(SELECT count(*) FROM answers WHERE seq=e.seq AND vote=1) AS yes,
 (SELECT count(*) FROM answers WHERE seq=e.seq AND vote=0) AS no`
async function proAdmin(db,route,b,now){
 if(route==='studio')return json(await studio(db))
 if(route==='design')return design(db,b)
 if(['open-copy','read-copy'].includes(route))return openCopy(db,route,b,now)
 if(route==='overview-files'){
  const data=await db.prepare('SELECT count(*) total,coalesce(sum(bytes),0) bytes,coalesce(sum(hits),0) hits FROM shared_files WHERE sent>? AND (expires=0 OR expires>?)').bind(now-604800,now).first()
  return json(data)
 }
 if(route==='trash'){
  await db.prepare('DELETE FROM recycle WHERE removed<=?').bind(now-2592000).run()
  const a=await db.prepare("SELECT id,removed,json_extract(data,'$.nickname') nickname FROM recycle ORDER BY removed DESC LIMIT 200").all()
  return json({items:a.results})
 }
 if(route==='recover'||route==='purge'){
  if(!validID(b.id)||!int(b.removed,1,now))return error(400,'Kiểm tra máy.')
  const remove=db.prepare('DELETE FROM recycle WHERE id=? AND removed=? RETURNING id').bind(b.id,b.removed)
  if(route==='purge')return (await remove.first())?json({count:1}):conflict()
  const saved=await db.prepare('SELECT data FROM recycle WHERE id=? AND removed=? AND removed>?').bind(b.id,b.removed,now-2592000).first()
  if(!saved)return conflict()
  const d=JSON.parse(saved.data)
  const keys='id nickname cohort banned mode expires used quota can_create locks tags beta memo star hours seen build creates exports registered'.split(' ')
  const rev=initialRevision()
  await db.batch([
   db.prepare(`INSERT OR IGNORE INTO devices(${keys.join(',')},changed,revision) SELECT ${keys.map(()=>'?').join(',')},?,? FROM recycle WHERE id=? AND removed=?`).bind(...keys.map(k=>d[k]),now,rev,b.id,b.removed),
   db.prepare('DELETE FROM recycle WHERE id=? AND removed=? AND EXISTS(SELECT 1 FROM devices WHERE id=? AND revision=?) RETURNING id').bind(b.id,b.removed,b.id,rev)
  ])
  if(!await db.prepare('SELECT id FROM devices WHERE id=? AND revision=?').bind(b.id,rev).first())return error(409,'Máy đã đăng ký lại. Không ghi đè hồ sơ hiện tại.')
  await audit(db,[b.id],now,'Khôi phục từ thùng rác')
  return json({count:1})
 }
 if(['preview','profile','copy','credit','convert'].includes(route)){
  if(!validID(b.id))return error(400,'Chọn thiết bị.')
  const d=await db.prepare('SELECT * FROM devices WHERE id=?').bind(b.id).first()
  if(!d)return conflict()
  const service=await getService(db)
  if(route==='preview')return json({...await effective(db,d,service,now),minimum:service.min_build,device:adminDevice(d)})
  if(b.revision!==d.revision)return conflict()
  let set,args,label
  if(route==='profile'){
   if(!clean(b.tags,160)||!clean(b.memo,500)||!clean(b.hours,11)||b.hours&&!/^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/.test(b.hours)||b.hours&&b.hours.slice(0,5)===b.hours.slice(6)||typeof b.beta!=='boolean'||typeof b.star!=='boolean')return error(400,'Nhập giờ theo mẫu 08:00-22:30 hoặc để trống. Ghi chú tối đa 500 ký tự.')
   set='tags=?,memo=?,hours=?,beta=?,star=?';args=[b.tags.trim(),b.memo.trim(),b.hours,+b.beta,+b.star];label='Sửa hồ sơ và lịch'
  }else{
   if(d.banned)return error(403,'Thiết bị bị cấm.')
   if(route==='copy'&&validID(b.source)&&b.id!==b.source){
    const src=await db.prepare("SELECT * FROM devices WHERE id=? AND banned=0 AND mode!='pending'").bind(b.source).first()
    if(!src||src.revision!==b.sourceRevision)return conflict()
    set='mode=?,can_create=?,locks=?,quota=?,expires=?'
    args=[src.mode,src.can_create,src.locks,src.quota,src.expires];label='Sao chép quyền · '+src.id
   }else if(route==='credit'&&int(b.amount,1,1000000)&&d.mode==='full'&&d.quota>=0&&d.quota+b.amount<=1000000){
    set='quota=quota+?';args=[b.amount];label='Cộng '+b.amount+' lượt'
   }else if(route==='convert'&&d.mode==='full'&&int(b.days,1,3650)){
    set='expires=?';args=[now+b.days*86400];label='Đổi gói · '+b.days+' ngày'
   }else return error(400,'Kiểm tra nguồn, gói và hạn mức hiện tại.')
   set+=',undo_state='+snapshot;args.push(now+600)
  }
  const result=await db.prepare(`UPDATE devices SET ${set},revision=revision+1,changed=? WHERE id=? AND revision=? RETURNING *`).bind(...args,now,b.id,b.revision).first()
  if(!result)return conflict()
  await audit(db,[b.id],now,label)
  return json({device:adminDevice(result),now})
 }
 if(route==='entries'){
  const q=(b.q||'')
  if(!clean(q,100)||b.kind&&!kinds.includes(b.kind)||!int(b.before??Number.MAX_SAFE_INTEGER,1,Number.MAX_SAFE_INTEGER))return error(400,'Bộ lọc không hợp lệ.')
  const list=await db.prepare(`SELECT e.*,${voteCounts} FROM entries e WHERE (?='' OR kind=?) AND seq<? AND instr(lower(title||' '||detail||' '||owner),lower(?))>0 ORDER BY seq DESC LIMIT 100`)
   .bind(b.kind||'',b.kind||'',b.before??Number.MAX_SAFE_INTEGER,q).all()
  return json({items:list.results})
 }
 if(route==='entry'){
  const {kind,title,detail='',owner='',amount=0,url='',days=0,extra=''}=b
  if(!kinds.includes(kind)||kind==='support'||!clean(title,100)||!title.trim()||!clean(detail,800)||!clean(extra,200)||!clean(owner,80)||!int(amount,0,1e12)||!safeLink(url)||!int(days,0,3650))return error(400,'Kiểm tra tiêu đề, nội dung, ngày, số tiền và liên kết HTTPS.')
  if(['news','poll'].includes(kind)&&!safeLink(extra))return error(400,'Cần đường dẫn ảnh HTTPS.')
  let price=amount
  if(kind==='coupon'&&(!amount||amount>100))return error(400,'Giảm từ 1 đến 100%.')
  if(kind==='order'&&extra){
   const discount=await db.prepare("SELECT amount FROM entries WHERE kind='coupon' AND title=? AND closed=0 AND (deadline=0 OR deadline>?) ORDER BY seq DESC LIMIT 1").bind(extra,now).first()
   if(!discount)return error(400,'Không có mã giảm giá còn hạn.')
   price=Math.round(amount*(100-discount.amount)/100)
  }
  const record=await db.prepare('INSERT INTO entries(kind,owner,title,detail,amount,url,stamp,deadline,extra) VALUES(?,?,?,?,?,?,?,?,?) RETURNING seq')
   .bind(kind,owner,title.trim(),detail,price,url,now,days?now+days*86400:0,extra).first()
  return json(record)
 }
 if(route==='close'){
  if(!int(b.seq,1,Number.MAX_SAFE_INTEGER)||typeof b.closed!=='boolean')return conflict()
  const item=await db.prepare('UPDATE entries SET closed=? WHERE seq=? AND closed!=? RETURNING seq').bind(+b.closed,b.seq,+b.closed).first()
  return item?json(item):conflict()
 }
 if(route==='analytics'){
  const totals=await db.prepare(`SELECT count(*) FILTER(WHERE registered>?) fresh,
   (SELECT count(DISTINCT owner) FROM vouchers WHERE redeemed>0) users,
   (SELECT count(*) FROM (SELECT owner FROM vouchers WHERE redeemed>0 GROUP BY owner HAVING count(*)>1)) repeaters,
   (SELECT coalesce(sum(amount),0) FROM entries WHERE kind='debt' AND closed=0) debt,
   (SELECT coalesce(sum(amount),0) FROM entries WHERE kind='order' AND closed=1) sales FROM devices`).bind(now-2592000).first()
  const report=await db.prepare('SELECT build,kind,sum(total) total FROM telemetry WHERE day>=? GROUP BY build,kind ORDER BY build DESC LIMIT 200').bind(Math.floor((now+25200)/86400)-29).all()
  return json({...totals,items:report.results})
 }
 return null
}
async function phonePro(db,route,b,now,version,s,d,view){
 const id=d.id
 if(route==='metric'){
  if(b.consent!==true||!['open','createError','exportError','fileError'].includes(b.kind))return error(400,'Cần đồng ý gửi thống kê.')
  const day=Math.floor((now+25200)/86400)
  await db.prepare('INSERT INTO telemetry(day,build,kind,total) VALUES(?,?,?,1) ON CONFLICT(day,build,kind) DO UPDATE SET total=total+1').bind(day,version,b.kind).run()
  return json({count:1})
 }
 if(route==='community'){
  const list=await db.prepare(`SELECT e.*,${voteCounts},(SELECT vote FROM answers WHERE seq=e.seq AND owner=?) voted FROM entries e
   WHERE ((kind IN ('news','poll') AND closed=0 AND (owner='' OR owner=?) AND (deadline=0 OR deadline>?)) OR (kind='support' AND owner=?)) ORDER BY seq DESC LIMIT 60`)
   .bind(id,d.cohort,now,id).all()
  return json({items:list.results})
 }
 if(route==='support'){
  if(!clean(b.text,800)||!b.text.trim())return error(400,'Nhập từ 1 đến 800 ký tự.')
  const result=await db.prepare(`INSERT INTO entries(kind,owner,title,detail,amount,url,stamp,deadline)
   SELECT 'support',?,'Yêu cầu hỗ trợ',?,0,'',?,0 WHERE (SELECT count(*) FROM entries WHERE kind='support' AND owner=? AND stamp>?)<5 RETURNING seq`)
   .bind(id,b.text.trim(),now,id,now-3600).first()
  return result?json(result):error(429,'Tối đa 5 yêu cầu mỗi giờ.')
 }
 if(route==='vote'){
  if(!int(b.vote,0,1)||!int(b.seq,1,Number.MAX_SAFE_INTEGER))return conflict()
  const item=await db.prepare(`INSERT OR IGNORE INTO answers(seq,owner,vote)
   SELECT seq,?,? FROM entries WHERE seq=? AND closed=0 AND kind='poll' AND (owner='' OR owner=?) AND (deadline=0 OR deadline>?) RETURNING seq`)
   .bind(id,b.vote,b.seq,d.cohort,now).first()
  return item?json(item):conflict()
 }
 return receiveCopy(db,route,b,now,version,s,d,view)
}

// Parts are immutable and tied to a random upload ID. A completed copy is
// visible only after quota and upload state change in one transaction.
const partSize=1048576
const copyKey=s=>typeof s==='string'&&/^[A-F0-9]{32}$/.test(s)
async function protect(pass,salt){
 const k=await crypto.subtle.importKey('raw',encoder.encode(pass),'PBKDF2',false,['deriveBits'])
 return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encoder.encode(salt),iterations:100000},k,256)))
}
async function cleanCopies(db,now){
 await db.batch([
  db.prepare('DELETE FROM uploads WHERE started<=?').bind(now-3600),
  db.prepare('DELETE FROM shared_files WHERE sent<=? OR (expires>0 AND expires<=?)').bind(now-604800,now),
  db.prepare('DELETE FROM reads WHERE until<=?').bind(now),
  db.prepare("DELETE FROM segments WHERE id IN (SELECT DISTINCT id FROM segments WHERE NOT EXISTS(SELECT 1 FROM uploads WHERE uploads.id=segments.id) AND NOT EXISTS(SELECT 1 FROM shared_files WHERE stamp=segments.id) LIMIT 8)")
 ])
}
async function receiveCopy(db,route,b,now,version,s,d,view){
 if(view.quota===0||view.state!=='active'||d.mode!=='full'||view.locks.includes('history'))return error(403,'Cần quyền riêng và quyền Thư viện.')
 const owner=d.id
 if(route==='start-copy'){
  const {name,bytes,days,hits,pass,features}=b
  if(!clean(name,200)||!name.trim()||name.startsWith('.')||/[\\/\p{Cc}\u202A-\u202E\u2066-\u2069]/u.test(name)||!int(bytes,1,50*partSize)||!int(days,1,7)||!int(hits,0,100)||!clean(pass,128)||pass&&pass.length<8||!validLocks(features)||features.some(f=>view.locks.includes(f)))return error(400,'Kiểm tra tên, quyền, mật khẩu và dung lượng tối đa 50 MiB.')
  if(view.quota>=0&&d.used>=view.quota)return error(403,'Đã hết lượt.')
  await cleanCopies(db,now)
  const id=tokens()
  const row=await db.prepare(`INSERT INTO uploads(id,owner,name,bytes,started,verifier,hits,days,features)
    SELECT ?,?,?,?,?,?,?,?,? WHERE (SELECT count(*) FROM uploads WHERE owner=?)<3 AND (SELECT count(*) FROM shared_files WHERE owner=?)<10 RETURNING id`)
   .bind(id,owner,name,bytes,now,pass?await protect(pass,id):'',hits,days,JSON.stringify(features),owner,owner).first()
  return row?json(row):error(409,'Mỗi máy có tối đa 3 lượt gửi dở trong một giờ và 10 bản đã chia sẻ.')
 }
 if(!copyKey(b.id))return conflict()
 const u=await db.prepare('SELECT * FROM uploads WHERE owner=? AND id=? AND started>?').bind(owner,b.id,now-3600).first()
 if(!u||JSON.parse(u.features).some(f=>view.locks.includes(f)))return conflict()
 const count=Math.ceil(u.bytes/partSize)
 if(route==='segment'){
  if(!int(b.part,0,count-1)||!clean(b.data,1398104))return conflict()
  let raw
  try{raw=atob(b.data)}catch{return error(400,'Phần tệp lỗi.')}
  if(raw.length!==Math.min(partSize,u.bytes-b.part*partSize)||btoa(raw)!==b.data)return error(400,'Sai kích thước.')
  const hash=await fingerprint(b.data)
  const row=await db.prepare('INSERT INTO segments(id,part,hash,content) VALUES(?,?,?,?) ON CONFLICT(id,part) DO UPDATE SET hash=excluded.hash WHERE hash=excluded.hash RETURNING part').bind(b.id,b.part,hash,b.data).first()
  return row?json({count:1}):conflict()
 }
 const parts=await db.prepare('SELECT hash FROM segments WHERE id=? ORDER BY part').bind(b.id).all()
 if(parts.results.length!==count)return error(409,'Chưa nhận đủ các phần tệp.')
 const mark=await fingerprint(parts.results.map(p=>p.hash).join(''))
 const [add]=await db.batch([
  db.prepare(`INSERT OR IGNORE INTO shared_files(owner,nonce,stamp,name,bytes,sent,payload,limit_count,expires,verifier,fingerprint)
    SELECT owner,uploads.id,uploads.id,name,bytes,?,'',hits,?+days*86400,verifier,? FROM uploads JOIN devices d ON d.id=owner
    WHERE uploads.id=? AND owner=? AND d.revision=? AND (quota=-1 OR used<quota) AND (?<0 OR used<?)
    AND (SELECT count(*) FROM shared_files WHERE owner=?)<10
    AND NOT EXISTS(SELECT 1 FROM service WHERE paused=1 OR min_build>? OR revision!=?) RETURNING seq`)
    .bind(now,now,mark,b.id,owner,d.revision,view.quota,view.quota,owner,version,s.revision),
  db.prepare('UPDATE devices SET used=used+1,exports=exports+1 WHERE id=? AND EXISTS(SELECT 1 FROM uploads JOIN shared_files ON uploads.id=shared_files.stamp WHERE uploads.id=?)').bind(owner,b.id),
  db.prepare('DELETE FROM uploads WHERE id=?').bind(b.id)
 ])
 if(!add.results.length){await cleanCopies(db,now);return error(409,'Tệp đã được gửi hoặc quyền vừa thay đổi. Chưa trừ lượt mới.')}
 await audit(db,[owner],now,'Chia sẻ bản sao với Admin')
 try{await logUsage(db,'export',now)}catch{}
 return json(add.results[0])
}
async function openCopy(db,route,b,now){
 if(route==='read-copy'){
  if(!copyKey(b.ticket)||!int(b.part,0,49))return conflict()
  const r=await db.prepare('SELECT p.content data FROM reads r JOIN shared_files f ON f.seq=r.seq JOIN segments p ON p.id=f.stamp WHERE r.secret=? AND r.until>? AND f.expires>? AND p.part=?').bind(await fingerprint(b.ticket),now,now,b.part).first()
  return r?json(r):conflict()
 }
 if(!int(b.seq,1,Number.MAX_SAFE_INTEGER)||!clean(b.pass,128))return conflict()
 const f=await db.prepare("SELECT stamp,verifier FROM shared_files WHERE seq=? AND expires>? AND fingerprint!=''").bind(b.seq,now).first()
 if(!f)return conflict()
 if(f.verifier&&!equal(f.verifier,await protect(b.pass,f.stamp)))return error(403,'Mật khẩu tệp không đúng.')
 const ticket=tokens()
 const secret=await fingerprint(ticket)
 const [row]=await db.batch([
  db.prepare('INSERT INTO reads(secret,seq,until) SELECT ?,seq,? FROM shared_files WHERE seq=? AND expires>? AND (limit_count=0 OR hits<limit_count) RETURNING seq').bind(secret,now+1200,b.seq,now),
  db.prepare('UPDATE shared_files SET hits=hits+1 WHERE seq=? AND EXISTS(SELECT 1 FROM reads WHERE secret=?)').bind(b.seq,secret)
 ])
 return row.results.length?json({ticket}):error(403,'Tệp đã hết lượt hoặc hết hạn.')
}
