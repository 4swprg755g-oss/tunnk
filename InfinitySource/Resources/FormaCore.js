var FormaNative=(()=>{var ps=Object.defineProperty;var la=Object.getOwnPropertyDescriptor;var ha=Object.getOwnPropertyNames;var ua=Object.prototype.hasOwnProperty;var fa=(r,e)=>{for(var t in e)ps(r,t,{get:e[t],enumerable:!0})},da=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of ha(e))!ua.call(r,i)&&i!==t&&ps(r,i,{get:()=>e[i],enumerable:!(n=la(e,i))||n.enumerable});return r};var pa=r=>da(ps({},"__esModule",{value:!0}),r);var Iu={};fa(Iu,{archive:()=>Qo,bake:()=>Po,run:()=>Ru});var wi=0,no=1;var Us=1;var Fs=100;var Ns=204,Os=205;var $s=0,Ks=1,Qs=2,On=3,js=4,er=5,tr=6,nr=7,io=0;var ir=300;var Bs=1e3,Un=1001,zs=1002;var so=1006;var ro=1008;var oo=1009;var ao=1015;var co=1023;var Bn=2300,Ei=2301,Si=2302,ks=2400,Vs=2401,Hs=2402;var lo=0;var sr="",Ge="srgb",Gs="srgb-linear",Ws="linear",bi="srgb";var $t=7680;var Xs=519;var qs=35044;var Fn=2e3,Ys=2001;var Kt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vr=1234567,ho=Math.PI/180,rr=180/Math.PI;function bn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[r&255]+Ae[r>>8&255]+Ae[r>>16&255]+Ae[r>>24&255]+"-"+Ae[e&255]+Ae[e>>8&255]+"-"+Ae[e>>16&15|64]+Ae[e>>24&255]+"-"+Ae[t&63|128]+Ae[t>>8&255]+"-"+Ae[t>>16&255]+Ae[t>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function ee(r,e,t){return Math.max(e,Math.min(t,r))}function or(r,e){return(r%e+e)%e}function ma(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function ga(r,e,t){return r!==e?(t-r)/(e-r):0}function Nn(r,e,t){return(1-t)*r+t*e}function _a(r,e,t,n){return Nn(r,e,1-Math.exp(-t*n))}function va(r,e=1){return e-Math.abs(or(r,e*2)-e)}function xa(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function ya(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Ma(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Sa(r,e){return r+Math.random()*(e-r)}function ba(r){return r*(.5-Math.random())}function wa(r){r!==void 0&&(Vr=r);let e=Vr+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ea(r){return r*ho}function Ta(r){return r*rr}function Aa(r){return(r&r-1)===0&&r!==0}function Ca(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ra(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ia(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),h=s((e+n)/2),l=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),p=s((n-e)/2),f=o((n-e)/2);switch(i){case"XYX":r.set(a*l,c*u,c*d,a*h);break;case"YZY":r.set(c*d,a*l,c*u,a*h);break;case"ZXZ":r.set(c*u,c*d,a*l,a*h);break;case"XZX":r.set(a*l,c*f,c*p,a*h);break;case"YXY":r.set(c*p,a*l,c*f,a*h);break;case"ZYZ":r.set(c*f,c*p,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Pe(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ar={DEG2RAD:ho,RAD2DEG:rr,generateUUID:bn,clamp:ee,euclideanModulo:or,mapLinear:ma,inverseLerp:ga,lerp:Nn,damp:_a,pingpong:va,smoothstep:xa,smootherstep:ya,randInt:Ma,randFloat:Sa,randFloatSpread:ba,seededRandom:wa,degToRad:Ea,radToDeg:Ta,isPowerOfTwo:Aa,ceilPowerOfTwo:Ca,floorPowerOfTwo:Ra,setQuaternionFromProperEuler:Ia,normalize:Pe,denormalize:vn},Se=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Y=class r{constructor(e,t,n,i,s,o,a,c,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,h)}set(e,t,n,i,s,o,a,c,h){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],u=n[7],d=n[2],p=n[5],f=n[8],m=i[0],g=i[3],_=i[6],b=i[1],T=i[4],v=i[7],S=i[2],y=i[5],x=i[8];return s[0]=o*m+a*b+c*S,s[3]=o*g+a*T+c*y,s[6]=o*_+a*v+c*x,s[1]=h*m+l*b+u*S,s[4]=h*g+l*T+u*y,s[7]=h*_+l*v+u*x,s[2]=d*m+p*b+f*S,s[5]=d*g+p*T+f*y,s[8]=d*_+p*v+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8];return t*o*l-t*a*h-n*s*l+n*a*c+i*s*h-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=l*o-a*h,d=a*c-l*s,p=h*s-o*c,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return e[0]=u*m,e[1]=(i*h-l*n)*m,e[2]=(a*n-i*o)*m,e[3]=d*m,e[4]=(l*t-i*c)*m,e[5]=(i*s-a*t)*m,e[6]=p*m,e[7]=(n*c-h*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),h=Math.sin(s);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-i*h,i*c,-i*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ms.makeScale(e,t)),this}rotate(e){return this.premultiply(ms.makeRotation(-e)),this}translate(e,t){return this.premultiply(ms.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ms=new Y;function uo(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Zs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var Hr=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gr=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pa(){let r={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bi&&(i.r=dt(i.r),i.g=dt(i.g),i.b=dt(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bi&&(i.r=xn(i.r),i.g=xn(i.g),i.b=xn(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===sr?Ws:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Gs]:{primaries:e,whitePoint:n,transfer:Ws,toXYZ:Hr,fromXYZ:Gr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:e,whitePoint:n,transfer:bi,toXYZ:Hr,fromXYZ:Gr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),r}var He=Pa();function dt(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var cn,Ti=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cn===void 0&&(cn=Zs("canvas")),cn.width=e.width,cn.height=e.height;let n=cn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cn}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=dt(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(dt(t[n]/255)*255):t[n]=dt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},La=0,Ai=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:La++}),this.uuid=bn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(gs(i[o].image)):s.push(gs(i[o]))}else s=gs(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function gs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ti.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Da=0,yn=class r extends Kt{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Un,i=Un,s=so,o=ro,a=co,c=oo,h=r.DEFAULT_ANISOTROPY,l=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Da++}),this.uuid=bn(),this.name="",this.source=new Ai(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ir)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bs:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bs:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=ir;yn.DEFAULT_ANISOTROPY=1;var Mn=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,h=c[0],l=c[4],u=c[8],d=c[1],p=c[5],f=c[9],m=c[2],g=c[6],_=c[10];if(Math.abs(l-d)<.01&&Math.abs(u-m)<.01&&Math.abs(f-g)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+m)<.1&&Math.abs(f+g)<.1&&Math.abs(h+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(h+1)/2,v=(p+1)/2,S=(_+1)/2,y=(l+d)/4,x=(u+m)/4,w=(f+g)/4;return T>v&&T>S?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=y/n,s=x/n):v>S?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=y/i,s=w/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=x/s,i=w/s),this.set(n,i,s,t),this}let b=Math.sqrt((g-f)*(g-f)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(b)<.001&&(b=1),this.x=(g-f)/b,this.y=(u-m)/b,this.z=(d-l)/b,this.w=Math.acos((h+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this.z=ee(this.z,e.z,t.z),this.w=ee(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this.z=ee(this.z,e,t),this.w=ee(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var fe=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],h=n[i+1],l=n[i+2],u=n[i+3],d=s[o+0],p=s[o+1],f=s[o+2],m=s[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=f,e[t+3]=m;return}if(u!==m||c!==d||h!==p||l!==f){let g=1-a,_=c*d+h*p+l*f+u*m,b=_>=0?1:-1,T=1-_*_;if(T>Number.EPSILON){let S=Math.sqrt(T),y=Math.atan2(S,_*b);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S}let v=a*b;if(c=c*g+d*v,h=h*g+p*v,l=l*g+f*v,u=u*g+m*v,g===1-a){let S=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=S,h*=S,l*=S,u*=S}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],h=n[i+2],l=n[i+3],u=s[o],d=s[o+1],p=s[o+2],f=s[o+3];return e[t]=a*f+l*u+c*p-h*d,e[t+1]=c*f+l*d+h*u-a*p,e[t+2]=h*f+l*p+a*d-c*u,e[t+3]=l*f-a*u-c*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(i/2),u=a(s/2),d=c(n/2),p=c(i/2),f=c(s/2);switch(o){case"XYZ":this._x=d*l*u+h*p*f,this._y=h*p*u-d*l*f,this._z=h*l*f+d*p*u,this._w=h*l*u-d*p*f;break;case"YXZ":this._x=d*l*u+h*p*f,this._y=h*p*u-d*l*f,this._z=h*l*f-d*p*u,this._w=h*l*u+d*p*f;break;case"ZXY":this._x=d*l*u-h*p*f,this._y=h*p*u+d*l*f,this._z=h*l*f+d*p*u,this._w=h*l*u-d*p*f;break;case"ZYX":this._x=d*l*u-h*p*f,this._y=h*p*u+d*l*f,this._z=h*l*f-d*p*u,this._w=h*l*u+d*p*f;break;case"YZX":this._x=d*l*u+h*p*f,this._y=h*p*u+d*l*f,this._z=h*l*f-d*p*u,this._w=h*l*u-d*p*f;break;case"XZY":this._x=d*l*u-h*p*f,this._y=h*p*u-d*l*f,this._z=h*l*f+d*p*u,this._w=h*l*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],h=t[2],l=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(l-c)*p,this._y=(s-h)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(l-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+h)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-h)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(s+h)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ee(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,h=t._z,l=t._w;return this._x=n*l+o*a+i*h-s*c,this._y=i*l+o*c+s*a-n*h,this._z=s*l+o*h+n*c-i*a,this._w=o*l-n*a-i*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-t)*l)/h,d=Math.sin(t*l)/h;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*i-a*n),l=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+c*h+o*u-a*l,this.y=n+c*l+a*h-s*u,this.z=i+c*u+s*l-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this.z=ee(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this.z=ee(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _s.copy(this).projectOnVector(e),this.sub(_s)}reflect(e){return this.sub(_s.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_s=new E,Wr=new fe,Qe=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Je.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Je.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Je.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Je):Je.fromBufferAttribute(s,o),Je.applyMatrix4(e.matrixWorld),this.expandByPoint(Je);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ri.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ri.copy(n.boundingBox)),ri.applyMatrix4(e.matrixWorld),this.union(ri)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Je),Je.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(In),oi.subVectors(this.max,In),ln.subVectors(e.a,In),hn.subVectors(e.b,In),un.subVectors(e.c,In),Et.subVectors(hn,ln),Tt.subVectors(un,hn),Yt.subVectors(ln,un);let t=[0,-Et.z,Et.y,0,-Tt.z,Tt.y,0,-Yt.z,Yt.y,Et.z,0,-Et.x,Tt.z,0,-Tt.x,Yt.z,0,-Yt.x,-Et.y,Et.x,0,-Tt.y,Tt.x,0,-Yt.y,Yt.x,0];return!vs(t,ln,hn,un,oi)||(t=[1,0,0,0,1,0,0,0,1],!vs(t,ln,hn,un,oi))?!1:(ai.crossVectors(Et,Tt),t=[ai.x,ai.y,ai.z],vs(t,ln,hn,un,oi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Je).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Je).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ct[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ct[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ct[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ct[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ct[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ct[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ct[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ct[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ct),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ct=[new E,new E,new E,new E,new E,new E,new E,new E],Je=new E,ri=new Qe,ln=new E,hn=new E,un=new E,Et=new E,Tt=new E,Yt=new E,In=new E,oi=new E,ai=new E,Zt=new E;function vs(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Zt.fromArray(r,s);let a=i.x*Math.abs(Zt.x)+i.y*Math.abs(Zt.y)+i.z*Math.abs(Zt.z),c=e.dot(Zt),h=t.dot(Zt),l=n.dot(Zt);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var Ua=new Qe,Pn=new E,xs=new E,zn=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ua.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pn.subVectors(e,this.center);let t=Pn.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Pn,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pn.copy(e.center).add(xs)),this.expandByPoint(Pn.copy(e.center).sub(xs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},lt=new E,ys=new E,ci=new E,At=new E,Ms=new E,li=new E,Ss=new E,Ci=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lt.copy(this.origin).addScaledVector(this.direction,t),lt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ys.copy(e).add(t).multiplyScalar(.5),ci.copy(t).sub(e).normalize(),At.copy(this.origin).sub(ys);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ci),a=At.dot(this.direction),c=-At.dot(ci),h=At.lengthSq(),l=Math.abs(1-o*o),u,d,p,f;if(l>0)if(u=o*c-a,d=o*a-c,f=s*l,u>=0)if(d>=-f)if(d<=f){let m=1/l;u*=m,d*=m,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+h}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+h;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+h;else d<=-f?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+h):d<=f?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+h):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+h);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ys).addScaledVector(ci,d),p}intersectSphere(e,t){lt.subVectors(e.center,this.origin);let n=lt.dot(this.direction),i=lt.dot(lt)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,i=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,i=(e.min.x-d.x)*h),l>=0?(s=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(s=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,lt)!==null}intersectTriangle(e,t,n,i,s){Ms.subVectors(t,e),li.subVectors(n,e),Ss.crossVectors(Ms,li);let o=this.direction.dot(Ss),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;At.subVectors(this.origin,e);let c=a*this.direction.dot(li.crossVectors(At,li));if(c<0)return null;let h=a*this.direction.dot(Ms.cross(At));if(h<0||c+h>o)return null;let l=-a*At.dot(Ss);return l<0?null:this.at(l/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class r{constructor(e,t,n,i,s,o,a,c,h,l,u,d,p,f,m,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,h,l,u,d,p,f,m,g)}set(e,t,n,i,s,o,a,c,h,l,u,d,p,f,m,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=c,_[2]=h,_[6]=l,_[10]=u,_[14]=d,_[3]=p,_[7]=f,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/fn.setFromMatrixColumn(e,0).length(),s=1/fn.setFromMatrixColumn(e,1).length(),o=1/fn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),h=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*l,p=o*u,f=a*l,m=a*u;t[0]=c*l,t[4]=-c*u,t[8]=h,t[1]=p+f*h,t[5]=d-m*h,t[9]=-a*c,t[2]=m-d*h,t[6]=f+p*h,t[10]=o*c}else if(e.order==="YXZ"){let d=c*l,p=c*u,f=h*l,m=h*u;t[0]=d+m*a,t[4]=f*a-p,t[8]=o*h,t[1]=o*u,t[5]=o*l,t[9]=-a,t[2]=p*a-f,t[6]=m+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*l,p=c*u,f=h*l,m=h*u;t[0]=d-m*a,t[4]=-o*u,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*l,t[9]=m-d*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*l,p=o*u,f=a*l,m=a*u;t[0]=c*l,t[4]=f*h-p,t[8]=d*h+m,t[1]=c*u,t[5]=m*h+d,t[9]=p*h-f,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*h,f=a*c,m=a*h;t[0]=c*l,t[4]=m-d*u,t[8]=f*u+p,t[1]=u,t[5]=o*l,t[9]=-a*l,t[2]=-h*l,t[6]=p*u+f,t[10]=d-m*u}else if(e.order==="XZY"){let d=o*c,p=o*h,f=a*c,m=a*h;t[0]=c*l,t[4]=-u,t[8]=h*l,t[1]=d*u+m,t[5]=o*l,t[9]=p*u-f,t[2]=f*u-p,t[6]=a*l,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fa,e,Na)}lookAt(e,t,n){let i=this.elements;return Fe.subVectors(e,t),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),Ct.crossVectors(n,Fe),Ct.lengthSq()===0&&(Math.abs(n.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),Ct.crossVectors(n,Fe)),Ct.normalize(),hi.crossVectors(Fe,Ct),i[0]=Ct.x,i[4]=hi.x,i[8]=Fe.x,i[1]=Ct.y,i[5]=hi.y,i[9]=Fe.y,i[2]=Ct.z,i[6]=hi.z,i[10]=Fe.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],u=n[5],d=n[9],p=n[13],f=n[2],m=n[6],g=n[10],_=n[14],b=n[3],T=n[7],v=n[11],S=n[15],y=i[0],x=i[4],w=i[8],A=i[12],P=i[1],I=i[5],L=i[9],B=i[13],k=i[2],Z=i[6],$=i[10],q=i[14],G=i[3],H=i[7],re=i[11],ie=i[15];return s[0]=o*y+a*P+c*k+h*G,s[4]=o*x+a*I+c*Z+h*H,s[8]=o*w+a*L+c*$+h*re,s[12]=o*A+a*B+c*q+h*ie,s[1]=l*y+u*P+d*k+p*G,s[5]=l*x+u*I+d*Z+p*H,s[9]=l*w+u*L+d*$+p*re,s[13]=l*A+u*B+d*q+p*ie,s[2]=f*y+m*P+g*k+_*G,s[6]=f*x+m*I+g*Z+_*H,s[10]=f*w+m*L+g*$+_*re,s[14]=f*A+m*B+g*q+_*ie,s[3]=b*y+T*P+v*k+S*G,s[7]=b*x+T*I+v*Z+S*H,s[11]=b*w+T*L+v*$+S*re,s[15]=b*A+T*B+v*q+S*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],h=e[13],l=e[2],u=e[6],d=e[10],p=e[14],f=e[3],m=e[7],g=e[11],_=e[15];return f*(+s*c*u-i*h*u-s*a*d+n*h*d+i*a*p-n*c*p)+m*(+t*c*p-t*h*d+s*o*d-i*o*p+i*h*l-s*c*l)+g*(+t*h*u-t*a*p-s*o*u+n*o*p+s*a*l-n*h*l)+_*(-i*a*l-t*c*u+t*a*d+i*o*u-n*o*d+n*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=e[9],d=e[10],p=e[11],f=e[12],m=e[13],g=e[14],_=e[15],b=u*g*h-m*d*h+m*c*p-a*g*p-u*c*_+a*d*_,T=f*d*h-l*g*h-f*c*p+o*g*p+l*c*_-o*d*_,v=l*m*h-f*u*h+f*a*p-o*m*p-l*a*_+o*u*_,S=f*u*c-l*m*c-f*a*d+o*m*d+l*a*g-o*u*g,y=t*b+n*T+i*v+s*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/y;return e[0]=b*x,e[1]=(m*d*s-u*g*s-m*i*p+n*g*p+u*i*_-n*d*_)*x,e[2]=(a*g*s-m*c*s+m*i*h-n*g*h-a*i*_+n*c*_)*x,e[3]=(u*c*s-a*d*s-u*i*h+n*d*h+a*i*p-n*c*p)*x,e[4]=T*x,e[5]=(l*g*s-f*d*s+f*i*p-t*g*p-l*i*_+t*d*_)*x,e[6]=(f*c*s-o*g*s-f*i*h+t*g*h+o*i*_-t*c*_)*x,e[7]=(o*d*s-l*c*s+l*i*h-t*d*h-o*i*p+t*c*p)*x,e[8]=v*x,e[9]=(f*u*s-l*m*s-f*n*p+t*m*p+l*n*_-t*u*_)*x,e[10]=(o*m*s-f*a*s+f*n*h-t*m*h-o*n*_+t*a*_)*x,e[11]=(l*a*s-o*u*s-l*n*h+t*u*h+o*n*p-t*a*p)*x,e[12]=S*x,e[13]=(l*m*i-f*u*i+f*n*d-t*m*d-l*n*g+t*u*g)*x,e[14]=(f*a*i-o*m*i-f*n*c+t*m*c+o*n*g-t*a*g)*x,e[15]=(o*u*i-l*a*i+l*n*c-t*u*c-o*n*d+t*a*d)*x,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,h=s*o,l=s*a;return this.set(h*o+n,h*a-i*c,h*c+i*a,0,h*a+i*c,l*a+n,l*c-i*o,0,h*c-i*a,l*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,h=s+s,l=o+o,u=a+a,d=s*h,p=s*l,f=s*u,m=o*l,g=o*u,_=a*u,b=c*h,T=c*l,v=c*u,S=n.x,y=n.y,x=n.z;return i[0]=(1-(m+_))*S,i[1]=(p+v)*S,i[2]=(f-T)*S,i[3]=0,i[4]=(p-v)*y,i[5]=(1-(d+_))*y,i[6]=(g+b)*y,i[7]=0,i[8]=(f+T)*x,i[9]=(g-b)*x,i[10]=(1-(d+m))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=fn.set(i[0],i[1],i[2]).length(),o=fn.set(i[4],i[5],i[6]).length(),a=fn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],$e.copy(this);let h=1/s,l=1/o,u=1/a;return $e.elements[0]*=h,$e.elements[1]*=h,$e.elements[2]*=h,$e.elements[4]*=l,$e.elements[5]*=l,$e.elements[6]*=l,$e.elements[8]*=u,$e.elements[9]*=u,$e.elements[10]*=u,t.setFromRotationMatrix($e),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Fn){let c=this.elements,h=2*s/(t-e),l=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(a===Fn)p=-(o+s)/(o-s),f=-2*o*s/(o-s);else if(a===Ys)p=-o/(o-s),f=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Fn){let c=this.elements,h=1/(t-e),l=1/(n-i),u=1/(o-s),d=(t+e)*h,p=(n+i)*l,f,m;if(a===Fn)f=(o+s)*u,m=-2*u;else if(a===Ys)f=s*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=m,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fn=new E,$e=new pe,Fa=new E(0,0,0),Na=new E(1,1,1),Ct=new E,hi=new E,Fe=new E,Xr=new pe,qr=new fe,Qt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],h=i[5],l=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qr.setFromEuler(this),this.setFromQuaternion(qr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var Ri=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Oa=0,Yr=new E,dn=new fe,ht=new pe,ui=new E,Ln=new E,Ba=new E,za=new fe,Zr=new E(1,0,0),Jr=new E(0,1,0),$r=new E(0,0,1),Kr={type:"added"},ka={type:"removed"},pn={type:"childadded",child:null},bs={type:"childremoved",child:null},mt=class r extends Kt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oa++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new E,t=new Qt,n=new fe,i=new E(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Y}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.multiply(dn),this}rotateOnWorldAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.premultiply(dn),this}rotateX(e){return this.rotateOnAxis(Zr,e)}rotateY(e){return this.rotateOnAxis(Jr,e)}rotateZ(e){return this.rotateOnAxis($r,e)}translateOnAxis(e,t){return Yr.copy(e).applyQuaternion(this.quaternion),this.position.add(Yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zr,e)}translateY(e){return this.translateOnAxis(Jr,e)}translateZ(e){return this.translateOnAxis($r,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ht.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ui.copy(e):ui.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ln.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ht.lookAt(Ln,ui,this.up):ht.lookAt(ui,Ln,this.up),this.quaternion.setFromRotationMatrix(ht),i&&(ht.extractRotation(i.matrixWorld),dn.setFromRotationMatrix(ht),this.quaternion.premultiply(dn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kr),pn.child=e,this.dispatchEvent(pn),pn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ka),bs.child=e,this.dispatchEvent(bs),bs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ht.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ht.multiply(e.parent.matrixWorld)),e.applyMatrix4(ht),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kr),pn.child=e,this.dispatchEvent(pn),pn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,e,Ba),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,za,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),l=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mt.DEFAULT_UP=new E(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ke=new E,ut=new E,ws=new E,ft=new E,mn=new E,gn=new E,Qr=new E,Es=new E,Ts=new E,As=new E,Cs=new Mn,Rs=new Mn,Is=new Mn,It=class r{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ke.subVectors(e,t),i.cross(Ke);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ke.subVectors(i,t),ut.subVectors(n,t),ws.subVectors(e,t);let o=Ke.dot(Ke),a=Ke.dot(ut),c=Ke.dot(ws),h=ut.dot(ut),l=ut.dot(ws),u=o*h-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(h*c-a*l)*d,f=(o*l-a*c)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ft)===null?!1:ft.x>=0&&ft.y>=0&&ft.x+ft.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,ft)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ft.x),c.addScaledVector(o,ft.y),c.addScaledVector(a,ft.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return Cs.setScalar(0),Rs.setScalar(0),Is.setScalar(0),Cs.fromBufferAttribute(e,t),Rs.fromBufferAttribute(e,n),Is.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Cs,s.x),o.addScaledVector(Rs,s.y),o.addScaledVector(Is,s.z),o}static isFrontFacing(e,t,n,i){return Ke.subVectors(n,t),ut.subVectors(e,t),Ke.cross(ut).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ke.subVectors(this.c,this.b),ut.subVectors(this.a,this.b),Ke.cross(ut).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;mn.subVectors(i,n),gn.subVectors(s,n),Es.subVectors(e,n);let c=mn.dot(Es),h=gn.dot(Es);if(c<=0&&h<=0)return t.copy(n);Ts.subVectors(e,i);let l=mn.dot(Ts),u=gn.dot(Ts);if(l>=0&&u<=l)return t.copy(i);let d=c*u-l*h;if(d<=0&&c>=0&&l<=0)return o=c/(c-l),t.copy(n).addScaledVector(mn,o);As.subVectors(e,s);let p=mn.dot(As),f=gn.dot(As);if(f>=0&&p<=f)return t.copy(s);let m=p*h-c*f;if(m<=0&&h>=0&&f<=0)return a=h/(h-f),t.copy(n).addScaledVector(gn,a);let g=l*f-p*u;if(g<=0&&u-l>=0&&p-f>=0)return Qr.subVectors(s,i),a=(u-l)/(u-l+(p-f)),t.copy(i).addScaledVector(Qr,a);let _=1/(g+m+d);return o=m*_,a=d*_,t.copy(n).addScaledVector(mn,o).addScaledVector(gn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rt={h:0,s:0,l:0},fi={h:0,s:0,l:0};function Ps(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ge){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=He.workingColorSpace){if(e=or(e,1),t=ee(t,0,1),n=ee(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ps(o,s,e+1/3),this.g=Ps(o,s,e),this.b=Ps(o,s,e-1/3)}return He.toWorkingColorSpace(this,i),this}setStyle(e,t=Ge){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ge){let n=fo[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dt(e.r),this.g=dt(e.g),this.b=dt(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ge){return He.fromWorkingColorSpace(Ce.copy(this),e),Math.round(ee(Ce.r*255,0,255))*65536+Math.round(ee(Ce.g*255,0,255))*256+Math.round(ee(Ce.b*255,0,255))}getHexString(e=Ge){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.fromWorkingColorSpace(Ce.copy(this),t);let n=Ce.r,i=Ce.g,s=Ce.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=He.workingColorSpace){return He.fromWorkingColorSpace(Ce.copy(this),t),e.r=Ce.r,e.g=Ce.g,e.b=Ce.b,e}getStyle(e=Ge){He.fromWorkingColorSpace(Ce.copy(this),e);let t=Ce.r,n=Ce.g,i=Ce.b;return e!==Ge?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Rt),this.setHSL(Rt.h+e,Rt.s+t,Rt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rt),e.getHSL(fi);let n=Nn(Rt.h,fi.h,t),i=Nn(Rt.s,fi.s,t),s=Nn(Rt.l,fi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new me;me.NAMES=fo;var Va=0,kn=class extends Kt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Va++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=Us,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ns,this.blendDst=Os,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=On,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$t,this.stencilZFail=$t,this.stencilZPass=$t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ns&&(n.blendSrc=this.blendSrc),this.blendDst!==Os&&(n.blendDst=this.blendDst),this.blendEquation!==Fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==On&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xs&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$t&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$t&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$t&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ii=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xe=new E,di=new Se,Ha=0,pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ha++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qs,this.updateRanges=[],this.gpuType=ao,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix3(e),this.setXY(t,di.x,di.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xe.fromBufferAttribute(this,t),xe.applyMatrix3(e),this.setXYZ(t,xe.x,xe.y,xe.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xe.fromBufferAttribute(this,t),xe.applyMatrix4(e),this.setXYZ(t,xe.x,xe.y,xe.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xe.fromBufferAttribute(this,t),xe.applyNormalMatrix(e),this.setXYZ(t,xe.x,xe.y,xe.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xe.fromBufferAttribute(this,t),xe.transformDirection(e),this.setXYZ(t,xe.x,xe.y,xe.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array),i=Pe(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qs&&(e.usage=this.usage),e}};var Pi=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Li=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ga=0,Ve=new pe,Ls=new mt,_n=new E,Ne=new Qe,Dn=new Qe,we=new E,it=class r extends Kt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ga++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uo(e)?Li:Pi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Y().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ve.makeRotationFromQuaternion(e),this.applyMatrix4(Ve),this}rotateX(e){return Ve.makeRotationX(e),this.applyMatrix4(Ve),this}rotateY(e){return Ve.makeRotationY(e),this.applyMatrix4(Ve),this}rotateZ(e){return Ve.makeRotationZ(e),this.applyMatrix4(Ve),this}translate(e,t,n){return Ve.makeTranslation(e,t,n),this.applyMatrix4(Ve),this}scale(e,t,n){return Ve.makeScale(e,t,n),this.applyMatrix4(Ve),this}lookAt(e){return Ls.lookAt(e),Ls.updateMatrix(),this.applyMatrix4(Ls.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_n).negate(),this.translate(_n.x,_n.y,_n.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ne.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){let n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Dn.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(Ne.min,Dn.min),Ne.expandByPoint(we),we.addVectors(Ne.max,Dn.max),Ne.expandByPoint(we)):(Ne.expandByPoint(Dn.min),Ne.expandByPoint(Dn.max))}Ne.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)we.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(we));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)we.fromBufferAttribute(a,h),c&&(_n.fromBufferAttribute(e,h),we.add(_n)),i=Math.max(i,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new E,c[w]=new E;let h=new E,l=new E,u=new E,d=new Se,p=new Se,f=new Se,m=new E,g=new E;function _(w,A,P){h.fromBufferAttribute(n,w),l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,P),d.fromBufferAttribute(s,w),p.fromBufferAttribute(s,A),f.fromBufferAttribute(s,P),l.sub(h),u.sub(h),p.sub(d),f.sub(d);let I=1/(p.x*f.y-f.x*p.y);isFinite(I)&&(m.copy(l).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(l,-f.x).multiplyScalar(I),a[w].add(m),a[A].add(m),a[P].add(m),c[w].add(g),c[A].add(g),c[P].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let w=0,A=b.length;w<A;++w){let P=b[w],I=P.start,L=P.count;for(let B=I,k=I+L;B<k;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let T=new E,v=new E,S=new E,y=new E;function x(w){S.fromBufferAttribute(i,w),y.copy(S);let A=a[w];T.copy(A),T.sub(S.multiplyScalar(S.dot(A))).normalize(),v.crossVectors(y,A);let I=v.dot(c[w])<0?-1:1;o.setXYZW(w,T.x,T.y,T.z,I)}for(let w=0,A=b.length;w<A;++w){let P=b[w],I=P.start,L=P.count;for(let B=I,k=I+L;B<k;B+=3)x(e.getX(B+0)),x(e.getX(B+1)),x(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new E,s=new E,o=new E,a=new E,c=new E,h=new E,l=new E,u=new E;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),l.subVectors(o,s),u.subVectors(i,s),l.cross(u),a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),a.add(l),c.add(l),h.add(l),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,s),u.subVectors(i,s),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)we.fromBufferAttribute(e,t),we.normalize(),e.setXYZ(t,we.x,we.y,we.z)}toNonIndexed(){function e(a,c){let h=a.array,l=a.itemSize,u=a.normalized,d=new h.constructor(c.length*l),p=0,f=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?p=c[m]*a.data.stride+a.offset:p=c[m]*l;for(let _=0;_<l;_++)d[f++]=h[p++]}return new pt(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],h=e(c,n);t.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let c=[],h=s[a];for(let l=0,u=h.length;l<u;l++){let d=h[l],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];l.push(p.toJSON(e.data))}l.length>0&&(i[c]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let h in i){let l=i[h];this.setAttribute(h,l.clone(t))}let s=e.morphAttributes;for(let h in s){let l=[],u=s[h];for(let d=0,p=u.length;d<p;d++)l.push(u[d].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jr=new pe,Jt=new Ci,pi=new zn,eo=new E,mi=new E,gi=new E,_i=new E,Ds=new E,vi=new E,to=new E,xi=new E,Vn=class extends mt{constructor(e=new it,t=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){vi.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let l=a[c],u=s[c];l!==0&&(Ds.fromBufferAttribute(u,e),o?vi.addScaledVector(Ds,l):vi.addScaledVector(Ds.sub(t),l))}t.add(vi)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pi.copy(n.boundingSphere),pi.applyMatrix4(s),Jt.copy(e.ray).recast(e.near),!(pi.containsPoint(Jt.origin)===!1&&(Jt.intersectSphere(pi,eo)===null||Jt.origin.distanceToSquared(eo)>(e.far-e.near)**2))&&(jr.copy(s).invert(),Jt.copy(e.ray).applyMatrix4(jr),!(n.boundingBox!==null&&Jt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jt)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,h=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,m=d.length;f<m;f++){let g=d[f],_=o[g.materialIndex],b=Math.max(g.start,p.start),T=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=b,S=T;v<S;v+=3){let y=a.getX(v),x=a.getX(v+1),w=a.getX(v+2);i=yi(this,_,e,n,h,l,u,y,x,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let f=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let g=f,_=m;g<_;g+=3){let b=a.getX(g),T=a.getX(g+1),v=a.getX(g+2);i=yi(this,o,e,n,h,l,u,b,T,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,m=d.length;f<m;f++){let g=d[f],_=o[g.materialIndex],b=Math.max(g.start,p.start),T=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=b,S=T;v<S;v+=3){let y=v,x=v+1,w=v+2;i=yi(this,_,e,n,h,l,u,y,x,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let f=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=f,_=m;g<_;g+=3){let b=g,T=g+1,v=g+2;i=yi(this,o,e,n,h,l,u,b,T,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Wa(r,e,t,n,i,s,o,a){let c;if(e.side===no?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===wi,a),c===null)return null;xi.copy(a),xi.applyMatrix4(r.matrixWorld);let h=t.ray.origin.distanceTo(xi);return h<t.near||h>t.far?null:{distance:h,point:xi.clone(),object:r}}function yi(r,e,t,n,i,s,o,a,c,h){r.getVertexPosition(a,mi),r.getVertexPosition(c,gi),r.getVertexPosition(h,_i);let l=Wa(r,e,t,n,mi,gi,_i,to);if(l){let u=new E;It.getBarycoord(to,mi,gi,_i,u),i&&(l.uv=It.getInterpolatedAttribute(i,a,c,h,u,new Se)),s&&(l.uv1=It.getInterpolatedAttribute(s,a,c,h,u,new Se)),o&&(l.normal=It.getInterpolatedAttribute(o,a,c,h,u,new E),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new E,materialIndex:0};It.getNormal(mi,gi,_i,d.normal),l.face=d,l.barycoord=u}return l}var Hn=class r extends it{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],h=[],l=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,t,e,o,s,0),f("z","y","x",1,-1,n,t,-e,o,s,1),f("x","z","y",1,1,e,n,t,i,o,2),f("x","z","y",1,-1,e,n,-t,i,o,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(u,2));function f(m,g,_,b,T,v,S,y,x,w,A){let P=v/x,I=S/w,L=v/2,B=S/2,k=y/2,Z=x+1,$=w+1,q=0,G=0,H=new E;for(let re=0;re<$;re++){let ie=re*I-B;for(let C=0;C<Z;C++){let U=C*P-L;H[m]=U*b,H[g]=ie*T,H[_]=k,h.push(H.x,H.y,H.z),H[m]=0,H[g]=0,H[_]=y>0?1:-1,l.push(H.x,H.y,H.z),u.push(C/x),u.push(1-re/w),q+=1}}for(let re=0;re<w;re++)for(let ie=0;ie<x;ie++){let C=d+ie+Z*re,U=d+ie+Z*(re+1),F=d+(ie+1)+Z*(re+1),N=d+(ie+1)+Z*re;c.push(C,U,N),c.push(U,F,N),G+=6}a.addGroup(p,G,A),p+=G,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function po(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Le(r){let e={};for(let t=0;t<r.length;t++){let n=po(r[t]);for(let i in n)e[i]=n[i]}return e}var Sn=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Pt=class r extends it{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let h=this;i=Math.floor(i),s=Math.floor(s);let l=[],u=[],d=[],p=[],f=0,m=[],g=n/2,_=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(l),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2));function b(){let v=new E,S=new E,y=0,x=(t-e)/n;for(let w=0;w<=s;w++){let A=[],P=w/s,I=P*(t-e)+e;for(let L=0;L<=i;L++){let B=L/i,k=B*c+a,Z=Math.sin(k),$=Math.cos(k);S.x=I*Z,S.y=-P*n+g,S.z=I*$,u.push(S.x,S.y,S.z),v.set(Z,x,$).normalize(),d.push(v.x,v.y,v.z),p.push(B,1-P),A.push(f++)}m.push(A)}for(let w=0;w<i;w++)for(let A=0;A<s;A++){let P=m[A][w],I=m[A+1][w],L=m[A+1][w+1],B=m[A][w+1];(e>0||A!==0)&&(l.push(P,I,B),y+=3),(t>0||A!==s-1)&&(l.push(I,L,B),y+=3)}h.addGroup(_,y,0),_+=y}function T(v){let S=f,y=new Se,x=new E,w=0,A=v===!0?e:t,P=v===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*P,0),d.push(0,P,0),p.push(.5,.5),f++;let I=f;for(let L=0;L<=i;L++){let k=L/i*c+a,Z=Math.cos(k),$=Math.sin(k);x.x=A*$,x.y=g*P,x.z=A*Z,u.push(x.x,x.y,x.z),d.push(0,P,0),y.x=Z*.5+.5,y.y=$*.5*P+.5,p.push(y.x,y.y),f++}for(let L=0;L<i;L++){let B=S+L,k=I+L;v===!0?l.push(k,k+1,B):l.push(k+1,k,B),w+=3}h.addGroup(_,w,v===!0?1:2),_+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gn=class r extends it{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,l=[],u=new E,d=new E,p=[],f=[],m=[],g=[];for(let _=0;_<=n;_++){let b=[],T=_/n,v=0;_===0&&o===0?v=.5/t:_===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let y=S/t;u.x=-e*Math.cos(i+y*s)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(i+y*s)*Math.sin(o+T*a),f.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),g.push(y+v,1-T),b.push(h++)}l.push(b)}for(let _=0;_<n;_++)for(let b=0;b<t;b++){let T=l[_][b+1],v=l[_][b],S=l[_+1][b],y=l[_+1][b+1];(_!==0||o>0)&&p.push(T,v,y),(_!==n-1||c<Math.PI)&&p.push(v,S,y)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(m,3)),this.setAttribute("uv",new Re(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wn=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Mi(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Xa(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var jt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Di=class extends jt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vs:s=e,a=2*t-n;break;case Hs:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vs:o=e,c=2*n-t;break;case Hs:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let h=(n-t)*.5,l=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-n),this._offsetPrev=s*l,this._offsetNext=o*l}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),m=f*f,g=m*f,_=-d*g+2*d*m-d*f,b=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*f+1,T=(-1-p)*g+(1.5+p)*m+.5*f,v=p*g-p*m;for(let S=0;S!==a;++S)s[S]=_*o[l+S]+b*o[h+S]+T*o[c+S]+v*o[u+S];return s}},Ui=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=(n-t)/(i-t),u=1-l;for(let d=0;d!==a;++d)s[d]=o[h+d]*u+o[c+d]*l;return s}},Fi=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},We=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mi(t,this.TimeBufferType),this.values=Mi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mi(e.times,Array),values:Mi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ui(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Di(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bn:t=this.InterpolantFactoryMethodDiscrete;break;case Ei:t=this.InterpolantFactoryMethodLinear;break;case Si:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bn;case this.InterpolantFactoryMethodLinear:return Ei;case this.InterpolantFactoryMethodSmooth:return Si}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Xa(i))for(let a=0,c=i.length;a!==c;++a){let h=i[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Si,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,h=e[a],l=e[a+1];if(h!==l&&(a!==1||h!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let m=t[u+f];if(m!==t[d+f]||m!==t[p+f]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=Ei;var Lt=class extends We{constructor(e,t,n){super(e,t,n)}};Lt.prototype.ValueTypeName="bool";Lt.prototype.ValueBufferType=Array;Lt.prototype.DefaultInterpolation=Bn;Lt.prototype.InterpolantFactoryMethodLinear=void 0;Lt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends We{};Ni.prototype.ValueTypeName="color";var Oi=class extends We{};Oi.prototype.ValueTypeName="number";var Bi=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),h=e*a;for(let l=h+a;h!==l;h+=4)fe.slerpFlat(s,0,o,h-a,o,h,c);return s}},Xn=class extends We{InterpolantFactoryMethodLinear(e){return new Bi(this.times,this.values,this.getValueSize(),e)}};Xn.prototype.ValueTypeName="quaternion";Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Dt=class extends We{constructor(e,t,n){super(e,t,n)}};Dt.prototype.ValueTypeName="string";Dt.prototype.ValueBufferType=Array;Dt.prototype.DefaultInterpolation=Bn;Dt.prototype.InterpolantFactoryMethodLinear=void 0;Dt.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends We{};zi.prototype.ValueTypeName="vector";var ki=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,o,a),s=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],f=h[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return f}return null}}},mo=new ki,Vi=class{constructor(e){this.manager=e!==void 0?e:mo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr="\\[\\]\\.:\\/",qa=new RegExp("["+cr+"]","g"),lr="[^"+cr+"]",Ya="[^"+cr.replace("\\.","")+"]",Za=/((?:WC+[\/:])*)/.source.replace("WC",lr),Ja=/(WCOD+)?/.source.replace("WCOD",Ya),$a=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lr),Ka=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lr),Qa=new RegExp("^"+Za+Ja+$a+Ka+"$"),ja=["material","materials","bones","map"],Js=class{constructor(e,t,n){let i=n||ue.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ue=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qa,"")}static parseTrackName(e){let t=Qa.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ja.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[i];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Js;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");var ec=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tc=`#ifdef USE_ALPHAHASH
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
#endif`,nc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ic=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oc=`#ifdef USE_AOMAP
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
#endif`,ac=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cc=`#ifdef USE_BATCHING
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
#endif`,lc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dc=`#ifdef USE_IRIDESCENCE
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
#endif`,pc=`#ifdef USE_BUMPMAP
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
#endif`,mc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_c=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bc=`#define PI 3.141592653589793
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
} // validated`,wc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ec=`vec3 transformedNormal = objectNormal;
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
#endif`,Tc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ac=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ic="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lc=`#ifdef USE_ENVMAP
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
#endif`,Dc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uc=`#ifdef USE_ENVMAP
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
#endif`,Fc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nc=`#ifdef USE_ENVMAP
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
#endif`,Oc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vc=`#ifdef USE_GRADIENTMAP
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
}`,Hc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xc=`uniform bool receiveShadow;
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
#endif`,qc=`#ifdef USE_ENVMAP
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
#endif`,Yc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$c=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kc=`PhysicalMaterial material;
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
#endif`,Qc=`struct PhysicalMaterial {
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
}`,jc=`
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
#endif`,el=`#if defined( RE_IndirectDiffuse )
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
#endif`,tl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,il=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ol=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,al=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ll=`#if defined( USE_POINTS_UV )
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
#endif`,hl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ul=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ml=`#ifdef USE_MORPHTARGETS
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
#endif`,gl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_l=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ml=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sl=`#ifdef USE_NORMALMAP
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
#endif`,bl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,El=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Al=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Il=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ll=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ul=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ol=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bl=`float getShadowMask() {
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
}`,zl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kl=`#ifdef USE_SKINNING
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
#endif`,Vl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hl=`#ifdef USE_SKINNING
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
#endif`,Gl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ql=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yl=`#ifdef USE_TRANSMISSION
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
#endif`,Zl=`#ifdef USE_TRANSMISSION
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
#endif`,Jl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$l=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ql=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eh=`uniform sampler2D t2D;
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
}`,th=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ih=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rh=`#include <common>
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
}`,oh=`#if DEPTH_PACKING == 3200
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
}`,ah=`#define DISTANCE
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
}`,ch=`#define DISTANCE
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
}`,lh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uh=`uniform float scale;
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
}`,fh=`uniform vec3 diffuse;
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
}`,dh=`#include <common>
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
}`,ph=`uniform vec3 diffuse;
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
}`,mh=`#define LAMBERT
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
}`,gh=`#define LAMBERT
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
}`,_h=`#define MATCAP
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
}`,vh=`#define MATCAP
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
}`,xh=`#define NORMAL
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
}`,yh=`#define NORMAL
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
}`,Mh=`#define PHONG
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
}`,Sh=`#define PHONG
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
}`,bh=`#define STANDARD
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
}`,wh=`#define STANDARD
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
}`,Eh=`#define TOON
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
}`,Th=`#define TOON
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
}`,Ah=`uniform float size;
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
}`,Ch=`uniform vec3 diffuse;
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
}`,Rh=`#include <common>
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
}`,Ih=`uniform vec3 color;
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
}`,Ph=`uniform float rotation;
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
}`,Lh=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:ec,alphahash_pars_fragment:tc,alphamap_fragment:nc,alphamap_pars_fragment:ic,alphatest_fragment:sc,alphatest_pars_fragment:rc,aomap_fragment:oc,aomap_pars_fragment:ac,batching_pars_vertex:cc,batching_vertex:lc,begin_vertex:hc,beginnormal_vertex:uc,bsdfs:fc,iridescence_fragment:dc,bumpmap_pars_fragment:pc,clipping_planes_fragment:mc,clipping_planes_pars_fragment:gc,clipping_planes_pars_vertex:_c,clipping_planes_vertex:vc,color_fragment:xc,color_pars_fragment:yc,color_pars_vertex:Mc,color_vertex:Sc,common:bc,cube_uv_reflection_fragment:wc,defaultnormal_vertex:Ec,displacementmap_pars_vertex:Tc,displacementmap_vertex:Ac,emissivemap_fragment:Cc,emissivemap_pars_fragment:Rc,colorspace_fragment:Ic,colorspace_pars_fragment:Pc,envmap_fragment:Lc,envmap_common_pars_fragment:Dc,envmap_pars_fragment:Uc,envmap_pars_vertex:Fc,envmap_physical_pars_fragment:qc,envmap_vertex:Nc,fog_vertex:Oc,fog_pars_vertex:Bc,fog_fragment:zc,fog_pars_fragment:kc,gradientmap_pars_fragment:Vc,lightmap_pars_fragment:Hc,lights_lambert_fragment:Gc,lights_lambert_pars_fragment:Wc,lights_pars_begin:Xc,lights_toon_fragment:Yc,lights_toon_pars_fragment:Zc,lights_phong_fragment:Jc,lights_phong_pars_fragment:$c,lights_physical_fragment:Kc,lights_physical_pars_fragment:Qc,lights_fragment_begin:jc,lights_fragment_maps:el,lights_fragment_end:tl,logdepthbuf_fragment:nl,logdepthbuf_pars_fragment:il,logdepthbuf_pars_vertex:sl,logdepthbuf_vertex:rl,map_fragment:ol,map_pars_fragment:al,map_particle_fragment:cl,map_particle_pars_fragment:ll,metalnessmap_fragment:hl,metalnessmap_pars_fragment:ul,morphinstance_vertex:fl,morphcolor_vertex:dl,morphnormal_vertex:pl,morphtarget_pars_vertex:ml,morphtarget_vertex:gl,normal_fragment_begin:_l,normal_fragment_maps:vl,normal_pars_fragment:xl,normal_pars_vertex:yl,normal_vertex:Ml,normalmap_pars_fragment:Sl,clearcoat_normal_fragment_begin:bl,clearcoat_normal_fragment_maps:wl,clearcoat_pars_fragment:El,iridescence_pars_fragment:Tl,opaque_fragment:Al,packing:Cl,premultiplied_alpha_fragment:Rl,project_vertex:Il,dithering_fragment:Pl,dithering_pars_fragment:Ll,roughnessmap_fragment:Dl,roughnessmap_pars_fragment:Ul,shadowmap_pars_fragment:Fl,shadowmap_pars_vertex:Nl,shadowmap_vertex:Ol,shadowmask_pars_fragment:Bl,skinbase_vertex:zl,skinning_pars_vertex:kl,skinning_vertex:Vl,skinnormal_vertex:Hl,specularmap_fragment:Gl,specularmap_pars_fragment:Wl,tonemapping_fragment:Xl,tonemapping_pars_fragment:ql,transmission_fragment:Yl,transmission_pars_fragment:Zl,uv_pars_fragment:Jl,uv_pars_vertex:$l,uv_vertex:Kl,worldpos_vertex:Ql,background_vert:jl,background_frag:eh,backgroundCube_vert:th,backgroundCube_frag:nh,cube_vert:ih,cube_frag:sh,depth_vert:rh,depth_frag:oh,distanceRGBA_vert:ah,distanceRGBA_frag:ch,equirect_vert:lh,equirect_frag:hh,linedashed_vert:uh,linedashed_frag:fh,meshbasic_vert:dh,meshbasic_frag:ph,meshlambert_vert:mh,meshlambert_frag:gh,meshmatcap_vert:_h,meshmatcap_frag:vh,meshnormal_vert:xh,meshnormal_frag:yh,meshphong_vert:Mh,meshphong_frag:Sh,meshphysical_vert:bh,meshphysical_frag:wh,meshtoon_vert:Eh,meshtoon_frag:Th,points_vert:Ah,points_frag:Ch,shadow_vert:Rh,shadow_frag:Ih,sprite_vert:Ph,sprite_frag:Lh},D={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},go={basic:{uniforms:Le([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Le([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.fog,D.lights,{emissive:{value:new me(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Le([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.fog,D.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Le([D.common,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.roughnessmap,D.metalnessmap,D.fog,D.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Le([D.common,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.gradientmap,D.fog,D.lights,{emissive:{value:new me(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Le([D.common,D.bumpmap,D.normalmap,D.displacementmap,D.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Le([D.points,D.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Le([D.common,D.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Le([D.common,D.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Le([D.common,D.bumpmap,D.normalmap,D.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Le([D.sprite,D.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Le([D.common,D.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Le([D.lights,D.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};go.physical={uniforms:Le([go.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var en=(1+Math.sqrt(5))/2,wn=1/en,V0=[new E(-en,wn,0),new E(en,wn,0),new E(-wn,0,en),new E(wn,0,en),new E(0,en,-wn),new E(0,en,wn),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];var H0=new Float32Array(16),G0=new Float32Array(9),W0=new Float32Array(4);var X0={[$s]:Ks,[Qs]:tr,[js]:nr,[On]:er,[Ks]:$s,[tr]:Qs,[nr]:js,[er]:On};var gt={M:{local:[-.04462028294801712,-.003953742794692516,-5966066751739163e-24,-327132824952045e-27,-3146348319660319e-22,.11343982070684433,.99354487657547,.9999998807907104,.9999998807907104,1],matrix:[15437974454357573e-24,.011258482933044434,-.9999367594718933,.8534073233604431,14027805264049675e-22,-.9999366402626038,-.011258481070399284,.020573949441313744,-1,-14025176824361552e-22,-31230364072598604e-24,7150254077714635e-23,0,0,0,1]},F:{local:[-.03881515562534332,-.003953742794692516,-59661395823695784e-25,-1635959976428042e-28,-21827025875609252e-23,.07869631797075272,.9968986511230469,1,1,1],matrix:[22398818089186534e-23,.15031321346759796,-.9886385202407837,.8561133146286011,13004143966099946e-22,-.9886385798454285,-.15031319856643677,.1369534581899643,-1,-12519710708147613e-22,-4169124565578386e-22,39349049529846525e-23,0,0,0,1]}};var je={Head:[2183231598,96688289],Right_Finger41:[2375166188,2927901727],Left_Finger42:[2485661007,220298485],Spine1:[2753558450,3243880305],RightArm:[2903182861,92030410],RightHand:[2927901727,1507255706],LeftLeg:[2989321275,4009306173],LeftToe:[3036223317,3950274865],Left_Weapon:[3097930275,1892485702],LeftForeArm:[3165100090,1604555488],Spine:[3243880305,1529948125],Left_Finger22:[3262286537,1534843763],Right_Finger31:[3268656683,2927901727],LeftClav:[3677713299,2753558450],Left_Finger32:[3681139592,1113647666],Right_Finger21:[3687354218,2927901727],Left_Finger12:[3915372810,1884719280],Right_Finger01:[3925798376,2927901727],Left_Spine_Backpack:[3941857333,2753558450],LeftAnkle:[3950274865,2989321275],LeftLegUpper:[4009306173,1529948125],Left_Finger02:[4031047755,1766701553],Right_Finger11:[4041596073,2927901727],Hips_Dummy:[4046623703,1529948125],RightAnkle:[4179478871,1082519766],RightClav:[92030410,2753558450],Neck:[96688289,2753558450],Left_Finger41:[220298485,1892485702],Right_Finger42:[345733462,2375166188],Right_Spine_Weapon:[640639971,2753558450],RightLegUpper:[952826536,1529948125],RightLeg:[1082519766,952826536],Left_Finger31:[1113647666,1892485702],Right_Finger22:[1120001744,3687354218],Left_Spine_Weapon:[1121682369,2753558450],RightToe:[1179749304,4179478871],RightForeArm:[1507255706,2903182861],Hips:[1529948125,2018908708],Left_Finger21:[1534843763,1892485702],Right_Finger32:[1541074833,3268656683],Right_Weapon:[1574426499,2927901727],LeftArm:[1604555488,3677713299],Left_Finger01:[1766701553,1892485702],Right_Finger12:[1777110291,4041596073],Left_Finger11:[1884719280,1892485702],LeftHand:[1892485702,3165100090],Right_Finger02:[1895283794,3925798376],Bip01:[2018908708,858159017]};var Ut={arm:[["arm","Chi\u1EC1u d\xE0i tay","*Arm","x"],["fore","D\xE0i c\u1EB3ng tay","*ForeArm","x"],["width","\u0110\u1ED9 d\xE0y tay","*Arm","yz"],["palm","C\u1EE1 b\xE0n tay","*Hand","xyz"],["pole","Tay c\u1ED9t","*_Finger#","w"]],shoulder:[["shoulder","\u0110\u1ED9 d\xE0i vai","*Clav","x"],["shoulderW","\u0110\u1ED9 d\xE0y vai","*Clav","yz"],["shoulderPole","Vai c\u1ED9t","*Clav","w"]],head:[["headMode","G\u1EAFn \u0111\u1EA7u","Head","!"],["head","Chi\u1EC1u d\xE0i \u0111\u1EA7u","Head","x"],["wide","Chi\u1EC1u r\u1ED9ng \u0111\u1EA7u","Head","z"],["depth","Chi\u1EC1u s\xE2u \u0111\u1EA7u","Head","y"],["neck","Chi\u1EC1u d\xE0i c\u1ED5","Neck","x"],["neckW","\u0110\u1ED9 d\xE0y c\u1ED5","Neck","yz"],["hpX","V\u1ECB tr\xED \u0111\u1EA7u X","Head","X"],["hpY","V\u1ECB tr\xED \u0111\u1EA7u Y","Head","Y"],["hpZ","V\u1ECB tr\xED \u0111\u1EA7u Z","Head","Z"],["headPole","\u0110\u1EA7u c\u1ED9t","Head","w"]],torso:[["stature","Chi\u1EC1u cao to\xE0n th\xE2n","Hips","x"],["size","K\xEDch c\u1EE1 to\xE0n th\xE2n","Bip01","xyz"],["breadth","Chi\u1EC1u r\u1ED9ng to\xE0n th\xE2n","Hips","z"],["bodyDepth","\u0110\u1ED9 d\xE0y to\xE0n th\xE2n","Hips","y"],["height","Chi\u1EC1u d\xE0i th\xE2n tr\xEAn","Spine","x"],["chest","Chi\u1EC1u r\u1ED9ng th\xE2n","Spine","z"],["thick","Chi\u1EC1u s\xE2u th\xE2n","Spine","y"]],gun:[["gunX","Chi\u1EC1u d\xE0i \xB7 X","Weapon","x"],["gunY","Chi\u1EC1u cao \xB7 Y","Weapon","y"],["gunZ","B\u1EC1 d\xE0y \xB7 Z","Weapon","z"]],leg:[["leg","Chi\u1EC1u d\xE0i ch\xE2n","*LegUpper","x"],["calf","D\xE0i c\u1EB3ng ch\xE2n","*Leg","x"],["legW","\u0110\u1ED9 d\xE0y ch\xE2n","*LegUpper","yz"],["foot","C\u1EE1 b\xE0n ch\xE2n","*Ankle","xyz"],["legPole","Ch\xE2n c\u1ED9t","*Toe","w"]]};var _o={R:"Right_Weapon",L:"Left_Weapon",BR:"Right_Spine_Weapon",BL:"Left_Spine_Weapon"},Hi={R:"Tay ph\u1EA3i",L:"Tay tr\xE1i",BR:"L\u01B0ng ph\u1EA3i",BL:"L\u01B0ng tr\xE1i"};function vo(r){for(let e of["M","F"])for(let[t,n]of Object.entries(Ut))for(let[i,s,o,a]of n)for(let c of t==="gun"?Object.keys(_o):["arm","leg","shoulder"].includes(t)?["L","R"]:[""]){let h=t==="gun"?[_o[c]]:[o].flat().map(l=>l.replace("*",c==="L"?"Left":"Right").replace("#",e==="M"?"21":"11"));r({id:e+c+i,sex:e,tab:t,side:c,key:i,names:h,axes:a,label:s})}}var qn={M:[-.04462028294801712,-.003953742794692516,-5966066751739163e-24,.236369506],F:[-.03881515562534332,-.003953742794692516,-59661395823695784e-25,.303573161]},ce=["hpX","hpY","hpZ"],et=["npX","npY","npZ"],En={M:[-.14370475709438324,-.010202114470303059,-6007416430975354e-23,6180791284598336e-29,3991768551259156e-22,-.14392010867595673,.9895893335342407],F:[-.12443061918020248,-.02135535143315792,-667748309979288e-22,1330124161855184e-28,4947232241647725e-22,-.17836859822273254,.9839637875556946]},hr=r=>new fe(...En[r].slice(3)).normalize();function Gi(r,e,t,n=1,i=[1,1,1]){let s=hr(r);if(t&&!Number.isFinite(t.q.w))throw Error("G\xF3c xoay c\u1ED5 trong t\u1EC7p kh\xE1c khung chu\u1EA9n. H\xE3y d\xF9ng b\u1EA3n c\xF3 li\xEAn k\u1EBFt \u0111\u1EA7u v\xE0 c\u1ED5 chu\u1EA9n.");let o=qn[r].slice(0,3),a=new E(...Wi(r,e)).sub(new E(...o));ne(Number.isFinite(n)&&n>=0&&n<=1,"T\u1EC9 l\u1EC7 di chuy\u1EC3n c\u1ED5 kh\xF4ng h\u1EE3p l\u1EC7.");let c=a.clone().multiplyScalar(n).applyQuaternion(s).add(new E(...En[r].slice(0,3)));return{pivot:o.map((l,u)=>n===1?l:(ne(Number.isFinite(i[u])&&Math.abs(i[u])>=1e-4,"H\xE3y t\u0103ng k\xEDch th\u01B0\u1EDBc c\u1ED5 tr\u01B0\u1EDBc khi di chuy\u1EC3n \u0111\u1EA7u."),Math.fround(l+a.getComponent(u)*(1-n)/i[u]))),neck:c.toArray().map(Math.fround)}}function xo(r,e){let t=et.map(n=>e(n));return t.every(Number.isFinite)?new E(...t).sub(new E(...En[r].slice(0,3))).applyQuaternion(hr(r).invert()).toArray():[0,0,0]}function yo(r,e){let[t,n,i,s]=qn[r],o=Math.sqrt(1-s*s),[a,c,h]=xo(r,e);return{drop:(a*o+c*s)/.009,front:(-a*s+c*o)/.009,shift:h/.009}}function tn(r,e){let[t,n,i,s]=qn[r],o=Math.sqrt(1-s*s),a=e("headMode")===3,c=a?[0,0,0]:xo(r,e),h=a?1:e("neck")??1,l=a?1:e("neckW")??1,u=((e("hpX")-t)*h+c[0])/.009,d=((e("hpY")-n)*l+c[1])/.009,p=f=>Math.round(f*1e3)/1e3||0;return{drop:p(u*o+d*s),front:p(-u*s+d*o),shift:p(((e("hpZ")-i)*l+c[2])/.009)}}function Wi(r,{drop:e,front:t,shift:n}){let[i,s,o,a]=qn[r],c=Math.sqrt(1-a*a);return[i+.009*(c*e-a*t),s+.009*(a*e+c*t),o+.009*n].map(Math.fround)}var Q0=Math.fround(.001),Yn={head:["head","wide","depth"],arm:["arm","width"],leg:["leg","legW"]},Ft={arm:"pole",leg:"legPole",shoulder:"shoulderPole",head:"headPole"};function Nt(r,e,t=""){return r==="head"&&e("headMode")===2||Yn[r].every(n=>Math.abs(e(n,t))<=.002)}function Xi(){let r={};for(let e of["M","F"])r[e+"pitch"]={id:e+"pitch",sex:e,tab:"head",key:"pitch",side:"",base:0,targets:[]};for(let e of["M","F"])et.forEach((t,n)=>{let i=e+t;r[i]={id:i,sex:e,tab:"head",key:t,side:"",base:En[e][n],targets:[]}});return vo(e=>r[e.id]={...e,base:ce.includes(e.key)?qn[e.sex][ce.indexOf(e.key)]:1,targets:[]}),r}var Nh="Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c c\u1EA5u tr\xFAc x\u01B0\u01A1ng. H\xE3y ch\u1ECDn assetindexer UnityFS c\xF3 d\u1EEF li\u1EC7u UMA ch\u01B0a n\xE9n nh\u01B0 t\u1EC7p m\u1EABu.",ne=(r,e=Nh)=>{if(!r)throw Error(e)},nn=["handPosX","handPosY","handPosZ"],Oh={ML:[-.05334024131298065,-.0035147094167768955,-.0007634329376742244],FL:[-.05334022268652916,-.0035147476010024548,-.0007634067442268133],MR:[-.053340282291173935,-.0035147094167768955,.0007632470224052668],FR:[-.05334030091762543,-.0035146712325513363,.0007632446358911693]};function Bh(r,e,t,n){let i={};for(let s of["L","R"]){let o=s==="L",a=o?"Left":"Right",c=r+s,[h,l]=je[a+"_Weapon"],u=e.filter(S=>S.parent!==l||!t.has(l)||S.hash!==h&&(t.has(h)||S.name!=="bone_"+a+"_Weapon")?!1:n(S,0,3).every(y=>Number.isFinite(y)&&Math.abs(y)<100));if(u.length!==1)continue;let d=u[0],p=new Set,f=new pe,m=t.get(d.parent),g=!0;for(;m;){if(p.has(m.hash)){g=!1;break}p.add(m.hash);let S=new fe(...n(m,3,4)),y=new E(...n(m,7,3));if(y.x===0||y.y===0||y.z===0||Math.abs(S.length()-1)>.005){g=!1;break}if(f.premultiply(new pe().compose(new E,S.normalize(),y)),m.hash===je.Bip01[0])break;m=t.get(m.parent)}g=g&&m?.hash===je.Bip01[0];let _=new Y().set(1,0,0,0,0,1,0,-1,0).multiply(new Y().setFromMatrix4(f)),b=Math.max(..._.elements.map(Math.abs)),T=_.determinant(),v=!g||!Number.isFinite(T)||Math.abs(T)<=Math.max(1e-24,1e-12*b**3);v&&_.identity(),i[s]={b:d,frame:_,rawOnly:v,inverse:_.clone().invert(),ref:Oh[c],renamed:d.name!=="bone_"+a+"_Weapon"}}return i}function qi(r,e,t){return new E().fromArray(e).sub(new E().fromArray(t)).applyMatrix3(r.frame).toArray()}function ur(r,e,t){return new E().fromArray(e).applyMatrix3(r.inverse).add(new E().fromArray(t)).toArray().map(Math.fround)}function Ie(r){let e=new DataView(r),t=new Uint8Array(r),n=f=>e.getUint32(f,!0),i=f=>e.getFloat32(f,!0),s=(f,m)=>String.fromCharCode(...t.subarray(f,f+m));ne(t.length>=256&&s(0,8)==="UnityFS\0","T\u1EC7p n\xE0y kh\xF4ng ph\u1EA3i assetindexer d\u1EA1ng UnityFS.");let o=12;for(let f=0;f<2;f++){for(;o<128&&t[o]!==0;)o++;ne(o<128),o++}let a=e.getUint32(o+4);ne(e.getUint32(o)===0&&a<=t.length&&a>o+20,"K\xEDch th\u01B0\u1EDBc t\u1EC7p UnityFS kh\xF4ng kh\u1EDBp. H\xE3y th\u1EED b\u1EA3n t\u1EA3i \u0111\u1EA7y \u0111\u1EE7.");let c=f=>{let m=-1,g=-1;for(;(m=t.indexOf(f.charCodeAt(0),m+1))!==-1&&m+f.length<=a;)s(m,f.length)!==f||m<4||n(m-4)!==f.length||(ne(g===-1,"T\u1EC7p c\xF3 nhi\u1EC1u b\u1ED9 x\u01B0\u01A1ng c\xF9ng t\xEAn. Kh\xF4ng th\u1EC3 x\xE1c \u0111\u1ECBnh \u0111\xFAng m\u1EE5c \u0111\u1EC3 s\u1EEDa."),g=m);return g},h={};function l(f){let m=f==="M"?"BaseBoneMale":"BaseBoneFemale",g=c(m+"_Mesh"),_=R=>g+4*Math.ceil((R-g)/4);ne(g>=4&&n(g-4)===m.length+5,"Thi\u1EBFu "+m+"_Mesh. Ch\u1ECDn t\u1EC7p assetindexer UMA c\xF3 d\u1EEF li\u1EC7u x\u01B0\u01A1ng ch\u01B0a n\xE9n.");let b=_(g+m.length+5);ne(n(b)===m.length&&s(b+4,m.length)===m),b=_(b+4+m.length),ne(n(b)===0&&n(b+4)===0);let T=n(b+8),v=b+12;ne(T>10&&T<400&&v+T*64<t.length);let S=v+T*64;for(;S<v+T*64+256&&n(S)===0;)S+=4;let y=n(S);ne(y>=T&&y<=400);let x=new Map,w=[];b=S+4;for(let R=0;R<y;R++){let z=n(b+40);ne(z>=1&&z<=128);let K=s(b+44,z).replace(/\0+$/,"");/^[\w .-]+$/.test(K)||(K="(\u0111\xE3 \u0111\u1ED5i t\xEAn)");let J=_(b+44+z),W={name:K,offset:b,len:z,end:J,hash:n(J),parent:n(J+4)};ne(!x.has(W.hash));for(let he=0;he<10;he++)ne(Number.isFinite(i(b+4*he)));w.push(W),x.set(W.hash,W),b=J+8}ne(b+12+4*T<=a&&n(b)===y&&n(b+8)===T);for(let R=0;R<T;R++){let z=x.get(n(b+12+4*R));ne(z&&!z.bind),z.bind=v+64*R+60,ne([4,8,12].every(K=>Number.isFinite(i(z.bind-K))))}let A=x.get(2183231598),P=x.get(96688289),I=x.get(2753558450);ne(A&&P&&I&&P.parent===I.hash&&I.parent===je.Spine[0]&&x.has(I.parent));let L=P.name==="bone_Head"&&I.name==="bone_"&&A.parent===P.hash,B=A.parent===I.hash;ne(B||A.parent===P.hash,"Li\xEAn k\u1EBFt \u0111\u1EA7u \u0111\xE3 thay \u0111\u1ED5i. T\u1EC7p c\u1EA7n c\xF3 \u0111\u1EA7u n\u1ED1i v\u1EDBi c\u1ED5 ho\u1EB7c th\xE2n tr\xEAn.");let k=P.len===9&&I.len===11&&(L||P.name==="bone_Neck"&&I.name==="bone_Spine1"),Z=L?-1:1,$=(R,z,K)=>Array.from({length:K},(J,W)=>i(R.offset+(W+z)*4)),q=new fe(...$(P,3,4));q.w*=Z;let G=new fe(...$(A,3,4)),H=Math.abs(q.length()-1)<.01&&Math.abs(G.length()-1)<.01;q.normalize();let re=new E(...En[f].slice(0,3)),ie=new E(...$(A,0,3));B&&ie.sub(re).applyQuaternion(q.clone().invert());let C=x.get(3941857333),U=C?.name==="bone_Head"&&C.parent===I.hash?C:null,F=w.filter(R=>R.name==="bone_Head").length,N=P.name==="bone_Hips"||x.get(je.Hips[0])?.name==="bone_Neck",V=h[f]={swapped:N,bones:w,canCut:k,canAttach:H,hands:Bh(f,w,x,$),aux:U,named:F,head:A,neck:P,chest:I,q,origin:re,attitude:G,pos:ie.toArray().map(Math.fround),mode:L?2:B?3:1};return R=>{if(R==="Head")return A;if(R==="Neck")return P;let z=R==="Bip01"?R:"bone_"+R,[K,J]=je[R]||[],W=w.filter(de=>de.name===z),j=x.get(K)||(W.length===1?W[0]:null);if(R.endsWith("_Weapon")){if(!j||j.parent!==J||!x.has(J))return null}else ne(j&&(j.name===z||j.parent===J),"Kh\xF4ng x\xE1c \u0111\u1ECBnh \u0111\u01B0\u1EE3c x\u01B0\u01A1ng "+R+".");return j}}let u={M:l("M"),F:l("F")},d={},p=new Set;vo(f=>{let m=[],g=h[f.sex];if(f.key==="headMode"){d[f.id]={...f,profile:g,targets:m,base:g.mode};return}for(let T of f.names){let v=u[f.sex](T);if(!v&&f.tab==="gun")return;for(let S of f.axes){let y=ce.includes(f.key),x=S==="w"?v.bind:v.offset+(y?0:28)+4*"xyz".indexOf(S.toLowerCase());ne(x>0&&x+4<=t.length&&!p.has(x)),p.add(x);let w=i(x);ne(Number.isFinite(w)&&(!y||Math.abs(w)<100),"V\u1ECB tr\xED \u0111\u1EA7u n\u1EB1m ngo\xE0i ph\u1EA1m vi h\u1ED7 tr\u1EE3."),m.push({at:x,orig:w,name:v.name,axis:S==="w"?"m33":(y?"V\u1ECB tr\xED ":"T\u1EC9 l\u1EC7 ")+S.toUpperCase()})}}let _=ce.includes(f.key)?g.pos[ce.indexOf(f.key)]:g.mode===2&&fr(f.key)?Math.abs(m[0].orig):m[0].orig,b=!ce.includes(f.key)&&Math.abs(_-1)<1e-5?1:_;d[f.id]={...f,targets:m,base:b}});for(let f of["M","F"]){et.forEach((b,T)=>{let v=f+b,S=h[f].neck,y=S.offset+T*4,x="XYZ"[T],w=i(y);ne(!p.has(y)&&Number.isFinite(w)&&Math.abs(w)<100),p.add(y),d[v]={id:v,key:b,sex:f,tab:"head",side:"",label:"V\u1ECB tr\xED c\u1ED5 "+x,rawPos:!0,base:w,targets:[{at:y,orig:w,name:S.name,axis:"V\u1ECB tr\xED "+x}]}});for(let[b,T]of Object.entries(h[f].hands))nn.forEach((v,S)=>{let y=f+b+v,x=T.b.offset+S*4,w="XYZ"[S],A=i(x);ne(!p.has(x)&&Number.isFinite(A)),p.add(x),d[y]={id:y,sex:f,tab:"gun",side:b,key:v,handPos:!0,rawPos:!0,base:A,label:"AIM \xB7 V\u1ECB tr\xED "+w,targets:[{at:x,orig:A,name:T.b.name,axis:"V\u1ECB tr\xED "+w}]}});let m=h[f],g=m.attitude.clone();m.mode===3&&g.premultiply(m.q.clone().invert()),d[f+"pitch"]={id:f+"pitch",key:"pitch",sex:f,tab:"head",side:"",label:"C\xFAi / ng\u1EA3 \u0111\u1EA7u",base:kh(f,g),targets:[]};let _=h[f].aux;if(_)for(let[b,T]of _t.entries()){let v="aux_"+T,S=f+v,y="XYZ"[b%3],x=b<3,w=_.offset+(x?0:28)+4*(b%3),A=i(w);ne(!p.has(w)&&Number.isFinite(A)),p.add(w),d[S]={id:S,sex:f,tab:"head",side:"",key:v,aux:!0,rawPos:x,base:A,label:"M\u1EE5c ph\u1EE5 \xB7 "+(x?"V\u1ECB tr\xED ":"T\u1EF7 l\u1EC7 ")+y,targets:[{at:w,orig:A,name:_.name,axis:(x?"V\u1ECB tr\xED ":"T\u1EC9 l\u1EC7 ")+y}]}}}return d}var _t=["hpX","hpY","hpZ","head","depth","wide"];var fr=r=>r==="neck"||r==="neckW";function Yi(r,e,t){let n=r.slice(0),i=new DataView(n),s=c=>t[c]??e[c].base,o=(c,h)=>{ne(h.length<=c.len);for(let l=0;l<c.len;l++)i.setUint8(c.offset+44+l,h.charCodeAt(l)||0)},a=(c,h)=>h.forEach((l,u)=>{ne(Number.isFinite(l)),i.setFloat32(c+4*u,l,!0)});for(let[c,h]of Object.entries(t)){let l=e[c];if(ne(l&&Number.isFinite(h)&&(l.rawPos||ce.includes(l.key)?Math.abs(h)<100:Math.abs(h)<=1e5)),!(l.key==="headMode"||fr(l.key)||ce.includes(l.key)))for(let u of l.targets)ne(i.getFloat32(u.at,!0)===u.orig),i.setFloat32(u.at,h,!0)}for(let c of["M","F"]){let{head:h,neck:l,chest:u,q:d,origin:p,attitude:f,mode:m,canCut:g,canAttach:_}=e[c+"headMode"].profile,b=s(c+"headMode"),T=b===2,v=b===3;ne([1,2,3].includes(b)),m===2!==T&&(ne(g,"Gi\u1EEF nguy\xEAn li\xEAn k\u1EBFt c\u1ED5 \u0111\xE3 t\xF9y ch\u1EC9nh trong t\u1EC7p n\xE0y."),o(l,T?"bone_Head":"bone_Neck"),o(u,T?"bone_":"bone_Spine1"),i.setFloat32(l.offset+24,-i.getFloat32(l.offset+24,!0),!0));for(let y of["neck","neckW"]){let x=c+y;if(!(m===2===T&&!(x in t)))for(let w of e[x].targets)i.setFloat32(w.at,(T?-1:1)*(t[x]??Math.abs(w.orig)),!0)}let S=m===3!==v;if(S){ne(_,"G\xF3c xoay \u0111\xE3 s\u1EEDa kh\xF4ng h\u1ED7 tr\u1EE3 \u0111\u1ED5i \u0111i\u1EC3m g\u1EAFn \u0111\u1EA7u."),i.setUint32(h.end+4,v?u.hash:l.hash,!0);let y=(v?d.clone():d.clone().invert()).multiply(f).normalize();a(h.offset+12,y.toArray())}if(c+"pitch"in t){let y=t[c+"pitch"];ne(Math.abs(y)<=180&&f.length()>1e-7,"G\xF3c \u0111\u1EA7u kh\xF4ng h\u1EE3p l\u1EC7.");let x=f.clone().normalize();m===3&&x.premultiply(d.clone().invert()),x.multiply(new fe().setFromAxisAngle(zh,(e[c+"pitch"].base-y)*Math.PI/180)).normalize(),v&&x.premultiply(d),a(h.offset+12,x.toArray())}if(S||v&&ce.some(y=>c+y in t)){let y=new E(...ce.map(x=>s(c+x)));v&&y.applyQuaternion(d).add(p),a(h.offset,y.toArray())}else ce.forEach((y,x)=>{c+y in t&&i.setFloat32(h.offset+x*4,t[c+y],!0)})}return n}function dr(r,e,t){let n=Ie(r),i=s=>ne(s,"Gi\xE1 tr\u1ECB \u0111\u1EA7u ho\u1EB7c t\u1EF7 l\u1EC7 sau khi ghi kh\xF4ng kh\u1EDBp.");for(let s of["M","F"]){let o=a=>t[s+a]??e[s+a].base;i(o("headMode")===n[s+"headMode"].base);for(let a of ce)o("headMode")===3?i(Math.abs(o(a)-n[s+a].base)<2e-6+Math.abs(o(a))*2e-7):i(Math.fround(o(a))===n[s+a].targets[0].orig);for(let a of _t){let c=s+"aux_"+a;e[c]&&i(n[c]?.base===Math.fround(t[c]??e[c].base))}}for(let[s,o]of Object.entries(e))o.handPos&&i(n[s]?.handPos&&n[s].base===Math.fround(t[s]??o.base));for(let[s,o]of Object.entries(t)){let a=n[s];if(i(a),a.key==="pitch"){i(Math.abs(a.base-o)<1e-4);continue}a.key==="headMode"||ce.includes(a.key)||i(a.targets.every(c=>(fr(a.key)&&n[a.sex+"headMode"].base===2?-c.orig:c.orig)===Math.fround(o)))}}var zh=new E(0,0,1);function kh(r,e){let t=new fe(...gt[r].local.slice(3,7)).normalize().invert().multiply(e.clone().normalize()),n=-360*Math.atan2(t.z,t.w)/Math.PI;return Math.fround((n+540)%360-180)}function pr(r,e,t=0,n={}){let i=Ie(r),s=Ie(e),o=new DataView(r),a=new DataView(e),c=(p,f,m,g)=>Array.from({length:g},(_,b)=>p.getFloat32(f.offset+4*(m+b),!0)),h=(p,f)=>new E(...c(p,f,0,3)),l=(p,f)=>new fe(...c(p,f,3,4)).normalize(),u=(p,f)=>new E(...c(p,f,7,3));function d(p,f){let m=h(p,f.head),g=l(p,f.head),_=u(p,f.head);if(f.head.parent===f.neck.hash){let b=l(p,f.neck),T=u(p,f.neck);m.multiply(T).applyQuaternion(b).add(h(p,f.neck)),g.premultiply(b),_.multiply(T)}return{point:m,q:g,sz:_}}for(let p of["M","F"]){let g=function(){let S=gt[p].local,y=hr(p),x=p==="M"?new E(1,1,1):new E(1.0000001192092896,1.0000001192092896,1);return{point:new E(...S.slice(0,3)).multiply(x).applyQuaternion(y).add(new E(...En[p].slice(0,3))),q:y.multiply(new fe(...S.slice(3,7)).normalize()),sz:x.multiply(new E(...S.slice(7)))}},f=i[p+"headMode"].profile,m=s[p+"headMode"].profile;if(m.mode===2)continue;let _=t||f.mode===2?g():d(o,f),b=d(a,m);if(_.point.equals(b.point)&&_.q.equals(b.q)&&_.sz.equals(b.sz))continue;let T=b.q.clone().multiply(_.q.clone().invert()).normalize(),v=b.sz.toArray().map((S,y)=>Math.abs(_.sz.getComponent(y))<1e-7?1:S/_.sz.getComponent(y));for(let S of m.bones){if(S.name!=="bone_Head"||S.hash===m.head.hash||S.parent!==m.chest.hash||![3097930275,3941857333].includes(S.hash)||t&&S.hash!==t||!t&&S.hash===m.aux?.hash&&_t.some(w=>p+"aux_"+w in n))continue;let y=h(a,S).sub(_.point).applyQuaternion(_.q.clone().invert()).multiply(new E(...v)).applyQuaternion(b.q).add(b.point),x=(w,A)=>A.forEach((P,I)=>{ne(Number.isFinite(P)&&Math.abs(P)<1e5,"Ph\u1EA7n \u0111\u1EA7u ph\u1EE5 v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n."),a.setFloat32(S.offset+4*(w+I),P,!0)});x(0,y.toArray()),!(t===3941857333&&f.aux)&&!_.q.equals(b.q)&&x(3,T.clone().multiply(new fe(...c(a,S,3,4))).toArray()),_.sz.equals(b.sz)||x(7,u(a,S).multiply(new E(...v)).toArray())}}return Ie(e),e}var Vh=["Clav","Arm","ForeArm","Hand","LegUpper","Leg","Ankle"],Hh=new Set(["Bip01","Hips","Spine","Head","Neck",...["Left","Right"].flatMap(r=>Vh.map(e=>r+e))].map(r=>je[r][0])),Mo=r=>r.slice(7).every(e=>Math.abs(e)<=.00101),De=r=>{throw new Error(r||"Kh\xF4ng \u0111\u1ED1i chi\u1EBFu \u0111\u01B0\u1EE3c l\u01B0\u1EDBi. H\xE3y d\xF9ng b\u1EA3n X\u01B0\u01A1ng ho\u1EB7c n\u1EA1p l\u1EA1i b\u1EA3n g\u1ED1c.")};function Ji(r,e,t){return Array.from({length:t},(n,i)=>r.getFloat32(e+4*i,!0))}function So(r){let e=new fe(...r.slice(3,7));return(e.length()<1e-8||r.slice(7).some(t=>Math.abs(t)<1e-6||Math.abs(t)>100))&&De(),new pe().compose(new E(...r.slice(0,3)),e.normalize(),new E(...r.slice(7)))}function Zi(r,e){let t=Ji(r,e,16);return(t.some(n=>!Number.isFinite(n))||t.slice(12,15).some(n=>Math.abs(n)>1e-6))&&De(),t[15]=1,new pe().fromArray(t).transpose()}function bo(r,e){r.elements.every((t,n)=>Number.isFinite(t)&&Number.isFinite(e.elements[n])&&Math.abs(t-e.elements[n])<=4e-5*(1+Math.abs(e.elements[n])))||De()}function wo(r,e){(!r||r.byteLength!==e.byteLength)&&De();let t=Ie(r),n=Ie(e),i=e.slice(0),s=new DataView(r),o=new DataView(e),a=new DataView(i),c=[];for(let h of["M","F"]){let l=t[h+"headMode"].profile,u=n[h+"headMode"].profile,d=u.bones,p=new Map(d.map(y=>[y.hash,y])),f=new Map(l.bones.map(y=>[y.hash,y]));(d.length!==l.bones.length||f.size!==d.length||p.size!==d.length)&&De();let m=new Map,g=new Map,_=new Set;for(let y=0;y<d.length;y++){let x=d[y],w=f.get(x.hash);(!w||!!x.bind!=!!w.bind)&&De(),x.parent!==w.parent&&![je.Head[0],3097930275,3941857333].includes(x.hash)&&De();let A=Ji(o,x.offset,10),P=Ji(s,w.offset,10),I=Hh.has(x.hash)&&!Mo(A)&&!Mo(P),L=I?P:A;if((x.parent!==w.parent||x.name!==w.name)&&I&&(x.parent!==w.parent&&L.splice(0,7,...A.slice(0,7)),x.name!==w.name&&x.hash===je.Neck[0]&&l.mode!==u.mode&&L.splice(3,7,...A.slice(3))),A.some((k,Z)=>k!==L[Z])){_.add(x.hash);for(let k=0;k<10;k++)L[k]!==A[k]&&a.setFloat32(x.offset+4*k,L[k],!0)}m.set(x.hash,L),g.set(x.hash,A)}let b=0,T=new Set,v=new Set;for(let y of d){if(!y.bind||!_.size)continue;let x=y,w=[],A=new Set;for(;x;)A.has(x.hash)&&De(),A.add(x.hash),w.unshift(x.hash),x=p.get(x.parent);if(!w.some(G=>_.has(G)))continue;for(let G of w)_.has(G)&&T.add(G);let P=w.slice(w.findIndex(G=>_.has(G))),I=G=>P.reduce((H,re)=>H.multiply(So(G.get(re))),new pe),L=I(m),B=I(g),k=y.bind-60,Z=Zi(o,k),$=B.clone().multiply(Z);Math.abs(L.determinant())<1e-12&&De();let q=L.clone().invert().multiply($).transpose().toArray();for(let G=0;G<12;G++){let H=Math.fround(q[G]);(!Number.isFinite(H)||Math.abs(H)>1e5)&&De(),a.setFloat32(k+G*4,H,!0)}a.getUint32(y.bind,!0)!==o.getUint32(y.bind,!0)&&De(),bo(L.multiply(Zi(a,k)),$),v.add(y.hash),b++}T.size!==_.size&&De("C\xF3 x\u01B0\u01A1ng \u0111\xE3 ch\u1EC9nh nh\u01B0ng thi\u1EBFu ma tr\u1EADn l\u01B0\u1EDBi con. H\xE3y xu\u1EA5t b\u1EA3n X\u01B0\u01A1ng.");let S=(y,x)=>{let w=new Map,A=new Set;function P(I){if(!x.has(I))return new pe;if(w.has(I))return w.get(I);A.has(I)&&De(),A.add(I);let L=x.get(I),B=P(L.parent).clone().multiply(So(Ji(y,L.offset,10)));return A.delete(I),w.set(I,B),B}return P};if(b){let y=S(o,p),x=S(a,p);for(let w of d){if(!w.bind)continue;let A=w.bind-60;a.getUint32(w.bind,!0)!==o.getUint32(w.bind,!0)&&De(),v.has(w.hash)&&bo(x(w.hash).clone().multiply(Zi(a,A)),y(w.hash).clone().multiply(Zi(o,A)))}}c.push((h==="M"?"Nam":"N\u1EEF")+" \xB7 "+_.size+" x\u01B0\u01A1ng \xB7 "+b+" ma tr\u1EADn")}return Ie(i),{output:i,report:c.join(`
`)}}var Ki=["M","F"],Gh=(r,e)=>r[e+"headMode"].profile.head,Eo=r=>new DataView(r),$n=(r,e,t)=>Array.from({length:t},(n,i)=>Eo(r).getFloat32(e+i*4,!0)),Jn=(r,e,t)=>t.forEach((n,i)=>Eo(r).setFloat32(e+i*4,n,!0)),st=(r,e,t=0)=>r.length===e.length&&r.every((n,i)=>Number.isFinite(n)&&Math.abs(n-e[i])<=t),Zn=r=>r.map(e=>String(+e.toPrecision(7))).join("  \xB7  "),mr=r=>new pe().fromArray(r).transpose(),Qi=r=>new pe().compose(new E(...r.slice(0,3)),new fe(...r.slice(3,7)).normalize(),new E(...r.slice(7))),Wh=()=>{throw Error("Kh\xF4ng x\xE1c minh \u0111\u01B0\u1EE3c ma tr\u1EADn \u0111\u1EA7u. H\xE3y ch\u1ECDn X\u01B0\u01A1ng ho\u1EB7c d\xF9ng l\u1EA1i t\u1EC7p g\u1ED1c.")},$i=r=>{r||Wh()};function sn(r,e,t){let n=Gh(e,t),i=Number.isInteger(n.bind)?n.bind-60:-1;return{h:n,at:i,t:$n(r,n.offset,10),b:i>=0?$n(r,i,16):[],normal:e[t+"headMode"].base===1}}function To(r,e){let t=gt[e];return r.normal&&st(r.t.slice(3,7),t.local.slice(3,7),1e-6)&&st(r.b,t.matrix)}function Ao(r,e){let t=gt[e];if(!r.normal||!st(r.t,t.local)||st(r.b,t.matrix)||!st(r.b.slice(12),[0,0,0,1]))return;let n=Qi(t.local).multiply(mr(r.b)).multiply(mr(t.matrix).invert()),i=new E,s=new fe,o=new E;n.decompose(i,s,o);let a=[...i.toArray(),...t.local.slice(3,7),...o.toArray()].map(Math.fround);if(!(!a.slice(0,3).every(c=>Math.abs(c)<2)||!a.slice(7).every(c=>c>=99e-5&&c<10.001))&&st(Qi(a).elements,n.elements,3e-6))return a.map((c,h)=>Math.abs(c-t.local[h])<3e-7?t.local[h]:c)}function Kn(r){let e=r,t=Ie(r),n={M:!1,F:!1};for(let i of Ki){let s=sn(r,t,i),o=Ao(s,i);o&&(e===r&&(e=r.slice(0)),Jn(e,s.h.offset,o),Jn(e,s.at,gt[i].matrix),n[i]=!0)}return e!==r&&(t=Ie(e)),{source:r,buffer:e,fields:t,mesh:n}}function ji(r,e,t){if(!r)return!1;let n=sn(r,e,t);return To(n,t)}function Co(r,e,t){let n=gt[t].local,i=s=>e[t+s]??r[t+s]?.base;return e[t+"pitch"]!=null||et.some(s=>e[t+s]!=null)||i("headMode")!==1||["hpX","hpY","hpZ","head","depth","wide","neck","neckW","headPole"].some((s,o)=>Math.abs(i(s)-(o<3?n[o]:1))>1e-6||e[t+s]!=null)}function Ot(r,e,t){let n=Ie(r),i=r;for(let s of Ki){if(!t[s])continue;let o=gt[s],a=sn(r,n,s);if($i(To(a,s)&&a.t.slice(0,3).every(h=>Math.abs(h)<2)&&a.t.slice(7).every(h=>h>=.001&&h<=10)),st(o.local,a.t))continue;if(i===r&&(i=r.slice(0)),e.mesh[s]&&st($n(e.buffer,a.h.offset,10),a.t))Jn(i,a.at,$n(e.source,a.at,16));else{let l=Qi(o.local).invert().multiply(Qi(a.t)).multiply(mr(o.matrix)).transpose().toArray().map(Math.fround);$i(l.every(Number.isFinite)),Jn(i,a.at,l.slice(0,12))}Jn(i,a.h.offset,o.local);let c=Ao(sn(i,n,s),s);$i(c&&st(c,a.t,4e-6))}if(i!==r){let s=Kn(i);for(let o of Ki){let a=sn(s.buffer,s.fields,o),c=sn(r,n,o);$i(st(a.t,c.t,4e-6))}}return i}function gr(r,e){let t=Kn(r),n=[];for(let i of Ki){let s=t.fields,o=sn(t.buffer,s,i),a=s[i+"headMode"].base,c=t.mesh[i]?"L\u01B0\u1EDBi":a===2?"\u0110\xE3 c\u1EAFt":a===3?"G\u1EAFn th\xE2n":"Tr\xEAn c\u1ED5";if(e){let l=new Uint8Array(r),u=new Uint8Array(e);for(let[d,p]of[[o.h.offset,40],[s[i+"headMode"].profile.neck.offset,12],[o.at,64],[o.h.end+4,4]])if(!(d<0)){for(let f=d;f<d+p;f++)if(l[f]!==u[f])throw Error("Avatar \u0111\xE3 thay \u0111\u1ED5i ph\u1EA7n \u0111\u1EA7u \u0111ang gi\u1EEF. Kh\xF4ng xu\u1EA5t t\u1EC7p.")}}let h=tn(i,l=>s[i+l].base);n.push((i==="M"?"Nam":"N\u1EEF")+" \xB7 "+c,"H\u1EA1 / tr\u01B0\u1EDBc / tr\xE1i (%)   "+Zn([h.drop,h.front,h.shift]),"C\u1ED5 XYZ   "+Zn($n(t.buffer,s[i+"headMode"].profile.neck.offset,3)),"\u0110\u1EA7u XYZ   "+Zn(o.t.slice(0,3)),"C\xFAi (+) / ng\u1EA3 (\u2212)   "+Number(s[i+"pitch"].base.toFixed(3))+"\xB0","Xoay XYZW   "+Zn(o.t.slice(3,7)),"T\u1EC9 l\u1EC7 XYZ   "+Zn(o.t.slice(7)))}return n.join(`
`)}var Qn=new E;function Xe(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),c=Math.PI/4;Qn.copy(e),Qn[n]=0,Qn.normalize();let h=.5*o/(o+a),l=1-Qn.angleTo(r)/c;return Math.sign(Qn[t])===1?l*h:a/(o+a)+h+h*(1-l)}var es=class extends Hn{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new E,c=new E,h=new E(e,t,n).divideScalar(2).subScalar(s),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=l.length/6,f=new E,m=.5/i;for(let g=0,_=0;g<l.length;g+=3,_+=2)switch(a.fromArray(l,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),l[g+0]=h.x*Math.sign(a.x)+c.x*s,l[g+1]=h.y*Math.sign(a.y)+c.y*s,l[g+2]=h.z*Math.sign(a.z)+c.z*s,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:f.set(1,0,0),d[_+0]=Xe(f,c,"z","y",s,n),d[_+1]=1-Xe(f,c,"y","z",s,t);break;case 1:f.set(-1,0,0),d[_+0]=1-Xe(f,c,"z","y",s,n),d[_+1]=1-Xe(f,c,"y","z",s,t);break;case 2:f.set(0,1,0),d[_+0]=1-Xe(f,c,"x","z",s,e),d[_+1]=Xe(f,c,"z","x",s,n);break;case 3:f.set(0,-1,0),d[_+0]=1-Xe(f,c,"x","z",s,e),d[_+1]=1-Xe(f,c,"z","x",s,n);break;case 4:f.set(0,0,1),d[_+0]=1-Xe(f,c,"x","y",s,e),d[_+1]=1-Xe(f,c,"y","x",s,t);break;case 5:f.set(0,0,-1),d[_+0]=Xe(f,c,"x","y",s,e),d[_+1]=1-Xe(f,c,"y","x",s,t);break}}};var ge=(r,e,t=0,n=0,i=0)=>{let s=new Sn;return s.name=e,r.add(s),s.position.set(t,n,i),s};function Bt(r,e,t,n=0,i=0,s=0){let o=new Vn(e,t);return o.position.set(n,i,s),r.add(o),o}var Xh=new Gn(1,28,18);function qh(r,e,t,n,i,s,o,a){let c=Bt(r,Xh,e,t,n,i);return c.scale.set(s,o,a),c}function Yh(r,e,t,n,i,s,o,a,c=.015){return Bt(r,new es(s,o,a,2,c),e,t,n,i)}function Zh(r,e,t,n,i,s,o,a=!1){let c=Bt(r,new Pt(s,s,o,32),e,t,n,i);return a?c.rotation.z=Math.PI/2:c.rotation.x=Math.PI/2,c}function Ro(r=!1){let e=new Sn;e.name=r?"Infinity F":"Infinity M";let t=(C,U)=>Object.assign(new Wn({color:U,metalness:.06,roughness:.6}),{name:C}),n=t("Frost",14807807),i=t("Focus",8711647),s=t("Signal",5801375),o=t("Signal",1215377),a=t("Signal",5633225),c=t("Ink",2836060),h=c,l=c,u=c,d={},p={},f={},m={},g={},_={},b=[],T=ge(e,"Figure"),v=ge(T,"Hips"),S=ge(v,"Spine"),y=ge(S,"Neck",0,2.41),x=ge(y,"Head",0,.378),w=ge(x,"Cranium"),A=r?.87:1,P=r?1.08:1;function I(C,U,F=""){return C.userData={part:U,side:F},C}I(v,"torso"),I(S,"torso"),I(x,"head"),I(y,"head");function L(C,U,F=24,N=2,V=null,R=!0){let z=[],K=[],J=[],W=(Q,Ue)=>U[Math.max(0,Math.min(U.length-1,Q))][Ue]??0,he=(Q,Ue,ke)=>{let at=W(Q-1,ke),nt=W(Q,ke),bt=W(Q+1,ke),Xt=W(Q+2,ke);return nt+.5*Ue*(bt-at+Ue*(2*at-5*nt+4*bt-Xt+Ue*(3*(nt-bt)+Xt-at)))},j=(U.length-1)*N,de=Math.max(1,Math.round(F/24));for(let Q=0;Q<=j;Q++){let Ue=Math.floor(Q/N),ke=Q/N-Ue,[at,nt,bt,Xt,qt]=[0,1,2,3,4].map(wt=>he(Ue,ke,wt));for(let wt=0;wt<F;wt++){let Br=wt*2*Math.PI/F,zr=Math.sin(Br),kr=Math.cos(Br),ds=[qt+Math.max(.002,nt)*zr,at,Xt+Math.max(.002,bt)*kr];V&&(ds=V(...ds,zr,kr)),z.push(...ds);let an=Q*F+wt,si=Q*F+(wt+1)%F;Q>0&&K.push(an-F,si-F,an,an,si-F,si),Q%N===0&&J.push(an,si),Q>0&&wt%de===0&&J.push(an-F,an)}}for(let Q=1;Q<F-1;Q++)K.push(0,Q+1,Q,j*F,j*F+Q,j*F+Q+1);let be=new it;be.setAttribute("position",new Re(z,3)),be.setIndex(K),be.computeVertexNormals();let O=Bt(C,be,n),le=C;for(;le&&!le.userData.part;)le=le.parent;let Ze={...le.userData};if(O.userData=Ze,b.push(O),R){let Q=new it,Ue=be.attributes.normal.array;Q.setAttribute("position",new Re(z.map((at,nt)=>at+Ue[nt]*.0038),3)),Q.setAttribute("normal",be.attributes.normal),Q.setIndex(J),Q.userData.lines=!0;let ke=Bt(C,Q,s);ke.name="Topology",ke.userData=Ze,b.push(ke)}return O}let B=(C,U)=>Math.exp(-C*C/(U*U)),k=(C,U,F,N,V,R,z,K=16,J=8,W=!0)=>{let he=Array.from({length:J+1},(de,be)=>{let O=(be/J-.5)*Math.PI;return[R*Math.sin(O),V*Math.cos(O),z*Math.cos(O)]}),j=ge(C,"Joint",U,F,N);return L(j,he,K,1,null,W),j};w.scale.setScalar(r?.96:1),L(w,[[-.026,.045,.075,.233],[.01,.147,.17,.184],[.07,.225,.246,.106],[.127,.273,.303,.059],[.19,.299,.337,.031],[.25,.313,.362,.012],[.32,.335,.389,-.002],[.39,.35,.402,-.018],[.46,.356,.408,-.033],[.526,.359,.42,-.04],[.6,.36,.422,-.047],[.678,.354,.413,-.055],[.75,.331,.387,-.063],[.827,.286,.348,-.065],[.89,.22,.274,-.06],[.94,.133,.17,-.049],[.968,.018,.028,-.04]],48,3,(C,U,F,N,V)=>{let R=(he,j,de,be)=>B(C-he,de)*B(U-j,be),z=R(.145,.445,.085,.058)+R(-.145,.445,.085,.058),K=.08*R(0,.39,.05,.128)+.075*R(0,.306,.067,.046),J=.024*R(0,.195,.126,.02)+.026*R(0,.158,.128,.023)-.014*R(0,.177,.128,.01),W=K+J-.042*z+.029*B(U-.53,.038)+.016*B(U-.346,.046);return[C,U,F+W*Math.max(V,0)**3]});for(let C of[-1,1])k(w,C*.353,.349,-.053,.048,.108,.065,10,6);L(y,[[-.24,.285,.256,-.045],[-.1,.243,.234,-.036],[.02,.215,.216,-.012],[.145,.19,.205],[.29,.181,.193],[.4,.19,.195],[.53,.207,.207]],20);let Z=r?.518:.635;L(S,[[.04,.755*P,.479,-.043],[.18,.744*P,.452,-.024],[.325,.694*P,.416],[.49,.653*P,.407,.017],[.65,Z+.048,.394,.018],[.81,Z,.371,.014],[.98,Z+.01,.376,.002],[1.14,.695*A,.4,-.017],[1.32,.78*A,.424,-.031],[1.5,.856*A,.453,-.036],[1.68,.897*A,.485,-.028],[1.84,.918*A,.485,-.027],[2,.928*A,.449,-.041],[2.13,.965*A,.386,-.047],[2.229,.883*A,.343,-.056],[2.305,.668*A,.301,-.067],[2.364,.46*A,.272,-.06],[2.447,.275,.242,-.023],[2.51,.213,.208]],40,2,(C,U,F,N,V)=>{let R=(r?.033:.041)*B(U-1.826,.21)*B(Math.abs(C)-.39,.31),z=.026*B(C,.072)*B(U-1.4,.95);return[C,U,F+Math.max(0,V)*(R-z)+Math.min(0,V)*-z]}),L(v,[[-.452,.24,.182],[-.386,.495,.292],[-.24,.672*P,.406,-.033],[-.11,.736*P,.462,-.048],[.04,.755*P,.479,-.043],[.085,.684*P,.423,-.047]],32);for(let C of["L","R"]){let U=C==="L"?1:-1,F=I(ge(S,C+" upper arm",U*.974,2.016,-.011),"arm",C),N=ge(F,C+" forearm",0,-1.3,0),V=ge(N,C+" hand",0,-1.145,0);p[C]={arm:F,fore:N,hand:V};let R=g[C]=I(ge(S,C+" clavicle",U*.455*A,2.06,-.016),"shoulder",C);k(R,U*.346,.022,0,.426,.217,.31,18);let z=I(ge(S,C+" deltoid"),"shoulder",C);_[C]=k(z,0,-.047,-.005,.293,.333,.324,20,10),L(F,[[-1.425,.09,.113],[-1.355,.176,.178],[-1.266,.194,.198],[-1.13,.184,.212],[-.977,.204,.244,.013],[-.816,.23,.267,.018],[-.652,.252,.27],[-.49,.249,.258,-.016],[-.351,.248,.261,-.018],[-.202,.274,.297,-.014],[-.05,.282,.3],[.125,.224,.236],[.204,.122,.138]],18),L(N,[[-1.212,.113,.128],[-1.115,.12,.15],[-.991,.12,.151],[-.861,.133,.155],[-.708,.15,.17],[-.56,.172,.203,.012],[-.412,.206,.23,.016],[-.274,.222,.226,.012],[-.13,.21,.209],[.018,.183,.184],[.115,.103,.111]],16),L(V,[[-.43,.067,.148,.011],[-.367,.084,.192,.008],[-.261,.097,.196],[-.162,.107,.18],[-.051,.111,.151],[.061,.102,.132]],14);for(let de=0;de<4;de++){let be=[.276,.342,.37,.337][de],O=ge(V,C+" finger "+de,0,-.373,(de-1.5)*.094+.012);O.rotation.z=-U*(.123-.017*de),O.rotation.x=(1.5-de)*.046,L(O,[[-be,.01,.01,0,-U*.051],[-be*.93,.036,.035,0,-U*.039],[-be*.69,.04,.039,0,-U*.017],[-be*.43,.042,.041,0,-U*.004],[-be*.18,.045,.041],[.033,.047,.047]],8,1,null,!1)}let K=ge(V,C+" thumb",-U*.038,-.088,.123);K.rotation.x=-.44,K.rotation.z=-U*.27,L(K,[[-.338,.016,.017],[-.302,.047,.043],[-.212,.05,.052],[-.105,.061,.06],[0,.063,.058]],10,2,null,!1),f[C]=ge(V,"Marker",0,-.703,0);let J=I(ge(v,C+" thigh",U*.376*P,-.075,0),"leg",C),W=ge(J,C+" shin",0,-1.84),he=ge(W,C+" foot",0,-1.82);J.rotation.z=U*.054,W.rotation.z=-U*.032,he.rotation.z=-U*.022,he.rotation.y=U*.12,d[C]={thigh:J,shin:W,foot:he},L(J,[[-1.955,.134,.164],[-1.884,.215,.23,.025],[-1.775,.239,.264,.035],[-1.62,.244,.264,.026],[-1.46,.263,.286,.02],[-1.28,.294,.335,.005],[-1.1,.318,.377],[-.91,.355,.41],[-.72,.384,.438],[-.53,.401,.462,-.022],[-.34,.405,.478,-.03],[-.175,.399,.46,-.035],[0,.363,.41,-.032],[.136,.274,.31]],22),L(W,[[-1.922,.126,.164],[-1.79,.152,.176],[-1.61,.134,.167,-.015],[-1.43,.152,.184,-.021],[-1.246,.179,.206,-.042],[-1.063,.205,.235,-.056],[-.886,.237,.267,-.067],[-.7,.263,.29,-.071],[-.508,.268,.287,-.064],[-.361,.249,.269,-.037],[-.221,.224,.24,-.011],[-.097,.223,.242,.023],[.006,.221,.242,.034],[.126,.163,.196,.028]],18),L(he,[[-.383,.184,.421,.19],[-.359,.218,.481,.21],[-.298,.232,.52,.237],[-.236,.223,.508,.223],[-.183,.209,.393,.139],[-.124,.174,.288,.047],[-.042,.151,.223,-.01],[.051,.141,.176],[.13,.123,.148]],18,2);let j=I(ge(e,C+" signal"),"arm",C);Bt(j,new Pt(.012,.024,1,10),a,0,.5),m[C]=j}function $(C){let U=I(ge(e,"Prop "+C),"gun",C),F=ge(U,"Housing",0,.34,.01),N=(R,z,K,J,W,he,j,de=.024)=>Yh(F,R,z,K,J,W,he,j,de),V=(R,z,K,J,W)=>Zh(F,R,z,K,0,J,W,!0);N(c,-.025,0,0,1.29,.371,.283,.062),N(l,.134,.209,0,1.44,.08,.187,.012),N(h,.459,.151,0,.997,.111,.21),N(n,-.757,.012,0,.61,.224,.204,.065),N(c,-1.002,-.101,0,.259,.439,.256,.049).rotation.z=.15,N(h,-1.127,-.09,0,.069,.494,.264).rotation.z=.15,N(h,-.02,-.337,0,.189,.451,.164,.045).rotation.z=-.221,N(i,-.078,-.548,0,.215,.058,.182),N(l,.405,-.302,0,.238,.333,.198,.044).rotation.z=.176,N(c,.434,-.445,0,.259,.133,.224),N(i,.437,-.493,0,.261,.029,.228),V(h,1.057,.014,.128,1.121),N(n,.943,.015,0,.882,.272,.26,.051),V(l,1.475,.014,.097,.443),V(i,1.548,.014,.141,.099),V(c,1.728,.014,.164,.309),V(l,1.885,.014,.153,.046),V(h,1.913,.014,.112,.023),V(a,1.932,.014,.072,.018),N(c,-.13,.281,0,.412,.149,.149),V(c,-.124,.405,.124,.569);for(let R of[-1,1]){V(l,-.126+R*.243,.405,.143,.128),V(u,-.126+R*.312,.405,.109,.021),N(i,-.014,.011,R*.144,1.041,.251,.042,.031),N(h,-.111,.008,R*.172,.649,.141,.029),N(a,-.122,.009,R*.195,.443,.041,.026,.009),N(c,-.742,.016,R*.105,.281,.059,.019);for(let z=0;z<5;z++)N(c,.706+z*.116,.022,R*.132,.051,.165,.015,.006).rotation.z=-.235}return U}let q={},G={};function H(C,U,F,N,V,R){let z=C+U;if(!(F>1)){G[z]&&(G[z].visible=!1);return}if(!G[z]){let J=G[z]=I(ge(e,"Column "+z),C,U),W=C==="head"?.052:.035;Bt(J,new Pt(W*.55,W,1,12),i,0,.5),Bt(J,new Pt(W*.22,W*.32,1,10),a,0,.5,W*.86),qh(J,a,0,1,0,W*.75,.005,W*.75)}let K=G[z];K.visible=!0,K.position.copy(N.localToWorld(new E(...V))),K.scale.set(T.scale.x,T.scale.y*2.8*Math.log10(F),T.scale.z),K.rotation.z=R}function re(C,U){for(let F of["R","L","BR","BL"]){if(!(U.includes(F)&&(F.length>1||p[F].arm.visible))){q[F]&&(q[F].visible=!1);continue}let V=q[F]??=$(F);V.visible=!0;let R=F.endsWith("L")?1:-1,z=C("gunX",F),K=C("gunY",F),J=C("gunZ",F);V.scale.set(z,K,J).multiplyScalar(T.scale.y),F.length===1?(p[F].hand.localToWorld(V.position.set(0,-.309,.118)),V.rotation.set(.06,R===1?-.205:Math.PI+.205,-.87,"YXZ")):(S.localToWorld(V.position.set(R*.545,1.415,-.755)),V.rotation.set(0,R===1?0:Math.PI,1.175,"YXZ"))}}function ie(C,U,F,N=[],V=!1){let R=(O,le="")=>ar.clamp(C(O,le),.1,10);T.scale.setScalar(R("size")),v.scale.set(R("breadth"),R("stature"),R("bodyDepth")),S.scale.set(R("chest"),R("height"),R("thick")),y.scale.set(R("neckW"),R("neck"),R("neckW")),x.scale.set(R("wide"),R("head"),R("depth"));let{drop:z,front:K,shift:J}=tn(r?"F":"M",C),W=C("headMode")===3,he=W?S:y;x.parent!==he&&he.add(x);let j=yo(r?"F":"M",C);y.position.set(j.shift*.08,2.41-j.drop*.08,j.front*.08),W?x.position.set(J*.08,2.788-z*.08,K*.08):x.position.set((J-j.shift)*.08/y.scale.x,.378-(z-j.drop)*.08/y.scale.y,(K-j.front)*.08/y.scale.z),x.rotation.x=(C("pitch")||0)*Math.PI/180,x.visible=!Nt("head",C);for(let O of y.children)O!==x&&(O.visible=x.visible&&(!W||Math.abs(z-j.drop)<5));for(let O of["L","R"]){let{arm:le,fore:Ze,hand:Q}=p[O],{thigh:Ue,shin:ke,foot:at}=d[O],nt=O==="L"?1:-1;le.visible=!Nt("arm",C,O),Ue.visible=!Nt("leg",C,O),g[O].visible=le.visible||C("shoulderPole",O)>1,le.rotation.z=nt*(V?Math.PI/2:.124),le.rotation.x=V?0:.04,Ze.rotation.x=V?0:-.164,Q.rotation.x=V?0:.088,le.position.x=nt*A*(.582+.406*R("shoulder",O)),g[O].scale.set(A*R("shoulder",O),R("shoulderW",O),R("shoulderW",O)),_[O].scale.set(1,R("shoulderW",O),R("shoulderW",O));let bt=R("width",O)*(r?.88:1),Xt=R("legW",O)*(r?1.015:1);le.scale.set(bt,R("arm",O)*(r?.96:1),bt);let qt=_[O].parent;qt.visible=g[O].visible,qt.position.copy(le.position),qt.quaternion.copy(le.quaternion),le.visible?qt.scale.copy(le.scale):qt.scale.setScalar(r?.87:1),Ze.scale.y=R("fore",O),Q.scale.setScalar(R("palm",O)),Ue.scale.set(Xt,R("leg",O)*(r?1.055:1),Xt),ke.scale.y=R("calf",O),at.scale.setScalar(R("foot",O))}for(let O of b){let{part:le,side:Ze}=O.userData,Q=(le===U||le==="shoulder"&&U==="arm")&&(!Ze||F==="B"||Ze===F);O.material=O.geometry.userData.lines?Q?o:s:Q?i:n}v.position.y=0,v.updateWorldMatrix(!0,!0);let de=["L","R"].filter(O=>d[O].thigh.visible),be=de.length?Math.min(...de.map(O=>d[O].foot.localToWorld(new E(0,-.388,.17)).y)):-4.08*T.scale.y*v.scale.y;v.position.y=-be/T.scale.y,e.updateMatrixWorld(!0);for(let O of["L","R"]){let le=m[O],Ze=C("pole",O),Q=O==="L"?1:-1;H("leg",O,d[O].thigh.visible?C("legPole",O):1,d[O].foot,[0,-.16,.56],-Q*.53),H("shoulder",O,C("shoulderPole",O),_[O],[0,.28,0],-Q*.15),le.visible=p[O].arm.visible&&Ze>1.00001,le.visible&&(f[O].getWorldPosition(le.position),le.scale.y=T.scale.y*2.8*Math.log10(Ze),le.rotation.z=O==="L"?-.288:.288)}H("head","",x.visible?C("headPole"):1,w,[0,1.04,0],0),re(C,N),e.updateMatrixWorld(!0)}return{root:e,pose:ie,teal:i,base:T,legs:d,head:x,helmet:w,trunk:S}}var _r={};function vr(r){if(_r[r])return _r[r];let e=Ro(r==="F"),t=Xi();e.pose(l=>l.toLowerCase().includes("pole")?20:t[r+l]?.base??1,"head","B",["L","R","BL","BR"]);let n=[],i=new Map,s=[],o=[],a=0;function c(l){let u=a;return a+=l.byteLength,s.push(new Uint8Array(l.buffer,l.byteOffset,l.byteLength)),u}e.root.traverse(l=>{if(!l.isMesh)return;let u=l.geometry;if(!i.has(u)){let p=u.getAttribute("position"),f=u.getAttribute("normal"),m=u.index?Uint32Array.from(u.index.array):Uint32Array.from({length:p.count},(_,b)=>b);u.computeBoundingBox();let g={p:c(p.array),n:c(f.array),i:c(m),vertices:p.count,count:m.length,lines:!!u.userData.lines,min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()};i.set(u,o.length),o.push(g)}let d=l;for(;d&&!d.userData.part;)d=d.parent;n.push({obj:l,id:n.length,geo:i.get(u),part:d?.userData.part||"torso",side:d?.userData.side||"B"})});let h=o.map(({p:l,n:u,i:d,vertices:p,count:f,lines:m})=>({p:l,n:u,i:d,vertices:p,count:f,lines:m}));return _r[r]={model:e,items:n,blocks:s,desc:o,shapes:h,byte:a}}function Po(r){let e=vr(r),t=new Uint8Array(e.byte),n=0;for(let i of e.blocks)t.set(i,n),n+=i.length;return t}var Io=r=>r.map(e=>Math.round(e*1e6)/1e6);function xr(r,e,t,n,i,s=!1){let{model:o,items:a,shapes:c}=vr(r);o.pose(e,t,n,i,s);let h=[],l=new Qe,u=new Qe;for(let p of a){let{obj:f,id:m,geo:g,part:_,side:b}=p,T=f;for(;T&&T.visible;)T=T.parent;if(T)continue;let v=f.material;h.push({id:m,geo:g,part:_,side:b,color:v.color.getHex(),lit:v.name==="Signal",m:Io(f.matrixWorld.elements)}),!p.obj.parent.name.includes(" signal")&&!p.obj.parent.name.startsWith("Column ")&&(u.copy(f.geometry.boundingBox).applyMatrix4(f.matrixWorld),l.union(u))}let d=l.getSize(new E);return{pieces:h,desc:c,spread:s,center:Io(l.getCenter(new E).toArray()),width:Math.max(d.x,d.z,.2),height:Math.max(d.y,.2)}}function Lo(r,e,t){let{byte:n,desc:i,model:s,items:o}=vr(r),a={asset:{version:"2.0",generator:"Infinity 10"},scene:0,scenes:[{nodes:[0]}],nodes:[{name:"Forma_"+r,scale:[.224,.224,.224],children:[],extras:{forma:t}}],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[{byteLength:n}]},c=new Map,h=new Map,l=new Map;function u(f,m,g=!1,_){if(l.has(f))return l.get(f);let b=a.bufferViews.push({buffer:0,byteOffset:f,byteLength:m*(g?4:12),target:g?34963:34962})-1,T=a.accessors.push({bufferView:b,componentType:g?5125:5126,count:m,type:g?"SCALAR":"VEC3",..._})-1;return l.set(f,T),T}let d=new Map([[s.root,0]]);function p(f){if(d.has(f))return d.get(f);let m=p(f.parent),g=a.nodes.length,_={name:f.name||"Forma "+g,translation:f.position.toArray(),rotation:f.quaternion.toArray(),scale:f.scale.toArray()};return a.nodes.push(_),d.set(f,g),a.nodes[m].children||(a.nodes[m].children=[]),a.nodes[m].children.push(g),g}for(let f of e.pieces){let m=i[f.geo],g=f.color,_=f.geo+"-"+g;if(!c.has(g)){let T=[g>>16,g>>8&255,g&255].map(v=>(v/255)**2.2);c.set(g,a.materials.push({pbrMetallicRoughness:{baseColorFactor:[...T,1],metallicFactor:.22,roughnessFactor:.39},doubleSided:!0,...f.lit?{emissiveFactor:T}:{}})-1)}if(!h.has(_)){let T={POSITION:u(m.p,m.vertices,!1,{min:m.min,max:m.max}),NORMAL:u(m.n,m.vertices)};h.set(_,a.meshes.push({primitives:[{mode:m.lines?1:4,attributes:T,indices:u(m.i,m.count,!0),material:c.get(g)}]})-1)}let b=p(o[f.id].obj);Object.assign(a.nodes[b],{mesh:h.get(_),extras:{part:f.part,side:f.side}})}return a}var jn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function vt(r){let e=r.length*3/4-(r.endsWith("==")?2:r.endsWith("=")?1:0),t=new Uint8Array(e),n=new Uint8Array(128);for(let i=0;i<64;i++)n[jn.charCodeAt(i)]=i;for(let i=0,s=0;i<r.length;i+=4){let o=n[r.charCodeAt(i)]<<18|n[r.charCodeAt(i+1)]<<12|n[r.charCodeAt(i+2)]<<6|n[r.charCodeAt(i+3)];t[s++]=o>>16,t[s++]=o>>8,t[s++]=o}return t.buffer}function zt(r){let e=new Uint8Array(r),t=[],n="";for(let i=0;i<e.length;i+=3){let s=e[i]<<16|e[i+1]<<8|(e[i+2]||0);n+=jn[s>>18]+jn[s>>12&63]+(i+1<e.length?jn[s>>6&63]:"=")+(i+2<e.length?jn[s&63]:"="),n.length>8191&&(t.push(n),n="")}return t.push(n),t.join("")}var _e=Uint8Array,Be=Uint16Array,Rr=Int32Array,ts=new _e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ns=new _e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),br=new _e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),zo=function(r,e){for(var t=new Be(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new Rr(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},ko=zo(ts,2),Vo=ko.b,wr=ko.r;Vo[28]=258,wr[258]=28;var Ho=zo(ns,0),Jh=Ho.b,Do=Ho.r,Er=new Be(32768);for(se=0;se<32768;++se)xt=(se&43690)>>1|(se&21845)<<1,xt=(xt&52428)>>2|(xt&13107)<<2,xt=(xt&61680)>>4|(xt&3855)<<4,Er[se]=((xt&65280)>>8|(xt&255)<<8)>>1;var xt,se,rt=(function(r,e,t){for(var n=r.length,i=0,s=new Be(e);i<n;++i)r[i]&&++s[r[i]-1];var o=new Be(e);for(i=1;i<e;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(t){a=new Be(1<<e);var c=15-e;for(i=0;i<n;++i)if(r[i])for(var h=i<<4|r[i],l=e-r[i],u=o[r[i]-1]++<<l,d=u|(1<<l)-1;u<=d;++u)a[Er[u]>>c]=h}else for(a=new Be(n),i=0;i<n;++i)r[i]&&(a[i]=Er[o[r[i]-1]++]>>15-r[i]);return a}),kt=new _e(288);for(se=0;se<144;++se)kt[se]=8;var se;for(se=144;se<256;++se)kt[se]=9;var se;for(se=256;se<280;++se)kt[se]=7;var se;for(se=280;se<288;++se)kt[se]=8;var se,ni=new _e(32);for(se=0;se<32;++se)ni[se]=5;var se,$h=rt(kt,9,0),Kh=rt(kt,9,1),Qh=rt(ni,5,0),jh=rt(ni,5,1),yr=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},tt=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},Mr=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},Ir=function(r){return(r+7)/8|0},is=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new _e(r.subarray(e,t))};var eu=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Oe=function(r,e,t){var n=new Error(e||eu[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Oe),!t)throw n;return n},tu=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new _e(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new _e(i*3));var h=function(W){var he=t.length;if(W>he){var j=new _e(Math.max(he*2,W));j.set(t),t=j}},l=e.f||0,u=e.p||0,d=e.b||0,p=e.l,f=e.d,m=e.m,g=e.n,_=i*8;do{if(!p){l=tt(r,u,1);var b=tt(r,u+1,3);if(u+=3,b)if(b==1)p=Kh,f=jh,m=9,g=5;else if(b==2){var y=tt(r,u,31)+257,x=tt(r,u+10,15)+4,w=y+tt(r,u+5,31)+1;u+=14;for(var A=new _e(w),P=new _e(19),I=0;I<x;++I)P[br[I]]=tt(r,u+I*3,7);u+=x*3;for(var L=yr(P),B=(1<<L)-1,k=rt(P,L,1),I=0;I<w;){var Z=k[tt(r,u,B)];u+=Z&15;var T=Z>>4;if(T<16)A[I++]=T;else{var $=0,q=0;for(T==16?(q=3+tt(r,u,3),u+=2,$=A[I-1]):T==17?(q=3+tt(r,u,7),u+=3):T==18&&(q=11+tt(r,u,127),u+=7);q--;)A[I++]=$}}var G=A.subarray(0,y),H=A.subarray(y);m=yr(G),g=yr(H),p=rt(G,m,1),f=rt(H,g,1)}else Oe(1);else{var T=Ir(u)+4,v=r[T-4]|r[T-3]<<8,S=T+v;if(S>i){c&&Oe(0);break}a&&h(d+v),t.set(r.subarray(T,S),d),e.b=d+=v,e.p=u=S*8,e.f=l;continue}if(u>_){c&&Oe(0);break}}a&&h(d+131072);for(var re=(1<<m)-1,ie=(1<<g)-1,C=u;;C=u){var $=p[Mr(r,u)&re],U=$>>4;if(u+=$&15,u>_){c&&Oe(0);break}if($||Oe(2),U<256)t[d++]=U;else if(U==256){C=u,p=null;break}else{var F=U-254;if(U>264){var I=U-257,N=ts[I];F=tt(r,u,(1<<N)-1)+Vo[I],u+=N}var V=f[Mr(r,u)&ie],R=V>>4;V||Oe(3),u+=V&15;var H=Jh[R];if(R>3){var N=ns[R];H+=Mr(r,u)&(1<<N)-1,u+=N}if(u>_){c&&Oe(0);break}a&&h(d+131072);var z=d+F;if(d<H){var K=s-H,J=Math.min(H,z);for(K+d<0&&Oe(3);d<J;++d)t[d]=n[K+d]}for(;d<z;++d)t[d]=t[d-H]}}e.l=p,e.p=C,e.b=d,e.f=l,p&&(l=1,e.m=m,e.d=f,e.n=g)}while(!l);return d!=t.length&&o?is(t,0,d):t.subarray(0,d)},yt=function(r,e,t){t<<=e&7;var n=e/8|0;r[n]|=t,r[n+1]|=t>>8},ei=function(r,e,t){t<<=e&7;var n=e/8|0;r[n]|=t,r[n+1]|=t>>8,r[n+2]|=t>>16},Sr=function(r,e){for(var t=[],n=0;n<r.length;++n)r[n]&&t.push({s:n,f:r[n]});var i=t.length,s=t.slice();if(!i)return{t:Wo,l:0};if(i==1){var o=new _e(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(S,y){return S.f-y.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],h=0,l=1,u=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};l!=i-1;)a=t[t[h].f<t[u].f?h++:u++],c=t[h!=l&&t[h].f<t[u].f?h++:u++],t[l++]={s:-1,f:a.f+c.f,l:a,r:c};for(var d=s[0].s,n=1;n<i;++n)s[n].s>d&&(d=s[n].s);var p=new Be(d+1),f=Tr(t[l-1],p,0);if(f>e){var n=0,m=0,g=f-e,_=1<<g;for(s.sort(function(y,x){return p[x.s]-p[y.s]||y.f-x.f});n<i;++n){var b=s[n].s;if(p[b]>e)m+=_-(1<<f-p[b]),p[b]=e;else break}for(m>>=g;m>0;){var T=s[n].s;p[T]<e?m-=1<<e-p[T]++-1:++n}for(;n>=0&&m;--n){var v=s[n].s;p[v]==e&&(--p[v],++m)}f=e}return{t:new _e(p),l:f}},Tr=function(r,e,t){return r.s==-1?Math.max(Tr(r.l,e,t+1),Tr(r.r,e,t+1)):e[r.s]=t},Uo=function(r){for(var e=r.length;e&&!r[--e];);for(var t=new Be(++e),n=0,i=r[0],s=1,o=function(c){t[n++]=c},a=1;a<=e;++a)if(r[a]==i&&a!=e)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=r[a]}return{c:t.subarray(0,n),n:e}},ti=function(r,e){for(var t=0,n=0;n<e.length;++n)t+=r[n]*e[n];return t},Go=function(r,e,t){var n=t.length,i=Ir(e+2);r[i]=n&255,r[i+1]=n>>8,r[i+2]=r[i]^255,r[i+3]=r[i+1]^255;for(var s=0;s<n;++s)r[i+s+4]=t[s];return(i+4+n)*8},Fo=function(r,e,t,n,i,s,o,a,c,h,l){yt(e,l++,t),++i[256];for(var u=Sr(i,15),d=u.t,p=u.l,f=Sr(s,15),m=f.t,g=f.l,_=Uo(d),b=_.c,T=_.n,v=Uo(m),S=v.c,y=v.n,x=new Be(19),w=0;w<b.length;++w)++x[b[w]&31];for(var w=0;w<S.length;++w)++x[S[w]&31];for(var A=Sr(x,7),P=A.t,I=A.l,L=19;L>4&&!P[br[L-1]];--L);var B=h+5<<3,k=ti(i,kt)+ti(s,ni)+o,Z=ti(i,d)+ti(s,m)+o+14+3*L+ti(x,P)+2*x[16]+3*x[17]+7*x[18];if(c>=0&&B<=k&&B<=Z)return Go(e,l,r.subarray(c,c+h));var $,q,G,H;if(yt(e,l,1+(Z<k)),l+=2,Z<k){$=rt(d,p,0),q=d,G=rt(m,g,0),H=m;var re=rt(P,I,0);yt(e,l,T-257),yt(e,l+5,y-1),yt(e,l+10,L-4),l+=14;for(var w=0;w<L;++w)yt(e,l+3*w,P[br[w]]);l+=3*L;for(var ie=[b,S],C=0;C<2;++C)for(var U=ie[C],w=0;w<U.length;++w){var F=U[w]&31;yt(e,l,re[F]),l+=P[F],F>15&&(yt(e,l,U[w]>>5&127),l+=U[w]>>12)}}else $=$h,q=kt,G=Qh,H=ni;for(var w=0;w<a;++w){var N=n[w];if(N>255){var F=N>>18&31;ei(e,l,$[F+257]),l+=q[F+257],F>7&&(yt(e,l,N>>23&31),l+=ts[F]);var V=N&31;ei(e,l,G[V]),l+=H[V],V>3&&(ei(e,l,N>>5&8191),l+=ns[V])}else ei(e,l,$[N]),l+=q[N]}return ei(e,l,$[256]),l+q[256]},nu=new Rr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Wo=new _e(0),iu=function(r,e,t,n,i,s){var o=s.z||r.length,a=new _e(n+o+5*(1+Math.ceil(o/7e3))+i),c=a.subarray(n,a.length-i),h=s.l,l=(s.r||0)&7;if(e){l&&(c[0]=s.r>>3);for(var u=nu[e-1],d=u>>13,p=u&8191,f=(1<<t)-1,m=s.p||new Be(32768),g=s.h||new Be(f+1),_=Math.ceil(t/3),b=2*_,T=function(de){return(r[de]^r[de+1]<<_^r[de+2]<<b)&f},v=new Rr(25e3),S=new Be(288),y=new Be(32),x=0,w=0,A=s.i||0,P=0,I=s.w||0,L=0;A+2<o;++A){var B=T(A),k=A&32767,Z=g[B];if(m[k]=Z,g[B]=k,I<=A){var $=o-A;if((x>7e3||P>24576)&&($>423||!h)){l=Fo(r,c,0,v,S,y,w,P,L,A-L,l),P=x=w=0,L=A;for(var q=0;q<286;++q)S[q]=0;for(var q=0;q<30;++q)y[q]=0}var G=2,H=0,re=p,ie=k-Z&32767;if($>2&&B==T(A-ie))for(var C=Math.min(d,$)-1,U=Math.min(32767,A),F=Math.min(258,$);ie<=U&&--re&&k!=Z;){if(r[A+G]==r[A+G-ie]){for(var N=0;N<F&&r[A+N]==r[A+N-ie];++N);if(N>G){if(G=N,H=ie,N>C)break;for(var V=Math.min(ie,N-2),R=0,q=0;q<V;++q){var z=A-ie+q&32767,K=m[z],J=z-K&32767;J>R&&(R=J,Z=z)}}}k=Z,Z=m[k],ie+=k-Z&32767}if(H){v[P++]=268435456|wr[G]<<18|Do[H];var W=wr[G]&31,he=Do[H]&31;w+=ts[W]+ns[he],++S[257+W],++y[he],I=A+G,++x}else v[P++]=r[A],++S[r[A]]}}for(A=Math.max(A,I);A<o;++A)v[P++]=r[A],++S[r[A]];l=Fo(r,c,h,v,S,y,w,P,L,A-L,l),h||(s.r=l&7|c[l/8|0]<<3,l-=7,s.h=g,s.p=m,s.i=A,s.w=I)}else{for(var A=s.w||0;A<o+h;A+=65535){var j=A+65535;j>=o&&(c[l/8|0]=h,j=o),l=Go(c,l+1,r.subarray(A,j))}s.i=o}return is(a,0,n+Ir(l)+i)},su=(function(){for(var r=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;r[e]=t}return r})(),ru=function(){var r=-1;return{p:function(e){for(var t=r,n=0;n<e.length;++n)t=su[t&255^e[n]]^t>>>8;r=t},d:function(){return~r}}};var ou=function(r,e,t,n,i){if(!i&&(i={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new _e(s.length+r.length);o.set(s),o.set(r,s.length),r=o,i.w=s.length}return iu(r,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(r.length)))*1.5):20:12+e.mem,t,n,i)},Xo=function(r,e){var t={};for(var n in r)t[n]=r[n];for(var n in e)t[n]=e[n];return t};var Ee=function(r,e,t){for(;t;++e)r[e]=t,t>>>=8};function au(r,e){return ou(r,e||{},0,0)}function qo(r,e){return tu(r,{i:2},e&&e.out,e&&e.dictionary)}var Yo=function(r,e,t,n){for(var i in r){var s=r[i],o=e+i,a=n;Array.isArray(s)&&(a=Xo(n,s[1]),s=s[0]),s instanceof _e?t[o]=[s,a]:(t[o+="/"]=[new _e(0),a],Yo(s,o,t,n))}},No=typeof TextEncoder<"u"&&new TextEncoder,Ar=typeof TextDecoder<"u"&&new TextDecoder,cu=0;try{Ar.decode(Wo,{stream:!0}),cu=1}catch{}var lu=function(r){for(var e="",t=0;;){var n=r[t++],i=(n>127)+(n>223)+(n>239);if(t+i>r.length)return{s:e,r:is(r,t-1)};i?i==3?(n=((n&15)<<18|(r[t++]&63)<<12|(r[t++]&63)<<6|r[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|r[t++]&63):e+=String.fromCharCode((n&15)<<12|(r[t++]&63)<<6|r[t++]&63):e+=String.fromCharCode(n)}};function Oo(r,e){if(e){for(var t=new _e(r.length),n=0;n<r.length;++n)t[n]=r.charCodeAt(n);return t}if(No)return No.encode(r);for(var i=r.length,s=new _e(r.length+(r.length>>1)),o=0,a=function(l){s[o++]=l},n=0;n<i;++n){if(o+5>s.length){var c=new _e(o+8+(i-n<<1));c.set(s),s=c}var h=r.charCodeAt(n);h<128||e?a(h):h<2048?(a(192|h>>6),a(128|h&63)):h>55295&&h<57344?(h=65536+(h&1047552)|r.charCodeAt(++n)&1023,a(240|h>>18),a(128|h>>12&63),a(128|h>>6&63),a(128|h&63)):(a(224|h>>12),a(128|h>>6&63),a(128|h&63))}return is(s,0,o)}function Zo(r,e){if(e){for(var t="",n=0;n<r.length;n+=16384)t+=String.fromCharCode.apply(null,r.subarray(n,n+16384));return t}else{if(Ar)return Ar.decode(r);var i=lu(r),s=i.s,t=i.r;return t.length&&Oe(8),s}}var Cr=function(r){var e=0;if(r)for(var t in r){var n=r[t].length;n>65535&&Oe(9),e+=n+4}return e},Bo=function(r,e,t,n,i,s,o,a){var c=n.length,h=t.extra,l=a&&a.length,u=Cr(h);Ee(r,e,o!=null?33639248:67324752),e+=4,o!=null&&(r[e++]=20,r[e++]=t.os),r[e]=20,e+=2,r[e++]=t.flag<<1|(s<0&&8),r[e++]=i&&8,r[e++]=t.compression&255,r[e++]=t.compression>>8;var d=new Date(t.mtime==null?Date.now():t.mtime),p=d.getFullYear()-1980;if((p<0||p>119)&&Oe(10),Ee(r,e,p<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),e+=4,s!=-1&&(Ee(r,e,t.crc),Ee(r,e+4,s<0?-s-2:s),Ee(r,e+8,t.size)),Ee(r,e+12,c),Ee(r,e+14,u),e+=16,o!=null&&(Ee(r,e,l),Ee(r,e+6,t.attrs),Ee(r,e+10,o),e+=14),r.set(n,e),e+=c,u)for(var f in h){var m=h[f],g=m.length;Ee(r,e,+f),Ee(r,e+2,g),r.set(m,e+4),e+=4+g}return l&&(r.set(a,e),e+=l),e},hu=function(r,e,t,n,i){Ee(r,e,101010256),Ee(r,e+8,t),Ee(r,e+10,t),Ee(r,e+12,n),Ee(r,e+16,i)};function Jo(r,e){e||(e={});var t={},n=[];Yo(r,"",t,e);var i=0,s=0;for(var o in t){var a=t[o],c=a[0],h=a[1],l=h.level==0?0:8,u=Oo(o),d=u.length,p=h.comment,f=p&&Oo(p),m=f&&f.length,g=Cr(h.extra);d>65535&&Oe(11);var _=l?au(c,h):c,b=_.length,T=ru();T.p(c),n.push(Xo(h,{size:c.length,crc:T.d(),c:_,f:u,m:f,u:d!=o.length||f&&p.length!=m,o:i,compression:l})),i+=30+d+g+b,s+=76+2*(d+g)+(m||0)+b}for(var v=new _e(s+22),S=i,y=s-i,x=0;x<n.length;++x){var u=n[x];Bo(v,u.o,u,u.f,u.u,u.c.length);var w=30+u.f.length+Cr(u.extra);v.set(u.c,u.o+w),Bo(v,i,u,u.f,u.u,u.c.length,u.o,u.m),i+=16+w+(u.m?u.m.length:0)}return hu(v,i,n.length,y,S),v}var $o=12*1024*1024,Pr=16*1024*1024,Te=(r,e="ZIP kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c kh\xF4ng \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.")=>{if(!r)throw Error(e)};function Ko(r,e){let t=r.replace(/\/$/,"").split("/");Te(t.length<=32&&r.length<=1024&&!/[\x00-\x1f\\:]/.test(r)&&t.every(i=>i&&i!=="."&&i!==".."&&i!=="__proto__"&&i!=="constructor"&&i!=="prototype"),"T\xEAn ho\u1EB7c \u0111\u01B0\u1EDDng d\u1EABn kh\xF4ng h\u1EE3p l\u1EC7 trong ZIP.");let n=t.join("/").normalize("NFC").toLowerCase();Te(!e.has(n),"ZIP c\xF3 t\xEAn tr\xF9ng nhau."),e.add(n)}var uu=Array.from({length:256},(r,e)=>{for(let t=0;t<8;t++)e=e>>>1^(e&1?3988292384:0);return e>>>0});function fu(r){let e=-1;for(let t of r)e=uu[(e^t)&255]^e>>>8;return~e>>>0}function du(r){let e=new Uint8Array(r),t=new DataView(r),n=p=>t.getUint32(p,!0),i=p=>t.getUint16(p,!0);Te(e.length<=Pr&&e.length>=22);let s=e.length-22;for(;s>=Math.max(0,e.length-65557)&&(n(s)!==101010256||i(s+20)+s+22!==e.length);)s--;Te(s>=Math.max(0,e.length-65557)&&!n(s+4));let o=i(s+10),a=n(s+16);Te(o&&o<=512&&i(s+8)===o&&a+n(s+12)===s);let c=a,h=0,l=0,u=[],d=new Set;for(let p=0;p<o;p++){Te(c+46<=s&&n(c)===33639248);let f=i(c+10),m=i(c+8),g=n(c+20),_=n(c+24),b=i(c+28),T=n(c+42),v=n(c+38)>>>28;Te((v===0||v===8||v===4)&&!(m&-2063)&&[0,8].includes(f)&&!i(c+34)),h+=_,l+=g,Te(h<=$o&&l<=Pr,"ZIP v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n 12 MiB sau gi\u1EA3i n\xE9n."),Te(T+30<=a&&n(T)===67324752&&i(T+6)===m&&i(T+8)===f&&i(T+26)===b);let S=T+30+b+i(T+28);Te(S+g<=a&&b>0&&b<=4096&&c+46+b<=s);let y=e.subarray(c+46,c+46+b);Te(y.every((P,I)=>P===e[T+30+I]));let x=Zo(y);Ko(x,d),Te(!x.endsWith("/")||_===0);let w=e.subarray(S,S+g),A=f===0?w:qo(w,{out:new Uint8Array(_+1)});Te(A.length===_&&fu(A)===n(c+16),"D\u1EEF li\u1EC7u gi\u1EA3i n\xE9n kh\xF4ng kh\u1EDBp CRC-32."),u.push({path:x,content:zt(A)}),c+=46+b+i(c+30)+i(c+32)}return Te(c===s),{entries:u}}function pu(r){let e=Object.create(null),t=new Set,n=0;Te(r.length>0&&r.length<=512);for(let s of r){Ko(s.path,t);let o=new Uint8Array(vt(s.content));n+=o.length,Te(n<=$o),e[s.path]=o}let i=Jo(e,{level:5});return Te(i.length<=Pr),{archive:zt(i)}}function Qo(r){try{let e=JSON.parse(r);return JSON.stringify(e.entries?pu(e.entries):du(vt(e.archive)))}catch(e){return JSON.stringify({failure:e.message||"Kh\xF4ng x\u1EED l\xFD \u0111\u01B0\u1EE3c t\u1EC7p ZIP."})}}var ve=["M","F"],Ht=["L","R"],mu=["arm","shoulder","leg"],gu=["head","shoulder","arm","torso","leg","gun","float","aim"],jo=["X","Y","Z"],cs=["drop","front","shift"],na=["horizontal","vertical","distance"],ea={base:[0,0,0],chest:[19,12,0],belly:[30,10,0],hip:[40,10,0]},_u=r=>r==="M"?"F":"M",ia=()=>({g:"M",tab:"head",side:"B",linked:!0,mesh:{M:!1,F:!1},edits:{},saved:{},shown:{M:[],F:[]},both:!1,extra:!1}),ye=null,M=ia(),ae=Xi(),Me=null,ls="",ze=[],Mt=[],rs="";var sa=r=>JSON.parse(JSON.stringify(r)),X=r=>M.edits[r]??ae[r]?.base??1,on=r=>!!ae[r],qe=()=>ve,Wt=r=>Object.keys(Hi).filter(e=>on(r+e+"gunX")),hs=r=>Ht.filter(e=>on(r+e+nn[0])),us=()=>mu.includes(M.tab),Cn=()=>us()?M.side==="B"?Ht:[M.side]:M.tab==="gun"||M.tab==="aim"?[M.side]:[""],Gt=r=>tn(r,e=>X(r+e)),St=r=>ae[r+"headMode"]?.profile,Lr=(r,e)=>Number.isFinite(r)&&(ce.includes(e.replace(/^aux_/,""))||et.includes(e)||nn.includes(e)?Math.abs(r)<100:Math.abs(r)<=1e5);function fs(r,e=ae){let t=e[r];return t?.targets?.length>1&&t.key!==Ft[t.tab]&&t.targets.some(n=>Math.abs(n.orig-t.targets[0].orig)>1e-5)}function oe(r,e){let t=ae[r];if(!t)return;let n=Math.fround(e);if(!Lr(n,t.key))throw Error("Gi\xE1 tr\u1ECB v\u01B0\u1EE3t ph\u1EA1m vi h\u1ED7 tr\u1EE3.");n===Math.fround(t.base)&&!fs(r)||t.key==="pitch"&&Math.abs(n-t.base)<2e-5?delete M.edits[r]:M.edits[r]=n}function Rn(r,e,t){let n=new Set(M.shown[r]);t?n.add(e):n.delete(e),M.shown[r]=[...n]}function ra(){let{g:r,tab:e}=M;if(St(r)?.aux||(M.extra=M.both=!1),e==="aim"||e==="gun"){let t=e==="aim"?hs(r):Wt(r);t.includes(M.side)||(M.side=t[0]||"")}else(!us()||!["B","R","L"].includes(M.side))&&(M.side="B")}function Vt(r,e,t=!1,n=.5,i=!1){let s=St(r);if(t){if(ot(r,1),Nt("head",o=>X(r+o)))for(let o of Yn.head)oe(r+o,1);M.mesh[r]=!1}if(i)ot(r,3),Gi(r,e,s,n).neck.forEach((a,c)=>oe(r+et[c],a)),Wi(r,e).forEach((a,c)=>oe(r+ce[c],a));else if(X(r+"headMode")===1&&!M.mesh[r]){let o=Gi(r,e,s,n,[X(r+"neck"),X(r+"neckW"),X(r+"neckW")]);o.neck.forEach((a,c)=>oe(r+et[c],a)),o.pivot.forEach((a,c)=>oe(r+ce[c],a))}else Gi(r,{drop:0,front:0,shift:0}).neck.forEach((a,c)=>oe(r+et[c],a)),Wi(r,e).forEach((a,c)=>oe(r+ce[c],a))}function ot(r,e){let t=St(r);if(t&&!t.canCut&&e===2!=(t.mode===2))throw Error("C\u1ED5 \u0111\xE3 \u0111\u1ED5i t\xEAn. H\xE3y gi\u1EEF nguy\xEAn li\xEAn k\u1EBFt.");if(t&&!t.canAttach&&e===3!=(t.mode===3))throw Error("G\xF3c \u0111\u1EA7u \u0111\xE3 s\u1EEDa. Kh\xF4ng th\u1EC3 \u0111\u1ED5i v\u1ECB tr\xED g\u1EAFn.");e===2&&X(r+"headMode")!==2&&(M.saved[r+"headMode"]=X(r+"headMode"),M.saved[r+"headPole"]=X(r+"headPole"),oe(r+"headPole",1)),e!==2&&X(r+"headMode")===2&&oe(r+"headPole",M.saved[r+"headPole"]??1),e!==1&&(M.mesh[r]=!1),oe(r+"headMode",e)}function ss(r,e,t){for(let n of[...Yn[M.tab],Ft[M.tab]]){let i=r+e+n;t?(M.saved[i]=X(i),oe(i,n===Ft[M.tab]?1:.001)):(oe(i,M.saved[i]??1),delete M.saved[i])}}function Fr(){return Me&&Object.keys(M.edits).length?Ie(Yi(Me,ae,M.edits)):ae}function ii(r,e=M.side,t=Fr()){let n=t[r+"headMode"]?.profile?.hands?.[e];if(!n)return null;let i=nn.map(a=>r+e+a),s=i.map(a=>ae[a].base),o=i.map(X);return{ids:i,base:s,pos:o,spec:n,delta:qi(n,o,s)}}function oa(r,e){let t=Fr(),n=ii(M.g,M.side,t);if(!n)throw Error("Kh\xF4ng c\xF3 \u0111i\u1EC3m g\u1EAFn h\u1EE3p l\u1EC7.");let i=nn.indexOf(r),s=na.indexOf(r),o=n.delta.slice(),a=n.pos.slice();i>=0?(a[i]=e,o.splice(0,3,...qi(n.spec,a,n.base))):s>=0&&!n.spec.rawOnly&&(o[s]=e);for(let c of qe()){let h=ii(c,M.side,t);if(!h||c!==M.g&&(n.spec.rawOnly||h.spec.rawOnly))continue;let l=r==="ref"?h.spec.ref:r==="origin"?h.base:c===M.g&&i>=0?a:ur(h.spec,o,h.base);h.ids.forEach((u,d)=>oe(u,l[d]))}}function vu(r,e){if(M.tab==="aim")return oa(r,e);for(let t of qe())if(M.tab==="float")for(let n of M.both?["","aux_"]:[M.extra?"aux_":""]){if(!on(t+n+r))throw Error("M\u1EABu c\xF2n l\u1EA1i kh\xF4ng c\xF3 m\u1EE5c ph\u1EE5.");if(!n&&ce.includes(r)&&X(t+"headMode")===3)throw Error("D\xF9ng m\u1EE5c \u0110\u1EA7u \u0111\u1EC3 ch\u1EC9nh v\u1ECB tr\xED \u0111ang g\u1EAFn v\xE0o th\xE2n.");oe(t+n+r,e)}else if(r==="pitch")M.mesh[t]=!1,oe(t+"pitch",e);else if(cs.includes(r))Vt(t,{...Gt(t),[r]:e});else if((r==="neck"||r==="neckW")&&Ye(t)===1&&!M.mesh[t]){let n=Gt(t);oe(t+r,e),ce.some(i=>t+i in M.edits)&&Vt(t,n)}else for(let n of Cn())if(M.tab==="gun"&&Wt(t).includes(n)&&Rn(t,n,!0),r==="gunAll")for(let[i]of Ut.gun)oe(t+n+i,e);else oe(t+n+r,e)}function xu(r){if(r){M.mesh={...ye?.mesh},M.edits={},M.saved={},M.shown=Dr();return}for(let e of qe())for(let t of Object.values(ae)){if(t.sex!==e)continue;(M.tab==="aim"?t.handPos&&t.side===M.side||["pole","shoulderPole"].includes(t.key):M.tab==="float"?t.aux||_t.includes(t.key):t.tab===M.tab&&(!t.side||Cn().includes(t.side)))&&(delete M.edits[t.id],delete M.saved[t.id])}if(M.tab==="head")for(let e of qe())M.mesh[e]=!!ye?.mesh[e];if(M.tab==="gun")for(let e of qe())Rn(e,M.side,Dr()[e].includes(M.side))}function Dr(){let r={M:[],F:[]};for(let e of ve)r[e]=Wt(e).filter(t=>Ut.gun.some(([n])=>Math.abs(ae[e+t+n].base-1)>1e-5));return r}function aa(r,e){if(r==="off"){M.linked=!0;return}if(ve.includes(r)){let t=_u(r);for(let i of Object.values(ae)){if(i.sex!==r||i.handPos||et.includes(i.key)||ce.includes(i.key)||!on(t+i.id.slice(1)))continue;let s=t+i.id.slice(1);i.key==="headMode"?ot(t,X(i.id)):oe(s,X(i.id)),M.saved[i.id]!=null?M.saved[s]=M.saved[i.id]:delete M.saved[s]}M.mesh[t]=!!M.mesh[r]&&ji(Me,ae,t),Vt(t,Gt(r));let n=Fr();for(let i of Ht){let s=ii(r,i,n),o=ii(t,i,n);if(!s||!o||s.spec.rawOnly||o.spec.rawOnly)continue;let a=ur(o.spec,qi(s.spec,s.pos,s.spec.ref),o.spec.ref);o.ids.forEach((c,h)=>oe(c,a[h]))}M.shown[t]=M.shown[r].filter(i=>Wt(t).includes(i))}if(e>0)for(let t of Object.values(ae))t.tab==="gun"&&!t.handPos&&(oe(t.id,e),Rn(t.sex,t.side,!0));M.linked=!0}function yu(r){let e=Kn(vt(r.data)),t=e.buffer,n=e.fields,i=M,s=ia();if(s.g=i.g,s.mesh={...e.mesh},r.keep){for(let[o,a]of Object.entries(i.edits))n[o]&&(Math.fround(a)!==Math.fround(n[o].base)||fs(o,n))&&(s.edits[o]=a);for(let[o,a]of Object.entries(i.saved))n[o]&&(s.saved[o]=a)}dr(Yi(t,n,s.edits),n,s.edits);for(let o of ve)((s.edits[o+"headMode"]??n[o+"headMode"].base)!==1||(s.edits[o+"headPole"]??n[o+"headPole"].base)!==1)&&(s.mesh[o]=!1);ye=e,Me=t,ae=n,M=s,ls=r.name,ze=[],Mt=[],M.shown=Dr();for(let o of ve)for(let a of Wt(o))Ut.gun.some(([c])=>M.edits[o+a+c]!=null)&&Rn(o,a,!0)}function Mu(r){if(!r||![1,2,3].includes(r.version)||!ve.includes(r.sex)||!r.values)throw Error("C\u1EA7n GLB xu\u1EA5t t\u1EEB Forma.");let e=r.sex;typeof r.spread=="boolean"&&(M.spread={M:r.spread,F:r.spread});let t=0;for(let[n,i]of Object.entries(r.values)){let s=ae[n];if(!(!s||s.sex!==e||s.aux||s.handPos)){if(!Lr(i,s.key)||s.key==="headMode"&&![1,2,3].includes(i))throw Error("GLB c\xF3 th\xF4ng s\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7.");s.key==="headMode"?ot(e,i):oe(n,i),t++}}if(!t)throw Error("GLB thi\u1EBFu th\xF4ng s\u1ED1 Forma.");M.g=e,M.linked=!0,M.shown[e]=(Array.isArray(r.shown)?r.shown:[]).filter(n=>Wt(e).includes(n));for(let[n,i]of Object.entries(r.saved||{}))ae[n]?.sex===e&&Lr(i,ae[n].key)&&(M.saved[n]=i);aa(e,0)}var Su=(r,e,t)=>r+(e?"aux_":"")+t,Ye=r=>X(r+"headMode"),Tn=r=>Object.is(r,-0)?"-0":r.toPrecision(9);function bu(r,e,t,n){let i=new DataView(r),s=new DataView(e);if(i.byteLength!==s.byteLength)throw Error("K\xEDch th\u01B0\u1EDBc t\u1EC7p kh\xF4ng kh\u1EDBp.");for(let o of["M","F"]){let a=t[o+"headMode"].base,c=n[o+"headMode"]??a;for(let h of[!1,!0])for(let l of _t){let u=Su(o,h,l),d=t[u];if(!d||!h&&ce.includes(l)&&(c===3||a===3))continue;let p=d.targets[0].at;if(u in n?s.getFloat32(p,!0)!==Math.fround(n[u]):i.getUint32(p,!0)!==s.getUint32(p,!0))throw Error("\u0110\u1ED1i chi\u1EBFu Float32 th\u1EA5t b\u1EA1i \u1EDF "+u+".")}}}function rn(r=!0){let e=Yi(Me,ae,M.edits);dr(e,ae,M.edits),bu(Me,e,ae,M.edits);let t=new Set,n=(o,a=4)=>{for(let c=0;c<a;c++)t.add(o+c)};for(let[o]of Object.entries(M.edits)){let a=ae[o],c=ae[a.sex+"headMode"].profile,{head:h,neck:l,chest:u,mode:d}=c;if(a.key==="headMode")d===2!=(Ye(a.sex)===2)&&(n(l.offset+24,16),n(l.offset+44,l.len),n(u.offset+44,u.len)),d===3!=(Ye(a.sex)===3)&&(n(h.end+4),n(h.offset,28));else if(a.key==="pitch")n(h.offset+12,16);else if(ce.includes(a.key)&&Ye(a.sex)===3)n(h.offset,12);else for(let p of a.targets)n(p.at)}let i=new Uint8Array(e),s=new Uint8Array(Me);for(let o=0;o<i.length;o++)if(i[o]!==s[o]&&!t.has(o))throw Error("C\xF3 d\u1EEF li\u1EC7u thay \u0111\u1ED5i ngo\xE0i ph\u1EA7n \u0111\xE3 ch\u1ECDn. Kh\xF4ng l\u01B0u t\u1EC7p.");return r?pr(Me,e,0,M.edits):e}var Ur=(r,e,t,n)=>{let i=r+e+t;!n&&X(i)>1&&(M.saved[i]=X(i)),oe(i,n?M.saved[i]>1?M.saved[i]:t==="pole"?r==="M"?500:256:32:1)},os=()=>xr(M.g,(r,e="")=>X(M.g+e+r),M.tab==="aim"?"gun":M.tab==="float"?"head":M.tab,M.side,M.shown[M.g],M.spread?.[M.g]??St(M.g)?.swapped??!1),An=(r,e)=>Yn[M.tab]&&Nt(M.tab,(t,n="")=>X(r+n+t),e);function as(){let{g:r,tab:e,side:t,linked:n,extra:i,both:s}=M,o=[],a=r+(i?"aux_":""),c=(v,S,y,x=.1,w=10,A=.01,P="\xD7",I=!1,L=!1)=>{if(!Number.isFinite(y))throw Error("Kh\xF4ng th\u1EC3 hi\u1EC3n th\u1ECB gi\xE1 tr\u1ECB n\xE0y.");o.push({id:v,label:S,v:y,lo:x,hi:w,step:A,unit:P,mixed:I,locked:L})},h=!!St(r)?.aux,l=!1;if(e==="aim"){let v=ii(r);v&&(l=v.spec.rawOnly===!0,l||na.forEach((S,y)=>c(S,["Ngang \xB7 ph\u1EA3i +","\u0110\u1ED9 cao \xB7 l\xEAn +","Chi\u1EC1u s\xE2u \xB7 ra tr\u01B0\u1EDBc +"][y],v.delta[y],-.1,.1,1e-4,"")),nn.forEach((S,y)=>c(S,"V\u1ECB tr\xED c\u1EE5c b\u1ED9 \xB7 "+jo[y],v.pos[y],-.25,.25,1e-4,"")))}else if(e==="float")_t.forEach((v,S)=>c(v,(S<3?"V\u1ECB tr\xED":"T\u1EF7 l\u1EC7")+" \xB7 "+jo[S%3],X(a+v),S<3?-1:.001,S<3?1:4,S<3?1e-5:.01,"",!1,S<3&&(!i||s)&&Ye(r)===3));else{if(e==="head"){let v=Gt(r);c("pitch","C\xFAi (+) / ng\u1EA3 \u0111\u1EA7u (\u2212)",X(r+"pitch"),-85,85,.5,"\xB0"),cs.forEach((S,y)=>c(S,["H\u1EA1 \u0111\u1EA7u","\u0110\u01B0a ra tr\u01B0\u1EDBc","L\u1EC7ch tr\xE1i (+) / ph\u1EA3i (\u2212)"][y],v[S],[-80,-45,-55][y],[80,45,55][y],.1,"%"))}if(e==="gun"&&t){let v=Ut.gun.map(([S])=>X(r+t+S));c("gunAll","K\xEDch c\u1EE1 chung",v[0],.1,10,.01,"\xD7",new Set(v).size>1)}for(let[v,S]of Ut[e]){if(v==="headMode"||ce.includes(v))continue;let y=Cn().filter(w=>on(r+w+v)).map(w=>X(r+w+v));if(!y.length)continue;let x=v===Ft[e];c(v,S,y[0],x?1:.1,x?5e3:10,x?1:.01,x?"":"\xD7",new Set(y).size>1||Cn().some(w=>!(r+w+v in M.edits)&&fs(r+w+v)))}}let u=[];if(Ft[e])for(let v of us()?Ht:[""])u.push({id:v,on:X(r+v+Ft[e])>1});let d=e==="aim"?hs(r):e==="gun"?Wt(r):us()?["B","L","R"]:[],p=["pole","shoulderPole"].map(v=>({id:v,left:X(r+"L"+v),right:X(r+"R"+v)})),f=ve.filter(v=>!!M.mesh[v]!=!!ye?.mesh[v]),m=ve.some(v=>M.mesh[v]||Co(ae,M.edits,v)),g=ve.some(v=>M.mesh[v]||X(v+"headMode")!==1||Nt("head",S=>X(v+S),"")),_=!!M.mesh[r],b=qe().every(v=>ji(Me,ae,v)&&M.edits[v+"pitch"]==null&&X(v+"headMode")===1&&X(v+"headPole")===1),T=Object.fromEntries(ve.map(v=>{let S=Gt(v);return[v,{group:[...cs.map(y=>S[y]),X(v+"pitch")],position:ce.map(y=>X(v+y)),dimensions:Object.fromEntries(Or.map(y=>[y,X(v+y)]))}]}));return{g:r,tab:e,side:t,linked:n,filename:ls,pillars:p,avatarByRig:T,fileChecks:Tu(),avatarGroupPosition:T[r].group,avatarColumns:Eu(),avatarHeadPosition:T[r].position,avatarDimensions:T[r].dimensions,canMesh:b,meshEnabled:_,headConflict:m,headSpecial:g,dirty:Object.keys(M.edits).length+f.length,undo:ze.length>0,redo:Mt.length>0,extra:i,both:s,canAux:h,available:d,rows:o,toggles:u,headMode:Ye(r),hidden:!!Cn().every(v=>An(r,v)),visible:M.shown[r].includes(t),rawOnly:l,hasHands:hs(r).length>0}}function wu(r){if(!Me)throw Error("N\u1EA1p assetindexer tr\u01B0\u1EDBc khi xem Float32.");let e=Ot(rn(),ye,M.mesh),t=new DataView(ye.source),n=new DataView(e),i=[];for(let s of ve){if(r!=="changed"&&s!==M.g||!M.mesh[s]&&!ye.mesh[s])continue;let o=St(s).head.bind-60;for(let a=0;a<12;a++){let c=o+a*4,h=t.getFloat32(c,!0),l=n.getFloat32(c,!0);h!==l&&i.push((s==="M"?"Nam":"N\u1EEF")+" \xB7 L\u01B0\u1EDBi \u0111\u1EA7u "+(a+1),Tn(h)+" \u2192 "+Tn(l))}}for(let s of Object.values(ae))if(!(r==="changed"?!(s.id in M.edits):s.sex!==M.g||!(M.tab==="float"?_t.includes(s.key)||s.aux:M.tab==="aim"?s.handPos||["pole","shoulderPole"].includes(s.key):s.tab===M.tab)||s.side&&M.side!=="B"&&M.side!==s.side)){if(i.push([s.sex==="M"?"Nam":"N\u1EEF",s.label,Hi[s.side]||""].join("  ")),s.key==="pitch"){let o=St(s.sex).head;for(let a=0;a<4;a++){let c=o.offset+12+a*4;i.push("bone_Head \xB7 Xoay "+"XYZW"[a]+"  "+Tn(t.getFloat32(c,!0))+" \u2192 "+Tn(n.getFloat32(c,!0)))}}s.key==="headMode"&&i.push("Li\xEAn k\u1EBFt "+s.base+" \u2192 "+X(s.id));for(let o of s.targets){let a=t.getFloat32(o.at,!0),c=n.getFloat32(o.at,!0);i.push(o.name+" \xB7 "+o.axis+"  "+Tn(a)),a!==c&&i.push("\u2192 "+Tn(c))}i.push("")}return i.join(`
`)||"Ch\u01B0a c\xF3 thay \u0111\u1ED5i."}var Nr=["pole","legPole","shoulderPole"],Or=["head","wide","depth","size","stature","breadth","bodyDepth","height","chest","thick","neck","neckW"];function Eu(){let r={};for(let e of Ht)for(let t of Nr){let n=ve.map(i=>X(i+e+t)>1);r[e+t]=n[0]===n[1]?Number(n[0]):-1}return r}function Tu(){if(!ye)return[];let r=new DataView(ye.source),e=[];for(let t of ve){let n=St(t),i=n.bones,s=[],o=i.filter(l=>l.name==="bone_Head"&&l.hash!==n.head.hash);o.length&&s.push("Tr\xF9ng t\xEAn bone_Head \u1EDF "+o.map(l=>l.hash===3097930275?"\u0111i\u1EC3m g\u1EAFn v\u0169 kh\xED":l.hash===3941857333?"\u0111i\u1EC3m g\u1EAFn ba l\xF4":l.hash===n.neck.hash?"c\u1ED5":"\u0111i\u1EC3m g\u1EAFn kh\xE1c").join(", ")+"."),n.swapped&&s.push("T\xEAn c\u1ED5 v\xE0 h\xF4ng b\u1ECB \u0111\u1ED5i."),n.mode===2&&s.push("C\u1ED5 mang t\xEAn \u0111\u1EA7u, x\u01B0\u01A1ng ng\u1EF1c b\u1ECB \u0111\u1ED5i t\xEAn."),n.mode===3&&s.push("\u0110\u1EA7u g\u1EAFn tr\u1EF1c ti\u1EBFp v\xE0o th\xE2n."),ye.mesh[t]&&s.push("T\u1EC7p d\xF9ng ma tr\u1EADn l\u01B0\u1EDBi \u0111\u1EA7u.");let a=i.filter(l=>l.bind&&(!Number.isFinite(r.getFloat32(l.bind,!0))||Math.abs(r.getFloat32(l.bind,!0)-1)>.001));a.length&&s.push("Ma tr\u1EADn kh\xE1c chu\u1EA9n \xB7 "+a.map(l=>l.name+" = "+r.getFloat32(l.bind,!0).toPrecision(5)).join(", ")+".");let c=i.filter(l=>[28,32,36].every(u=>Math.abs(r.getFloat32(l.offset+u,!0))<=.002));c.length&&s.push("T\u1EC9 l\u1EC7 g\u1EA7n 0 \xB7 "+c.map(l=>l.name).join(", ")+".");let h=i.filter(l=>/eye|pupil|iris/i.test(l.name));s.push(h.length?"C\xF3 "+h.length+" m\u1EE5c li\xEAn quan \u0111\u1EBFn m\u1EAFt.":"Kh\xF4ng c\xF3 x\u01B0\u01A1ng m\u1EAFt ri\xEAng theo t\xEAn."),e.push((t==="M"?"Nam":"N\u1EEF")+" \xB7 "+i.length+` x\u01B0\u01A1ng
`+s.join(" "))}return e}function ta(r,e){let t=r.headScales?.[e];if(r.headScales&&(!t||Object.keys(t).length!==3||!["head","wide","depth"].every(n=>Number.isFinite(t[n])&&t[n]>=.1&&t[n]<=10)))throw Error("Thi\u1EBFu t\u1EC9 l\u1EC7 \u0111\u1EA7u c\u1EE7a Nam ho\u1EB7c N\u1EEF.");return{...t,...r.dimensions}}function Au(r){if(!Me)throw Error("H\xE3y n\u1EA1p t\u1EC7p Avatar.");let e=M,t=!1;M=sa(M);try{for(let s of ve){r.headScales&&(Ye(s)===2&&ot(s,1),M.mesh[s]=!1,oe(s+"headPole",1));let o=Gt(s);for(let[a,c]of Object.entries(ta(r,s))){if(!Or.includes(a)||!Number.isFinite(c)||c<.1||c>10)throw Error("T\u1EC9 l\u1EC7 c\u01A1 th\u1EC3 ngo\xE0i gi\u1EDBi h\u1EA1n.");["head","wide","depth"].includes(a)&&(M.mesh[s]=!1),oe(s+a,c)}if(!r.magic&&!Object.keys(r.groupMove||{}).length&&Ye(s)===1&&!M.mesh[s]&&["neck","neckW"].some(a=>r.dimensions?.[a]!=null)&&ce.some(a=>s+a in M.edits)&&Vt(s,o),r.magic||Object.keys(r.groupMove||{}).length){for(let[a,c]of Object.entries(r.groupMove||{})){if(!cs.includes(a)||!Number.isFinite(c)||Math.abs(c)>{drop:.801,front:.451,shift:.551}[a])throw Error("V\u1ECB tr\xED \u0111\u1EA7u v\xE0 c\u1ED5 v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n.");o[a]=c*100}Vt(s,o,!0,r.neckShare??.5,!!r.magic)}if(r.pitch!=null){if(!Number.isFinite(r.pitch)||Math.abs(r.pitch)>85)throw Error("G\xF3c c\xFAi ph\u1EA3i n\u1EB1m trong kho\u1EA3ng \u221285\xB0 \u0111\u1EBFn 85\xB0.");Ye(s)===2&&ot(s,1),M.mesh[s]=!1,oe(s+"pitch",r.pitch)}if(!r.keep&&(ot(s,1),M.mesh[s]=!1,oe(s+"headPole",1),r.op==="previewAvatar"))for(let a of _t){let c=r.head?.[a];if(!Number.isFinite(c)||!ce.includes(a)&&(c<=0||c>10))throw Error("Th\xF4ng s\u1ED1 \u0111\u1EA7u n\u1EB1m ngo\xE0i gi\u1EDBi h\u1EA1n.");oe(s+a,c)}for(let[a,c]of Object.entries(r.columns||{})){if(!Ht.includes(a[0])||!Nr.includes(a.slice(1))||typeof c!="boolean"||!on(s+a))throw Error("Kh\xF4ng nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\u1ED9t \u0111\xE3 ch\u1ECDn.");X(s+a)>1!==c&&Ur(s,a[0],a.slice(1),c)}}let n=Ot(rn(!r.headScales),ye,M.mesh),i=Ie(n);if(r.magic||Object.keys(r.groupMove||{}).length)for(let s of ve){let o=i[s+"headMode"].profile,a=tn(s,c=>i[s+c].base);if(o.head.parent!==(r.magic?o.chest.hash:o.neck.hash)||o.neck.parent!==o.chest.hash||Object.entries(r.groupMove||{}).some(([c,h])=>!(Math.abs(a[c]-h*100)<.002)))throw Error("V\u1ECB tr\xED c\u1EE7a \u0111\u1EA7u v\xE0 c\u1ED5 sau khi ghi kh\xF4ng kh\u1EDBp. Ch\u01B0a xu\u1EA5t t\u1EC7p.")}for(let s of ve){for(let[o,a]of Object.entries(ta(r,s)))if(Math.abs(i[s+o].base-a)>11e-6)throw Error("Sai t\u1EC9 l\u1EC7 sau khi ghi "+s+" \xB7 "+o+".");if(r.pitch!=null&&Math.abs(i[s+"pitch"].base-r.pitch)>.001)throw Error("G\xF3c \u0111\u1EA7u sau khi ghi kh\xF4ng kh\u1EDBp.")}for(let[s,o]of Object.entries(r.columns||{}))for(let a of ve)if(i[a+s].base>1!==o)throw Error("Kh\xF4ng x\xE1c minh \u0111\u01B0\u1EE3c c\u1ED9t sau khi ghi.");if(r.op==="previewAvatar"){M.tab=r.keep?"torso":"head",M.side="B",ra();let s={state:as(),frame:os()};return ze.push(e),ze.length>80&&ze.shift(),Mt=[],rs="",t=!0,s}return{data:zt(n),text:ca(n)}}finally{t||(M=e)}}function ca(r){let e=Ie(r),t=[];for(let n of ve){let i=a=>e[n+a].base,s=a=>Number(i(a).toPrecision(5)),o=Nr.map((a,c)=>["Tay","Ch\xE2n","Vai"][c]+" "+["T\u1EAFt","Tr\xE1i","Ph\u1EA3i","Hai b\xEAn"][+(i("L"+a)>1)+2*+(i("R"+a)>1)]);t.push((n==="M"?"Nam":"N\u1EEF")+" \xB7 C\u1ED5 "+s("neck")+" \xD7 "+s("neckW")+" \xB7 To\xE0n th\xE2n "+s("size")+"\xD7","Cao / r\u1ED9ng / s\xE2u   "+["stature","breadth","bodyDepth"].map(s).join(" \xB7 "),"Th\xE2n tr\xEAn   "+["height","chest","thick"].map(s).join(" \xB7 "),o.join("  /  "))}return t.join(`
`)}function Cu(r){let{op:e,k:t,n,side:i}=r;if(e==="prepareAvatar"||e==="previewAvatar")return Au(r);if(e==="alignExtra"){if(!Me||![3097930275,3941857333].includes(r.hash))throw Error("Thi\u1EBFu \u0111i\u1EC3m g\u1EAFn \u0111\u1EA7u ph\u1EE5.");return{data:zt(pr(Me,vt(r.data),r.hash))}}if(e==="snapshot"){let d=Kn(vt(r.data)),p=d.fields,f=r.sex==="F"?"F":"M",m=(_,b="")=>p[f+b+_]?.base??1,g=Object.keys(Hi).filter(_=>Ut.gun.some(([b])=>Math.abs(m(b,_)-1)>1e-5));return{frame:xr(f,m,"","B",g,!!p[f+"headMode"].profile.swapped)}}if(e==="surface"){if(!ye)throw Error("H\xE3y n\u1EA1p t\u1EC7p g\u1ED1c.");let d=vt(r.data),p=wo(ye.source,d);return{data:zt(p.output),text:p.report}}if(e==="audit"){let d=vt(r.data);return{text:gr(d,r.keep?Ot(rn(),ye,M.mesh):null)+`
`+ca(d)}}if(e==="export"){if(!Me)throw Error("C\u1EA7n n\u1EA1p assetindexer.");let d=Ot(rn(),ye,M.mesh);return{data:zt(d),text:gr(d)}}if(e==="floatReport")return{text:wu(t)};if(e==="glb"){let{g:d}=M,p={};for(let m of Object.values(ae))m.sex===d&&!m.aux&&!m.handPos&&(p[m.id]=X(m.id));let f=Object.fromEntries(Object.entries(M.saved).filter(([m])=>m[0]===d));return{doc:JSON.stringify(Lo(d,os(),{version:3,sex:d,values:p,spread:M.spread?.[d]??St(d)?.swapped??!1,shown:M.shown[d],saved:f}))}}let s=ye,o=sa(M),a=ze.slice(),c=Mt.slice(),h=ae,l=Me,u=ls;try{let d=!1,p="";if(e==="load")yu(r);else if(e==="undo"&&ze.length)Mt.push(o),M=ze.pop();else if(e==="redo"&&Mt.length)ze.push(o),M=Mt.pop();else if(e==="sex"&&ve.includes(t))M.g=t;else if(e==="tab"&&t!=="aim"&&gu.includes(t)){if(M.tab=t,M.side=i||"B",t==="aim"&&!hs(M.g).length)throw Error("Kh\xF4ng t\xECm th\u1EA5y \u0111i\u1EC3m g\u1EAFn tay. H\xE3y n\u1EA1p t\u1EC7p t\u01B0\u01A1ng th\xEDch.")}else if(e==="side")M.side=t;else if(e==="aux")M.extra=t==="extra",M.both=t==="both";else if(e==="visible")for(let f of qe())Wt(f).includes(M.side)&&Rn(f,M.side,n===1);else if(["bodyDimensions","edit","drag","reset","sync","mode","place","hide","pole","import","restore","aimPole","mesh"].includes(e)){if(d=!0,e==="bodyDimensions"){if(!Me||!r.dimensions||!Object.keys(r.dimensions).length)throw Error("Ch\u01B0a c\xF3 t\u1EC9 l\u1EC7 c\u1EA7n \xE1p d\u1EE5ng.");let f=Object.entries(r.dimensions);if(f.some(([g,_])=>!Or.includes(g)||!Number.isFinite(_)||_<.1||_>10))throw Error("T\u1EC9 l\u1EC7 c\u01A1 th\u1EC3 ph\u1EA3i n\u1EB1m trong kho\u1EA3ng 0,1 \u0111\u1EBFn 10.");let m=(g,_,b)=>X(g+_)!==Math.fround(b)||!(g+_ in M.edits)&&fs(g+_);if(!ve.some(g=>f.some(([_,b])=>m(g,_,b))))return{state:as(),frame:os()};for(let g of ve){let _=Gt(g);for(let[b,T]of f)m(g,b,T)&&(["head","wide","depth"].includes(b)&&(M.mesh[g]=!1),oe(g+b,T));f.some(([b])=>b==="neck"||b==="neckW")&&Ye(g)===1&&!M.mesh[g]&&ce.some(b=>g+b in M.edits)&&Vt(g,_)}Ot(rn(),ye,M.mesh)}if(e==="edit"||e==="drag"){let f=as().rows.find(m=>m.id===t);if(!f||f.locked||!Number.isFinite(n))throw Error("Kh\xF4ng th\u1EC3 ch\u1EC9nh th\xF4ng s\u1ED1 n\xE0y.");if(!["aim","float"].includes(M.tab)&&(n<f.lo||n>f.hi))throw Error("Kho\u1EA3ng nh\u1EADp t\u1EEB "+f.lo+" \u0111\u1EBFn "+f.hi+".");vu(t,n),e==="drag"&&(p=t)}if(e==="mesh")for(let f of qe()){if(n&&(!ji(Me,ae,f)||M.edits[f+"pitch"]!=null||X(f+"headMode")!==1||X(f+"headPole")!==1))throw Error("Ch\u1EBF \u0111\u1ED9 L\u01B0\u1EDBi c\u1EA7n \u0111\u1EA7u tr\xEAn c\u1ED5, g\xF3c chu\u1EA9n v\xE0 \u0110\u1EA7u c\u1ED9t \u0111ang t\u1EAFt.");if(M.mesh[f]!==!!n){let m=Gt(f);M.mesh[f]=!!n,Vt(f,m)}}if(e==="restore"&&oa(t,0),e==="reset"&&xu(t==="all"),e==="sync"&&aa(t,n),e==="import"&&Mu(r.config),e==="mode"||e==="place"){for(let f of qe())if(e==="place"&&An(f,"")&&(ot(f,1),An(f,"")&&ss(f,"",!1)),e==="mode"&&(ot(f,n),n!==2&&An(f,"")&&ss(f,"",!1)),ea[t]){e==="place"&&Ye(f)===1&&(M.mesh[f]=!1);let[m,g,_]=ea[t];Vt(f,{drop:m,front:g,shift:_},e==="place"&&Ye(f)===2)}}if(e==="aimPole"){if(!["pole","shoulderPole"].includes(t)||!Ht.includes(i)||![0,1].includes(n))throw Error("Ch\u1ECDn \u0111\xFAng b\xEAn tr\xE1i ho\u1EB7c ph\u1EA3i.");for(let f of qe()){if(!on(f+i+t))throw Error("Thi\u1EBFu th\xF4ng s\u1ED1 c\u1ED9t trong t\u1EC7p.");Ur(f,i,t,n===1)}}if(e==="pole")for(let f of qe())for(let m of i==="B"?Ht:[i||""])Ur(f,m,Ft[M.tab],n===1);if(e==="hide")for(let f of qe())for(let m of Cn())!!An(f,m)!=(n===1)&&(M.tab==="head"?(ot(f,n===1?2:M.saved[f+"headMode"]===3?3:1),!n&&An(f,m)&&ss(f,m,!1)):ss(f,m,n===1));(!p||p!==rs)&&(ze.push(o),ze.length>80&&ze.shift()),Mt=[]}rs=p,ra(),M.tab==="gun"&&M.side&&["tab","side","sex"].includes(e)&&Rn(M.g,M.side,!0);for(let f of ve)M.mesh[f]&&(X(f+"headMode")!==1||X(f+"headPole")!==1)&&(M.mesh[f]=!1);return d&&Me&&["import","sync","mode","hide","aimPole","mesh","place"].includes(e)&&Ot(rn(),ye,M.mesh),d&&Me&&!p&&M.mesh[M.g]&&Ot(rn(),ye,M.mesh),{state:as(),frame:os()}}catch(d){throw ye=s,M=o,ze=a,Mt=c,ae=h,Me=l,ls=u,rs="",d}}function Ru(r){try{return JSON.stringify(Cu(JSON.parse(r)))}catch(e){return JSON.stringify({failure:String(e.message||e)})}}return pa(Iu);})();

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
