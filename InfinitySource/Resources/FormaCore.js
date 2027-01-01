var FormaNative=(()=>{var _s=Object.defineProperty;var ga=Object.getOwnPropertyDescriptor;var va=Object.getOwnPropertyNames;var _a=Object.prototype.hasOwnProperty;var xa=(r,e)=>{for(var t in e)_s(r,t,{get:e[t],enumerable:!0})},ya=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of va(e))!_a.call(r,i)&&i!==t&&_s(r,i,{get:()=>e[i],enumerable:!(n=ga(e,i))||n.enumerable});return r};var Ma=r=>ya(_s({},"__esModule",{value:!0}),r);var zu={};xa(zu,{archive:()=>ia,bake:()=>No,run:()=>Bu});var Ii=0,ro=1;var Bs=1;var zs=100;var ks=204,Vs=205;var er=0,tr=1,nr=2,Bn=3,ir=4,sr=5,rr=6,or=7,oo=0;var ar=300;var Hs=1e3,Fn=1001,Gs=1002;var ao=1006;var co=1008;var lo=1009;var ho=1015;var uo=1023;var zn=2300,Li=2301,Ri=2302,Ws=2400,Xs=2401,qs=2402;var fo=0;var cr="",Ge="srgb",Ys="srgb-linear",Zs="linear",Pi="srgb";var Zt=7680;var Js=519;var Ks=35044;var Nn=2e3,$s=2001;var Jt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wr=1234567,po=Math.PI/180,lr=180/Math.PI;function yn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[r&255]+Ce[r>>8&255]+Ce[r>>16&255]+Ce[r>>24&255]+"-"+Ce[e&255]+Ce[e>>8&255]+"-"+Ce[e>>16&15|64]+Ce[e>>24&255]+"-"+Ce[t&63|128]+Ce[t>>8&255]+"-"+Ce[t>>16&255]+Ce[t>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function ee(r,e,t){return Math.max(e,Math.min(t,r))}function hr(r,e){return(r%e+e)%e}function ba(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Sa(r,e,t){return r!==e?(t-r)/(e-r):0}function On(r,e,t){return(1-t)*r+t*e}function wa(r,e,t,n){return On(r,e,1-Math.exp(-t*n))}function Aa(r,e=1){return e-Math.abs(hr(r,e*2)-e)}function Ta(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Ea(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Ca(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ra(r,e){return r+Math.random()*(e-r)}function Pa(r){return r*(.5-Math.random())}function Ia(r){r!==void 0&&(Wr=r);let e=Wr+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function La(r){return r*po}function Da(r){return r*lr}function Ua(r){return(r&r-1)===0&&r!==0}function Fa(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Na(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Oa(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),h=s((e+n)/2),l=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),p=s((n-e)/2),d=a((n-e)/2);switch(i){case"XYX":r.set(o*l,c*u,c*f,o*h);break;case"YZY":r.set(c*f,o*l,c*u,o*h);break;case"ZXZ":r.set(c*u,c*f,o*l,o*h);break;case"XZX":r.set(o*l,c*d,c*p,o*h);break;case"YXY":r.set(c*p,o*l,c*d,o*h);break;case"ZYZ":r.set(c*d,c*p,o*l,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function De(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ur={DEG2RAD:po,RAD2DEG:lr,generateUUID:yn,clamp:ee,euclideanModulo:hr,mapLinear:ba,inverseLerp:Sa,lerp:On,damp:wa,pingpong:Aa,smoothstep:Ta,smootherstep:Ea,randInt:Ca,randFloat:Ra,randFloatSpread:Pa,seededRandom:Ia,degToRad:La,radToDeg:Da,isPowerOfTwo:Ua,ceilPowerOfTwo:Fa,floorPowerOfTwo:Na,setQuaternionFromProperEuler:Oa,normalize:De,denormalize:mn},Me=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Z=class r{constructor(e,t,n,i,s,a,o,c,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,h)}set(e,t,n,i,s,a,o,c,h){let l=this.elements;return l[0]=e,l[1]=i,l[2]=o,l[3]=t,l[4]=s,l[5]=c,l[6]=n,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],l=n[4],u=n[7],f=n[2],p=n[5],d=n[8],m=i[0],g=i[3],_=i[6],w=i[1],A=i[4],v=i[7],y=i[2],b=i[5],S=i[8];return s[0]=a*m+o*w+c*y,s[3]=a*g+o*A+c*b,s[6]=a*_+o*v+c*S,s[1]=h*m+l*w+u*y,s[4]=h*g+l*A+u*b,s[7]=h*_+l*v+u*S,s[2]=f*m+p*w+d*y,s[5]=f*g+p*A+d*b,s[8]=f*_+p*v+d*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8];return t*a*l-t*o*h-n*s*l+n*o*c+i*s*h-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],u=l*a-o*h,f=o*c-l*s,p=h*s-a*c,d=t*u+n*f+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return e[0]=u*m,e[1]=(i*h-l*n)*m,e[2]=(o*n-i*a)*m,e[3]=f*m,e[4]=(l*t-i*c)*m,e[5]=(i*s-o*t)*m,e[6]=p*m,e[7]=(n*c-h*t)*m,e[8]=(a*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),h=Math.sin(s);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-i*h,i*c,-i*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xs.makeScale(e,t)),this}rotate(e){return this.premultiply(xs.makeRotation(-e)),this}translate(e,t){return this.premultiply(xs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xs=new Z;function mo(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function js(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var Xr=new Z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qr=new Z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ba(){let r={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Pi&&(i.r=gt(i.r),i.g=gt(i.g),i.b=gt(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pi&&(i.r=gn(i.r),i.g=gn(i.g),i.b=gn(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===cr?Zs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ys]:{primaries:e,whitePoint:n,transfer:Zs,toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:e,whitePoint:n,transfer:Pi,toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),r}var He=Ba();function gt(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function gn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var rn,Di=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rn===void 0&&(rn=js("canvas")),rn.width=e.width,rn.height=e.height;let n=rn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=rn}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=gt(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gt(t[n]/255)*255):t[n]=gt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},za=0,Ui=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:za++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ys(i[a].image)):s.push(ys(i[a]))}else s=ys(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ys(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Di.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ka=0,vn=class r extends Jt{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Fn,i=Fn,s=ao,a=co,o=uo,c=lo,h=r.DEFAULT_ANISOTROPY,l=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ka++}),this.uuid=yn(),this.name="",this.source=new Ui(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ar)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case Gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case Gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=ar;vn.DEFAULT_ANISOTROPY=1;var _n=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,h=c[0],l=c[4],u=c[8],f=c[1],p=c[5],d=c[9],m=c[2],g=c[6],_=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+m)<.1&&Math.abs(d+g)<.1&&Math.abs(h+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(h+1)/2,v=(p+1)/2,y=(_+1)/2,b=(l+f)/4,S=(u+m)/4,T=(d+g)/4;return A>v&&A>y?A<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(A),i=b/n,s=S/n):v>y?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=b/i,s=T/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=S/s,i=T/s),this.set(n,i,s,t),this}let w=Math.sqrt((g-d)*(g-d)+(u-m)*(u-m)+(f-l)*(f-l));return Math.abs(w)<.001&&(w=1),this.x=(g-d)/w,this.y=(u-m)/w,this.z=(f-l)/w,this.w=Math.acos((h+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this.z=ee(this.z,e.z,t.z),this.w=ee(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this.z=ee(this.z,e,t),this.w=ee(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var de=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],h=n[i+1],l=n[i+2],u=n[i+3],f=s[a+0],p=s[a+1],d=s[a+2],m=s[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=d,e[t+3]=m;return}if(u!==m||c!==f||h!==p||l!==d){let g=1-o,_=c*f+h*p+l*d+u*m,w=_>=0?1:-1,A=1-_*_;if(A>Number.EPSILON){let y=Math.sqrt(A),b=Math.atan2(y,_*w);g=Math.sin(g*b)/y,o=Math.sin(o*b)/y}let v=o*w;if(c=c*g+f*v,h=h*g+p*v,l=l*g+d*v,u=u*g+m*v,g===1-o){let y=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=y,h*=y,l*=y,u*=y}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],h=n[i+2],l=n[i+3],u=s[a],f=s[a+1],p=s[a+2],d=s[a+3];return e[t]=o*d+l*u+c*p-h*f,e[t+1]=c*d+l*f+h*u-o*p,e[t+2]=h*d+l*p+o*f-c*u,e[t+3]=l*d-o*u-c*f-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),l=o(i/2),u=o(s/2),f=c(n/2),p=c(i/2),d=c(s/2);switch(a){case"XYZ":this._x=f*l*u+h*p*d,this._y=h*p*u-f*l*d,this._z=h*l*d+f*p*u,this._w=h*l*u-f*p*d;break;case"YXZ":this._x=f*l*u+h*p*d,this._y=h*p*u-f*l*d,this._z=h*l*d-f*p*u,this._w=h*l*u+f*p*d;break;case"ZXY":this._x=f*l*u-h*p*d,this._y=h*p*u+f*l*d,this._z=h*l*d+f*p*u,this._w=h*l*u-f*p*d;break;case"ZYX":this._x=f*l*u-h*p*d,this._y=h*p*u+f*l*d,this._z=h*l*d-f*p*u,this._w=h*l*u+f*p*d;break;case"YZX":this._x=f*l*u+h*p*d,this._y=h*p*u+f*l*d,this._z=h*l*d-f*p*u,this._w=h*l*u-f*p*d;break;case"XZY":this._x=f*l*u-h*p*d,this._y=h*p*u-f*l*d,this._z=h*l*d+f*p*u,this._w=h*l*u+f*p*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],h=t[2],l=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(s-h)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(l-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-h)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+h)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ee(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,h=t._z,l=t._w;return this._x=n*l+a*o+i*h-s*c,this._y=i*l+a*c+s*o-n*h,this._z=s*l+a*h+n*c-i*o,this._w=a*l-n*o-i*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,o),u=Math.sin((1-t)*l)/h,f=Math.sin(t*l)/h;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*i-o*n),l=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*h+a*u-o*l,this.y=n+c*l+o*h-s*u,this.z=i+c*u+s*l-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this.z=ee(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this.z=ee(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ms.copy(this).projectOnVector(e),this.sub(Ms)}reflect(e){return this.sub(Ms.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ms=new M,Yr=new de,$e=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ze.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ze.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ze.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ze):Ze.fromBufferAttribute(s,a),Ze.applyMatrix4(e.matrixWorld),this.expandByPoint(Ze);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fi.copy(n.boundingBox)),fi.applyMatrix4(e.matrixWorld),this.union(fi)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ze),Ze.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(In),di.subVectors(this.max,In),on.subVectors(e.a,In),an.subVectors(e.b,In),cn.subVectors(e.c,In),Et.subVectors(an,on),Ct.subVectors(cn,an),Xt.subVectors(on,cn);let t=[0,-Et.z,Et.y,0,-Ct.z,Ct.y,0,-Xt.z,Xt.y,Et.z,0,-Et.x,Ct.z,0,-Ct.x,Xt.z,0,-Xt.x,-Et.y,Et.x,0,-Ct.y,Ct.x,0,-Xt.y,Xt.x,0];return!bs(t,on,an,cn,di)||(t=[1,0,0,0,1,0,0,0,1],!bs(t,on,an,cn,di))?!1:(pi.crossVectors(Et,Ct),t=[pi.x,pi.y,pi.z],bs(t,on,an,cn,di))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ze).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ze).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ut[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ut[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ut[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ut[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ut[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ut[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ut[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ut[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ut),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ut=[new M,new M,new M,new M,new M,new M,new M,new M],Ze=new M,fi=new $e,on=new M,an=new M,cn=new M,Et=new M,Ct=new M,Xt=new M,In=new M,di=new M,pi=new M,qt=new M;function bs(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){qt.fromArray(r,s);let o=i.x*Math.abs(qt.x)+i.y*Math.abs(qt.y)+i.z*Math.abs(qt.z),c=e.dot(qt),h=t.dot(qt),l=n.dot(qt);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var Va=new $e,Ln=new M,Ss=new M,kn=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Va.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ln.subVectors(e,this.center);let t=Ln.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ln,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ss.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ln.copy(e.center).add(Ss)),this.expandByPoint(Ln.copy(e.center).sub(Ss))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ft=new M,ws=new M,mi=new M,Rt=new M,As=new M,gi=new M,Ts=new M,Fi=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ft)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ft.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ft.copy(this.origin).addScaledVector(this.direction,t),ft.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ws.copy(e).add(t).multiplyScalar(.5),mi.copy(t).sub(e).normalize(),Rt.copy(this.origin).sub(ws);let s=e.distanceTo(t)*.5,a=-this.direction.dot(mi),o=Rt.dot(this.direction),c=-Rt.dot(mi),h=Rt.lengthSq(),l=Math.abs(1-a*a),u,f,p,d;if(l>0)if(u=a*c-o,f=a*o-c,d=s*l,u>=0)if(f>=-d)if(f<=d){let m=1/l;u*=m,f*=m,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+h}else f=s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+h;else f=-s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+h;else f<=-d?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+h):f<=d?(u=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+h):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+h);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ws).addScaledVector(mi,f),p}intersectSphere(e,t){ft.subVectors(e.center,this.origin);let n=ft.dot(this.direction),i=ft.dot(ft)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,i=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,i=(e.min.x-f.x)*h),l>=0?(s=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(s=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ft)!==null}intersectTriangle(e,t,n,i,s){As.subVectors(t,e),gi.subVectors(n,e),Ts.crossVectors(As,gi);let a=this.direction.dot(Ts),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rt.subVectors(this.origin,e);let c=o*this.direction.dot(gi.crossVectors(Rt,gi));if(c<0)return null;let h=o*this.direction.dot(As.cross(Rt));if(h<0||c+h>a)return null;let l=-o*Rt.dot(Ts);return l<0?null:this.at(l/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class r{constructor(e,t,n,i,s,a,o,c,h,l,u,f,p,d,m,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,h,l,u,f,p,d,m,g)}set(e,t,n,i,s,a,o,c,h,l,u,f,p,d,m,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=a,_[9]=o,_[13]=c,_[2]=h,_[6]=l,_[10]=u,_[14]=f,_[3]=p,_[7]=d,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ln.setFromMatrixColumn(e,0).length(),s=1/ln.setFromMatrixColumn(e,1).length(),a=1/ln.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),h=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*l,p=a*u,d=o*l,m=o*u;t[0]=c*l,t[4]=-c*u,t[8]=h,t[1]=p+d*h,t[5]=f-m*h,t[9]=-o*c,t[2]=m-f*h,t[6]=d+p*h,t[10]=a*c}else if(e.order==="YXZ"){let f=c*l,p=c*u,d=h*l,m=h*u;t[0]=f+m*o,t[4]=d*o-p,t[8]=a*h,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=p*o-d,t[6]=m+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*l,p=c*u,d=h*l,m=h*u;t[0]=f-m*o,t[4]=-a*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*l,t[9]=m-f*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*l,p=a*u,d=o*l,m=o*u;t[0]=c*l,t[4]=d*h-p,t[8]=f*h+m,t[1]=c*u,t[5]=m*h+f,t[9]=p*h-d,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*h,d=o*c,m=o*h;t[0]=c*l,t[4]=m-f*u,t[8]=d*u+p,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-h*l,t[6]=p*u+d,t[10]=f-m*u}else if(e.order==="XZY"){let f=a*c,p=a*h,d=o*c,m=o*h;t[0]=c*l,t[4]=-u,t[8]=h*l,t[1]=f*u+m,t[5]=a*l,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*l,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ha,e,Ga)}lookAt(e,t,n){let i=this.elements;return Ne.subVectors(e,t),Ne.lengthSq()===0&&(Ne.z=1),Ne.normalize(),Pt.crossVectors(n,Ne),Pt.lengthSq()===0&&(Math.abs(n.z)===1?Ne.x+=1e-4:Ne.z+=1e-4,Ne.normalize(),Pt.crossVectors(n,Ne)),Pt.normalize(),vi.crossVectors(Ne,Pt),i[0]=Pt.x,i[4]=vi.x,i[8]=Ne.x,i[1]=Pt.y,i[5]=vi.y,i[9]=Ne.y,i[2]=Pt.z,i[6]=vi.z,i[10]=Ne.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],l=n[1],u=n[5],f=n[9],p=n[13],d=n[2],m=n[6],g=n[10],_=n[14],w=n[3],A=n[7],v=n[11],y=n[15],b=i[0],S=i[4],T=i[8],E=i[12],D=i[1],C=i[5],R=i[9],U=i[13],z=i[2],q=i[6],G=i[10],V=i[14],$=i[3],H=i[7],se=i[11],ie=i[15];return s[0]=a*b+o*D+c*z+h*$,s[4]=a*S+o*C+c*q+h*H,s[8]=a*T+o*R+c*G+h*se,s[12]=a*E+o*U+c*V+h*ie,s[1]=l*b+u*D+f*z+p*$,s[5]=l*S+u*C+f*q+p*H,s[9]=l*T+u*R+f*G+p*se,s[13]=l*E+u*U+f*V+p*ie,s[2]=d*b+m*D+g*z+_*$,s[6]=d*S+m*C+g*q+_*H,s[10]=d*T+m*R+g*G+_*se,s[14]=d*E+m*U+g*V+_*ie,s[3]=w*b+A*D+v*z+y*$,s[7]=w*S+A*C+v*q+y*H,s[11]=w*T+A*R+v*G+y*se,s[15]=w*E+A*U+v*V+y*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],h=e[13],l=e[2],u=e[6],f=e[10],p=e[14],d=e[3],m=e[7],g=e[11],_=e[15];return d*(+s*c*u-i*h*u-s*o*f+n*h*f+i*o*p-n*c*p)+m*(+t*c*p-t*h*f+s*a*f-i*a*p+i*h*l-s*c*l)+g*(+t*h*u-t*o*p-s*a*u+n*a*p+s*o*l-n*h*l)+_*(-i*o*l-t*c*u+t*o*f+i*a*u-n*a*f+n*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],u=e[9],f=e[10],p=e[11],d=e[12],m=e[13],g=e[14],_=e[15],w=u*g*h-m*f*h+m*c*p-o*g*p-u*c*_+o*f*_,A=d*f*h-l*g*h-d*c*p+a*g*p+l*c*_-a*f*_,v=l*m*h-d*u*h+d*o*p-a*m*p-l*o*_+a*u*_,y=d*u*c-l*m*c-d*o*f+a*m*f+l*o*g-a*u*g,b=t*w+n*A+i*v+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=w*S,e[1]=(m*f*s-u*g*s-m*i*p+n*g*p+u*i*_-n*f*_)*S,e[2]=(o*g*s-m*c*s+m*i*h-n*g*h-o*i*_+n*c*_)*S,e[3]=(u*c*s-o*f*s-u*i*h+n*f*h+o*i*p-n*c*p)*S,e[4]=A*S,e[5]=(l*g*s-d*f*s+d*i*p-t*g*p-l*i*_+t*f*_)*S,e[6]=(d*c*s-a*g*s-d*i*h+t*g*h+a*i*_-t*c*_)*S,e[7]=(a*f*s-l*c*s+l*i*h-t*f*h-a*i*p+t*c*p)*S,e[8]=v*S,e[9]=(d*u*s-l*m*s-d*n*p+t*m*p+l*n*_-t*u*_)*S,e[10]=(a*m*s-d*o*s+d*n*h-t*m*h-a*n*_+t*o*_)*S,e[11]=(l*o*s-a*u*s-l*n*h+t*u*h+a*n*p-t*o*p)*S,e[12]=y*S,e[13]=(l*m*i-d*u*i+d*n*f-t*m*f-l*n*g+t*u*g)*S,e[14]=(d*o*i-a*m*i-d*n*c+t*m*c+a*n*g-t*o*g)*S,e[15]=(a*u*i-l*o*i+l*n*c-t*u*c-a*n*f+t*o*f)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,h=s*a,l=s*o;return this.set(h*a+n,h*o-i*c,h*c+i*o,0,h*o+i*c,l*o+n,l*c-i*a,0,h*c-i*o,l*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,h=s+s,l=a+a,u=o+o,f=s*h,p=s*l,d=s*u,m=a*l,g=a*u,_=o*u,w=c*h,A=c*l,v=c*u,y=n.x,b=n.y,S=n.z;return i[0]=(1-(m+_))*y,i[1]=(p+v)*y,i[2]=(d-A)*y,i[3]=0,i[4]=(p-v)*b,i[5]=(1-(f+_))*b,i[6]=(g+w)*b,i[7]=0,i[8]=(d+A)*S,i[9]=(g-w)*S,i[10]=(1-(f+m))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ln.set(i[0],i[1],i[2]).length(),a=ln.set(i[4],i[5],i[6]).length(),o=ln.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Je.copy(this);let h=1/s,l=1/a,u=1/o;return Je.elements[0]*=h,Je.elements[1]*=h,Je.elements[2]*=h,Je.elements[4]*=l,Je.elements[5]*=l,Je.elements[6]*=l,Je.elements[8]*=u,Je.elements[9]*=u,Je.elements[10]*=u,t.setFromRotationMatrix(Je),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Nn){let c=this.elements,h=2*s/(t-e),l=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,d;if(o===Nn)p=-(a+s)/(a-s),d=-2*a*s/(a-s);else if(o===$s)p=-a/(a-s),d=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Nn){let c=this.elements,h=1/(t-e),l=1/(n-i),u=1/(a-s),f=(t+e)*h,p=(n+i)*l,d,m;if(o===Nn)d=(a+s)*u,m=-2*u;else if(o===$s)d=s*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=m,c[14]=-d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ln=new M,Je=new me,Ha=new M(0,0,0),Ga=new M(1,1,1),Pt=new M,vi=new M,Ne=new M,Zr=new me,Jr=new de,Kt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],h=i[5],l=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jr.setFromEuler(this),this.setFromQuaternion(Jr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var Ni=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wa=0,Kr=new M,hn=new de,dt=new me,_i=new M,Dn=new M,Xa=new M,qa=new de,$r=new M(1,0,0),jr=new M(0,1,0),Qr=new M(0,0,1),eo={type:"added"},Ya={type:"removed"},un={type:"childadded",child:null},Es={type:"childremoved",child:null},_t=class r extends Jt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wa++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new M,t=new Kt,n=new de,i=new M(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new Z}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ni,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.multiply(hn),this}rotateOnWorldAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.premultiply(hn),this}rotateX(e){return this.rotateOnAxis($r,e)}rotateY(e){return this.rotateOnAxis(jr,e)}rotateZ(e){return this.rotateOnAxis(Qr,e)}translateOnAxis(e,t){return Kr.copy(e).applyQuaternion(this.quaternion),this.position.add(Kr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($r,e)}translateY(e){return this.translateOnAxis(jr,e)}translateZ(e){return this.translateOnAxis(Qr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_i.copy(e):_i.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dt.lookAt(Dn,_i,this.up):dt.lookAt(_i,Dn,this.up),this.quaternion.setFromRotationMatrix(dt),i&&(dt.extractRotation(i.matrixWorld),hn.setFromRotationMatrix(dt),this.quaternion.premultiply(hn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eo),un.child=e,this.dispatchEvent(un),un.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ya),Es.child=e,this.dispatchEvent(Es),Es.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dt.multiply(e.parent.matrixWorld)),e.applyMatrix4(dt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eo),un.child=e,this.dispatchEvent(un),un.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,e,Xa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,qa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),l=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let c=[];for(let h in o){let l=o[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_t.DEFAULT_UP=new M(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ke=new M,pt=new M,Cs=new M,mt=new M,fn=new M,dn=new M,to=new M,Rs=new M,Ps=new M,Is=new M,Ls=new _n,Ds=new _n,Us=new _n,Lt=class r{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ke.subVectors(e,t),i.cross(Ke);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ke.subVectors(i,t),pt.subVectors(n,t),Cs.subVectors(e,t);let a=Ke.dot(Ke),o=Ke.dot(pt),c=Ke.dot(Cs),h=pt.dot(pt),l=pt.dot(Cs),u=a*h-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(h*c-o*l)*f,d=(a*l-o*c)*f;return s.set(1-p-d,d,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mt)===null?!1:mt.x>=0&&mt.y>=0&&mt.x+mt.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,mt)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,mt.x),c.addScaledVector(a,mt.y),c.addScaledVector(o,mt.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Ls.setScalar(0),Ds.setScalar(0),Us.setScalar(0),Ls.fromBufferAttribute(e,t),Ds.fromBufferAttribute(e,n),Us.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ls,s.x),a.addScaledVector(Ds,s.y),a.addScaledVector(Us,s.z),a}static isFrontFacing(e,t,n,i){return Ke.subVectors(n,t),pt.subVectors(e,t),Ke.cross(pt).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ke.subVectors(this.c,this.b),pt.subVectors(this.a,this.b),Ke.cross(pt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;fn.subVectors(i,n),dn.subVectors(s,n),Rs.subVectors(e,n);let c=fn.dot(Rs),h=dn.dot(Rs);if(c<=0&&h<=0)return t.copy(n);Ps.subVectors(e,i);let l=fn.dot(Ps),u=dn.dot(Ps);if(l>=0&&u<=l)return t.copy(i);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(n).addScaledVector(fn,a);Is.subVectors(e,s);let p=fn.dot(Is),d=dn.dot(Is);if(d>=0&&p<=d)return t.copy(s);let m=p*h-c*d;if(m<=0&&h>=0&&d<=0)return o=h/(h-d),t.copy(n).addScaledVector(dn,o);let g=l*d-p*u;if(g<=0&&u-l>=0&&p-d>=0)return to.subVectors(s,i),o=(u-l)/(u-l+(p-d)),t.copy(i).addScaledVector(to,o);let _=1/(g+m+f);return a=m*_,o=f*_,t.copy(n).addScaledVector(fn,a).addScaledVector(dn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},go={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},It={h:0,s:0,l:0},xi={h:0,s:0,l:0};function Fs(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ge){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=He.workingColorSpace){if(e=hr(e,1),t=ee(t,0,1),n=ee(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Fs(a,s,e+1/3),this.g=Fs(a,s,e),this.b=Fs(a,s,e-1/3)}return He.toWorkingColorSpace(this,i),this}setStyle(e,t=Ge){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ge){let n=go[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gt(e.r),this.g=gt(e.g),this.b=gt(e.b),this}copyLinearToSRGB(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ge){return He.fromWorkingColorSpace(Re.copy(this),e),Math.round(ee(Re.r*255,0,255))*65536+Math.round(ee(Re.g*255,0,255))*256+Math.round(ee(Re.b*255,0,255))}getHexString(e=Ge){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.fromWorkingColorSpace(Re.copy(this),t);let n=Re.r,i=Re.g,s=Re.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,h,l=(o+a)/2;if(o===a)c=0,h=0;else{let u=a-o;switch(h=l<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=He.workingColorSpace){return He.fromWorkingColorSpace(Re.copy(this),t),e.r=Re.r,e.g=Re.g,e.b=Re.b,e}getStyle(e=Ge){He.fromWorkingColorSpace(Re.copy(this),e);let t=Re.r,n=Re.g,i=Re.b;return e!==Ge?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(It),this.setHSL(It.h+e,It.s+t,It.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(It),e.getHSL(xi);let n=On(It.h,xi.h,t),i=On(It.s,xi.s,t),s=On(It.l,xi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new ge;ge.NAMES=go;var Za=0,Vn=class extends Jt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Za++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=Bs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ks,this.blendDst=Vs,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Js,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zt,this.stencilZFail=Zt,this.stencilZPass=Zt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ks&&(n.blendSrc=this.blendSrc),this.blendDst!==Vs&&(n.blendDst=this.blendDst),this.blendEquation!==zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Js&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zt&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Oi=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ye=new M,yi=new Me,Ja=0,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ja++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ks,this.updateRanges=[],this.gpuType=ho,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix3(e),this.setXY(t,yi.x,yi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyMatrix3(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyMatrix4(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyNormalMatrix(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.transformDirection(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=De(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=De(t,this.array),n=De(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=De(t,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=De(t,this.array),n=De(n,this.array),i=De(i,this.array),s=De(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ks&&(e.usage=this.usage),e}};var Bi=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zi=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ka=0,Ve=new me,Ns=new _t,pn=new M,Oe=new $e,Un=new $e,we=new M,st=class r extends Jt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ka++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mo(e)?zi:Bi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Z().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ve.makeRotationFromQuaternion(e),this.applyMatrix4(Ve),this}rotateX(e){return Ve.makeRotationX(e),this.applyMatrix4(Ve),this}rotateY(e){return Ve.makeRotationY(e),this.applyMatrix4(Ve),this}rotateZ(e){return Ve.makeRotationZ(e),this.applyMatrix4(Ve),this}translate(e,t,n){return Ve.makeTranslation(e,t,n),this.applyMatrix4(Ve),this}scale(e,t,n){return Ve.makeScale(e,t,n),this.applyMatrix4(Ve),this}lookAt(e){return Ns.lookAt(e),Ns.updateMatrix(),this.applyMatrix4(Ns.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pn).negate(),this.translate(pn.x,pn.y,pn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Oe.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Oe.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let n=this.boundingSphere.center;if(Oe.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Un.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(Oe.min,Un.min),Oe.expandByPoint(we),we.addVectors(Oe.max,Un.max),Oe.expandByPoint(we)):(Oe.expandByPoint(Un.min),Oe.expandByPoint(Un.max))}Oe.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)we.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(we));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)we.fromBufferAttribute(o,h),c&&(pn.fromBufferAttribute(e,h),we.add(pn)),i=Math.max(i,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new M,c[T]=new M;let h=new M,l=new M,u=new M,f=new Me,p=new Me,d=new Me,m=new M,g=new M;function _(T,E,D){h.fromBufferAttribute(n,T),l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,D),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,E),d.fromBufferAttribute(s,D),l.sub(h),u.sub(h),p.sub(f),d.sub(f);let C=1/(p.x*d.y-d.x*p.y);isFinite(C)&&(m.copy(l).multiplyScalar(d.y).addScaledVector(u,-p.y).multiplyScalar(C),g.copy(u).multiplyScalar(p.x).addScaledVector(l,-d.x).multiplyScalar(C),o[T].add(m),o[E].add(m),o[D].add(m),c[T].add(g),c[E].add(g),c[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,E=w.length;T<E;++T){let D=w[T],C=D.start,R=D.count;for(let U=C,z=C+R;U<z;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let A=new M,v=new M,y=new M,b=new M;function S(T){y.fromBufferAttribute(i,T),b.copy(y);let E=o[T];A.copy(E),A.sub(y.multiplyScalar(y.dot(E))).normalize(),v.crossVectors(b,E);let C=v.dot(c[T])<0?-1:1;a.setXYZW(T,A.x,A.y,A.z,C)}for(let T=0,E=w.length;T<E;++T){let D=w[T],C=D.start,R=D.count;for(let U=C,z=C+R;U<z;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new M,s=new M,a=new M,o=new M,c=new M,h=new M,l=new M,u=new M;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),m=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,d),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),l.subVectors(a,s),u.subVectors(i,s),l.cross(u),o.fromBufferAttribute(n,d),c.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),o.add(l),c.add(l),h.add(l),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,s),u.subVectors(i,s),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)we.fromBufferAttribute(e,t),we.normalize(),e.setXYZ(t,we.x,we.y,we.z)}toNonIndexed(){function e(o,c){let h=o.array,l=o.itemSize,u=o.normalized,f=new h.constructor(c.length*l),p=0,d=0;for(let m=0,g=c.length;m<g;m++){o.isInterleavedBufferAttribute?p=c[m]*o.data.stride+o.offset:p=c[m]*l;for(let _=0;_<l;_++)f[d++]=h[p++]}return new vt(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],h=e(c,n);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let c=[],h=s[o];for(let l=0,u=h.length;l<u;l++){let f=h[l],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let p=h[u];l.push(p.toJSON(e.data))}l.length>0&&(i[c]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let h in i){let l=i[h];this.setAttribute(h,l.clone(t))}let s=e.morphAttributes;for(let h in s){let l=[],u=s[h];for(let f=0,p=u.length;f<p;f++)l.push(u[f].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,l=a.length;h<l;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},no=new me,Yt=new Fi,Mi=new kn,io=new M,bi=new M,Si=new M,wi=new M,Os=new M,Ai=new M,so=new M,Ti=new M,Hn=class extends _t{constructor(e=new st,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ai.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let l=o[c],u=s[c];l!==0&&(Os.fromBufferAttribute(u,e),a?Ai.addScaledVector(Os,l):Ai.addScaledVector(Os.sub(t),l))}t.add(Ai)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mi.copy(n.boundingSphere),Mi.applyMatrix4(s),Yt.copy(e.ray).recast(e.near),!(Mi.containsPoint(Yt.origin)===!1&&(Yt.intersectSphere(Mi,io)===null||Yt.origin.distanceToSquared(io)>(e.far-e.near)**2))&&(no.copy(s).invert(),Yt.copy(e.ray).applyMatrix4(no),!(n.boundingBox!==null&&Yt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yt)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,h=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=f.length;d<m;d++){let g=f[d],_=a[g.materialIndex],w=Math.max(g.start,p.start),A=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=w,y=A;v<y;v+=3){let b=o.getX(v),S=o.getX(v+1),T=o.getX(v+2);i=Ei(this,_,e,n,h,l,u,b,S,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let d=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let g=d,_=m;g<_;g+=3){let w=o.getX(g),A=o.getX(g+1),v=o.getX(g+2);i=Ei(this,a,e,n,h,l,u,w,A,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,m=f.length;d<m;d++){let g=f[d],_=a[g.materialIndex],w=Math.max(g.start,p.start),A=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=w,y=A;v<y;v+=3){let b=v,S=v+1,T=v+2;i=Ei(this,_,e,n,h,l,u,b,S,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let d=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=d,_=m;g<_;g+=3){let w=g,A=g+1,v=g+2;i=Ei(this,a,e,n,h,l,u,w,A,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function $a(r,e,t,n,i,s,a,o){let c;if(e.side===ro?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===Ii,o),c===null)return null;Ti.copy(o),Ti.applyMatrix4(r.matrixWorld);let h=t.ray.origin.distanceTo(Ti);return h<t.near||h>t.far?null:{distance:h,point:Ti.clone(),object:r}}function Ei(r,e,t,n,i,s,a,o,c,h){r.getVertexPosition(o,bi),r.getVertexPosition(c,Si),r.getVertexPosition(h,wi);let l=$a(r,e,t,n,bi,Si,wi,so);if(l){let u=new M;Lt.getBarycoord(so,bi,Si,wi,u),i&&(l.uv=Lt.getInterpolatedAttribute(i,o,c,h,u,new Me)),s&&(l.uv1=Lt.getInterpolatedAttribute(s,o,c,h,u,new Me)),a&&(l.normal=Lt.getInterpolatedAttribute(a,o,c,h,u,new M),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:c,c:h,normal:new M,materialIndex:0};Lt.getNormal(bi,Si,wi,f.normal),l.face=f,l.barycoord=u}return l}var Gn=class r extends st{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],h=[],l=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,t,e,a,s,0),d("z","y","x",1,-1,n,t,-e,a,s,1),d("x","z","y",1,1,e,n,t,i,a,2),d("x","z","y",1,-1,e,n,-t,i,a,3),d("x","y","z",1,-1,e,t,n,i,s,4),d("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(u,2));function d(m,g,_,w,A,v,y,b,S,T,E){let D=v/S,C=y/T,R=v/2,U=y/2,z=b/2,q=S+1,G=T+1,V=0,$=0,H=new M;for(let se=0;se<G;se++){let ie=se*C-U;for(let P=0;P<q;P++){let L=P*D-R;H[m]=L*w,H[g]=ie*A,H[_]=z,h.push(H.x,H.y,H.z),H[m]=0,H[g]=0,H[_]=b>0?1:-1,l.push(H.x,H.y,H.z),u.push(P/S),u.push(1-se/T),V+=1}}for(let se=0;se<T;se++)for(let ie=0;ie<S;ie++){let P=f+ie+q*se,L=f+ie+q*(se+1),F=f+(ie+1)+q*(se+1),O=f+(ie+1)+q*se;c.push(P,L,O),c.push(L,F,O),$+=6}o.addGroup(p,$,E),p+=$,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vo(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ue(r){let e={};for(let t=0;t<r.length;t++){let n=vo(r[t]);for(let i in n)e[i]=n[i]}return e}var xn=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Dt=class r extends st{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let h=this;i=Math.floor(i),s=Math.floor(s);let l=[],u=[],f=[],p=[],d=0,m=[],g=n/2,_=0;w(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(l),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(p,2));function w(){let v=new M,y=new M,b=0,S=(t-e)/n;for(let T=0;T<=s;T++){let E=[],D=T/s,C=D*(t-e)+e;for(let R=0;R<=i;R++){let U=R/i,z=U*c+o,q=Math.sin(z),G=Math.cos(z);y.x=C*q,y.y=-D*n+g,y.z=C*G,u.push(y.x,y.y,y.z),v.set(q,S,G).normalize(),f.push(v.x,v.y,v.z),p.push(U,1-D),E.push(d++)}m.push(E)}for(let T=0;T<i;T++)for(let E=0;E<s;E++){let D=m[E][T],C=m[E+1][T],R=m[E+1][T+1],U=m[E][T+1];(e>0||E!==0)&&(l.push(D,C,U),b+=3),(t>0||E!==s-1)&&(l.push(C,R,U),b+=3)}h.addGroup(_,b,0),_+=b}function A(v){let y=d,b=new Me,S=new M,T=0,E=v===!0?e:t,D=v===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,g*D,0),f.push(0,D,0),p.push(.5,.5),d++;let C=d;for(let R=0;R<=i;R++){let z=R/i*c+o,q=Math.cos(z),G=Math.sin(z);S.x=E*G,S.y=g*D,S.z=E*q,u.push(S.x,S.y,S.z),f.push(0,D,0),b.x=q*.5+.5,b.y=G*.5*D+.5,p.push(b.x,b.y),d++}for(let R=0;R<i;R++){let U=y+R,z=C+R;v===!0?l.push(z,z+1,U):l.push(z+1,z,U),T+=3}h.addGroup(_,T,v===!0?1:2),_+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wn=class r extends st{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,l=[],u=new M,f=new M,p=[],d=[],m=[],g=[];for(let _=0;_<=n;_++){let w=[],A=_/n,v=0;_===0&&a===0?v=.5/t:_===n&&c===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){let b=y/t;u.x=-e*Math.cos(i+b*s)*Math.sin(a+A*o),u.y=e*Math.cos(a+A*o),u.z=e*Math.sin(i+b*s)*Math.sin(a+A*o),d.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),g.push(b+v,1-A),w.push(h++)}l.push(w)}for(let _=0;_<n;_++)for(let w=0;w<t;w++){let A=l[_][w+1],v=l[_][w],y=l[_+1][w],b=l[_+1][w+1];(_!==0||a>0)&&p.push(A,v,b),(_!==n-1||c<Math.PI)&&p.push(v,y,b)}this.setIndex(p),this.setAttribute("position",new Pe(d,3)),this.setAttribute("normal",new Pe(m,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xn=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ci(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ja(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var $t=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ki=class extends $t{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xs:s=e,o=2*t-n;break;case qs:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xs:a=e,c=2*n-t;break;case qs:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let h=(n-t)*.5,l=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-n),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(i-t),m=d*d,g=m*d,_=-f*g+2*f*m-f*d,w=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*d+1,A=(-1-p)*g+(1.5+p)*m+.5*d,v=p*g-p*m;for(let y=0;y!==o;++y)s[y]=_*a[l+y]+w*a[h+y]+A*a[c+y]+v*a[u+y];return s}},Vi=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=(n-t)/(i-t),u=1-l;for(let f=0;f!==o;++f)s[f]=a[h+f]*u+a[c+f]*l;return s}},Hi=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},We=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ci(t,this.TimeBufferType),this.values=Ci(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ci(e.times,Array),values:Ci(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ki(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zn:t=this.InterpolantFactoryMethodDiscrete;break;case Li:t=this.InterpolantFactoryMethodLinear;break;case Ri:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zn;case this.InterpolantFactoryMethodLinear:return Li;case this.InterpolantFactoryMethodSmooth:return Ri}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&ja(i))for(let o=0,c=i.length;o!==c;++o){let h=i[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ri,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,h=e[o],l=e[o+1];if(h!==l&&(o!==1||h!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let m=t[u+d];if(m!==t[f+d]||m!==t[p+d]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=Li;var Ut=class extends We{constructor(e,t,n){super(e,t,n)}};Ut.prototype.ValueTypeName="bool";Ut.prototype.ValueBufferType=Array;Ut.prototype.DefaultInterpolation=zn;Ut.prototype.InterpolantFactoryMethodLinear=void 0;Ut.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends We{};Gi.prototype.ValueTypeName="color";var Wi=class extends We{};Wi.prototype.ValueTypeName="number";var Xi=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),h=e*o;for(let l=h+o;h!==l;h+=4)de.slerpFlat(s,0,a,h-o,a,h,c);return s}},qn=class extends We{InterpolantFactoryMethodLinear(e){return new Xi(this.times,this.values,this.getValueSize(),e)}};qn.prototype.ValueTypeName="quaternion";qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ft=class extends We{constructor(e,t,n){super(e,t,n)}};Ft.prototype.ValueTypeName="string";Ft.prototype.ValueBufferType=Array;Ft.prototype.DefaultInterpolation=zn;Ft.prototype.InterpolantFactoryMethodLinear=void 0;Ft.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends We{};qi.prototype.ValueTypeName="vector";var Yi=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,i.onProgress!==void 0&&i.onProgress(l,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let p=h[u],d=h[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return d}return null}}},_o=new Yi,Zi=class{constructor(e){this.manager=e!==void 0?e:_o,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr="\\[\\]\\.:\\/",Qa=new RegExp("["+fr+"]","g"),dr="[^"+fr+"]",ec="[^"+fr.replace("\\.","")+"]",tc=/((?:WC+[\/:])*)/.source.replace("WC",dr),nc=/(WCOD+)?/.source.replace("WCOD",ec),ic=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dr),sc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dr),rc=new RegExp("^"+tc+nc+ic+sc+"$"),oc=["material","materials","bones","map"],Qs=class{constructor(e,t,n){let i=n||fe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fe=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qa,"")}static parseTrackName(e){let t=rc.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);oc.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[i];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Qs;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");var ac=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cc=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mc=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_c=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xc=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yc=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mc=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,bc=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Sc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ac=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ec=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rc=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pc=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ic=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Lc=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Dc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vc=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zc=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$c=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Qc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,el=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tl=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,il=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sl=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rl=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ol=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,al=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ll=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ul=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ml=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gl=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_l=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ml=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bl=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Sl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Al=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,El=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rl=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Il=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ll=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ul=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fl=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Nl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ol=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Gl=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ql=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yl=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jl=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$l=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ql=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,eh=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,th=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ih=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ah=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ch=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dh=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ph=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mh=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_h=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xh=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mh=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bh=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sh=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wh=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ah=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Th=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Eh=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ch=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rh=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ph=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ih=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lh=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dh=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uh=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nh=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Oh=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bh=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:ac,alphahash_pars_fragment:cc,alphamap_fragment:lc,alphamap_pars_fragment:hc,alphatest_fragment:uc,alphatest_pars_fragment:fc,aomap_fragment:dc,aomap_pars_fragment:pc,batching_pars_vertex:mc,batching_vertex:gc,begin_vertex:vc,beginnormal_vertex:_c,bsdfs:xc,iridescence_fragment:yc,bumpmap_pars_fragment:Mc,clipping_planes_fragment:bc,clipping_planes_pars_fragment:Sc,clipping_planes_pars_vertex:wc,clipping_planes_vertex:Ac,color_fragment:Tc,color_pars_fragment:Ec,color_pars_vertex:Cc,color_vertex:Rc,common:Pc,cube_uv_reflection_fragment:Ic,defaultnormal_vertex:Lc,displacementmap_pars_vertex:Dc,displacementmap_vertex:Uc,emissivemap_fragment:Fc,emissivemap_pars_fragment:Nc,colorspace_fragment:Oc,colorspace_pars_fragment:Bc,envmap_fragment:zc,envmap_common_pars_fragment:kc,envmap_pars_fragment:Vc,envmap_pars_vertex:Hc,envmap_physical_pars_fragment:Qc,envmap_vertex:Gc,fog_vertex:Wc,fog_pars_vertex:Xc,fog_fragment:qc,fog_pars_fragment:Yc,gradientmap_pars_fragment:Zc,lightmap_pars_fragment:Jc,lights_lambert_fragment:Kc,lights_lambert_pars_fragment:$c,lights_pars_begin:jc,lights_toon_fragment:el,lights_toon_pars_fragment:tl,lights_phong_fragment:nl,lights_phong_pars_fragment:il,lights_physical_fragment:sl,lights_physical_pars_fragment:rl,lights_fragment_begin:ol,lights_fragment_maps:al,lights_fragment_end:cl,logdepthbuf_fragment:ll,logdepthbuf_pars_fragment:hl,logdepthbuf_pars_vertex:ul,logdepthbuf_vertex:fl,map_fragment:dl,map_pars_fragment:pl,map_particle_fragment:ml,map_particle_pars_fragment:gl,metalnessmap_fragment:vl,metalnessmap_pars_fragment:_l,morphinstance_vertex:xl,morphcolor_vertex:yl,morphnormal_vertex:Ml,morphtarget_pars_vertex:bl,morphtarget_vertex:Sl,normal_fragment_begin:wl,normal_fragment_maps:Al,normal_pars_fragment:Tl,normal_pars_vertex:El,normal_vertex:Cl,normalmap_pars_fragment:Rl,clearcoat_normal_fragment_begin:Pl,clearcoat_normal_fragment_maps:Il,clearcoat_pars_fragment:Ll,iridescence_pars_fragment:Dl,opaque_fragment:Ul,packing:Fl,premultiplied_alpha_fragment:Nl,project_vertex:Ol,dithering_fragment:Bl,dithering_pars_fragment:zl,roughnessmap_fragment:kl,roughnessmap_pars_fragment:Vl,shadowmap_pars_fragment:Hl,shadowmap_pars_vertex:Gl,shadowmap_vertex:Wl,shadowmask_pars_fragment:Xl,skinbase_vertex:ql,skinning_pars_vertex:Yl,skinning_vertex:Zl,skinnormal_vertex:Jl,specularmap_fragment:Kl,specularmap_pars_fragment:$l,tonemapping_fragment:jl,tonemapping_pars_fragment:Ql,transmission_fragment:eh,transmission_pars_fragment:th,uv_pars_fragment:nh,uv_pars_vertex:ih,uv_vertex:sh,worldpos_vertex:rh,background_vert:oh,background_frag:ah,backgroundCube_vert:ch,backgroundCube_frag:lh,cube_vert:hh,cube_frag:uh,depth_vert:fh,depth_frag:dh,distanceRGBA_vert:ph,distanceRGBA_frag:mh,equirect_vert:gh,equirect_frag:vh,linedashed_vert:_h,linedashed_frag:xh,meshbasic_vert:yh,meshbasic_frag:Mh,meshlambert_vert:bh,meshlambert_frag:Sh,meshmatcap_vert:wh,meshmatcap_frag:Ah,meshnormal_vert:Th,meshnormal_frag:Eh,meshphong_vert:Ch,meshphong_frag:Rh,meshphysical_vert:Ph,meshphysical_frag:Ih,meshtoon_vert:Lh,meshtoon_frag:Dh,points_vert:Uh,points_frag:Fh,shadow_vert:Nh,shadow_frag:Oh,sprite_vert:Bh,sprite_frag:zh},N={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z}},envmap:{envMap:{value:null},envMapRotation:{value:new Z},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0},uvTransform:{value:new Z}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}}},xo={basic:{uniforms:Ue([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ue([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new ge(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ue([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ue([N.common,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.roughnessmap,N.metalnessmap,N.fog,N.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ue([N.common,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.gradientmap,N.fog,N.lights,{emissive:{value:new ge(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ue([N.common,N.bumpmap,N.normalmap,N.displacementmap,N.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ue([N.points,N.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ue([N.common,N.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ue([N.common,N.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ue([N.common,N.bumpmap,N.normalmap,N.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ue([N.sprite,N.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ue([N.common,N.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ue([N.lights,N.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};xo.physical={uniforms:Ue([xo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var jt=(1+Math.sqrt(5))/2,Mn=1/jt,K0=[new M(-jt,Mn,0),new M(jt,Mn,0),new M(-Mn,0,jt),new M(Mn,0,jt),new M(0,jt,-Mn),new M(0,jt,Mn),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)];var $0=new Float32Array(16),j0=new Float32Array(9),Q0=new Float32Array(4);var ev={[er]:tr,[nr]:rr,[ir]:or,[Bn]:sr,[tr]:er,[rr]:nr,[or]:ir,[sr]:Bn};var xt={M:{local:[-.04462028294801712,-.003953742794692516,-5966066751739163e-24,-327132824952045e-27,-3146348319660319e-22,.11343982070684433,.99354487657547,.9999998807907104,.9999998807907104,1],matrix:[15437974454357573e-24,.011258482933044434,-.9999367594718933,.8534073233604431,14027805264049675e-22,-.9999366402626038,-.011258481070399284,.020573949441313744,-1,-14025176824361552e-22,-31230364072598604e-24,7150254077714635e-23,0,0,0,1]},F:{local:[-.03881515562534332,-.003953742794692516,-59661395823695784e-25,-1635959976428042e-28,-21827025875609252e-23,.07869631797075272,.9968986511230469,1,1,1],matrix:[22398818089186534e-23,.15031321346759796,-.9886385202407837,.8561133146286011,13004143966099946e-22,-.9886385798454285,-.15031319856643677,.1369534581899643,-1,-12519710708147613e-22,-4169124565578386e-22,39349049529846525e-23,0,0,0,1]}};var je={Head:[2183231598,96688289],Right_Finger41:[2375166188,2927901727],Left_Finger42:[2485661007,220298485],Spine1:[2753558450,3243880305],RightArm:[2903182861,92030410],RightHand:[2927901727,1507255706],LeftLeg:[2989321275,4009306173],LeftToe:[3036223317,3950274865],Left_Weapon:[3097930275,1892485702],LeftForeArm:[3165100090,1604555488],Spine:[3243880305,1529948125],Left_Finger22:[3262286537,1534843763],Right_Finger31:[3268656683,2927901727],LeftClav:[3677713299,2753558450],Left_Finger32:[3681139592,1113647666],Right_Finger21:[3687354218,2927901727],Left_Finger12:[3915372810,1884719280],Right_Finger01:[3925798376,2927901727],Left_Spine_Backpack:[3941857333,2753558450],LeftAnkle:[3950274865,2989321275],LeftLegUpper:[4009306173,1529948125],Left_Finger02:[4031047755,1766701553],Right_Finger11:[4041596073,2927901727],Hips_Dummy:[4046623703,1529948125],RightAnkle:[4179478871,1082519766],RightClav:[92030410,2753558450],Neck:[96688289,2753558450],Left_Finger41:[220298485,1892485702],Right_Finger42:[345733462,2375166188],Right_Spine_Weapon:[640639971,2753558450],RightLegUpper:[952826536,1529948125],RightLeg:[1082519766,952826536],Left_Finger31:[1113647666,1892485702],Right_Finger22:[1120001744,3687354218],Left_Spine_Weapon:[1121682369,2753558450],RightToe:[1179749304,4179478871],RightForeArm:[1507255706,2903182861],Hips:[1529948125,2018908708],Left_Finger21:[1534843763,1892485702],Right_Finger32:[1541074833,3268656683],Right_Weapon:[1574426499,2927901727],LeftArm:[1604555488,3677713299],Left_Finger01:[1766701553,1892485702],Right_Finger12:[1777110291,4041596073],Left_Finger11:[1884719280,1892485702],LeftHand:[1892485702,3165100090],Right_Finger02:[1895283794,3925798376],Bip01:[2018908708,858159017]};var Nt={arm:[["arm","Chi\u1EC1u d\xE0i tay","*Arm","x"],["fore","D\xE0i c\u1EB3ng tay","*ForeArm","x"],["width","\u0110\u1ED9 d\xE0y tay","*Arm","yz"],["palm","C\u1EE1 b\xE0n tay","*Hand","xyz"],["pole","Tay c\u1ED9t","*_Finger#","w"]],shoulder:[["shoulder","\u0110\u1ED9 d\xE0i vai","*Clav","x"],["shoulderW","\u0110\u1ED9 d\xE0y vai","*Clav","yz"],["shoulderPole","Vai c\u1ED9t","*Clav","w"]],head:[["headMode","G\u1EAFn \u0111\u1EA7u","Head","!"],["head","Chi\u1EC1u d\xE0i \u0111\u1EA7u","Head","x"],["wide","Chi\u1EC1u r\u1ED9ng \u0111\u1EA7u","Head","z"],["depth","Chi\u1EC1u s\xE2u \u0111\u1EA7u","Head","y"],["neck","Chi\u1EC1u d\xE0i c\u1ED5","Neck","x"],["neckW","\u0110\u1ED9 d\xE0y c\u1ED5","Neck","yz"],["hpX","V\u1ECB tr\xED \u0111\u1EA7u X","Head","X"],["hpY","V\u1ECB tr\xED \u0111\u1EA7u Y","Head","Y"],["hpZ","V\u1ECB tr\xED \u0111\u1EA7u Z","Head","Z"],["headPole","\u0110\u1EA7u c\u1ED9t","Head","w"]],torso:[["stature","Chi\u1EC1u cao to\xE0n th\xE2n","Hips","x"],["size","K\xEDch c\u1EE1 to\xE0n th\xE2n","Bip01","xyz"],["breadth","Chi\u1EC1u r\u1ED9ng to\xE0n th\xE2n","Hips","z"],["bodyDepth","\u0110\u1ED9 d\xE0y to\xE0n th\xE2n","Hips","y"],["height","Chi\u1EC1u d\xE0i th\xE2n tr\xEAn","Spine","x"],["chest","Chi\u1EC1u r\u1ED9ng th\xE2n","Spine","z"],["thick","Chi\u1EC1u s\xE2u th\xE2n","Spine","y"]],gun:[["gunX","Chi\u1EC1u d\xE0i \xB7 X","Weapon","x"],["gunY","Chi\u1EC1u cao \xB7 Y","Weapon","y"],["gunZ","B\u1EC1 d\xE0y \xB7 Z","Weapon","z"]],leg:[["leg","Chi\u1EC1u d\xE0i ch\xE2n","*LegUpper","x"],["calf","D\xE0i c\u1EB3ng ch\xE2n","*Leg","x"],["legW","\u0110\u1ED9 d\xE0y ch\xE2n","*LegUpper","yz"],["foot","C\u1EE1 b\xE0n ch\xE2n","*Ankle","xyz"],["legPole","Ch\xE2n c\u1ED9t","*Toe","w"]]};var yo={R:"Right_Weapon",L:"Left_Weapon",BR:"Right_Spine_Weapon",BL:"Left_Spine_Weapon"},Ji={R:"Tay ph\u1EA3i",L:"Tay tr\xE1i",BR:"L\u01B0ng ph\u1EA3i",BL:"L\u01B0ng tr\xE1i"};function Mo(r){for(let e of["M","F"])for(let[t,n]of Object.entries(Nt))for(let[i,s,a,o]of n)for(let c of t==="gun"?Object.keys(yo):["arm","leg","shoulder"].includes(t)?["L","R"]:[""]){let h=t==="gun"?[yo[c]]:[a].flat().map(l=>l.replace("*",c==="L"?"Left":"Right").replace("#",e==="M"?"21":"11"));r({id:e+c+i,sex:e,tab:t,side:c,key:i,names:h,axes:o,label:s})}}var Yn={M:[-.04462028294801712,-.003953742794692516,-5966066751739163e-24,.236369506],F:[-.03881515562534332,-.003953742794692516,-59661395823695784e-25,.303573161]},ue=["hpX","hpY","hpZ"],Qe=["npX","npY","npZ"],bn={M:[-.14370475709438324,-.010202114470303059,-6007416430975354e-23,6180791284598336e-29,3991768551259156e-22,-.14392010867595673,.9895893335342407],F:[-.12443061918020248,-.02135535143315792,-667748309979288e-22,1330124161855184e-28,4947232241647725e-22,-.17836859822273254,.9839637875556946]},pr=r=>new de(...bn[r].slice(3)).normalize();function Sn(r,e,t,n=1,i=[1,1,1]){let s=pr(r);if(t&&!Number.isFinite(t.q.w))throw Error("G\xF3c xoay c\u1ED5 trong t\u1EC7p kh\xE1c khung chu\u1EA9n. H\xE3y d\xF9ng b\u1EA3n c\xF3 li\xEAn k\u1EBFt \u0111\u1EA7u v\xE0 c\u1ED5 chu\u1EA9n.");let a=Yn[r].slice(0,3),o=new M(...Zn(r,e)).sub(new M(...a));ne(Number.isFinite(n)&&n>=0&&n<=1,"T\u1EC9 l\u1EC7 di chuy\u1EC3n c\u1ED5 kh\xF4ng h\u1EE3p l\u1EC7.");let c=o.clone().multiplyScalar(n).applyQuaternion(s).add(new M(...bn[r].slice(0,3)));return{pivot:a.map((l,u)=>n===1?l:(ne(Number.isFinite(i[u])&&Math.abs(i[u])>=1e-4,"H\xE3y t\u0103ng k\xEDch th\u01B0\u1EDBc c\u1ED5 tr\u01B0\u1EDBc khi di chuy\u1EC3n \u0111\u1EA7u."),Math.fround(l+o.getComponent(u)*(1-n)/i[u]))),neck:c.toArray().map(Math.fround)}}function bo(r,e){let t=Qe.map(n=>e(n));return t.every(Number.isFinite)?new M(...t).sub(new M(...bn[r].slice(0,3))).applyQuaternion(pr(r).invert()).toArray():[0,0,0]}function So(r,e){let[t,n,i,s]=Yn[r],a=Math.sqrt(1-s*s),[o,c,h]=bo(r,e);return{drop:(o*a+c*s)/.009,front:(-o*s+c*a)/.009,shift:h/.009}}function et(r,e){let[t,n,i,s]=Yn[r],a=Math.sqrt(1-s*s),o=e("headMode")===3,c=o?[0,0,0]:bo(r,e),h=o?1:e("neck")??1,l=o?1:e("neckW")??1,u=((e("hpX")-t)*h+c[0])/.009,f=((e("hpY")-n)*l+c[1])/.009,p=d=>Math.round(d*1e3)/1e3||0;return{drop:p(u*a+f*s),front:p(-u*s+f*a),shift:p(((e("hpZ")-i)*l+c[2])/.009)}}function Zn(r,{drop:e,front:t,shift:n}){let[i,s,a,o]=Yn[r],c=Math.sqrt(1-o*o);return[i+.009*(c*e-o*t),s+.009*(o*e+c*t),a+.009*n].map(Math.fround)}var av=Math.fround(.001),Jn={head:["head","wide","depth"],arm:["arm","width"],leg:["leg","legW"]},Ot={arm:"pole",leg:"legPole",shoulder:"shoulderPole",head:"headPole"};function yt(r,e,t=""){return r==="head"&&e("headMode")===2||Jn[r].every(n=>Math.abs(e(n,t))<=.002)}function Ki(){let r={};for(let e of["M","F"])r[e+"pitch"]={id:e+"pitch",sex:e,tab:"head",key:"pitch",side:"",base:0,targets:[]};for(let e of["M","F"])Qe.forEach((t,n)=>{let i=e+t;r[i]={id:i,sex:e,tab:"head",key:t,side:"",base:bn[e][n],targets:[]}});return Mo(e=>r[e.id]={...e,base:ue.includes(e.key)?Yn[e.sex][ue.indexOf(e.key)]:1,targets:[]}),r}var Gh="Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c c\u1EA5u tr\xFAc x\u01B0\u01A1ng. H\xE3y ch\u1ECDn assetindexer UnityFS c\xF3 d\u1EEF li\u1EC7u UMA ch\u01B0a n\xE9n nh\u01B0 t\u1EC7p m\u1EABu.",ne=(r,e=Gh)=>{if(!r)throw Error(e)},Qt=["handPosX","handPosY","handPosZ"],Wh={ML:[-.05334024131298065,-.0035147094167768955,-.0007634329376742244],FL:[-.05334022268652916,-.0035147476010024548,-.0007634067442268133],MR:[-.053340282291173935,-.0035147094167768955,.0007632470224052668],FR:[-.05334030091762543,-.0035146712325513363,.0007632446358911693]};function Xh(r,e,t,n){let i={};for(let s of["L","R"]){let a=s==="L",o=a?"Left":"Right",c=r+s,[h,l]=je[o+"_Weapon"],u=e.filter(y=>y.parent!==l||!t.has(l)||y.hash!==h&&(t.has(h)||y.name!=="bone_"+o+"_Weapon")?!1:n(y,0,3).every(b=>Number.isFinite(b)&&Math.abs(b)<100));if(u.length!==1)continue;let f=u[0],p=new Set,d=new me,m=t.get(f.parent),g=!0;for(;m;){if(p.has(m.hash)){g=!1;break}p.add(m.hash);let y=new de(...n(m,3,4)),b=new M(...n(m,7,3));if(b.x===0||b.y===0||b.z===0||Math.abs(y.length()-1)>.005){g=!1;break}if(d.premultiply(new me().compose(new M,y.normalize(),b)),m.hash===je.Bip01[0])break;m=t.get(m.parent)}g=g&&m?.hash===je.Bip01[0];let _=new Z().set(1,0,0,0,0,1,0,-1,0).multiply(new Z().setFromMatrix4(d)),w=Math.max(..._.elements.map(Math.abs)),A=_.determinant(),v=!g||!Number.isFinite(A)||Math.abs(A)<=Math.max(1e-24,1e-12*w**3);v&&_.identity(),i[s]={b:f,frame:_,rawOnly:v,inverse:_.clone().invert(),ref:Wh[c],renamed:f.name!=="bone_"+o+"_Weapon"}}return i}function $i(r,e,t){return new M().fromArray(e).sub(new M().fromArray(t)).applyMatrix3(r.frame).toArray()}function mr(r,e,t){return new M().fromArray(e).applyMatrix3(r.inverse).add(new M().fromArray(t)).toArray().map(Math.fround)}function Ie(r){let e=new DataView(r),t=new Uint8Array(r),n=d=>e.getUint32(d,!0),i=d=>e.getFloat32(d,!0),s=(d,m)=>String.fromCharCode(...t.subarray(d,d+m));ne(t.length>=256&&s(0,8)==="UnityFS\0","T\u1EC7p n\xE0y kh\xF4ng ph\u1EA3i assetindexer d\u1EA1ng UnityFS.");let a=12;for(let d=0;d<2;d++){for(;a<128&&t[a]!==0;)a++;ne(a<128),a++}let o=e.getUint32(a+4);ne(e.getUint32(a)===0&&o<=t.length&&o>a+20,"K\xEDch th\u01B0\u1EDBc t\u1EC7p UnityFS kh\xF4ng kh\u1EDBp. H\xE3y th\u1EED b\u1EA3n t\u1EA3i \u0111\u1EA7y \u0111\u1EE7.");let c=d=>{let m=-1,g=-1;for(;(m=t.indexOf(d.charCodeAt(0),m+1))!==-1&&m+d.length<=o;)s(m,d.length)!==d||m<4||n(m-4)!==d.length||(ne(g===-1,"T\u1EC7p c\xF3 nhi\u1EC1u b\u1ED9 x\u01B0\u01A1ng c\xF9ng t\xEAn. Kh\xF4ng th\u1EC3 x\xE1c \u0111\u1ECBnh \u0111\xFAng m\u1EE5c \u0111\u1EC3 s\u1EEDa."),g=m);return g},h={};function l(d){let m=d==="M"?"BaseBoneMale":"BaseBoneFemale",g=c(m+"_Mesh"),_=I=>g+4*Math.ceil((I-g)/4);ne(g>=4&&n(g-4)===m.length+5,"Thi\u1EBFu "+m+"_Mesh. Ch\u1ECDn t\u1EC7p assetindexer UMA c\xF3 d\u1EEF li\u1EC7u x\u01B0\u01A1ng ch\u01B0a n\xE9n.");let w=_(g+m.length+5);ne(n(w)===m.length&&s(w+4,m.length)===m),w=_(w+4+m.length),ne(n(w)===0&&n(w+4)===0);let A=n(w+8),v=w+12;ne(A>10&&A<400&&v+A*64<t.length);let y=v+A*64;for(;y<v+A*64+256&&n(y)===0;)y+=4;let b=n(y);ne(b>=A&&b<=400);let S=new Map,T=[];w=y+4;for(let I=0;I<b;I++){let k=n(w+40);ne(k>=1&&k<=128);let K=s(w+44,k).replace(/\0+$/,"");/^[\w .-]+$/.test(K)||(K="(\u0111\xE3 \u0111\u1ED5i t\xEAn)");let J=_(w+44+k),Y={name:K,offset:w,len:k,end:J,hash:n(J),parent:n(J+4)};ne(!S.has(Y.hash));for(let he=0;he<10;he++)ne(Number.isFinite(i(w+4*he)));T.push(Y),S.set(Y.hash,Y),w=J+8}ne(w+12+4*A<=o&&n(w)===b&&n(w+8)===A);for(let I=0;I<A;I++){let k=S.get(n(w+12+4*I));ne(k&&!k.bind),k.bind=v+64*I+60,ne([4,8,12].every(K=>Number.isFinite(i(k.bind-K))))}let E=S.get(2183231598),D=S.get(96688289),C=S.get(2753558450);ne(E&&D&&C&&D.parent===C.hash&&C.parent===je.Spine[0]&&S.has(C.parent));let R=D.name==="bone_Head"&&C.name==="bone_"&&E.parent===D.hash,U=E.parent===C.hash;ne(U||E.parent===D.hash,"Li\xEAn k\u1EBFt \u0111\u1EA7u \u0111\xE3 thay \u0111\u1ED5i. T\u1EC7p c\u1EA7n c\xF3 \u0111\u1EA7u n\u1ED1i v\u1EDBi c\u1ED5 ho\u1EB7c th\xE2n tr\xEAn.");let z=D.len===9&&C.len===11&&(R||D.name==="bone_Neck"&&C.name==="bone_Spine1"),q=R?-1:1,G=(I,k,K)=>Array.from({length:K},(J,Y)=>i(I.offset+(Y+k)*4)),V=new de(...G(D,3,4));V.w*=q;let $=new de(...G(E,3,4)),H=Math.abs(V.length()-1)<.01&&Math.abs($.length()-1)<.01;V.normalize();let se=new M(...bn[d].slice(0,3)),ie=new M(...G(E,0,3));U&&ie.sub(se).applyQuaternion(V.clone().invert());let P=S.get(3941857333),L=P?.name==="bone_Head"&&P.parent===C.hash?P:null,F=T.filter(I=>I.name==="bone_Head").length,O=D.name==="bone_Hips"||S.get(je.Hips[0])?.name==="bone_Neck",W=h[d]={swapped:O,bones:T,canCut:z,canAttach:H,hands:Xh(d,T,S,G),aux:L,named:F,head:E,neck:D,chest:C,q:V,origin:se,attitude:$,pos:ie.toArray().map(Math.fround),mode:R?2:U?3:1};return I=>{if(I==="Head")return E;if(I==="Neck")return D;let k=I==="Bip01"?I:"bone_"+I,[K,J]=je[I]||[],Y=T.filter(pe=>pe.name===k),Q=S.get(K)||(Y.length===1?Y[0]:null);if(I.endsWith("_Weapon")){if(!Q||Q.parent!==J||!S.has(J))return null}else ne(Q&&(Q.name===k||Q.parent===J),"Kh\xF4ng x\xE1c \u0111\u1ECBnh \u0111\u01B0\u1EE3c x\u01B0\u01A1ng "+I+".");return Q}}let u={M:l("M"),F:l("F")},f={},p=new Set;Mo(d=>{let m=[],g=h[d.sex];if(d.key==="headMode"){f[d.id]={...d,profile:g,targets:m,base:g.mode};return}for(let A of d.names){let v=u[d.sex](A);if(!v&&d.tab==="gun")return;for(let y of d.axes){let b=ue.includes(d.key),S=y==="w"?v.bind:v.offset+(b?0:28)+4*"xyz".indexOf(y.toLowerCase());ne(S>0&&S+4<=t.length&&!p.has(S)),p.add(S);let T=i(S);ne(Number.isFinite(T)&&(!b||Math.abs(T)<100),"V\u1ECB tr\xED \u0111\u1EA7u n\u1EB1m ngo\xE0i ph\u1EA1m vi h\u1ED7 tr\u1EE3."),m.push({at:S,orig:T,name:v.name,axis:y==="w"?"m33":(b?"V\u1ECB tr\xED ":"T\u1EC9 l\u1EC7 ")+y.toUpperCase()})}}let _=ue.includes(d.key)?g.pos[ue.indexOf(d.key)]:g.mode===2&&gr(d.key)?Math.abs(m[0].orig):m[0].orig,w=!ue.includes(d.key)&&Math.abs(_-1)<1e-5?1:_;f[d.id]={...d,targets:m,base:w}});for(let d of["M","F"]){Qe.forEach((w,A)=>{let v=d+w,y=h[d].neck,b=y.offset+A*4,S="XYZ"[A],T=i(b);ne(!p.has(b)&&Number.isFinite(T)&&Math.abs(T)<100),p.add(b),f[v]={id:v,key:w,sex:d,tab:"head",side:"",label:"V\u1ECB tr\xED c\u1ED5 "+S,rawPos:!0,base:T,targets:[{at:b,orig:T,name:y.name,axis:"V\u1ECB tr\xED "+S}]}});for(let[w,A]of Object.entries(h[d].hands))Qt.forEach((v,y)=>{let b=d+w+v,S=A.b.offset+y*4,T="XYZ"[y],E=i(S);ne(!p.has(S)&&Number.isFinite(E)),p.add(S),f[b]={id:b,sex:d,tab:"gun",side:w,key:v,handPos:!0,rawPos:!0,base:E,label:"AIM \xB7 V\u1ECB tr\xED "+T,targets:[{at:S,orig:E,name:A.b.name,axis:"V\u1ECB tr\xED "+T}]}});let m=h[d],g=m.attitude.clone();m.mode===3&&g.premultiply(m.q.clone().invert()),f[d+"pitch"]={id:d+"pitch",key:"pitch",sex:d,tab:"head",side:"",label:"C\xFAi / ng\u1EA3 \u0111\u1EA7u",base:Yh(d,g),targets:[]};let _=h[d].aux;if(_)for(let[w,A]of Mt.entries()){let v="aux_"+A,y=d+v,b="XYZ"[w%3],S=w<3,T=_.offset+(S?0:28)+4*(w%3),E=i(T);ne(!p.has(T)&&Number.isFinite(E)),p.add(T),f[y]={id:y,sex:d,tab:"head",side:"",key:v,aux:!0,rawPos:S,base:E,label:"M\u1EE5c ph\u1EE5 \xB7 "+(S?"V\u1ECB tr\xED ":"T\u1EF7 l\u1EC7 ")+b,targets:[{at:T,orig:E,name:_.name,axis:(S?"V\u1ECB tr\xED ":"T\u1EC9 l\u1EC7 ")+b}]}}}return f}var Mt=["hpX","hpY","hpZ","head","depth","wide"];var gr=r=>r==="neck"||r==="neckW";function ji(r,e,t){let n=r.slice(0),i=new DataView(n),s=c=>t[c]??e[c].base,a=(c,h)=>{ne(h.length<=c.len);for(let l=0;l<c.len;l++)i.setUint8(c.offset+44+l,h.charCodeAt(l)||0)},o=(c,h)=>h.forEach((l,u)=>{ne(Number.isFinite(l)),i.setFloat32(c+4*u,l,!0)});for(let[c,h]of Object.entries(t)){let l=e[c];if(ne(l&&Number.isFinite(h)&&(l.rawPos||ue.includes(l.key)?Math.abs(h)<100:Math.abs(h)<=1e5)),!(l.key==="headMode"||gr(l.key)||ue.includes(l.key)))for(let u of l.targets)ne(i.getFloat32(u.at,!0)===u.orig),i.setFloat32(u.at,h,!0)}for(let c of["M","F"]){let{head:h,neck:l,chest:u,q:f,origin:p,attitude:d,mode:m,canCut:g,canAttach:_}=e[c+"headMode"].profile,w=s(c+"headMode"),A=w===2,v=w===3;ne([1,2,3].includes(w)),m===2!==A&&(ne(g,"Gi\u1EEF nguy\xEAn li\xEAn k\u1EBFt c\u1ED5 \u0111\xE3 t\xF9y ch\u1EC9nh trong t\u1EC7p n\xE0y."),a(l,A?"bone_Head":"bone_Neck"),a(u,A?"bone_":"bone_Spine1"),i.setFloat32(l.offset+24,-i.getFloat32(l.offset+24,!0),!0));for(let b of["neck","neckW"]){let S=c+b;if(!(m===2===A&&!(S in t)))for(let T of e[S].targets)i.setFloat32(T.at,(A?-1:1)*(t[S]??Math.abs(T.orig)),!0)}let y=m===3!==v;if(y){ne(_,"G\xF3c xoay \u0111\xE3 s\u1EEDa kh\xF4ng h\u1ED7 tr\u1EE3 \u0111\u1ED5i \u0111i\u1EC3m g\u1EAFn \u0111\u1EA7u."),i.setUint32(h.end+4,v?u.hash:l.hash,!0);let b=(v?f.clone():f.clone().invert()).multiply(d).normalize();o(h.offset+12,b.toArray())}if(c+"pitch"in t){let b=t[c+"pitch"];ne(Math.abs(b)<=180&&d.length()>1e-7,"G\xF3c \u0111\u1EA7u kh\xF4ng h\u1EE3p l\u1EC7.");let S=d.clone().normalize();m===3&&S.premultiply(f.clone().invert()),S.multiply(new de().setFromAxisAngle(qh,(e[c+"pitch"].base-b)*Math.PI/180)).normalize(),v&&S.premultiply(f),o(h.offset+12,S.toArray())}if(y||v&&ue.some(b=>c+b in t)){let b=new M(...ue.map(S=>s(c+S)));v&&b.applyQuaternion(f).add(p),o(h.offset,b.toArray())}else ue.forEach((b,S)=>{c+b in t&&i.setFloat32(h.offset+S*4,t[c+b],!0)})}return n}function vr(r,e,t){let n=Ie(r),i=s=>ne(s,"Gi\xE1 tr\u1ECB \u0111\u1EA7u ho\u1EB7c t\u1EF7 l\u1EC7 sau khi ghi kh\xF4ng kh\u1EDBp.");for(let s of["M","F"]){let a=o=>t[s+o]??e[s+o].base;i(a("headMode")===n[s+"headMode"].base);for(let o of ue)a("headMode")===3?i(Math.abs(a(o)-n[s+o].base)<2e-6+Math.abs(a(o))*2e-7):i(Math.fround(a(o))===n[s+o].targets[0].orig);for(let o of Mt){let c=s+"aux_"+o;e[c]&&i(n[c]?.base===Math.fround(t[c]??e[c].base))}}for(let[s,a]of Object.entries(e))a.handPos&&i(n[s]?.handPos&&n[s].base===Math.fround(t[s]??a.base));for(let[s,a]of Object.entries(t)){let o=n[s];if(i(o),o.key==="pitch"){i(Math.abs(o.base-a)<1e-4);continue}o.key==="headMode"||ue.includes(o.key)||i(o.targets.every(c=>(gr(o.key)&&n[o.sex+"headMode"].base===2?-c.orig:c.orig)===Math.fround(a)))}}var qh=new M(0,0,1);function Yh(r,e){let t=new de(...xt[r].local.slice(3,7)).normalize().invert().multiply(e.clone().normalize()),n=-360*Math.atan2(t.z,t.w)/Math.PI;return Math.fround((n+540)%360-180)}function _r(r,e,t=0,n={}){let i=Ie(r),s=Ie(e),a=new DataView(r),o=new DataView(e),c=(p,d,m,g)=>Array.from({length:g},(_,w)=>p.getFloat32(d.offset+4*(m+w),!0)),h=(p,d)=>new M(...c(p,d,0,3)),l=(p,d)=>new de(...c(p,d,3,4)).normalize(),u=(p,d)=>new M(...c(p,d,7,3));function f(p,d){let m=h(p,d.head),g=l(p,d.head),_=u(p,d.head);if(d.head.parent===d.neck.hash){let w=l(p,d.neck),A=u(p,d.neck);m.multiply(A).applyQuaternion(w).add(h(p,d.neck)),g.premultiply(w),_.multiply(A)}return{point:m,q:g,sz:_}}for(let p of["M","F"]){let g=function(){let y=xt[p].local,b=pr(p),S=p==="M"?new M(1,1,1):new M(1.0000001192092896,1.0000001192092896,1);return{point:new M(...y.slice(0,3)).multiply(S).applyQuaternion(b).add(new M(...bn[p].slice(0,3))),q:b.multiply(new de(...y.slice(3,7)).normalize()),sz:S.multiply(new M(...y.slice(7)))}},d=i[p+"headMode"].profile,m=s[p+"headMode"].profile;if(m.mode===2)continue;let _=t||d.mode===2?g():f(a,d),w=f(o,m);if(_.point.equals(w.point)&&_.q.equals(w.q)&&_.sz.equals(w.sz))continue;let A=w.q.clone().multiply(_.q.clone().invert()).normalize(),v=w.sz.toArray().map((y,b)=>Math.abs(_.sz.getComponent(b))<1e-7?1:y/_.sz.getComponent(b));for(let y of m.bones){if(y.name!=="bone_Head"||y.hash===m.head.hash||y.parent!==m.chest.hash||![3097930275,3941857333].includes(y.hash)||t&&y.hash!==t||!t&&y.hash===m.aux?.hash&&Mt.some(T=>p+"aux_"+T in n))continue;let b=h(o,y).sub(_.point).applyQuaternion(_.q.clone().invert()).multiply(new M(...v)).applyQuaternion(w.q).add(w.point),S=(T,E)=>E.forEach((D,C)=>{ne(Number.isFinite(D)&&Math.abs(D)<1e5,"Ph\u1EA7n \u0111\u1EA7u ph\u1EE5 v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n."),o.setFloat32(y.offset+4*(T+C),D,!0)});S(0,b.toArray()),!(t===3941857333&&d.aux)&&!_.q.equals(w.q)&&S(3,A.clone().multiply(new de(...c(o,y,3,4))).toArray()),_.sz.equals(w.sz)||S(7,u(o,y).multiply(new M(...v)).toArray())}}return Ie(e),e}var Zh=["Clav","Arm","ForeArm","Hand","LegUpper","Leg","Ankle"],Jh=new Set(["Bip01","Hips","Spine","Head","Neck",...["Left","Right"].flatMap(r=>Zh.map(e=>r+e))].map(r=>je[r][0])),wo=r=>r.slice(7).every(e=>Math.abs(e)<=.00101),Ae=r=>{throw new Error(r||"Kh\xF4ng \u0111\u1ED1i chi\u1EBFu \u0111\u01B0\u1EE3c l\u01B0\u1EDBi. H\xE3y d\xF9ng b\u1EA3n X\u01B0\u01A1ng ho\u1EB7c n\u1EA1p l\u1EA1i b\u1EA3n g\u1ED1c.")};function Kn(r,e,t){return Array.from({length:t},(n,i)=>r.getFloat32(e+4*i,!0))}function Ao(r){let e=new de(...r.slice(3,7));return(e.length()<1e-8||r.slice(7).some(t=>Math.abs(t)<1e-6||Math.abs(t)>100))&&Ae(),new me().compose(new M(...r.slice(0,3)),e.normalize(),new M(...r.slice(7)))}function Qi(r,e){let t=Kn(r,e,16);return(t.some(n=>!Number.isFinite(n))||t.slice(12,15).some(n=>Math.abs(n)>1e-6))&&Ae(),t[15]=1,new me().fromArray(t).transpose()}function To(r,e){r.elements.every((t,n)=>Number.isFinite(t)&&Number.isFinite(e.elements[n])&&Math.abs(t-e.elements[n])<=4e-5*(1+Math.abs(e.elements[n])))||Ae()}function $n(r,e,t=!1){(!r||r.byteLength!==e.byteLength)&&Ae();let n=Ie(r),i=Ie(e),s=e.slice(0),a=new DataView(r),o=new DataView(e),c=new DataView(s),h=[];for(let u of["M","F"]){let f=n[u+"headMode"].profile,p=i[u+"headMode"].profile,d=p.bones,m=new Map(d.map(C=>[C.hash,C])),g=new Map(f.bones.map(C=>[C.hash,C]));(d.length!==f.bones.length||g.size!==d.length||m.size!==d.length)&&Ae();let _=new Map,w=new Map,A=new Set,v=new Set([p.head.hash,p.neck.hash]),y=et(u,C=>i[u+C].base),b=!t&&(Object.values(y).some(C=>C!==0)||Math.abs(i[u+"pitch"].base)>1e-4||[p.head,p.neck].some(C=>{let R=g.get(C.hash);return R||Ae(),Kn(o,C.offset,7).some((U,z)=>U!==a.getFloat32(R.offset+4*z,!0))}));for(let C=0;C<d.length;C++){let R=d[C],U=g.get(R.hash);(!U||!!R.bind!=!!U.bind)&&Ae(),R.parent!==U.parent&&![je.Head[0],3097930275,3941857333].includes(R.hash)&&Ae();let z=Kn(o,R.offset,10),q=Kn(a,U.offset,10),G=Jh.has(R.hash)&&!(b&&v.has(R.hash))&&!wo(z)&&!wo(q),V=G?q:z;if((R.parent!==U.parent||R.name!==U.name)&&G&&(R.parent!==U.parent&&V.splice(0,7,...z.slice(0,7)),R.name!==U.name&&R.hash===je.Neck[0]&&f.mode!==p.mode&&V.splice(3,7,...z.slice(3))),z.some((H,se)=>H!==V[se])){A.add(R.hash);for(let H=0;H<10;H++)V[H]!==z[H]&&c.setFloat32(R.offset+4*H,V[H],!0)}_.set(R.hash,V),w.set(R.hash,z)}let S=0,T=new Set,E=new Set;for(let C of d){if(!C.bind||!A.size)continue;let R=C,U=[],z=new Set;for(;R;)z.has(R.hash)&&Ae(),z.add(R.hash),U.unshift(R.hash),R=m.get(R.parent);if(!U.some(L=>A.has(L)))continue;for(let L of U)A.has(L)&&T.add(L);let q=U.slice(U.findIndex(L=>A.has(L))),G=L=>q.reduce((F,O)=>F.multiply(Ao(L.get(O))),new me),V=G(_),$=G(w),H=C.bind-60,se=Qi(o,H),ie=$.clone().multiply(se);Math.abs(V.determinant())<1e-12&&Ae();let P=V.clone().invert().multiply(ie).transpose().toArray();for(let L=0;L<12;L++){let F=Math.fround(P[L]);(!Number.isFinite(F)||Math.abs(F)>1e5)&&Ae(),c.setFloat32(H+L*4,F,!0)}c.getUint32(C.bind,!0)!==o.getUint32(C.bind,!0)&&Ae(),To(V.multiply(Qi(c,H)),ie),E.add(C.hash),S++}T.size!==A.size&&Ae("C\xF3 x\u01B0\u01A1ng \u0111\xE3 ch\u1EC9nh nh\u01B0ng thi\u1EBFu ma tr\u1EADn l\u01B0\u1EDBi con. H\xE3y xu\u1EA5t b\u1EA3n X\u01B0\u01A1ng.");let D=(C,R)=>{let U=new Map,z=new Set;function q(G){if(!R.has(G))return new me;if(U.has(G))return U.get(G);z.has(G)&&Ae(),z.add(G);let V=R.get(G),$=q(V.parent).clone().multiply(Ao(Kn(C,V.offset,10)));return z.delete(G),U.set(G,$),$}return q};if(S){let C=D(o,m),R=D(c,m);for(let U of d){if(!U.bind)continue;let z=U.bind-60;c.getUint32(U.bind,!0)!==o.getUint32(U.bind,!0)&&Ae(),E.has(U.hash)&&To(R(U.hash).clone().multiply(Qi(c,z)),C(U.hash).clone().multiply(Qi(o,z)))}}if(b)for(let C of[p.head,p.neck])for(let R=0;R<40;R++)c.getUint8(C.offset+R)!==o.getUint8(C.offset+R)&&Ae("T\u01B0 th\u1EBF \u0111\u1EA7u ho\u1EB7c c\u1ED5 b\u1ECB thay \u0111\u1ED5i khi ghi l\u01B0\u1EDBi.");h.push((u==="M"?"Nam":"N\u1EEF")+" \xB7 "+A.size+" x\u01B0\u01A1ng \xB7 "+S+" ma tr\u1EADn"+(b?" \xB7 Gi\u1EEF t\u01B0 th\u1EBF \u0111\u1EA7u v\xE0 c\u1ED5":""))}let l=Ie(s);if(!t)for(let u of["M","F"]){let f=et(u,d=>i[u+d].base),p=et(u,d=>l[u+d].base);(Object.keys(f).some(d=>Math.abs(p[d]-f[d])>.002)||Math.abs(l[u+"pitch"].base-i[u+"pitch"].base)>.001)&&Ae("\u0110\u1ECDc l\u1EA1i t\u01B0 th\u1EBF \u0111\u1EA7u v\xE0 c\u1ED5 kh\xF4ng kh\u1EDBp. H\xE3y xu\u1EA5t b\u1EA3n X\u01B0\u01A1ng.")}return{output:s,report:h.join(`
`)}}var Eo={M:{"92030410":"CUxov3qhdLpgKtc+NY2cvrPNybzfln8/TcpQvcRfajzIy9a+n9xnvSXuZ7+FPzw/","96688289":"z/etNNkKcj7rvni/RT1IP/R6wTXrvni/2wpyvvR2VT4AAIC/rrextRz8L7VzbCA1","220298485":"5Bm8PpwkA75g1Gs/e/+7viqYbT8sa2O8Ln++vrmu8z6ojHc99N19PxT86D1vp5m9","345733462":"s8ycvckn8r2Lcn0/o6LzvnvHfr/6ZlG9yyCqvequsz7Vi3c99919vwn86L0ap5k9","640639971":"77Uetlilf7/hXVc90t0zPRSUtLbgXVe9VqV/v/lcNT8AAIA/DnsxtvonsLaJm5k9","952826536":"tS/tvSiHSb0a930/Stf0vvaijD3qLH+/66YpvaI8iTxAq30/3bGBPYhX8z3l3dy9","1082519766":"oFzovQHSqL1UeH0/vzeIvuV4lD33nH6/dJGYvcQS0jxAq30/5rGBPYVX8z3l3dy9","1113647666":"/4rJPm6kNr0PDms/N5W2vucfaz/R1Hk9ChbIvp6u9z75Ax69q0R/P8cLhT0cXJC9","1120001744":"43GzvgODSb1ebm8/axW2vh+fb7/kZlc92Suyvixm8D4hVgO92lV/v3sOhL1eVmU9","1121682369":"77Uetlilf7/hXVc9sd0zPRSUtLbgXVe9VqV/vwZdNT8AAIA/DnsxtvonsLaql5m9","1179749304":"nH/tvddFfj/uFIuy0txEPeyA7bE4GIUyAQCAPy1HsrvWRX4/mn/tPU0nrjEzs9G9","1507255706":"ZM0ivxeunj3AkEQ/MUXJvjZR7zyGJH8/IWqcvVpdlTwMbEW/IiHWvCrWIr+6ExA/","1534843763":"EwgOP2sNE72iyVQ/hmiFvujTVD/LsH89Pl4Nv2PNCT9GUwO92lV/P34OhD1kVmW9","1541074833":"n81+vkuiWr07knc/qJHQvk7Ad78RCVs9UPd7vrdn2j7EBh69qkR/v8QLhb0XXJA9","1574426499":"GwgOv+MLE72gyVQ/hWiFvuHTVL86s389PV4Nv2DNCT8jVgO91VV/v4gOhL2KVmU9","1604555488":"q+UiP9gnfjo+fEU/1/AGv4EloDyO6X8/4mOOvF0aQ7wJbEW/iiXWPCfWIj+5ExC/","1766701553":"oL6DPgzqwT5wlmM/XznPvrNZxr4EHWI/hD+Hvop9Bz1DoWK/AomNvrV8vz5A7OK+","1777110291":"B1q0vqPClDvUlm8/0ea2vkEzb7+qJGM9UzK0vlF48D5wIFu9eZp/v5CLerx+HNc8","1884719280":"hXv2Pj6sSjxAXGA/v+WdvuD2Xz8zMF49gnD2vr8BBD+QHVu9d5p/P4qLejx/HNe8","1892485702":"RlYcP0yKTz2QTUo/Z7iNviHtST8fj0k9itocvwqjDT+7OI+9T1x/P7tyIrzNH/S8","1895283794":"hbeVvonFlj4e6mg/rorEvk8puT6TMGo/RSw4vjm7ObsyoWK/U4mNPrJ8v7497OI+","2183231598":"d5yEMoB1ODzb+3+/53haPyxHvDXZ+3+/fnU4vLOKqDwAAIC/JD68tSYiBrPwjJkz","2375166188":"7Rm8vlgkA75i1Gs/gP+7viqYbb+eYGO8K3++vrWu8z7TiXc9+d19vxD86L1tp5k9","2485661007":"lMycPecn8r2Kcn0/oqLzvnjHfj9daVG90CCqvequsz42jnc98919Pw386D0tp5m9","2753558450":"uMWTs56YTb1jrX+/V1sqP49/vDVlrX+/oJhNPT7kB70AAIC/Dsy7tVB8FTQIHeCz","2903182861":"rOUiv8Ccfjo+fEU/1vAGv8UfoLyR6X8/5WOOvF4aQ7wMbEW/HSHWvCrWIr+6ExA/","2927901727":"RVYcvxOMTz2PTUo/Z7iNvh/tSb9qkUk9itocvwyjDT8sOo+9T1x/v7NyIjzSH/Q8","2989321275":"bFzoPSvSqL1TeH0/wDeIvk56lL3znH6/dpGYvcgS0jw9q30/TbOBvW5X873c3dw9","3036223317":"CoHtPdFFfj8tFYuy0txEPamA7TFEGIUyAQCAPy1HsrvTRX4/CIHtvZgorrEos9E9","3097930275":"DwgOPxoNE72ZyVQ/hGiFvubTVD/YsH89Ol4Nv2HNCT+AUwO921V/P2IOhD1IVmW9","3165100090":"aM0iPyutnj3CkEQ/M0XJvnxL77yEJH8/IGqcvVhdlTwMbEW/jCXWPCjWIj+6ExC/","3243880305":"gMxzKAAAyC4BAIC/ODAJPyZEvDUAAIC/AADILheAhTkAAIC/JkS8tQDcNCkA6Eey","3262286537":"33GzPgqESb1cbm8/aRW2viGfbz8uZFc93iuyvjBm8D44UwO92lV/P3wOhD1gVmW9","3268656683":"A4vJvkujNr0RDms/OJW2vuMfa79/13k9CRbIvpyu9z7kBh69qkR/v8cLhb0dXJA9","3677713299":"BkxoP9dHdbphKtc+No2cvnXTyTzhln8/UcpQvctfajzDy9a+291nPSruZz+GPzy/","3681139592":"nc1+PgSjWr03knc/p5HQvlPAdz9CBls9V/d7vrhn2j7dAx69q0R/P8cLhT0WXJC9","3687354218":"FggOv80LE72fyVQ/hmiFvubTVL83s389Pl4Nv2TNCT8sVgO92lV/v30OhL1lVmU9","3915372810":"B1q0PoC6lDvUlm8/0Oa2vkQzbz/2IWM9VzK0vlN48D6IHVu9d5p/P5CLejx9HNe8","3925798376":"er6DviTqwT5wlmM/YDnPvgJaxj7zHGI/hj+Hvpx9Bz0zoWK/T4mNPrR8v7497OI+","3941857333":"nssttgj+f79dvv27AWOtPXeW2bZYvv07Bf5/v3RJPj/7/38/mmsqthFB2rZxWqM2","3950274865":"3D80qAAASKgBAIA/7NR3vQqB7b3RRX6/AAAAAD1QiTzTRX4/CIHtvQBAHKkqs9E9","4009306173":"iy/tPX+HSb0Y930/Sdf0vmOkjL3nLH+/8KYpvaU8iTw9q30/RbOBvXFX873d3dw9","4031047755":"oreVPm3Flj4h6mg/r4rEvvsoub6jMGo/Qyw4voC7ObtBoWK/AYmNvrZ8vz5A7OK+","4041596073":"hXv2vs2xSjxAXGA/vuWdvt32X7+8Ml49gnD2vr4BBD9xIFu9eZp/v5qLeryEHNc8","4046623703":"K4AXqgAAyCkAAIC/ms/5Pu7uPrYAAIC/AADIKQAAAKkAAIC/7u4+NgC6QqoAAAAA","4179478871":"Ij6xpwAAyKgBAIA/69R3vZ5/7T3XRX6/AADIKDlQiTzWRX4/nH/tPQAArykys9G9"},F:{"92030410":"bnhzv0kXgTzKAp4+MoNivvJbxjXCqn8/39pQvSjg+Dx8N56+iKFGvV0nc7/U00Q/","96688289":"ytvyNPFtmz4963O/OQNJP2a0tTU763O/822bvtgAiD4AAIC/ybKatSsFYrXpxUo1","218011720":"YEgWv42Rij6DUkM/FE/dvh3vqz0PLnU/Ed6Mvm7ZIT4QIU6/NJnHvVi/Fb9TjAU/","520021615":"akgWP1WRij6BUkM/LoC8vs101r0cvnU/DxaFvgcAFD5bgU2/OeKUPTOEFz9rjAa/","640639971":"G7Mmtlulf780Xlc9wfjrPO7JtLYzXle9VqV/v0FsOT8AAIA/Fns5tvonsLatm5k9","952826536":"Me+nvZKAfDx/G38/8OALv4bjqzvQ9n+/DjaCPB1CFLxoIn8/kv/VO8y+pz1XisS9","1082519766":"cHymvVCaiL2qlH4/mxecvs/qQzymbH+/uQ2HvRhJgzxoIn8/ZgDWO8u+pz1XisS9","1120001744":"MfKZPojiRj1d1nM/xe0Tv2BVbb8azGC+1JGbPkqvnz2FOWU+GXJ5v4P2q7zdTnq9","1121682369":"G7Mmtlulf780Xlc9i/jrPO7JtLYzXle9VqV/v01sOT8AAIA/Fns5tvonsLaGl5m9","1179749304":"12lgvtnGeT+Q1LGyWwFhPbVLGbO+ymIyAQCAP4HG4jnZxnk/12lgPrckCTP0Ybm9","1529948125":"ADaNJAAAAAAAAIC/o3ANPwwRQbYAAIC/AAAAAAACli8AAIC/DBFBNoBCjaSvglim","1534843763":"ExMXPhf4Yb3tzXw/djIAv8ugdj/3MV++P9ofvp9+qD5VOmU+CnJ5P3v2qzzkTno9","1574426499":"9YsCv4DIhj0ukVs/5sqnvoEuXL+o0La8SHkCv7Wp/z4D9Wu8j2F/v0I7iz3PhHO9","1604555488":"+2cTP9s/W71r2lA/6c4Xvwq4BT53tn0/gFXevLz8tDyFnU6/mjD6PengEz9tdQS/","1766701553":"n5ihPtympD4AimQ/dyjVvtGPur29XXI/zx+evssjST4Ay3G/hk+EPCn9pz5R7su+","1777110291":"mvjlPZCxpj2rhn0/jdILv/H1eb8brkY+MhTCPerfXT6c3Dy+9ER6v4dhzz0K+C29","1884719280":"tIKPPjqxGj4CrXI/a6Xgvt4ocT8S9xU+MZCavvDe0z7K2zy++0R6P39hz70R+C09","1892485702":"Q9cRPzvzFD4LE08/aomsvhoIUj/2LC+9cPQRv/t9BD+X/UW9YAp9Py8nE74ONLk9","1895283794":"yhenvin6Iz5YfG4/27bUvl+WGT2iqXw/DUYgvnxsBD4By3G/kEmEvCv9p75U7ss+","2183231598":"Z4FwNLXrGT5qF32/PipbP+aJrjVrF32/tOsZvoc9DD4AAIC/ZgmotQPU37TsQNM0","2753558450":"fJ+gs+yYTb1jrX+/zDw0P7eErDVlrX+/7phNPeudRb0AAIC/CsyrtYl8FTTQxgO0","2903182861":"/WcTvw4+W71w2lA/684Xv0W3Bb5/tn0/g1XevL38tDyMnU6/Wy/6vergE79tdQQ/","2927901727":"PtcRv63zFD4JE08/aImsvh4IUr9nKi+9cvQRv/x9BD+vAEa9Xgp9vzEnEz4ONLm9","2989321275":"Q3ymPXKaiL2olH4/mhecvh33Q7ymbH+/uQ2HvRpJgzxmIn8/DxnWu7e+p71LisQ9","3036223317":"kGpgPs/GeT9CGbGzWQFhPeIEpTP5cZAzAACAPwbG4jnMxnk/kGpgvuRZgbPpYbk9","3097930275":"+IsCP+fHhj0gkVs/3Mqnvn4uXD892La8TXkCv7ep/z7E5Wu8kmF/P747i72vhXM9","3243880305":"7MLhM8p8kD2zXH+/FXEYP8HDrDWxXH+/ynyQvb8CFz0AAIC/tFartdgbUrSoaPMz","3262286537":"KvKZvnDjRj1a1nM/xO0Tv1FVbT/OzGC+1JGbPkKvnz1COmU+CnJ5P3z2qzzUTno9","3677713299":"c3hzP1cRgTzLAp4+M4NiviqcyTW/qn8/3NpQvSLg+Dx4N56+e6JGPVsncz/T00S/","3687354218":"IRMXvpz3Yb3tzXw/djIAv96gdr8wMV++P9ofvqN+qD6NOWU+GHJ5v332q7zkTnq9","3915372810":"c/jlvbqxpj2rhn0/itILv/r1eT9XrUY+MBTCPejfXT7V2zy+/kR6P4Jhz70J+C09","3925798376":"f5ihvvumpD4AimQ/dyjVvkSRuj26XXI/zh+evs8jST4By3G/yUmEvCr9p75T7ss+","3941857333":"ncs1tgr+f7/Xu/27JnaQPY2O2bbRu/07Bf5/v5GSQj/+/38/sGsythJB2rZOo6U2","3950274865":"AAAAAAAAAAAAAIA/ENiZvaRqYL7Oxnm/AAAAAIqlALzLxnk/ompgvgAAyKjmYbk9","4009306173":"I++nPYt/fDx9G38/8OALv3X8q7vS9n+/DTaCPB5CFLxmIn8/ZhjWu7a+p71MisQ9","4031047755":"2RenPuf5Iz5afG4/2rbUvlaTGb2iqXw/DUYgvn1sBD7+ynG/W0+EPCj9pz5R7su+","4034819973":"akgWP1KRij6BUkM/D0/dvqPtq70SLnU/D96MvmrZIT4IIU6/bprHPVe/FT9TjAW/","4041596073":"p4KPvnWxGj4DrXI/baXgvtQocb/Q9xU+MJCavvHe0z6Q3Dy+90R6v4Bhzz0T+C29","4179478871":"p8OHqQAAyKgAAIA/ENiZveJpYD7Zxnm/AAAAAKClALzZxnk/4mlgPgAAlqjwYbm9","4225226893":"X0gWv4uRij6CUkM/LIC8vkV21j0RvnU/DhaFvgQAFD5egU2/+OCUvTGEF79rjAY/"}};var jn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function tt(r){let e=r.length*3/4-(r.endsWith("==")?2:r.endsWith("=")?1:0),t=new Uint8Array(e),n=new Uint8Array(128);for(let i=0;i<64;i++)n[jn.charCodeAt(i)]=i;for(let i=0,s=0;i<r.length;i+=4){let a=n[r.charCodeAt(i)]<<18|n[r.charCodeAt(i+1)]<<12|n[r.charCodeAt(i+2)]<<6|n[r.charCodeAt(i+3)];t[s++]=a>>16,t[s++]=a>>8,t[s++]=a}return t.buffer}function Bt(r){let e=new Uint8Array(r),t=[],n="";for(let i=0;i<e.length;i+=3){let s=e[i]<<16|e[i+1]<<8|(e[i+2]||0);n+=jn[s>>18]+jn[s>>12&63]+(i+1<e.length?jn[s>>6&63]:"=")+(i+2<e.length?jn[s&63]:"="),n.length>8191&&(t.push(n),n="")}return t.push(n),t.join("")}var es={base:[0,0,0],chest:[19,12,0],belly:[30,10,0],hip:[40,10,0]},wn={};for(let r of["M","F"])wn[r]=new Map(Object.entries(Eo[r]).map(([e,t])=>[Number(e),new Uint8Array(tt(t))]));var Co=(r,e)=>r.length===e.length&&r.every((t,n)=>t===e[n]),ts=(r,e)=>Co(new Uint8Array(r),new Uint8Array(e));function $h(r,e,t){let n=e[t+"headMode"].profile,i=n.bones.filter(p=>p.bind),s=wn[t];if(i.length!==s.size||i.some(p=>!s.has(p.hash)))return"unknown";let a=i.filter(p=>!Co(new Uint8Array(r,p.bind-60,48),s.get(p.hash)));if(a.length===0)return"original";if(a.length===1&&a[0].hash===n.head.hash)return"head";if(a.length===2&&a.every(p=>p===n.head||p===n.neck))return"possiblePose";if(a.length!==i.length)return"mixed";let o=e[t+"size"];if(!o||o.targets.length!==3||o.targets.some(p=>Math.abs(p.orig-o.base)>1e-5))return"mixed";let c=new DataView(r),h=[];for(let p of i){let d=new DataView(s.get(p.hash).buffer);for(let m of[0,1,2,4,5,6,8,9,10]){let g=d.getFloat32(m*4,!0);Math.abs(g)>.4&&h.push(c.getFloat32(p.bind-60+m*4,!0)/g)}}h.sort((p,d)=>p-d);let l=h[Math.floor(h.length/2)],u=o.targets.reduce((p,d)=>p+d.orig,0)/3,f=Math.fround(l*u);return!Number.isFinite(f)||f<.099999||f>10.00001||h.some(p=>Math.abs(p-l)>2e-5)?"mixed":f}function jh(r,e,t,n){let i=e[t+"headMode"].profile;if(i.mode!==1||!i.neck.bind||!i.head.bind)return;let s=r.slice(0),a=[i.neck,i.head];for(let h of a)new Uint8Array(s,h.bind-60,48).set(wn[t].get(h.hash));let o=s.slice(0),c=new DataView(o);for(let[h,l,u]of Object.values(es))for(let f of[.5,1]){let p=Sn(t,{drop:h,front:l,shift:u},i,f,[e[t+"neck"].base,e[t+"neckW"].base,e[t+"neckW"].base]);for(let[d,m]of[p.neck,p.pivot].entries())m.forEach((g,_)=>c.setFloat32(a[d].offset+4*_,g,!0));if(ts($n(s,o,!0).output,r)){n.reference===r&&(n.reference=r.slice(0),n.logical=r.slice(0));for(let d of a){for(let m of[n.reference,n.logical])new Uint8Array(m,d.bind-60,48).set(wn[t].get(d.hash));new Uint8Array(n.logical,d.offset,12).set(new Uint8Array(o,d.offset,12))}n.kind[t]="pose";return}}}function Ro(r,e){let t={reference:r,logical:r,kind:{}};for(let n of["M","F"]){let i=$h(r,e,n);if(i==="possiblePose"){t.kind[n]="mixed";try{jh(r,e,n,t)}catch{}continue}if(typeof i!="number"){t.kind[n]=i;continue}t.kind[n]="mixed";let s=r.slice(0);for(let f of e[n+"headMode"].profile.bones)f.bind&&new Uint8Array(s,f.bind-60,48).set(wn[n].get(f.hash));let a=s.slice(0),o=new DataView(a),c=new Float32Array([i]),h=new Uint32Array(c.buffer),l=h[0],u=!1;for(let f of[0,-1,1,-2,2])if(h[0]=l+f,!(c[0]<.1||c[0]>10)){for(let p of e[n+"size"].targets)o.setFloat32(p.at,c[0],!0);try{u=ts($n(s,a).output,r)}catch{break}if(u)break}if(u){t.reference===r&&(t.reference=r.slice(0),t.logical=r.slice(0));for(let f of e[n+"headMode"].profile.bones)if(f.bind)for(let p of[t.reference,t.logical])new Uint8Array(p,f.bind-60,48).set(wn[n].get(f.hash));for(let f of e[n+"size"].targets)new DataView(t.logical).setFloat32(f.at,c[0],!0);t.kind[n]="uniform"}}return t}var is=["M","F"],Qh=(r,e)=>r[e+"headMode"].profile.head,Po=r=>new DataView(r),ti=(r,e,t)=>Array.from({length:t},(n,i)=>Po(r).getFloat32(e+i*4,!0)),ei=(r,e,t)=>t.forEach((n,i)=>Po(r).setFloat32(e+i*4,n,!0)),rt=(r,e,t=0)=>r.length===e.length&&r.every((n,i)=>Number.isFinite(n)&&Math.abs(n-e[i])<=t),Qn=r=>r.map(e=>String(+e.toPrecision(7))).join("  \xB7  "),xr=r=>new me().fromArray(r).transpose(),ss=r=>new me().compose(new M(...r.slice(0,3)),new de(...r.slice(3,7)).normalize(),new M(...r.slice(7))),eu=()=>{throw Error("Kh\xF4ng x\xE1c minh \u0111\u01B0\u1EE3c ma tr\u1EADn \u0111\u1EA7u. H\xE3y ch\u1ECDn X\u01B0\u01A1ng ho\u1EB7c d\xF9ng l\u1EA1i t\u1EC7p g\u1ED1c.")},ns=r=>{r||eu()};function en(r,e,t){let n=Qh(e,t),i=Number.isInteger(n.bind)?n.bind-60:-1;return{h:n,at:i,t:ti(r,n.offset,10),b:i>=0?ti(r,i,16):[],normal:e[t+"headMode"].base===1}}function Io(r,e){let t=xt[e];return r.normal&&rt(r.t.slice(3,7),t.local.slice(3,7),1e-6)&&rt(r.b,t.matrix)}function Lo(r,e){let t=xt[e];if(!r.normal||!rt(r.t,t.local)||rt(r.b,t.matrix)||!rt(r.b.slice(12),[0,0,0,1]))return;let n=ss(t.local).multiply(xr(r.b)).multiply(xr(t.matrix).invert()),i=new M,s=new de,a=new M;n.decompose(i,s,a);let o=[...i.toArray(),...t.local.slice(3,7),...a.toArray()].map(Math.fround);if(!(!o.slice(0,3).every(c=>Math.abs(c)<2)||!o.slice(7).every(c=>c>=99e-5&&c<10.001))&&rt(ss(o).elements,n.elements,3e-6))return o.map((c,h)=>Math.abs(c-t.local[h])<3e-7?t.local[h]:c)}function ni(r){let e=Ie(r),t=Ro(r,e),n=t.logical,i={M:!1,F:!1};for(let s of is){if(t.kind[s]!=="head")continue;let a=en(r,e,s),o=Lo(a,s);o&&(n===r&&(n=r.slice(0)),ei(n,a.h.offset,o),ei(n,a.at,xt[s].matrix),i[s]=!0)}return n!==r&&(e=Ie(n)),{source:r,buffer:n,fields:e,mesh:i,skin:t}}function rs(r,e,t){if(!r)return!1;let n=en(r,e,t);return Io(n,t)}function Do(r,e,t){let n=xt[t].local,i=s=>e[t+s]??r[t+s]?.base;return e[t+"pitch"]!=null||Qe.some(s=>e[t+s]!=null)||i("headMode")!==1||["hpX","hpY","hpZ","head","depth","wide","neck","neckW","headPole"].some((s,a)=>Math.abs(i(s)-(a<3?n[a]:1))>1e-6||e[t+s]!=null)}function tn(r,e,t){let n=Ie(r),i=r;for(let s of is){if(!t[s])continue;let a=xt[s],o=en(r,n,s);if(ns(Io(o,s)&&o.t.slice(0,3).every(h=>Math.abs(h)<2)&&o.t.slice(7).every(h=>h>=.001&&h<=10)),rt(a.local,o.t))continue;if(i===r&&(i=r.slice(0)),e.mesh[s]&&rt(ti(e.buffer,o.h.offset,10),o.t))ei(i,o.at,ti(e.source,o.at,16));else{let l=ss(a.local).invert().multiply(ss(o.t)).multiply(xr(a.matrix)).transpose().toArray().map(Math.fround);ns(l.every(Number.isFinite)),ei(i,o.at,l.slice(0,12))}ei(i,o.h.offset,a.local);let c=Lo(en(i,n,s),s);ns(c&&rt(c,o.t,4e-6))}if(i!==r){let s=ni(i);for(let a of is){let o=en(s.buffer,s.fields,a),c=en(r,n,a);ns(rt(o.t,c.t,4e-6))}}return i}function yr(r,e){let t=ni(r),n=[];for(let i of is){let s=t.fields,a=en(t.buffer,s,i),o=s[i+"headMode"].base,c=t.mesh[i]?"L\u01B0\u1EDBi":o===2?"\u0110\xE3 c\u1EAFt":o===3?"G\u1EAFn th\xE2n":"Tr\xEAn c\u1ED5";if(e){let l=new Uint8Array(r),u=new Uint8Array(e);for(let[f,p]of[[a.h.offset,40],[s[i+"headMode"].profile.neck.offset,12],[a.at,64],[a.h.end+4,4]])if(!(f<0)){for(let d=f;d<f+p;d++)if(l[d]!==u[d])throw Error("Avatar \u0111\xE3 thay \u0111\u1ED5i ph\u1EA7n \u0111\u1EA7u \u0111ang gi\u1EEF. Kh\xF4ng xu\u1EA5t t\u1EC7p.")}}let h=et(i,l=>s[i+l].base);n.push((i==="M"?"Nam":"N\u1EEF")+" \xB7 "+c,"H\u1EA1 / tr\u01B0\u1EDBc / tr\xE1i (%)   "+Qn([h.drop,h.front,h.shift]),"C\u1ED5 XYZ   "+Qn(ti(t.buffer,s[i+"headMode"].profile.neck.offset,3)),"\u0110\u1EA7u XYZ   "+Qn(a.t.slice(0,3)),"C\xFAi (+) / ng\u1EA3 (\u2212)   "+Number(s[i+"pitch"].base.toFixed(3))+"\xB0","Xoay XYZW   "+Qn(a.t.slice(3,7)),"T\u1EC9 l\u1EC7 XYZ   "+Qn(a.t.slice(7)))}return n.join(`
`)}var ii=new M;function Xe(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),c=Math.PI/4;ii.copy(e),ii[n]=0,ii.normalize();let h=.5*a/(a+o),l=1-ii.angleTo(r)/c;return Math.sign(ii[t])===1?l*h:o/(a+o)+h+h*(1-l)}var os=class extends Gn{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new M,c=new M,h=new M(e,t,n).divideScalar(2).subScalar(s),l=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=l.length/6,d=new M,m=.5/i;for(let g=0,_=0;g<l.length;g+=3,_+=2)switch(o.fromArray(l,g),c.copy(o),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),l[g+0]=h.x*Math.sign(o.x)+c.x*s,l[g+1]=h.y*Math.sign(o.y)+c.y*s,l[g+2]=h.z*Math.sign(o.z)+c.z*s,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:d.set(1,0,0),f[_+0]=Xe(d,c,"z","y",s,n),f[_+1]=1-Xe(d,c,"y","z",s,t);break;case 1:d.set(-1,0,0),f[_+0]=1-Xe(d,c,"z","y",s,n),f[_+1]=1-Xe(d,c,"y","z",s,t);break;case 2:d.set(0,1,0),f[_+0]=1-Xe(d,c,"x","z",s,e),f[_+1]=Xe(d,c,"z","x",s,n);break;case 3:d.set(0,-1,0),f[_+0]=1-Xe(d,c,"x","z",s,e),f[_+1]=1-Xe(d,c,"z","x",s,n);break;case 4:d.set(0,0,1),f[_+0]=1-Xe(d,c,"x","y",s,e),f[_+1]=1-Xe(d,c,"y","x",s,t);break;case 5:d.set(0,0,-1),f[_+0]=Xe(d,c,"x","y",s,e),f[_+1]=1-Xe(d,c,"y","x",s,t);break}}};var ve=(r,e,t=0,n=0,i=0)=>{let s=new xn;return s.name=e,r.add(s),s.position.set(t,n,i),s};function zt(r,e,t,n=0,i=0,s=0){let a=new Hn(e,t);return a.position.set(n,i,s),r.add(a),a}var tu=new Wn(1,28,18);function nu(r,e,t,n,i,s,a,o){let c=zt(r,tu,e,t,n,i);return c.scale.set(s,a,o),c}function iu(r,e,t,n,i,s,a,o,c=.015){return zt(r,new os(s,a,o,2,c),e,t,n,i)}function su(r,e,t,n,i,s,a,o=!1){let c=zt(r,new Dt(s,s,a,32),e,t,n,i);return o?c.rotation.z=Math.PI/2:c.rotation.x=Math.PI/2,c}function Uo(r=!1){let e=new xn;e.name=r?"Infinity F":"Infinity M";let t=(P,L)=>Object.assign(new Xn({color:L,metalness:.06,roughness:.6}),{name:P}),n=t("Frost",14807807),i=t("Focus",8711647),s=t("Signal",5801375),a=t("Signal",1215377),o=t("Signal",5633225),c=t("Ink",2836060),h=c,l=c,u=c,f={},p={},d={},m={},g={},_={},w=[],A=ve(e,"Figure"),v=ve(A,"Hips"),y=ve(v,"Spine"),b=ve(y,"Neck",0,2.41),S=ve(b,"Head",0,.378),T=ve(S,"Cranium"),E=r?.87:1,D=r?1.08:1;function C(P,L,F=""){return P.userData={part:L,side:F},P}C(v,"torso"),C(y,"torso"),C(S,"head"),C(b,"head");function R(P,L,F=24,O=2,W=null,I=!0){let k=[],K=[],J=[],Y=(j,Fe)=>L[Math.max(0,Math.min(L.length-1,j))][Fe]??0,he=(j,Fe,ke)=>{let ht=Y(j-1,ke),it=Y(j,ke),At=Y(j+1,ke),Gt=Y(j+2,ke);return it+.5*Fe*(At-ht+Fe*(2*ht-5*it+4*At-Gt+Fe*(3*(it-At)+Gt-ht)))},Q=(L.length-1)*O,pe=Math.max(1,Math.round(F/24));for(let j=0;j<=Q;j++){let Fe=Math.floor(j/O),ke=j/O-Fe,[ht,it,At,Gt,Wt]=[0,1,2,3,4].map(Tt=>he(Fe,ke,Tt));for(let Tt=0;Tt<F;Tt++){let Vr=Tt*2*Math.PI/F,Hr=Math.sin(Vr),Gr=Math.cos(Vr),vs=[Wt+Math.max(.002,it)*Hr,ht,Gt+Math.max(.002,At)*Gr];W&&(vs=W(...vs,Hr,Gr)),k.push(...vs);let sn=j*F+Tt,ui=j*F+(Tt+1)%F;j>0&&K.push(sn-F,ui-F,sn,sn,ui-F,ui),j%O===0&&J.push(sn,ui),j>0&&Tt%pe===0&&J.push(sn-F,sn)}}for(let j=1;j<F-1;j++)K.push(0,j+1,j,Q*F,Q*F+j,Q*F+j+1);let Se=new st;Se.setAttribute("position",new Pe(k,3)),Se.setIndex(K),Se.computeVertexNormals();let B=zt(P,Se,n),ce=P;for(;ce&&!ce.userData.part;)ce=ce.parent;let Ye={...ce.userData};if(B.userData=Ye,w.push(B),I){let j=new st,Fe=Se.attributes.normal.array;j.setAttribute("position",new Pe(k.map((ht,it)=>ht+Fe[it]*.0038),3)),j.setAttribute("normal",Se.attributes.normal),j.setIndex(J),j.userData.lines=!0;let ke=zt(P,j,s);ke.name="Topology",ke.userData=Ye,w.push(ke)}return B}let U=(P,L)=>Math.exp(-P*P/(L*L)),z=(P,L,F,O,W,I,k,K=16,J=8,Y=!0)=>{let he=Array.from({length:J+1},(pe,Se)=>{let B=(Se/J-.5)*Math.PI;return[I*Math.sin(B),W*Math.cos(B),k*Math.cos(B)]}),Q=ve(P,"Joint",L,F,O);return R(Q,he,K,1,null,Y),Q};T.scale.setScalar(r?.96:1),R(T,[[-.026,.045,.075,.233],[.01,.147,.17,.184],[.07,.225,.246,.106],[.127,.273,.303,.059],[.19,.299,.337,.031],[.25,.313,.362,.012],[.32,.335,.389,-.002],[.39,.35,.402,-.018],[.46,.356,.408,-.033],[.526,.359,.42,-.04],[.6,.36,.422,-.047],[.678,.354,.413,-.055],[.75,.331,.387,-.063],[.827,.286,.348,-.065],[.89,.22,.274,-.06],[.94,.133,.17,-.049],[.968,.018,.028,-.04]],48,3,(P,L,F,O,W)=>{let I=(he,Q,pe,Se)=>U(P-he,pe)*U(L-Q,Se),k=I(.145,.445,.085,.058)+I(-.145,.445,.085,.058),K=.08*I(0,.39,.05,.128)+.075*I(0,.306,.067,.046),J=.024*I(0,.195,.126,.02)+.026*I(0,.158,.128,.023)-.014*I(0,.177,.128,.01),Y=K+J-.042*k+.029*U(L-.53,.038)+.016*U(L-.346,.046);return[P,L,F+Y*Math.max(W,0)**3]});for(let P of[-1,1])z(T,P*.353,.349,-.053,.048,.108,.065,10,6);R(b,[[-.24,.285,.256,-.045],[-.1,.243,.234,-.036],[.02,.215,.216,-.012],[.145,.19,.205],[.29,.181,.193],[.4,.19,.195],[.53,.207,.207]],20);let q=r?.518:.635;R(y,[[.04,.755*D,.479,-.043],[.18,.744*D,.452,-.024],[.325,.694*D,.416],[.49,.653*D,.407,.017],[.65,q+.048,.394,.018],[.81,q,.371,.014],[.98,q+.01,.376,.002],[1.14,.695*E,.4,-.017],[1.32,.78*E,.424,-.031],[1.5,.856*E,.453,-.036],[1.68,.897*E,.485,-.028],[1.84,.918*E,.485,-.027],[2,.928*E,.449,-.041],[2.13,.965*E,.386,-.047],[2.229,.883*E,.343,-.056],[2.305,.668*E,.301,-.067],[2.364,.46*E,.272,-.06],[2.447,.275,.242,-.023],[2.51,.213,.208]],40,2,(P,L,F,O,W)=>{let I=(r?.033:.041)*U(L-1.826,.21)*U(Math.abs(P)-.39,.31),k=.026*U(P,.072)*U(L-1.4,.95);return[P,L,F+Math.max(0,W)*(I-k)+Math.min(0,W)*-k]}),R(v,[[-.452,.24,.182],[-.386,.495,.292],[-.24,.672*D,.406,-.033],[-.11,.736*D,.462,-.048],[.04,.755*D,.479,-.043],[.085,.684*D,.423,-.047]],32);for(let P of["L","R"]){let L=P==="L"?1:-1,F=C(ve(y,P+" upper arm",L*.974,2.016,-.011),"arm",P),O=ve(F,P+" forearm",0,-1.3,0),W=ve(O,P+" hand",0,-1.145,0);p[P]={arm:F,fore:O,hand:W};let I=g[P]=C(ve(y,P+" clavicle",L*.455*E,2.06,-.016),"shoulder",P);z(I,L*.346,.022,0,.426,.217,.31,18);let k=C(ve(y,P+" deltoid"),"shoulder",P);_[P]=z(k,0,-.047,-.005,.293,.333,.324,20,10),R(F,[[-1.425,.09,.113],[-1.355,.176,.178],[-1.266,.194,.198],[-1.13,.184,.212],[-.977,.204,.244,.013],[-.816,.23,.267,.018],[-.652,.252,.27],[-.49,.249,.258,-.016],[-.351,.248,.261,-.018],[-.202,.274,.297,-.014],[-.05,.282,.3],[.125,.224,.236],[.204,.122,.138]],18),R(O,[[-1.212,.113,.128],[-1.115,.12,.15],[-.991,.12,.151],[-.861,.133,.155],[-.708,.15,.17],[-.56,.172,.203,.012],[-.412,.206,.23,.016],[-.274,.222,.226,.012],[-.13,.21,.209],[.018,.183,.184],[.115,.103,.111]],16),R(W,[[-.43,.067,.148,.011],[-.367,.084,.192,.008],[-.261,.097,.196],[-.162,.107,.18],[-.051,.111,.151],[.061,.102,.132]],14);for(let pe=0;pe<4;pe++){let Se=[.276,.342,.37,.337][pe],B=ve(W,P+" finger "+pe,0,-.373,(pe-1.5)*.094+.012);B.rotation.z=-L*(.123-.017*pe),B.rotation.x=(1.5-pe)*.046,R(B,[[-Se,.01,.01,0,-L*.051],[-Se*.93,.036,.035,0,-L*.039],[-Se*.69,.04,.039,0,-L*.017],[-Se*.43,.042,.041,0,-L*.004],[-Se*.18,.045,.041],[.033,.047,.047]],8,1,null,!1)}let K=ve(W,P+" thumb",-L*.038,-.088,.123);K.rotation.x=-.44,K.rotation.z=-L*.27,R(K,[[-.338,.016,.017],[-.302,.047,.043],[-.212,.05,.052],[-.105,.061,.06],[0,.063,.058]],10,2,null,!1),d[P]=ve(W,"Marker",0,-.703,0);let J=C(ve(v,P+" thigh",L*.376*D,-.075,0),"leg",P),Y=ve(J,P+" shin",0,-1.84),he=ve(Y,P+" foot",0,-1.82);J.rotation.z=L*.054,Y.rotation.z=-L*.032,he.rotation.z=-L*.022,he.rotation.y=L*.12,f[P]={thigh:J,shin:Y,foot:he},R(J,[[-1.955,.134,.164],[-1.884,.215,.23,.025],[-1.775,.239,.264,.035],[-1.62,.244,.264,.026],[-1.46,.263,.286,.02],[-1.28,.294,.335,.005],[-1.1,.318,.377],[-.91,.355,.41],[-.72,.384,.438],[-.53,.401,.462,-.022],[-.34,.405,.478,-.03],[-.175,.399,.46,-.035],[0,.363,.41,-.032],[.136,.274,.31]],22),R(Y,[[-1.922,.126,.164],[-1.79,.152,.176],[-1.61,.134,.167,-.015],[-1.43,.152,.184,-.021],[-1.246,.179,.206,-.042],[-1.063,.205,.235,-.056],[-.886,.237,.267,-.067],[-.7,.263,.29,-.071],[-.508,.268,.287,-.064],[-.361,.249,.269,-.037],[-.221,.224,.24,-.011],[-.097,.223,.242,.023],[.006,.221,.242,.034],[.126,.163,.196,.028]],18),R(he,[[-.383,.184,.421,.19],[-.359,.218,.481,.21],[-.298,.232,.52,.237],[-.236,.223,.508,.223],[-.183,.209,.393,.139],[-.124,.174,.288,.047],[-.042,.151,.223,-.01],[.051,.141,.176],[.13,.123,.148]],18,2);let Q=C(ve(e,P+" signal"),"arm",P);zt(Q,new Dt(.012,.024,1,10),o,0,.5),m[P]=Q}function G(P){let L=C(ve(e,"Prop "+P),"gun",P),F=ve(L,"Housing",0,.34,.01),O=(I,k,K,J,Y,he,Q,pe=.024)=>iu(F,I,k,K,J,Y,he,Q,pe),W=(I,k,K,J,Y)=>su(F,I,k,K,0,J,Y,!0);O(c,-.025,0,0,1.29,.371,.283,.062),O(l,.134,.209,0,1.44,.08,.187,.012),O(h,.459,.151,0,.997,.111,.21),O(n,-.757,.012,0,.61,.224,.204,.065),O(c,-1.002,-.101,0,.259,.439,.256,.049).rotation.z=.15,O(h,-1.127,-.09,0,.069,.494,.264).rotation.z=.15,O(h,-.02,-.337,0,.189,.451,.164,.045).rotation.z=-.221,O(i,-.078,-.548,0,.215,.058,.182),O(l,.405,-.302,0,.238,.333,.198,.044).rotation.z=.176,O(c,.434,-.445,0,.259,.133,.224),O(i,.437,-.493,0,.261,.029,.228),W(h,1.057,.014,.128,1.121),O(n,.943,.015,0,.882,.272,.26,.051),W(l,1.475,.014,.097,.443),W(i,1.548,.014,.141,.099),W(c,1.728,.014,.164,.309),W(l,1.885,.014,.153,.046),W(h,1.913,.014,.112,.023),W(o,1.932,.014,.072,.018),O(c,-.13,.281,0,.412,.149,.149),W(c,-.124,.405,.124,.569);for(let I of[-1,1]){W(l,-.126+I*.243,.405,.143,.128),W(u,-.126+I*.312,.405,.109,.021),O(i,-.014,.011,I*.144,1.041,.251,.042,.031),O(h,-.111,.008,I*.172,.649,.141,.029),O(o,-.122,.009,I*.195,.443,.041,.026,.009),O(c,-.742,.016,I*.105,.281,.059,.019);for(let k=0;k<5;k++)O(c,.706+k*.116,.022,I*.132,.051,.165,.015,.006).rotation.z=-.235}return L}let V={},$={};function H(P,L,F,O,W,I){let k=P+L;if(!(F>1)){$[k]&&($[k].visible=!1);return}if(!$[k]){let J=$[k]=C(ve(e,"Column "+k),P,L),Y=P==="head"?.052:.035;zt(J,new Dt(Y*.55,Y,1,12),i,0,.5),zt(J,new Dt(Y*.22,Y*.32,1,10),o,0,.5,Y*.86),nu(J,o,0,1,0,Y*.75,.005,Y*.75)}let K=$[k];K.visible=!0,K.position.copy(O.localToWorld(new M(...W))),K.scale.set(A.scale.x,A.scale.y*2.8*Math.log10(F),A.scale.z),K.rotation.z=I}function se(P,L){for(let F of["R","L","BR","BL"]){if(!(L.includes(F)&&(F.length>1||p[F].arm.visible))){V[F]&&(V[F].visible=!1);continue}let W=V[F]??=G(F);W.visible=!0;let I=F.endsWith("L")?1:-1,k=P("gunX",F),K=P("gunY",F),J=P("gunZ",F);W.scale.set(k,K,J).multiplyScalar(A.scale.y),F.length===1?(p[F].hand.localToWorld(W.position.set(0,-.309,.118)),W.rotation.set(.06,I===1?-.205:Math.PI+.205,-.87,"YXZ")):(y.localToWorld(W.position.set(I*.545,1.415,-.755)),W.rotation.set(0,I===1?0:Math.PI,1.175,"YXZ"))}}function ie(P,L,F,O=[],W=!1){let I=(B,ce="")=>ur.clamp(P(B,ce),.1,10);A.scale.setScalar(I("size")),v.scale.set(I("breadth"),I("stature"),I("bodyDepth")),y.scale.set(I("chest"),I("height"),I("thick")),b.scale.set(I("neckW"),I("neck"),I("neckW")),S.scale.set(I("wide"),I("head"),I("depth"));let{drop:k,front:K,shift:J}=et(r?"F":"M",P),Y=P("headMode")===3,he=Y?y:b;S.parent!==he&&he.add(S);let Q=So(r?"F":"M",P);b.position.set(Q.shift*.08,2.41-Q.drop*.08,Q.front*.08),Y?S.position.set(J*.08,2.788-k*.08,K*.08):S.position.set((J-Q.shift)*.08/b.scale.x,.378-(k-Q.drop)*.08/b.scale.y,(K-Q.front)*.08/b.scale.z),S.rotation.x=(P("pitch")||0)*Math.PI/180,S.visible=!yt("head",P);for(let B of b.children)B!==S&&(B.visible=S.visible&&(!Y||Math.abs(k-Q.drop)<5));for(let B of["L","R"]){let{arm:ce,fore:Ye,hand:j}=p[B],{thigh:Fe,shin:ke,foot:ht}=f[B],it=B==="L"?1:-1;ce.visible=!yt("arm",P,B),Fe.visible=!yt("leg",P,B),g[B].visible=ce.visible||P("shoulderPole",B)>1,ce.rotation.z=it*(W?Math.PI/2:.124),ce.rotation.x=W?0:.04,Ye.rotation.x=W?0:-.164,j.rotation.x=W?0:.088,ce.position.x=it*E*(.582+.406*I("shoulder",B)),g[B].scale.set(E*I("shoulder",B),I("shoulderW",B),I("shoulderW",B)),_[B].scale.set(1,I("shoulderW",B),I("shoulderW",B));let At=I("width",B)*(r?.88:1),Gt=I("legW",B)*(r?1.015:1);ce.scale.set(At,I("arm",B)*(r?.96:1),At);let Wt=_[B].parent;Wt.visible=g[B].visible,Wt.position.copy(ce.position),Wt.quaternion.copy(ce.quaternion),ce.visible?Wt.scale.copy(ce.scale):Wt.scale.setScalar(r?.87:1),Ye.scale.y=I("fore",B),j.scale.setScalar(I("palm",B)),Fe.scale.set(Gt,I("leg",B)*(r?1.055:1),Gt),ke.scale.y=I("calf",B),ht.scale.setScalar(I("foot",B))}for(let B of w){let{part:ce,side:Ye}=B.userData,j=(ce===L||ce==="shoulder"&&L==="arm")&&(!Ye||F==="B"||Ye===F);B.material=B.geometry.userData.lines?j?a:s:j?i:n}v.position.y=0,v.updateWorldMatrix(!0,!0);let pe=["L","R"].filter(B=>f[B].thigh.visible),Se=pe.length?Math.min(...pe.map(B=>f[B].foot.localToWorld(new M(0,-.388,.17)).y)):-4.08*A.scale.y*v.scale.y;v.position.y=-Se/A.scale.y,e.updateMatrixWorld(!0);for(let B of["L","R"]){let ce=m[B],Ye=P("pole",B),j=B==="L"?1:-1;H("leg",B,f[B].thigh.visible?P("legPole",B):1,f[B].foot,[0,-.16,.56],-j*.53),H("shoulder",B,P("shoulderPole",B),_[B],[0,.28,0],-j*.15),ce.visible=p[B].arm.visible&&Ye>1.00001,ce.visible&&(d[B].getWorldPosition(ce.position),ce.scale.y=A.scale.y*2.8*Math.log10(Ye),ce.rotation.z=B==="L"?-.288:.288)}H("head","",S.visible?P("headPole"):1,T,[0,1.04,0],0),se(P,O),e.updateMatrixWorld(!0)}return{root:e,pose:ie,teal:i,base:A,legs:f,head:S,helmet:T,trunk:y}}var Mr={};function br(r){if(Mr[r])return Mr[r];let e=Uo(r==="F"),t=Ki();e.pose(l=>l.toLowerCase().includes("pole")?20:t[r+l]?.base??1,"head","B",["L","R","BL","BR"]);let n=[],i=new Map,s=[],a=[],o=0;function c(l){let u=o;return o+=l.byteLength,s.push(new Uint8Array(l.buffer,l.byteOffset,l.byteLength)),u}e.root.traverse(l=>{if(!l.isMesh)return;let u=l.geometry;if(!i.has(u)){let p=u.getAttribute("position"),d=u.getAttribute("normal"),m=u.index?Uint32Array.from(u.index.array):Uint32Array.from({length:p.count},(_,w)=>w);u.computeBoundingBox();let g={p:c(p.array),n:c(d.array),i:c(m),vertices:p.count,count:m.length,lines:!!u.userData.lines,min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()};i.set(u,a.length),a.push(g)}let f=l;for(;f&&!f.userData.part;)f=f.parent;n.push({obj:l,id:n.length,geo:i.get(u),part:f?.userData.part||"torso",side:f?.userData.side||"B"})});let h=a.map(({p:l,n:u,i:f,vertices:p,count:d,lines:m})=>({p:l,n:u,i:f,vertices:p,count:d,lines:m}));return Mr[r]={model:e,items:n,blocks:s,desc:a,shapes:h,byte:o}}function No(r){let e=br(r),t=new Uint8Array(e.byte),n=0;for(let i of e.blocks)t.set(i,n),n+=i.length;return t}var Fo=r=>r.map(e=>Math.round(e*1e6)/1e6);function Sr(r,e,t,n,i,s=!1){let{model:a,items:o,shapes:c}=br(r);a.pose(e,t,n,i,s);let h=[],l=new $e,u=new $e;for(let p of o){let{obj:d,id:m,geo:g,part:_,side:w}=p,A=d;for(;A&&A.visible;)A=A.parent;if(A)continue;let v=d.material;h.push({id:m,geo:g,part:_,side:w,color:v.color.getHex(),lit:v.name==="Signal",m:Fo(d.matrixWorld.elements)}),!p.obj.parent.name.includes(" signal")&&!p.obj.parent.name.startsWith("Column ")&&(u.copy(d.geometry.boundingBox).applyMatrix4(d.matrixWorld),l.union(u))}let f=l.getSize(new M);return{pieces:h,desc:c,spread:s,center:Fo(l.getCenter(new M).toArray()),width:Math.max(f.x,f.z,.2),height:Math.max(f.y,.2)}}function Oo(r,e,t){let{byte:n,desc:i,model:s,items:a}=br(r),o={asset:{version:"2.0",generator:"Infinity 10"},scene:0,scenes:[{nodes:[0]}],nodes:[{name:"Forma_"+r,scale:[.224,.224,.224],children:[],extras:{forma:t}}],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[{byteLength:n}]},c=new Map,h=new Map,l=new Map;function u(d,m,g=!1,_){if(l.has(d))return l.get(d);let w=o.bufferViews.push({buffer:0,byteOffset:d,byteLength:m*(g?4:12),target:g?34963:34962})-1,A=o.accessors.push({bufferView:w,componentType:g?5125:5126,count:m,type:g?"SCALAR":"VEC3",..._})-1;return l.set(d,A),A}let f=new Map([[s.root,0]]);function p(d){if(f.has(d))return f.get(d);let m=p(d.parent),g=o.nodes.length,_={name:d.name||"Forma "+g,translation:d.position.toArray(),rotation:d.quaternion.toArray(),scale:d.scale.toArray()};return o.nodes.push(_),f.set(d,g),o.nodes[m].children||(o.nodes[m].children=[]),o.nodes[m].children.push(g),g}for(let d of e.pieces){let m=i[d.geo],g=d.color,_=d.geo+"-"+g;if(!c.has(g)){let A=[g>>16,g>>8&255,g&255].map(v=>(v/255)**2.2);c.set(g,o.materials.push({pbrMetallicRoughness:{baseColorFactor:[...A,1],metallicFactor:.22,roughnessFactor:.39},doubleSided:!0,...d.lit?{emissiveFactor:A}:{}})-1)}if(!h.has(_)){let A={POSITION:u(m.p,m.vertices,!1,{min:m.min,max:m.max}),NORMAL:u(m.n,m.vertices)};h.set(_,o.meshes.push({primitives:[{mode:m.lines?1:4,attributes:A,indices:u(m.i,m.count,!0),material:c.get(g)}]})-1)}let w=p(a[d.id].obj);Object.assign(o.nodes[w],{mesh:h.get(_),extras:{part:d.part,side:d.side}})}return o}var _e=Uint8Array,ze=Uint16Array,Dr=Int32Array,as=new _e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),cs=new _e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Er=new _e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Wo=function(r,e){for(var t=new ze(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new Dr(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},Xo=Wo(as,2),qo=Xo.b,Cr=Xo.r;qo[28]=258,Cr[258]=28;var Yo=Wo(cs,0),ru=Yo.b,Bo=Yo.r,Rr=new ze(32768);for(re=0;re<32768;++re)bt=(re&43690)>>1|(re&21845)<<1,bt=(bt&52428)>>2|(bt&13107)<<2,bt=(bt&61680)>>4|(bt&3855)<<4,Rr[re]=((bt&65280)>>8|(bt&255)<<8)>>1;var bt,re,ot=(function(r,e,t){for(var n=r.length,i=0,s=new ze(e);i<n;++i)r[i]&&++s[r[i]-1];var a=new ze(e);for(i=1;i<e;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(t){o=new ze(1<<e);var c=15-e;for(i=0;i<n;++i)if(r[i])for(var h=i<<4|r[i],l=e-r[i],u=a[r[i]-1]++<<l,f=u|(1<<l)-1;u<=f;++u)o[Rr[u]>>c]=h}else for(o=new ze(n),i=0;i<n;++i)r[i]&&(o[i]=Rr[a[r[i]-1]++]>>15-r[i]);return o}),kt=new _e(288);for(re=0;re<144;++re)kt[re]=8;var re;for(re=144;re<256;++re)kt[re]=9;var re;for(re=256;re<280;++re)kt[re]=7;var re;for(re=280;re<288;++re)kt[re]=8;var re,oi=new _e(32);for(re=0;re<32;++re)oi[re]=5;var re,ou=ot(kt,9,0),au=ot(kt,9,1),cu=ot(oi,5,0),lu=ot(oi,5,1),wr=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},nt=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},Ar=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},Ur=function(r){return(r+7)/8|0},ls=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new _e(r.subarray(e,t))};var hu=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Be=function(r,e,t){var n=new Error(e||hu[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Be),!t)throw n;return n},uu=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new _e(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new _e(i*3));var h=function(Y){var he=t.length;if(Y>he){var Q=new _e(Math.max(he*2,Y));Q.set(t),t=Q}},l=e.f||0,u=e.p||0,f=e.b||0,p=e.l,d=e.d,m=e.m,g=e.n,_=i*8;do{if(!p){l=nt(r,u,1);var w=nt(r,u+1,3);if(u+=3,w)if(w==1)p=au,d=lu,m=9,g=5;else if(w==2){var b=nt(r,u,31)+257,S=nt(r,u+10,15)+4,T=b+nt(r,u+5,31)+1;u+=14;for(var E=new _e(T),D=new _e(19),C=0;C<S;++C)D[Er[C]]=nt(r,u+C*3,7);u+=S*3;for(var R=wr(D),U=(1<<R)-1,z=ot(D,R,1),C=0;C<T;){var q=z[nt(r,u,U)];u+=q&15;var A=q>>4;if(A<16)E[C++]=A;else{var G=0,V=0;for(A==16?(V=3+nt(r,u,3),u+=2,G=E[C-1]):A==17?(V=3+nt(r,u,7),u+=3):A==18&&(V=11+nt(r,u,127),u+=7);V--;)E[C++]=G}}var $=E.subarray(0,b),H=E.subarray(b);m=wr($),g=wr(H),p=ot($,m,1),d=ot(H,g,1)}else Be(1);else{var A=Ur(u)+4,v=r[A-4]|r[A-3]<<8,y=A+v;if(y>i){c&&Be(0);break}o&&h(f+v),t.set(r.subarray(A,y),f),e.b=f+=v,e.p=u=y*8,e.f=l;continue}if(u>_){c&&Be(0);break}}o&&h(f+131072);for(var se=(1<<m)-1,ie=(1<<g)-1,P=u;;P=u){var G=p[Ar(r,u)&se],L=G>>4;if(u+=G&15,u>_){c&&Be(0);break}if(G||Be(2),L<256)t[f++]=L;else if(L==256){P=u,p=null;break}else{var F=L-254;if(L>264){var C=L-257,O=as[C];F=nt(r,u,(1<<O)-1)+qo[C],u+=O}var W=d[Ar(r,u)&ie],I=W>>4;W||Be(3),u+=W&15;var H=ru[I];if(I>3){var O=cs[I];H+=Ar(r,u)&(1<<O)-1,u+=O}if(u>_){c&&Be(0);break}o&&h(f+131072);var k=f+F;if(f<H){var K=s-H,J=Math.min(H,k);for(K+f<0&&Be(3);f<J;++f)t[f]=n[K+f]}for(;f<k;++f)t[f]=t[f-H]}}e.l=p,e.p=P,e.b=f,e.f=l,p&&(l=1,e.m=m,e.d=d,e.n=g)}while(!l);return f!=t.length&&a?ls(t,0,f):t.subarray(0,f)},St=function(r,e,t){t<<=e&7;var n=e/8|0;r[n]|=t,r[n+1]|=t>>8},si=function(r,e,t){t<<=e&7;var n=e/8|0;r[n]|=t,r[n+1]|=t>>8,r[n+2]|=t>>16},Tr=function(r,e){for(var t=[],n=0;n<r.length;++n)r[n]&&t.push({s:n,f:r[n]});var i=t.length,s=t.slice();if(!i)return{t:Jo,l:0};if(i==1){var a=new _e(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(y,b){return y.f-b.f}),t.push({s:-1,f:25001});var o=t[0],c=t[1],h=0,l=1,u=2;for(t[0]={s:-1,f:o.f+c.f,l:o,r:c};l!=i-1;)o=t[t[h].f<t[u].f?h++:u++],c=t[h!=l&&t[h].f<t[u].f?h++:u++],t[l++]={s:-1,f:o.f+c.f,l:o,r:c};for(var f=s[0].s,n=1;n<i;++n)s[n].s>f&&(f=s[n].s);var p=new ze(f+1),d=Pr(t[l-1],p,0);if(d>e){var n=0,m=0,g=d-e,_=1<<g;for(s.sort(function(b,S){return p[S.s]-p[b.s]||b.f-S.f});n<i;++n){var w=s[n].s;if(p[w]>e)m+=_-(1<<d-p[w]),p[w]=e;else break}for(m>>=g;m>0;){var A=s[n].s;p[A]<e?m-=1<<e-p[A]++-1:++n}for(;n>=0&&m;--n){var v=s[n].s;p[v]==e&&(--p[v],++m)}d=e}return{t:new _e(p),l:d}},Pr=function(r,e,t){return r.s==-1?Math.max(Pr(r.l,e,t+1),Pr(r.r,e,t+1)):e[r.s]=t},zo=function(r){for(var e=r.length;e&&!r[--e];);for(var t=new ze(++e),n=0,i=r[0],s=1,a=function(c){t[n++]=c},o=1;o<=e;++o)if(r[o]==i&&o!=e)++s;else{if(!i&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(i),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(i);s=1,i=r[o]}return{c:t.subarray(0,n),n:e}},ri=function(r,e){for(var t=0,n=0;n<e.length;++n)t+=r[n]*e[n];return t},Zo=function(r,e,t){var n=t.length,i=Ur(e+2);r[i]=n&255,r[i+1]=n>>8,r[i+2]=r[i]^255,r[i+3]=r[i+1]^255;for(var s=0;s<n;++s)r[i+s+4]=t[s];return(i+4+n)*8},ko=function(r,e,t,n,i,s,a,o,c,h,l){St(e,l++,t),++i[256];for(var u=Tr(i,15),f=u.t,p=u.l,d=Tr(s,15),m=d.t,g=d.l,_=zo(f),w=_.c,A=_.n,v=zo(m),y=v.c,b=v.n,S=new ze(19),T=0;T<w.length;++T)++S[w[T]&31];for(var T=0;T<y.length;++T)++S[y[T]&31];for(var E=Tr(S,7),D=E.t,C=E.l,R=19;R>4&&!D[Er[R-1]];--R);var U=h+5<<3,z=ri(i,kt)+ri(s,oi)+a,q=ri(i,f)+ri(s,m)+a+14+3*R+ri(S,D)+2*S[16]+3*S[17]+7*S[18];if(c>=0&&U<=z&&U<=q)return Zo(e,l,r.subarray(c,c+h));var G,V,$,H;if(St(e,l,1+(q<z)),l+=2,q<z){G=ot(f,p,0),V=f,$=ot(m,g,0),H=m;var se=ot(D,C,0);St(e,l,A-257),St(e,l+5,b-1),St(e,l+10,R-4),l+=14;for(var T=0;T<R;++T)St(e,l+3*T,D[Er[T]]);l+=3*R;for(var ie=[w,y],P=0;P<2;++P)for(var L=ie[P],T=0;T<L.length;++T){var F=L[T]&31;St(e,l,se[F]),l+=D[F],F>15&&(St(e,l,L[T]>>5&127),l+=L[T]>>12)}}else G=ou,V=kt,$=cu,H=oi;for(var T=0;T<o;++T){var O=n[T];if(O>255){var F=O>>18&31;si(e,l,G[F+257]),l+=V[F+257],F>7&&(St(e,l,O>>23&31),l+=as[F]);var W=O&31;si(e,l,$[W]),l+=H[W],W>3&&(si(e,l,O>>5&8191),l+=cs[W])}else si(e,l,G[O]),l+=V[O]}return si(e,l,G[256]),l+V[256]},fu=new Dr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Jo=new _e(0),du=function(r,e,t,n,i,s){var a=s.z||r.length,o=new _e(n+a+5*(1+Math.ceil(a/7e3))+i),c=o.subarray(n,o.length-i),h=s.l,l=(s.r||0)&7;if(e){l&&(c[0]=s.r>>3);for(var u=fu[e-1],f=u>>13,p=u&8191,d=(1<<t)-1,m=s.p||new ze(32768),g=s.h||new ze(d+1),_=Math.ceil(t/3),w=2*_,A=function(pe){return(r[pe]^r[pe+1]<<_^r[pe+2]<<w)&d},v=new Dr(25e3),y=new ze(288),b=new ze(32),S=0,T=0,E=s.i||0,D=0,C=s.w||0,R=0;E+2<a;++E){var U=A(E),z=E&32767,q=g[U];if(m[z]=q,g[U]=z,C<=E){var G=a-E;if((S>7e3||D>24576)&&(G>423||!h)){l=ko(r,c,0,v,y,b,T,D,R,E-R,l),D=S=T=0,R=E;for(var V=0;V<286;++V)y[V]=0;for(var V=0;V<30;++V)b[V]=0}var $=2,H=0,se=p,ie=z-q&32767;if(G>2&&U==A(E-ie))for(var P=Math.min(f,G)-1,L=Math.min(32767,E),F=Math.min(258,G);ie<=L&&--se&&z!=q;){if(r[E+$]==r[E+$-ie]){for(var O=0;O<F&&r[E+O]==r[E+O-ie];++O);if(O>$){if($=O,H=ie,O>P)break;for(var W=Math.min(ie,O-2),I=0,V=0;V<W;++V){var k=E-ie+V&32767,K=m[k],J=k-K&32767;J>I&&(I=J,q=k)}}}z=q,q=m[z],ie+=z-q&32767}if(H){v[D++]=268435456|Cr[$]<<18|Bo[H];var Y=Cr[$]&31,he=Bo[H]&31;T+=as[Y]+cs[he],++y[257+Y],++b[he],C=E+$,++S}else v[D++]=r[E],++y[r[E]]}}for(E=Math.max(E,C);E<a;++E)v[D++]=r[E],++y[r[E]];l=ko(r,c,h,v,y,b,T,D,R,E-R,l),h||(s.r=l&7|c[l/8|0]<<3,l-=7,s.h=g,s.p=m,s.i=E,s.w=C)}else{for(var E=s.w||0;E<a+h;E+=65535){var Q=E+65535;Q>=a&&(c[l/8|0]=h,Q=a),l=Zo(c,l+1,r.subarray(E,Q))}s.i=a}return ls(o,0,n+Ur(l)+i)},pu=(function(){for(var r=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;r[e]=t}return r})(),mu=function(){var r=-1;return{p:function(e){for(var t=r,n=0;n<e.length;++n)t=pu[t&255^e[n]]^t>>>8;r=t},d:function(){return~r}}};var gu=function(r,e,t,n,i){if(!i&&(i={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),a=new _e(s.length+r.length);a.set(s),a.set(r,s.length),r=a,i.w=s.length}return du(r,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(r.length)))*1.5):20:12+e.mem,t,n,i)},Ko=function(r,e){var t={};for(var n in r)t[n]=r[n];for(var n in e)t[n]=e[n];return t};var Te=function(r,e,t){for(;t;++e)r[e]=t,t>>>=8};function vu(r,e){return gu(r,e||{},0,0)}function $o(r,e){return uu(r,{i:2},e&&e.out,e&&e.dictionary)}var jo=function(r,e,t,n){for(var i in r){var s=r[i],a=e+i,o=n;Array.isArray(s)&&(o=Ko(n,s[1]),s=s[0]),s instanceof _e?t[a]=[s,o]:(t[a+="/"]=[new _e(0),o],jo(s,a,t,n))}},Vo=typeof TextEncoder<"u"&&new TextEncoder,Ir=typeof TextDecoder<"u"&&new TextDecoder,_u=0;try{Ir.decode(Jo,{stream:!0}),_u=1}catch{}var xu=function(r){for(var e="",t=0;;){var n=r[t++],i=(n>127)+(n>223)+(n>239);if(t+i>r.length)return{s:e,r:ls(r,t-1)};i?i==3?(n=((n&15)<<18|(r[t++]&63)<<12|(r[t++]&63)<<6|r[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|r[t++]&63):e+=String.fromCharCode((n&15)<<12|(r[t++]&63)<<6|r[t++]&63):e+=String.fromCharCode(n)}};function Ho(r,e){if(e){for(var t=new _e(r.length),n=0;n<r.length;++n)t[n]=r.charCodeAt(n);return t}if(Vo)return Vo.encode(r);for(var i=r.length,s=new _e(r.length+(r.length>>1)),a=0,o=function(l){s[a++]=l},n=0;n<i;++n){if(a+5>s.length){var c=new _e(a+8+(i-n<<1));c.set(s),s=c}var h=r.charCodeAt(n);h<128||e?o(h):h<2048?(o(192|h>>6),o(128|h&63)):h>55295&&h<57344?(h=65536+(h&1047552)|r.charCodeAt(++n)&1023,o(240|h>>18),o(128|h>>12&63),o(128|h>>6&63),o(128|h&63)):(o(224|h>>12),o(128|h>>6&63),o(128|h&63))}return ls(s,0,a)}function Qo(r,e){if(e){for(var t="",n=0;n<r.length;n+=16384)t+=String.fromCharCode.apply(null,r.subarray(n,n+16384));return t}else{if(Ir)return Ir.decode(r);var i=xu(r),s=i.s,t=i.r;return t.length&&Be(8),s}}var Lr=function(r){var e=0;if(r)for(var t in r){var n=r[t].length;n>65535&&Be(9),e+=n+4}return e},Go=function(r,e,t,n,i,s,a,o){var c=n.length,h=t.extra,l=o&&o.length,u=Lr(h);Te(r,e,a!=null?33639248:67324752),e+=4,a!=null&&(r[e++]=20,r[e++]=t.os),r[e]=20,e+=2,r[e++]=t.flag<<1|(s<0&&8),r[e++]=i&&8,r[e++]=t.compression&255,r[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&Be(10),Te(r,e,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,s!=-1&&(Te(r,e,t.crc),Te(r,e+4,s<0?-s-2:s),Te(r,e+8,t.size)),Te(r,e+12,c),Te(r,e+14,u),e+=16,a!=null&&(Te(r,e,l),Te(r,e+6,t.attrs),Te(r,e+10,a),e+=14),r.set(n,e),e+=c,u)for(var d in h){var m=h[d],g=m.length;Te(r,e,+d),Te(r,e+2,g),r.set(m,e+4),e+=4+g}return l&&(r.set(o,e),e+=l),e},yu=function(r,e,t,n,i){Te(r,e,101010256),Te(r,e+8,t),Te(r,e+10,t),Te(r,e+12,n),Te(r,e+16,i)};function ea(r,e){e||(e={});var t={},n=[];jo(r,"",t,e);var i=0,s=0;for(var a in t){var o=t[a],c=o[0],h=o[1],l=h.level==0?0:8,u=Ho(a),f=u.length,p=h.comment,d=p&&Ho(p),m=d&&d.length,g=Lr(h.extra);f>65535&&Be(11);var _=l?vu(c,h):c,w=_.length,A=mu();A.p(c),n.push(Ko(h,{size:c.length,crc:A.d(),c:_,f:u,m:d,u:f!=a.length||d&&p.length!=m,o:i,compression:l})),i+=30+f+g+w,s+=76+2*(f+g)+(m||0)+w}for(var v=new _e(s+22),y=i,b=s-i,S=0;S<n.length;++S){var u=n[S];Go(v,u.o,u,u.f,u.u,u.c.length);var T=30+u.f.length+Lr(u.extra);v.set(u.c,u.o+T),Go(v,i,u,u.f,u.u,u.c.length,u.o,u.m),i+=16+T+(u.m?u.m.length:0)}return yu(v,i,n.length,b,y),v}var ta=12*1024*1024,Fr=16*1024*1024,Ee=(r,e="ZIP kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c kh\xF4ng \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.")=>{if(!r)throw Error(e)};function na(r,e){let t=r.replace(/\/$/,"").split("/");Ee(t.length<=32&&r.length<=1024&&!/[\x00-\x1f\\:]/.test(r)&&t.every(i=>i&&i!=="."&&i!==".."&&i!=="__proto__"&&i!=="constructor"&&i!=="prototype"),"T\xEAn ho\u1EB7c \u0111\u01B0\u1EDDng d\u1EABn kh\xF4ng h\u1EE3p l\u1EC7 trong ZIP.");let n=t.join("/").normalize("NFC").toLowerCase();Ee(!e.has(n),"ZIP c\xF3 t\xEAn tr\xF9ng nhau."),e.add(n)}var Mu=Array.from({length:256},(r,e)=>{for(let t=0;t<8;t++)e=e>>>1^(e&1?3988292384:0);return e>>>0});function bu(r){let e=-1;for(let t of r)e=Mu[(e^t)&255]^e>>>8;return~e>>>0}function Su(r){let e=new Uint8Array(r),t=new DataView(r),n=p=>t.getUint32(p,!0),i=p=>t.getUint16(p,!0);Ee(e.length<=Fr&&e.length>=22);let s=e.length-22;for(;s>=Math.max(0,e.length-65557)&&(n(s)!==101010256||i(s+20)+s+22!==e.length);)s--;Ee(s>=Math.max(0,e.length-65557)&&!n(s+4));let a=i(s+10),o=n(s+16);Ee(a&&a<=512&&i(s+8)===a&&o+n(s+12)===s);let c=o,h=0,l=0,u=[],f=new Set;for(let p=0;p<a;p++){Ee(c+46<=s&&n(c)===33639248);let d=i(c+10),m=i(c+8),g=n(c+20),_=n(c+24),w=i(c+28),A=n(c+42),v=n(c+38)>>>28;Ee((v===0||v===8||v===4)&&!(m&-2063)&&[0,8].includes(d)&&!i(c+34)),h+=_,l+=g,Ee(h<=ta&&l<=Fr,"ZIP v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n 12 MiB sau gi\u1EA3i n\xE9n."),Ee(A+30<=o&&n(A)===67324752&&i(A+6)===m&&i(A+8)===d&&i(A+26)===w);let y=A+30+w+i(A+28);Ee(y+g<=o&&w>0&&w<=4096&&c+46+w<=s);let b=e.subarray(c+46,c+46+w);Ee(b.every((D,C)=>D===e[A+30+C]));let S=Qo(b);na(S,f),Ee(!S.endsWith("/")||_===0);let T=e.subarray(y,y+g),E=d===0?T:$o(T,{out:new Uint8Array(_+1)});Ee(E.length===_&&bu(E)===n(c+16),"D\u1EEF li\u1EC7u gi\u1EA3i n\xE9n kh\xF4ng kh\u1EDBp CRC-32."),u.push({path:S,content:Bt(E)}),c+=46+w+i(c+30)+i(c+32)}return Ee(c===s),{entries:u}}function wu(r){let e=Object.create(null),t=new Set,n=0;Ee(r.length>0&&r.length<=512);for(let s of r){na(s.path,t);let a=new Uint8Array(tt(s.content));n+=a.length,Ee(n<=ta),e[s.path]=a}let i=ea(e,{level:5});return Ee(i.length<=Fr),{archive:Bt(i)}}function ia(r){try{let e=JSON.parse(r);return JSON.stringify(e.entries?wu(e.entries):Su(tt(e.archive)))}catch(e){return JSON.stringify({failure:e.message||"Kh\xF4ng x\u1EED l\xFD \u0111\u01B0\u1EE3c t\u1EC7p ZIP."})}}var xe=["M","F"],Vt=["L","R"],Au=["arm","shoulder","leg"],Tu=["head","shoulder","arm","torso","leg","gun","float","aim"],sa=["X","Y","Z"],us=["drop","front","shift"],aa=["horizontal","vertical","distance"],Eu=r=>r==="M"?"F":"M",ca=()=>({g:"M",tab:"head",side:"B",linked:!0,mesh:{M:!1,F:!1},edits:{},saved:{},shown:{M:[],F:[]},both:!1,extra:!1}),le=null,x=ca(),ae=Ki(),be=null,fs="",Le=[],at=[],ai="";var la=r=>JSON.parse(JSON.stringify(r)),X=r=>x.edits[r]??ae[r]?.base??1,nn=r=>!!ae[r],qe=()=>xe,Ht=r=>Object.keys(Ji).filter(e=>nn(r+e+"gunX")),ds=r=>Vt.filter(e=>nn(r+e+Qt[0])),ps=()=>Au.includes(x.tab),Cn=()=>ps()?x.side==="B"?Vt:[x.side]:x.tab==="gun"||x.tab==="aim"?[x.side]:[""],Rn=r=>et(r,e=>X(r+e)),wt=r=>ae[r+"headMode"]?.profile,Nr=(r,e)=>Number.isFinite(r)&&(ue.includes(e.replace(/^aux_/,""))||Qe.includes(e)||Qt.includes(e)?Math.abs(r)<100:Math.abs(r)<=1e5);function gs(r,e=ae){let t=e[r];return t?.targets?.length>1&&t.key!==Ot[t.tab]&&t.targets.some(n=>Math.abs(n.orig-t.targets[0].orig)>1e-5)}function oe(r,e){let t=ae[r];if(!t)return;let n=Math.fround(e);if(!Nr(n,t.key))throw Error("Gi\xE1 tr\u1ECB v\u01B0\u1EE3t ph\u1EA1m vi h\u1ED7 tr\u1EE3.");n===Math.fround(t.base)&&!gs(r)||t.key==="pitch"&&Math.abs(n-t.base)<2e-5?delete x.edits[r]:x.edits[r]=n}function Pn(r,e,t){let n=new Set(x.shown[r]);t?n.add(e):n.delete(e),x.shown[r]=[...n]}function ha(){let{g:r,tab:e}=x;if(wt(r)?.aux||(x.extra=x.both=!1),e==="aim"||e==="gun"){let t=e==="aim"?ds(r):Ht(r);t.includes(x.side)||(x.side=t[0]||"")}else(!ps()||!["B","R","L"].includes(x.side))&&(x.side="B")}function li(r,e,t=!1,n=.5,i=!1){let s=wt(r);if(t){if(ct(r,1),yt("head",a=>X(r+a)))for(let a of Jn.head)oe(r+a,1);x.mesh[r]=!1}if(i)ct(r,3),Sn(r,e,s,n).neck.forEach((o,c)=>oe(r+Qe[c],o)),Zn(r,e).forEach((o,c)=>oe(r+ue[c],o));else if(X(r+"headMode")===1&&!x.mesh[r]){let a=Sn(r,e,s,n,[X(r+"neck"),X(r+"neckW"),X(r+"neckW")]);a.neck.forEach((o,c)=>oe(r+Qe[c],o)),a.pivot.forEach((o,c)=>oe(r+ue[c],o))}else Sn(r,{drop:0,front:0,shift:0}).neck.forEach((o,c)=>oe(r+Qe[c],o)),Zn(r,e).forEach((o,c)=>oe(r+ue[c],o))}function ua(r,e,t){let n=X(r+e);oe(r+e,t);let i=X(r+e);if(n===i||lt(r)!==1||x.mesh[r])return;let s=Zn(r,{drop:0,front:0,shift:0});for(let a of e==="neck"?[0]:[1,2]){let o=r+ue[a],c=X(o)-s[a];c!==0&&oe(o,s[a]+c*n/i)}}function ct(r,e){let t=wt(r);if(t&&!t.canCut&&e===2!=(t.mode===2))throw Error("C\u1ED5 \u0111\xE3 \u0111\u1ED5i t\xEAn. H\xE3y gi\u1EEF nguy\xEAn li\xEAn k\u1EBFt.");if(t&&!t.canAttach&&e===3!=(t.mode===3))throw Error("G\xF3c \u0111\u1EA7u \u0111\xE3 s\u1EEDa. Kh\xF4ng th\u1EC3 \u0111\u1ED5i v\u1ECB tr\xED g\u1EAFn.");e===2&&X(r+"headMode")!==2&&(x.saved[r+"headMode"]=X(r+"headMode"),x.saved[r+"headPole"]=X(r+"headPole"),oe(r+"headPole",1)),e!==2&&X(r+"headMode")===2&&oe(r+"headPole",x.saved[r+"headPole"]??1),e!==1&&(x.mesh[r]=!1),oe(r+"headMode",e)}function hs(r,e,t){for(let n of[...Jn[x.tab],Ot[x.tab]]){let i=r+e+n;t?(x.saved[i]=X(i),oe(i,n===Ot[x.tab]?1:.001)):(oe(i,x.saved[i]??1),delete x.saved[i])}}function zr(){return be&&Object.keys(x.edits).length?Ie(ji(be,ae,x.edits)):ae}function hi(r,e=x.side,t=zr()){let n=t[r+"headMode"]?.profile?.hands?.[e];if(!n)return null;let i=Qt.map(o=>r+e+o),s=i.map(o=>ae[o].base),a=i.map(X);return{ids:i,base:s,pos:a,spec:n,delta:$i(n,a,s)}}function fa(r,e){let t=zr(),n=hi(x.g,x.side,t);if(!n)throw Error("Kh\xF4ng c\xF3 \u0111i\u1EC3m g\u1EAFn h\u1EE3p l\u1EC7.");let i=Qt.indexOf(r),s=aa.indexOf(r),a=n.delta.slice(),o=n.pos.slice();i>=0?(o[i]=e,a.splice(0,3,...$i(n.spec,o,n.base))):s>=0&&!n.spec.rawOnly&&(a[s]=e);for(let c of qe()){let h=hi(c,x.side,t);if(!h||c!==x.g&&(n.spec.rawOnly||h.spec.rawOnly))continue;let l=r==="ref"?h.spec.ref:r==="origin"?h.base:c===x.g&&i>=0?o:mr(h.spec,a,h.base);h.ids.forEach((u,f)=>oe(u,l[f]))}}function Cu(r,e){if(x.tab==="aim")return fa(r,e);for(let t of qe())if(x.tab==="float")for(let n of x.both?["","aux_"]:[x.extra?"aux_":""]){if(!nn(t+n+r))throw Error("M\u1EABu c\xF2n l\u1EA1i kh\xF4ng c\xF3 m\u1EE5c ph\u1EE5.");if(!n&&ue.includes(r)&&X(t+"headMode")===3)throw Error("D\xF9ng m\u1EE5c \u0110\u1EA7u \u0111\u1EC3 ch\u1EC9nh v\u1ECB tr\xED \u0111ang g\u1EAFn v\xE0o th\xE2n.");oe(t+n+r,e)}else if(r==="pitch")x.mesh[t]=!1,oe(t+"pitch",e);else if(us.includes(r))li(t,{...Rn(t),[r]:e});else if(r==="neck"||r==="neckW")ua(t,r,e);else for(let n of Cn())if(x.tab==="gun"&&Ht(t).includes(n)&&Pn(t,n,!0),r==="gunAll")for(let[i]of Nt.gun)oe(t+n+i,e);else oe(t+n+r,e)}function Ru(r){if(r){x.mesh={...le?.mesh},x.edits={},x.saved={},x.shown=Or();return}for(let e of qe())for(let t of Object.values(ae)){if(t.sex!==e)continue;(x.tab==="aim"?t.handPos&&t.side===x.side||["pole","shoulderPole"].includes(t.key):x.tab==="float"?t.aux||Mt.includes(t.key):t.tab===x.tab&&(!t.side||Cn().includes(t.side)))&&(delete x.edits[t.id],delete x.saved[t.id])}if(x.tab==="head")for(let e of qe())x.mesh[e]=!!le?.mesh[e];if(x.tab==="gun")for(let e of qe())Pn(e,x.side,Or()[e].includes(x.side))}function Or(){let r={M:[],F:[]};for(let e of xe)r[e]=Ht(e).filter(t=>Nt.gun.some(([n])=>Math.abs(ae[e+t+n].base-1)>1e-5));return r}function da(r,e){if(r==="off"){x.linked=!0;return}if(xe.includes(r)){let t=Eu(r);for(let i of Object.values(ae)){if(i.sex!==r||i.handPos||Qe.includes(i.key)||ue.includes(i.key)||!nn(t+i.id.slice(1)))continue;let s=t+i.id.slice(1);i.key==="headMode"?ct(t,X(i.id)):oe(s,X(i.id)),x.saved[i.id]!=null?x.saved[s]=x.saved[i.id]:delete x.saved[s]}x.mesh[t]=!!x.mesh[r]&&rs(be,ae,t),li(t,Rn(r));let n=zr();for(let i of Vt){let s=hi(r,i,n),a=hi(t,i,n);if(!s||!a||s.spec.rawOnly||a.spec.rawOnly)continue;let o=mr(a.spec,$i(s.spec,s.pos,s.spec.ref),a.spec.ref);a.ids.forEach((c,h)=>oe(c,o[h]))}x.shown[t]=x.shown[r].filter(i=>Ht(t).includes(i))}if(e>0)for(let t of Object.values(ae))t.tab==="gun"&&!t.handPos&&(oe(t.id,e),Pn(t.sex,t.side,!0));x.linked=!0}function Pu(r){let e=ni(tt(r.data)),t=e.buffer,n=e.fields,i=x,s=ca();if(s.g=i.g,s.mesh={...e.mesh},r.keep){for(let[a,o]of Object.entries(i.edits))n[a]&&(Math.fround(o)!==Math.fround(n[a].base)||gs(a,n))&&(s.edits[a]=o);for(let[a,o]of Object.entries(i.saved))n[a]&&(s.saved[a]=o)}vr(ji(t,n,s.edits),n,s.edits);for(let a of xe)((s.edits[a+"headMode"]??n[a+"headMode"].base)!==1||(s.edits[a+"headPole"]??n[a+"headPole"].base)!==1)&&(s.mesh[a]=!1);le=e,be=t,ae=n,x=s,fs=r.name,Le=[],at=[],x.shown=Or();for(let a of xe)for(let o of Ht(a))Nt.gun.some(([c])=>x.edits[a+o+c]!=null)&&Pn(a,o,!0)}function Iu(r){if(!r||![1,2,3].includes(r.version)||!xe.includes(r.sex)||!r.values)throw Error("C\u1EA7n GLB xu\u1EA5t t\u1EEB Forma.");let e=r.sex;typeof r.spread=="boolean"&&(x.spread={M:r.spread,F:r.spread});let t=0;for(let[n,i]of Object.entries(r.values)){let s=ae[n];if(!(!s||s.sex!==e||s.aux||s.handPos)){if(!Nr(i,s.key)||s.key==="headMode"&&![1,2,3].includes(i))throw Error("GLB c\xF3 th\xF4ng s\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7.");s.key==="headMode"?ct(e,i):oe(n,i),t++}}if(!t)throw Error("GLB thi\u1EBFu th\xF4ng s\u1ED1 Forma.");x.g=e,x.linked=!0,x.shown[e]=(Array.isArray(r.shown)?r.shown:[]).filter(n=>Ht(e).includes(n));for(let[n,i]of Object.entries(r.saved||{}))ae[n]?.sex===e&&Nr(i,ae[n].key)&&(x.saved[n]=i);da(e,0)}var Lu=(r,e,t)=>r+(e?"aux_":"")+t,lt=r=>X(r+"headMode"),An=r=>Object.is(r,-0)?"-0":r.toPrecision(9);function Du(r,e,t,n){let i=new DataView(r),s=new DataView(e);if(i.byteLength!==s.byteLength)throw Error("K\xEDch th\u01B0\u1EDBc t\u1EC7p kh\xF4ng kh\u1EDBp.");for(let a of["M","F"]){let o=t[a+"headMode"].base,c=n[a+"headMode"]??o;for(let h of[!1,!0])for(let l of Mt){let u=Lu(a,h,l),f=t[u];if(!f||!h&&ue.includes(l)&&(c===3||o===3))continue;let p=f.targets[0].at;if(u in n?s.getFloat32(p,!0)!==Math.fround(n[u]):i.getUint32(p,!0)!==s.getUint32(p,!0))throw Error("\u0110\u1ED1i chi\u1EBFu Float32 th\u1EA5t b\u1EA1i \u1EDF "+u+".")}}}function En(r=!0){let e=ji(be,ae,x.edits);vr(e,ae,x.edits),Du(be,e,ae,x.edits);let t=new Set,n=(a,o=4)=>{for(let c=0;c<o;c++)t.add(a+c)};for(let[a]of Object.entries(x.edits)){let o=ae[a],c=ae[o.sex+"headMode"].profile,{head:h,neck:l,chest:u,mode:f}=c;if(o.key==="headMode")f===2!=(lt(o.sex)===2)&&(n(l.offset+24,16),n(l.offset+44,l.len),n(u.offset+44,u.len)),f===3!=(lt(o.sex)===3)&&(n(h.end+4),n(h.offset,28));else if(o.key==="pitch")n(h.offset+12,16);else if(ue.includes(o.key)&&lt(o.sex)===3)n(h.offset,12);else for(let p of o.targets)n(p.at)}let i=new Uint8Array(e),s=new Uint8Array(be);for(let a=0;a<i.length;a++)if(i[a]!==s[a]&&!t.has(a))throw Error("C\xF3 d\u1EEF li\u1EC7u thay \u0111\u1ED5i ngo\xE0i ph\u1EA7n \u0111\xE3 ch\u1ECDn. Kh\xF4ng l\u01B0u t\u1EC7p.");return r?_r(be,e,0,x.edits):e}var Br=(r,e,t,n)=>{let i=r+e+t;!n&&X(i)>1&&(x.saved[i]=X(i)),oe(i,n?x.saved[i]>1?x.saved[i]:t==="pole"?r==="M"?500:256:32:1)},ms=()=>Sr(x.g,(r,e="")=>X(x.g+e+r),x.tab==="aim"?"gun":x.tab==="float"?"head":x.tab,x.side,x.shown[x.g],x.spread?.[x.g]??wt(x.g)?.swapped??!1),Tn=(r,e)=>Jn[x.tab]&&yt(x.tab,(t,n="")=>X(r+n+t),e);function ci(){let{g:r,tab:e,side:t,linked:n,extra:i,both:s}=x,a=[],o=r+(i?"aux_":""),c=(v,y,b,S=.1,T=10,E=.01,D="\xD7",C=!1,R=!1)=>{if(!Number.isFinite(b))throw Error("Kh\xF4ng th\u1EC3 hi\u1EC3n th\u1ECB gi\xE1 tr\u1ECB n\xE0y.");a.push({id:v,label:y,v:b,lo:S,hi:T,step:E,unit:D,mixed:C,locked:R})},h=!!wt(r)?.aux,l=!1;if(e==="aim"){let v=hi(r);v&&(l=v.spec.rawOnly===!0,l||aa.forEach((y,b)=>c(y,["Ngang \xB7 ph\u1EA3i +","\u0110\u1ED9 cao \xB7 l\xEAn +","Chi\u1EC1u s\xE2u \xB7 ra tr\u01B0\u1EDBc +"][b],v.delta[b],-.1,.1,1e-4,"")),Qt.forEach((y,b)=>c(y,"V\u1ECB tr\xED c\u1EE5c b\u1ED9 \xB7 "+sa[b],v.pos[b],-.25,.25,1e-4,"")))}else if(e==="float")Mt.forEach((v,y)=>c(v,(y<3?"V\u1ECB tr\xED":"T\u1EF7 l\u1EC7")+" \xB7 "+sa[y%3],X(o+v),y<3?-1:.001,y<3?1:4,y<3?1e-5:.01,"",!1,y<3&&(!i||s)&&lt(r)===3));else{if(e==="head"){let v=Rn(r);c("pitch","C\xFAi (+) / ng\u1EA3 \u0111\u1EA7u (\u2212)",X(r+"pitch"),-85,85,.5,"\xB0"),us.forEach((y,b)=>c(y,["H\u1EA1 \u0111\u1EA7u","\u0110\u01B0a ra tr\u01B0\u1EDBc","L\u1EC7ch tr\xE1i (+) / ph\u1EA3i (\u2212)"][b],v[y],[-80,-45,-55][b],[80,45,55][b],.1,"%"))}if(e==="gun"&&t){let v=Nt.gun.map(([y])=>X(r+t+y));c("gunAll","K\xEDch c\u1EE1 chung",v[0],.1,10,.01,"\xD7",new Set(v).size>1)}for(let[v,y]of Nt[e]){if(v==="headMode"||ue.includes(v))continue;let b=Cn().filter(T=>nn(r+T+v)).map(T=>X(r+T+v));if(!b.length)continue;let S=v===Ot[e];c(v,y,b[0],S?1:.1,S?5e3:10,S?1:.01,S?"":"\xD7",new Set(b).size>1||Cn().some(T=>!(r+T+v in x.edits)&&gs(r+T+v)))}}let u=[];if(Ot[e])for(let v of ps()?Vt:[""])u.push({id:v,on:X(r+v+Ot[e])>1});let f=e==="aim"?ds(r):e==="gun"?Ht(r):ps()?["B","L","R"]:[],p=["pole","shoulderPole"].map(v=>({id:v,left:X(r+"L"+v),right:X(r+"R"+v)})),d=xe.filter(v=>!!x.mesh[v]!=!!le?.mesh[v]),m=xe.some(v=>x.mesh[v]||Do(ae,x.edits,v)),g=xe.some(v=>x.mesh[v]||X(v+"headMode")!==1||yt("head",y=>X(v+y),"")),_=!!x.mesh[r],w=qe().every(v=>!["mixed","unknown"].includes(le?.skin.kind[v])&&rs(be,ae,v)&&x.edits[v+"pitch"]==null&&X(v+"headMode")===1&&X(v+"headPole")===1),A=Object.fromEntries(xe.map(v=>{let y=Rn(v);return[v,{group:[...us.map(b=>y[b]),X(v+"pitch")],position:ue.map(b=>X(v+b)),dimensions:Object.fromEntries(pa.map(b=>[b,X(v+b)]))}]}));return{g:r,tab:e,side:t,linked:n,filename:fs,pillars:p,avatarByRig:A,skin:le?.skin.kind,fileChecks:Nu(),avatarGroupPosition:A[r].group,avatarColumns:Fu(),avatarHeadPosition:A[r].position,avatarDimensions:A[r].dimensions,canMesh:w,meshEnabled:_,headConflict:m,headSpecial:g,dirty:Object.keys(x.edits).length+d.length,undo:Le.length>0,redo:at.length>0,extra:i,both:s,canAux:h,available:f,rows:a,toggles:u,headMode:lt(r),hidden:!!Cn().every(v=>Tn(r,v)),visible:x.shown[r].includes(t),rawOnly:l,hasHands:ds(r).length>0}}function Uu(r){if(!be)throw Error("N\u1EA1p assetindexer tr\u01B0\u1EDBc khi xem Float32.");let e=tn(En(),le,x.mesh),t=new DataView(le.source),n=new DataView(e),i=[];for(let s of xe){if(r!=="changed"&&s!==x.g||!x.mesh[s]&&!le.mesh[s])continue;let a=wt(s).head.bind-60;for(let o=0;o<12;o++){let c=a+o*4,h=t.getFloat32(c,!0),l=n.getFloat32(c,!0);h!==l&&i.push((s==="M"?"Nam":"N\u1EEF")+" \xB7 L\u01B0\u1EDBi \u0111\u1EA7u "+(o+1),An(h)+" \u2192 "+An(l))}}for(let s of Object.values(ae))if(!(r==="changed"?!(s.id in x.edits):s.sex!==x.g||!(x.tab==="float"?Mt.includes(s.key)||s.aux:x.tab==="aim"?s.handPos||["pole","shoulderPole"].includes(s.key):s.tab===x.tab)||s.side&&x.side!=="B"&&x.side!==s.side)){if(i.push([s.sex==="M"?"Nam":"N\u1EEF",s.label,Ji[s.side]||""].join("  ")),s.key==="pitch"){let a=wt(s.sex).head;for(let o=0;o<4;o++){let c=a.offset+12+o*4;i.push("bone_Head \xB7 Xoay "+"XYZW"[o]+"  "+An(t.getFloat32(c,!0))+" \u2192 "+An(n.getFloat32(c,!0)))}}s.key==="headMode"&&i.push("Li\xEAn k\u1EBFt "+s.base+" \u2192 "+X(s.id));for(let a of s.targets){let o=t.getFloat32(a.at,!0),c=n.getFloat32(a.at,!0);i.push(a.name+" \xB7 "+a.axis+"  "+An(o)),o!==c&&i.push("\u2192 "+An(c))}i.push("")}return i.join(`
`)||"Ch\u01B0a c\xF3 thay \u0111\u1ED5i."}var kr=["pole","legPole","shoulderPole"],pa=["head","wide","depth","size","stature","breadth","bodyDepth","height","chest","thick","neck","neckW"];function Fu(){let r={};for(let e of Vt)for(let t of kr){let n=xe.map(i=>X(i+e+t)>1);r[e+t]=n[0]===n[1]?Number(n[0]):-1}return r}function Nu(){if(!le)return[];let r=new DataView(le.source),e=[];for(let t of xe){let n=wt(t),i=n.bones,s=[],a=i.filter(l=>l.name==="bone_Head"&&l.hash!==n.head.hash);a.length&&s.push("Tr\xF9ng t\xEAn bone_Head \u1EDF "+a.map(l=>l.hash===3097930275?"\u0111i\u1EC3m g\u1EAFn v\u0169 kh\xED":l.hash===3941857333?"\u0111i\u1EC3m g\u1EAFn ba l\xF4":l.hash===n.neck.hash?"c\u1ED5":"\u0111i\u1EC3m g\u1EAFn kh\xE1c").join(", ")+"."),n.swapped&&s.push("T\xEAn c\u1ED5 v\xE0 h\xF4ng b\u1ECB \u0111\u1ED5i."),n.mode===2&&s.push("C\u1ED5 mang t\xEAn \u0111\u1EA7u, x\u01B0\u01A1ng ng\u1EF1c b\u1ECB \u0111\u1ED5i t\xEAn."),n.mode===3&&s.push("\u0110\u1EA7u g\u1EAFn tr\u1EF1c ti\u1EBFp v\xE0o th\xE2n."),le.skin.kind[t]==="pose"&&s.push("\u0110\xE3 \u0111\u1ED1i chi\u1EBFu v\xE0 \u0111\u1ECDc l\u1EA1i t\u01B0 th\u1EBF \u0111\u1EA7u, c\u1ED5 t\u1EEB b\u1EA3n L\u01B0\u1EDBi c\u0169."),le.skin.kind[t]==="uniform"&&s.push("T\u1EC9 l\u1EC7 to\xE0n th\xE2n \u0111\u01B0\u1EE3c \u0111\u1ECDc l\u1EA1i t\u1EEB l\u01B0\u1EDBi."),["mixed","unknown"].includes(le.skin.kind[t])&&s.push("L\u01B0\u1EDBi c\xF3 bi\u1EBFn \u0111\u1ED5i ri\xEAng. D\xF9ng b\u1EA3n X\u01B0\u01A1ng \u0111\u1EC3 gi\u1EEF ch\xEDnh x\xE1c t\u1EC9 l\u1EC7."),le.mesh[t]&&s.push("T\u1EC7p d\xF9ng ma tr\u1EADn l\u01B0\u1EDBi \u0111\u1EA7u.");let o=i.filter(l=>l.bind&&(!Number.isFinite(r.getFloat32(l.bind,!0))||Math.abs(r.getFloat32(l.bind,!0)-1)>.001));o.length&&s.push("Ma tr\u1EADn kh\xE1c chu\u1EA9n \xB7 "+o.map(l=>l.name+" = "+r.getFloat32(l.bind,!0).toPrecision(5)).join(", ")+".");let c=i.filter(l=>[28,32,36].every(u=>Math.abs(r.getFloat32(l.offset+u,!0))<=.002));c.length&&s.push("T\u1EC9 l\u1EC7 g\u1EA7n 0 \xB7 "+c.map(l=>l.name).join(", ")+".");let h=i.filter(l=>/eye|pupil|iris/i.test(l.name));s.push(h.length?"C\xF3 "+h.length+" m\u1EE5c li\xEAn quan \u0111\u1EBFn m\u1EAFt.":"Kh\xF4ng c\xF3 x\u01B0\u01A1ng m\u1EAFt ri\xEAng theo t\xEAn."),e.push((t==="M"?"Nam":"N\u1EEF")+" \xB7 "+i.length+` x\u01B0\u01A1ng
`+s.join(" "))}return e}function ra(r,e){let t=r.headScales?.[e];if(r.headScales&&(!t||Object.keys(t).length!==3||!["head","wide","depth"].every(n=>Number.isFinite(t[n])&&t[n]>=.1&&t[n]<=10)))throw Error("Thi\u1EBFu t\u1EC9 l\u1EC7 \u0111\u1EA7u c\u1EE7a Nam ho\u1EB7c N\u1EEF.");return{...t,...r.dimensions}}function oa(r){if(!be)throw Error("H\xE3y n\u1EA1p t\u1EC7p Avatar.");let e=x,t=r.op==="applyBodyDraft",n=!1;x=la(x);try{for(let o of xe){r.headScales&&(lt(o)===2&&ct(o,1),x.mesh[o]=!1,oe(o+"headPole",1));let c=Rn(o),h=(u,f)=>X(o+u)!==Math.fround(f)||!(o+u in x.edits)&&gs(o+u),l=["neck","neckW"].some(u=>r.dimensions?.[u]!=null&&h(u,r.dimensions[u]));for(let[u,f]of Object.entries(ra(r,o))){if(!pa.includes(u)||!Number.isFinite(f)||f<.1||f>10)throw Error("T\u1EC9 l\u1EC7 c\u01A1 th\u1EC3 ngo\xE0i gi\u1EDBi h\u1EA1n.");t&&!h(u,f)||(["head","wide","depth"].includes(u)&&(x.mesh[o]=!1),u==="neck"||u==="neckW"?ua(o,u,f):oe(o+u,f))}if(r.magic||Object.keys(r.groupMove||{}).length){let u=!1;for(let[f,p]of Object.entries(r.groupMove||{})){if(!us.includes(f)||!Number.isFinite(p)||Math.abs(p)>{drop:.801,front:.451,shift:.551}[f])throw Error("V\u1ECB tr\xED \u0111\u1EA7u v\xE0 c\u1ED5 v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n.");Math.abs(c[f]-p*100)>51e-5&&(u=!0),c[f]=p*100}(r.magic||u||l||r.neckShare===1||lt(o)!==1||x.mesh[o]||yt("head",f=>X(o+f)))&&li(o,c,!0,r.neckShare??.5,!!r.magic)}if(r.pitch!=null){if(!Number.isFinite(r.pitch)||Math.abs(r.pitch)>85)throw Error("G\xF3c c\xFAi ph\u1EA3i n\u1EB1m trong kho\u1EA3ng \u221285\xB0 \u0111\u1EBFn 85\xB0.");lt(o)===2&&ct(o,1),x.mesh[o]=!1,oe(o+"pitch",r.pitch)}if(!r.keep&&(ct(o,1),x.mesh[o]=!1,oe(o+"headPole",1),r.op==="previewAvatar"))for(let u of Mt){let f=r.head?.[u];if(!Number.isFinite(f)||!ue.includes(u)&&(f<=0||f>10))throw Error("Th\xF4ng s\u1ED1 \u0111\u1EA7u n\u1EB1m ngo\xE0i gi\u1EDBi h\u1EA1n.");oe(o+u,f)}for(let[u,f]of Object.entries(r.columns||{})){if(!Vt.includes(u[0])||!kr.includes(u.slice(1))||typeof f!="boolean"||!nn(o+u))throw Error("Kh\xF4ng nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\u1ED9t \u0111\xE3 ch\u1ECDn.");X(o+u)>1!==f&&Br(o,u[0],u.slice(1),f)}}let i=En(!r.headScales),s=tn(i,le,x.mesh),a=Ie(i);if(r.magic||Object.keys(r.groupMove||{}).length)for(let o of xe){let c=a[o+"headMode"].profile,h=et(o,l=>a[o+l].base);if(c.head.parent!==(r.magic?c.chest.hash:c.neck.hash)||c.neck.parent!==c.chest.hash||Object.entries(r.groupMove||{}).some(([l,u])=>!(Math.abs(h[l]-u*100)<.002)))throw Error("V\u1ECB tr\xED c\u1EE7a \u0111\u1EA7u v\xE0 c\u1ED5 sau khi ghi kh\xF4ng kh\u1EDBp. Ch\u01B0a xu\u1EA5t t\u1EC7p.")}for(let o of xe){for(let[c,h]of Object.entries(ra(r,o)))if(Math.abs(a[o+c].base-h)>11e-6)throw Error("Sai t\u1EC9 l\u1EC7 sau khi ghi "+o+" \xB7 "+c+".");if(r.pitch!=null&&Math.abs(a[o+"pitch"].base-r.pitch)>.001)throw Error("G\xF3c \u0111\u1EA7u sau khi ghi kh\xF4ng kh\u1EDBp.")}for(let[o,c]of Object.entries(r.columns||{}))for(let h of xe)if(a[h+o].base>1!==c)throw Error("Kh\xF4ng x\xE1c minh \u0111\u01B0\u1EE3c c\u1ED9t sau khi ghi.");if(t){let o={state:ci(),frame:ms()};return JSON.stringify(e)===JSON.stringify(x)||(Le.push(e),Le.length>80&&Le.shift(),at=[],ai="",o.state=ci(),n=!0),o}if(r.op==="previewAvatar"){x.tab=r.keep?"torso":"head",x.side="B",ha();let o={state:ci(),frame:ms()};return Le.push(e),Le.length>80&&Le.shift(),at=[],ai="",n=!0,o}return{data:Bt(s),text:ma(s)}}finally{n||(x=e)}}function ma(r){let e=Ie(r),t=[];for(let n of xe){let i=o=>e[n+o].base,s=o=>Number(i(o).toPrecision(5)),a=kr.map((o,c)=>["Tay","Ch\xE2n","Vai"][c]+" "+["T\u1EAFt","Tr\xE1i","Ph\u1EA3i","Hai b\xEAn"][+(i("L"+o)>1)+2*+(i("R"+o)>1)]);t.push((n==="M"?"Nam":"N\u1EEF")+" \xB7 C\u1ED5 "+s("neck")+" \xD7 "+s("neckW")+" \xB7 To\xE0n th\xE2n "+s("size")+"\xD7","Cao / r\u1ED9ng / s\xE2u   "+["stature","breadth","bodyDepth"].map(s).join(" \xB7 "),"Th\xE2n tr\xEAn   "+["height","chest","thick"].map(s).join(" \xB7 "),a.join("  /  "))}return t.join(`
`)}function Ou(r){let{op:e,k:t,n,side:i}=r;if(e==="prepareAvatar"||e==="previewAvatar")return oa(r);if(e==="applyBodyDraft"||e==="bodyDimensions"){if(e==="bodyDimensions"&&!Object.keys(r.dimensions||{}).length)throw Error("Ch\u01B0a c\xF3 t\u1EC9 l\u1EC7 c\u1EA7n \xE1p d\u1EE5ng.");return oa({op:"applyBodyDraft",keep:!0,dimensions:r.dimensions,groupMove:r.groupMove,pitch:r.pitch,neckShare:r.neckShare})}if(e==="alignExtra"){if(!be||![3097930275,3941857333].includes(r.hash))throw Error("Thi\u1EBFu \u0111i\u1EC3m g\u1EAFn \u0111\u1EA7u ph\u1EE5.");return{data:Bt(_r(be,tt(r.data),r.hash))}}if(e==="snapshot"){let f=ni(tt(r.data)),p=f.fields,d=r.sex==="F"?"F":"M",m=(_,w="")=>p[d+w+_]?.base??1,g=Object.keys(Ji).filter(_=>Nt.gun.some(([w])=>Math.abs(m(w,_)-1)>1e-5));return{frame:Sr(d,m,"","B",g,!!p[d+"headMode"].profile.swapped)}}if(e==="surface"){if(!le)throw Error("H\xE3y n\u1EA1p t\u1EC7p g\u1ED1c.");let f=tt(r.data);if(ts(f,le.source))return{data:r.data,text:"Kh\xF4ng c\xF3 thay \u0111\u1ED5i."};let p=$n(le.skin.reference,f);return{data:Bt(p.output),text:p.report}}if(e==="audit"){let f=tt(r.data);return{text:yr(f,r.keep?tn(En(),le,x.mesh):null)+`
`+ma(f)}}if(e==="export"){if(!be)throw Error("C\u1EA7n n\u1EA1p assetindexer.");let p=Object.keys(x.edits).length===0&&xe.every(d=>x.mesh[d]===le.mesh[d])&&!r.logical?le.source:tn(En(),le,x.mesh);return{data:Bt(p),text:yr(p)}}if(e==="floatReport")return{text:Uu(t)};if(e==="glb"){let{g:f}=x,p={};for(let m of Object.values(ae))m.sex===f&&!m.aux&&!m.handPos&&(p[m.id]=X(m.id));let d=Object.fromEntries(Object.entries(x.saved).filter(([m])=>m[0]===f));return{doc:JSON.stringify(Oo(f,ms(),{version:3,sex:f,values:p,spread:x.spread?.[f]??wt(f)?.swapped??!1,shown:x.shown[f],saved:d}))}}let s=le,a=la(x),o=Le.slice(),c=at.slice(),h=ae,l=be,u=fs;try{let f=!1,p="";if(e==="load")Pu(r);else if(e==="undo"&&Le.length)at.push(a),x=Le.pop();else if(e==="redo"&&at.length)Le.push(a),x=at.pop();else if(e==="sex"&&xe.includes(t))x.g=t;else if(e==="tab"&&t!=="aim"&&Tu.includes(t)){if(x.tab=t,x.side=i||"B",t==="aim"&&!ds(x.g).length)throw Error("Kh\xF4ng t\xECm th\u1EA5y \u0111i\u1EC3m g\u1EAFn tay. H\xE3y n\u1EA1p t\u1EC7p t\u01B0\u01A1ng th\xEDch.")}else if(e==="side")x.side=t;else if(e==="aux")x.extra=t==="extra",x.both=t==="both";else if(e==="visible")for(let d of qe())Ht(d).includes(x.side)&&Pn(d,x.side,n===1);else if(["edit","drag","reset","sync","mode","place","hide","pole","import","restore","aimPole","mesh"].includes(e)){if(f=!0,e==="edit"||e==="drag"){let d=ci().rows.find(m=>m.id===t);if(!d||d.locked||!Number.isFinite(n))throw Error("Kh\xF4ng th\u1EC3 ch\u1EC9nh th\xF4ng s\u1ED1 n\xE0y.");if(!["aim","float"].includes(x.tab)&&(n<d.lo||n>d.hi))throw Error("Kho\u1EA3ng nh\u1EADp t\u1EEB "+d.lo+" \u0111\u1EBFn "+d.hi+".");Cu(t,n),e==="drag"&&(p=t)}if(e==="mesh")for(let d of qe()){if(n&&(!rs(be,ae,d)||x.edits[d+"pitch"]!=null||X(d+"headMode")!==1||X(d+"headPole")!==1))throw Error("Ch\u1EBF \u0111\u1ED9 L\u01B0\u1EDBi c\u1EA7n \u0111\u1EA7u tr\xEAn c\u1ED5, g\xF3c chu\u1EA9n v\xE0 \u0110\u1EA7u c\u1ED9t \u0111ang t\u1EAFt.");if(x.mesh[d]!==!!n){let m=Rn(d);x.mesh[d]=!!n,li(d,m)}}if(e==="restore"&&fa(t,0),e==="reset"&&Ru(t==="all"),e==="sync"&&da(t,n),e==="import"&&Iu(r.config),e==="mode"||e==="place"){for(let d of qe())if(e==="place"&&Tn(d,"")&&(ct(d,1),Tn(d,"")&&hs(d,"",!1)),e==="mode"&&(ct(d,n),n!==2&&Tn(d,"")&&hs(d,"",!1)),es[t]){e==="place"&&lt(d)===1&&(x.mesh[d]=!1),e==="place"&&t==="base"&&oe(d+"pitch",0);let[m,g,_]=es[t];li(d,{drop:m,front:g,shift:_},e==="place")}}if(e==="aimPole"){if(!["pole","shoulderPole"].includes(t)||!Vt.includes(i)||![0,1].includes(n))throw Error("Ch\u1ECDn \u0111\xFAng b\xEAn tr\xE1i ho\u1EB7c ph\u1EA3i.");for(let d of qe()){if(!nn(d+i+t))throw Error("Thi\u1EBFu th\xF4ng s\u1ED1 c\u1ED9t trong t\u1EC7p.");Br(d,i,t,n===1)}}if(e==="pole")for(let d of qe())for(let m of i==="B"?Vt:[i||""])Br(d,m,Ot[x.tab],n===1);if(e==="hide")for(let d of qe())for(let m of Cn())!!Tn(d,m)!=(n===1)&&(x.tab==="head"?(ct(d,n===1?2:x.saved[d+"headMode"]===3?3:1),!n&&Tn(d,m)&&hs(d,m,!1)):hs(d,m,n===1));(!p||p!==ai)&&(Le.push(a),Le.length>80&&Le.shift()),at=[]}ai=p,ha(),x.tab==="gun"&&x.side&&["tab","side","sex"].includes(e)&&Pn(x.g,x.side,!0);for(let d of xe)x.mesh[d]&&(X(d+"headMode")!==1||X(d+"headPole")!==1)&&(x.mesh[d]=!1);return f&&be&&["import","sync","mode","hide","aimPole","mesh","place"].includes(e)&&tn(En(),le,x.mesh),f&&be&&!p&&x.mesh[x.g]&&tn(En(),le,x.mesh),{state:ci(),frame:ms()}}catch(f){throw le=s,x=a,Le=o,at=c,ae=h,be=l,fs=u,ai="",f}}function Bu(r){try{return JSON.stringify(Ou(JSON.parse(r)))}catch(e){return JSON.stringify({failure:String(e.message||e)})}}return Ma(zu);})();

/*
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

fflate 0.8.2 · https://github.com/101arrowz/fflate
MIT License

Copyright (c) 2020 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
of the Software, and to permit persons to whom the Software is furnished to do
so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
