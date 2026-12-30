var FormaNative=(()=>{var gs=Object.defineProperty;var pa=Object.getOwnPropertyDescriptor;var ma=Object.getOwnPropertyNames;var ga=Object.prototype.hasOwnProperty;var va=(r,e)=>{for(var t in e)gs(r,t,{get:e[t],enumerable:!0})},_a=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of ma(e))!ga.call(r,i)&&i!==t&&gs(r,i,{get:()=>e[i],enumerable:!(n=pa(e,i))||n.enumerable});return r};var xa=r=>_a(gs({},"__esModule",{value:!0}),r);var Ou={};va(Ou,{archive:()=>ia,bake:()=>No,run:()=>Nu});var wi=0,ro=1;var Ns=1;var Os=100;var Bs=204,zs=205;var js=0,Qs=1,er=2,On=3,tr=4,nr=5,ir=6,sr=7,oo=0;var rr=300;var ks=1e3,Un=1001,Vs=1002;var ao=1006;var co=1008;var lo=1009;var ho=1015;var uo=1023;var Bn=2300,Ai=2301,bi=2302,Hs=2400,Gs=2401,Ws=2402;var fo=0;var or="",Ge="srgb",Xs="srgb-linear",qs="linear",Si="srgb";var Kt=7680;var Ys=519;var Zs=35044;var Fn=2e3,Js=2001;var $t=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wr=1234567,po=Math.PI/180,ar=180/Math.PI;function Sn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[r&255]+Ee[r>>8&255]+Ee[r>>16&255]+Ee[r>>24&255]+"-"+Ee[e&255]+Ee[e>>8&255]+"-"+Ee[e>>16&15|64]+Ee[e>>24&255]+"-"+Ee[t&63|128]+Ee[t>>8&255]+"-"+Ee[t>>16&255]+Ee[t>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function ee(r,e,t){return Math.max(e,Math.min(t,r))}function cr(r,e){return(r%e+e)%e}function ya(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Ma(r,e,t){return r!==e?(t-r)/(e-r):0}function Nn(r,e,t){return(1-t)*r+t*e}function ba(r,e,t,n){return Nn(r,e,1-Math.exp(-t*n))}function Sa(r,e=1){return e-Math.abs(cr(r,e*2)-e)}function wa(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Aa(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Ta(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ea(r,e){return r+Math.random()*(e-r)}function Ca(r){return r*(.5-Math.random())}function Ra(r){r!==void 0&&(Wr=r);let e=Wr+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pa(r){return r*po}function Ia(r){return r*ar}function La(r){return(r&r-1)===0&&r!==0}function Da(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ua(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Fa(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),h=s((e+n)/2),l=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),d=o((n-e)/2);switch(i){case"XYX":r.set(a*l,c*u,c*f,a*h);break;case"YZY":r.set(c*f,a*l,c*u,a*h);break;case"ZXZ":r.set(c*u,c*f,a*l,a*h);break;case"XZX":r.set(a*l,c*d,c*p,a*h);break;case"YXY":r.set(c*p,a*l,c*d,a*h);break;case"ZYZ":r.set(c*d,c*p,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _n(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ie(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var lr={DEG2RAD:po,RAD2DEG:ar,generateUUID:Sn,clamp:ee,euclideanModulo:cr,mapLinear:ya,inverseLerp:Ma,lerp:Nn,damp:ba,pingpong:Sa,smoothstep:wa,smootherstep:Aa,randInt:Ta,randFloat:Ea,randFloatSpread:Ca,seededRandom:Ra,degToRad:Pa,radToDeg:Ia,isPowerOfTwo:La,ceilPowerOfTwo:Da,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:Fa,normalize:Ie,denormalize:_n},be=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Y=class r{constructor(e,t,n,i,s,o,a,c,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,h)}set(e,t,n,i,s,o,a,c,h){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],u=n[7],f=n[2],p=n[5],d=n[8],m=i[0],g=i[3],v=i[6],S=i[1],T=i[4],_=i[7],b=i[2],M=i[5],x=i[8];return s[0]=o*m+a*S+c*b,s[3]=o*g+a*T+c*M,s[6]=o*v+a*_+c*x,s[1]=h*m+l*S+u*b,s[4]=h*g+l*T+u*M,s[7]=h*v+l*_+u*x,s[2]=f*m+p*S+d*b,s[5]=f*g+p*T+d*M,s[8]=f*v+p*_+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8];return t*o*l-t*a*h-n*s*l+n*a*c+i*s*h-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=l*o-a*h,f=a*c-l*s,p=h*s-o*c,d=t*u+n*f+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return e[0]=u*m,e[1]=(i*h-l*n)*m,e[2]=(a*n-i*o)*m,e[3]=f*m,e[4]=(l*t-i*c)*m,e[5]=(i*s-a*t)*m,e[6]=p*m,e[7]=(n*c-h*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),h=Math.sin(s);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-i*h,i*c,-i*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vs.makeScale(e,t)),this}rotate(e){return this.premultiply(vs.makeRotation(-e)),this}translate(e,t){return this.premultiply(vs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vs=new Y;function mo(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ks(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var Xr=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qr=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Na(){let r={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Si&&(i.r=pt(i.r),i.g=pt(i.g),i.b=pt(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Si&&(i.r=xn(i.r),i.g=xn(i.g),i.b=xn(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===or?qs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Xs]:{primaries:e,whitePoint:n,transfer:qs,toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:e,whitePoint:n,transfer:Si,toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),r}var He=Na();function pt(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var cn,Ti=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cn===void 0&&(cn=Ks("canvas")),cn.width=e.width,cn.height=e.height;let n=cn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cn}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=pt(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pt(t[n]/255)*255):t[n]=pt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Oa=0,Ei=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Oa++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(_s(i[o].image)):s.push(_s(i[o]))}else s=_s(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function _s(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ti.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ba=0,yn=class r extends $t{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Un,i=Un,s=ao,o=co,a=uo,c=lo,h=r.DEFAULT_ANISOTROPY,l=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ba++}),this.uuid=Sn(),this.name="",this.source=new Ei(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rr)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case Vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case Vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=rr;yn.DEFAULT_ANISOTROPY=1;var Mn=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,h=c[0],l=c[4],u=c[8],f=c[1],p=c[5],d=c[9],m=c[2],g=c[6],v=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+m)<.1&&Math.abs(d+g)<.1&&Math.abs(h+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(h+1)/2,_=(p+1)/2,b=(v+1)/2,M=(l+f)/4,x=(u+m)/4,w=(d+g)/4;return T>_&&T>b?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=M/n,s=x/n):_>b?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=M/i,s=w/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=x/s,i=w/s),this.set(n,i,s,t),this}let S=Math.sqrt((g-d)*(g-d)+(u-m)*(u-m)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(g-d)/S,this.y=(u-m)/S,this.z=(f-l)/S,this.w=Math.acos((h+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this.z=ee(this.z,e.z,t.z),this.w=ee(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this.z=ee(this.z,e,t),this.w=ee(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var de=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],h=n[i+1],l=n[i+2],u=n[i+3],f=s[o+0],p=s[o+1],d=s[o+2],m=s[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=d,e[t+3]=m;return}if(u!==m||c!==f||h!==p||l!==d){let g=1-a,v=c*f+h*p+l*d+u*m,S=v>=0?1:-1,T=1-v*v;if(T>Number.EPSILON){let b=Math.sqrt(T),M=Math.atan2(b,v*S);g=Math.sin(g*M)/b,a=Math.sin(a*M)/b}let _=a*S;if(c=c*g+f*_,h=h*g+p*_,l=l*g+d*_,u=u*g+m*_,g===1-a){let b=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=b,h*=b,l*=b,u*=b}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],h=n[i+2],l=n[i+3],u=s[o],f=s[o+1],p=s[o+2],d=s[o+3];return e[t]=a*d+l*u+c*p-h*f,e[t+1]=c*d+l*f+h*u-a*p,e[t+2]=h*d+l*p+a*f-c*u,e[t+3]=l*d-a*u-c*f-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(i/2),u=a(s/2),f=c(n/2),p=c(i/2),d=c(s/2);switch(o){case"XYZ":this._x=f*l*u+h*p*d,this._y=h*p*u-f*l*d,this._z=h*l*d+f*p*u,this._w=h*l*u-f*p*d;break;case"YXZ":this._x=f*l*u+h*p*d,this._y=h*p*u-f*l*d,this._z=h*l*d-f*p*u,this._w=h*l*u+f*p*d;break;case"ZXY":this._x=f*l*u-h*p*d,this._y=h*p*u+f*l*d,this._z=h*l*d+f*p*u,this._w=h*l*u-f*p*d;break;case"ZYX":this._x=f*l*u-h*p*d,this._y=h*p*u+f*l*d,this._z=h*l*d-f*p*u,this._w=h*l*u+f*p*d;break;case"YZX":this._x=f*l*u+h*p*d,this._y=h*p*u+f*l*d,this._z=h*l*d-f*p*u,this._w=h*l*u-f*p*d;break;case"XZY":this._x=f*l*u-h*p*d,this._y=h*p*u-f*l*d,this._z=h*l*d+f*p*u,this._w=h*l*u+f*p*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],h=t[2],l=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(s-h)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(l-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+h)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-h)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(s+h)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ee(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,h=t._z,l=t._w;return this._x=n*l+o*a+i*h-s*c,this._y=i*l+o*c+s*a-n*h,this._z=s*l+o*h+n*c-i*a,this._w=o*l-n*a-i*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-t)*l)/h,f=Math.sin(t*l)/h;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*i-a*n),l=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+c*h+o*u-a*l,this.y=n+c*l+a*h-s*u,this.z=i+c*u+s*l-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this.z=ee(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this.z=ee(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xs.copy(this).projectOnVector(e),this.sub(xs)}reflect(e){return this.sub(xs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xs=new A,Yr=new de,je=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Je.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Je.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Je.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Je):Je.fromBufferAttribute(s,o),Je.applyMatrix4(e.matrixWorld),this.expandByPoint(Je);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ri.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ri.copy(n.boundingBox)),ri.applyMatrix4(e.matrixWorld),this.union(ri)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Je),Je.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pn),oi.subVectors(this.max,Pn),ln.subVectors(e.a,Pn),hn.subVectors(e.b,Pn),un.subVectors(e.c,Pn),At.subVectors(hn,ln),Tt.subVectors(un,hn),Yt.subVectors(ln,un);let t=[0,-At.z,At.y,0,-Tt.z,Tt.y,0,-Yt.z,Yt.y,At.z,0,-At.x,Tt.z,0,-Tt.x,Yt.z,0,-Yt.x,-At.y,At.x,0,-Tt.y,Tt.x,0,-Yt.y,Yt.x,0];return!ys(t,ln,hn,un,oi)||(t=[1,0,0,0,1,0,0,0,1],!ys(t,ln,hn,un,oi))?!1:(ai.crossVectors(At,Tt),t=[ai.x,ai.y,ai.z],ys(t,ln,hn,un,oi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Je).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Je).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(lt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},lt=[new A,new A,new A,new A,new A,new A,new A,new A],Je=new A,ri=new je,ln=new A,hn=new A,un=new A,At=new A,Tt=new A,Yt=new A,Pn=new A,oi=new A,ai=new A,Zt=new A;function ys(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Zt.fromArray(r,s);let a=i.x*Math.abs(Zt.x)+i.y*Math.abs(Zt.y)+i.z*Math.abs(Zt.z),c=e.dot(Zt),h=t.dot(Zt),l=n.dot(Zt);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var za=new je,In=new A,Ms=new A,zn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):za.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;In.subVectors(e,this.center);let t=In.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(In,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ms.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(In.copy(e.center).add(Ms)),this.expandByPoint(In.copy(e.center).sub(Ms))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ht=new A,bs=new A,ci=new A,Et=new A,Ss=new A,li=new A,ws=new A,Ci=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ht)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ht.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ht.copy(this.origin).addScaledVector(this.direction,t),ht.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bs.copy(e).add(t).multiplyScalar(.5),ci.copy(t).sub(e).normalize(),Et.copy(this.origin).sub(bs);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ci),a=Et.dot(this.direction),c=-Et.dot(ci),h=Et.lengthSq(),l=Math.abs(1-o*o),u,f,p,d;if(l>0)if(u=o*c-a,f=o*a-c,d=s*l,u>=0)if(f>=-d)if(f<=d){let m=1/l;u*=m,f*=m,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+h}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;else f<=-d?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+h):f<=d?(u=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+h):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+h);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(bs).addScaledVector(ci,f),p}intersectSphere(e,t){ht.subVectors(e.center,this.origin);let n=ht.dot(this.direction),i=ht.dot(ht)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,i=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,i=(e.min.x-f.x)*h),l>=0?(s=(e.min.y-f.y)*l,o=(e.max.y-f.y)*l):(s=(e.max.y-f.y)*l,o=(e.min.y-f.y)*l),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ht)!==null}intersectTriangle(e,t,n,i,s){Ss.subVectors(t,e),li.subVectors(n,e),ws.crossVectors(Ss,li);let o=this.direction.dot(ws),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Et.subVectors(this.origin,e);let c=a*this.direction.dot(li.crossVectors(Et,li));if(c<0)return null;let h=a*this.direction.dot(Ss.cross(Et));if(h<0||c+h>o)return null;let l=-a*Et.dot(ws);return l<0?null:this.at(l/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class r{constructor(e,t,n,i,s,o,a,c,h,l,u,f,p,d,m,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,h,l,u,f,p,d,m,g)}set(e,t,n,i,s,o,a,c,h,l,u,f,p,d,m,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=o,v[9]=a,v[13]=c,v[2]=h,v[6]=l,v[10]=u,v[14]=f,v[3]=p,v[7]=d,v[11]=m,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/fn.setFromMatrixColumn(e,0).length(),s=1/fn.setFromMatrixColumn(e,1).length(),o=1/fn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),h=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*l,p=o*u,d=a*l,m=a*u;t[0]=c*l,t[4]=-c*u,t[8]=h,t[1]=p+d*h,t[5]=f-m*h,t[9]=-a*c,t[2]=m-f*h,t[6]=d+p*h,t[10]=o*c}else if(e.order==="YXZ"){let f=c*l,p=c*u,d=h*l,m=h*u;t[0]=f+m*a,t[4]=d*a-p,t[8]=o*h,t[1]=o*u,t[5]=o*l,t[9]=-a,t[2]=p*a-d,t[6]=m+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*l,p=c*u,d=h*l,m=h*u;t[0]=f-m*a,t[4]=-o*u,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*l,t[9]=m-f*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*l,p=o*u,d=a*l,m=a*u;t[0]=c*l,t[4]=d*h-p,t[8]=f*h+m,t[1]=c*u,t[5]=m*h+f,t[9]=p*h-d,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*h,d=a*c,m=a*h;t[0]=c*l,t[4]=m-f*u,t[8]=d*u+p,t[1]=u,t[5]=o*l,t[9]=-a*l,t[2]=-h*l,t[6]=p*u+d,t[10]=f-m*u}else if(e.order==="XZY"){let f=o*c,p=o*h,d=a*c,m=a*h;t[0]=c*l,t[4]=-u,t[8]=h*l,t[1]=f*u+m,t[5]=o*l,t[9]=p*u-d,t[2]=d*u-p,t[6]=a*l,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ka,e,Va)}lookAt(e,t,n){let i=this.elements;return Fe.subVectors(e,t),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),Ct.crossVectors(n,Fe),Ct.lengthSq()===0&&(Math.abs(n.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),Ct.crossVectors(n,Fe)),Ct.normalize(),hi.crossVectors(Fe,Ct),i[0]=Ct.x,i[4]=hi.x,i[8]=Fe.x,i[1]=Ct.y,i[5]=hi.y,i[9]=Fe.y,i[2]=Ct.z,i[6]=hi.z,i[10]=Fe.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],u=n[5],f=n[9],p=n[13],d=n[2],m=n[6],g=n[10],v=n[14],S=n[3],T=n[7],_=n[11],b=n[15],M=i[0],x=i[4],w=i[8],E=i[12],I=i[1],P=i[5],L=i[9],B=i[13],k=i[2],Z=i[6],K=i[10],q=i[14],G=i[3],H=i[7],re=i[11],ie=i[15];return s[0]=o*M+a*I+c*k+h*G,s[4]=o*x+a*P+c*Z+h*H,s[8]=o*w+a*L+c*K+h*re,s[12]=o*E+a*B+c*q+h*ie,s[1]=l*M+u*I+f*k+p*G,s[5]=l*x+u*P+f*Z+p*H,s[9]=l*w+u*L+f*K+p*re,s[13]=l*E+u*B+f*q+p*ie,s[2]=d*M+m*I+g*k+v*G,s[6]=d*x+m*P+g*Z+v*H,s[10]=d*w+m*L+g*K+v*re,s[14]=d*E+m*B+g*q+v*ie,s[3]=S*M+T*I+_*k+b*G,s[7]=S*x+T*P+_*Z+b*H,s[11]=S*w+T*L+_*K+b*re,s[15]=S*E+T*B+_*q+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],h=e[13],l=e[2],u=e[6],f=e[10],p=e[14],d=e[3],m=e[7],g=e[11],v=e[15];return d*(+s*c*u-i*h*u-s*a*f+n*h*f+i*a*p-n*c*p)+m*(+t*c*p-t*h*f+s*o*f-i*o*p+i*h*l-s*c*l)+g*(+t*h*u-t*a*p-s*o*u+n*o*p+s*a*l-n*h*l)+v*(-i*a*l-t*c*u+t*a*f+i*o*u-n*o*f+n*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=e[9],f=e[10],p=e[11],d=e[12],m=e[13],g=e[14],v=e[15],S=u*g*h-m*f*h+m*c*p-a*g*p-u*c*v+a*f*v,T=d*f*h-l*g*h-d*c*p+o*g*p+l*c*v-o*f*v,_=l*m*h-d*u*h+d*a*p-o*m*p-l*a*v+o*u*v,b=d*u*c-l*m*c-d*a*f+o*m*f+l*a*g-o*u*g,M=t*S+n*T+i*_+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/M;return e[0]=S*x,e[1]=(m*f*s-u*g*s-m*i*p+n*g*p+u*i*v-n*f*v)*x,e[2]=(a*g*s-m*c*s+m*i*h-n*g*h-a*i*v+n*c*v)*x,e[3]=(u*c*s-a*f*s-u*i*h+n*f*h+a*i*p-n*c*p)*x,e[4]=T*x,e[5]=(l*g*s-d*f*s+d*i*p-t*g*p-l*i*v+t*f*v)*x,e[6]=(d*c*s-o*g*s-d*i*h+t*g*h+o*i*v-t*c*v)*x,e[7]=(o*f*s-l*c*s+l*i*h-t*f*h-o*i*p+t*c*p)*x,e[8]=_*x,e[9]=(d*u*s-l*m*s-d*n*p+t*m*p+l*n*v-t*u*v)*x,e[10]=(o*m*s-d*a*s+d*n*h-t*m*h-o*n*v+t*a*v)*x,e[11]=(l*a*s-o*u*s-l*n*h+t*u*h+o*n*p-t*a*p)*x,e[12]=b*x,e[13]=(l*m*i-d*u*i+d*n*f-t*m*f-l*n*g+t*u*g)*x,e[14]=(d*a*i-o*m*i-d*n*c+t*m*c+o*n*g-t*a*g)*x,e[15]=(o*u*i-l*a*i+l*n*c-t*u*c-o*n*f+t*a*f)*x,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,h=s*o,l=s*a;return this.set(h*o+n,h*a-i*c,h*c+i*a,0,h*a+i*c,l*a+n,l*c-i*o,0,h*c-i*a,l*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,h=s+s,l=o+o,u=a+a,f=s*h,p=s*l,d=s*u,m=o*l,g=o*u,v=a*u,S=c*h,T=c*l,_=c*u,b=n.x,M=n.y,x=n.z;return i[0]=(1-(m+v))*b,i[1]=(p+_)*b,i[2]=(d-T)*b,i[3]=0,i[4]=(p-_)*M,i[5]=(1-(f+v))*M,i[6]=(g+S)*M,i[7]=0,i[8]=(d+T)*x,i[9]=(g-S)*x,i[10]=(1-(f+m))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=fn.set(i[0],i[1],i[2]).length(),o=fn.set(i[4],i[5],i[6]).length(),a=fn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ke.copy(this);let h=1/s,l=1/o,u=1/a;return Ke.elements[0]*=h,Ke.elements[1]*=h,Ke.elements[2]*=h,Ke.elements[4]*=l,Ke.elements[5]*=l,Ke.elements[6]*=l,Ke.elements[8]*=u,Ke.elements[9]*=u,Ke.elements[10]*=u,t.setFromRotationMatrix(Ke),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Fn){let c=this.elements,h=2*s/(t-e),l=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,d;if(a===Fn)p=-(o+s)/(o-s),d=-2*o*s/(o-s);else if(a===Js)p=-o/(o-s),d=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Fn){let c=this.elements,h=1/(t-e),l=1/(n-i),u=1/(o-s),f=(t+e)*h,p=(n+i)*l,d,m;if(a===Fn)d=(o+s)*u,m=-2*u;else if(a===Js)d=s*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=m,c[14]=-d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fn=new A,Ke=new ge,ka=new A(0,0,0),Va=new A(1,1,1),Ct=new A,hi=new A,Fe=new A,Zr=new ge,Jr=new de,jt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],h=i[5],l=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jr.setFromEuler(this),this.setFromQuaternion(Jr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";var Ri=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ha=0,Kr=new A,dn=new de,ut=new ge,ui=new A,Ln=new A,Ga=new A,Wa=new de,$r=new A(1,0,0),jr=new A(0,1,0),Qr=new A(0,0,1),eo={type:"added"},Xa={type:"removed"},pn={type:"childadded",child:null},As={type:"childremoved",child:null},gt=class r extends $t{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ha++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new A,t=new jt,n=new de,i=new A(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new Y}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.multiply(dn),this}rotateOnWorldAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.premultiply(dn),this}rotateX(e){return this.rotateOnAxis($r,e)}rotateY(e){return this.rotateOnAxis(jr,e)}rotateZ(e){return this.rotateOnAxis(Qr,e)}translateOnAxis(e,t){return Kr.copy(e).applyQuaternion(this.quaternion),this.position.add(Kr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($r,e)}translateY(e){return this.translateOnAxis(jr,e)}translateZ(e){return this.translateOnAxis(Qr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ut.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ui.copy(e):ui.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ln.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ut.lookAt(Ln,ui,this.up):ut.lookAt(ui,Ln,this.up),this.quaternion.setFromRotationMatrix(ut),i&&(ut.extractRotation(i.matrixWorld),dn.setFromRotationMatrix(ut),this.quaternion.premultiply(dn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eo),pn.child=e,this.dispatchEvent(pn),pn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xa),As.child=e,this.dispatchEvent(As),As.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ut.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ut.multiply(e.parent.matrixWorld)),e.applyMatrix4(ut),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eo),pn.child=e,this.dispatchEvent(pn),pn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,e,Ga),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,Wa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),l=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};gt.DEFAULT_UP=new A(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=new A,ft=new A,Ts=new A,dt=new A,mn=new A,gn=new A,to=new A,Es=new A,Cs=new A,Rs=new A,Ps=new Mn,Is=new Mn,Ls=new Mn,Pt=class r{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$e.subVectors(e,t),i.cross($e);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){$e.subVectors(i,t),ft.subVectors(n,t),Ts.subVectors(e,t);let o=$e.dot($e),a=$e.dot(ft),c=$e.dot(Ts),h=ft.dot(ft),l=ft.dot(Ts),u=o*h-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(h*c-a*l)*f,d=(o*l-a*c)*f;return s.set(1-p-d,d,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,dt)===null?!1:dt.x>=0&&dt.y>=0&&dt.x+dt.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,dt)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,dt.x),c.addScaledVector(o,dt.y),c.addScaledVector(a,dt.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return Ps.setScalar(0),Is.setScalar(0),Ls.setScalar(0),Ps.fromBufferAttribute(e,t),Is.fromBufferAttribute(e,n),Ls.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ps,s.x),o.addScaledVector(Is,s.y),o.addScaledVector(Ls,s.z),o}static isFrontFacing(e,t,n,i){return $e.subVectors(n,t),ft.subVectors(e,t),$e.cross(ft).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $e.subVectors(this.c,this.b),ft.subVectors(this.a,this.b),$e.cross(ft).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;mn.subVectors(i,n),gn.subVectors(s,n),Es.subVectors(e,n);let c=mn.dot(Es),h=gn.dot(Es);if(c<=0&&h<=0)return t.copy(n);Cs.subVectors(e,i);let l=mn.dot(Cs),u=gn.dot(Cs);if(l>=0&&u<=l)return t.copy(i);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return o=c/(c-l),t.copy(n).addScaledVector(mn,o);Rs.subVectors(e,s);let p=mn.dot(Rs),d=gn.dot(Rs);if(d>=0&&p<=d)return t.copy(s);let m=p*h-c*d;if(m<=0&&h>=0&&d<=0)return a=h/(h-d),t.copy(n).addScaledVector(gn,a);let g=l*d-p*u;if(g<=0&&u-l>=0&&p-d>=0)return to.subVectors(s,i),a=(u-l)/(u-l+(p-d)),t.copy(i).addScaledVector(to,a);let v=1/(g+m+f);return o=m*v,a=f*v,t.copy(n).addScaledVector(mn,o).addScaledVector(gn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},go={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rt={h:0,s:0,l:0},fi={h:0,s:0,l:0};function Ds(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ge){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=He.workingColorSpace){if(e=cr(e,1),t=ee(t,0,1),n=ee(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ds(o,s,e+1/3),this.g=Ds(o,s,e),this.b=Ds(o,s,e-1/3)}return He.toWorkingColorSpace(this,i),this}setStyle(e,t=Ge){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ge){let n=go[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pt(e.r),this.g=pt(e.g),this.b=pt(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ge){return He.fromWorkingColorSpace(Ce.copy(this),e),Math.round(ee(Ce.r*255,0,255))*65536+Math.round(ee(Ce.g*255,0,255))*256+Math.round(ee(Ce.b*255,0,255))}getHexString(e=Ge){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.fromWorkingColorSpace(Ce.copy(this),t);let n=Ce.r,i=Ce.g,s=Ce.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=He.workingColorSpace){return He.fromWorkingColorSpace(Ce.copy(this),t),e.r=Ce.r,e.g=Ce.g,e.b=Ce.b,e}getStyle(e=Ge){He.fromWorkingColorSpace(Ce.copy(this),e);let t=Ce.r,n=Ce.g,i=Ce.b;return e!==Ge?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Rt),this.setHSL(Rt.h+e,Rt.s+t,Rt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rt),e.getHSL(fi);let n=Nn(Rt.h,fi.h,t),i=Nn(Rt.s,fi.s,t),s=Nn(Rt.l,fi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new ve;ve.NAMES=go;var qa=0,kn=class extends $t{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qa++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Ns,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bs,this.blendDst=zs,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=On,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ys,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kt,this.stencilZFail=Kt,this.stencilZPass=Kt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bs&&(n.blendSrc=this.blendSrc),this.blendDst!==zs&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==On&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ys&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kt&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pi=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ye=new A,di=new be,Ya=0,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ya++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zs,this.updateRanges=[],this.gpuType=ho,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix3(e),this.setXY(t,di.x,di.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyMatrix3(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyMatrix4(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyNormalMatrix(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.transformDirection(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ie(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ie(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ie(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ie(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ie(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ie(t,this.array),n=Ie(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ie(t,this.array),n=Ie(n,this.array),i=Ie(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ie(t,this.array),n=Ie(n,this.array),i=Ie(i,this.array),s=Ie(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zs&&(e.usage=this.usage),e}};var Ii=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Li=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Za=0,Ve=new ge,Us=new gt,vn=new A,Ne=new je,Dn=new je,we=new A,st=class r extends $t{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Za++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mo(e)?Li:Ii)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Y().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ve.makeRotationFromQuaternion(e),this.applyMatrix4(Ve),this}rotateX(e){return Ve.makeRotationX(e),this.applyMatrix4(Ve),this}rotateY(e){return Ve.makeRotationY(e),this.applyMatrix4(Ve),this}rotateZ(e){return Ve.makeRotationZ(e),this.applyMatrix4(Ve),this}translate(e,t,n){return Ve.makeTranslation(e,t,n),this.applyMatrix4(Ve),this}scale(e,t,n){return Ve.makeScale(e,t,n),this.applyMatrix4(Ve),this}lookAt(e){return Us.lookAt(e),Us.updateMatrix(),this.applyMatrix4(Us.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vn).negate(),this.translate(vn.x,vn.y,vn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new je);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ne.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Dn.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(Ne.min,Dn.min),Ne.expandByPoint(we),we.addVectors(Ne.max,Dn.max),Ne.expandByPoint(we)):(Ne.expandByPoint(Dn.min),Ne.expandByPoint(Dn.max))}Ne.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)we.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(we));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)we.fromBufferAttribute(a,h),c&&(vn.fromBufferAttribute(e,h),we.add(vn)),i=Math.max(i,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new A,c[w]=new A;let h=new A,l=new A,u=new A,f=new be,p=new be,d=new be,m=new A,g=new A;function v(w,E,I){h.fromBufferAttribute(n,w),l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),f.fromBufferAttribute(s,w),p.fromBufferAttribute(s,E),d.fromBufferAttribute(s,I),l.sub(h),u.sub(h),p.sub(f),d.sub(f);let P=1/(p.x*d.y-d.x*p.y);isFinite(P)&&(m.copy(l).multiplyScalar(d.y).addScaledVector(u,-p.y).multiplyScalar(P),g.copy(u).multiplyScalar(p.x).addScaledVector(l,-d.x).multiplyScalar(P),a[w].add(m),a[E].add(m),a[I].add(m),c[w].add(g),c[E].add(g),c[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,E=S.length;w<E;++w){let I=S[w],P=I.start,L=I.count;for(let B=P,k=P+L;B<k;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let T=new A,_=new A,b=new A,M=new A;function x(w){b.fromBufferAttribute(i,w),M.copy(b);let E=a[w];T.copy(E),T.sub(b.multiplyScalar(b.dot(E))).normalize(),_.crossVectors(M,E);let P=_.dot(c[w])<0?-1:1;o.setXYZW(w,T.x,T.y,T.z,P)}for(let w=0,E=S.length;w<E;++w){let I=S[w],P=I.start,L=I.count;for(let B=P,k=P+L;B<k;B+=3)x(e.getX(B+0)),x(e.getX(B+1)),x(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new A,s=new A,o=new A,a=new A,c=new A,h=new A,l=new A,u=new A;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),m=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,d),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),l.subVectors(o,s),u.subVectors(i,s),l.cross(u),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),a.add(l),c.add(l),h.add(l),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,s),u.subVectors(i,s),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)we.fromBufferAttribute(e,t),we.normalize(),e.setXYZ(t,we.x,we.y,we.z)}toNonIndexed(){function e(a,c){let h=a.array,l=a.itemSize,u=a.normalized,f=new h.constructor(c.length*l),p=0,d=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?p=c[m]*a.data.stride+a.offset:p=c[m]*l;for(let v=0;v<l;v++)f[d++]=h[p++]}return new mt(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],h=e(c,n);t.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let c=[],h=s[a];for(let l=0,u=h.length;l<u;l++){let f=h[l],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let p=h[u];l.push(p.toJSON(e.data))}l.length>0&&(i[c]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let h in i){let l=i[h];this.setAttribute(h,l.clone(t))}let s=e.morphAttributes;for(let h in s){let l=[],u=s[h];for(let f=0,p=u.length;f<p;f++)l.push(u[f].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},no=new ge,Jt=new Ci,pi=new zn,io=new A,mi=new A,gi=new A,vi=new A,Fs=new A,_i=new A,so=new A,xi=new A,Vn=class extends gt{constructor(e=new st,t=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){_i.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let l=a[c],u=s[c];l!==0&&(Fs.fromBufferAttribute(u,e),o?_i.addScaledVector(Fs,l):_i.addScaledVector(Fs.sub(t),l))}t.add(_i)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pi.copy(n.boundingSphere),pi.applyMatrix4(s),Jt.copy(e.ray).recast(e.near),!(pi.containsPoint(Jt.origin)===!1&&(Jt.intersectSphere(pi,io)===null||Jt.origin.distanceToSquared(io)>(e.far-e.near)**2))&&(no.copy(s).invert(),Jt.copy(e.ray).applyMatrix4(no),!(n.boundingBox!==null&&Jt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jt)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,h=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,m=f.length;d<m;d++){let g=f[d],v=o[g.materialIndex],S=Math.max(g.start,p.start),T=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=S,b=T;_<b;_+=3){let M=a.getX(_),x=a.getX(_+1),w=a.getX(_+2);i=yi(this,v,e,n,h,l,u,M,x,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let d=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let g=d,v=m;g<v;g+=3){let S=a.getX(g),T=a.getX(g+1),_=a.getX(g+2);i=yi(this,o,e,n,h,l,u,S,T,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,m=f.length;d<m;d++){let g=f[d],v=o[g.materialIndex],S=Math.max(g.start,p.start),T=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let _=S,b=T;_<b;_+=3){let M=_,x=_+1,w=_+2;i=yi(this,v,e,n,h,l,u,M,x,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let d=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=d,v=m;g<v;g+=3){let S=g,T=g+1,_=g+2;i=yi(this,o,e,n,h,l,u,S,T,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Ja(r,e,t,n,i,s,o,a){let c;if(e.side===ro?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===wi,a),c===null)return null;xi.copy(a),xi.applyMatrix4(r.matrixWorld);let h=t.ray.origin.distanceTo(xi);return h<t.near||h>t.far?null:{distance:h,point:xi.clone(),object:r}}function yi(r,e,t,n,i,s,o,a,c,h){r.getVertexPosition(a,mi),r.getVertexPosition(c,gi),r.getVertexPosition(h,vi);let l=Ja(r,e,t,n,mi,gi,vi,so);if(l){let u=new A;Pt.getBarycoord(so,mi,gi,vi,u),i&&(l.uv=Pt.getInterpolatedAttribute(i,a,c,h,u,new be)),s&&(l.uv1=Pt.getInterpolatedAttribute(s,a,c,h,u,new be)),o&&(l.normal=Pt.getInterpolatedAttribute(o,a,c,h,u,new A),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new A,materialIndex:0};Pt.getNormal(mi,gi,vi,f.normal),l.face=f,l.barycoord=u}return l}var Hn=class r extends st{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],h=[],l=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,t,e,o,s,0),d("z","y","x",1,-1,n,t,-e,o,s,1),d("x","z","y",1,1,e,n,t,i,o,2),d("x","z","y",1,-1,e,n,-t,i,o,3),d("x","y","z",1,-1,e,t,n,i,s,4),d("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(u,2));function d(m,g,v,S,T,_,b,M,x,w,E){let I=_/x,P=b/w,L=_/2,B=b/2,k=M/2,Z=x+1,K=w+1,q=0,G=0,H=new A;for(let re=0;re<K;re++){let ie=re*P-B;for(let C=0;C<Z;C++){let U=C*I-L;H[m]=U*S,H[g]=ie*T,H[v]=k,h.push(H.x,H.y,H.z),H[m]=0,H[g]=0,H[v]=M>0?1:-1,l.push(H.x,H.y,H.z),u.push(C/x),u.push(1-re/w),q+=1}}for(let re=0;re<w;re++)for(let ie=0;ie<x;ie++){let C=f+ie+Z*re,U=f+ie+Z*(re+1),F=f+(ie+1)+Z*(re+1),N=f+(ie+1)+Z*re;c.push(C,U,N),c.push(U,F,N),G+=6}a.addGroup(p,G,E),p+=G,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vo(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Le(r){let e={};for(let t=0;t<r.length;t++){let n=vo(r[t]);for(let i in n)e[i]=n[i]}return e}var bn=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var It=class r extends st{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let h=this;i=Math.floor(i),s=Math.floor(s);let l=[],u=[],f=[],p=[],d=0,m=[],g=n/2,v=0;S(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(l),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(p,2));function S(){let _=new A,b=new A,M=0,x=(t-e)/n;for(let w=0;w<=s;w++){let E=[],I=w/s,P=I*(t-e)+e;for(let L=0;L<=i;L++){let B=L/i,k=B*c+a,Z=Math.sin(k),K=Math.cos(k);b.x=P*Z,b.y=-I*n+g,b.z=P*K,u.push(b.x,b.y,b.z),_.set(Z,x,K).normalize(),f.push(_.x,_.y,_.z),p.push(B,1-I),E.push(d++)}m.push(E)}for(let w=0;w<i;w++)for(let E=0;E<s;E++){let I=m[E][w],P=m[E+1][w],L=m[E+1][w+1],B=m[E][w+1];(e>0||E!==0)&&(l.push(I,P,B),M+=3),(t>0||E!==s-1)&&(l.push(P,L,B),M+=3)}h.addGroup(v,M,0),v+=M}function T(_){let b=d,M=new be,x=new A,w=0,E=_===!0?e:t,I=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*I,0),f.push(0,I,0),p.push(.5,.5),d++;let P=d;for(let L=0;L<=i;L++){let k=L/i*c+a,Z=Math.cos(k),K=Math.sin(k);x.x=E*K,x.y=g*I,x.z=E*Z,u.push(x.x,x.y,x.z),f.push(0,I,0),M.x=Z*.5+.5,M.y=K*.5*I+.5,p.push(M.x,M.y),d++}for(let L=0;L<i;L++){let B=b+L,k=P+L;_===!0?l.push(k,k+1,B):l.push(k+1,k,B),w+=3}h.addGroup(v,w,_===!0?1:2),v+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gn=class r extends st{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,l=[],u=new A,f=new A,p=[],d=[],m=[],g=[];for(let v=0;v<=n;v++){let S=[],T=v/n,_=0;v===0&&o===0?_=.5/t:v===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(i+M*s)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(i+M*s)*Math.sin(o+T*a),d.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),g.push(M+_,1-T),S.push(h++)}l.push(S)}for(let v=0;v<n;v++)for(let S=0;S<t;S++){let T=l[v][S+1],_=l[v][S],b=l[v+1][S],M=l[v+1][S+1];(v!==0||o>0)&&p.push(T,_,M),(v!==n-1||c<Math.PI)&&p.push(_,b,M)}this.setIndex(p),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(m,3)),this.setAttribute("uv",new Re(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wn=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Mi(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Ka(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Qt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Di=class extends Qt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hs,endingEnd:Hs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gs:s=e,a=2*t-n;break;case Ws:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gs:o=e,c=2*n-t;break;case Ws:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let h=(n-t)*.5,l=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-n),this._offsetPrev=s*l,this._offsetNext=o*l}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(i-t),m=d*d,g=m*d,v=-f*g+2*f*m-f*d,S=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*d+1,T=(-1-p)*g+(1.5+p)*m+.5*d,_=p*g-p*m;for(let b=0;b!==a;++b)s[b]=v*o[l+b]+S*o[h+b]+T*o[c+b]+_*o[u+b];return s}},Ui=class extends Qt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=(n-t)/(i-t),u=1-l;for(let f=0;f!==a;++f)s[f]=o[h+f]*u+o[c+f]*l;return s}},Fi=class extends Qt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},We=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mi(t,this.TimeBufferType),this.values=Mi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mi(e.times,Array),values:Mi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ui(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Di(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bn:t=this.InterpolantFactoryMethodDiscrete;break;case Ai:t=this.InterpolantFactoryMethodLinear;break;case bi:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bn;case this.InterpolantFactoryMethodLinear:return Ai;case this.InterpolantFactoryMethodSmooth:return bi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Ka(i))for(let a=0,c=i.length;a!==c;++a){let h=i[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bi,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,h=e[a],l=e[a+1];if(h!==l&&(a!==1||h!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let m=t[u+d];if(m!==t[f+d]||m!==t[p+d]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=Ai;var Lt=class extends We{constructor(e,t,n){super(e,t,n)}};Lt.prototype.ValueTypeName="bool";Lt.prototype.ValueBufferType=Array;Lt.prototype.DefaultInterpolation=Bn;Lt.prototype.InterpolantFactoryMethodLinear=void 0;Lt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends We{};Ni.prototype.ValueTypeName="color";var Oi=class extends We{};Oi.prototype.ValueTypeName="number";var Bi=class extends Qt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),h=e*a;for(let l=h+a;h!==l;h+=4)de.slerpFlat(s,0,o,h-a,o,h,c);return s}},Xn=class extends We{InterpolantFactoryMethodLinear(e){return new Bi(this.times,this.values,this.getValueSize(),e)}};Xn.prototype.ValueTypeName="quaternion";Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Dt=class extends We{constructor(e,t,n){super(e,t,n)}};Dt.prototype.ValueTypeName="string";Dt.prototype.ValueBufferType=Array;Dt.prototype.DefaultInterpolation=Bn;Dt.prototype.InterpolantFactoryMethodLinear=void 0;Dt.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends We{};zi.prototype.ValueTypeName="vector";var ki=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,o,a),s=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let p=h[u],d=h[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return d}return null}}},_o=new ki,Vi=class{constructor(e){this.manager=e!==void 0?e:_o,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr="\\[\\]\\.:\\/",$a=new RegExp("["+hr+"]","g"),ur="[^"+hr+"]",ja="[^"+hr.replace("\\.","")+"]",Qa=/((?:WC+[\/:])*)/.source.replace("WC",ur),ec=/(WCOD+)?/.source.replace("WCOD",ja),tc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ur),nc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ur),ic=new RegExp("^"+Qa+ec+tc+nc+"$"),sc=["material","materials","bones","map"],$s=class{constructor(e,t,n){let i=n||fe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fe=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($a,"")}static parseTrackName(e){let t=ic.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);sc.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[i];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=$s;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");var rc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oc=`#ifdef USE_ALPHAHASH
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
#endif`,ac=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uc=`#ifdef USE_AOMAP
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
#endif`,fc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dc=`#ifdef USE_BATCHING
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
#endif`,pc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_c=`#ifdef USE_IRIDESCENCE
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
#endif`,xc=`#ifdef USE_BUMPMAP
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
#endif`,yc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ac=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ec=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cc=`#define PI 3.141592653589793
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
} // validated`,Rc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pc=`vec3 transformedNormal = objectNormal;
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
#endif`,Ic=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Oc=`#ifdef USE_ENVMAP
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
#endif`,Bc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zc=`#ifdef USE_ENVMAP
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
#endif`,kc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vc=`#ifdef USE_ENVMAP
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
#endif`,Hc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qc=`#ifdef USE_GRADIENTMAP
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
}`,Yc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kc=`uniform bool receiveShadow;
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
#endif`,$c=`#ifdef USE_ENVMAP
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
#endif`,jc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,el=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nl=`PhysicalMaterial material;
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
#endif`,il=`struct PhysicalMaterial {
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
}`,sl=`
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
#endif`,rl=`#if defined( RE_IndirectDiffuse )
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
#endif`,ol=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,al=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ll=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ul=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pl=`#if defined( USE_POINTS_UV )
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
#endif`,ml=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_l=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yl=`#ifdef USE_MORPHTARGETS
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
#endif`,Ml=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Al=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,El=`#ifdef USE_NORMALMAP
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
#endif`,Cl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Il=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ll=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ul=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ol=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gl=`float getShadowMask() {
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
}`,Wl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xl=`#ifdef USE_SKINNING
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
#endif`,ql=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yl=`#ifdef USE_SKINNING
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
#endif`,Zl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$l=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jl=`#ifdef USE_TRANSMISSION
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
#endif`,Ql=`#ifdef USE_TRANSMISSION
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
#endif`,eh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,th=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ih=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rh=`uniform sampler2D t2D;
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
}`,oh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ah=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ch=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hh=`#include <common>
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
}`,uh=`#if DEPTH_PACKING == 3200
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
}`,fh=`#define DISTANCE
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
}`,dh=`#define DISTANCE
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
}`,ph=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gh=`uniform float scale;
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
}`,vh=`uniform vec3 diffuse;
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
}`,_h=`#include <common>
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
}`,xh=`uniform vec3 diffuse;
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
}`,yh=`#define LAMBERT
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
}`,Mh=`#define LAMBERT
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
}`,bh=`#define MATCAP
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
}`,Sh=`#define MATCAP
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
}`,wh=`#define NORMAL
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
}`,Ah=`#define NORMAL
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
}`,Th=`#define PHONG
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
}`,Eh=`#define PHONG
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
}`,Ch=`#define STANDARD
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
}`,Rh=`#define STANDARD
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
}`,Ph=`#define TOON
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
}`,Ih=`#define TOON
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
}`,Lh=`uniform float size;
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
}`,Dh=`uniform vec3 diffuse;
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
}`,Uh=`#include <common>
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
}`,Fh=`uniform vec3 color;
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
}`,Nh=`uniform float rotation;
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
}`,Oh=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:rc,alphahash_pars_fragment:oc,alphamap_fragment:ac,alphamap_pars_fragment:cc,alphatest_fragment:lc,alphatest_pars_fragment:hc,aomap_fragment:uc,aomap_pars_fragment:fc,batching_pars_vertex:dc,batching_vertex:pc,begin_vertex:mc,beginnormal_vertex:gc,bsdfs:vc,iridescence_fragment:_c,bumpmap_pars_fragment:xc,clipping_planes_fragment:yc,clipping_planes_pars_fragment:Mc,clipping_planes_pars_vertex:bc,clipping_planes_vertex:Sc,color_fragment:wc,color_pars_fragment:Ac,color_pars_vertex:Tc,color_vertex:Ec,common:Cc,cube_uv_reflection_fragment:Rc,defaultnormal_vertex:Pc,displacementmap_pars_vertex:Ic,displacementmap_vertex:Lc,emissivemap_fragment:Dc,emissivemap_pars_fragment:Uc,colorspace_fragment:Fc,colorspace_pars_fragment:Nc,envmap_fragment:Oc,envmap_common_pars_fragment:Bc,envmap_pars_fragment:zc,envmap_pars_vertex:kc,envmap_physical_pars_fragment:$c,envmap_vertex:Vc,fog_vertex:Hc,fog_pars_vertex:Gc,fog_fragment:Wc,fog_pars_fragment:Xc,gradientmap_pars_fragment:qc,lightmap_pars_fragment:Yc,lights_lambert_fragment:Zc,lights_lambert_pars_fragment:Jc,lights_pars_begin:Kc,lights_toon_fragment:jc,lights_toon_pars_fragment:Qc,lights_phong_fragment:el,lights_phong_pars_fragment:tl,lights_physical_fragment:nl,lights_physical_pars_fragment:il,lights_fragment_begin:sl,lights_fragment_maps:rl,lights_fragment_end:ol,logdepthbuf_fragment:al,logdepthbuf_pars_fragment:cl,logdepthbuf_pars_vertex:ll,logdepthbuf_vertex:hl,map_fragment:ul,map_pars_fragment:fl,map_particle_fragment:dl,map_particle_pars_fragment:pl,metalnessmap_fragment:ml,metalnessmap_pars_fragment:gl,morphinstance_vertex:vl,morphcolor_vertex:_l,morphnormal_vertex:xl,morphtarget_pars_vertex:yl,morphtarget_vertex:Ml,normal_fragment_begin:bl,normal_fragment_maps:Sl,normal_pars_fragment:wl,normal_pars_vertex:Al,normal_vertex:Tl,normalmap_pars_fragment:El,clearcoat_normal_fragment_begin:Cl,clearcoat_normal_fragment_maps:Rl,clearcoat_pars_fragment:Pl,iridescence_pars_fragment:Il,opaque_fragment:Ll,packing:Dl,premultiplied_alpha_fragment:Ul,project_vertex:Fl,dithering_fragment:Nl,dithering_pars_fragment:Ol,roughnessmap_fragment:Bl,roughnessmap_pars_fragment:zl,shadowmap_pars_fragment:kl,shadowmap_pars_vertex:Vl,shadowmap_vertex:Hl,shadowmask_pars_fragment:Gl,skinbase_vertex:Wl,skinning_pars_vertex:Xl,skinning_vertex:ql,skinnormal_vertex:Yl,specularmap_fragment:Zl,specularmap_pars_fragment:Jl,tonemapping_fragment:Kl,tonemapping_pars_fragment:$l,transmission_fragment:jl,transmission_pars_fragment:Ql,uv_pars_fragment:eh,uv_pars_vertex:th,uv_vertex:nh,worldpos_vertex:ih,background_vert:sh,background_frag:rh,backgroundCube_vert:oh,backgroundCube_frag:ah,cube_vert:ch,cube_frag:lh,depth_vert:hh,depth_frag:uh,distanceRGBA_vert:fh,distanceRGBA_frag:dh,equirect_vert:ph,equirect_frag:mh,linedashed_vert:gh,linedashed_frag:vh,meshbasic_vert:_h,meshbasic_frag:xh,meshlambert_vert:yh,meshlambert_frag:Mh,meshmatcap_vert:bh,meshmatcap_frag:Sh,meshnormal_vert:wh,meshnormal_frag:Ah,meshphong_vert:Th,meshphong_frag:Eh,meshphysical_vert:Ch,meshphysical_frag:Rh,meshtoon_vert:Ph,meshtoon_frag:Ih,points_vert:Lh,points_frag:Dh,shadow_vert:Uh,shadow_frag:Fh,sprite_vert:Nh,sprite_frag:Oh},D={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},xo={basic:{uniforms:Le([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Le([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.fog,D.lights,{emissive:{value:new ve(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Le([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.fog,D.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Le([D.common,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.roughnessmap,D.metalnessmap,D.fog,D.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Le([D.common,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.gradientmap,D.fog,D.lights,{emissive:{value:new ve(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Le([D.common,D.bumpmap,D.normalmap,D.displacementmap,D.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Le([D.points,D.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Le([D.common,D.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Le([D.common,D.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Le([D.common,D.bumpmap,D.normalmap,D.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Le([D.sprite,D.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Le([D.common,D.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Le([D.lights,D.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};xo.physical={uniforms:Le([xo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var en=(1+Math.sqrt(5))/2,wn=1/en,Z0=[new A(-en,wn,0),new A(en,wn,0),new A(-wn,0,en),new A(wn,0,en),new A(0,en,-wn),new A(0,en,wn),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];var J0=new Float32Array(16),K0=new Float32Array(9),$0=new Float32Array(4);var j0={[js]:Qs,[er]:ir,[tr]:sr,[On]:nr,[Qs]:js,[ir]:er,[sr]:tr,[nr]:On};var vt={M:{local:[-.04462028294801712,-.003953742794692516,-5966066751739163e-24,-327132824952045e-27,-3146348319660319e-22,.11343982070684433,.99354487657547,.9999998807907104,.9999998807907104,1],matrix:[15437974454357573e-24,.011258482933044434,-.9999367594718933,.8534073233604431,14027805264049675e-22,-.9999366402626038,-.011258481070399284,.020573949441313744,-1,-14025176824361552e-22,-31230364072598604e-24,7150254077714635e-23,0,0,0,1]},F:{local:[-.03881515562534332,-.003953742794692516,-59661395823695784e-25,-1635959976428042e-28,-21827025875609252e-23,.07869631797075272,.9968986511230469,1,1,1],matrix:[22398818089186534e-23,.15031321346759796,-.9886385202407837,.8561133146286011,13004143966099946e-22,-.9886385798454285,-.15031319856643677,.1369534581899643,-1,-12519710708147613e-22,-4169124565578386e-22,39349049529846525e-23,0,0,0,1]}};var Qe={Head:[2183231598,96688289],Right_Finger41:[2375166188,2927901727],Left_Finger42:[2485661007,220298485],Spine1:[2753558450,3243880305],RightArm:[2903182861,92030410],RightHand:[2927901727,1507255706],LeftLeg:[2989321275,4009306173],LeftToe:[3036223317,3950274865],Left_Weapon:[3097930275,1892485702],LeftForeArm:[3165100090,1604555488],Spine:[3243880305,1529948125],Left_Finger22:[3262286537,1534843763],Right_Finger31:[3268656683,2927901727],LeftClav:[3677713299,2753558450],Left_Finger32:[3681139592,1113647666],Right_Finger21:[3687354218,2927901727],Left_Finger12:[3915372810,1884719280],Right_Finger01:[3925798376,2927901727],Left_Spine_Backpack:[3941857333,2753558450],LeftAnkle:[3950274865,2989321275],LeftLegUpper:[4009306173,1529948125],Left_Finger02:[4031047755,1766701553],Right_Finger11:[4041596073,2927901727],Hips_Dummy:[4046623703,1529948125],RightAnkle:[4179478871,1082519766],RightClav:[92030410,2753558450],Neck:[96688289,2753558450],Left_Finger41:[220298485,1892485702],Right_Finger42:[345733462,2375166188],Right_Spine_Weapon:[640639971,2753558450],RightLegUpper:[952826536,1529948125],RightLeg:[1082519766,952826536],Left_Finger31:[1113647666,1892485702],Right_Finger22:[1120001744,3687354218],Left_Spine_Weapon:[1121682369,2753558450],RightToe:[1179749304,4179478871],RightForeArm:[1507255706,2903182861],Hips:[1529948125,2018908708],Left_Finger21:[1534843763,1892485702],Right_Finger32:[1541074833,3268656683],Right_Weapon:[1574426499,2927901727],LeftArm:[1604555488,3677713299],Left_Finger01:[1766701553,1892485702],Right_Finger12:[1777110291,4041596073],Left_Finger11:[1884719280,1892485702],LeftHand:[1892485702,3165100090],Right_Finger02:[1895283794,3925798376],Bip01:[2018908708,858159017]};var Ut={arm:[["arm","Chi\u1EC1u d\xE0i tay","*Arm","x"],["fore","D\xE0i c\u1EB3ng tay","*ForeArm","x"],["width","\u0110\u1ED9 d\xE0y tay","*Arm","yz"],["palm","C\u1EE1 b\xE0n tay","*Hand","xyz"],["pole","Tay c\u1ED9t","*_Finger#","w"]],shoulder:[["shoulder","\u0110\u1ED9 d\xE0i vai","*Clav","x"],["shoulderW","\u0110\u1ED9 d\xE0y vai","*Clav","yz"],["shoulderPole","Vai c\u1ED9t","*Clav","w"]],head:[["headMode","G\u1EAFn \u0111\u1EA7u","Head","!"],["head","Chi\u1EC1u d\xE0i \u0111\u1EA7u","Head","x"],["wide","Chi\u1EC1u r\u1ED9ng \u0111\u1EA7u","Head","z"],["depth","Chi\u1EC1u s\xE2u \u0111\u1EA7u","Head","y"],["neck","Chi\u1EC1u d\xE0i c\u1ED5","Neck","x"],["neckW","\u0110\u1ED9 d\xE0y c\u1ED5","Neck","yz"],["hpX","V\u1ECB tr\xED \u0111\u1EA7u X","Head","X"],["hpY","V\u1ECB tr\xED \u0111\u1EA7u Y","Head","Y"],["hpZ","V\u1ECB tr\xED \u0111\u1EA7u Z","Head","Z"],["headPole","\u0110\u1EA7u c\u1ED9t","Head","w"]],torso:[["stature","Chi\u1EC1u cao to\xE0n th\xE2n","Hips","x"],["size","K\xEDch c\u1EE1 to\xE0n th\xE2n","Bip01","xyz"],["breadth","Chi\u1EC1u r\u1ED9ng to\xE0n th\xE2n","Hips","z"],["bodyDepth","\u0110\u1ED9 d\xE0y to\xE0n th\xE2n","Hips","y"],["height","Chi\u1EC1u d\xE0i th\xE2n tr\xEAn","Spine","x"],["chest","Chi\u1EC1u r\u1ED9ng th\xE2n","Spine","z"],["thick","Chi\u1EC1u s\xE2u th\xE2n","Spine","y"]],gun:[["gunX","Chi\u1EC1u d\xE0i \xB7 X","Weapon","x"],["gunY","Chi\u1EC1u cao \xB7 Y","Weapon","y"],["gunZ","B\u1EC1 d\xE0y \xB7 Z","Weapon","z"]],leg:[["leg","Chi\u1EC1u d\xE0i ch\xE2n","*LegUpper","x"],["calf","D\xE0i c\u1EB3ng ch\xE2n","*Leg","x"],["legW","\u0110\u1ED9 d\xE0y ch\xE2n","*LegUpper","yz"],["foot","C\u1EE1 b\xE0n ch\xE2n","*Ankle","xyz"],["legPole","Ch\xE2n c\u1ED9t","*Toe","w"]]};var yo={R:"Right_Weapon",L:"Left_Weapon",BR:"Right_Spine_Weapon",BL:"Left_Spine_Weapon"},Hi={R:"Tay ph\u1EA3i",L:"Tay tr\xE1i",BR:"L\u01B0ng ph\u1EA3i",BL:"L\u01B0ng tr\xE1i"};function Mo(r){for(let e of["M","F"])for(let[t,n]of Object.entries(Ut))for(let[i,s,o,a]of n)for(let c of t==="gun"?Object.keys(yo):["arm","leg","shoulder"].includes(t)?["L","R"]:[""]){let h=t==="gun"?[yo[c]]:[o].flat().map(l=>l.replace("*",c==="L"?"Left":"Right").replace("#",e==="M"?"21":"11"));r({id:e+c+i,sex:e,tab:t,side:c,key:i,names:h,axes:a,label:s})}}var qn={M:[-.04462028294801712,-.003953742794692516,-5966066751739163e-24,.236369506],F:[-.03881515562534332,-.003953742794692516,-59661395823695784e-25,.303573161]},ce=["hpX","hpY","hpZ"],et=["npX","npY","npZ"],An={M:[-.14370475709438324,-.010202114470303059,-6007416430975354e-23,6180791284598336e-29,3991768551259156e-22,-.14392010867595673,.9895893335342407],F:[-.12443061918020248,-.02135535143315792,-667748309979288e-22,1330124161855184e-28,4947232241647725e-22,-.17836859822273254,.9839637875556946]},fr=r=>new de(...An[r].slice(3)).normalize();function Gi(r,e,t,n=1,i=[1,1,1]){let s=fr(r);if(t&&!Number.isFinite(t.q.w))throw Error("G\xF3c xoay c\u1ED5 trong t\u1EC7p kh\xE1c khung chu\u1EA9n. H\xE3y d\xF9ng b\u1EA3n c\xF3 li\xEAn k\u1EBFt \u0111\u1EA7u v\xE0 c\u1ED5 chu\u1EA9n.");let o=qn[r].slice(0,3),a=new A(...Wi(r,e)).sub(new A(...o));ne(Number.isFinite(n)&&n>=0&&n<=1,"T\u1EC9 l\u1EC7 di chuy\u1EC3n c\u1ED5 kh\xF4ng h\u1EE3p l\u1EC7.");let c=a.clone().multiplyScalar(n).applyQuaternion(s).add(new A(...An[r].slice(0,3)));return{pivot:o.map((l,u)=>n===1?l:(ne(Number.isFinite(i[u])&&Math.abs(i[u])>=1e-4,"H\xE3y t\u0103ng k\xEDch th\u01B0\u1EDBc c\u1ED5 tr\u01B0\u1EDBc khi di chuy\u1EC3n \u0111\u1EA7u."),Math.fround(l+a.getComponent(u)*(1-n)/i[u]))),neck:c.toArray().map(Math.fround)}}function bo(r,e){let t=et.map(n=>e(n));return t.every(Number.isFinite)?new A(...t).sub(new A(...An[r].slice(0,3))).applyQuaternion(fr(r).invert()).toArray():[0,0,0]}function So(r,e){let[t,n,i,s]=qn[r],o=Math.sqrt(1-s*s),[a,c,h]=bo(r,e);return{drop:(a*o+c*s)/.009,front:(-a*s+c*o)/.009,shift:h/.009}}function tn(r,e){let[t,n,i,s]=qn[r],o=Math.sqrt(1-s*s),a=e("headMode")===3,c=a?[0,0,0]:bo(r,e),h=a?1:e("neck")??1,l=a?1:e("neckW")??1,u=((e("hpX")-t)*h+c[0])/.009,f=((e("hpY")-n)*l+c[1])/.009,p=d=>Math.round(d*1e3)/1e3||0;return{drop:p(u*o+f*s),front:p(-u*s+f*o),shift:p(((e("hpZ")-i)*l+c[2])/.009)}}function Wi(r,{drop:e,front:t,shift:n}){let[i,s,o,a]=qn[r],c=Math.sqrt(1-a*a);return[i+.009*(c*e-a*t),s+.009*(a*e+c*t),o+.009*n].map(Math.fround)}var rv=Math.fround(.001),Yn={head:["head","wide","depth"],arm:["arm","width"],leg:["leg","legW"]},Ft={arm:"pole",leg:"legPole",shoulder:"shoulderPole",head:"headPole"};function Nt(r,e,t=""){return r==="head"&&e("headMode")===2||Yn[r].every(n=>Math.abs(e(n,t))<=.002)}function Xi(){let r={};for(let e of["M","F"])r[e+"pitch"]={id:e+"pitch",sex:e,tab:"head",key:"pitch",side:"",base:0,targets:[]};for(let e of["M","F"])et.forEach((t,n)=>{let i=e+t;r[i]={id:i,sex:e,tab:"head",key:t,side:"",base:An[e][n],targets:[]}});return Mo(e=>r[e.id]={...e,base:ce.includes(e.key)?qn[e.sex][ce.indexOf(e.key)]:1,targets:[]}),r}var Vh="Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c c\u1EA5u tr\xFAc x\u01B0\u01A1ng. H\xE3y ch\u1ECDn assetindexer UnityFS c\xF3 d\u1EEF li\u1EC7u UMA ch\u01B0a n\xE9n nh\u01B0 t\u1EC7p m\u1EABu.",ne=(r,e=Vh)=>{if(!r)throw Error(e)},nn=["handPosX","handPosY","handPosZ"],Hh={ML:[-.05334024131298065,-.0035147094167768955,-.0007634329376742244],FL:[-.05334022268652916,-.0035147476010024548,-.0007634067442268133],MR:[-.053340282291173935,-.0035147094167768955,.0007632470224052668],FR:[-.05334030091762543,-.0035146712325513363,.0007632446358911693]};function Gh(r,e,t,n){let i={};for(let s of["L","R"]){let o=s==="L",a=o?"Left":"Right",c=r+s,[h,l]=Qe[a+"_Weapon"],u=e.filter(b=>b.parent!==l||!t.has(l)||b.hash!==h&&(t.has(h)||b.name!=="bone_"+a+"_Weapon")?!1:n(b,0,3).every(M=>Number.isFinite(M)&&Math.abs(M)<100));if(u.length!==1)continue;let f=u[0],p=new Set,d=new ge,m=t.get(f.parent),g=!0;for(;m;){if(p.has(m.hash)){g=!1;break}p.add(m.hash);let b=new de(...n(m,3,4)),M=new A(...n(m,7,3));if(M.x===0||M.y===0||M.z===0||Math.abs(b.length()-1)>.005){g=!1;break}if(d.premultiply(new ge().compose(new A,b.normalize(),M)),m.hash===Qe.Bip01[0])break;m=t.get(m.parent)}g=g&&m?.hash===Qe.Bip01[0];let v=new Y().set(1,0,0,0,0,1,0,-1,0).multiply(new Y().setFromMatrix4(d)),S=Math.max(...v.elements.map(Math.abs)),T=v.determinant(),_=!g||!Number.isFinite(T)||Math.abs(T)<=Math.max(1e-24,1e-12*S**3);_&&v.identity(),i[s]={b:f,frame:v,rawOnly:_,inverse:v.clone().invert(),ref:Hh[c],renamed:f.name!=="bone_"+a+"_Weapon"}}return i}function qi(r,e,t){return new A().fromArray(e).sub(new A().fromArray(t)).applyMatrix3(r.frame).toArray()}function dr(r,e,t){return new A().fromArray(e).applyMatrix3(r.inverse).add(new A().fromArray(t)).toArray().map(Math.fround)}function Pe(r){let e=new DataView(r),t=new Uint8Array(r),n=d=>e.getUint32(d,!0),i=d=>e.getFloat32(d,!0),s=(d,m)=>String.fromCharCode(...t.subarray(d,d+m));ne(t.length>=256&&s(0,8)==="UnityFS\0","T\u1EC7p n\xE0y kh\xF4ng ph\u1EA3i assetindexer d\u1EA1ng UnityFS.");let o=12;for(let d=0;d<2;d++){for(;o<128&&t[o]!==0;)o++;ne(o<128),o++}let a=e.getUint32(o+4);ne(e.getUint32(o)===0&&a<=t.length&&a>o+20,"K\xEDch th\u01B0\u1EDBc t\u1EC7p UnityFS kh\xF4ng kh\u1EDBp. H\xE3y th\u1EED b\u1EA3n t\u1EA3i \u0111\u1EA7y \u0111\u1EE7.");let c=d=>{let m=-1,g=-1;for(;(m=t.indexOf(d.charCodeAt(0),m+1))!==-1&&m+d.length<=a;)s(m,d.length)!==d||m<4||n(m-4)!==d.length||(ne(g===-1,"T\u1EC7p c\xF3 nhi\u1EC1u b\u1ED9 x\u01B0\u01A1ng c\xF9ng t\xEAn. Kh\xF4ng th\u1EC3 x\xE1c \u0111\u1ECBnh \u0111\xFAng m\u1EE5c \u0111\u1EC3 s\u1EEDa."),g=m);return g},h={};function l(d){let m=d==="M"?"BaseBoneMale":"BaseBoneFemale",g=c(m+"_Mesh"),v=R=>g+4*Math.ceil((R-g)/4);ne(g>=4&&n(g-4)===m.length+5,"Thi\u1EBFu "+m+"_Mesh. Ch\u1ECDn t\u1EC7p assetindexer UMA c\xF3 d\u1EEF li\u1EC7u x\u01B0\u01A1ng ch\u01B0a n\xE9n.");let S=v(g+m.length+5);ne(n(S)===m.length&&s(S+4,m.length)===m),S=v(S+4+m.length),ne(n(S)===0&&n(S+4)===0);let T=n(S+8),_=S+12;ne(T>10&&T<400&&_+T*64<t.length);let b=_+T*64;for(;b<_+T*64+256&&n(b)===0;)b+=4;let M=n(b);ne(M>=T&&M<=400);let x=new Map,w=[];S=b+4;for(let R=0;R<M;R++){let z=n(S+40);ne(z>=1&&z<=128);let $=s(S+44,z).replace(/\0+$/,"");/^[\w .-]+$/.test($)||($="(\u0111\xE3 \u0111\u1ED5i t\xEAn)");let J=v(S+44+z),W={name:$,offset:S,len:z,end:J,hash:n(J),parent:n(J+4)};ne(!x.has(W.hash));for(let ue=0;ue<10;ue++)ne(Number.isFinite(i(S+4*ue)));w.push(W),x.set(W.hash,W),S=J+8}ne(S+12+4*T<=a&&n(S)===M&&n(S+8)===T);for(let R=0;R<T;R++){let z=x.get(n(S+12+4*R));ne(z&&!z.bind),z.bind=_+64*R+60,ne([4,8,12].every($=>Number.isFinite(i(z.bind-$))))}let E=x.get(2183231598),I=x.get(96688289),P=x.get(2753558450);ne(E&&I&&P&&I.parent===P.hash&&P.parent===Qe.Spine[0]&&x.has(P.parent));let L=I.name==="bone_Head"&&P.name==="bone_"&&E.parent===I.hash,B=E.parent===P.hash;ne(B||E.parent===I.hash,"Li\xEAn k\u1EBFt \u0111\u1EA7u \u0111\xE3 thay \u0111\u1ED5i. T\u1EC7p c\u1EA7n c\xF3 \u0111\u1EA7u n\u1ED1i v\u1EDBi c\u1ED5 ho\u1EB7c th\xE2n tr\xEAn.");let k=I.len===9&&P.len===11&&(L||I.name==="bone_Neck"&&P.name==="bone_Spine1"),Z=L?-1:1,K=(R,z,$)=>Array.from({length:$},(J,W)=>i(R.offset+(W+z)*4)),q=new de(...K(I,3,4));q.w*=Z;let G=new de(...K(E,3,4)),H=Math.abs(q.length()-1)<.01&&Math.abs(G.length()-1)<.01;q.normalize();let re=new A(...An[d].slice(0,3)),ie=new A(...K(E,0,3));B&&ie.sub(re).applyQuaternion(q.clone().invert());let C=x.get(3941857333),U=C?.name==="bone_Head"&&C.parent===P.hash?C:null,F=w.filter(R=>R.name==="bone_Head").length,N=I.name==="bone_Hips"||x.get(Qe.Hips[0])?.name==="bone_Neck",V=h[d]={swapped:N,bones:w,canCut:k,canAttach:H,hands:Gh(d,w,x,K),aux:U,named:F,head:E,neck:I,chest:P,q,origin:re,attitude:G,pos:ie.toArray().map(Math.fround),mode:L?2:B?3:1};return R=>{if(R==="Head")return E;if(R==="Neck")return I;let z=R==="Bip01"?R:"bone_"+R,[$,J]=Qe[R]||[],W=w.filter(pe=>pe.name===z),Q=x.get($)||(W.length===1?W[0]:null);if(R.endsWith("_Weapon")){if(!Q||Q.parent!==J||!x.has(J))return null}else ne(Q&&(Q.name===z||Q.parent===J),"Kh\xF4ng x\xE1c \u0111\u1ECBnh \u0111\u01B0\u1EE3c x\u01B0\u01A1ng "+R+".");return Q}}let u={M:l("M"),F:l("F")},f={},p=new Set;Mo(d=>{let m=[],g=h[d.sex];if(d.key==="headMode"){f[d.id]={...d,profile:g,targets:m,base:g.mode};return}for(let T of d.names){let _=u[d.sex](T);if(!_&&d.tab==="gun")return;for(let b of d.axes){let M=ce.includes(d.key),x=b==="w"?_.bind:_.offset+(M?0:28)+4*"xyz".indexOf(b.toLowerCase());ne(x>0&&x+4<=t.length&&!p.has(x)),p.add(x);let w=i(x);ne(Number.isFinite(w)&&(!M||Math.abs(w)<100),"V\u1ECB tr\xED \u0111\u1EA7u n\u1EB1m ngo\xE0i ph\u1EA1m vi h\u1ED7 tr\u1EE3."),m.push({at:x,orig:w,name:_.name,axis:b==="w"?"m33":(M?"V\u1ECB tr\xED ":"T\u1EC9 l\u1EC7 ")+b.toUpperCase()})}}let v=ce.includes(d.key)?g.pos[ce.indexOf(d.key)]:g.mode===2&&pr(d.key)?Math.abs(m[0].orig):m[0].orig,S=!ce.includes(d.key)&&Math.abs(v-1)<1e-5?1:v;f[d.id]={...d,targets:m,base:S}});for(let d of["M","F"]){et.forEach((S,T)=>{let _=d+S,b=h[d].neck,M=b.offset+T*4,x="XYZ"[T],w=i(M);ne(!p.has(M)&&Number.isFinite(w)&&Math.abs(w)<100),p.add(M),f[_]={id:_,key:S,sex:d,tab:"head",side:"",label:"V\u1ECB tr\xED c\u1ED5 "+x,rawPos:!0,base:w,targets:[{at:M,orig:w,name:b.name,axis:"V\u1ECB tr\xED "+x}]}});for(let[S,T]of Object.entries(h[d].hands))nn.forEach((_,b)=>{let M=d+S+_,x=T.b.offset+b*4,w="XYZ"[b],E=i(x);ne(!p.has(x)&&Number.isFinite(E)),p.add(x),f[M]={id:M,sex:d,tab:"gun",side:S,key:_,handPos:!0,rawPos:!0,base:E,label:"AIM \xB7 V\u1ECB tr\xED "+w,targets:[{at:x,orig:E,name:T.b.name,axis:"V\u1ECB tr\xED "+w}]}});let m=h[d],g=m.attitude.clone();m.mode===3&&g.premultiply(m.q.clone().invert()),f[d+"pitch"]={id:d+"pitch",key:"pitch",sex:d,tab:"head",side:"",label:"C\xFAi / ng\u1EA3 \u0111\u1EA7u",base:Xh(d,g),targets:[]};let v=h[d].aux;if(v)for(let[S,T]of _t.entries()){let _="aux_"+T,b=d+_,M="XYZ"[S%3],x=S<3,w=v.offset+(x?0:28)+4*(S%3),E=i(w);ne(!p.has(w)&&Number.isFinite(E)),p.add(w),f[b]={id:b,sex:d,tab:"head",side:"",key:_,aux:!0,rawPos:x,base:E,label:"M\u1EE5c ph\u1EE5 \xB7 "+(x?"V\u1ECB tr\xED ":"T\u1EF7 l\u1EC7 ")+M,targets:[{at:w,orig:E,name:v.name,axis:(x?"V\u1ECB tr\xED ":"T\u1EC9 l\u1EC7 ")+M}]}}}return f}var _t=["hpX","hpY","hpZ","head","depth","wide"];var pr=r=>r==="neck"||r==="neckW";function Yi(r,e,t){let n=r.slice(0),i=new DataView(n),s=c=>t[c]??e[c].base,o=(c,h)=>{ne(h.length<=c.len);for(let l=0;l<c.len;l++)i.setUint8(c.offset+44+l,h.charCodeAt(l)||0)},a=(c,h)=>h.forEach((l,u)=>{ne(Number.isFinite(l)),i.setFloat32(c+4*u,l,!0)});for(let[c,h]of Object.entries(t)){let l=e[c];if(ne(l&&Number.isFinite(h)&&(l.rawPos||ce.includes(l.key)?Math.abs(h)<100:Math.abs(h)<=1e5)),!(l.key==="headMode"||pr(l.key)||ce.includes(l.key)))for(let u of l.targets)ne(i.getFloat32(u.at,!0)===u.orig),i.setFloat32(u.at,h,!0)}for(let c of["M","F"]){let{head:h,neck:l,chest:u,q:f,origin:p,attitude:d,mode:m,canCut:g,canAttach:v}=e[c+"headMode"].profile,S=s(c+"headMode"),T=S===2,_=S===3;ne([1,2,3].includes(S)),m===2!==T&&(ne(g,"Gi\u1EEF nguy\xEAn li\xEAn k\u1EBFt c\u1ED5 \u0111\xE3 t\xF9y ch\u1EC9nh trong t\u1EC7p n\xE0y."),o(l,T?"bone_Head":"bone_Neck"),o(u,T?"bone_":"bone_Spine1"),i.setFloat32(l.offset+24,-i.getFloat32(l.offset+24,!0),!0));for(let M of["neck","neckW"]){let x=c+M;if(!(m===2===T&&!(x in t)))for(let w of e[x].targets)i.setFloat32(w.at,(T?-1:1)*(t[x]??Math.abs(w.orig)),!0)}let b=m===3!==_;if(b){ne(v,"G\xF3c xoay \u0111\xE3 s\u1EEDa kh\xF4ng h\u1ED7 tr\u1EE3 \u0111\u1ED5i \u0111i\u1EC3m g\u1EAFn \u0111\u1EA7u."),i.setUint32(h.end+4,_?u.hash:l.hash,!0);let M=(_?f.clone():f.clone().invert()).multiply(d).normalize();a(h.offset+12,M.toArray())}if(c+"pitch"in t){let M=t[c+"pitch"];ne(Math.abs(M)<=180&&d.length()>1e-7,"G\xF3c \u0111\u1EA7u kh\xF4ng h\u1EE3p l\u1EC7.");let x=d.clone().normalize();m===3&&x.premultiply(f.clone().invert()),x.multiply(new de().setFromAxisAngle(Wh,(e[c+"pitch"].base-M)*Math.PI/180)).normalize(),_&&x.premultiply(f),a(h.offset+12,x.toArray())}if(b||_&&ce.some(M=>c+M in t)){let M=new A(...ce.map(x=>s(c+x)));_&&M.applyQuaternion(f).add(p),a(h.offset,M.toArray())}else ce.forEach((M,x)=>{c+M in t&&i.setFloat32(h.offset+x*4,t[c+M],!0)})}return n}function mr(r,e,t){let n=Pe(r),i=s=>ne(s,"Gi\xE1 tr\u1ECB \u0111\u1EA7u ho\u1EB7c t\u1EF7 l\u1EC7 sau khi ghi kh\xF4ng kh\u1EDBp.");for(let s of["M","F"]){let o=a=>t[s+a]??e[s+a].base;i(o("headMode")===n[s+"headMode"].base);for(let a of ce)o("headMode")===3?i(Math.abs(o(a)-n[s+a].base)<2e-6+Math.abs(o(a))*2e-7):i(Math.fround(o(a))===n[s+a].targets[0].orig);for(let a of _t){let c=s+"aux_"+a;e[c]&&i(n[c]?.base===Math.fround(t[c]??e[c].base))}}for(let[s,o]of Object.entries(e))o.handPos&&i(n[s]?.handPos&&n[s].base===Math.fround(t[s]??o.base));for(let[s,o]of Object.entries(t)){let a=n[s];if(i(a),a.key==="pitch"){i(Math.abs(a.base-o)<1e-4);continue}a.key==="headMode"||ce.includes(a.key)||i(a.targets.every(c=>(pr(a.key)&&n[a.sex+"headMode"].base===2?-c.orig:c.orig)===Math.fround(o)))}}var Wh=new A(0,0,1);function Xh(r,e){let t=new de(...vt[r].local.slice(3,7)).normalize().invert().multiply(e.clone().normalize()),n=-360*Math.atan2(t.z,t.w)/Math.PI;return Math.fround((n+540)%360-180)}function gr(r,e,t=0,n={}){let i=Pe(r),s=Pe(e),o=new DataView(r),a=new DataView(e),c=(p,d,m,g)=>Array.from({length:g},(v,S)=>p.getFloat32(d.offset+4*(m+S),!0)),h=(p,d)=>new A(...c(p,d,0,3)),l=(p,d)=>new de(...c(p,d,3,4)).normalize(),u=(p,d)=>new A(...c(p,d,7,3));function f(p,d){let m=h(p,d.head),g=l(p,d.head),v=u(p,d.head);if(d.head.parent===d.neck.hash){let S=l(p,d.neck),T=u(p,d.neck);m.multiply(T).applyQuaternion(S).add(h(p,d.neck)),g.premultiply(S),v.multiply(T)}return{point:m,q:g,sz:v}}for(let p of["M","F"]){let g=function(){let b=vt[p].local,M=fr(p),x=p==="M"?new A(1,1,1):new A(1.0000001192092896,1.0000001192092896,1);return{point:new A(...b.slice(0,3)).multiply(x).applyQuaternion(M).add(new A(...An[p].slice(0,3))),q:M.multiply(new de(...b.slice(3,7)).normalize()),sz:x.multiply(new A(...b.slice(7)))}},d=i[p+"headMode"].profile,m=s[p+"headMode"].profile;if(m.mode===2)continue;let v=t||d.mode===2?g():f(o,d),S=f(a,m);if(v.point.equals(S.point)&&v.q.equals(S.q)&&v.sz.equals(S.sz))continue;let T=S.q.clone().multiply(v.q.clone().invert()).normalize(),_=S.sz.toArray().map((b,M)=>Math.abs(v.sz.getComponent(M))<1e-7?1:b/v.sz.getComponent(M));for(let b of m.bones){if(b.name!=="bone_Head"||b.hash===m.head.hash||b.parent!==m.chest.hash||![3097930275,3941857333].includes(b.hash)||t&&b.hash!==t||!t&&b.hash===m.aux?.hash&&_t.some(w=>p+"aux_"+w in n))continue;let M=h(a,b).sub(v.point).applyQuaternion(v.q.clone().invert()).multiply(new A(..._)).applyQuaternion(S.q).add(S.point),x=(w,E)=>E.forEach((I,P)=>{ne(Number.isFinite(I)&&Math.abs(I)<1e5,"Ph\u1EA7n \u0111\u1EA7u ph\u1EE5 v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n."),a.setFloat32(b.offset+4*(w+P),I,!0)});x(0,M.toArray()),!(t===3941857333&&d.aux)&&!v.q.equals(S.q)&&x(3,T.clone().multiply(new de(...c(a,b,3,4))).toArray()),v.sz.equals(S.sz)||x(7,u(a,b).multiply(new A(..._)).toArray())}}return Pe(e),e}var qh=["Clav","Arm","ForeArm","Hand","LegUpper","Leg","Ankle"],Yh=new Set(["Bip01","Hips","Spine","Head","Neck",...["Left","Right"].flatMap(r=>qh.map(e=>r+e))].map(r=>Qe[r][0])),wo=r=>r.slice(7).every(e=>Math.abs(e)<=.00101),De=r=>{throw new Error(r||"Kh\xF4ng \u0111\u1ED1i chi\u1EBFu \u0111\u01B0\u1EE3c l\u01B0\u1EDBi. H\xE3y d\xF9ng b\u1EA3n X\u01B0\u01A1ng ho\u1EB7c n\u1EA1p l\u1EA1i b\u1EA3n g\u1ED1c.")};function Ji(r,e,t){return Array.from({length:t},(n,i)=>r.getFloat32(e+4*i,!0))}function Ao(r){let e=new de(...r.slice(3,7));return(e.length()<1e-8||r.slice(7).some(t=>Math.abs(t)<1e-6||Math.abs(t)>100))&&De(),new ge().compose(new A(...r.slice(0,3)),e.normalize(),new A(...r.slice(7)))}function Zi(r,e){let t=Ji(r,e,16);return(t.some(n=>!Number.isFinite(n))||t.slice(12,15).some(n=>Math.abs(n)>1e-6))&&De(),t[15]=1,new ge().fromArray(t).transpose()}function To(r,e){r.elements.every((t,n)=>Number.isFinite(t)&&Number.isFinite(e.elements[n])&&Math.abs(t-e.elements[n])<=4e-5*(1+Math.abs(e.elements[n])))||De()}function Ki(r,e){(!r||r.byteLength!==e.byteLength)&&De();let t=Pe(r),n=Pe(e),i=e.slice(0),s=new DataView(r),o=new DataView(e),a=new DataView(i),c=[];for(let h of["M","F"]){let l=t[h+"headMode"].profile,u=n[h+"headMode"].profile,f=u.bones,p=new Map(f.map(M=>[M.hash,M])),d=new Map(l.bones.map(M=>[M.hash,M]));(f.length!==l.bones.length||d.size!==f.length||p.size!==f.length)&&De();let m=new Map,g=new Map,v=new Set;for(let M=0;M<f.length;M++){let x=f[M],w=d.get(x.hash);(!w||!!x.bind!=!!w.bind)&&De(),x.parent!==w.parent&&![Qe.Head[0],3097930275,3941857333].includes(x.hash)&&De();let E=Ji(o,x.offset,10),I=Ji(s,w.offset,10),P=Yh.has(x.hash)&&!wo(E)&&!wo(I),L=P?I:E;if((x.parent!==w.parent||x.name!==w.name)&&P&&(x.parent!==w.parent&&L.splice(0,7,...E.slice(0,7)),x.name!==w.name&&x.hash===Qe.Neck[0]&&l.mode!==u.mode&&L.splice(3,7,...E.slice(3))),E.some((k,Z)=>k!==L[Z])){v.add(x.hash);for(let k=0;k<10;k++)L[k]!==E[k]&&a.setFloat32(x.offset+4*k,L[k],!0)}m.set(x.hash,L),g.set(x.hash,E)}let S=0,T=new Set,_=new Set;for(let M of f){if(!M.bind||!v.size)continue;let x=M,w=[],E=new Set;for(;x;)E.has(x.hash)&&De(),E.add(x.hash),w.unshift(x.hash),x=p.get(x.parent);if(!w.some(G=>v.has(G)))continue;for(let G of w)v.has(G)&&T.add(G);let I=w.slice(w.findIndex(G=>v.has(G))),P=G=>I.reduce((H,re)=>H.multiply(Ao(G.get(re))),new ge),L=P(m),B=P(g),k=M.bind-60,Z=Zi(o,k),K=B.clone().multiply(Z);Math.abs(L.determinant())<1e-12&&De();let q=L.clone().invert().multiply(K).transpose().toArray();for(let G=0;G<12;G++){let H=Math.fround(q[G]);(!Number.isFinite(H)||Math.abs(H)>1e5)&&De(),a.setFloat32(k+G*4,H,!0)}a.getUint32(M.bind,!0)!==o.getUint32(M.bind,!0)&&De(),To(L.multiply(Zi(a,k)),K),_.add(M.hash),S++}T.size!==v.size&&De("C\xF3 x\u01B0\u01A1ng \u0111\xE3 ch\u1EC9nh nh\u01B0ng thi\u1EBFu ma tr\u1EADn l\u01B0\u1EDBi con. H\xE3y xu\u1EA5t b\u1EA3n X\u01B0\u01A1ng.");let b=(M,x)=>{let w=new Map,E=new Set;function I(P){if(!x.has(P))return new ge;if(w.has(P))return w.get(P);E.has(P)&&De(),E.add(P);let L=x.get(P),B=I(L.parent).clone().multiply(Ao(Ji(M,L.offset,10)));return E.delete(P),w.set(P,B),B}return I};if(S){let M=b(o,p),x=b(a,p);for(let w of f){if(!w.bind)continue;let E=w.bind-60;a.getUint32(w.bind,!0)!==o.getUint32(w.bind,!0)&&De(),_.has(w.hash)&&To(x(w.hash).clone().multiply(Zi(a,E)),M(w.hash).clone().multiply(Zi(o,E)))}}c.push((h==="M"?"Nam":"N\u1EEF")+" \xB7 "+v.size+" x\u01B0\u01A1ng \xB7 "+S+" ma tr\u1EADn")}return Pe(i),{output:i,report:c.join(`
`)}}var Eo={M:{"92030410":"CUxov3qhdLpgKtc+NY2cvrPNybzfln8/TcpQvcRfajzIy9a+n9xnvSXuZ7+FPzw/","96688289":"z/etNNkKcj7rvni/RT1IP/R6wTXrvni/2wpyvvR2VT4AAIC/rrextRz8L7VzbCA1","220298485":"5Bm8PpwkA75g1Gs/e/+7viqYbT8sa2O8Ln++vrmu8z6ojHc99N19PxT86D1vp5m9","345733462":"s8ycvckn8r2Lcn0/o6LzvnvHfr/6ZlG9yyCqvequsz7Vi3c99919vwn86L0ap5k9","640639971":"77Uetlilf7/hXVc90t0zPRSUtLbgXVe9VqV/v/lcNT8AAIA/DnsxtvonsLaJm5k9","952826536":"tS/tvSiHSb0a930/Stf0vvaijD3qLH+/66YpvaI8iTxAq30/3bGBPYhX8z3l3dy9","1082519766":"oFzovQHSqL1UeH0/vzeIvuV4lD33nH6/dJGYvcQS0jxAq30/5rGBPYVX8z3l3dy9","1113647666":"/4rJPm6kNr0PDms/N5W2vucfaz/R1Hk9ChbIvp6u9z75Ax69q0R/P8cLhT0cXJC9","1120001744":"43GzvgODSb1ebm8/axW2vh+fb7/kZlc92Suyvixm8D4hVgO92lV/v3sOhL1eVmU9","1121682369":"77Uetlilf7/hXVc9sd0zPRSUtLbgXVe9VqV/vwZdNT8AAIA/DnsxtvonsLaql5m9","1179749304":"nH/tvddFfj/uFIuy0txEPeyA7bE4GIUyAQCAPy1HsrvWRX4/mn/tPU0nrjEzs9G9","1507255706":"ZM0ivxeunj3AkEQ/MUXJvjZR7zyGJH8/IWqcvVpdlTwMbEW/IiHWvCrWIr+6ExA/","1534843763":"EwgOP2sNE72iyVQ/hmiFvujTVD/LsH89Pl4Nv2PNCT9GUwO92lV/P34OhD1kVmW9","1541074833":"n81+vkuiWr07knc/qJHQvk7Ad78RCVs9UPd7vrdn2j7EBh69qkR/v8QLhb0XXJA9","1574426499":"GwgOv+MLE72gyVQ/hWiFvuHTVL86s389PV4Nv2DNCT8jVgO91VV/v4gOhL2KVmU9","1604555488":"q+UiP9gnfjo+fEU/1/AGv4EloDyO6X8/4mOOvF0aQ7wJbEW/iiXWPCfWIj+5ExC/","1766701553":"oL6DPgzqwT5wlmM/XznPvrNZxr4EHWI/hD+Hvop9Bz1DoWK/AomNvrV8vz5A7OK+","1777110291":"B1q0vqPClDvUlm8/0ea2vkEzb7+qJGM9UzK0vlF48D5wIFu9eZp/v5CLerx+HNc8","1884719280":"hXv2Pj6sSjxAXGA/v+WdvuD2Xz8zMF49gnD2vr8BBD+QHVu9d5p/P4qLejx/HNe8","1892485702":"RlYcP0yKTz2QTUo/Z7iNviHtST8fj0k9itocvwqjDT+7OI+9T1x/P7tyIrzNH/S8","1895283794":"hbeVvonFlj4e6mg/rorEvk8puT6TMGo/RSw4vjm7ObsyoWK/U4mNPrJ8v7497OI+","2183231598":"d5yEMoB1ODzb+3+/53haPyxHvDXZ+3+/fnU4vLOKqDwAAIC/JD68tSYiBrPwjJkz","2375166188":"7Rm8vlgkA75i1Gs/gP+7viqYbb+eYGO8K3++vrWu8z7TiXc9+d19vxD86L1tp5k9","2485661007":"lMycPecn8r2Kcn0/oqLzvnjHfj9daVG90CCqvequsz42jnc98919Pw386D0tp5m9","2753558450":"uMWTs56YTb1jrX+/V1sqP49/vDVlrX+/oJhNPT7kB70AAIC/Dsy7tVB8FTQIHeCz","2903182861":"rOUiv8Ccfjo+fEU/1vAGv8UfoLyR6X8/5WOOvF4aQ7wMbEW/HSHWvCrWIr+6ExA/","2927901727":"RVYcvxOMTz2PTUo/Z7iNvh/tSb9qkUk9itocvwyjDT8sOo+9T1x/v7NyIjzSH/Q8","2989321275":"bFzoPSvSqL1TeH0/wDeIvk56lL3znH6/dpGYvcgS0jw9q30/TbOBvW5X873c3dw9","3036223317":"CoHtPdFFfj8tFYuy0txEPamA7TFEGIUyAQCAPy1HsrvTRX4/CIHtvZgorrEos9E9","3097930275":"DwgOPxoNE72ZyVQ/hGiFvubTVD/YsH89Ol4Nv2HNCT+AUwO921V/P2IOhD1IVmW9","3165100090":"aM0iPyutnj3CkEQ/M0XJvnxL77yEJH8/IGqcvVhdlTwMbEW/jCXWPCjWIj+6ExC/","3243880305":"gMxzKAAAyC4BAIC/ODAJPyZEvDUAAIC/AADILheAhTkAAIC/JkS8tQDcNCkA6Eey","3262286537":"33GzPgqESb1cbm8/aRW2viGfbz8uZFc93iuyvjBm8D44UwO92lV/P3wOhD1gVmW9","3268656683":"A4vJvkujNr0RDms/OJW2vuMfa79/13k9CRbIvpyu9z7kBh69qkR/v8cLhb0dXJA9","3677713299":"BkxoP9dHdbphKtc+No2cvnXTyTzhln8/UcpQvctfajzDy9a+291nPSruZz+GPzy/","3681139592":"nc1+PgSjWr03knc/p5HQvlPAdz9CBls9V/d7vrhn2j7dAx69q0R/P8cLhT0WXJC9","3687354218":"FggOv80LE72fyVQ/hmiFvubTVL83s389Pl4Nv2TNCT8sVgO92lV/v30OhL1lVmU9","3915372810":"B1q0PoC6lDvUlm8/0Oa2vkQzbz/2IWM9VzK0vlN48D6IHVu9d5p/P5CLejx9HNe8","3925798376":"er6DviTqwT5wlmM/YDnPvgJaxj7zHGI/hj+Hvpx9Bz0zoWK/T4mNPrR8v7497OI+","3941857333":"nssttgj+f79dvv27AWOtPXeW2bZYvv07Bf5/v3RJPj/7/38/mmsqthFB2rZxWqM2","3950274865":"3D80qAAASKgBAIA/7NR3vQqB7b3RRX6/AAAAAD1QiTzTRX4/CIHtvQBAHKkqs9E9","4009306173":"iy/tPX+HSb0Y930/Sdf0vmOkjL3nLH+/8KYpvaU8iTw9q30/RbOBvXFX873d3dw9","4031047755":"oreVPm3Flj4h6mg/r4rEvvsoub6jMGo/Qyw4voC7ObtBoWK/AYmNvrZ8vz5A7OK+","4041596073":"hXv2vs2xSjxAXGA/vuWdvt32X7+8Ml49gnD2vr4BBD9xIFu9eZp/v5qLeryEHNc8","4046623703":"K4AXqgAAyCkAAIC/ms/5Pu7uPrYAAIC/AADIKQAAAKkAAIC/7u4+NgC6QqoAAAAA","4179478871":"Ij6xpwAAyKgBAIA/69R3vZ5/7T3XRX6/AADIKDlQiTzWRX4/nH/tPQAArykys9G9"},F:{"92030410":"bnhzv0kXgTzKAp4+MoNivvJbxjXCqn8/39pQvSjg+Dx8N56+iKFGvV0nc7/U00Q/","96688289":"ytvyNPFtmz4963O/OQNJP2a0tTU763O/822bvtgAiD4AAIC/ybKatSsFYrXpxUo1","218011720":"YEgWv42Rij6DUkM/FE/dvh3vqz0PLnU/Ed6Mvm7ZIT4QIU6/NJnHvVi/Fb9TjAU/","520021615":"akgWP1WRij6BUkM/LoC8vs101r0cvnU/DxaFvgcAFD5bgU2/OeKUPTOEFz9rjAa/","640639971":"G7Mmtlulf780Xlc9wfjrPO7JtLYzXle9VqV/v0FsOT8AAIA/Fns5tvonsLatm5k9","952826536":"Me+nvZKAfDx/G38/8OALv4bjqzvQ9n+/DjaCPB1CFLxoIn8/kv/VO8y+pz1XisS9","1082519766":"cHymvVCaiL2qlH4/mxecvs/qQzymbH+/uQ2HvRhJgzxoIn8/ZgDWO8u+pz1XisS9","1120001744":"MfKZPojiRj1d1nM/xe0Tv2BVbb8azGC+1JGbPkqvnz2FOWU+GXJ5v4P2q7zdTnq9","1121682369":"G7Mmtlulf780Xlc9i/jrPO7JtLYzXle9VqV/v01sOT8AAIA/Fns5tvonsLaGl5m9","1179749304":"12lgvtnGeT+Q1LGyWwFhPbVLGbO+ymIyAQCAP4HG4jnZxnk/12lgPrckCTP0Ybm9","1529948125":"ADaNJAAAAAAAAIC/o3ANPwwRQbYAAIC/AAAAAAACli8AAIC/DBFBNoBCjaSvglim","1534843763":"ExMXPhf4Yb3tzXw/djIAv8ugdj/3MV++P9ofvp9+qD5VOmU+CnJ5P3v2qzzkTno9","1574426499":"9YsCv4DIhj0ukVs/5sqnvoEuXL+o0La8SHkCv7Wp/z4D9Wu8j2F/v0I7iz3PhHO9","1604555488":"+2cTP9s/W71r2lA/6c4Xvwq4BT53tn0/gFXevLz8tDyFnU6/mjD6PengEz9tdQS/","1766701553":"n5ihPtympD4AimQ/dyjVvtGPur29XXI/zx+evssjST4Ay3G/hk+EPCn9pz5R7su+","1777110291":"mvjlPZCxpj2rhn0/jdILv/H1eb8brkY+MhTCPerfXT6c3Dy+9ER6v4dhzz0K+C29","1884719280":"tIKPPjqxGj4CrXI/a6Xgvt4ocT8S9xU+MZCavvDe0z7K2zy++0R6P39hz70R+C09","1892485702":"Q9cRPzvzFD4LE08/aomsvhoIUj/2LC+9cPQRv/t9BD+X/UW9YAp9Py8nE74ONLk9","1895283794":"yhenvin6Iz5YfG4/27bUvl+WGT2iqXw/DUYgvnxsBD4By3G/kEmEvCv9p75U7ss+","2183231598":"Z4FwNLXrGT5qF32/PipbP+aJrjVrF32/tOsZvoc9DD4AAIC/ZgmotQPU37TsQNM0","2753558450":"fJ+gs+yYTb1jrX+/zDw0P7eErDVlrX+/7phNPeudRb0AAIC/CsyrtYl8FTTQxgO0","2903182861":"/WcTvw4+W71w2lA/684Xv0W3Bb5/tn0/g1XevL38tDyMnU6/Wy/6vergE79tdQQ/","2927901727":"PtcRv63zFD4JE08/aImsvh4IUr9nKi+9cvQRv/x9BD+vAEa9Xgp9vzEnEz4ONLm9","2989321275":"Q3ymPXKaiL2olH4/mhecvh33Q7ymbH+/uQ2HvRpJgzxmIn8/DxnWu7e+p71LisQ9","3036223317":"kGpgPs/GeT9CGbGzWQFhPeIEpTP5cZAzAACAPwbG4jnMxnk/kGpgvuRZgbPpYbk9","3097930275":"+IsCP+fHhj0gkVs/3Mqnvn4uXD892La8TXkCv7ep/z7E5Wu8kmF/P747i72vhXM9","3243880305":"7MLhM8p8kD2zXH+/FXEYP8HDrDWxXH+/ynyQvb8CFz0AAIC/tFartdgbUrSoaPMz","3262286537":"KvKZvnDjRj1a1nM/xO0Tv1FVbT/OzGC+1JGbPkKvnz1COmU+CnJ5P3z2qzzUTno9","3677713299":"c3hzP1cRgTzLAp4+M4NiviqcyTW/qn8/3NpQvSLg+Dx4N56+e6JGPVsncz/T00S/","3687354218":"IRMXvpz3Yb3tzXw/djIAv96gdr8wMV++P9ofvqN+qD6NOWU+GHJ5v332q7zkTnq9","3915372810":"c/jlvbqxpj2rhn0/itILv/r1eT9XrUY+MBTCPejfXT7V2zy+/kR6P4Jhz70J+C09","3925798376":"f5ihvvumpD4AimQ/dyjVvkSRuj26XXI/zh+evs8jST4By3G/yUmEvCr9p75T7ss+","3941857333":"ncs1tgr+f7/Xu/27JnaQPY2O2bbRu/07Bf5/v5GSQj/+/38/sGsythJB2rZOo6U2","3950274865":"AAAAAAAAAAAAAIA/ENiZvaRqYL7Oxnm/AAAAAIqlALzLxnk/ompgvgAAyKjmYbk9","4009306173":"I++nPYt/fDx9G38/8OALv3X8q7vS9n+/DTaCPB5CFLxmIn8/ZhjWu7a+p71MisQ9","4031047755":"2RenPuf5Iz5afG4/2rbUvlaTGb2iqXw/DUYgvn1sBD7+ynG/W0+EPCj9pz5R7su+","4034819973":"akgWP1KRij6BUkM/D0/dvqPtq70SLnU/D96MvmrZIT4IIU6/bprHPVe/FT9TjAW/","4041596073":"p4KPvnWxGj4DrXI/baXgvtQocb/Q9xU+MJCavvHe0z6Q3Dy+90R6v4Bhzz0T+C29","4179478871":"p8OHqQAAyKgAAIA/ENiZveJpYD7Zxnm/AAAAAKClALzZxnk/4mlgPgAAlqjwYbm9","4225226893":"X0gWv4uRij6CUkM/LIC8vkV21j0RvnU/DhaFvgQAFD5egU2/+OCUvTGEF79rjAY/"}};var Zn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function tt(r){let e=r.length*3/4-(r.endsWith("==")?2:r.endsWith("=")?1:0),t=new Uint8Array(e),n=new Uint8Array(128);for(let i=0;i<64;i++)n[Zn.charCodeAt(i)]=i;for(let i=0,s=0;i<r.length;i+=4){let o=n[r.charCodeAt(i)]<<18|n[r.charCodeAt(i+1)]<<12|n[r.charCodeAt(i+2)]<<6|n[r.charCodeAt(i+3)];t[s++]=o>>16,t[s++]=o>>8,t[s++]=o}return t.buffer}function Ot(r){let e=new Uint8Array(r),t=[],n="";for(let i=0;i<e.length;i+=3){let s=e[i]<<16|e[i+1]<<8|(e[i+2]||0);n+=Zn[s>>18]+Zn[s>>12&63]+(i+1<e.length?Zn[s>>6&63]:"=")+(i+2<e.length?Zn[s&63]:"="),n.length>8191&&(t.push(n),n="")}return t.push(n),t.join("")}var $i={};for(let r of["M","F"])$i[r]=new Map(Object.entries(Eo[r]).map(([e,t])=>[Number(e),new Uint8Array(tt(t))]));var Co=(r,e)=>r.length===e.length&&r.every((t,n)=>t===e[n]),vr=(r,e)=>Co(new Uint8Array(r),new Uint8Array(e));function Jh(r,e,t){let n=e[t+"headMode"].profile,i=n.bones.filter(p=>p.bind),s=$i[t];if(i.length!==s.size||i.some(p=>!s.has(p.hash)))return"unknown";let o=i.filter(p=>!Co(new Uint8Array(r,p.bind-60,48),s.get(p.hash)));if(o.length===0)return"original";if(o.length===1&&o[0].hash===n.head.hash)return"head";if(o.length!==i.length)return"mixed";let a=e[t+"size"];if(!a||a.targets.length!==3||a.targets.some(p=>Math.abs(p.orig-a.base)>1e-5))return"mixed";let c=new DataView(r),h=[];for(let p of i){let d=new DataView(s.get(p.hash).buffer);for(let m of[0,1,2,4,5,6,8,9,10]){let g=d.getFloat32(m*4,!0);Math.abs(g)>.4&&h.push(c.getFloat32(p.bind-60+m*4,!0)/g)}}h.sort((p,d)=>p-d);let l=h[Math.floor(h.length/2)],u=a.targets.reduce((p,d)=>p+d.orig,0)/3,f=Math.fround(l*u);return!Number.isFinite(f)||f<.099999||f>10.00001||h.some(p=>Math.abs(p-l)>2e-5)?"mixed":f}function Ro(r,e){let t={reference:r,logical:r,kind:{}};for(let n of["M","F"]){let i=Jh(r,e,n);if(typeof i!="number"){t.kind[n]=i;continue}t.kind[n]="mixed";let s=r.slice(0);for(let f of e[n+"headMode"].profile.bones)f.bind&&new Uint8Array(s,f.bind-60,48).set($i[n].get(f.hash));let o=s.slice(0),a=new DataView(o),c=new Float32Array([i]),h=new Uint32Array(c.buffer),l=h[0],u=!1;for(let f of[0,-1,1,-2,2])if(h[0]=l+f,!(c[0]<.1||c[0]>10)){for(let p of e[n+"size"].targets)a.setFloat32(p.at,c[0],!0);try{u=vr(Ki(s,o).output,r)}catch{break}if(u)break}if(u){t.reference===r&&(t.reference=r.slice(0),t.logical=r.slice(0));for(let f of e[n+"headMode"].profile.bones)if(f.bind)for(let p of[t.reference,t.logical])new Uint8Array(p,f.bind-60,48).set($i[n].get(f.hash));for(let f of e[n+"size"].targets)new DataView(t.logical).setFloat32(f.at,c[0],!0);t.kind[n]="uniform"}}return t}var Qi=["M","F"],Kh=(r,e)=>r[e+"headMode"].profile.head,Po=r=>new DataView(r),$n=(r,e,t)=>Array.from({length:t},(n,i)=>Po(r).getFloat32(e+i*4,!0)),Kn=(r,e,t)=>t.forEach((n,i)=>Po(r).setFloat32(e+i*4,n,!0)),rt=(r,e,t=0)=>r.length===e.length&&r.every((n,i)=>Number.isFinite(n)&&Math.abs(n-e[i])<=t),Jn=r=>r.map(e=>String(+e.toPrecision(7))).join("  \xB7  "),_r=r=>new ge().fromArray(r).transpose(),es=r=>new ge().compose(new A(...r.slice(0,3)),new de(...r.slice(3,7)).normalize(),new A(...r.slice(7))),$h=()=>{throw Error("Kh\xF4ng x\xE1c minh \u0111\u01B0\u1EE3c ma tr\u1EADn \u0111\u1EA7u. H\xE3y ch\u1ECDn X\u01B0\u01A1ng ho\u1EB7c d\xF9ng l\u1EA1i t\u1EC7p g\u1ED1c.")},ji=r=>{r||$h()};function sn(r,e,t){let n=Kh(e,t),i=Number.isInteger(n.bind)?n.bind-60:-1;return{h:n,at:i,t:$n(r,n.offset,10),b:i>=0?$n(r,i,16):[],normal:e[t+"headMode"].base===1}}function Io(r,e){let t=vt[e];return r.normal&&rt(r.t.slice(3,7),t.local.slice(3,7),1e-6)&&rt(r.b,t.matrix)}function Lo(r,e){let t=vt[e];if(!r.normal||!rt(r.t,t.local)||rt(r.b,t.matrix)||!rt(r.b.slice(12),[0,0,0,1]))return;let n=es(t.local).multiply(_r(r.b)).multiply(_r(t.matrix).invert()),i=new A,s=new de,o=new A;n.decompose(i,s,o);let a=[...i.toArray(),...t.local.slice(3,7),...o.toArray()].map(Math.fround);if(!(!a.slice(0,3).every(c=>Math.abs(c)<2)||!a.slice(7).every(c=>c>=99e-5&&c<10.001))&&rt(es(a).elements,n.elements,3e-6))return a.map((c,h)=>Math.abs(c-t.local[h])<3e-7?t.local[h]:c)}function jn(r){let e=Pe(r),t=Ro(r,e),n=t.logical,i={M:!1,F:!1};for(let s of Qi){if(t.kind[s]!=="head")continue;let o=sn(r,e,s),a=Lo(o,s);a&&(n===r&&(n=r.slice(0)),Kn(n,o.h.offset,a),Kn(n,o.at,vt[s].matrix),i[s]=!0)}return n!==r&&(e=Pe(n)),{source:r,buffer:n,fields:e,mesh:i,skin:t}}function ts(r,e,t){if(!r)return!1;let n=sn(r,e,t);return Io(n,t)}function Do(r,e,t){let n=vt[t].local,i=s=>e[t+s]??r[t+s]?.base;return e[t+"pitch"]!=null||et.some(s=>e[t+s]!=null)||i("headMode")!==1||["hpX","hpY","hpZ","head","depth","wide","neck","neckW","headPole"].some((s,o)=>Math.abs(i(s)-(o<3?n[o]:1))>1e-6||e[t+s]!=null)}function Bt(r,e,t){let n=Pe(r),i=r;for(let s of Qi){if(!t[s])continue;let o=vt[s],a=sn(r,n,s);if(ji(Io(a,s)&&a.t.slice(0,3).every(h=>Math.abs(h)<2)&&a.t.slice(7).every(h=>h>=.001&&h<=10)),rt(o.local,a.t))continue;if(i===r&&(i=r.slice(0)),e.mesh[s]&&rt($n(e.buffer,a.h.offset,10),a.t))Kn(i,a.at,$n(e.source,a.at,16));else{let l=es(o.local).invert().multiply(es(a.t)).multiply(_r(o.matrix)).transpose().toArray().map(Math.fround);ji(l.every(Number.isFinite)),Kn(i,a.at,l.slice(0,12))}Kn(i,a.h.offset,o.local);let c=Lo(sn(i,n,s),s);ji(c&&rt(c,a.t,4e-6))}if(i!==r){let s=jn(i);for(let o of Qi){let a=sn(s.buffer,s.fields,o),c=sn(r,n,o);ji(rt(a.t,c.t,4e-6))}}return i}function xr(r,e){let t=jn(r),n=[];for(let i of Qi){let s=t.fields,o=sn(t.buffer,s,i),a=s[i+"headMode"].base,c=t.mesh[i]?"L\u01B0\u1EDBi":a===2?"\u0110\xE3 c\u1EAFt":a===3?"G\u1EAFn th\xE2n":"Tr\xEAn c\u1ED5";if(e){let l=new Uint8Array(r),u=new Uint8Array(e);for(let[f,p]of[[o.h.offset,40],[s[i+"headMode"].profile.neck.offset,12],[o.at,64],[o.h.end+4,4]])if(!(f<0)){for(let d=f;d<f+p;d++)if(l[d]!==u[d])throw Error("Avatar \u0111\xE3 thay \u0111\u1ED5i ph\u1EA7n \u0111\u1EA7u \u0111ang gi\u1EEF. Kh\xF4ng xu\u1EA5t t\u1EC7p.")}}let h=tn(i,l=>s[i+l].base);n.push((i==="M"?"Nam":"N\u1EEF")+" \xB7 "+c,"H\u1EA1 / tr\u01B0\u1EDBc / tr\xE1i (%)   "+Jn([h.drop,h.front,h.shift]),"C\u1ED5 XYZ   "+Jn($n(t.buffer,s[i+"headMode"].profile.neck.offset,3)),"\u0110\u1EA7u XYZ   "+Jn(o.t.slice(0,3)),"C\xFAi (+) / ng\u1EA3 (\u2212)   "+Number(s[i+"pitch"].base.toFixed(3))+"\xB0","Xoay XYZW   "+Jn(o.t.slice(3,7)),"T\u1EC9 l\u1EC7 XYZ   "+Jn(o.t.slice(7)))}return n.join(`
`)}var Qn=new A;function Xe(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),c=Math.PI/4;Qn.copy(e),Qn[n]=0,Qn.normalize();let h=.5*o/(o+a),l=1-Qn.angleTo(r)/c;return Math.sign(Qn[t])===1?l*h:a/(o+a)+h+h*(1-l)}var ns=class extends Hn{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new A,c=new A,h=new A(e,t,n).divideScalar(2).subScalar(s),l=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=l.length/6,d=new A,m=.5/i;for(let g=0,v=0;g<l.length;g+=3,v+=2)switch(a.fromArray(l,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),l[g+0]=h.x*Math.sign(a.x)+c.x*s,l[g+1]=h.y*Math.sign(a.y)+c.y*s,l[g+2]=h.z*Math.sign(a.z)+c.z*s,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:d.set(1,0,0),f[v+0]=Xe(d,c,"z","y",s,n),f[v+1]=1-Xe(d,c,"y","z",s,t);break;case 1:d.set(-1,0,0),f[v+0]=1-Xe(d,c,"z","y",s,n),f[v+1]=1-Xe(d,c,"y","z",s,t);break;case 2:d.set(0,1,0),f[v+0]=1-Xe(d,c,"x","z",s,e),f[v+1]=Xe(d,c,"z","x",s,n);break;case 3:d.set(0,-1,0),f[v+0]=1-Xe(d,c,"x","z",s,e),f[v+1]=1-Xe(d,c,"z","x",s,n);break;case 4:d.set(0,0,1),f[v+0]=1-Xe(d,c,"x","y",s,e),f[v+1]=1-Xe(d,c,"y","x",s,t);break;case 5:d.set(0,0,-1),f[v+0]=Xe(d,c,"x","y",s,e),f[v+1]=1-Xe(d,c,"y","x",s,t);break}}};var _e=(r,e,t=0,n=0,i=0)=>{let s=new bn;return s.name=e,r.add(s),s.position.set(t,n,i),s};function zt(r,e,t,n=0,i=0,s=0){let o=new Vn(e,t);return o.position.set(n,i,s),r.add(o),o}var jh=new Gn(1,28,18);function Qh(r,e,t,n,i,s,o,a){let c=zt(r,jh,e,t,n,i);return c.scale.set(s,o,a),c}function eu(r,e,t,n,i,s,o,a,c=.015){return zt(r,new ns(s,o,a,2,c),e,t,n,i)}function tu(r,e,t,n,i,s,o,a=!1){let c=zt(r,new It(s,s,o,32),e,t,n,i);return a?c.rotation.z=Math.PI/2:c.rotation.x=Math.PI/2,c}function Uo(r=!1){let e=new bn;e.name=r?"Infinity F":"Infinity M";let t=(C,U)=>Object.assign(new Wn({color:U,metalness:.06,roughness:.6}),{name:C}),n=t("Frost",14807807),i=t("Focus",8711647),s=t("Signal",5801375),o=t("Signal",1215377),a=t("Signal",5633225),c=t("Ink",2836060),h=c,l=c,u=c,f={},p={},d={},m={},g={},v={},S=[],T=_e(e,"Figure"),_=_e(T,"Hips"),b=_e(_,"Spine"),M=_e(b,"Neck",0,2.41),x=_e(M,"Head",0,.378),w=_e(x,"Cranium"),E=r?.87:1,I=r?1.08:1;function P(C,U,F=""){return C.userData={part:U,side:F},C}P(_,"torso"),P(b,"torso"),P(x,"head"),P(M,"head");function L(C,U,F=24,N=2,V=null,R=!0){let z=[],$=[],J=[],W=(j,Ue)=>U[Math.max(0,Math.min(U.length-1,j))][Ue]??0,ue=(j,Ue,ke)=>{let ct=W(j-1,ke),it=W(j,ke),St=W(j+1,ke),Xt=W(j+2,ke);return it+.5*Ue*(St-ct+Ue*(2*ct-5*it+4*St-Xt+Ue*(3*(it-St)+Xt-ct)))},Q=(U.length-1)*N,pe=Math.max(1,Math.round(F/24));for(let j=0;j<=Q;j++){let Ue=Math.floor(j/N),ke=j/N-Ue,[ct,it,St,Xt,qt]=[0,1,2,3,4].map(wt=>ue(Ue,ke,wt));for(let wt=0;wt<F;wt++){let Vr=wt*2*Math.PI/F,Hr=Math.sin(Vr),Gr=Math.cos(Vr),ms=[qt+Math.max(.002,it)*Hr,ct,Xt+Math.max(.002,St)*Gr];V&&(ms=V(...ms,Hr,Gr)),z.push(...ms);let an=j*F+wt,si=j*F+(wt+1)%F;j>0&&$.push(an-F,si-F,an,an,si-F,si),j%N===0&&J.push(an,si),j>0&&wt%pe===0&&J.push(an-F,an)}}for(let j=1;j<F-1;j++)$.push(0,j+1,j,Q*F,Q*F+j,Q*F+j+1);let Se=new st;Se.setAttribute("position",new Re(z,3)),Se.setIndex($),Se.computeVertexNormals();let O=zt(C,Se,n),le=C;for(;le&&!le.userData.part;)le=le.parent;let Ze={...le.userData};if(O.userData=Ze,S.push(O),R){let j=new st,Ue=Se.attributes.normal.array;j.setAttribute("position",new Re(z.map((ct,it)=>ct+Ue[it]*.0038),3)),j.setAttribute("normal",Se.attributes.normal),j.setIndex(J),j.userData.lines=!0;let ke=zt(C,j,s);ke.name="Topology",ke.userData=Ze,S.push(ke)}return O}let B=(C,U)=>Math.exp(-C*C/(U*U)),k=(C,U,F,N,V,R,z,$=16,J=8,W=!0)=>{let ue=Array.from({length:J+1},(pe,Se)=>{let O=(Se/J-.5)*Math.PI;return[R*Math.sin(O),V*Math.cos(O),z*Math.cos(O)]}),Q=_e(C,"Joint",U,F,N);return L(Q,ue,$,1,null,W),Q};w.scale.setScalar(r?.96:1),L(w,[[-.026,.045,.075,.233],[.01,.147,.17,.184],[.07,.225,.246,.106],[.127,.273,.303,.059],[.19,.299,.337,.031],[.25,.313,.362,.012],[.32,.335,.389,-.002],[.39,.35,.402,-.018],[.46,.356,.408,-.033],[.526,.359,.42,-.04],[.6,.36,.422,-.047],[.678,.354,.413,-.055],[.75,.331,.387,-.063],[.827,.286,.348,-.065],[.89,.22,.274,-.06],[.94,.133,.17,-.049],[.968,.018,.028,-.04]],48,3,(C,U,F,N,V)=>{let R=(ue,Q,pe,Se)=>B(C-ue,pe)*B(U-Q,Se),z=R(.145,.445,.085,.058)+R(-.145,.445,.085,.058),$=.08*R(0,.39,.05,.128)+.075*R(0,.306,.067,.046),J=.024*R(0,.195,.126,.02)+.026*R(0,.158,.128,.023)-.014*R(0,.177,.128,.01),W=$+J-.042*z+.029*B(U-.53,.038)+.016*B(U-.346,.046);return[C,U,F+W*Math.max(V,0)**3]});for(let C of[-1,1])k(w,C*.353,.349,-.053,.048,.108,.065,10,6);L(M,[[-.24,.285,.256,-.045],[-.1,.243,.234,-.036],[.02,.215,.216,-.012],[.145,.19,.205],[.29,.181,.193],[.4,.19,.195],[.53,.207,.207]],20);let Z=r?.518:.635;L(b,[[.04,.755*I,.479,-.043],[.18,.744*I,.452,-.024],[.325,.694*I,.416],[.49,.653*I,.407,.017],[.65,Z+.048,.394,.018],[.81,Z,.371,.014],[.98,Z+.01,.376,.002],[1.14,.695*E,.4,-.017],[1.32,.78*E,.424,-.031],[1.5,.856*E,.453,-.036],[1.68,.897*E,.485,-.028],[1.84,.918*E,.485,-.027],[2,.928*E,.449,-.041],[2.13,.965*E,.386,-.047],[2.229,.883*E,.343,-.056],[2.305,.668*E,.301,-.067],[2.364,.46*E,.272,-.06],[2.447,.275,.242,-.023],[2.51,.213,.208]],40,2,(C,U,F,N,V)=>{let R=(r?.033:.041)*B(U-1.826,.21)*B(Math.abs(C)-.39,.31),z=.026*B(C,.072)*B(U-1.4,.95);return[C,U,F+Math.max(0,V)*(R-z)+Math.min(0,V)*-z]}),L(_,[[-.452,.24,.182],[-.386,.495,.292],[-.24,.672*I,.406,-.033],[-.11,.736*I,.462,-.048],[.04,.755*I,.479,-.043],[.085,.684*I,.423,-.047]],32);for(let C of["L","R"]){let U=C==="L"?1:-1,F=P(_e(b,C+" upper arm",U*.974,2.016,-.011),"arm",C),N=_e(F,C+" forearm",0,-1.3,0),V=_e(N,C+" hand",0,-1.145,0);p[C]={arm:F,fore:N,hand:V};let R=g[C]=P(_e(b,C+" clavicle",U*.455*E,2.06,-.016),"shoulder",C);k(R,U*.346,.022,0,.426,.217,.31,18);let z=P(_e(b,C+" deltoid"),"shoulder",C);v[C]=k(z,0,-.047,-.005,.293,.333,.324,20,10),L(F,[[-1.425,.09,.113],[-1.355,.176,.178],[-1.266,.194,.198],[-1.13,.184,.212],[-.977,.204,.244,.013],[-.816,.23,.267,.018],[-.652,.252,.27],[-.49,.249,.258,-.016],[-.351,.248,.261,-.018],[-.202,.274,.297,-.014],[-.05,.282,.3],[.125,.224,.236],[.204,.122,.138]],18),L(N,[[-1.212,.113,.128],[-1.115,.12,.15],[-.991,.12,.151],[-.861,.133,.155],[-.708,.15,.17],[-.56,.172,.203,.012],[-.412,.206,.23,.016],[-.274,.222,.226,.012],[-.13,.21,.209],[.018,.183,.184],[.115,.103,.111]],16),L(V,[[-.43,.067,.148,.011],[-.367,.084,.192,.008],[-.261,.097,.196],[-.162,.107,.18],[-.051,.111,.151],[.061,.102,.132]],14);for(let pe=0;pe<4;pe++){let Se=[.276,.342,.37,.337][pe],O=_e(V,C+" finger "+pe,0,-.373,(pe-1.5)*.094+.012);O.rotation.z=-U*(.123-.017*pe),O.rotation.x=(1.5-pe)*.046,L(O,[[-Se,.01,.01,0,-U*.051],[-Se*.93,.036,.035,0,-U*.039],[-Se*.69,.04,.039,0,-U*.017],[-Se*.43,.042,.041,0,-U*.004],[-Se*.18,.045,.041],[.033,.047,.047]],8,1,null,!1)}let $=_e(V,C+" thumb",-U*.038,-.088,.123);$.rotation.x=-.44,$.rotation.z=-U*.27,L($,[[-.338,.016,.017],[-.302,.047,.043],[-.212,.05,.052],[-.105,.061,.06],[0,.063,.058]],10,2,null,!1),d[C]=_e(V,"Marker",0,-.703,0);let J=P(_e(_,C+" thigh",U*.376*I,-.075,0),"leg",C),W=_e(J,C+" shin",0,-1.84),ue=_e(W,C+" foot",0,-1.82);J.rotation.z=U*.054,W.rotation.z=-U*.032,ue.rotation.z=-U*.022,ue.rotation.y=U*.12,f[C]={thigh:J,shin:W,foot:ue},L(J,[[-1.955,.134,.164],[-1.884,.215,.23,.025],[-1.775,.239,.264,.035],[-1.62,.244,.264,.026],[-1.46,.263,.286,.02],[-1.28,.294,.335,.005],[-1.1,.318,.377],[-.91,.355,.41],[-.72,.384,.438],[-.53,.401,.462,-.022],[-.34,.405,.478,-.03],[-.175,.399,.46,-.035],[0,.363,.41,-.032],[.136,.274,.31]],22),L(W,[[-1.922,.126,.164],[-1.79,.152,.176],[-1.61,.134,.167,-.015],[-1.43,.152,.184,-.021],[-1.246,.179,.206,-.042],[-1.063,.205,.235,-.056],[-.886,.237,.267,-.067],[-.7,.263,.29,-.071],[-.508,.268,.287,-.064],[-.361,.249,.269,-.037],[-.221,.224,.24,-.011],[-.097,.223,.242,.023],[.006,.221,.242,.034],[.126,.163,.196,.028]],18),L(ue,[[-.383,.184,.421,.19],[-.359,.218,.481,.21],[-.298,.232,.52,.237],[-.236,.223,.508,.223],[-.183,.209,.393,.139],[-.124,.174,.288,.047],[-.042,.151,.223,-.01],[.051,.141,.176],[.13,.123,.148]],18,2);let Q=P(_e(e,C+" signal"),"arm",C);zt(Q,new It(.012,.024,1,10),a,0,.5),m[C]=Q}function K(C){let U=P(_e(e,"Prop "+C),"gun",C),F=_e(U,"Housing",0,.34,.01),N=(R,z,$,J,W,ue,Q,pe=.024)=>eu(F,R,z,$,J,W,ue,Q,pe),V=(R,z,$,J,W)=>tu(F,R,z,$,0,J,W,!0);N(c,-.025,0,0,1.29,.371,.283,.062),N(l,.134,.209,0,1.44,.08,.187,.012),N(h,.459,.151,0,.997,.111,.21),N(n,-.757,.012,0,.61,.224,.204,.065),N(c,-1.002,-.101,0,.259,.439,.256,.049).rotation.z=.15,N(h,-1.127,-.09,0,.069,.494,.264).rotation.z=.15,N(h,-.02,-.337,0,.189,.451,.164,.045).rotation.z=-.221,N(i,-.078,-.548,0,.215,.058,.182),N(l,.405,-.302,0,.238,.333,.198,.044).rotation.z=.176,N(c,.434,-.445,0,.259,.133,.224),N(i,.437,-.493,0,.261,.029,.228),V(h,1.057,.014,.128,1.121),N(n,.943,.015,0,.882,.272,.26,.051),V(l,1.475,.014,.097,.443),V(i,1.548,.014,.141,.099),V(c,1.728,.014,.164,.309),V(l,1.885,.014,.153,.046),V(h,1.913,.014,.112,.023),V(a,1.932,.014,.072,.018),N(c,-.13,.281,0,.412,.149,.149),V(c,-.124,.405,.124,.569);for(let R of[-1,1]){V(l,-.126+R*.243,.405,.143,.128),V(u,-.126+R*.312,.405,.109,.021),N(i,-.014,.011,R*.144,1.041,.251,.042,.031),N(h,-.111,.008,R*.172,.649,.141,.029),N(a,-.122,.009,R*.195,.443,.041,.026,.009),N(c,-.742,.016,R*.105,.281,.059,.019);for(let z=0;z<5;z++)N(c,.706+z*.116,.022,R*.132,.051,.165,.015,.006).rotation.z=-.235}return U}let q={},G={};function H(C,U,F,N,V,R){let z=C+U;if(!(F>1)){G[z]&&(G[z].visible=!1);return}if(!G[z]){let J=G[z]=P(_e(e,"Column "+z),C,U),W=C==="head"?.052:.035;zt(J,new It(W*.55,W,1,12),i,0,.5),zt(J,new It(W*.22,W*.32,1,10),a,0,.5,W*.86),Qh(J,a,0,1,0,W*.75,.005,W*.75)}let $=G[z];$.visible=!0,$.position.copy(N.localToWorld(new A(...V))),$.scale.set(T.scale.x,T.scale.y*2.8*Math.log10(F),T.scale.z),$.rotation.z=R}function re(C,U){for(let F of["R","L","BR","BL"]){if(!(U.includes(F)&&(F.length>1||p[F].arm.visible))){q[F]&&(q[F].visible=!1);continue}let V=q[F]??=K(F);V.visible=!0;let R=F.endsWith("L")?1:-1,z=C("gunX",F),$=C("gunY",F),J=C("gunZ",F);V.scale.set(z,$,J).multiplyScalar(T.scale.y),F.length===1?(p[F].hand.localToWorld(V.position.set(0,-.309,.118)),V.rotation.set(.06,R===1?-.205:Math.PI+.205,-.87,"YXZ")):(b.localToWorld(V.position.set(R*.545,1.415,-.755)),V.rotation.set(0,R===1?0:Math.PI,1.175,"YXZ"))}}function ie(C,U,F,N=[],V=!1){let R=(O,le="")=>lr.clamp(C(O,le),.1,10);T.scale.setScalar(R("size")),_.scale.set(R("breadth"),R("stature"),R("bodyDepth")),b.scale.set(R("chest"),R("height"),R("thick")),M.scale.set(R("neckW"),R("neck"),R("neckW")),x.scale.set(R("wide"),R("head"),R("depth"));let{drop:z,front:$,shift:J}=tn(r?"F":"M",C),W=C("headMode")===3,ue=W?b:M;x.parent!==ue&&ue.add(x);let Q=So(r?"F":"M",C);M.position.set(Q.shift*.08,2.41-Q.drop*.08,Q.front*.08),W?x.position.set(J*.08,2.788-z*.08,$*.08):x.position.set((J-Q.shift)*.08/M.scale.x,.378-(z-Q.drop)*.08/M.scale.y,($-Q.front)*.08/M.scale.z),x.rotation.x=(C("pitch")||0)*Math.PI/180,x.visible=!Nt("head",C);for(let O of M.children)O!==x&&(O.visible=x.visible&&(!W||Math.abs(z-Q.drop)<5));for(let O of["L","R"]){let{arm:le,fore:Ze,hand:j}=p[O],{thigh:Ue,shin:ke,foot:ct}=f[O],it=O==="L"?1:-1;le.visible=!Nt("arm",C,O),Ue.visible=!Nt("leg",C,O),g[O].visible=le.visible||C("shoulderPole",O)>1,le.rotation.z=it*(V?Math.PI/2:.124),le.rotation.x=V?0:.04,Ze.rotation.x=V?0:-.164,j.rotation.x=V?0:.088,le.position.x=it*E*(.582+.406*R("shoulder",O)),g[O].scale.set(E*R("shoulder",O),R("shoulderW",O),R("shoulderW",O)),v[O].scale.set(1,R("shoulderW",O),R("shoulderW",O));let St=R("width",O)*(r?.88:1),Xt=R("legW",O)*(r?1.015:1);le.scale.set(St,R("arm",O)*(r?.96:1),St);let qt=v[O].parent;qt.visible=g[O].visible,qt.position.copy(le.position),qt.quaternion.copy(le.quaternion),le.visible?qt.scale.copy(le.scale):qt.scale.setScalar(r?.87:1),Ze.scale.y=R("fore",O),j.scale.setScalar(R("palm",O)),Ue.scale.set(Xt,R("leg",O)*(r?1.055:1),Xt),ke.scale.y=R("calf",O),ct.scale.setScalar(R("foot",O))}for(let O of S){let{part:le,side:Ze}=O.userData,j=(le===U||le==="shoulder"&&U==="arm")&&(!Ze||F==="B"||Ze===F);O.material=O.geometry.userData.lines?j?o:s:j?i:n}_.position.y=0,_.updateWorldMatrix(!0,!0);let pe=["L","R"].filter(O=>f[O].thigh.visible),Se=pe.length?Math.min(...pe.map(O=>f[O].foot.localToWorld(new A(0,-.388,.17)).y)):-4.08*T.scale.y*_.scale.y;_.position.y=-Se/T.scale.y,e.updateMatrixWorld(!0);for(let O of["L","R"]){let le=m[O],Ze=C("pole",O),j=O==="L"?1:-1;H("leg",O,f[O].thigh.visible?C("legPole",O):1,f[O].foot,[0,-.16,.56],-j*.53),H("shoulder",O,C("shoulderPole",O),v[O],[0,.28,0],-j*.15),le.visible=p[O].arm.visible&&Ze>1.00001,le.visible&&(d[O].getWorldPosition(le.position),le.scale.y=T.scale.y*2.8*Math.log10(Ze),le.rotation.z=O==="L"?-.288:.288)}H("head","",x.visible?C("headPole"):1,w,[0,1.04,0],0),re(C,N),e.updateMatrixWorld(!0)}return{root:e,pose:ie,teal:i,base:T,legs:f,head:x,helmet:w,trunk:b}}var yr={};function Mr(r){if(yr[r])return yr[r];let e=Uo(r==="F"),t=Xi();e.pose(l=>l.toLowerCase().includes("pole")?20:t[r+l]?.base??1,"head","B",["L","R","BL","BR"]);let n=[],i=new Map,s=[],o=[],a=0;function c(l){let u=a;return a+=l.byteLength,s.push(new Uint8Array(l.buffer,l.byteOffset,l.byteLength)),u}e.root.traverse(l=>{if(!l.isMesh)return;let u=l.geometry;if(!i.has(u)){let p=u.getAttribute("position"),d=u.getAttribute("normal"),m=u.index?Uint32Array.from(u.index.array):Uint32Array.from({length:p.count},(v,S)=>S);u.computeBoundingBox();let g={p:c(p.array),n:c(d.array),i:c(m),vertices:p.count,count:m.length,lines:!!u.userData.lines,min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()};i.set(u,o.length),o.push(g)}let f=l;for(;f&&!f.userData.part;)f=f.parent;n.push({obj:l,id:n.length,geo:i.get(u),part:f?.userData.part||"torso",side:f?.userData.side||"B"})});let h=o.map(({p:l,n:u,i:f,vertices:p,count:d,lines:m})=>({p:l,n:u,i:f,vertices:p,count:d,lines:m}));return yr[r]={model:e,items:n,blocks:s,desc:o,shapes:h,byte:a}}function No(r){let e=Mr(r),t=new Uint8Array(e.byte),n=0;for(let i of e.blocks)t.set(i,n),n+=i.length;return t}var Fo=r=>r.map(e=>Math.round(e*1e6)/1e6);function br(r,e,t,n,i,s=!1){let{model:o,items:a,shapes:c}=Mr(r);o.pose(e,t,n,i,s);let h=[],l=new je,u=new je;for(let p of a){let{obj:d,id:m,geo:g,part:v,side:S}=p,T=d;for(;T&&T.visible;)T=T.parent;if(T)continue;let _=d.material;h.push({id:m,geo:g,part:v,side:S,color:_.color.getHex(),lit:_.name==="Signal",m:Fo(d.matrixWorld.elements)}),!p.obj.parent.name.includes(" signal")&&!p.obj.parent.name.startsWith("Column ")&&(u.copy(d.geometry.boundingBox).applyMatrix4(d.matrixWorld),l.union(u))}let f=l.getSize(new A);return{pieces:h,desc:c,spread:s,center:Fo(l.getCenter(new A).toArray()),width:Math.max(f.x,f.z,.2),height:Math.max(f.y,.2)}}function Oo(r,e,t){let{byte:n,desc:i,model:s,items:o}=Mr(r),a={asset:{version:"2.0",generator:"Infinity 10"},scene:0,scenes:[{nodes:[0]}],nodes:[{name:"Forma_"+r,scale:[.224,.224,.224],children:[],extras:{forma:t}}],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[{byteLength:n}]},c=new Map,h=new Map,l=new Map;function u(d,m,g=!1,v){if(l.has(d))return l.get(d);let S=a.bufferViews.push({buffer:0,byteOffset:d,byteLength:m*(g?4:12),target:g?34963:34962})-1,T=a.accessors.push({bufferView:S,componentType:g?5125:5126,count:m,type:g?"SCALAR":"VEC3",...v})-1;return l.set(d,T),T}let f=new Map([[s.root,0]]);function p(d){if(f.has(d))return f.get(d);let m=p(d.parent),g=a.nodes.length,v={name:d.name||"Forma "+g,translation:d.position.toArray(),rotation:d.quaternion.toArray(),scale:d.scale.toArray()};return a.nodes.push(v),f.set(d,g),a.nodes[m].children||(a.nodes[m].children=[]),a.nodes[m].children.push(g),g}for(let d of e.pieces){let m=i[d.geo],g=d.color,v=d.geo+"-"+g;if(!c.has(g)){let T=[g>>16,g>>8&255,g&255].map(_=>(_/255)**2.2);c.set(g,a.materials.push({pbrMetallicRoughness:{baseColorFactor:[...T,1],metallicFactor:.22,roughnessFactor:.39},doubleSided:!0,...d.lit?{emissiveFactor:T}:{}})-1)}if(!h.has(v)){let T={POSITION:u(m.p,m.vertices,!1,{min:m.min,max:m.max}),NORMAL:u(m.n,m.vertices)};h.set(v,a.meshes.push({primitives:[{mode:m.lines?1:4,attributes:T,indices:u(m.i,m.count,!0),material:c.get(g)}]})-1)}let S=p(o[d.id].obj);Object.assign(a.nodes[S],{mesh:h.get(v),extras:{part:d.part,side:d.side}})}return a}var xe=Uint8Array,Be=Uint16Array,Lr=Int32Array,is=new xe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ss=new xe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Tr=new xe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Wo=function(r,e){for(var t=new Be(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new Lr(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},Xo=Wo(is,2),qo=Xo.b,Er=Xo.r;qo[28]=258,Er[258]=28;var Yo=Wo(ss,0),nu=Yo.b,Bo=Yo.r,Cr=new Be(32768);for(se=0;se<32768;++se)xt=(se&43690)>>1|(se&21845)<<1,xt=(xt&52428)>>2|(xt&13107)<<2,xt=(xt&61680)>>4|(xt&3855)<<4,Cr[se]=((xt&65280)>>8|(xt&255)<<8)>>1;var xt,se,ot=(function(r,e,t){for(var n=r.length,i=0,s=new Be(e);i<n;++i)r[i]&&++s[r[i]-1];var o=new Be(e);for(i=1;i<e;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(t){a=new Be(1<<e);var c=15-e;for(i=0;i<n;++i)if(r[i])for(var h=i<<4|r[i],l=e-r[i],u=o[r[i]-1]++<<l,f=u|(1<<l)-1;u<=f;++u)a[Cr[u]>>c]=h}else for(a=new Be(n),i=0;i<n;++i)r[i]&&(a[i]=Cr[o[r[i]-1]++]>>15-r[i]);return a}),kt=new xe(288);for(se=0;se<144;++se)kt[se]=8;var se;for(se=144;se<256;++se)kt[se]=9;var se;for(se=256;se<280;++se)kt[se]=7;var se;for(se=280;se<288;++se)kt[se]=8;var se,ni=new xe(32);for(se=0;se<32;++se)ni[se]=5;var se,iu=ot(kt,9,0),su=ot(kt,9,1),ru=ot(ni,5,0),ou=ot(ni,5,1),Sr=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},nt=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},wr=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},Dr=function(r){return(r+7)/8|0},rs=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new xe(r.subarray(e,t))};var au=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Oe=function(r,e,t){var n=new Error(e||au[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Oe),!t)throw n;return n},cu=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new xe(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new xe(i*3));var h=function(W){var ue=t.length;if(W>ue){var Q=new xe(Math.max(ue*2,W));Q.set(t),t=Q}},l=e.f||0,u=e.p||0,f=e.b||0,p=e.l,d=e.d,m=e.m,g=e.n,v=i*8;do{if(!p){l=nt(r,u,1);var S=nt(r,u+1,3);if(u+=3,S)if(S==1)p=su,d=ou,m=9,g=5;else if(S==2){var M=nt(r,u,31)+257,x=nt(r,u+10,15)+4,w=M+nt(r,u+5,31)+1;u+=14;for(var E=new xe(w),I=new xe(19),P=0;P<x;++P)I[Tr[P]]=nt(r,u+P*3,7);u+=x*3;for(var L=Sr(I),B=(1<<L)-1,k=ot(I,L,1),P=0;P<w;){var Z=k[nt(r,u,B)];u+=Z&15;var T=Z>>4;if(T<16)E[P++]=T;else{var K=0,q=0;for(T==16?(q=3+nt(r,u,3),u+=2,K=E[P-1]):T==17?(q=3+nt(r,u,7),u+=3):T==18&&(q=11+nt(r,u,127),u+=7);q--;)E[P++]=K}}var G=E.subarray(0,M),H=E.subarray(M);m=Sr(G),g=Sr(H),p=ot(G,m,1),d=ot(H,g,1)}else Oe(1);else{var T=Dr(u)+4,_=r[T-4]|r[T-3]<<8,b=T+_;if(b>i){c&&Oe(0);break}a&&h(f+_),t.set(r.subarray(T,b),f),e.b=f+=_,e.p=u=b*8,e.f=l;continue}if(u>v){c&&Oe(0);break}}a&&h(f+131072);for(var re=(1<<m)-1,ie=(1<<g)-1,C=u;;C=u){var K=p[wr(r,u)&re],U=K>>4;if(u+=K&15,u>v){c&&Oe(0);break}if(K||Oe(2),U<256)t[f++]=U;else if(U==256){C=u,p=null;break}else{var F=U-254;if(U>264){var P=U-257,N=is[P];F=nt(r,u,(1<<N)-1)+qo[P],u+=N}var V=d[wr(r,u)&ie],R=V>>4;V||Oe(3),u+=V&15;var H=nu[R];if(R>3){var N=ss[R];H+=wr(r,u)&(1<<N)-1,u+=N}if(u>v){c&&Oe(0);break}a&&h(f+131072);var z=f+F;if(f<H){var $=s-H,J=Math.min(H,z);for($+f<0&&Oe(3);f<J;++f)t[f]=n[$+f]}for(;f<z;++f)t[f]=t[f-H]}}e.l=p,e.p=C,e.b=f,e.f=l,p&&(l=1,e.m=m,e.d=d,e.n=g)}while(!l);return f!=t.length&&o?rs(t,0,f):t.subarray(0,f)},yt=function(r,e,t){t<<=e&7;var n=e/8|0;r[n]|=t,r[n+1]|=t>>8},ei=function(r,e,t){t<<=e&7;var n=e/8|0;r[n]|=t,r[n+1]|=t>>8,r[n+2]|=t>>16},Ar=function(r,e){for(var t=[],n=0;n<r.length;++n)r[n]&&t.push({s:n,f:r[n]});var i=t.length,s=t.slice();if(!i)return{t:Jo,l:0};if(i==1){var o=new xe(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(b,M){return b.f-M.f}),t.push({s:-1,f:25001});var a=t[0],c=t[1],h=0,l=1,u=2;for(t[0]={s:-1,f:a.f+c.f,l:a,r:c};l!=i-1;)a=t[t[h].f<t[u].f?h++:u++],c=t[h!=l&&t[h].f<t[u].f?h++:u++],t[l++]={s:-1,f:a.f+c.f,l:a,r:c};for(var f=s[0].s,n=1;n<i;++n)s[n].s>f&&(f=s[n].s);var p=new Be(f+1),d=Rr(t[l-1],p,0);if(d>e){var n=0,m=0,g=d-e,v=1<<g;for(s.sort(function(M,x){return p[x.s]-p[M.s]||M.f-x.f});n<i;++n){var S=s[n].s;if(p[S]>e)m+=v-(1<<d-p[S]),p[S]=e;else break}for(m>>=g;m>0;){var T=s[n].s;p[T]<e?m-=1<<e-p[T]++-1:++n}for(;n>=0&&m;--n){var _=s[n].s;p[_]==e&&(--p[_],++m)}d=e}return{t:new xe(p),l:d}},Rr=function(r,e,t){return r.s==-1?Math.max(Rr(r.l,e,t+1),Rr(r.r,e,t+1)):e[r.s]=t},zo=function(r){for(var e=r.length;e&&!r[--e];);for(var t=new Be(++e),n=0,i=r[0],s=1,o=function(c){t[n++]=c},a=1;a<=e;++a)if(r[a]==i&&a!=e)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=r[a]}return{c:t.subarray(0,n),n:e}},ti=function(r,e){for(var t=0,n=0;n<e.length;++n)t+=r[n]*e[n];return t},Zo=function(r,e,t){var n=t.length,i=Dr(e+2);r[i]=n&255,r[i+1]=n>>8,r[i+2]=r[i]^255,r[i+3]=r[i+1]^255;for(var s=0;s<n;++s)r[i+s+4]=t[s];return(i+4+n)*8},ko=function(r,e,t,n,i,s,o,a,c,h,l){yt(e,l++,t),++i[256];for(var u=Ar(i,15),f=u.t,p=u.l,d=Ar(s,15),m=d.t,g=d.l,v=zo(f),S=v.c,T=v.n,_=zo(m),b=_.c,M=_.n,x=new Be(19),w=0;w<S.length;++w)++x[S[w]&31];for(var w=0;w<b.length;++w)++x[b[w]&31];for(var E=Ar(x,7),I=E.t,P=E.l,L=19;L>4&&!I[Tr[L-1]];--L);var B=h+5<<3,k=ti(i,kt)+ti(s,ni)+o,Z=ti(i,f)+ti(s,m)+o+14+3*L+ti(x,I)+2*x[16]+3*x[17]+7*x[18];if(c>=0&&B<=k&&B<=Z)return Zo(e,l,r.subarray(c,c+h));var K,q,G,H;if(yt(e,l,1+(Z<k)),l+=2,Z<k){K=ot(f,p,0),q=f,G=ot(m,g,0),H=m;var re=ot(I,P,0);yt(e,l,T-257),yt(e,l+5,M-1),yt(e,l+10,L-4),l+=14;for(var w=0;w<L;++w)yt(e,l+3*w,I[Tr[w]]);l+=3*L;for(var ie=[S,b],C=0;C<2;++C)for(var U=ie[C],w=0;w<U.length;++w){var F=U[w]&31;yt(e,l,re[F]),l+=I[F],F>15&&(yt(e,l,U[w]>>5&127),l+=U[w]>>12)}}else K=iu,q=kt,G=ru,H=ni;for(var w=0;w<a;++w){var N=n[w];if(N>255){var F=N>>18&31;ei(e,l,K[F+257]),l+=q[F+257],F>7&&(yt(e,l,N>>23&31),l+=is[F]);var V=N&31;ei(e,l,G[V]),l+=H[V],V>3&&(ei(e,l,N>>5&8191),l+=ss[V])}else ei(e,l,K[N]),l+=q[N]}return ei(e,l,K[256]),l+q[256]},lu=new Lr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Jo=new xe(0),hu=function(r,e,t,n,i,s){var o=s.z||r.length,a=new xe(n+o+5*(1+Math.ceil(o/7e3))+i),c=a.subarray(n,a.length-i),h=s.l,l=(s.r||0)&7;if(e){l&&(c[0]=s.r>>3);for(var u=lu[e-1],f=u>>13,p=u&8191,d=(1<<t)-1,m=s.p||new Be(32768),g=s.h||new Be(d+1),v=Math.ceil(t/3),S=2*v,T=function(pe){return(r[pe]^r[pe+1]<<v^r[pe+2]<<S)&d},_=new Lr(25e3),b=new Be(288),M=new Be(32),x=0,w=0,E=s.i||0,I=0,P=s.w||0,L=0;E+2<o;++E){var B=T(E),k=E&32767,Z=g[B];if(m[k]=Z,g[B]=k,P<=E){var K=o-E;if((x>7e3||I>24576)&&(K>423||!h)){l=ko(r,c,0,_,b,M,w,I,L,E-L,l),I=x=w=0,L=E;for(var q=0;q<286;++q)b[q]=0;for(var q=0;q<30;++q)M[q]=0}var G=2,H=0,re=p,ie=k-Z&32767;if(K>2&&B==T(E-ie))for(var C=Math.min(f,K)-1,U=Math.min(32767,E),F=Math.min(258,K);ie<=U&&--re&&k!=Z;){if(r[E+G]==r[E+G-ie]){for(var N=0;N<F&&r[E+N]==r[E+N-ie];++N);if(N>G){if(G=N,H=ie,N>C)break;for(var V=Math.min(ie,N-2),R=0,q=0;q<V;++q){var z=E-ie+q&32767,$=m[z],J=z-$&32767;J>R&&(R=J,Z=z)}}}k=Z,Z=m[k],ie+=k-Z&32767}if(H){_[I++]=268435456|Er[G]<<18|Bo[H];var W=Er[G]&31,ue=Bo[H]&31;w+=is[W]+ss[ue],++b[257+W],++M[ue],P=E+G,++x}else _[I++]=r[E],++b[r[E]]}}for(E=Math.max(E,P);E<o;++E)_[I++]=r[E],++b[r[E]];l=ko(r,c,h,_,b,M,w,I,L,E-L,l),h||(s.r=l&7|c[l/8|0]<<3,l-=7,s.h=g,s.p=m,s.i=E,s.w=P)}else{for(var E=s.w||0;E<o+h;E+=65535){var Q=E+65535;Q>=o&&(c[l/8|0]=h,Q=o),l=Zo(c,l+1,r.subarray(E,Q))}s.i=o}return rs(a,0,n+Dr(l)+i)},uu=(function(){for(var r=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;r[e]=t}return r})(),fu=function(){var r=-1;return{p:function(e){for(var t=r,n=0;n<e.length;++n)t=uu[t&255^e[n]]^t>>>8;r=t},d:function(){return~r}}};var du=function(r,e,t,n,i){if(!i&&(i={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new xe(s.length+r.length);o.set(s),o.set(r,s.length),r=o,i.w=s.length}return hu(r,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(r.length)))*1.5):20:12+e.mem,t,n,i)},Ko=function(r,e){var t={};for(var n in r)t[n]=r[n];for(var n in e)t[n]=e[n];return t};var Ae=function(r,e,t){for(;t;++e)r[e]=t,t>>>=8};function pu(r,e){return du(r,e||{},0,0)}function $o(r,e){return cu(r,{i:2},e&&e.out,e&&e.dictionary)}var jo=function(r,e,t,n){for(var i in r){var s=r[i],o=e+i,a=n;Array.isArray(s)&&(a=Ko(n,s[1]),s=s[0]),s instanceof xe?t[o]=[s,a]:(t[o+="/"]=[new xe(0),a],jo(s,o,t,n))}},Vo=typeof TextEncoder<"u"&&new TextEncoder,Pr=typeof TextDecoder<"u"&&new TextDecoder,mu=0;try{Pr.decode(Jo,{stream:!0}),mu=1}catch{}var gu=function(r){for(var e="",t=0;;){var n=r[t++],i=(n>127)+(n>223)+(n>239);if(t+i>r.length)return{s:e,r:rs(r,t-1)};i?i==3?(n=((n&15)<<18|(r[t++]&63)<<12|(r[t++]&63)<<6|r[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|r[t++]&63):e+=String.fromCharCode((n&15)<<12|(r[t++]&63)<<6|r[t++]&63):e+=String.fromCharCode(n)}};function Ho(r,e){if(e){for(var t=new xe(r.length),n=0;n<r.length;++n)t[n]=r.charCodeAt(n);return t}if(Vo)return Vo.encode(r);for(var i=r.length,s=new xe(r.length+(r.length>>1)),o=0,a=function(l){s[o++]=l},n=0;n<i;++n){if(o+5>s.length){var c=new xe(o+8+(i-n<<1));c.set(s),s=c}var h=r.charCodeAt(n);h<128||e?a(h):h<2048?(a(192|h>>6),a(128|h&63)):h>55295&&h<57344?(h=65536+(h&1047552)|r.charCodeAt(++n)&1023,a(240|h>>18),a(128|h>>12&63),a(128|h>>6&63),a(128|h&63)):(a(224|h>>12),a(128|h>>6&63),a(128|h&63))}return rs(s,0,o)}function Qo(r,e){if(e){for(var t="",n=0;n<r.length;n+=16384)t+=String.fromCharCode.apply(null,r.subarray(n,n+16384));return t}else{if(Pr)return Pr.decode(r);var i=gu(r),s=i.s,t=i.r;return t.length&&Oe(8),s}}var Ir=function(r){var e=0;if(r)for(var t in r){var n=r[t].length;n>65535&&Oe(9),e+=n+4}return e},Go=function(r,e,t,n,i,s,o,a){var c=n.length,h=t.extra,l=a&&a.length,u=Ir(h);Ae(r,e,o!=null?33639248:67324752),e+=4,o!=null&&(r[e++]=20,r[e++]=t.os),r[e]=20,e+=2,r[e++]=t.flag<<1|(s<0&&8),r[e++]=i&&8,r[e++]=t.compression&255,r[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&Oe(10),Ae(r,e,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,s!=-1&&(Ae(r,e,t.crc),Ae(r,e+4,s<0?-s-2:s),Ae(r,e+8,t.size)),Ae(r,e+12,c),Ae(r,e+14,u),e+=16,o!=null&&(Ae(r,e,l),Ae(r,e+6,t.attrs),Ae(r,e+10,o),e+=14),r.set(n,e),e+=c,u)for(var d in h){var m=h[d],g=m.length;Ae(r,e,+d),Ae(r,e+2,g),r.set(m,e+4),e+=4+g}return l&&(r.set(a,e),e+=l),e},vu=function(r,e,t,n,i){Ae(r,e,101010256),Ae(r,e+8,t),Ae(r,e+10,t),Ae(r,e+12,n),Ae(r,e+16,i)};function ea(r,e){e||(e={});var t={},n=[];jo(r,"",t,e);var i=0,s=0;for(var o in t){var a=t[o],c=a[0],h=a[1],l=h.level==0?0:8,u=Ho(o),f=u.length,p=h.comment,d=p&&Ho(p),m=d&&d.length,g=Ir(h.extra);f>65535&&Oe(11);var v=l?pu(c,h):c,S=v.length,T=fu();T.p(c),n.push(Ko(h,{size:c.length,crc:T.d(),c:v,f:u,m:d,u:f!=o.length||d&&p.length!=m,o:i,compression:l})),i+=30+f+g+S,s+=76+2*(f+g)+(m||0)+S}for(var _=new xe(s+22),b=i,M=s-i,x=0;x<n.length;++x){var u=n[x];Go(_,u.o,u,u.f,u.u,u.c.length);var w=30+u.f.length+Ir(u.extra);_.set(u.c,u.o+w),Go(_,i,u,u.f,u.u,u.c.length,u.o,u.m),i+=16+w+(u.m?u.m.length:0)}return vu(_,i,n.length,M,b),_}var ta=12*1024*1024,Ur=16*1024*1024,Te=(r,e="ZIP kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c kh\xF4ng \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.")=>{if(!r)throw Error(e)};function na(r,e){let t=r.replace(/\/$/,"").split("/");Te(t.length<=32&&r.length<=1024&&!/[\x00-\x1f\\:]/.test(r)&&t.every(i=>i&&i!=="."&&i!==".."&&i!=="__proto__"&&i!=="constructor"&&i!=="prototype"),"T\xEAn ho\u1EB7c \u0111\u01B0\u1EDDng d\u1EABn kh\xF4ng h\u1EE3p l\u1EC7 trong ZIP.");let n=t.join("/").normalize("NFC").toLowerCase();Te(!e.has(n),"ZIP c\xF3 t\xEAn tr\xF9ng nhau."),e.add(n)}var _u=Array.from({length:256},(r,e)=>{for(let t=0;t<8;t++)e=e>>>1^(e&1?3988292384:0);return e>>>0});function xu(r){let e=-1;for(let t of r)e=_u[(e^t)&255]^e>>>8;return~e>>>0}function yu(r){let e=new Uint8Array(r),t=new DataView(r),n=p=>t.getUint32(p,!0),i=p=>t.getUint16(p,!0);Te(e.length<=Ur&&e.length>=22);let s=e.length-22;for(;s>=Math.max(0,e.length-65557)&&(n(s)!==101010256||i(s+20)+s+22!==e.length);)s--;Te(s>=Math.max(0,e.length-65557)&&!n(s+4));let o=i(s+10),a=n(s+16);Te(o&&o<=512&&i(s+8)===o&&a+n(s+12)===s);let c=a,h=0,l=0,u=[],f=new Set;for(let p=0;p<o;p++){Te(c+46<=s&&n(c)===33639248);let d=i(c+10),m=i(c+8),g=n(c+20),v=n(c+24),S=i(c+28),T=n(c+42),_=n(c+38)>>>28;Te((_===0||_===8||_===4)&&!(m&-2063)&&[0,8].includes(d)&&!i(c+34)),h+=v,l+=g,Te(h<=ta&&l<=Ur,"ZIP v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n 12 MiB sau gi\u1EA3i n\xE9n."),Te(T+30<=a&&n(T)===67324752&&i(T+6)===m&&i(T+8)===d&&i(T+26)===S);let b=T+30+S+i(T+28);Te(b+g<=a&&S>0&&S<=4096&&c+46+S<=s);let M=e.subarray(c+46,c+46+S);Te(M.every((I,P)=>I===e[T+30+P]));let x=Qo(M);na(x,f),Te(!x.endsWith("/")||v===0);let w=e.subarray(b,b+g),E=d===0?w:$o(w,{out:new Uint8Array(v+1)});Te(E.length===v&&xu(E)===n(c+16),"D\u1EEF li\u1EC7u gi\u1EA3i n\xE9n kh\xF4ng kh\u1EDBp CRC-32."),u.push({path:x,content:Ot(E)}),c+=46+S+i(c+30)+i(c+32)}return Te(c===s),{entries:u}}function Mu(r){let e=Object.create(null),t=new Set,n=0;Te(r.length>0&&r.length<=512);for(let s of r){na(s.path,t);let o=new Uint8Array(tt(s.content));n+=o.length,Te(n<=ta),e[s.path]=o}let i=ea(e,{level:5});return Te(i.length<=Ur),{archive:Ot(i)}}function ia(r){try{let e=JSON.parse(r);return JSON.stringify(e.entries?Mu(e.entries):yu(tt(e.archive)))}catch(e){return JSON.stringify({failure:e.message||"Kh\xF4ng x\u1EED l\xFD \u0111\u01B0\u1EE3c t\u1EC7p ZIP."})}}var me=["M","F"],Ht=["L","R"],bu=["arm","shoulder","leg"],Su=["head","shoulder","arm","torso","leg","gun","float","aim"],sa=["X","Y","Z"],hs=["drop","front","shift"],aa=["horizontal","vertical","distance"],ra={base:[0,0,0],chest:[19,12,0],belly:[30,10,0],hip:[40,10,0]},wu=r=>r==="M"?"F":"M",ca=()=>({g:"M",tab:"head",side:"B",linked:!0,mesh:{M:!1,F:!1},edits:{},saved:{},shown:{M:[],F:[]},both:!1,extra:!1}),he=null,y=ca(),ae=Xi(),Me=null,us="",ze=[],Mt=[],as="";var la=r=>JSON.parse(JSON.stringify(r)),X=r=>y.edits[r]??ae[r]?.base??1,on=r=>!!ae[r],qe=()=>me,Wt=r=>Object.keys(Hi).filter(e=>on(r+e+"gunX")),fs=r=>Ht.filter(e=>on(r+e+nn[0])),ds=()=>bu.includes(y.tab),Cn=()=>ds()?y.side==="B"?Ht:[y.side]:y.tab==="gun"||y.tab==="aim"?[y.side]:[""],Gt=r=>tn(r,e=>X(r+e)),bt=r=>ae[r+"headMode"]?.profile,Fr=(r,e)=>Number.isFinite(r)&&(ce.includes(e.replace(/^aux_/,""))||et.includes(e)||nn.includes(e)?Math.abs(r)<100:Math.abs(r)<=1e5);function ps(r,e=ae){let t=e[r];return t?.targets?.length>1&&t.key!==Ft[t.tab]&&t.targets.some(n=>Math.abs(n.orig-t.targets[0].orig)>1e-5)}function oe(r,e){let t=ae[r];if(!t)return;let n=Math.fround(e);if(!Fr(n,t.key))throw Error("Gi\xE1 tr\u1ECB v\u01B0\u1EE3t ph\u1EA1m vi h\u1ED7 tr\u1EE3.");n===Math.fround(t.base)&&!ps(r)||t.key==="pitch"&&Math.abs(n-t.base)<2e-5?delete y.edits[r]:y.edits[r]=n}function Rn(r,e,t){let n=new Set(y.shown[r]);t?n.add(e):n.delete(e),y.shown[r]=[...n]}function ha(){let{g:r,tab:e}=y;if(bt(r)?.aux||(y.extra=y.both=!1),e==="aim"||e==="gun"){let t=e==="aim"?fs(r):Wt(r);t.includes(y.side)||(y.side=t[0]||"")}else(!ds()||!["B","R","L"].includes(y.side))&&(y.side="B")}function Vt(r,e,t=!1,n=.5,i=!1){let s=bt(r);if(t){if(at(r,1),Nt("head",o=>X(r+o)))for(let o of Yn.head)oe(r+o,1);y.mesh[r]=!1}if(i)at(r,3),Gi(r,e,s,n).neck.forEach((a,c)=>oe(r+et[c],a)),Wi(r,e).forEach((a,c)=>oe(r+ce[c],a));else if(X(r+"headMode")===1&&!y.mesh[r]){let o=Gi(r,e,s,n,[X(r+"neck"),X(r+"neckW"),X(r+"neckW")]);o.neck.forEach((a,c)=>oe(r+et[c],a)),o.pivot.forEach((a,c)=>oe(r+ce[c],a))}else Gi(r,{drop:0,front:0,shift:0}).neck.forEach((a,c)=>oe(r+et[c],a)),Wi(r,e).forEach((a,c)=>oe(r+ce[c],a))}function at(r,e){let t=bt(r);if(t&&!t.canCut&&e===2!=(t.mode===2))throw Error("C\u1ED5 \u0111\xE3 \u0111\u1ED5i t\xEAn. H\xE3y gi\u1EEF nguy\xEAn li\xEAn k\u1EBFt.");if(t&&!t.canAttach&&e===3!=(t.mode===3))throw Error("G\xF3c \u0111\u1EA7u \u0111\xE3 s\u1EEDa. Kh\xF4ng th\u1EC3 \u0111\u1ED5i v\u1ECB tr\xED g\u1EAFn.");e===2&&X(r+"headMode")!==2&&(y.saved[r+"headMode"]=X(r+"headMode"),y.saved[r+"headPole"]=X(r+"headPole"),oe(r+"headPole",1)),e!==2&&X(r+"headMode")===2&&oe(r+"headPole",y.saved[r+"headPole"]??1),e!==1&&(y.mesh[r]=!1),oe(r+"headMode",e)}function os(r,e,t){for(let n of[...Yn[y.tab],Ft[y.tab]]){let i=r+e+n;t?(y.saved[i]=X(i),oe(i,n===Ft[y.tab]?1:.001)):(oe(i,y.saved[i]??1),delete y.saved[i])}}function Br(){return Me&&Object.keys(y.edits).length?Pe(Yi(Me,ae,y.edits)):ae}function ii(r,e=y.side,t=Br()){let n=t[r+"headMode"]?.profile?.hands?.[e];if(!n)return null;let i=nn.map(a=>r+e+a),s=i.map(a=>ae[a].base),o=i.map(X);return{ids:i,base:s,pos:o,spec:n,delta:qi(n,o,s)}}function ua(r,e){let t=Br(),n=ii(y.g,y.side,t);if(!n)throw Error("Kh\xF4ng c\xF3 \u0111i\u1EC3m g\u1EAFn h\u1EE3p l\u1EC7.");let i=nn.indexOf(r),s=aa.indexOf(r),o=n.delta.slice(),a=n.pos.slice();i>=0?(a[i]=e,o.splice(0,3,...qi(n.spec,a,n.base))):s>=0&&!n.spec.rawOnly&&(o[s]=e);for(let c of qe()){let h=ii(c,y.side,t);if(!h||c!==y.g&&(n.spec.rawOnly||h.spec.rawOnly))continue;let l=r==="ref"?h.spec.ref:r==="origin"?h.base:c===y.g&&i>=0?a:dr(h.spec,o,h.base);h.ids.forEach((u,f)=>oe(u,l[f]))}}function Au(r,e){if(y.tab==="aim")return ua(r,e);for(let t of qe())if(y.tab==="float")for(let n of y.both?["","aux_"]:[y.extra?"aux_":""]){if(!on(t+n+r))throw Error("M\u1EABu c\xF2n l\u1EA1i kh\xF4ng c\xF3 m\u1EE5c ph\u1EE5.");if(!n&&ce.includes(r)&&X(t+"headMode")===3)throw Error("D\xF9ng m\u1EE5c \u0110\u1EA7u \u0111\u1EC3 ch\u1EC9nh v\u1ECB tr\xED \u0111ang g\u1EAFn v\xE0o th\xE2n.");oe(t+n+r,e)}else if(r==="pitch")y.mesh[t]=!1,oe(t+"pitch",e);else if(hs.includes(r))Vt(t,{...Gt(t),[r]:e});else if((r==="neck"||r==="neckW")&&Ye(t)===1&&!y.mesh[t]){let n=Gt(t);oe(t+r,e),ce.some(i=>t+i in y.edits)&&Vt(t,n)}else for(let n of Cn())if(y.tab==="gun"&&Wt(t).includes(n)&&Rn(t,n,!0),r==="gunAll")for(let[i]of Ut.gun)oe(t+n+i,e);else oe(t+n+r,e)}function Tu(r){if(r){y.mesh={...he?.mesh},y.edits={},y.saved={},y.shown=Nr();return}for(let e of qe())for(let t of Object.values(ae)){if(t.sex!==e)continue;(y.tab==="aim"?t.handPos&&t.side===y.side||["pole","shoulderPole"].includes(t.key):y.tab==="float"?t.aux||_t.includes(t.key):t.tab===y.tab&&(!t.side||Cn().includes(t.side)))&&(delete y.edits[t.id],delete y.saved[t.id])}if(y.tab==="head")for(let e of qe())y.mesh[e]=!!he?.mesh[e];if(y.tab==="gun")for(let e of qe())Rn(e,y.side,Nr()[e].includes(y.side))}function Nr(){let r={M:[],F:[]};for(let e of me)r[e]=Wt(e).filter(t=>Ut.gun.some(([n])=>Math.abs(ae[e+t+n].base-1)>1e-5));return r}function fa(r,e){if(r==="off"){y.linked=!0;return}if(me.includes(r)){let t=wu(r);for(let i of Object.values(ae)){if(i.sex!==r||i.handPos||et.includes(i.key)||ce.includes(i.key)||!on(t+i.id.slice(1)))continue;let s=t+i.id.slice(1);i.key==="headMode"?at(t,X(i.id)):oe(s,X(i.id)),y.saved[i.id]!=null?y.saved[s]=y.saved[i.id]:delete y.saved[s]}y.mesh[t]=!!y.mesh[r]&&ts(Me,ae,t),Vt(t,Gt(r));let n=Br();for(let i of Ht){let s=ii(r,i,n),o=ii(t,i,n);if(!s||!o||s.spec.rawOnly||o.spec.rawOnly)continue;let a=dr(o.spec,qi(s.spec,s.pos,s.spec.ref),o.spec.ref);o.ids.forEach((c,h)=>oe(c,a[h]))}y.shown[t]=y.shown[r].filter(i=>Wt(t).includes(i))}if(e>0)for(let t of Object.values(ae))t.tab==="gun"&&!t.handPos&&(oe(t.id,e),Rn(t.sex,t.side,!0));y.linked=!0}function Eu(r){let e=jn(tt(r.data)),t=e.buffer,n=e.fields,i=y,s=ca();if(s.g=i.g,s.mesh={...e.mesh},r.keep){for(let[o,a]of Object.entries(i.edits))n[o]&&(Math.fround(a)!==Math.fround(n[o].base)||ps(o,n))&&(s.edits[o]=a);for(let[o,a]of Object.entries(i.saved))n[o]&&(s.saved[o]=a)}mr(Yi(t,n,s.edits),n,s.edits);for(let o of me)((s.edits[o+"headMode"]??n[o+"headMode"].base)!==1||(s.edits[o+"headPole"]??n[o+"headPole"].base)!==1)&&(s.mesh[o]=!1);he=e,Me=t,ae=n,y=s,us=r.name,ze=[],Mt=[],y.shown=Nr();for(let o of me)for(let a of Wt(o))Ut.gun.some(([c])=>y.edits[o+a+c]!=null)&&Rn(o,a,!0)}function Cu(r){if(!r||![1,2,3].includes(r.version)||!me.includes(r.sex)||!r.values)throw Error("C\u1EA7n GLB xu\u1EA5t t\u1EEB Forma.");let e=r.sex;typeof r.spread=="boolean"&&(y.spread={M:r.spread,F:r.spread});let t=0;for(let[n,i]of Object.entries(r.values)){let s=ae[n];if(!(!s||s.sex!==e||s.aux||s.handPos)){if(!Fr(i,s.key)||s.key==="headMode"&&![1,2,3].includes(i))throw Error("GLB c\xF3 th\xF4ng s\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7.");s.key==="headMode"?at(e,i):oe(n,i),t++}}if(!t)throw Error("GLB thi\u1EBFu th\xF4ng s\u1ED1 Forma.");y.g=e,y.linked=!0,y.shown[e]=(Array.isArray(r.shown)?r.shown:[]).filter(n=>Wt(e).includes(n));for(let[n,i]of Object.entries(r.saved||{}))ae[n]?.sex===e&&Fr(i,ae[n].key)&&(y.saved[n]=i);fa(e,0)}var Ru=(r,e,t)=>r+(e?"aux_":"")+t,Ye=r=>X(r+"headMode"),Tn=r=>Object.is(r,-0)?"-0":r.toPrecision(9);function Pu(r,e,t,n){let i=new DataView(r),s=new DataView(e);if(i.byteLength!==s.byteLength)throw Error("K\xEDch th\u01B0\u1EDBc t\u1EC7p kh\xF4ng kh\u1EDBp.");for(let o of["M","F"]){let a=t[o+"headMode"].base,c=n[o+"headMode"]??a;for(let h of[!1,!0])for(let l of _t){let u=Ru(o,h,l),f=t[u];if(!f||!h&&ce.includes(l)&&(c===3||a===3))continue;let p=f.targets[0].at;if(u in n?s.getFloat32(p,!0)!==Math.fround(n[u]):i.getUint32(p,!0)!==s.getUint32(p,!0))throw Error("\u0110\u1ED1i chi\u1EBFu Float32 th\u1EA5t b\u1EA1i \u1EDF "+u+".")}}}function rn(r=!0){let e=Yi(Me,ae,y.edits);mr(e,ae,y.edits),Pu(Me,e,ae,y.edits);let t=new Set,n=(o,a=4)=>{for(let c=0;c<a;c++)t.add(o+c)};for(let[o]of Object.entries(y.edits)){let a=ae[o],c=ae[a.sex+"headMode"].profile,{head:h,neck:l,chest:u,mode:f}=c;if(a.key==="headMode")f===2!=(Ye(a.sex)===2)&&(n(l.offset+24,16),n(l.offset+44,l.len),n(u.offset+44,u.len)),f===3!=(Ye(a.sex)===3)&&(n(h.end+4),n(h.offset,28));else if(a.key==="pitch")n(h.offset+12,16);else if(ce.includes(a.key)&&Ye(a.sex)===3)n(h.offset,12);else for(let p of a.targets)n(p.at)}let i=new Uint8Array(e),s=new Uint8Array(Me);for(let o=0;o<i.length;o++)if(i[o]!==s[o]&&!t.has(o))throw Error("C\xF3 d\u1EEF li\u1EC7u thay \u0111\u1ED5i ngo\xE0i ph\u1EA7n \u0111\xE3 ch\u1ECDn. Kh\xF4ng l\u01B0u t\u1EC7p.");return r?gr(Me,e,0,y.edits):e}var Or=(r,e,t,n)=>{let i=r+e+t;!n&&X(i)>1&&(y.saved[i]=X(i)),oe(i,n?y.saved[i]>1?y.saved[i]:t==="pole"?r==="M"?500:256:32:1)},cs=()=>br(y.g,(r,e="")=>X(y.g+e+r),y.tab==="aim"?"gun":y.tab==="float"?"head":y.tab,y.side,y.shown[y.g],y.spread?.[y.g]??bt(y.g)?.swapped??!1),En=(r,e)=>Yn[y.tab]&&Nt(y.tab,(t,n="")=>X(r+n+t),e);function ls(){let{g:r,tab:e,side:t,linked:n,extra:i,both:s}=y,o=[],a=r+(i?"aux_":""),c=(_,b,M,x=.1,w=10,E=.01,I="\xD7",P=!1,L=!1)=>{if(!Number.isFinite(M))throw Error("Kh\xF4ng th\u1EC3 hi\u1EC3n th\u1ECB gi\xE1 tr\u1ECB n\xE0y.");o.push({id:_,label:b,v:M,lo:x,hi:w,step:E,unit:I,mixed:P,locked:L})},h=!!bt(r)?.aux,l=!1;if(e==="aim"){let _=ii(r);_&&(l=_.spec.rawOnly===!0,l||aa.forEach((b,M)=>c(b,["Ngang \xB7 ph\u1EA3i +","\u0110\u1ED9 cao \xB7 l\xEAn +","Chi\u1EC1u s\xE2u \xB7 ra tr\u01B0\u1EDBc +"][M],_.delta[M],-.1,.1,1e-4,"")),nn.forEach((b,M)=>c(b,"V\u1ECB tr\xED c\u1EE5c b\u1ED9 \xB7 "+sa[M],_.pos[M],-.25,.25,1e-4,"")))}else if(e==="float")_t.forEach((_,b)=>c(_,(b<3?"V\u1ECB tr\xED":"T\u1EF7 l\u1EC7")+" \xB7 "+sa[b%3],X(a+_),b<3?-1:.001,b<3?1:4,b<3?1e-5:.01,"",!1,b<3&&(!i||s)&&Ye(r)===3));else{if(e==="head"){let _=Gt(r);c("pitch","C\xFAi (+) / ng\u1EA3 \u0111\u1EA7u (\u2212)",X(r+"pitch"),-85,85,.5,"\xB0"),hs.forEach((b,M)=>c(b,["H\u1EA1 \u0111\u1EA7u","\u0110\u01B0a ra tr\u01B0\u1EDBc","L\u1EC7ch tr\xE1i (+) / ph\u1EA3i (\u2212)"][M],_[b],[-80,-45,-55][M],[80,45,55][M],.1,"%"))}if(e==="gun"&&t){let _=Ut.gun.map(([b])=>X(r+t+b));c("gunAll","K\xEDch c\u1EE1 chung",_[0],.1,10,.01,"\xD7",new Set(_).size>1)}for(let[_,b]of Ut[e]){if(_==="headMode"||ce.includes(_))continue;let M=Cn().filter(w=>on(r+w+_)).map(w=>X(r+w+_));if(!M.length)continue;let x=_===Ft[e];c(_,b,M[0],x?1:.1,x?5e3:10,x?1:.01,x?"":"\xD7",new Set(M).size>1||Cn().some(w=>!(r+w+_ in y.edits)&&ps(r+w+_)))}}let u=[];if(Ft[e])for(let _ of ds()?Ht:[""])u.push({id:_,on:X(r+_+Ft[e])>1});let f=e==="aim"?fs(r):e==="gun"?Wt(r):ds()?["B","L","R"]:[],p=["pole","shoulderPole"].map(_=>({id:_,left:X(r+"L"+_),right:X(r+"R"+_)})),d=me.filter(_=>!!y.mesh[_]!=!!he?.mesh[_]),m=me.some(_=>y.mesh[_]||Do(ae,y.edits,_)),g=me.some(_=>y.mesh[_]||X(_+"headMode")!==1||Nt("head",b=>X(_+b),"")),v=!!y.mesh[r],S=qe().every(_=>!["mixed","unknown"].includes(he?.skin.kind[_])&&ts(Me,ae,_)&&y.edits[_+"pitch"]==null&&X(_+"headMode")===1&&X(_+"headPole")===1),T=Object.fromEntries(me.map(_=>{let b=Gt(_);return[_,{group:[...hs.map(M=>b[M]),X(_+"pitch")],position:ce.map(M=>X(_+M)),dimensions:Object.fromEntries(kr.map(M=>[M,X(_+M)]))}]}));return{g:r,tab:e,side:t,linked:n,filename:us,pillars:p,avatarByRig:T,skin:he?.skin.kind,fileChecks:Du(),avatarGroupPosition:T[r].group,avatarColumns:Lu(),avatarHeadPosition:T[r].position,avatarDimensions:T[r].dimensions,canMesh:S,meshEnabled:v,headConflict:m,headSpecial:g,dirty:Object.keys(y.edits).length+d.length,undo:ze.length>0,redo:Mt.length>0,extra:i,both:s,canAux:h,available:f,rows:o,toggles:u,headMode:Ye(r),hidden:!!Cn().every(_=>En(r,_)),visible:y.shown[r].includes(t),rawOnly:l,hasHands:fs(r).length>0}}function Iu(r){if(!Me)throw Error("N\u1EA1p assetindexer tr\u01B0\u1EDBc khi xem Float32.");let e=Bt(rn(),he,y.mesh),t=new DataView(he.source),n=new DataView(e),i=[];for(let s of me){if(r!=="changed"&&s!==y.g||!y.mesh[s]&&!he.mesh[s])continue;let o=bt(s).head.bind-60;for(let a=0;a<12;a++){let c=o+a*4,h=t.getFloat32(c,!0),l=n.getFloat32(c,!0);h!==l&&i.push((s==="M"?"Nam":"N\u1EEF")+" \xB7 L\u01B0\u1EDBi \u0111\u1EA7u "+(a+1),Tn(h)+" \u2192 "+Tn(l))}}for(let s of Object.values(ae))if(!(r==="changed"?!(s.id in y.edits):s.sex!==y.g||!(y.tab==="float"?_t.includes(s.key)||s.aux:y.tab==="aim"?s.handPos||["pole","shoulderPole"].includes(s.key):s.tab===y.tab)||s.side&&y.side!=="B"&&y.side!==s.side)){if(i.push([s.sex==="M"?"Nam":"N\u1EEF",s.label,Hi[s.side]||""].join("  ")),s.key==="pitch"){let o=bt(s.sex).head;for(let a=0;a<4;a++){let c=o.offset+12+a*4;i.push("bone_Head \xB7 Xoay "+"XYZW"[a]+"  "+Tn(t.getFloat32(c,!0))+" \u2192 "+Tn(n.getFloat32(c,!0)))}}s.key==="headMode"&&i.push("Li\xEAn k\u1EBFt "+s.base+" \u2192 "+X(s.id));for(let o of s.targets){let a=t.getFloat32(o.at,!0),c=n.getFloat32(o.at,!0);i.push(o.name+" \xB7 "+o.axis+"  "+Tn(a)),a!==c&&i.push("\u2192 "+Tn(c))}i.push("")}return i.join(`
`)||"Ch\u01B0a c\xF3 thay \u0111\u1ED5i."}var zr=["pole","legPole","shoulderPole"],kr=["head","wide","depth","size","stature","breadth","bodyDepth","height","chest","thick","neck","neckW"];function Lu(){let r={};for(let e of Ht)for(let t of zr){let n=me.map(i=>X(i+e+t)>1);r[e+t]=n[0]===n[1]?Number(n[0]):-1}return r}function Du(){if(!he)return[];let r=new DataView(he.source),e=[];for(let t of me){let n=bt(t),i=n.bones,s=[],o=i.filter(l=>l.name==="bone_Head"&&l.hash!==n.head.hash);o.length&&s.push("Tr\xF9ng t\xEAn bone_Head \u1EDF "+o.map(l=>l.hash===3097930275?"\u0111i\u1EC3m g\u1EAFn v\u0169 kh\xED":l.hash===3941857333?"\u0111i\u1EC3m g\u1EAFn ba l\xF4":l.hash===n.neck.hash?"c\u1ED5":"\u0111i\u1EC3m g\u1EAFn kh\xE1c").join(", ")+"."),n.swapped&&s.push("T\xEAn c\u1ED5 v\xE0 h\xF4ng b\u1ECB \u0111\u1ED5i."),n.mode===2&&s.push("C\u1ED5 mang t\xEAn \u0111\u1EA7u, x\u01B0\u01A1ng ng\u1EF1c b\u1ECB \u0111\u1ED5i t\xEAn."),n.mode===3&&s.push("\u0110\u1EA7u g\u1EAFn tr\u1EF1c ti\u1EBFp v\xE0o th\xE2n."),he.skin.kind[t]==="uniform"&&s.push("T\u1EC9 l\u1EC7 to\xE0n th\xE2n \u0111\u01B0\u1EE3c \u0111\u1ECDc l\u1EA1i t\u1EEB l\u01B0\u1EDBi."),["mixed","unknown"].includes(he.skin.kind[t])&&s.push("L\u01B0\u1EDBi c\xF3 bi\u1EBFn \u0111\u1ED5i ri\xEAng. D\xF9ng b\u1EA3n X\u01B0\u01A1ng \u0111\u1EC3 gi\u1EEF ch\xEDnh x\xE1c t\u1EC9 l\u1EC7."),he.mesh[t]&&s.push("T\u1EC7p d\xF9ng ma tr\u1EADn l\u01B0\u1EDBi \u0111\u1EA7u.");let a=i.filter(l=>l.bind&&(!Number.isFinite(r.getFloat32(l.bind,!0))||Math.abs(r.getFloat32(l.bind,!0)-1)>.001));a.length&&s.push("Ma tr\u1EADn kh\xE1c chu\u1EA9n \xB7 "+a.map(l=>l.name+" = "+r.getFloat32(l.bind,!0).toPrecision(5)).join(", ")+".");let c=i.filter(l=>[28,32,36].every(u=>Math.abs(r.getFloat32(l.offset+u,!0))<=.002));c.length&&s.push("T\u1EC9 l\u1EC7 g\u1EA7n 0 \xB7 "+c.map(l=>l.name).join(", ")+".");let h=i.filter(l=>/eye|pupil|iris/i.test(l.name));s.push(h.length?"C\xF3 "+h.length+" m\u1EE5c li\xEAn quan \u0111\u1EBFn m\u1EAFt.":"Kh\xF4ng c\xF3 x\u01B0\u01A1ng m\u1EAFt ri\xEAng theo t\xEAn."),e.push((t==="M"?"Nam":"N\u1EEF")+" \xB7 "+i.length+` x\u01B0\u01A1ng
`+s.join(" "))}return e}function oa(r,e){let t=r.headScales?.[e];if(r.headScales&&(!t||Object.keys(t).length!==3||!["head","wide","depth"].every(n=>Number.isFinite(t[n])&&t[n]>=.1&&t[n]<=10)))throw Error("Thi\u1EBFu t\u1EC9 l\u1EC7 \u0111\u1EA7u c\u1EE7a Nam ho\u1EB7c N\u1EEF.");return{...t,...r.dimensions}}function Uu(r){if(!Me)throw Error("H\xE3y n\u1EA1p t\u1EC7p Avatar.");let e=y,t=!1;y=la(y);try{for(let s of me){r.headScales&&(Ye(s)===2&&at(s,1),y.mesh[s]=!1,oe(s+"headPole",1));let o=Gt(s);for(let[a,c]of Object.entries(oa(r,s))){if(!kr.includes(a)||!Number.isFinite(c)||c<.1||c>10)throw Error("T\u1EC9 l\u1EC7 c\u01A1 th\u1EC3 ngo\xE0i gi\u1EDBi h\u1EA1n.");["head","wide","depth"].includes(a)&&(y.mesh[s]=!1),oe(s+a,c)}if(!r.magic&&!Object.keys(r.groupMove||{}).length&&Ye(s)===1&&!y.mesh[s]&&["neck","neckW"].some(a=>r.dimensions?.[a]!=null)&&ce.some(a=>s+a in y.edits)&&Vt(s,o),r.magic||Object.keys(r.groupMove||{}).length){for(let[a,c]of Object.entries(r.groupMove||{})){if(!hs.includes(a)||!Number.isFinite(c)||Math.abs(c)>{drop:.801,front:.451,shift:.551}[a])throw Error("V\u1ECB tr\xED \u0111\u1EA7u v\xE0 c\u1ED5 v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n.");o[a]=c*100}Vt(s,o,!0,r.neckShare??.5,!!r.magic)}if(r.pitch!=null){if(!Number.isFinite(r.pitch)||Math.abs(r.pitch)>85)throw Error("G\xF3c c\xFAi ph\u1EA3i n\u1EB1m trong kho\u1EA3ng \u221285\xB0 \u0111\u1EBFn 85\xB0.");Ye(s)===2&&at(s,1),y.mesh[s]=!1,oe(s+"pitch",r.pitch)}if(!r.keep&&(at(s,1),y.mesh[s]=!1,oe(s+"headPole",1),r.op==="previewAvatar"))for(let a of _t){let c=r.head?.[a];if(!Number.isFinite(c)||!ce.includes(a)&&(c<=0||c>10))throw Error("Th\xF4ng s\u1ED1 \u0111\u1EA7u n\u1EB1m ngo\xE0i gi\u1EDBi h\u1EA1n.");oe(s+a,c)}for(let[a,c]of Object.entries(r.columns||{})){if(!Ht.includes(a[0])||!zr.includes(a.slice(1))||typeof c!="boolean"||!on(s+a))throw Error("Kh\xF4ng nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\u1ED9t \u0111\xE3 ch\u1ECDn.");X(s+a)>1!==c&&Or(s,a[0],a.slice(1),c)}}let n=Bt(rn(!r.headScales),he,y.mesh),i=Pe(n);if(r.magic||Object.keys(r.groupMove||{}).length)for(let s of me){let o=i[s+"headMode"].profile,a=tn(s,c=>i[s+c].base);if(o.head.parent!==(r.magic?o.chest.hash:o.neck.hash)||o.neck.parent!==o.chest.hash||Object.entries(r.groupMove||{}).some(([c,h])=>!(Math.abs(a[c]-h*100)<.002)))throw Error("V\u1ECB tr\xED c\u1EE7a \u0111\u1EA7u v\xE0 c\u1ED5 sau khi ghi kh\xF4ng kh\u1EDBp. Ch\u01B0a xu\u1EA5t t\u1EC7p.")}for(let s of me){for(let[o,a]of Object.entries(oa(r,s)))if(Math.abs(i[s+o].base-a)>11e-6)throw Error("Sai t\u1EC9 l\u1EC7 sau khi ghi "+s+" \xB7 "+o+".");if(r.pitch!=null&&Math.abs(i[s+"pitch"].base-r.pitch)>.001)throw Error("G\xF3c \u0111\u1EA7u sau khi ghi kh\xF4ng kh\u1EDBp.")}for(let[s,o]of Object.entries(r.columns||{}))for(let a of me)if(i[a+s].base>1!==o)throw Error("Kh\xF4ng x\xE1c minh \u0111\u01B0\u1EE3c c\u1ED9t sau khi ghi.");if(r.op==="previewAvatar"){y.tab=r.keep?"torso":"head",y.side="B",ha();let s={state:ls(),frame:cs()};return ze.push(e),ze.length>80&&ze.shift(),Mt=[],as="",t=!0,s}return{data:Ot(n),text:da(n)}}finally{t||(y=e)}}function da(r){let e=Pe(r),t=[];for(let n of me){let i=a=>e[n+a].base,s=a=>Number(i(a).toPrecision(5)),o=zr.map((a,c)=>["Tay","Ch\xE2n","Vai"][c]+" "+["T\u1EAFt","Tr\xE1i","Ph\u1EA3i","Hai b\xEAn"][+(i("L"+a)>1)+2*+(i("R"+a)>1)]);t.push((n==="M"?"Nam":"N\u1EEF")+" \xB7 C\u1ED5 "+s("neck")+" \xD7 "+s("neckW")+" \xB7 To\xE0n th\xE2n "+s("size")+"\xD7","Cao / r\u1ED9ng / s\xE2u   "+["stature","breadth","bodyDepth"].map(s).join(" \xB7 "),"Th\xE2n tr\xEAn   "+["height","chest","thick"].map(s).join(" \xB7 "),o.join("  /  "))}return t.join(`
`)}function Fu(r){let{op:e,k:t,n,side:i}=r;if(e==="prepareAvatar"||e==="previewAvatar")return Uu(r);if(e==="alignExtra"){if(!Me||![3097930275,3941857333].includes(r.hash))throw Error("Thi\u1EBFu \u0111i\u1EC3m g\u1EAFn \u0111\u1EA7u ph\u1EE5.");return{data:Ot(gr(Me,tt(r.data),r.hash))}}if(e==="snapshot"){let f=jn(tt(r.data)),p=f.fields,d=r.sex==="F"?"F":"M",m=(v,S="")=>p[d+S+v]?.base??1,g=Object.keys(Hi).filter(v=>Ut.gun.some(([S])=>Math.abs(m(S,v)-1)>1e-5));return{frame:br(d,m,"","B",g,!!p[d+"headMode"].profile.swapped)}}if(e==="surface"){if(!he)throw Error("H\xE3y n\u1EA1p t\u1EC7p g\u1ED1c.");let f=tt(r.data);if(vr(f,he.source))return{data:r.data,text:"Kh\xF4ng c\xF3 thay \u0111\u1ED5i."};let p=Ki(he.skin.reference,f);return{data:Ot(p.output),text:p.report}}if(e==="audit"){let f=tt(r.data);return{text:xr(f,r.keep?Bt(rn(),he,y.mesh):null)+`
`+da(f)}}if(e==="export"){if(!Me)throw Error("C\u1EA7n n\u1EA1p assetindexer.");let p=Object.keys(y.edits).length===0&&me.every(d=>y.mesh[d]===he.mesh[d])&&!r.logical?he.source:Bt(rn(),he,y.mesh);return{data:Ot(p),text:xr(p)}}if(e==="floatReport")return{text:Iu(t)};if(e==="glb"){let{g:f}=y,p={};for(let m of Object.values(ae))m.sex===f&&!m.aux&&!m.handPos&&(p[m.id]=X(m.id));let d=Object.fromEntries(Object.entries(y.saved).filter(([m])=>m[0]===f));return{doc:JSON.stringify(Oo(f,cs(),{version:3,sex:f,values:p,spread:y.spread?.[f]??bt(f)?.swapped??!1,shown:y.shown[f],saved:d}))}}let s=he,o=la(y),a=ze.slice(),c=Mt.slice(),h=ae,l=Me,u=us;try{let f=!1,p="";if(e==="load")Eu(r);else if(e==="undo"&&ze.length)Mt.push(o),y=ze.pop();else if(e==="redo"&&Mt.length)ze.push(o),y=Mt.pop();else if(e==="sex"&&me.includes(t))y.g=t;else if(e==="tab"&&t!=="aim"&&Su.includes(t)){if(y.tab=t,y.side=i||"B",t==="aim"&&!fs(y.g).length)throw Error("Kh\xF4ng t\xECm th\u1EA5y \u0111i\u1EC3m g\u1EAFn tay. H\xE3y n\u1EA1p t\u1EC7p t\u01B0\u01A1ng th\xEDch.")}else if(e==="side")y.side=t;else if(e==="aux")y.extra=t==="extra",y.both=t==="both";else if(e==="visible")for(let d of qe())Wt(d).includes(y.side)&&Rn(d,y.side,n===1);else if(["bodyDimensions","edit","drag","reset","sync","mode","place","hide","pole","import","restore","aimPole","mesh"].includes(e)){if(f=!0,e==="bodyDimensions"){if(!Me||!r.dimensions||!Object.keys(r.dimensions).length)throw Error("Ch\u01B0a c\xF3 t\u1EC9 l\u1EC7 c\u1EA7n \xE1p d\u1EE5ng.");let d=Object.entries(r.dimensions);if(d.some(([g,v])=>!kr.includes(g)||!Number.isFinite(v)||v<.1||v>10))throw Error("T\u1EC9 l\u1EC7 c\u01A1 th\u1EC3 ph\u1EA3i n\u1EB1m trong kho\u1EA3ng 0,1 \u0111\u1EBFn 10.");let m=(g,v,S)=>X(g+v)!==Math.fround(S)||!(g+v in y.edits)&&ps(g+v);if(!me.some(g=>d.some(([v,S])=>m(g,v,S))))return{state:ls(),frame:cs()};for(let g of me){let v=Gt(g);for(let[S,T]of d)m(g,S,T)&&(["head","wide","depth"].includes(S)&&(y.mesh[g]=!1),oe(g+S,T));d.some(([S])=>S==="neck"||S==="neckW")&&Ye(g)===1&&!y.mesh[g]&&ce.some(S=>g+S in y.edits)&&Vt(g,v)}Bt(rn(),he,y.mesh)}if(e==="edit"||e==="drag"){let d=ls().rows.find(m=>m.id===t);if(!d||d.locked||!Number.isFinite(n))throw Error("Kh\xF4ng th\u1EC3 ch\u1EC9nh th\xF4ng s\u1ED1 n\xE0y.");if(!["aim","float"].includes(y.tab)&&(n<d.lo||n>d.hi))throw Error("Kho\u1EA3ng nh\u1EADp t\u1EEB "+d.lo+" \u0111\u1EBFn "+d.hi+".");Au(t,n),e==="drag"&&(p=t)}if(e==="mesh")for(let d of qe()){if(n&&(!ts(Me,ae,d)||y.edits[d+"pitch"]!=null||X(d+"headMode")!==1||X(d+"headPole")!==1))throw Error("Ch\u1EBF \u0111\u1ED9 L\u01B0\u1EDBi c\u1EA7n \u0111\u1EA7u tr\xEAn c\u1ED5, g\xF3c chu\u1EA9n v\xE0 \u0110\u1EA7u c\u1ED9t \u0111ang t\u1EAFt.");if(y.mesh[d]!==!!n){let m=Gt(d);y.mesh[d]=!!n,Vt(d,m)}}if(e==="restore"&&ua(t,0),e==="reset"&&Tu(t==="all"),e==="sync"&&fa(t,n),e==="import"&&Cu(r.config),e==="mode"||e==="place"){for(let d of qe())if(e==="place"&&En(d,"")&&(at(d,1),En(d,"")&&os(d,"",!1)),e==="mode"&&(at(d,n),n!==2&&En(d,"")&&os(d,"",!1)),ra[t]){e==="place"&&Ye(d)===1&&(y.mesh[d]=!1);let[m,g,v]=ra[t];Vt(d,{drop:m,front:g,shift:v},e==="place"&&Ye(d)===2)}}if(e==="aimPole"){if(!["pole","shoulderPole"].includes(t)||!Ht.includes(i)||![0,1].includes(n))throw Error("Ch\u1ECDn \u0111\xFAng b\xEAn tr\xE1i ho\u1EB7c ph\u1EA3i.");for(let d of qe()){if(!on(d+i+t))throw Error("Thi\u1EBFu th\xF4ng s\u1ED1 c\u1ED9t trong t\u1EC7p.");Or(d,i,t,n===1)}}if(e==="pole")for(let d of qe())for(let m of i==="B"?Ht:[i||""])Or(d,m,Ft[y.tab],n===1);if(e==="hide")for(let d of qe())for(let m of Cn())!!En(d,m)!=(n===1)&&(y.tab==="head"?(at(d,n===1?2:y.saved[d+"headMode"]===3?3:1),!n&&En(d,m)&&os(d,m,!1)):os(d,m,n===1));(!p||p!==as)&&(ze.push(o),ze.length>80&&ze.shift()),Mt=[]}as=p,ha(),y.tab==="gun"&&y.side&&["tab","side","sex"].includes(e)&&Rn(y.g,y.side,!0);for(let d of me)y.mesh[d]&&(X(d+"headMode")!==1||X(d+"headPole")!==1)&&(y.mesh[d]=!1);return f&&Me&&["import","sync","mode","hide","aimPole","mesh","place"].includes(e)&&Bt(rn(),he,y.mesh),f&&Me&&!p&&y.mesh[y.g]&&Bt(rn(),he,y.mesh),{state:ls(),frame:cs()}}catch(f){throw he=s,y=o,ze=a,Mt=c,ae=h,Me=l,us=u,as="",f}}function Nu(r){try{return JSON.stringify(Fu(JSON.parse(r)))}catch(e){return JSON.stringify({failure:String(e.message||e)})}}return xa(Ou);})();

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
