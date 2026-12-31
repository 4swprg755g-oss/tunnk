"""Offline checks on our single-architecture ad hoc package."""
from pathlib import Path
import hashlib, io, plistlib, struct, subprocess, sys, tarfile
blob = Path(sys.argv[1])
def deb(*args):
    return subprocess.check_output(["dpkg-deb", *args[:1], str(blob), *args[1:]])
assert deb("-f", "Architecture").strip()==b"iphoneos-arm64"
def members(option):
    with tarfile.open(fileobj=io.BytesIO(deb(option))) as t:
        result={}
        for member in t:
            if member.isdir(): continue
            assert member.isfile() and member.uid==0 and member.gid==0
            result[member.name.removeprefix("./")] = t.extractfile(member).read()
        return result
content=members("--fsys-tarfile")
assert set(members("--ctrl-tarfile"))=={"control"}
path="var/jb/Library/MobileSubstrate/DynamicLibraries/InfinityWiFi"
assert set(content)=={path+".plist",path+".dylib"}
assert plistlib.loads(content[path+".plist"])=={"Filter":{"Bundles":["com.apple.springboard"]}}
binary=content[path+".dylib"]
magic,cpu,subtype,kind,count,length=struct.unpack_from("<6I",binary)
assert (magic,cpu,subtype,kind)==(0xfeedfacf,0x100000c,0x80000002,6)
p=32
cs=None
libs=[]
for i in range(count):
    command,size=struct.unpack_from("<II",binary,p)
    if command==0xc: libs.append(binary[p+24:p+size].split(b"\0")[0].decode())
    if command==0x1d:
        offset,sz=struct.unpack_from("<II",binary,p+8)
        cs=binary[offset:offset+sz]
    if command==0x32:
        platform,target=struct.unpack_from("<II",binary,p+8)
        assert platform==2 and target <= (18 << 16)
    p+=size
assert p==length+32 and cs
assert libs and all(lib.startswith(("/System/Library/Frameworks/","/usr/lib/")) for lib in libs)
assert b"SBWiFiManager" in binary and b"rebind_symbols" not in binary
assert struct.unpack_from(">I",cs)[0]==0xfade0cc0
idx=struct.unpack_from(">I",cs,16)[0]
cd=cs[idx:]
magic,size,version,flags,entry,name,special,pages,limit,unit,method,_,bits=struct.unpack_from(">9I4B",cd)
assert magic==0xfade0c02 and limit==offset and unit==32 and method==2 and flags&2
step=1<<bits
assert pages==(limit+step-1)//step
for i in range(pages):
    b=binary[i*step:min((i+1)*step,limit)]
    assert hashlib.sha256(b).digest()==cd[entry+i*unit:entry+(i+1)*unit]
print("PASS arm64e iOS dylib, %d signed pages, scope, package paths and no installation scripts" % pages)
