import{R as Mi,W as ao,S as Kn,t as tf,a as Es,A as th,r as ya,f as nf,B as La,D as lu,F as Ht,b as Bs,c as Da,d as _o,i as Qr,N as es,E as ts,e as Ip,C as nh,g as ih,l as sh,w as Np,p as dl,h as Up}from"./index-BPGM2fXI.js";const cu="187",xr={ROTATE:0,DOLLY:1,PAN:2},mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Op=0,rh=1,Fp=2,lo=1,Bp=2,eo=3,Rs=0,ei=1,bn=2,zs=0,vr=1,Ai=2,oh=3,ah=4,zp=5,pr=100,kp=101,Gp=102,Hp=103,Vp=104,Wp=200,Xp=201,Yp=202,qp=203,sf=204,rf=205,Kp=206,Zp=207,Jp=208,$p=209,jp=210,Qp=211,e0=212,t0=213,n0=214,lc=0,cc=1,uc=2,xo=3,hc=4,dc=5,fc=6,pc=7,of=0,i0=1,s0=2,fs=0,uu=1,hu=2,du=3,ja=4,fu=5,pu=6,mu=7,lh="attached",r0="detached",af=300,br=301,vo=302,fl=303,pl=304,bi=1e3,oi=1001,Ia=1002,Bn=1003,lf=1004,to=1005,Xn=1006,Sa=1007,Gi=1008,pi=1009,cf=1010,uf=1011,Mo=1012,gu=1013,Li=1014,Si=1015,ti=1016,_u=1017,xu=1018,wr=1020,hf=35902,df=35899,ff=1021,pf=1022,Ci=1023,Cs=1026,As=1027,Qa=1028,vu=1029,ks=1030,Mu=1031,yu=1033,ba=33776,wa=33777,Ta=33778,Ea=33779,mc=35840,gc=35841,_c=35842,xc=35843,vc=36196,Mc=37492,yc=37496,Sc=37488,bc=37489,Na=37490,wc=37491,Tc=37808,Ec=37809,Ac=37810,Rc=37811,Cc=37812,Pc=37813,Lc=37814,Dc=37815,Ic=37816,Nc=37817,Uc=37818,Oc=37819,Fc=37820,Bc=37821,zc=36492,kc=36494,Gc=36495,Hc=36283,Vc=36284,Ua=36285,Wc=36286,o0=2200,a0=2201,l0=2202,yo=2300,So=2301,ml=2302,ch=2303,gr=2400,_r=2401,Oa=2402,Su=2500,c0=2501,u0=0,mf=1,Xc=2,h0=3200,bo=0,d0=1,us="",Un="srgb",gi="srgb-linear",Fa="linear",fn="srgb",gl=7680,f0=519,p0=512,m0=513,g0=514,gf=515,_0=516,x0=517,_f=518,xf=519,vf=35044,uh="300 es",Pi=2e3,wo=2001;function v0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function M0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function To(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function y0(){const s=To("canvas");return s.style.display="block",s}const hh={};function Ba(...s){const e="THREE."+s.shift();console.log(e,...s)}function Mf(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=Mf(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function zt(...s){s=Mf(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Mr(...s){const e=s.join(" ");e in hh||(hh[e]=!0,Dt(...s))}function S0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const b0={[lc]:lc,[uc]:fc,[hc]:hc,[xo]:dc,[cc]:cc,[fc]:uc,[pc]:pc,[dc]:xo};class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const $n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dh=1234567;const co=Math.PI/180,Tr=180/Math.PI;function Di(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[s&255]+$n[s>>8&255]+$n[s>>16&255]+$n[s>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function Jt(s,e,t){return Math.max(e,Math.min(t,s))}function bu(s,e){return(s%e+e)%e}function w0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function T0(s,e,t){return s!==e?(t-s)/(e-s):0}function uo(s,e,t){return(1-t)*s+t*e}function E0(s,e,t,n){return uo(s,e,1-Math.exp(-t*n))}function A0(s,e=1){return e-Math.abs(bu(s,e*2)-e)}function R0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function C0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function P0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function L0(s,e){return s+Math.random()*(e-s)}function D0(s){return s*(.5-Math.random())}function I0(s){s!==void 0&&(dh=s);let e=dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function N0(s){return s*co}function U0(s){return s*Tr}function O0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function F0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function yf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function B0(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),h=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*h,a*c);break;case"YXY":s.set(l*h,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*h,a*u,a*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function el(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(s,e){if(e.constructor===Float32Array)return s;const t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Tu(s,e){if(e.constructor===Float32Array)return s;const t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Er={DEG2RAD:co,RAD2DEG:Tr,generateUUID:Di,clamp:Jt,euclideanModulo:bu,mapLinear:w0,inverseLerp:T0,lerp:uo,damp:E0,pingpong:A0,smoothstep:R0,smootherstep:C0,randInt:P0,randFloat:L0,randFloatSpread:D0,seededRandom:I0,degToRad:N0,radToDeg:U0,isPowerOfTwo:O0,ceilPowerOfTwo:F0,floorPowerOfTwo:yf,setQuaternionFromProperEuler:B0,normalize:Tu,denormalize:wu},Ku=class Ku{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ku.prototype.isVector2=!0;let Ie=Ku;class wn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=r[o+0],h=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*v;m<0&&(f=-f,h=-h,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,a=Math.sin(a*y)/T,l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+v*a}else{l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+v*a;const y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],f=r[o+1],h=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-a*h,e[t+2]=c*p+u*h+a*f-l*d,e[t+3]=u*p-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),f=l(n/2),h=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-i)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(r+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(r-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(o-i)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zu=class Zu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this.z=Jt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this.z=Jt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zu.prototype.isVector3=!0;let V=Zu;const _l=new V,fh=new wn,Ju=class Ju{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],v=i[0],m=i[3],g=i[6],y=i[1],T=i[4],S=i[7],L=i[2],C=i[5],M=i[8];return r[0]=o*v+a*y+l*L,r[3]=o*m+a*T+l*C,r[6]=o*g+a*S+l*M,r[1]=c*v+u*y+d*L,r[4]=c*m+u*T+d*C,r[7]=c*g+u*S+d*M,r[2]=f*v+h*y+p*L,r[5]=f*m+h*T+p*C,r[8]=f*g+h*S+p*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*r,h=c*r-o*l,p=t*d+n*f+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(e,t)),this}rotate(e){return Mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return Mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ju.prototype.isMatrix3=!0;let Yt=Ju;const xl=new Yt,ph=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){const s={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fn&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fn&&(i.r=yr(i.r),i.g=yr(i.g),i.b=yr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?Fa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[gi]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:n,transfer:fn,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),s}const sn=z0();function ps(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Zs;class k0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=To("canvas")),Zs.width=e.width,Zs.height=e.height;const i=Zs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=To("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let G0=0;class Eu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(vl(i[o].image)):r.push(vl(i[o]))}else r=vl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function vl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?k0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}let H0=0;const Ml=new V;class kn extends gs{constructor(e=kn.DEFAULT_IMAGE,t=kn.DEFAULT_MAPPING,n=oi,i=oi,r=Xn,o=Gi,a=Ci,l=pi,c=kn.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Di(),this.name="",this.source=new Eu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Dt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=af;kn.DEFAULT_ANISOTROPY=1;const $u=class $u{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,S=(h+1)/2,L=(g+1)/2,C=(u+f)/4,M=(d+v)/4,b=(p+m)/4;return T>S&&T>L?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=C/n,r=M/n):S>L?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=C/i,r=b/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=M/r,i=b/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this.z=Jt(this.z,e.z,t.z),this.w=Jt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this.z=Jt(this.z,e,t),this.w=Jt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$u.prototype.isVector4=!0;let mn=$u;class V0 extends gs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mn(0,0,e,t),this.scissorTest=!1,this.viewport=new mn(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new kn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Eu(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends V0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sf extends kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class W0 extends kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const $a=class $a{constructor(e,t,n,i,r,o,a,l,c,u,d,f,h,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,d,f,h,p,v,m)}set(e,t,n,i,r,o,a,l,c,u,d,f,h,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,h=o*d,p=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,p=c*u,v=c*d;t[0]=f+v*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,p=c*u,v=c*d;t[0]=f-v*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,h=o*d,p=a*u,v=a*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*d,t[8]=p*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-v*d}else if(e.order==="XZY"){const f=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=o*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,Y0)}lookAt(e,t,n){const i=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),vs.crossVectors(n,di),vs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),vs.crossVectors(n,di)),vs.normalize(),Fo.crossVectors(di,vs),i[0]=vs.x,i[4]=Fo.x,i[8]=di.x,i[1]=vs.y,i[5]=Fo.y,i[9]=di.y,i[2]=vs.z,i[6]=Fo.z,i[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],T=n[7],S=n[11],L=n[15],C=i[0],M=i[4],b=i[8],G=i[12],F=i[1],K=i[5],ne=i[9],ee=i[13],I=i[2],se=i[6],oe=i[10],Q=i[14],Me=i[3],re=i[7],W=i[11],xe=i[15];return r[0]=o*C+a*F+l*I+c*Me,r[4]=o*M+a*K+l*se+c*re,r[8]=o*b+a*ne+l*oe+c*W,r[12]=o*G+a*ee+l*Q+c*xe,r[1]=u*C+d*F+f*I+h*Me,r[5]=u*M+d*K+f*se+h*re,r[9]=u*b+d*ne+f*oe+h*W,r[13]=u*G+d*ee+f*Q+h*xe,r[2]=p*C+v*F+m*I+g*Me,r[6]=p*M+v*K+m*se+g*re,r[10]=p*b+v*ne+m*oe+g*W,r[14]=p*G+v*ee+m*Q+g*xe,r[3]=y*C+T*F+S*I+L*Me,r[7]=y*M+T*K+S*se+L*re,r[11]=y*b+T*ne+S*oe+L*W,r[15]=y*G+T*ee+S*Q+L*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],v=e[7],m=e[11],g=e[15],y=l*h-c*f,T=a*h-c*d,S=a*f-l*d,L=o*h-c*u,C=o*f-l*u,M=o*d-a*u;return t*(v*y-m*T+g*S)-n*(p*y-m*L+g*C)+i*(p*T-v*L+g*M)-r*(p*S-v*C+m*M)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=t*a-n*o,T=t*l-i*o,S=t*c-r*o,L=n*l-i*a,C=n*c-r*a,M=i*c-r*l,b=u*v-d*p,G=u*m-f*p,F=u*g-h*p,K=d*m-f*v,ne=d*g-h*v,ee=f*g-h*m,I=y*ee-T*ne+S*K+L*F-C*G+M*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const se=1/I;return e[0]=(a*ee-l*ne+c*K)*se,e[1]=(i*ne-n*ee-r*K)*se,e[2]=(v*M-m*C+g*L)*se,e[3]=(f*C-d*M-h*L)*se,e[4]=(l*F-o*ee-c*G)*se,e[5]=(t*ee-i*F+r*G)*se,e[6]=(m*S-p*M-g*T)*se,e[7]=(u*M-f*S+h*T)*se,e[8]=(o*ne-a*F+c*b)*se,e[9]=(n*F-t*ne-r*b)*se,e[10]=(p*C-v*S+g*y)*se,e[11]=(d*S-u*C-h*y)*se,e[12]=(a*G-o*K-l*b)*se,e[13]=(t*K-n*G+i*b)*se,e[14]=(v*T-p*L-m*y)*se,e[15]=(u*L-d*T+f*y)*se,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,f=r*c,h=r*u,p=r*d,v=o*u,m=o*d,g=a*d,y=l*c,T=l*u,S=l*d,L=n.x,C=n.y,M=n.z;return i[0]=(1-(v+g))*L,i[1]=(h+S)*L,i[2]=(p-T)*L,i[3]=0,i[4]=(h-S)*C,i[5]=(1-(f+g))*C,i[6]=(m+y)*C,i[7]=0,i[8]=(p+T)*M,i[9]=(m-y)*M,i[10]=(1-(f+v))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Js.set(i[0],i[1],i[2]).length();const a=Js.set(i[4],i[5],i[6]).length(),l=Js.set(i[8],i[9],i[10]).length();r<0&&(o=-o),wi.copy(this);const c=1/o,u=1/a,d=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=d,wi.elements[9]*=d,wi.elements[10]*=d,t.setFromRotationMatrix(wi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Pi,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Pi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===wo)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Pi,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Pi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===wo)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};$a.prototype.isMatrix4=!0;let Ut=$a;const Js=new V,wi=new Ut,X0=new V(0,0,0),Y0=new V(1,1,1),vs=new V,Fo=new V,di=new V,gh=new Ut,_h=new wn;class Xi{constructor(e=0,t=0,n=0,i=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class Au{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let q0=0;const xh=new V,$s=new wn,ns=new Ut,Bo=new V,zr=new V,K0=new V,Z0=new wn,vh=new V(1,0,0),Mh=new V(0,1,0),yh=new V(0,0,1),Sh={type:"added"},J0={type:"removed"},js={type:"childadded",child:null},yl={type:"childremoved",child:null};class Mn extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mn.DEFAULT_UP.clone();const e=new V,t=new Xi,n=new wn,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Yt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(yh,e)}translateOnAxis(e,t){return xh.copy(e).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(zr,Bo,this.up):ns.lookAt(Bo,zr,this.up),this.quaternion.setFromRotationMatrix(ns),i&&(ns.extractRotation(i.matrixWorld),$s.setFromRotationMatrix(ns),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(zt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sh),js.child=e,this.dispatchEvent(js),js.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),yl.child=e,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sh),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,K0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Mn.DEFAULT_UP=new V(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Re extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $0={type:"move"};class Sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},zo={h:0,s:0,l:0};function bl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class yt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=sn.workingColorSpace){if(e=bu(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bl(o,r,e+1/3),this.g=bl(o,r,e),this.b=bl(o,r,e-1/3)}return sn.colorSpaceToWorking(this,i),this}setStyle(e,t=Un){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Dt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){const n=bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return sn.workingToColorSpace(jn.copy(this),e),Math.round(Jt(jn.r*255,0,255))*65536+Math.round(Jt(jn.g*255,0,255))*256+Math.round(Jt(jn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.workingToColorSpace(jn.copy(this),t);const n=jn.r,i=jn.g,r=jn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=sn.workingColorSpace){return sn.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=Un){sn.workingToColorSpace(jn.copy(this),e);const t=jn.r,n=jn.g,i=jn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(zo);const n=uo(Ms.h,zo.h,t),i=uo(Ms.s,zo.s,t),r=uo(Ms.l,zo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jn=new yt;yt.NAMES=bf;class Ru{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new yt(e),this.near=t,this.far=n}clone(){return new Ru(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class j0 extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new V,is=new V,wl=new V,ss=new V,Qs=new V,er=new V,bh=new V,Tl=new V,El=new V,Al=new V,Rl=new mn,Cl=new mn,Pl=new mn;class yi{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ti.subVectors(e,t),i.cross(Ti);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ti.subVectors(i,t),is.subVectors(n,t),wl.subVectors(e,t);const o=Ti.dot(Ti),a=Ti.dot(is),l=Ti.dot(wl),c=is.dot(is),u=is.dot(wl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,h=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Cl,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(e,t,n,i){return Ti.subVectors(n,t),is.subVectors(e,t),Ti.cross(is).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ti.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return yi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Qs.subVectors(i,n),er.subVectors(r,n),Tl.subVectors(e,n);const l=Qs.dot(Tl),c=er.dot(Tl);if(l<=0&&c<=0)return t.copy(n);El.subVectors(e,i);const u=Qs.dot(El),d=er.dot(El);if(u>=0&&d<=u)return t.copy(i);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Qs,o);Al.subVectors(e,r);const h=Qs.dot(Al),p=er.dot(Al);if(p>=0&&h<=p)return t.copy(r);const v=h*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(er,a);const m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return bh.subVectors(r,i),a=(d-u)/(d-u+(h-p)),t.copy(i).addScaledVector(bh,a);const g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Yi{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(e.matrixWorld),this.union(ko)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Go.subVectors(this.max,kr),tr.subVectors(e.a,kr),nr.subVectors(e.b,kr),ir.subVectors(e.c,kr),ys.subVectors(nr,tr),Ss.subVectors(ir,nr),Ds.subVectors(tr,ir);let t=[0,-ys.z,ys.y,0,-Ss.z,Ss.y,0,-Ds.z,Ds.y,ys.z,0,-ys.x,Ss.z,0,-Ss.x,Ds.z,0,-Ds.x,-ys.y,ys.x,0,-Ss.y,Ss.x,0,-Ds.y,Ds.x,0];return!Ll(t,tr,nr,ir,Go)||(t=[1,0,0,0,1,0,0,0,1],!Ll(t,tr,nr,ir,Go))?!1:(Ho.crossVectors(ys,Ss),t=[Ho.x,Ho.y,Ho.z],Ll(t,tr,nr,ir,Go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rs=[new V,new V,new V,new V,new V,new V,new V,new V],Ei=new V,ko=new Yi,tr=new V,nr=new V,ir=new V,ys=new V,Ss=new V,Ds=new V,kr=new V,Go=new V,Ho=new V,Is=new V;function Ll(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Is.fromArray(s,r);const a=i.x*Math.abs(Is.x)+i.y*Math.abs(Is.y)+i.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),u=n.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Nn=new V,Vo=new Ie;let Q0=0;class zn extends gs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?el(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.array)}}class wf extends zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Tf extends zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Nt extends zn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const em=new Yi,Gr=new V,Dl=new V;class qi{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):em.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);const t=Gr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Gr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Dl)),this.expandByPoint(Gr.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let tm=0;const _i=new Ut,Il=new Mn,sr=new V,fi=new Yi,Hr=new Yi,Wn=new V;class dn extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(v0(e)?Tf:wf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Wn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Wn),Wn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Wn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wn.addVectors(fi.min,Hr.min),fi.expandByPoint(Wn),Wn.addVectors(fi.max,Hr.max),fi.expandByPoint(Wn)):(fi.expandByPoint(Hr.min),fi.expandByPoint(Hr.max))}fi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Wn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Wn.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(e,c),Wn.add(sr)),i=Math.max(i,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let G=0;G<n.count;G++)a[G]=new V,l[G]=new V;const u=new V,d=new V,f=new V,h=new Ie,p=new Ie,v=new Ie,m=new V,g=new V;function y(G,F,K){c[G]=c[F]=c[K]=1,u.fromBufferAttribute(n,G),d.fromBufferAttribute(n,F),f.fromBufferAttribute(n,K),h.fromBufferAttribute(r,G),p.fromBufferAttribute(r,F),v.fromBufferAttribute(r,K),d.sub(u),f.sub(u),p.sub(h),v.sub(h);const ne=1/(p.x*v.y-v.x*p.y);isFinite(ne)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(ne),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(ne),a[G].add(m),a[F].add(m),a[K].add(m),l[G].add(g),l[F].add(g),l[K].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let G=0,F=T.length;G<F;++G){const K=T[G],ne=K.start,ee=K.count;for(let I=ne,se=ne+ee;I<se;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new V,L=new V,C=new V,M=new V;function b(G){C.fromBufferAttribute(i,G),M.copy(C);const F=a[G];S.copy(F),S.sub(C.multiplyScalar(C.dot(F))).normalize(),L.crossVectors(M,F);const ne=L.dot(l[G])<0?-1:1;o.setXYZW(G,S.x,S.y,S.z,ne)}for(let G=0,F=n.count;G<F;++G)c[G]&&b(G);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const i=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let f=0,h=e.count;f<h;f+=3){const p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let h=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[h++]}return new zn(f,u,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ef{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vf,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function wh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Di()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const ii=new V;class Eo{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?el(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Eo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.data.array)}}const Nl=new V,nm=new V,im=new Yt;class cs{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Nl.subVectors(n,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Nl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||im.getNormalMatrix(e),i=this.coplanarPoint(Nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let sm=0;class mi extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=vr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sf,this.blendDst=rf,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Dt(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new cs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ms extends mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let rr;const Vr=new V,or=new V,ar=new V,lr=new Ie,Wr=new Ie,Af=new Ut,Wo=new V,Xr=new V,Xo=new V,Th=new Ie,Ul=new Ie,Eh=new Ie;class Vi extends Mn{constructor(e=new ms){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new dn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ef(t,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Eo(n,3,0,!1)),rr.setAttribute("uv",new Eo(n,2,3,!1))}this.geometry=rr,this.material=e,this.center=new Ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),Af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Yo(Wo.set(-.5,-.5,0),ar,o,or,i,r),Yo(Xr.set(.5,-.5,0),ar,o,or,i,r),Yo(Xo.set(.5,.5,0),ar,o,or,i,r),Th.set(0,0),Ul.set(1,0),Eh.set(1,1);let a=e.ray.intersectTriangle(Wo,Xr,Xo,!1,Vr);if(a===null&&(Yo(Xr.set(-.5,.5,0),ar,o,or,i,r),Ul.set(0,1),a=e.ray.intersectTriangle(Wo,Xo,Xr,!1,Vr),a===null))return;const l=e.ray.origin.distanceTo(Vr);l<e.near||l>e.far||t.push({distance:l,point:Vr.clone(),uv:yi.getInterpolation(Vr,Wo,Xr,Xo,Th,Ul,Eh,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Yo(s,e,t,n,i,r){lr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Wr.x=r*lr.x-i*lr.y,Wr.y=i*lr.x+r*lr.y):Wr.copy(lr),s.copy(e),s.x+=Wr.x,s.y+=Wr.y,s.applyMatrix4(Af)}const os=new V,Ol=new V,qo=new V,Ko=new V;class Lr{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ol.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Ko.copy(this.origin).sub(Ol);const r=e.distanceTo(t)*.5,o=-this.direction.dot(qo),a=Ko.dot(this.direction),l=-Ko.dot(qo),c=Ko.lengthSq(),u=Math.abs(1-o*o);let d,f,h,p;if(u>0)if(d=o*l-a,f=o*a-l,p=r*u,d>=0)if(f>=-p)if(f<=p){const v=1/u;d*=v,f*=v,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ol).addScaledVector(qo,f),h}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);const n=os.dot(this.direction),i=os.dot(os)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,i,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,h=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,T=n.z-o.z,S=Math.abs(l),L=Math.abs(c),C=Math.abs(u);let M,b,G,F,K,ne,ee,I,se,oe,Q,Me;if(S>=L&&S>=C?(G=l,ne=d,se=p,Me=g,l>=0?(M=c,b=u,F=f,K=h,ee=v,I=m,oe=y,Q=T):(M=u,b=c,F=h,K=f,ee=m,I=v,oe=T,Q=y)):L>=C?(G=c,ne=f,se=v,Me=y,c>=0?(M=u,b=l,F=h,K=d,ee=m,I=p,oe=T,Q=g):(M=l,b=u,F=d,K=h,ee=p,I=m,oe=g,Q=T)):(G=u,ne=h,se=m,Me=T,u>=0?(M=l,b=c,F=d,K=f,ee=p,I=v,oe=g,Q=y):(M=c,b=l,F=f,K=d,ee=v,I=p,oe=y,Q=g)),G===0)return null;const re=M/G,W=b/G,xe=1/G,Be=F-re*ne,st=K-W*ne,ye=ee-re*se,ke=I-W*se,Je=oe-re*Me,dt=Q-W*Me,Ye=Je*ke-dt*ye,nt=Be*dt-st*Je,Ft=ye*st-ke*Be;if(i){if(Ye<0||nt<0||Ft<0)return null}else if((Ye<0||nt<0||Ft<0)&&(Ye>0||nt>0||Ft>0))return null;const gt=Ye+nt+Ft;if(gt===0)return null;const Mt=xe*(Ye*ne+nt*se+Ft*Me);return(gt>0?Mt<0:Mt>0)?null:this.at(Mt/gt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zn extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ah=new Ut,Ns=new Lr,Zo=new qi,Rh=new V,Jo=new V,$o=new V,jo=new V,Fl=new V,Qo=new V,Ch=new V,ea=new V;class Ot extends Mn{constructor(e=new dn,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(Fl.fromBufferAttribute(d,e),o?Qo.addScaledVector(Fl,u):Qo.addScaledVector(Fl.sub(t),u))}t.add(Qo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(Zo.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Zo,Rh)===null||Ns.origin.distanceToSquared(Rh)>(e.far-e.near)**2))&&(Ah.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],y=Math.max(m.start,h.start),T=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let S=y,L=T;S<L;S+=3){const C=a.getX(S),M=a.getX(S+1),b=a.getX(S+2);i=ta(this,g,e,n,c,u,d,C,M,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const y=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);i=ta(this,o,e,n,c,u,d,y,T,S),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],y=Math.max(m.start,h.start),T=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let S=y,L=T;S<L;S+=3){const C=S,M=S+1,b=S+2;i=ta(this,g,e,n,c,u,d,C,M,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const y=m,T=m+1,S=m+2;i=ta(this,o,e,n,c,u,d,y,T,S),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function rm(s,e,t,n,i,r,o,a){let l;if(e.side===ei?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Rs,a),l===null)return null;ea.copy(a),ea.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:s}}function ta(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Jo),s.getVertexPosition(l,$o),s.getVertexPosition(c,jo);const u=rm(s,e,t,n,Jo,$o,jo,Ch);if(u){const d=new V;yi.getBarycoord(Ch,Jo,$o,jo,d),i&&(u.uv=yi.getInterpolatedAttribute(i,a,l,c,d,new Ie)),r&&(u.uv1=yi.getInterpolatedAttribute(r,a,l,c,d,new Ie)),o&&(u.normal=yi.getInterpolatedAttribute(o,a,l,c,d,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new V,materialIndex:0};yi.getNormal(Jo,$o,jo,f.normal),u.face=f,u.barycoord=d}return u}const Yr=new mn,Ph=new mn,Lh=new mn,om=new mn,Dh=new Ut,na=new V,Bl=new qi,Ih=new Ut,zl=new Lr;class Rf extends Ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lh,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,na),this.boundingBox.expandByPoint(na)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,na),this.boundingSphere.expandByPoint(na)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bl.copy(this.boundingSphere),Bl.applyMatrix4(i),e.ray.intersectsSphere(Bl)!==!1&&(Ih.copy(i).invert(),zl.copy(e.ray).applyMatrix4(Ih),!(this.boundingBox!==null&&zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mn,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===r0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Dt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Ph.fromBufferAttribute(i.attributes.skinIndex,e),Lh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Yr.copy(t),t.set(0,0,0,0)):(Yr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Yr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Lh.getComponent(r);if(o!==0){const a=Ph.getComponent(r);Dh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(om.copy(Yr).applyMatrix4(Dh),o)}}return t.isVector4&&(t.w=Yr.w),t.applyMatrix4(this.bindMatrixInverse)}}class Cf extends Mn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class tl extends kn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Bn,u=Bn,d,f){super(null,o,a,l,c,u,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nh=new Ut,am=new Ut;class Cu{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Dt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:am;Nh.multiplyMatrices(a,t[r]),Nh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Cu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new tl(t,e,e,Ci,Si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(Dt("Skeleton: No bone found with UUID:",r),o=new Cf),this.bones.push(o),this.boneInverses.push(new Ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class za extends zn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cr=new Ut,Uh=new Ut,ia=[],Oh=new Yi,lm=new Ut,qr=new Ot,Kr=new qi;class Uo extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new za(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Oh.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Oh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Kr.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cr),Uh.multiplyMatrices(n,cr),qr.matrixWorld=Uh,qr.raycast(e,ia);for(let o=0,a=ia.length;o<a;o++){const l=ia[o];l.instanceId=r,l.object=this,t.push(l)}ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tl(new Float32Array(i*this.count),i,this.count,Qa,Si));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Us=new qi,cm=new Ie(.5,.5),sa=new V;class Ao{constructor(e=new cs,t=new cs,n=new cs,i=new cs,r=new cs,o=new cs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],T=r[13],S=r[14],L=r[15];if(i[0].setComponents(c-o,h-u,g-p,L-y).normalize(),i[1].setComponents(c+o,h+u,g+p,L+y).normalize(),i[2].setComponents(c+a,h+d,g+v,L+T).normalize(),i[3].setComponents(c-a,h-d,g-v,L-T).normalize(),n)i[4].setComponents(l,f,m,S).normalize(),i[5].setComponents(c-l,h-f,g-m,L-S).normalize();else if(i[4].setComponents(c-l,h-f,g-m,L-S).normalize(),t===Pi)i[5].setComponents(c+l,h+f,g+m,L+S).normalize();else if(t===wo)i[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);const t=cm.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(sa.x=i.normal.x>0?e.max.x:e.min.x,sa.y=i.normal.y>0?e.max.y:e.min.y,sa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Fh=new Ut;class Pu{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];Fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ao),n[i].setFromProjectionMatrix(Fh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ao),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Pu().copy(this)}}class Pf extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ka=new V,Ga=new V,Bh=new Ut,Zr=new Lr,ra=new qi,kl=new V,zh=new V;class Lu extends Mn{constructor(e=new dn,t=new Pf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ka.fromBufferAttribute(t,i-1),Ga.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ka.distanceTo(Ga);e.setAttribute("lineDistance",new Nt(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;Bh.copy(i).invert(),Zr.copy(e.ray).applyMatrix4(Bh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=h,m=p-1;v<m;v+=c){const g=u.getX(v),y=u.getX(v+1),T=oa(this,e,Zr,l,g,y,v);T&&t.push(T)}if(this.isLineLoop){const v=u.getX(p-1),m=u.getX(h),g=oa(this,e,Zr,l,v,m,p-1);g&&t.push(g)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=h,m=p-1;v<m;v+=c){const g=oa(this,e,Zr,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=oa(this,e,Zr,l,p-1,h,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function oa(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(ka.fromBufferAttribute(a,i),Ga.fromBufferAttribute(a,r),t.distanceSqToSegment(ka,Ga,kl,zh)>n)return;kl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(kl);if(!(c<e.near||c>e.far))return{distance:c,point:zh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const kh=new V,Gh=new V;class um extends Lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)kh.fromBufferAttribute(t,i),Gh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+kh.distanceTo(Gh);e.setAttribute("lineDistance",new Nt(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hm extends Lu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ho extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hh=new Ut,Yc=new Lr,aa=new qi,la=new V;class no extends Mn{constructor(e=new dn,t=new ho){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(i),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;Hh.copy(i).invert(),Yc.copy(e.ray).applyMatrix4(Hh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let p=f,v=h;p<v;p++){const m=c.getX(p);la.fromBufferAttribute(d,m),Vh(la,m,l,i,e,t,this)}}else{const f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let p=f,v=h;p<v;p++)la.fromBufferAttribute(d,p),Vh(la,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vh(s,e,t,n,i,r,o){const a=Yc.distanceSqToPoint(s);if(a<t){const l=new V;Yc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Lf extends kn{constructor(e=[],t=br,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qc extends kn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gs extends kn{constructor(e,t,n=Li,i,r,o,a=Bn,l=Bn,c,u=Cs,d=1){if(u!==Cs&&u!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Df extends Gs{constructor(e,t=Li,n=br,i,r,o=Bn,a=Bn,l,c=Cs){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class If extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class De extends dn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,h=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(d,2));function p(v,m,g,y,T,S,L,C,M,b,G){const F=S/M,K=L/b,ne=S/2,ee=L/2,I=C/2,se=M+1,oe=b+1;let Q=0,Me=0;const re=new V;for(let W=0;W<oe;W++){const xe=W*K-ee;for(let Be=0;Be<se;Be++){const st=Be*F-ne;re[v]=st*y,re[m]=xe*T,re[g]=I,c.push(re.x,re.y,re.z),re[v]=0,re[m]=0,re[g]=C>0?1:-1,u.push(re.x,re.y,re.z),d.push(Be/M),d.push(1-W/b),Q+=1}}for(let W=0;W<b;W++)for(let xe=0;xe<M;xe++){const Be=f+xe+se*W,st=f+xe+se*(W+1),ye=f+(xe+1)+se*(W+1),ke=f+(xe+1)+se*W;l.push(Be,st,ke),l.push(st,ye,ke),Me+=6}a.addGroup(h,Me,G),h+=Me,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new De(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ha extends dn{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,f=t,h=2*d+f,p=n*2+r,v=i+1,m=new V,g=new V;for(let y=0;y<=p;y++){let T=0,S=0,L=0,C=0;if(y<=n){const G=y/n,F=G*Math.PI/2;S=-u-e*Math.cos(F),L=e*Math.sin(F),C=-e*Math.cos(F),T=G*d}else if(y<=n+r){const G=(y-n)/r;S=-u+G*t,L=e,C=0,T=d+G*f}else{const G=(y-n-r)/n,F=G*Math.PI/2;S=u+e*Math.sin(F),L=e*Math.cos(F),C=e*Math.sin(F),T=d+f+G*d}const M=Math.max(0,Math.min(1,T/h));let b=0;y===0?b=.5/i:y===p&&(b=-.5/i);for(let G=0;G<=i;G++){const F=G/i,K=F*Math.PI*2,ne=Math.sin(K),ee=Math.cos(K);g.x=-L*ee,g.y=S,g.z=L*ne,a.push(g.x,g.y,g.z),m.set(-L*ee,C,L*ne),m.normalize(),l.push(m.x,m.y,m.z),c.push(F+b,M)}if(y>0){const G=(y-1)*v;for(let F=0;F<i;F++){const K=G+F,ne=G+F+1,ee=y*v+F,I=y*v+F+1;o.push(K,ne,ee),o.push(ne,I,ee)}}}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ri extends dn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new V,u=new Ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const h=n+d/t*i;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class je extends dn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],d=[],f=[],h=[];let p=0;const v=[],m=n/2;let g=0;y(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(h,2));function y(){const S=new V,L=new V;let C=0;const M=(t-e)/n;for(let b=0;b<=r;b++){const G=[],F=b/r,K=F*(t-e)+e;for(let ne=0;ne<=i;ne++){const ee=ne/i,I=ee*l+a,se=Math.sin(I),oe=Math.cos(I);L.x=K*se,L.y=-F*n+m,L.z=K*oe,d.push(L.x,L.y,L.z),S.set(se,M,oe).normalize(),f.push(S.x,S.y,S.z),h.push(ee,1-F),G.push(p++)}v.push(G)}for(let b=0;b<i;b++)for(let G=0;G<r;G++){const F=v[G][b],K=v[G+1][b],ne=v[G+1][b+1],ee=v[G][b+1];(e>0||G!==0)&&(u.push(F,K,ee),C+=3),(t>0||G!==r-1)&&(u.push(K,ne,ee),C+=3)}c.addGroup(g,C,0),g+=C}function T(S){const L=p,C=new Ie,M=new V;let b=0;const G=S===!0?e:t,F=S===!0?1:-1;for(let ne=1;ne<=i;ne++)d.push(0,m*F,0),f.push(0,F,0),h.push(.5,.5),p++;const K=p;for(let ne=0;ne<=i;ne++){const I=ne/i*l+a,se=Math.cos(I),oe=Math.sin(I);M.x=G*oe,M.y=m*F,M.z=G*se,d.push(M.x,M.y,M.z),f.push(0,F,0),C.x=se*.5+.5,C.y=oe*.5*F+.5,h.push(C.x,C.y),p++}for(let ne=0;ne<i;ne++){const ee=L+ne,I=K+ne;S===!0?u.push(I,I+1,ee):u.push(I+1,I,ee),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new je(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ln extends je{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ln(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nl extends dn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const T=new V,S=new V,L=new V;for(let C=0;C<t.length;C+=3)h(t[C+0],T),h(t[C+1],S),h(t[C+2],L),l(T,S,L,y)}function l(y,T,S,L){const C=L+1,M=[];for(let b=0;b<=C;b++){M[b]=[];const G=y.clone().lerp(S,b/C),F=T.clone().lerp(S,b/C),K=C-b;for(let ne=0;ne<=K;ne++)ne===0&&b===C?M[b][ne]=G:M[b][ne]=G.clone().lerp(F,ne/K)}for(let b=0;b<C;b++)for(let G=0;G<2*(C-b)-1;G++){const F=Math.floor(G/2);G%2===0?(f(M[b][F+1]),f(M[b+1][F]),f(M[b][F])):(f(M[b][F+1]),f(M[b+1][F+1]),f(M[b+1][F]))}}function c(y){const T=new V;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(y),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function u(){const y=new V;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];const S=m(y)/2/Math.PI+.5,L=g(y)/Math.PI+.5;o.push(S,1-L)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){const T=o[y+0],S=o[y+2],L=o[y+4],C=Math.max(T,S,L),M=Math.min(T,S,L);C>.9&&M<.1&&(T<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),L<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function h(y,T){const S=y*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function p(){const y=new V,T=new V,S=new V,L=new V,C=new Ie,M=new Ie,b=new Ie;for(let G=0,F=0;G<r.length;G+=9,F+=6){y.set(r[G+0],r[G+1],r[G+2]),T.set(r[G+3],r[G+4],r[G+5]),S.set(r[G+6],r[G+7],r[G+8]),C.set(o[F+0],o[F+1]),M.set(o[F+2],o[F+3]),b.set(o[F+4],o[F+5]),L.copy(y).add(T).add(S).divideScalar(3);const K=m(L);v(C,F+0,y,K),v(M,F+2,T,K),v(b,F+4,S,K)}}function v(y,T,S,L){L<0&&y.x===1&&(o[T]=y.x-1),S.x===0&&S.z===0&&(o[T]=L/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.vertices,e.indices,e.radius,e.detail)}}class ki extends nl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ki(e.radius,e.detail)}}class Ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,h=(o-u)/f;return(i+h)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Ie:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new V,i=[],r=[],o=[],a=new V,l=new Ut;for(let h=0;h<=e;h++){const p=h/e;i[h]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Jt(i[h-1].dot(i[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(i[h],r[h])}if(t===!0){let h=Math.acos(Jt(r[0].dot(r[e]),-1,1));h/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],h*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Du extends Ki{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ie){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dm extends Du{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Iu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,i(o,a,f,h)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Wh=new V,Xh=new V,Gl=new Iu,Hl=new Iu,Vl=new Iu;class Nf extends Ki{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new V){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Xh.subVectors(i[0],i[1]).add(i[0]),c=Xh);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Wh.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Wh),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Gl.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,v,m),Hl.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,v,m),Vl.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Hl.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Vl.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Gl.calc(l),Hl.calc(l),Vl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Yh(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function fm(s,e){const t=1-s;return t*t*e}function pm(s,e){return 2*(1-s)*s*e}function mm(s,e){return s*s*e}function fo(s,e,t,n){return fm(s,e)+pm(s,t)+mm(s,n)}function gm(s,e){const t=1-s;return t*t*t*e}function _m(s,e){const t=1-s;return 3*t*t*s*e}function xm(s,e){return 3*(1-s)*s*s*e}function vm(s,e){return s*s*s*e}function po(s,e,t,n,i){return gm(s,e)+_m(s,t)+xm(s,n)+vm(s,i)}class Uf extends Ki{constructor(e=new Ie,t=new Ie,n=new Ie,i=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ie){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(po(e,i.x,r.x,o.x,a.x),po(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Mm extends Ki{constructor(e=new V,t=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new V){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(po(e,i.x,r.x,o.x,a.x),po(e,i.y,r.y,o.y,a.y),po(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Of extends Ki{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ym extends Ki{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ff extends Ki{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fo(e,i.x,r.x,o.x),fo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bf extends Ki{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fo(e,i.x,r.x,o.x),fo(e,i.y,r.y,o.y),fo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zf extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Yh(a,l.x,c.x,u.x,d.x),Yh(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ie().fromArray(i))}return this}}var Va=Object.freeze({__proto__:null,ArcCurve:dm,CatmullRomCurve3:Nf,CubicBezierCurve:Uf,CubicBezierCurve3:Mm,EllipseCurve:Du,LineCurve:Of,LineCurve3:ym,QuadraticBezierCurve:Ff,QuadraticBezierCurve3:Bf,SplineCurve:zf});class Sm extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Va[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class qh extends Sm{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Of(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Ff(this.currentPoint.clone(),new Ie(e,t),new Ie(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Uf(this.currentPoint.clone(),new Ie(e,t),new Ie(n,i),new Ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new zf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Du(e,t,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ro extends qh{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new qh().fromJSON(i))}return this}}function bm(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=kf(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Rm(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,d=l;for(let f=t;f<i;f+=t){const h=s[f],p=s[f+1];h<a&&(a=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Co(r,o,t,a,l,c,0),o}function kf(s,e,t,n,i){let r;if(i===zm(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Kh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Kh(o/n|0,s[o],s[o+1],r);return r&&Ar(r,r.next)&&(Lo(r),r=r.next),r}function Hs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||En(t.prev,t,t.next)===0)){if(Lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Co(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Im(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Tm(s,n,i,r):wm(s)){e.push(l.i,s.i,c.i),Lo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Em(Hs(s),e),Co(s,e,t,n,i,r,2)):o===2&&Am(s,e,t,n,i,r):Co(Hs(s),e,t,n,i,r,1);break}}}function wm(s){const e=s.prev,t=s,n=s.next;if(En(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),d=Math.min(a,l,c),f=Math.max(i,r,o),h=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&io(i,a,r,l,o,c,p.x,p.y)&&En(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Tm(s,e,t,n){const i=s.prev,r=s,o=s.next;if(En(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,f=o.y,h=Math.min(a,l,c),p=Math.min(u,d,f),v=Math.max(a,l,c),m=Math.max(u,d,f),g=Kc(h,p,e,t,n),y=Kc(v,m,e,t,n);let T=s.prevZ,S=s.nextZ;for(;T&&T.z>=g&&S&&S.z<=y;){if(T.x>=h&&T.x<=v&&T.y>=p&&T.y<=m&&T!==i&&T!==o&&io(a,u,l,d,c,f,T.x,T.y)&&En(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=h&&S.x<=v&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&io(a,u,l,d,c,f,S.x,S.y)&&En(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=h&&T.x<=v&&T.y>=p&&T.y<=m&&T!==i&&T!==o&&io(a,u,l,d,c,f,T.x,T.y)&&En(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=y;){if(S.x>=h&&S.x<=v&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&io(a,u,l,d,c,f,S.x,S.y)&&En(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Em(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Ar(n,i)&&Hf(n,t,t.next,i)&&Po(n,i)&&Po(i,n)&&(e.push(n.i,t.i,i.i),Lo(t),Lo(t.next),t=s=i),t=t.next}while(t!==s);return Hs(t)}function Am(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Om(o,a)){let l=Vf(o,a);o=Hs(o,o.next),l=Hs(l,l.next),Co(o,e,t,n,i,r,0),Co(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Rm(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=kf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Um(c))}i.sort(Cm);for(let r=0;r<i.length;r++)t=Pm(i[r],t);return t}function Cm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Pm(s,e){const t=Lm(s,e);if(!t)return e;const n=Vf(t,s);return Hs(n,n.next),Hs(t,t.next)}function Lm(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(Ar(s,t))return t;do{if(Ar(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Gf(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){const d=Math.abs(i-t.y)/(n-t.x);Po(t,s)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Dm(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Dm(s,e){return En(s.prev,s,e.prev)<0&&En(e.next,s,s.next)<0}function Im(s,e,t,n){let i=s;do i.z===0&&(i.z=Kc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Nm(i)}function Nm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Kc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Um(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Gf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function io(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Gf(s,e,t,n,i,r,o,a)}function Om(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Fm(s,e)&&(Po(s,e)&&Po(e,s)&&Bm(s,e)&&(En(s.prev,s,e.prev)||En(s,e.prev,e))||Ar(s,e)&&En(s.prev,s,s.next)>0&&En(e.prev,e,e.next)>0)}function En(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ar(s,e){return s.x===e.x&&s.y===e.y}function Hf(s,e,t,n){const i=ua(En(s,e,t)),r=ua(En(s,e,n)),o=ua(En(t,n,s)),a=ua(En(t,n,e));return!!(i!==r&&o!==a||i===0&&ca(s,t,e)||r===0&&ca(s,n,e)||o===0&&ca(t,s,n)||a===0&&ca(t,e,n))}function ca(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ua(s){return s>0?1:s<0?-1:0}function Fm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Hf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Po(s,e){return En(s.prev,s,s.next)<0?En(s,e,s.next)>=0&&En(s,s.prev,e)>=0:En(s,e,s.prev)<0||En(s,s.next,e)<0}function Bm(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Vf(s,e){const t=Zc(s.i,s.x,s.y),n=Zc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kh(s,e,t,n){const i=Zc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Lo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Zc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class km{static triangulate(e,t,n=2){return bm(e,t,n)}}class hs{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return hs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Zh(e),Jh(n,e);let o=e.length;t.forEach(Zh);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Jh(n,t[l]);const a=km.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Zh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Jh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Wa extends dn{constructor(e=new Ro([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Nt(i,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Gm;let T,S=!1,L,C,M,b;if(g){T=g.getSpacedPoints(u),S=!0,f=!1;const Pe=g.isCatmullRomCurve3?g.closed:!1;L=g.computeFrenetFrames(u,Pe),C=new V,M=new V,b=new V}f||(m=0,h=0,p=0,v=0);const G=a.extractPoints(c);let F=G.shape;const K=G.holes;if(!hs.isClockWise(F)){F=F.reverse();for(let Pe=0,qe=K.length;Pe<qe;Pe++){const Ke=K[Pe];hs.isClockWise(Ke)&&(K[Pe]=Ke.reverse())}}function ee(Pe){const Ke=10000000000000001e-36;let it=Pe[0];for(let Oe=1;Oe<=Pe.length;Oe++){const tt=Oe%Pe.length,rt=Pe[tt],ct=rt.x-it.x,Tt=rt.y-it.y,_t=ct*ct+Tt*Tt,O=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(it.x),Math.abs(it.y)),$e=Ke*O*O;if(_t<=$e){Pe.splice(tt,1),Oe--;continue}it=rt}}ee(F),K.forEach(ee);const I=K.length,se=F;for(let Pe=0;Pe<I;Pe++){const qe=K[Pe];F=F.concat(qe)}function oe(Pe,qe,Ke){return qe||zt("ExtrudeGeometry: vec does not exist"),Pe.clone().addScaledVector(qe,Ke)}const Q=F.length;function Me(Pe,qe,Ke){let it,Oe,tt;const rt=Pe.x-qe.x,ct=Pe.y-qe.y,Tt=Ke.x-Pe.x,_t=Ke.y-Pe.y,O=rt*rt+ct*ct,$e=rt*_t-ct*Tt;if(Math.abs($e)>Number.EPSILON){const Ge=Math.sqrt(O),ge=Math.sqrt(Tt*Tt+_t*_t),we=qe.x-ct/Ge,Qe=qe.y+rt/Ge,_e=Ke.x-_t/ge,We=Ke.y+Tt/ge,R=((_e-we)*_t-(We-Qe)*Tt)/(rt*_t-ct*Tt);it=we+rt*R-Pe.x,Oe=Qe+ct*R-Pe.y;const w=it*it+Oe*Oe;if(w<=2)return new Ie(it,Oe);tt=Math.sqrt(w/2)}else{let Ge=!1;rt>Number.EPSILON?Tt>Number.EPSILON&&(Ge=!0):rt<-Number.EPSILON?Tt<-Number.EPSILON&&(Ge=!0):Math.sign(ct)===Math.sign(_t)&&(Ge=!0),Ge?(it=-ct,Oe=rt,tt=Math.sqrt(O)):(it=rt,Oe=ct,tt=Math.sqrt(O/2))}return new Ie(it/tt,Oe/tt)}const re=[];for(let Pe=0,qe=se.length,Ke=qe-1,it=Pe+1;Pe<qe;Pe++,Ke++,it++)Ke===qe&&(Ke=0),it===qe&&(it=0),re[Pe]=Me(se[Pe],se[Ke],se[it]);const W=[];let xe,Be=re.concat();for(let Pe=0,qe=I;Pe<qe;Pe++){const Ke=K[Pe];xe=[];for(let it=0,Oe=Ke.length,tt=Oe-1,rt=it+1;it<Oe;it++,tt++,rt++)tt===Oe&&(tt=0),rt===Oe&&(rt=0),xe[it]=Me(Ke[it],Ke[tt],Ke[rt]);W.push(xe),Be=Be.concat(xe)}let st;if(m===0)st=hs.triangulateShape(se,K);else{const Pe=[],qe=[];for(let Ke=0;Ke<m;Ke++){const it=Ke/m,Oe=h*Math.cos(it*Math.PI/2),tt=p*Math.sin(it*Math.PI/2)+v;for(let rt=0,ct=se.length;rt<ct;rt++){const Tt=oe(se[rt],re[rt],tt);nt(Tt.x,Tt.y,-Oe),it===0&&Pe.push(Tt)}for(let rt=0,ct=I;rt<ct;rt++){const Tt=K[rt];xe=W[rt];const _t=[];for(let O=0,$e=Tt.length;O<$e;O++){const Ge=oe(Tt[O],xe[O],tt);nt(Ge.x,Ge.y,-Oe),it===0&&_t.push(Ge)}it===0&&qe.push(_t)}}st=hs.triangulateShape(Pe,qe)}const ye=st.length,ke=p+v;for(let Pe=0;Pe<Q;Pe++){const qe=f?oe(F[Pe],Be[Pe],ke):F[Pe];S?(M.copy(L.normals[0]).multiplyScalar(qe.x),C.copy(L.binormals[0]).multiplyScalar(qe.y),b.copy(T[0]).add(M).add(C),nt(b.x,b.y,b.z)):nt(qe.x,qe.y,0)}for(let Pe=1;Pe<=u;Pe++)for(let qe=0;qe<Q;qe++){const Ke=f?oe(F[qe],Be[qe],ke):F[qe];S?(M.copy(L.normals[Pe]).multiplyScalar(Ke.x),C.copy(L.binormals[Pe]).multiplyScalar(Ke.y),b.copy(T[Pe]).add(M).add(C),nt(b.x,b.y,b.z)):nt(Ke.x,Ke.y,d/u*Pe)}for(let Pe=m-1;Pe>=0;Pe--){const qe=Pe/m,Ke=h*Math.cos(qe*Math.PI/2),it=p*Math.sin(qe*Math.PI/2)+v;for(let Oe=0,tt=se.length;Oe<tt;Oe++){const rt=oe(se[Oe],re[Oe],it);nt(rt.x,rt.y,d+Ke)}for(let Oe=0,tt=K.length;Oe<tt;Oe++){const rt=K[Oe];xe=W[Oe];for(let ct=0,Tt=rt.length;ct<Tt;ct++){const _t=oe(rt[ct],xe[ct],it);S?nt(_t.x,_t.y+T[u-1].y,T[u-1].x+Ke):nt(_t.x,_t.y,d+Ke)}}}Je(),dt();function Je(){const Pe=i.length/3;if(f){let qe=0,Ke=Q*qe;for(let it=0;it<ye;it++){const Oe=st[it];Ft(Oe[2]+Ke,Oe[1]+Ke,Oe[0]+Ke)}qe=u+m*2,Ke=Q*qe;for(let it=0;it<ye;it++){const Oe=st[it];Ft(Oe[0]+Ke,Oe[1]+Ke,Oe[2]+Ke)}}else{for(let qe=0;qe<ye;qe++){const Ke=st[qe];Ft(Ke[2],Ke[1],Ke[0])}for(let qe=0;qe<ye;qe++){const Ke=st[qe];Ft(Ke[0]+Q*u,Ke[1]+Q*u,Ke[2]+Q*u)}}n.addGroup(Pe,i.length/3-Pe,0)}function dt(){const Pe=i.length/3;let qe=0;Ye(se,qe),qe+=se.length;for(let Ke=0,it=K.length;Ke<it;Ke++){const Oe=K[Ke];Ye(Oe,qe),qe+=Oe.length}n.addGroup(Pe,i.length/3-Pe,1)}function Ye(Pe,qe){let Ke=Pe.length;for(;--Ke>=0;){const it=Ke;let Oe=Ke-1;Oe<0&&(Oe=Pe.length-1);for(let tt=0,rt=u+m*2;tt<rt;tt++){const ct=Q*tt,Tt=Q*(tt+1),_t=qe+it+ct,O=qe+Oe+ct,$e=qe+Oe+Tt,Ge=qe+it+Tt;gt(_t,O,$e,Ge)}}}function nt(Pe,qe,Ke){l.push(Pe),l.push(qe),l.push(Ke)}function Ft(Pe,qe,Ke){Mt(Pe),Mt(qe),Mt(Ke);const it=i.length/3,Oe=y.generateTopUV(n,i,it-3,it-2,it-1);Ct(Oe[0]),Ct(Oe[1]),Ct(Oe[2])}function gt(Pe,qe,Ke,it){Mt(Pe),Mt(qe),Mt(it),Mt(qe),Mt(Ke),Mt(it);const Oe=i.length/3,tt=y.generateSideWallUV(n,i,Oe-6,Oe-3,Oe-2,Oe-1);Ct(tt[0]),Ct(tt[1]),Ct(tt[3]),Ct(tt[1]),Ct(tt[2]),Ct(tt[3])}function Mt(Pe){i.push(l[Pe*3+0]),i.push(l[Pe*3+1]),i.push(l[Pe*3+2])}function Ct(Pe){r.push(Pe.x),r.push(Pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Hm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Va[i.type]().fromJSON(i)),new Wa(n,e.options)}}const Gm={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Ie(r,o),new Ie(a,l),new Ie(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[i*3],h=e[i*3+1],p=e[i*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ie(o,1-l),new Ie(c,1-d),new Ie(f,1-p),new Ie(v,1-g)]:[new Ie(a,1-l),new Ie(u,1-d),new Ie(h,1-p),new Ie(m,1-g)]}};function Hm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Nu extends dn{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Jt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,d=new V,f=new Ie,h=new V,p=new V,v=new V;let m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(p)}for(let y=0;y<=t;y++){const T=n+y*u*i,S=Math.sin(T),L=Math.cos(T);for(let C=0;C<=e.length-1;C++){d.x=e[C].x*S,d.y=e[C].y,d.z=e[C].x*L,o.push(d.x,d.y,d.z),f.x=y/t,f.y=C/(e.length-1),a.push(f.x,f.y);const M=l[3*C+0]*S,b=l[3*C+1],G=l[3*C+0]*L;c.push(M,b,G)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){const S=T+y*e.length,L=S,C=S+e.length,M=S+e.length+1,b=S+1;r.push(L,C,b),r.push(M,b,C)}this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(a,2)),this.setAttribute("normal",new Nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nu(e.points,e.segments,e.phiStart,e.phiLength)}}class Uu extends nl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Uu(e.radius,e.detail)}}class cn extends dn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,f=t/l,h=[],p=[],v=[],m=[];for(let g=0;g<u;g++){const y=g*f-o;for(let T=0;T<c;T++){const S=T*d-r;p.push(S,-y,0),v.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){const T=y+c*g,S=y+c*(g+1),L=y+1+c*(g+1),C=y+1+c*g;h.push(T,S,C),h.push(S,L,C)}this.setIndex(h),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ou extends dn{constructor(e=new Ro([new Ie(0,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Nt(i,3)),this.setAttribute("normal",new Nt(r,3)),this.setAttribute("uv",new Nt(o,2));function c(u){const d=i.length/3,f=u.extractPoints(t);let h=f.shape;const p=f.holes;hs.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,g=p.length;m<g;m++){const y=p[m];hs.isClockWise(y)===!0&&(p[m]=y.reverse())}const v=hs.triangulateShape(h,p);for(let m=0,g=p.length;m<g;m++){const y=p[m];h=h.concat(y)}for(let m=0,g=h.length;m<g;m++){const y=h[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){const y=v[m],T=y[0]+d,S=y[1]+d,L=y[2]+d;n.push(T,S,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Vm(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new Ou(n,e.curveSegments)}}function Vm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class rn extends dn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new V,f=new V,h=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const y=[],T=g/n,S=o+T*a,L=e*Math.cos(S),C=Math.sqrt(e*e-L*L);let M=0;g===0&&o===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){const G=b/t,F=i+G*r;d.x=-C*Math.cos(F),d.y=L,d.z=C*Math.sin(F),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(G+M,1-T),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){const T=u[g][y+1],S=u[g][y],L=u[g+1][y],C=u[g+1][y+1];(g!==0||o>0)&&h.push(T,S,C),(g!==n-1||l<Math.PI)&&h.push(S,L,C)}this.setIndex(h),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pn extends dn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],u=[],d=[],f=new V,h=new V,p=new V;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let g=0;g<=i;g++){const y=g/i*r;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(g/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const g=(i+1)*v+m-1,y=(i+1)*(v-1)+m-1,T=(i+1)*(v-1)+m,S=(i+1)*v+m;l.push(g,y,S),l.push(y,T,S)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Fu extends dn{constructor(e=new Bf(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new V,l=new V,c=new Ie;let u=new V;const d=[],f=[],h=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(h,2));function v(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),y(),g()}function m(T){u=e.getPointAt(T/t,u);const S=o.normals[T],L=o.binormals[T];for(let C=0;C<=i;C++){const M=C/i*Math.PI*2,b=Math.sin(M),G=-Math.cos(M);l.x=G*S.x+b*L.x,l.y=G*S.y+b*L.y,l.z=G*S.z+b*L.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let S=1;S<=i;S++){const L=(i+1)*(T-1)+(S-1),C=(i+1)*T+(S-1),M=(i+1)*T+S,b=(i+1)*(T-1)+S;p.push(L,C,b),p.push(C,M,b)}}function y(){for(let T=0;T<=t;T++)for(let S=0;S<=i;S++)c.x=T/t,c.y=S/i,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Fu(new Va[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Rr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if($h(i))i.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if($h(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ri(s){const e={};for(let t=0;t<s.length;t++){const n=Rr(s[t]);for(const i in n)e[i]=n[i]}return e}function $h(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Wm(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Wf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:sn.workingColorSpace}const Do={clone:Rr,merge:ri};var Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new yt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new mn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Xf extends ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cr extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ii extends Cr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class mo extends mi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new yt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class qm extends mi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Km extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zm extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ts(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function so(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Jm(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function jh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function $m(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Dr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class jm extends Dr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gr,endingEnd:gr}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case _r:r=e,a=2*t-n;break;case Oa:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _r:o=e,l=2*n-t;break;case Oa:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-h)*m+(1.5+h)*v+.5*p,S=h*m-h*v;for(let L=0;L!==a;++L)r[L]=g*o[u+L]+y*o[c+L]+T*o[l+L]+S*o[d+L];return r}}class Yf extends Dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*u;return r}}class Qm extends Dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class eg extends Dr{interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){const p=(n-t)/(i-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}const f=a*2,h=e-1;for(let p=0;p!==a;++p){const v=o[c+p],m=o[l+p],g=h*f+p*2,y=d[g],T=d[g+1],S=e*f+p*2,L=u[S],C=u[S+1],M=ng(n,t,y,L,i);r[p]=qf(M,v,T,C,m)}return r}}function qf(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function tg(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function ng(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){const a=qf(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;const l=tg(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Ni{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),so(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new eg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break;case ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;so(this.settings)&&(Qh(this.settings.inTangents,e),Qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;so(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){zt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&M0(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ml,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{const d=a*n,f=d-n,h=d+n;for(let p=0;p!==n;++p){const v=t[d+p];if(v!==t[f+p]||v!==t[h+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*n,f=o*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,so(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Qh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function ed(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=So;class Ir extends Ni{constructor(e,t,n){super(e,t,n)}}Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=yo;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;class Kf extends Ni{constructor(e,t,n,i){super(e,t,n,i)}}Kf.prototype.ValueTypeName="color";class Io extends Ni{constructor(e,t,n,i){super(e,t,n,i)}}Io.prototype.ValueTypeName="number";class ig extends Dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let u=c+a;c!==u;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class No extends Ni{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ig(this.times,this.values,this.getValueSize(),e)}}No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;class Nr extends Ni{constructor(e,t,n){super(e,t,n)}}Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=yo;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Xa extends Ni{constructor(e,t,n,i){super(e,t,n,i)}}Xa.prototype.ValueTypeName="vector";class Jc{constructor(e="",t=-1,n=[],i=Su){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(rg(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ni.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=Jm(l);l=jh(l,1,u),c=jh(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Io(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const d=u[1];let f=i[d];f||(i[d]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function sg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Io;case"vector":case"vector2":case"vector3":case"vector4":return Xa;case"color":return Kf;case"quaternion":return No;case"bool":case"boolean":return Ir;case"string":return Nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function rg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=sg(s.type);if(s.times===void 0){const n=[],i=[];$m(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),so(s.settings)&&(t.settings={inTangents:Ts(s.settings.inTangents,Float32Array),outTangents:Ts(s.settings.outTangents,Float32Array)}),t}const ds={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(td(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!td(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function td(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Zf{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const og=new Zf;class Ur{constructor(e){this.manager=e!==void 0?e:og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";const as={};class ag extends Error{constructor(e,t){super(e),this.response=t}}class Jf extends Ur{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ds.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:i});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Dt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=as[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=f?parseInt(f):0,p=h!==0;let v=0;const m=new ReadableStream({start(g){y();function y(){d.read().then(({done:T,value:S})=>{if(T)g.close();else{v+=S.byteLength;const L=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:h});for(let C=0,M=u.length;C<M;C++){const b=u[C];b.onProgress&&b.onProgress(L)}g.enqueue(S),y()}},T=>{g.error(T)})}}});return new Response(m)}else throw new ag(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,h=new TextDecoder(f);return c.arrayBuffer().then(p=>h.decode(p))}}}).then(c=>{ds.add(`file:${e}`,c);const u=as[e];delete as[e];for(let d=0,f=u.length;d<f;d++){const h=u[d];h.onLoad&&h.onLoad(c)}}).catch(c=>{const u=as[e];if(u===void 0)throw this.manager.itemError(e),c;delete as[e];for(let d=0,f=u.length;d<f;d++){const h=u[d];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ur=new WeakMap;class lg extends Ur{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ds.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=ur.get(o);d===void 0&&(d=[],ur.set(o,d)),d.push({onLoad:t,onError:i})}return o}const a=To("img");function l(){u(),t&&t(this);const d=ur.get(this)||[];for(let f=0;f<d.length;f++){const h=d[f];h.onLoad&&h.onLoad(this)}ur.delete(this),r.manager.itemEnd(e)}function c(d){u(),i&&i(d),ds.remove(`image:${e}`);const f=ur.get(this)||[];for(let h=0;h<f.length;h++){const p=f[h];p.onError&&p.onError(d)}ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ds.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class cg extends Ur{constructor(e){super(e)}load(e,t,n,i){const r=new kn,o=new lg(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class il extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ug extends il{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Wl=new Ut,nd=new V,id=new V;class Bu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(nd),id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(id),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===wo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ha=new V,da=new wn,Ui=new V;class $f extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,da,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ha,da,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bs=new V,sd=new Ie,rd=new Ie;class ci extends $f{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,sd,rd),t.subVectors(rd,sd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hg extends Bu{constructor(){super(new ci(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class dg extends il{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class fg extends Bu{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}}class Hi extends il{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class sl extends $f{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pg extends Bu{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jf extends il{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new pg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class go{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Xl=new WeakMap;class mg extends Ur{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Dt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Dt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ds.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Xl.has(o)===!0?(i&&i(Xl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ds.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Xl.set(l,c),ds.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ds.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const hr=-90,dr=1;class $c extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ci(hr,dr,e,t);i.layers=this.layers,this.add(i);const r=new ci(hr,dr,e,t);r.layers=this.layers,this.add(r);const o=new ci(hr,dr,e,t);o.layers=this.layers,this.add(o);const a=new ci(hr,dr,e,t);a.layers=this.layers,this.add(a);const l=new ci(hr,dr,e,t);l.layers=this.layers,this.add(l);const c=new ci(hr,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class gg extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class _g{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=xg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function xg(){this._document.hidden===!1&&this.reset()}class vg{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){wn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;wn.multiplyQuaternionsFlat(e,o,e,t,e,n),wn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const zu="\\[\\]\\.:\\/",Mg=new RegExp("["+zu+"]","g"),ku="[^"+zu+"]",yg="[^"+zu.replace("\\.","")+"]",Sg=/((?:WC+[\/:])*)/.source.replace("WC",ku),bg=/(WCOD+)?/.source.replace("WCOD",yg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),Eg=new RegExp("^"+Sg+bg+wg+Tg+"$"),Ag=["material","materials","bones","map"];class Rg{constructor(e,t,n){const i=n||pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pn{constructor(e,t,n){this.path=t,this.parsedPath=n||pn.parseTrackName(t),this.node=pn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pn.Composite(e,t,n):new pn(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mg,"")}static parseTrackName(e){const t=Eg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=pn.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pn.Composite=Rg;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Cg{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:gr,endingEnd:gr};for(let c=0;c!==o;++c){const u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=a0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case c0:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Su:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===l0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===o0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=_r,i.endingEnd=_r):(e?i.endingStart=this.zeroSlopeAtStart?_r:gr:i.endingStart=Oa,t?i.endingEnd=this.zeroSlopeAtEnd?_r:gr:i.endingEnd=Oa)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const Pg=new Float32Array(1);class od extends gs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let d=0;d!==r;++d){const f=i[d],h=f.name;let p=u[h];if(p!==void 0)++p.referenceCount,o[d]=p;else{if(p=o[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,h));continue}const v=t&&t._propertyBindings[d].binding.parsedPath;p=new vg(pn.create(n,h,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,h),o[d]=p}a[d].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete d[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Yf(new Float32Array(2),new Float32Array(2),1,Pg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?Jc.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Su),l!==void 0){const d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const u=new Cg(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Jc.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const u=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=u,t[u]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const ad=new Ut;class Qf{constructor(e,t,n=0,i=1/0){this.ray=new Lr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Au,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):zt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ad.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ad),this}intersectObject(e,t=!0,n=[]){return jc(e,this,n,t),n.sort(ld),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)jc(e[i],this,n,t);return n.sort(ld),n}}function ld(s,e){return s.distance-e.distance}function jc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)jc(r[o],e,t,!0)}}class cd{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Jt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Lg extends gs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ud(s,e,t,n){const i=Dg(n);switch(t){case ff:return s*e;case Qa:return s*e/i.components*i.byteLength;case vu:return s*e/i.components*i.byteLength;case ks:return s*e*2/i.components*i.byteLength;case Mu:return s*e*2/i.components*i.byteLength;case pf:return s*e*3/i.components*i.byteLength;case Ci:return s*e*4/i.components*i.byteLength;case yu:return s*e*4/i.components*i.byteLength;case ba:case wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gc:case xc:return Math.max(s,16)*Math.max(e,8)/4;case mc:case _c:return Math.max(s,8)*Math.max(e,8)/2;case vc:case Mc:case Sc:case bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yc:case Na:case wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case zc:case kc:case Gc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Hc:case Vc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ua:case Wc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dg(s){switch(s){case pi:case cf:return{byteLength:1,components:1};case Mo:case uf:case ti:return{byteLength:2,components:1};case _u:case xu:return{byteLength:2,components:4};case Li:case gu:case Si:return{byteLength:4,components:1};case hf:case df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cu}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cu);function ep(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ig(s){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=s.SHORT;else if(c instanceof Uint32Array)h=s.UNSIGNED_INT;else if(c instanceof Int32Array)h=s.INT;else if(c instanceof Int8Array)h=s.BYTE;else if(c instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){const p=d[f],v=d[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){const v=d[h];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qg=`#ifdef USE_IRIDESCENCE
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
#endif`,Kg=`#ifdef USE_BUMPMAP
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,i_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,s_=`vec3 transformedNormal = objectNormal;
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
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c_="gl_FragColor = linearToOutputTexel( gl_FragColor );",u_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,g_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,__=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M_=`#ifdef USE_GRADIENTMAP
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
}`,y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w_=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,T_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,E_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,L_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,D_=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,I_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,N_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V_=`#if defined( USE_POINTS_UV )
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
#endif`,W_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z_=`#ifdef USE_MORPHTARGETS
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
#endif`,J_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,xx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,$x=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,ev=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tv=`#define PHONG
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
}`,nv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,iv=`#define STANDARD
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
}`,sv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,rv=`#define TOON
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
}`,ov=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,av=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,uv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,hv=`uniform float rotation;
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
}`,dv=`uniform vec3 diffuse;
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
}`,en={alphahash_fragment:Ng,alphahash_pars_fragment:Ug,alphamap_fragment:Og,alphamap_pars_fragment:Fg,alphatest_fragment:Bg,alphatest_pars_fragment:zg,aomap_fragment:kg,aomap_pars_fragment:Gg,batching_pars_vertex:Hg,batching_vertex:Vg,begin_vertex:Wg,beginnormal_vertex:Xg,bsdfs:Yg,iridescence_fragment:qg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:jg,color_fragment:Qg,color_pars_fragment:e_,color_pars_vertex:t_,color_vertex:n_,common:i_,defaultnormal_vertex:s_,displacementmap_pars_vertex:r_,displacementmap_vertex:o_,emissivemap_fragment:a_,emissivemap_pars_fragment:l_,colorspace_fragment:c_,colorspace_pars_fragment:u_,envmap_fragment:h_,envmap_common_pars_fragment:d_,envmap_pars_fragment:f_,envmap_pars_vertex:p_,envmap_physical_pars_fragment:T_,envmap_vertex:m_,fog_vertex:g_,fog_pars_vertex:__,fog_fragment:x_,fog_pars_fragment:v_,gradientmap_pars_fragment:M_,lightmap_pars_fragment:y_,lights_lambert_fragment:S_,lights_lambert_pars_fragment:b_,lights_pars_begin:w_,lights_toon_fragment:E_,lights_toon_pars_fragment:A_,lights_phong_fragment:R_,lights_phong_pars_fragment:C_,lights_physical_fragment:P_,lights_physical_pars_fragment:L_,lights_fragment_begin:D_,lights_fragment_maps:I_,lights_fragment_end:N_,lightprobes_pars_fragment:U_,logdepthbuf_fragment:O_,logdepthbuf_pars_fragment:F_,logdepthbuf_pars_vertex:B_,logdepthbuf_vertex:z_,map_fragment:k_,map_pars_fragment:G_,map_particle_fragment:H_,map_particle_pars_fragment:V_,metalnessmap_fragment:W_,metalnessmap_pars_fragment:X_,morphinstance_vertex:Y_,morphcolor_vertex:q_,morphnormal_vertex:K_,morphtarget_pars_vertex:Z_,morphtarget_vertex:J_,normal_fragment_begin:$_,normal_fragment_maps:j_,normal_pars_fragment:Q_,normal_pars_vertex:ex,normal_vertex:tx,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ox,opaque_fragment:ax,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:ux,dithering_fragment:hx,dithering_pars_fragment:dx,roughnessmap_fragment:fx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:_x,shadowmask_pars_fragment:xx,skinbase_vertex:vx,skinning_pars_vertex:Mx,skinning_vertex:yx,skinnormal_vertex:Sx,specularmap_fragment:bx,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ex,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Px,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Ix,background_frag:Nx,backgroundCube_vert:Ux,backgroundCube_frag:Ox,cube_vert:Fx,cube_frag:Bx,depth_vert:zx,depth_frag:kx,distance_vert:Gx,distance_frag:Hx,equirect_vert:Vx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:Yx,meshbasic_vert:qx,meshbasic_frag:Kx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:$x,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:ev,meshphong_vert:tv,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:ov,points_vert:av,points_frag:lv,shadow_vert:cv,shadow_frag:uv,sprite_vert:hv,sprite_frag:dv},mt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Bi={basic:{uniforms:ri([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:en.meshbasic_vert,fragmentShader:en.meshbasic_frag},lambert:{uniforms:ri([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:en.meshlambert_vert,fragmentShader:en.meshlambert_frag},phong:{uniforms:ri([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:en.meshphong_vert,fragmentShader:en.meshphong_frag},standard:{uniforms:ri([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag},toon:{uniforms:ri([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new yt(0)}}]),vertexShader:en.meshtoon_vert,fragmentShader:en.meshtoon_frag},matcap:{uniforms:ri([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:en.meshmatcap_vert,fragmentShader:en.meshmatcap_frag},points:{uniforms:ri([mt.points,mt.fog]),vertexShader:en.points_vert,fragmentShader:en.points_frag},dashed:{uniforms:ri([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:en.linedashed_vert,fragmentShader:en.linedashed_frag},depth:{uniforms:ri([mt.common,mt.displacementmap]),vertexShader:en.depth_vert,fragmentShader:en.depth_frag},normal:{uniforms:ri([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:en.meshnormal_vert,fragmentShader:en.meshnormal_frag},sprite:{uniforms:ri([mt.sprite,mt.fog]),vertexShader:en.sprite_vert,fragmentShader:en.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:en.background_vert,fragmentShader:en.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:en.backgroundCube_vert,fragmentShader:en.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:en.cube_vert,fragmentShader:en.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:en.equirect_vert,fragmentShader:en.equirect_frag},distance:{uniforms:ri([mt.common,mt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:en.distance_vert,fragmentShader:en.distance_frag},shadow:{uniforms:ri([mt.lights,mt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:en.shadow_vert,fragmentShader:en.shadow_frag}};Bi.physical={uniforms:ri([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag};const fa={r:0,b:0,g:0},fv=new Ut,tp=new Yt;tp.set(-1,0,0,0,1,0,0,0,1);function pv(s,e,t,n,i,r){const o=new yt(0);let a=i===!0?0:1,l,c,u=null,d=0,f=null;function h(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){const S=y.backgroundBlurriness>0;T=e.get(T,S)}return T}function p(y){let T=!1;const S=h(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),T=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,T){const S=h(T);S&&S.isCubeTexture?(c===void 0&&(c=new Ot(new De(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Rr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,C,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tp),c.material.toneMapped=sn.getTransfer(S.colorSpace)!==fn,(u!==S||d!==S.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ot(new cn(2,2),new ai({name:"BackgroundMaterial",uniforms:Rr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=sn.getTransfer(S.colorSpace)!==fn,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(fa,Wf(s)),t.buffers.color.setClear(fa.r,fa.g,fa.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:v,dispose:g}}function mv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(K,ne,ee,I,se){let oe=!1;const Q=d(K,I,ee,ne);r!==Q&&(r=Q,c(r.object)),oe=h(K,I,ee,se),oe&&p(K,I,ee,se),se!==null&&e.update(se,s.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,S(K,ne,ee,I),se!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function l(){return s.createVertexArray()}function c(K){return s.bindVertexArray(K)}function u(K){return s.deleteVertexArray(K)}function d(K,ne,ee,I){const se=I.wireframe===!0;let oe=n[ne.id];oe===void 0&&(oe={},n[ne.id]=oe);const Q=K.isInstancedMesh===!0?K.id:0;let Me=oe[Q];Me===void 0&&(Me={},oe[Q]=Me);let re=Me[ee.id];re===void 0&&(re={},Me[ee.id]=re);let W=re[se];return W===void 0&&(W=f(l()),re[se]=W),W}function f(K){const ne=[],ee=[],I=[];for(let se=0;se<t;se++)ne[se]=0,ee[se]=0,I[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:ee,attributeDivisors:I,object:K,attributes:{},index:null}}function h(K,ne,ee,I){const se=r.attributes,oe=ne.attributes;let Q=0;const Me=ee.getAttributes();for(const re in Me)if(Me[re].location>=0){const xe=se[re];let Be=oe[re];if(Be===void 0&&(re==="instanceMatrix"&&K.instanceMatrix&&(Be=K.instanceMatrix),re==="instanceColor"&&K.instanceColor&&(Be=K.instanceColor)),xe===void 0||xe.attribute!==Be||Be&&xe.data!==Be.data)return!0;Q++}return r.attributesNum!==Q||r.index!==I}function p(K,ne,ee,I){const se={},oe=ne.attributes;let Q=0;const Me=ee.getAttributes();for(const re in Me)if(Me[re].location>=0){let xe=oe[re];xe===void 0&&(re==="instanceMatrix"&&K.instanceMatrix&&(xe=K.instanceMatrix),re==="instanceColor"&&K.instanceColor&&(xe=K.instanceColor));const Be={};Be.attribute=xe,xe&&xe.data&&(Be.data=xe.data),se[re]=Be,Q++}r.attributes=se,r.attributesNum=Q,r.index=I}function v(){const K=r.newAttributes;for(let ne=0,ee=K.length;ne<ee;ne++)K[ne]=0}function m(K){g(K,0)}function g(K,ne){const ee=r.newAttributes,I=r.enabledAttributes,se=r.attributeDivisors;ee[K]=1,I[K]===0&&(s.enableVertexAttribArray(K),I[K]=1),se[K]!==ne&&(s.vertexAttribDivisor(K,ne),se[K]=ne)}function y(){const K=r.newAttributes,ne=r.enabledAttributes;for(let ee=0,I=ne.length;ee<I;ee++)ne[ee]!==K[ee]&&(s.disableVertexAttribArray(ee),ne[ee]=0)}function T(K,ne,ee,I,se,oe,Q){Q===!0?s.vertexAttribIPointer(K,ne,ee,se,oe):s.vertexAttribPointer(K,ne,ee,I,se,oe)}function S(K,ne,ee,I){v();const se=I.attributes,oe=ee.getAttributes(),Q=ne.defaultAttributeValues;for(const Me in oe){const re=oe[Me];if(re.location>=0){let W=se[Me];if(W===void 0&&(Me==="instanceMatrix"&&K.instanceMatrix&&(W=K.instanceMatrix),Me==="instanceColor"&&K.instanceColor&&(W=K.instanceColor)),W!==void 0){const xe=W.normalized,Be=W.itemSize,st=e.get(W);if(st===void 0)continue;const ye=st.buffer,ke=st.type,Je=st.bytesPerElement,dt=ke===s.INT||ke===s.UNSIGNED_INT||W.gpuType===gu;if(W.isInterleavedBufferAttribute){const Ye=W.data,nt=Ye.isInterleavedBuffer===!0?Ye.stride:Ye.itemSize,Ft=W.offset;if(Ye.isInstancedInterleavedBuffer||Ye.isInstancedBufferAttribute){for(let gt=0;gt<re.locationSize;gt++)g(re.location+gt,Ye.meshPerAttribute);K.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let gt=0;gt<re.locationSize;gt++)m(re.location+gt);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let gt=0;gt<re.locationSize;gt++)T(re.location+gt,Be/re.locationSize,ke,xe,nt*Je,(Ft+Be/re.locationSize*gt)*Je,dt)}else{if(W.isInstancedBufferAttribute){for(let Ye=0;Ye<re.locationSize;Ye++)g(re.location+Ye,W.meshPerAttribute);K.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ye=0;Ye<re.locationSize;Ye++)m(re.location+Ye);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let Ye=0;Ye<re.locationSize;Ye++)T(re.location+Ye,Be/re.locationSize,ke,xe,Be*Je,Be/re.locationSize*Ye*Je,dt)}}else if(Q!==void 0){const xe=Q[Me];if(xe!==void 0)switch(xe.length){case 2:s.vertexAttrib2fv(re.location,xe);break;case 3:s.vertexAttrib3fv(re.location,xe);break;case 4:s.vertexAttrib4fv(re.location,xe);break;default:s.vertexAttrib1fv(re.location,xe)}}}}y()}function L(){G();for(const K in n){const ne=n[K];for(const ee in ne){const I=ne[ee];for(const se in I){const oe=I[se];for(const Q in oe)u(oe[Q].object),delete oe[Q];delete I[se]}}delete n[K]}}function C(K){if(n[K.id]===void 0)return;const ne=n[K.id];for(const ee in ne){const I=ne[ee];for(const se in I){const oe=I[se];for(const Q in oe)u(oe[Q].object),delete oe[Q];delete I[se]}}delete n[K.id]}function M(K){for(const ne in n){const ee=n[ne];for(const I in ee){const se=ee[I];if(se[K.id]===void 0)continue;const oe=se[K.id];for(const Q in oe)u(oe[Q].object),delete oe[Q];delete se[K.id]}}}function b(K){for(const ne in n){const ee=n[ne],I=K.isInstancedMesh===!0?K.id:0,se=ee[I];if(se!==void 0){for(const oe in se){const Q=se[oe];for(const Me in Q)u(Q[Me].object),delete Q[Me];delete se[oe]}delete ee[I],Object.keys(ee).length===0&&delete n[ne]}}}function G(){F(),o=!0,r!==i&&(r=i,c(r.object))}function F(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:G,resetDefaultState:F,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function gv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _v(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==Ci&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const b=M===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==pi&&M!==Si&&!b&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Dt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:L,samples:C}}function xv(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new cs,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,T=y*4;let S=g.clippingState||null;l.value=S,S=u(p,f,T,h);for(let L=0;L!==T;++L)S[L]=t[L];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=h+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=h;T!==v;++T,S+=4)o.copy(d[T]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Gu extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Lf(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new De(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ei,blending:zs});r.uniforms.tEquirect.value=t;const o=new Ot(i,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Xn),new $c(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const hd=256,vv=3,Mv=20,np=256,ip=16,yv=3,Sv=new V,bv=new yt;class Ya{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $c(1,10,null),this._boxMesh=new Ot(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Sv}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(bv));const m=new $c(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hd,yf(e))}_fromTexture(e,t){e.mapping===br||e.mapping===vo?this._setSize(e.image.length===0?hd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=dd(e,!1,!1),n=Math.log2(e)-vv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===br||e.mapping===vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wv(),this._integrationMaterial=Tv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ip);for(let o=0;o<=n;o++){const a=Ya.lodToRoughness(o,n);if(o>n-yv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(np*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ev());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function dd(s,e,t){return new Gu(s,{minFilter:Gi,generateMipmaps:e,type:ti,colorSpace:gi,depthBuffer:t})}function Oo(s,e,t){return new ai({name:s,uniforms:e,vertexShader:en.cube_vert,fragmentShader:t,side:ei,blending:zs,depthTest:!1,depthWrite:!1})}function wv(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tv(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ev(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fd(){return Oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pd(){return Oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Av(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){const h=f.mapping;if(h===fl||h===pl)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Gu(p.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,p=h===fl||h===pl,v=h===br||h===vo;if(p||v){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ya(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Ya(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,h){return h===fl?f.mapping=br:h===pl&&(f.mapping=vo),f}function l(f){let h=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&h++;return h===p}function c(f){const h=f.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Rv(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Mr("WebGLRenderer: "+n+" extension not supported."),i}}}function Cv(s,e,t,n){const i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){const v=p.attributes;for(const m in v)e.update(v[m],s.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=v!==null?v.array.length:m.array.length/3-1,T=m.count>=65535?Tf:wf,S=new T(Math.ceil(y/3)*6,1),L=S.array;if(v!==null){const M=v.array;g=v.version;for(let b=0,G=0;b<y;b+=3){const F=M[b+0],K=M[b+1],ne=M[b+2];L[G++]=F,L[G++]=K,L[G++]=K,L[G++]=ne,L[G++]=ne,L[G++]=F}}else{g=m.version;for(let M=0,b=0;M<y;M+=3){const G=M+0,F=M+1,K=M+2;L[b++]=G,L[b++]=F,L[b++]=F,L[b++]=K,L[b++]=K,L[b++]=G}}S.version=g;const C=r.get(p);C&&e.remove(C),r.set(p,S)}function f(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function h(){for(const p in i){const v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function Pv(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,h){h!==0&&(s.drawElementsInstanced(n,f,r,d*o,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let v=0;for(let m=0;m<h;m++)v+=f[m];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Lv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Dv(s,e,t){const n=new WeakMap,i=new mn;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let G=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();const h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let T=0;h===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let S=a.attributes.position.count*T,L=1;S>e.maxTextureSize&&(L=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const C=new Float32Array(S*L*4*d),M=new Sf(C,S,L,d);M.type=Si,M.needsUpdate=!0;const b=T*4;for(let F=0;F<d;F++){const K=m[F],ne=g[F],ee=y[F],I=S*L*4*F;for(let se=0;se<K.count;se++){const oe=se*b;h===!0&&(i.fromBufferAttribute(K,se),C[I+oe+0]=i.x,C[I+oe+1]=i.y,C[I+oe+2]=i.z,C[I+oe+3]=0),p===!0&&(i.fromBufferAttribute(ne,se),C[I+oe+4]=i.x,C[I+oe+5]=i.y,C[I+oe+6]=i.z,C[I+oe+7]=0),v===!0&&(i.fromBufferAttribute(ee,se),C[I+oe+8]=i.x,C[I+oe+9]=i.y,C[I+oe+10]=i.z,C[I+oe+11]=ee.itemSize===4?i.w:1)}}f={count:d,texture:M,size:new Ie(S,L)},n.set(a,f),a.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Iv(s,e,t,n,i){let r=new WeakMap;function o(c){const u=i.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Nv={[uu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function Uv(s,e,t,n,i,r){const o=new ni(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new dn;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const d=new Xf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ot(u,d),h=new sl(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,y=null,T=[],S=!1;this.setSize=function(L,C){o.setSize(L,C),a!==null&&a.setSize(L,C),l!==null&&l.setSize(L,C);for(let M=0;M<T.length;M++){const b=T[M];b.setSize&&b.setSize(L,C)}},this.setEffects=function(L){T=L,S=T.length>0&&T[0].isRenderPass===!0;const C=o.width,M=o.height;T.length>0&&a===null&&(a=new ni(C,M,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new ni(C,M,{type:ti,depthBuffer:!1,stencilBuffer:!1}));const b=i===!0&&T.some(G=>G.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Gs(C,M),r===!0&&(c.format=As,c.type=wr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let G=0;G<T.length;G++){const F=T[G];F.setSize&&F.setSize(C,M),b&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(L,C){if(m||L.toneMapping===fs&&T.length===0)return!1;if(y=C,C!==null){const M=C.width,b=C.height;(o.width!==M||o.height!==b)&&this.setSize(M,b)}return S===!1&&L.setRenderTarget(o),g=L.toneMapping,L.toneMapping=fs,!0},this.hasRenderPass=function(){return S},this.end=function(L,C){L.toneMapping=g,m=!0;let M=o,b=a;for(let G=0;G<T.length;G++){const F=T[G];F.enabled!==!1&&(F.render(L,b,M,C),F.needsSwap!==!1&&(M=b,b=b===a?l:a))}if(p!==L.outputColorSpace||v!==L.toneMapping){p=L.outputColorSpace,v=L.toneMapping,d.defines={},sn.getTransfer(p)===fn&&(d.defines.SRGB_TRANSFER="");const G=Nv[v];G&&(d.defines[G]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,L.setRenderTarget(y),L.render(f,h),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const sp=new kn,rp=new Gs(1,1),op=new Df(1),ap=new Sf,lp=new W0,cp=new Lf,md=[],gd=[],_d=new Float32Array(16),xd=new Float32Array(9),vd=new Float32Array(4);function Or(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=md[i];if(r===void 0&&(r=new Float32Array(i),md[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Gn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Hn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function rl(s,e){let t=gd[e];t===void 0&&(t=new Int32Array(e),gd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ov(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Fv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;s.uniform2fv(this.addr,e),Hn(t,e)}}function Bv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gn(t,e))return;s.uniform3fv(this.addr,e),Hn(t,e)}}function zv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;s.uniform4fv(this.addr,e),Hn(t,e)}}function kv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Hn(t,e)}else{if(Gn(t,n))return;vd.set(n),s.uniformMatrix2fv(this.addr,!1,vd),Hn(t,n)}}function Gv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Hn(t,e)}else{if(Gn(t,n))return;xd.set(n),s.uniformMatrix3fv(this.addr,!1,xd),Hn(t,n)}}function Hv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Hn(t,e)}else{if(Gn(t,n))return;_d.set(n),s.uniformMatrix4fv(this.addr,!1,_d),Hn(t,n)}}function Vv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Wv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;s.uniform2iv(this.addr,e),Hn(t,e)}}function Xv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;s.uniform3iv(this.addr,e),Hn(t,e)}}function Yv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;s.uniform4iv(this.addr,e),Hn(t,e)}}function qv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Kv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;s.uniform2uiv(this.addr,e),Hn(t,e)}}function Zv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;s.uniform3uiv(this.addr,e),Hn(t,e)}}function Jv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;s.uniform4uiv(this.addr,e),Hn(t,e)}}function ol(s){return s.version===0&&(s.compareFunction=xf,s.needsUpdate=!0),s}function $v(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ol(rp):r=sp,t.setTexture2D(e||r,i)}function jv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||lp,i)}function Qv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ol(op):r=cp,t.setTextureCube(e||r,i)}function eM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ap,i)}function tM(s){switch(s){case 5126:return Ov;case 35664:return Fv;case 35665:return Bv;case 35666:return zv;case 35674:return kv;case 35675:return Gv;case 35676:return Hv;case 5124:case 35670:return Vv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return Yv;case 5125:return qv;case 36294:return Kv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return eM}}function nM(s,e){s.uniform1fv(this.addr,e)}function iM(s,e){const t=Or(e,this.size,2);s.uniform2fv(this.addr,t)}function sM(s,e){const t=Or(e,this.size,3);s.uniform3fv(this.addr,t)}function rM(s,e){const t=Or(e,this.size,4);s.uniform4fv(this.addr,t)}function oM(s,e){const t=Or(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function aM(s,e){const t=Or(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function lM(s,e){const t=Or(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function cM(s,e){s.uniform1iv(this.addr,e)}function uM(s,e){s.uniform2iv(this.addr,e)}function hM(s,e){s.uniform3iv(this.addr,e)}function dM(s,e){s.uniform4iv(this.addr,e)}function fM(s,e){s.uniform1uiv(this.addr,e)}function pM(s,e){s.uniform2uiv(this.addr,e)}function mM(s,e){s.uniform3uiv(this.addr,e)}function gM(s,e){s.uniform4uiv(this.addr,e)}function _M(s,e,t){const n=this.cache,i=e.length,r=rl(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ol(rp):o=sp;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function xM(s,e,t){const n=this.cache,i=e.length,r=rl(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||lp,r[o])}function vM(s,e,t){const n=this.cache,i=e.length,r=rl(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ol(op):o=cp;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function MM(s,e,t){const n=this.cache,i=e.length,r=rl(t,i);Gn(n,r)||(s.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ap,r[o])}function yM(s){switch(s){case 5126:return nM;case 35664:return iM;case 35665:return sM;case 35666:return rM;case 35674:return oM;case 35675:return aM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return uM;case 35668:case 35672:return hM;case 35669:case 35673:return dM;case 5125:return fM;case 36294:return pM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return xM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return MM}}class SM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tM(t.type)}}class bM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yM(t.type)}}class wM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Yl=/(\w+)(\])?(\[|\.)?/g;function Md(s,e){s.seq.push(e),s.map[e.id]=e}function TM(s,e,t){const n=s.name,i=n.length;for(Yl.lastIndex=0;;){const r=Yl.exec(n),o=Yl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Md(t,c===void 0?new SM(a,s,e):new bM(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new wM(a),Md(t,d)),t=d}}}class Aa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);TM(a,l,this)}const i=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function yd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const EM=37297;let AM=0;function RM(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Sd=new Yt;function CM(s){sn._getMatrix(Sd,sn.workingColorSpace,s);const e=`mat3( ${Sd.elements.map(t=>t.toFixed(4))} )`;switch(sn.getTransfer(s)){case Fa:return[e,"LinearTransferOETF"];case fn:return[e,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function bd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+RM(s.getShaderSource(e),a)}else return r}function PM(s,e){const t=CM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const LM={[uu]:"Linear",[hu]:"Reinhard",[du]:"Cineon",[ja]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};function DM(s,e){const t=LM[e];return t===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new V;function IM(){sn.getLuminanceCoefficients(pa);const s=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function UM(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function OM(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ro(s){return s!==""}function wd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Td(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const FM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(s){return s.replace(FM,BM)}function BM(s,e){const t=en[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qc(t)}const zM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ed(s){return s.replace(zM,kM)}function kM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ad(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const GM={[lo]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function HM(s){return GM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const VM={[vo]:"ENVMAP_MODE_REFRACTION"};function WM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":VM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const XM={[of]:"ENVMAP_BLENDING_MULTIPLY",[i0]:"ENVMAP_BLENDING_MIX",[s0]:"ENVMAP_BLENDING_ADD"};function YM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":XM[s.combine]||"ENVMAP_BLENDING_NONE"}function qM(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=HM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=WM(t),d=YM(t),f=NM(t),h=UM(r),p=i.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ro).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(v=[Ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[Ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fs?"#define TONE_MAPPING":"",t.toneMapping!==fs?en.tonemapping_pars_fragment:"",t.toneMapping!==fs?DM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",en.colorspace_pars_fragment,PM("linearToOutputTexel",t.outputColorSpace),IM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=Qc(o),o=wd(o,t),o=Td(o,t),a=Qc(a),a=wd(a,t),a=Td(a,t),o=Ed(o),a=Ed(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+v+o,T=g+m+a,S=yd(i,i.VERTEX_SHADER,y),L=yd(i,i.FRAGMENT_SHADER,T);i.attachShader(p,S),i.attachShader(p,L),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function C(F){if(s.debug.checkShaderErrors){const K=i.getProgramInfoLog(p)||"",ne=i.getShaderInfoLog(S)||"",ee=i.getShaderInfoLog(L)||"",I=K.trim(),se=ne.trim(),oe=ee.trim();let Q=!0,Me=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,L);else{const re=bd(i,S,"vertex"),W=bd(i,L,"fragment");zt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+I+`
`+re+`
`+W)}else I!==""?Dt("WebGLProgram: Program Info Log:",I):(se===""||oe==="")&&(Me=!1);Me&&(F.diagnostics={runnable:Q,programLog:I,vertexShader:{log:se,prefix:v},fragmentShader:{log:oe,prefix:m}})}i.deleteShader(S),i.deleteShader(L),M=new Aa(i,p),b=OM(i,p)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=i.getProgramParameter(p,EM)),G},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=L,this}let KM=0;class ZM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new JM(e),t.set(e,n)),n}}class JM{constructor(e){this.id=KM++,this.code=e,this.usedTimes=0}}function $M(s){return s===ks||s===Na||s===Ua}function jM(s,e,t,n,i,r){const o=new Au,a=new ZM,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,G,F,K,ne){const ee=F.fog,I=K.geometry,se=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Q=e.get(M.envMap||se,oe),Me=f[M.type];let re=n.precision;M.precision!==null&&(re=n.getMaxPrecision(M.precision),re!==M.precision&&Dt("WebGLProgram.getParameters:",M.precision,"not supported, using",re,"instead."));const W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,xe=W!==void 0?W.length:0;let Be=0;I.morphAttributes.position!==void 0&&(Be=1),I.morphAttributes.normal!==void 0&&(Be=2),I.morphAttributes.color!==void 0&&(Be=3);let st,ye,ke,Je;if(Me){const U=Bi[Me];st=U.vertexShader,ye=U.fragmentShader}else{st=M.vertexShader,ye=M.fragmentShader;const U=a.getVertexShaderStage(M),ae=a.getFragmentShaderStage(M);a.update(M,U,ae),ke=U.id,Je=ae.id}const dt=s.getRenderTarget(),Ye=s.state.buffers.depth.getReversed(),nt=K.isInstancedMesh===!0,Ft=K.isBatchedMesh===!0,gt=!!M.map,Mt=!!M.matcap,Ct=!!Q,Pe=Ct&&Q.isPMREMTexture===!0,qe=!!M.aoMap,Ke=!!M.lightMap,it=!!M.bumpMap&&M.wireframe===!1,Oe=!!M.normalMap,tt=!!M.displacementMap,rt=!!M.emissiveMap,ct=!!M.metalnessMap,Tt=!!M.roughnessMap,_t=M.anisotropy>0,O=M.clearcoat>0,$e=M.diffuseRoughness>0,Ge=M.dispersion>0,ge=M.retroreflectivity>0,we=M.iridescence>0,Qe=M.sheen>0,_e=M.transmission>0,We=_t&&!!M.anisotropyMap,R=O&&!!M.clearcoatMap,w=O&&!!M.clearcoatNormalMap,z=O&&!!M.clearcoatRoughnessMap,be=$e&&!!M.diffuseRoughnessMap,ie=we&&!!M.iridescenceMap,fe=we&&!!M.iridescenceThicknessMap,Ce=Qe&&!!M.sheenColorMap,de=Qe&&!!M.sheenRoughnessMap,Se=!!M.specularMap,Ue=!!M.specularColorMap,Z=!!M.specularIntensityMap,Te=_e&&!!M.transmissionMap,he=_e&&!!M.thicknessMap,He=!!M.gradientMap,te=!!M.alphaMap,J=M.alphaTest>0,ce=!!M.alphaHash,Le=!!M.extensions;let x=fs;M.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(x=s.toneMapping);const H=Pe?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,q={shaderID:Me,shaderType:M.type,shaderName:M.name,vertexShader:st,fragmentShader:ye,defines:M.defines,customVertexShaderID:ke,customFragmentShaderID:Je,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:re,batching:Ft,batchingColor:Ft&&K._colorsTexture!==null,instancing:nt,instancingColor:nt&&K.instanceColor!==null,instancingMorph:nt&&K.morphTexture!==null,outputColorSpace:dt===null?s.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:sn.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:gt,matcap:Mt,envMap:Ct,envMapMode:Ct&&Q.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?H.length-1:null,envMapSize:Pe?H[0].width:null,aoMap:qe,lightMap:Ke,bumpMap:it,normalMap:Oe,displacementMap:tt,emissiveMap:rt,normalMapObjectSpace:Oe&&M.normalMapType===d0,normalMapTangentSpace:Oe&&M.normalMapType===bo,packedNormalMap:Oe&&M.normalMapType===bo&&$M(M.normalMap.format),metalnessMap:ct,roughnessMap:Tt,anisotropy:_t,anisotropyMap:We,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:$e,diffuseRoughnessMap:be,dispersion:Ge,retroreflection:ge,iridescence:we,iridescenceMap:ie,iridescenceThicknessMap:fe,sheen:Qe,sheenColorMap:Ce,sheenRoughnessMap:de,specularMap:Se,specularColorMap:Ue,specularIntensityMap:Z,transmission:_e,transmissionMap:Te,thicknessMap:he,gradientMap:He,opaque:M.transparent===!1&&M.blending===vr&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:J,alphaHash:ce,combine:M.combine,mapUv:gt&&h(M.map.channel),aoMapUv:qe&&h(M.aoMap.channel),lightMapUv:Ke&&h(M.lightMap.channel),bumpMapUv:it&&h(M.bumpMap.channel),normalMapUv:Oe&&h(M.normalMap.channel),displacementMapUv:tt&&h(M.displacementMap.channel),emissiveMapUv:rt&&h(M.emissiveMap.channel),metalnessMapUv:ct&&h(M.metalnessMap.channel),roughnessMapUv:Tt&&h(M.roughnessMap.channel),anisotropyMapUv:We&&h(M.anisotropyMap.channel),clearcoatMapUv:R&&h(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&h(M.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&h(M.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&h(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&h(M.sheenColorMap.channel),sheenRoughnessMapUv:de&&h(M.sheenRoughnessMap.channel),specularMapUv:Se&&h(M.specularMap.channel),specularColorMapUv:Ue&&h(M.specularColorMap.channel),specularIntensityMapUv:Z&&h(M.specularIntensityMap.channel),transmissionMapUv:Te&&h(M.transmissionMap.channel),thicknessMapUv:he&&h(M.thicknessMap.channel),alphaMapUv:te&&h(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Oe||_t),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!I.attributes.uv&&(gt||te),fog:!!ee,useFog:M.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&Oe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ye,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:ne.filter(U=>U.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:x,decodeVideoTexture:gt&&M.map.isVideoTexture===!0&&sn.getTransfer(M.map.colorSpace)===fn,decodeVideoTextureEmissive:rt&&M.emissiveMap.isVideoTexture===!0&&sn.getTransfer(M.emissiveMap.colorSpace)===fn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===bn,flipSided:M.side===ei,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return q.vertexUv1s=l.has(1),q.vertexUv2s=l.has(2),q.vertexUv3s=l.has(3),l.clear(),q}function v(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const G in M.defines)b.push(G),b.push(M.defines[G]);return M.isRawShaderMaterial===!1&&(m(b,M),g(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){const b=f[M.type];let G;if(b){const F=Bi[b];G=Do.clone(F.uniforms)}else G=M.uniforms;return G}function T(M,b){let G=u.get(b);return G!==void 0?++G.usedTimes:(G=new qM(s,b,M,i),c.push(G),u.set(b,G)),G}function S(M){if(--M.usedTimes===0){const b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function L(M){a.remove(M)}function C(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:L,programs:c,dispose:C}}function QM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function e1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Rd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Cd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,p,v,m,g){let y=s[e];return y===void 0?(y={id:f.id,object:f,geometry:h,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},s[e]=y):(y.id=f.id,y.object=f,y.geometry=h,y.material=p,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,h,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);const T=a(f,h,p,v,m,g);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):t.push(T)}function c(f,h,p,v,m,g){const y=a(f,h,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function u(f,h){t.length>1&&t.sort(f||e1),n.length>1&&n.sort(h||Rd),i.length>1&&i.sort(h||Rd)}function d(){for(let f=e,h=s.length;f<h;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function t1(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Cd,s.set(n,[o])):i>=r.length?(o=new Cd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function n1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new yt};break;case"SpotLight":t={position:new V,direction:new V,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function i1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let s1=0;function r1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function o1(s){const e=new n1,t=i1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);const i=new V,r=new Ut,o=new Ut;function a(c){let u=0,d=0,f=0;for(let ne=0;ne<9;ne++)n.probe[ne].set(0,0,0);let h=0,p=0,v=0,m=0,g=0,y=0,T=0,S=0,L=0,C=0,M=0,b=0,G=0,F=0;c.sort(r1);for(let ne=0,ee=c.length;ne<ee;ne++){const I=c[ne],se=I.color,oe=I.intensity,Q=I.distance;let Me=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ks?Me=I.shadow.map.texture:Me=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=se.r*oe,d+=se.g*oe,f+=se.b*oe;else if(I.isLightProbe){for(let re=0;re<9;re++)n.probe[re].addScaledVector(I.sh.coefficients[re],oe);F++}else if(I.isSunLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,xe=t.get(I);xe.shadowIntensity=W.intensity,xe.shadowBias=W.bias,xe.shadowNormalBias=W.normalBias,xe.shadowRadius=W.radius,xe.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=xe,n.sunShadowMap[p]=Me;const Be=W.getViewportCount();for(let st=0;st<Be;st++)n.sunShadowMatrix[v+st]=W.getMatrix(st),n.sunShadowCascade[v+st]=W._cascadeData[st];v+=Be,p++}n.sun[h]=re,h++}else if(I.isDirectionalLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,xe=t.get(I);xe.shadowIntensity=W.intensity,xe.shadowBias=W.bias,xe.shadowNormalBias=W.normalBias,xe.shadowRadius=W.radius,xe.shadowMapSize=W.mapSize,n.directionalShadow[m]=xe,n.directionalShadowMap[m]=Me,n.directionalShadowMatrix[m]=I.shadow.matrix,L++}n.directional[m]=re,m++}else if(I.isSpotLight){const re=e.get(I);re.position.setFromMatrixPosition(I.matrixWorld),re.color.copy(se).multiplyScalar(oe),re.distance=Q,re.coneCos=Math.cos(I.angle),re.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),re.decay=I.decay,n.spot[y]=re;const W=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,W.updateMatrices(I),I.castShadow&&G++),n.spotLightMatrix[y]=W.matrix,I.castShadow){const xe=t.get(I);xe.shadowIntensity=W.intensity,xe.shadowBias=W.bias,xe.shadowNormalBias=W.normalBias,xe.shadowRadius=W.radius,xe.shadowMapSize=W.mapSize,n.spotShadow[y]=xe,n.spotShadowMap[y]=Me,M++}y++}else if(I.isRectAreaLight){const re=e.get(I);re.color.copy(se).multiplyScalar(oe),re.halfWidth.set(I.width*.5,0,0),re.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=re,T++}else if(I.isPointLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),re.distance=I.distance,re.decay=I.decay,I.castShadow){const W=I.shadow,xe=t.get(I);xe.shadowIntensity=W.intensity,xe.shadowBias=W.bias,xe.shadowNormalBias=W.normalBias,xe.shadowRadius=W.radius,xe.shadowMapSize=W.mapSize,xe.shadowCameraNear=W.camera.near,xe.shadowCameraFar=W.camera.far,n.pointShadow[g]=xe,n.pointShadowMap[g]=Me,n.pointShadowMatrix[g]=I.shadow.matrix,C++}n.point[g]=re,g++}else if(I.isHemisphereLight){const re=e.get(I);re.skyColor.copy(I.color).multiplyScalar(oe),re.groundColor.copy(I.groundColor).multiplyScalar(oe),n.hemi[S]=re,S++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const K=n.hash;(K.sunLength!==h||K.directionalLength!==m||K.pointLength!==g||K.spotLength!==y||K.rectAreaLength!==T||K.hemiLength!==S||K.numSunShadows!==p||K.numDirectionalShadows!==L||K.numPointShadows!==C||K.numSpotShadows!==M||K.numSpotMaps!==b||K.numLightProbes!==F)&&(n.sun.length=h,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-G,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=F,K.sunLength=h,K.directionalLength=m,K.pointLength=g,K.spotLength=y,K.rectAreaLength=T,K.hemiLength=S,K.numSunShadows=p,K.numDirectionalShadows=L,K.numPointShadows=C,K.numSpotShadows=M,K.numSpotMaps=b,K.numLightProbes=F,n.version=s1++)}function l(c,u){let d=0,f=0,h=0,p=0,v=0,m=0;const g=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){const S=c[y];if(S.isSunLight){const L=n.sun[d];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(g),d++}else if(S.isDirectionalLight){const L=n.directional[f];L.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(i),L.direction.transformDirection(g),f++}else if(S.isSpotLight){const L=n.spot[p];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(i),L.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const L=n.rectArea[v];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const L=n.point[h];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const L=n.hemi[m];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Pd(s){const e=new o1(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function a1(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Pd(s),e.set(i,[a])):r>=o.length?(a=new Pd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const l1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],h1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Ld=new Ut,Jr=new V,ql=new V;function d1(s,e,t){let n=new Ao;const i=new Ie,r=new Ie,o=new mn,a=new Km,l=new Zm,c={},u=t.maxTextureSize,d={[Rs]:ei,[ei]:Rs,[bn]:bn},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:l1,fragmentShader:c1}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const p=new dn;p.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ot(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lo;let g=this.type;this.render=function(C,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Bp&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lo);const G=s.getRenderTarget(),F=s.getActiveCubeFace(),K=s.getActiveMipmapLevel(),ne=s.state;ne.setBlending(zs),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const ee=g!==this.type;ee&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(se=>se.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,se=C.length;I<se;I++){const oe=C[I],Q=oe.shadow;if(Q===void 0){Dt("WebGLShadowMap:",oe,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);const Me=Q.getFrameExtents();i.multiply(Me),r.copy(Q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Me.x),i.x=r.x*Me.x,Q.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Me.y),i.y=r.y*Me.y,Q.mapSize.y=r.y));const re=s.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=re,Q.map===null||ee===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===eo){if(oe.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new ni(i.x,i.y,{format:ks,type:ti,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),Q.map.texture.name=oe.name+".shadowMap",Q.map.depthTexture=new Gs(i.x,i.y,Si),Q.map.depthTexture.name=oe.name+".shadowMapDepth",Q.map.depthTexture.format=Cs,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Bn,Q.map.depthTexture.magFilter=Bn}else oe.isPointLight?(Q.map=new Gu(i.x),Q.map.depthTexture=new Df(i.x,Li)):(Q.map=new ni(i.x,i.y),Q.map.depthTexture=new Gs(i.x,i.y,Li)),Q.map.depthTexture.name=oe.name+".shadowMap",Q.map.depthTexture.format=Cs,this.type===lo?(Q.map.depthTexture.compareFunction=re?_f:gf,Q.map.depthTexture.minFilter=Xn,Q.map.depthTexture.magFilter=Xn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Bn,Q.map.depthTexture.magFilter=Bn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==i.x||Q.map.height!==i.y)&&Q.map.setSize(i.x,i.y);const W=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();oe.isPointLight!==!0&&Q.updateMatrices(oe,b);const xe=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:b.layers;for(let Be=0;Be<W;Be++){const st=Q.getCamera(Be);if(oe.isPointLight){const ye=Q.camera,ke=Q.matrix,Je=oe.distance||ye.far;Je!==ye.far&&(ye.far=Je,ye.updateProjectionMatrix()),Jr.setFromMatrixPosition(oe.matrixWorld),ye.position.copy(Jr),ql.copy(ye.position),ql.add(u1[Be]),ye.up.copy(h1[Be]),ye.lookAt(ql),ye.updateMatrixWorld(),ke.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Ld.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Ld,ye.coordinateSystem,ye.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)s.setRenderTarget(Q.map,Be),s.clear();else{Be===0&&(s.setRenderTarget(Q.map),s.clear());const ye=Q.getViewport(Be);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),ne.viewport(o)}n=Q.getFrustum(Be),S(M,b,st,oe,xe,this.type)}Q.isPointLightShadow!==!0&&this.type===eo&&y(Q,b),Q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(G,F,K)};function y(C,M){const b=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null?C.mapPass=new ni(i.x,i.y,{format:ks,type:ti}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(M,null,b,f,v,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(M,null,b,h,v,null)}function T(C,M,b,G){let F=null;const K=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(K!==void 0)F=K;else if(F=b.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const ne=F.uuid,ee=M.uuid;let I=c[ne];I===void 0&&(I={},c[ne]=I);let se=I[ee];se===void 0&&(se=F.clone(),I[ee]=se,M.addEventListener("dispose",L)),F=se}if(F.visible=M.visible,F.wireframe=M.wireframe,G===eo?F.side=M.shadowSide!==null?M.shadowSide:M.side:F.side=M.shadowSide!==null?M.shadowSide:d[M.side],F.alphaMap=M.alphaMap,F.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,F.map=M.map,F.clipShadows=M.clipShadows,F.clippingPlanes=M.clippingPlanes,F.clipIntersection=M.clipIntersection,F.displacementMap=M.displacementMap,F.displacementScale=M.displacementScale,F.displacementBias=M.displacementBias,F.wireframeLinewidth=M.wireframeLinewidth,F.linewidth=M.linewidth,b.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const ne=s.properties.get(F);ne.light=b}return F}function S(C,M,b,G,F,K){if(C.visible===!1)return;if(C.layers.test(F)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&K===eo)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);const I=e.update(C),se=C.material;if(Array.isArray(se)){const oe=I.groups;for(let Q=0,Me=oe.length;Q<Me;Q++){const re=oe[Q],W=se[re.materialIndex];if(W&&W.visible){const xe=T(C,W,G,K);C.onBeforeShadow(s,C,M,b,I,xe,re),s.renderBufferDirect(b,null,I,xe,C,re),C.onAfterShadow(s,C,M,b,I,xe,re)}}}else if(se.visible){const oe=T(C,se,G,K);C.onBeforeShadow(s,C,M,b,I,oe,null),s.renderBufferDirect(b,null,I,oe,C,null),C.onAfterShadow(s,C,M,b,I,oe,null)}}const ee=C.children;for(let I=0,se=ee.length;I<se;I++)S(ee[I],M,b,G,F,K)}function L(C){C.target.removeEventListener("dispose",L);for(const b in c){const G=c[b],F=C.target.uuid;F in G&&(G[F].dispose(),delete G[F])}}}function f1(s,e){function t(){let Z=!1;const Te=new mn;let he=null;const He=new mn(0,0,0,0);return{setMask:function(te){he!==te&&!Z&&(s.colorMask(te,te,te,te),he=te)},setLocked:function(te){Z=te},setClear:function(te,J,ce,Le,x){x===!0&&(te*=Le,J*=Le,ce*=Le),Te.set(te,J,ce,Le),He.equals(Te)===!1&&(s.clearColor(te,J,ce,Le),He.copy(Te))},reset:function(){Z=!1,he=null,He.set(-1,0,0,0)}}}function n(){let Z=!1,Te=!1,he=null,He=null,te=null;return{setReversed:function(J){if(Te!==J){const ce=e.get("EXT_clip_control");J?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),Te=J;const Le=te;te=null,this.setClear(Le)}},getReversed:function(){return Te},setTest:function(J){J?Ye(s.DEPTH_TEST):nt(s.DEPTH_TEST)},setMask:function(J){he!==J&&!Z&&(s.depthMask(J),he=J)},setFunc:function(J){if(Te&&(J=b0[J]),He!==J){switch(J){case lc:s.depthFunc(s.NEVER);break;case cc:s.depthFunc(s.ALWAYS);break;case uc:s.depthFunc(s.LESS);break;case xo:s.depthFunc(s.LEQUAL);break;case hc:s.depthFunc(s.EQUAL);break;case dc:s.depthFunc(s.GEQUAL);break;case fc:s.depthFunc(s.GREATER);break;case pc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}He=J}},setLocked:function(J){Z=J},setClear:function(J){te!==J&&(te=J,Te&&(J=1-J),s.clearDepth(J))},reset:function(){Z=!1,he=null,He=null,te=null,Te=!1}}}function i(){let Z=!1,Te=null,he=null,He=null,te=null,J=null,ce=null,Le=null,x=null;return{setTest:function(H){Z||(H?Ye(s.STENCIL_TEST):nt(s.STENCIL_TEST))},setMask:function(H){Te!==H&&!Z&&(s.stencilMask(H),Te=H)},setFunc:function(H,q,U){(he!==H||He!==q||te!==U)&&(s.stencilFunc(H,q,U),he=H,He=q,te=U)},setOp:function(H,q,U){(J!==H||ce!==q||Le!==U)&&(s.stencilOp(H,q,U),J=H,ce=q,Le=U)},setLocked:function(H){Z=H},setClear:function(H){x!==H&&(s.clearStencil(H),x=H)},reset:function(){Z=!1,Te=null,he=null,He=null,te=null,J=null,ce=null,Le=null,x=null}}}const r=new t,o=new n,a=new i;let l={};const c=new WeakMap;let u={},d={},f={},h=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,S=null,L=null,C=null,M=null,b=new yt(0,0,0),G=0,F=!1,K=null,ne=null,ee=null,I=null,se=null;const oe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,Me=0;const re=s.getParameter(s.VERSION);re.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(re)[1]),Q=Me>=1):re.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),Q=Me>=2);let W=null,xe={};const Be=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),ye=new mn().fromArray(Be),ke=new mn().fromArray(st);function Je(Z,Te,he,He){const te=new Uint8Array(4),J=s.createTexture();s.bindTexture(Z,J),s.texParameteri(Z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ce=0;ce<he;ce++)Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?s.texImage3D(Te,0,s.RGBA,1,1,He,0,s.RGBA,s.UNSIGNED_BYTE,te):s.texImage2D(Te+ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,te);return J}const dt={};dt[s.TEXTURE_2D]=Je(s.TEXTURE_2D,s.TEXTURE_2D,1),dt[s.TEXTURE_CUBE_MAP]=Je(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[s.TEXTURE_2D_ARRAY]=Je(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),dt[s.TEXTURE_3D]=Je(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ye(s.DEPTH_TEST),o.setFunc(xo),it(!1),Oe(rh),Ye(s.CULL_FACE),qe(zs);function Ye(Z){u[Z]!==!0&&(s.enable(Z),u[Z]=!0)}function nt(Z){u[Z]!==!1&&(s.disable(Z),u[Z]=!1)}function Ft(Z,Te){return f[Z]!==Te?(s.bindFramebuffer(Z,Te),f[Z]=Te,Z===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Te),Z===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Te),!0):!1}function gt(Z,Te){let he=p,He=!1;if(Z){he=h.get(Te),he===void 0&&(he=[],h.set(Te,he));const te=Z.textures;if(he.length!==te.length||he[0]!==s.COLOR_ATTACHMENT0){for(let J=0,ce=te.length;J<ce;J++)he[J]=s.COLOR_ATTACHMENT0+J;he.length=te.length,He=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,He=!0);He&&s.drawBuffers(he)}function Mt(Z){return v!==Z?(s.useProgram(Z),v=Z,!0):!1}const Ct={[pr]:s.FUNC_ADD,[kp]:s.FUNC_SUBTRACT,[Gp]:s.FUNC_REVERSE_SUBTRACT};Ct[Hp]=s.MIN,Ct[Vp]=s.MAX;const Pe={[Wp]:s.ZERO,[Xp]:s.ONE,[Yp]:s.SRC_COLOR,[sf]:s.SRC_ALPHA,[jp]:s.SRC_ALPHA_SATURATE,[Jp]:s.DST_COLOR,[Kp]:s.DST_ALPHA,[qp]:s.ONE_MINUS_SRC_COLOR,[rf]:s.ONE_MINUS_SRC_ALPHA,[$p]:s.ONE_MINUS_DST_COLOR,[Zp]:s.ONE_MINUS_DST_ALPHA,[Qp]:s.CONSTANT_COLOR,[e0]:s.ONE_MINUS_CONSTANT_COLOR,[t0]:s.CONSTANT_ALPHA,[n0]:s.ONE_MINUS_CONSTANT_ALPHA};function qe(Z,Te,he,He,te,J,ce,Le,x,H){if(Z===zs){m===!0&&(nt(s.BLEND),m=!1);return}if(m===!1&&(Ye(s.BLEND),m=!0),Z!==zp){if(Z!==g||H!==F){if((y!==pr||L!==pr)&&(s.blendEquation(s.FUNC_ADD),y=pr,L=pr),H)switch(Z){case vr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ai:s.blendFunc(s.ONE,s.ONE);break;case oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ah:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:zt("WebGLState: Invalid blending: ",Z);break}else switch(Z){case vr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ai:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case oh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",Z);break}T=null,S=null,C=null,M=null,b.set(0,0,0),G=0,g=Z,F=H}return}te=te||Te,J=J||he,ce=ce||He,(Te!==y||te!==L)&&(s.blendEquationSeparate(Ct[Te],Ct[te]),y=Te,L=te),(he!==T||He!==S||J!==C||ce!==M)&&(s.blendFuncSeparate(Pe[he],Pe[He],Pe[J],Pe[ce]),T=he,S=He,C=J,M=ce),(Le.equals(b)===!1||x!==G)&&(s.blendColor(Le.r,Le.g,Le.b,x),b.copy(Le),G=x),g=Z,F=!1}function Ke(Z,Te){Z.side===bn?nt(s.CULL_FACE):Ye(s.CULL_FACE);let he=Z.side===ei;Te&&(he=!he),it(he),Z.blending===vr&&Z.transparent===!1?qe(zs):qe(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);const He=Z.stencilWrite;a.setTest(He),He&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),rt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?Ye(s.SAMPLE_ALPHA_TO_COVERAGE):nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function it(Z){K!==Z&&(Z?s.frontFace(s.CW):s.frontFace(s.CCW),K=Z)}function Oe(Z){Z!==Op?(Ye(s.CULL_FACE),Z!==ne&&(Z===rh?s.cullFace(s.BACK):Z===Fp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):nt(s.CULL_FACE),ne=Z}function tt(Z){Z!==ee&&(Q&&s.lineWidth(Z),ee=Z)}function rt(Z,Te,he){Z?(Ye(s.POLYGON_OFFSET_FILL),(I!==Te||se!==he)&&(I=Te,se=he,o.getReversed()&&(Te=-Te,he=-he),s.polygonOffset(Te,he))):nt(s.POLYGON_OFFSET_FILL)}function ct(Z){Z?Ye(s.SCISSOR_TEST):nt(s.SCISSOR_TEST)}function Tt(Z){Z===void 0&&(Z=s.TEXTURE0+oe-1),W!==Z&&(s.activeTexture(Z),W=Z)}function _t(Z,Te,he){he===void 0&&(W===null?he=s.TEXTURE0+oe-1:he=W);let He=xe[he];He===void 0&&(He={type:void 0,texture:void 0},xe[he]=He),(He.type!==Z||He.texture!==Te)&&(W!==he&&(s.activeTexture(he),W=he),s.bindTexture(Z,Te||dt[Z]),He.type=Z,He.texture=Te)}function O(){const Z=xe[W];Z!==void 0&&Z.type!==void 0&&(s.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function $e(){try{s.compressedTexImage2D(...arguments)}catch(Z){zt("WebGLState:",Z)}}function Ge(){try{s.compressedTexImage3D(...arguments)}catch(Z){zt("WebGLState:",Z)}}function ge(){try{s.texSubImage2D(...arguments)}catch(Z){zt("WebGLState:",Z)}}function we(){try{s.texSubImage3D(...arguments)}catch(Z){zt("WebGLState:",Z)}}function Qe(){try{s.compressedTexSubImage2D(...arguments)}catch(Z){zt("WebGLState:",Z)}}function _e(){try{s.compressedTexSubImage3D(...arguments)}catch(Z){zt("WebGLState:",Z)}}function We(){try{s.texStorage2D(...arguments)}catch(Z){zt("WebGLState:",Z)}}function R(){try{s.texStorage3D(...arguments)}catch(Z){zt("WebGLState:",Z)}}function w(){try{s.texImage2D(...arguments)}catch(Z){zt("WebGLState:",Z)}}function z(){try{s.texImage3D(...arguments)}catch(Z){zt("WebGLState:",Z)}}function be(Z){return d[Z]!==void 0?d[Z]:s.getParameter(Z)}function ie(Z,Te){d[Z]!==Te&&(s.pixelStorei(Z,Te),d[Z]=Te)}function fe(Z){ye.equals(Z)===!1&&(s.scissor(Z.x,Z.y,Z.z,Z.w),ye.copy(Z))}function Ce(Z){ke.equals(Z)===!1&&(s.viewport(Z.x,Z.y,Z.z,Z.w),ke.copy(Z))}function de(Z,Te){let he=c.get(Te);he===void 0&&(he=new WeakMap,c.set(Te,he));let He=he.get(Z);He===void 0&&(He=s.getUniformBlockIndex(Te,Z.name),s.uniformBlockBinding(Te,He,He),he.set(Z,He))}function Se(Z,Te,he){const te=c.get(Te).get(Z);l[te]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,te,he),l[te]=he)}function Ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},W=null,xe={},f={},l={},h=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,S=null,L=null,C=null,M=null,b=new yt(0,0,0),G=0,F=!1,K=null,ne=null,ee=null,I=null,se=null,ye.set(0,0,s.canvas.width,s.canvas.height),ke.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ye,disable:nt,bindFramebuffer:Ft,drawBuffers:gt,useProgram:Mt,setBlending:qe,setMaterial:Ke,setFlipSided:it,setCullFace:Oe,setLineWidth:tt,setPolygonOffset:rt,setScissorTest:ct,activeTexture:Tt,bindTexture:_t,unbindTexture:O,compressedTexImage2D:$e,compressedTexImage3D:Ge,texImage2D:w,texImage3D:z,pixelStorei:ie,getParameter:be,updateUBOMapping:de,uniformBlockBinding:Se,texStorage2D:We,texStorage3D:R,texSubImage2D:ge,texSubImage3D:we,compressedTexSubImage2D:Qe,compressedTexSubImage3D:_e,scissor:fe,viewport:Ce,reset:Ue}}function p1(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,u=new WeakMap,d=new Set;let f;const h=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):To("canvas")}function y(R,w,z){let be=1;const ie=We(R);if((ie.width>z||ie.height>z)&&(be=z/Math.max(ie.width,ie.height)),be<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const fe=Math.floor(be*ie.width),Ce=Math.floor(be*ie.height);f===void 0&&(f=g(fe,Ce));const de=w?g(fe,Ce):f;return de.width=fe,de.height=Ce,de.getContext("2d").drawImage(R,0,0,fe,Ce),Dt("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+fe+"x"+Ce+")."),de}else return"data"in R&&Dt("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function T(R){return R.generateMipmaps}function S(R){s.generateMipmap(R)}function L(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(R,w,z,be,ie,fe=!1){if(R!==null){if(s[R]!==void 0)return s[R];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ce;be&&(Ce=e.get("EXT_texture_norm16"),Ce||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=w;if(w===s.RED&&(z===s.FLOAT&&(de=s.R32F),z===s.HALF_FLOAT&&(de=s.R16F),z===s.UNSIGNED_BYTE&&(de=s.R8),z===s.UNSIGNED_SHORT&&Ce&&(de=Ce.R16_EXT),z===s.SHORT&&Ce&&(de=Ce.R16_SNORM_EXT)),w===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(de=s.R8UI),z===s.UNSIGNED_SHORT&&(de=s.R16UI),z===s.UNSIGNED_INT&&(de=s.R32UI),z===s.BYTE&&(de=s.R8I),z===s.SHORT&&(de=s.R16I),z===s.INT&&(de=s.R32I)),w===s.RG&&(z===s.FLOAT&&(de=s.RG32F),z===s.HALF_FLOAT&&(de=s.RG16F),z===s.UNSIGNED_BYTE&&(de=s.RG8),z===s.UNSIGNED_SHORT&&Ce&&(de=Ce.RG16_EXT),z===s.SHORT&&Ce&&(de=Ce.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(de=s.RG8UI),z===s.UNSIGNED_SHORT&&(de=s.RG16UI),z===s.UNSIGNED_INT&&(de=s.RG32UI),z===s.BYTE&&(de=s.RG8I),z===s.SHORT&&(de=s.RG16I),z===s.INT&&(de=s.RG32I)),w===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(de=s.RGB8UI),z===s.UNSIGNED_SHORT&&(de=s.RGB16UI),z===s.UNSIGNED_INT&&(de=s.RGB32UI),z===s.BYTE&&(de=s.RGB8I),z===s.SHORT&&(de=s.RGB16I),z===s.INT&&(de=s.RGB32I)),w===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),z===s.UNSIGNED_INT&&(de=s.RGBA32UI),z===s.BYTE&&(de=s.RGBA8I),z===s.SHORT&&(de=s.RGBA16I),z===s.INT&&(de=s.RGBA32I)),w===s.RGB&&(z===s.UNSIGNED_SHORT&&Ce&&(de=Ce.RGB16_EXT),z===s.SHORT&&Ce&&(de=Ce.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(de=s.R11F_G11F_B10F)),w===s.RGBA){const Se=fe?Fa:sn.getTransfer(ie);z===s.FLOAT&&(de=s.RGBA32F),z===s.HALF_FLOAT&&(de=s.RGBA16F),z===s.UNSIGNED_BYTE&&(de=Se===fn?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&Ce&&(de=Ce.RGBA16_EXT),z===s.SHORT&&Ce&&(de=Ce.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function M(R,w){let z;return R?w===null||w===Li||w===wr?z=s.DEPTH24_STENCIL8:w===Si?z=s.DEPTH32F_STENCIL8:w===Mo&&(z=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Li||w===wr?z=s.DEPTH_COMPONENT24:w===Si?z=s.DEPTH_COMPONENT32F:w===Mo&&(z=s.DEPTH_COMPONENT16),z}function b(R,w){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bn&&R.minFilter!==Xn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function G(R){const w=new WeakRef(R);n.get(R).__ref=w,p.add(w),v.register(R,w,w)}function F(R){const w=n.get(R).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function K(R){ee(R.target)}function ne(R){I(R.target)}function ee(R){R.removeEventListener("dispose",K),F(R),oe(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function I(R){R.removeEventListener("dispose",ne),F(R),Me(R)}function se(){for(const R of p){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):ee(w))}p.clear(),d.clear()}function oe(R){const w=n.get(R);if(w.__webglInit===void 0)return;const z=R.source,be=h.get(z);if(be){const ie=be[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&Q(R),Object.keys(be).length===0&&h.delete(z)}n.remove(R)}function Q(R){const w=n.get(R);s.deleteTexture(w.__webglTexture);const z=R.source,be=h.get(z);delete be[w.__cacheKey],o.memory.textures--}function Me(R){const w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&ee(z),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let fe=0;fe<w.__webglFramebuffer[ie].length;fe++)s.deleteFramebuffer(w.__webglFramebuffer[ie][fe]);else s.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)s.deleteFramebuffer(w.__webglFramebuffer[ie]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const be=R.textures;for(let ie=0,fe=be.length;ie<fe;ie++){const Ce=n.get(be[ie]);Ce.__webglTexture&&(s.deleteTexture(Ce.__webglTexture),o.memory.textures--),n.remove(be[ie])}n.remove(R)}let re=0;function W(){re=0}function xe(){return re}function Be(R){re=R}function st(){const R=re;return R>=i.maxTextures&&Dt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),re+=1,R}function ye(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ke(R,w){const z=n.get(R);if(R.isVideoTexture&&Qe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const be=R.image;if(be===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ke(z,R,w);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+w)}function Je(R,w){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ke(z,R,w);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+w)}function dt(R,w){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ke(z,R,w);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+w)}function Ye(R,w){const z=n.get(R);if(R.version>0&&z.__version!==R.version){it(z,R,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+w)}const nt={[bi]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[Ia]:s.MIRRORED_REPEAT},Ft={[Bn]:s.NEAREST,[lf]:s.NEAREST_MIPMAP_NEAREST,[to]:s.NEAREST_MIPMAP_LINEAR,[Xn]:s.LINEAR,[Sa]:s.LINEAR_MIPMAP_NEAREST,[Gi]:s.LINEAR_MIPMAP_LINEAR},gt={[p0]:s.NEVER,[xf]:s.ALWAYS,[m0]:s.LESS,[gf]:s.LEQUAL,[g0]:s.EQUAL,[_f]:s.GEQUAL,[_0]:s.GREATER,[x0]:s.NOTEQUAL};function Mt(R,w){if(w.type===Si&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Xn||w.magFilter===Sa||w.magFilter===to||w.magFilter===Gi||w.minFilter===Xn||w.minFilter===Sa||w.minFilter===to||w.minFilter===Gi)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,nt[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,nt[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,nt[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ft[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ft[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,gt[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Bn||w.minFilter!==to&&w.minFilter!==Gi||w.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ct(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",K),G(w));const be=w.source;let ie=h.get(be);ie===void 0&&(ie={},h.set(be,ie));const fe=ye(w);if(fe!==R.__cacheKey){ie[fe]===void 0&&(ie[fe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ie[fe].usedTimes++;const Ce=ie[R.__cacheKey];Ce!==void 0&&(ie[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&Q(w)),R.__cacheKey=fe,R.__webglTexture=ie[fe].texture}return z}function Pe(R,w,z){return Math.floor(Math.floor(R/z)/w)}function qe(R,w,z,be){const fe=R.updateRanges;if(fe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,z,be,w.data);else{fe.sort((Z,Te)=>Z.start-Te.start);let Ce=0;for(let Z=1;Z<fe.length;Z++){const Te=fe[Ce],he=fe[Z],He=Te.start+Te.count,te=Pe(he.start,w.width,4),J=Pe(Te.start,w.width,4);he.start<=He+1&&te===J&&Pe(he.start+he.count-1,w.width,4)===te?Te.count=Math.max(Te.count,he.start+he.count-Te.start):(++Ce,fe[Ce]=he)}fe.length=Ce+1;const de=t.getParameter(s.UNPACK_ROW_LENGTH),Se=t.getParameter(s.UNPACK_SKIP_PIXELS),Ue=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Z=0,Te=fe.length;Z<Te;Z++){const he=fe[Z],He=Math.floor(he.start/4),te=Math.ceil(he.count/4),J=He%w.width,ce=Math.floor(He/w.width),Le=te,x=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,J),t.pixelStorei(s.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(s.TEXTURE_2D,0,J,ce,Le,x,z,be,w.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,de),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function Ke(R,w,z){let be=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(be=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(be=s.TEXTURE_3D);const ie=Ct(R,w),fe=w.source;t.bindTexture(be,R.__webglTexture,s.TEXTURE0+z);const Ce=n.get(fe);if(fe.version!==Ce.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const x=sn.getPrimaries(sn.workingColorSpace),H=w.colorSpace===us?null:sn.getPrimaries(w.colorSpace),q=w.colorSpace===us||x===H?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,q)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let Se=y(w.image,!1,i.maxTextureSize);Se=_e(w,Se);const Ue=r.convert(w.format,w.colorSpace),Z=r.convert(w.type);let Te=C(w.internalFormat,Ue,Z,w.normalized,w.colorSpace,w.isVideoTexture);Mt(be,w);let he;const He=w.mipmaps,te=w.isVideoTexture!==!0,J=Ce.__version===void 0||ie===!0,ce=fe.dataReady,Le=b(w,Se);if(w.isDepthTexture)Te=M(w.format===As,w.type),J&&(te?t.texStorage2D(s.TEXTURE_2D,1,Te,Se.width,Se.height):t.texImage2D(s.TEXTURE_2D,0,Te,Se.width,Se.height,0,Ue,Z,null));else if(w.isDataTexture)if(He.length>0){te&&J&&t.texStorage2D(s.TEXTURE_2D,Le,Te,He[0].width,He[0].height);for(let x=0,H=He.length;x<H;x++)he=He[x],te?ce&&t.texSubImage2D(s.TEXTURE_2D,x,0,0,he.width,he.height,Ue,Z,he.data):t.texImage2D(s.TEXTURE_2D,x,Te,he.width,he.height,0,Ue,Z,he.data);w.generateMipmaps=!1}else te?(J&&t.texStorage2D(s.TEXTURE_2D,Le,Te,Se.width,Se.height),ce&&qe(w,Se,Ue,Z)):t.texImage2D(s.TEXTURE_2D,0,Te,Se.width,Se.height,0,Ue,Z,Se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){te&&J&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,Te,He[0].width,He[0].height,Se.depth);for(let x=0,H=He.length;x<H;x++)if(he=He[x],w.format!==Ci)if(Ue!==null)if(te){if(ce)if(w.layerUpdates.size>0){const q=ud(he.width,he.height,w.format,w.type);for(const U of w.layerUpdates){const ae=he.data.subarray(U*q/he.data.BYTES_PER_ELEMENT,(U+1)*q/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,x,0,0,U,he.width,he.height,1,Ue,ae)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,x,0,0,0,he.width,he.height,Se.depth,Ue,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,x,Te,he.width,he.height,Se.depth,0,he.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,x,0,0,0,he.width,he.height,Se.depth,Ue,Z,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,x,Te,he.width,he.height,Se.depth,0,Ue,Z,he.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{te&&J&&t.texStorage2D(s.TEXTURE_2D,Le,Te,He[0].width,He[0].height);for(let x=0,H=He.length;x<H;x++)he=He[x],w.format!==Ci?Ue!==null?te?ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,x,0,0,he.width,he.height,Ue,he.data):t.compressedTexImage2D(s.TEXTURE_2D,x,Te,he.width,he.height,0,he.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?ce&&t.texSubImage2D(s.TEXTURE_2D,x,0,0,he.width,he.height,Ue,Z,he.data):t.texImage2D(s.TEXTURE_2D,x,Te,he.width,he.height,0,Ue,Z,he.data)}else if(w.isDataArrayTexture)if(te){if(J&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,Te,Se.width,Se.height,Se.depth),ce)if(w.layerUpdates.size>0){const x=ud(Se.width,Se.height,w.format,w.type);for(const H of w.layerUpdates){const q=Se.data.subarray(H*x/Se.data.BYTES_PER_ELEMENT,(H+1)*x/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,H,Se.width,Se.height,1,Ue,Z,q)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ue,Z,Se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Te,Se.width,Se.height,Se.depth,0,Ue,Z,Se.data);else if(w.isData3DTexture)te?(J&&t.texStorage3D(s.TEXTURE_3D,Le,Te,Se.width,Se.height,Se.depth),ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ue,Z,Se.data)):t.texImage3D(s.TEXTURE_3D,0,Te,Se.width,Se.height,Se.depth,0,Ue,Z,Se.data);else if(w.isFramebufferTexture){if(J)if(te)t.texStorage2D(s.TEXTURE_2D,Le,Te,Se.width,Se.height);else{let x=Se.width,H=Se.height;for(let q=0;q<Le;q++)t.texImage2D(s.TEXTURE_2D,q,Te,x,H,0,Ue,Z,null),x>>=1,H>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){const x=s.canvas;if(x.hasAttribute("layoutsubtree")||x.setAttribute("layoutsubtree","true"),Se.parentNode!==x){x.appendChild(Se),d.add(w),x.onpaint=H=>{const q=H.changedElements;for(const U of d)q.includes(U.image)&&(U.needsUpdate=!0)},x.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Se);else{const q=s.RGBA,U=s.RGBA,ae=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,q,U,ae,Se)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(He.length>0){if(te&&J){const x=We(He[0]);t.texStorage2D(s.TEXTURE_2D,Le,Te,x.width,x.height)}for(let x=0,H=He.length;x<H;x++)he=He[x],te?ce&&t.texSubImage2D(s.TEXTURE_2D,x,0,0,Ue,Z,he):t.texImage2D(s.TEXTURE_2D,x,Te,Ue,Z,he);w.generateMipmaps=!1}else if(te){if(J){const x=We(Se);t.texStorage2D(s.TEXTURE_2D,Le,Te,x.width,x.height)}ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ue,Z,Se)}else t.texImage2D(s.TEXTURE_2D,0,Te,Ue,Z,Se);T(w)&&w.mipmapsAutoUpdate===!0&&S(be),Ce.__version=fe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function it(R,w,z){if(w.image.length!==6)return;const be=Ct(R,w),ie=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const fe=n.get(ie);if(ie.version!==fe.__version||be===!0){t.activeTexture(s.TEXTURE0+z);const Ce=sn.getPrimaries(sn.workingColorSpace),de=w.colorSpace===us?null:sn.getPrimaries(w.colorSpace),Se=w.colorSpace===us||Ce===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Ue=w.isCompressedTexture||w.image[0].isCompressedTexture,Z=w.image[0]&&w.image[0].isDataTexture,Te=[];for(let U=0;U<6;U++)!Ue&&!Z?Te[U]=y(w.image[U],!0,i.maxCubemapSize):Te[U]=Z?w.image[U].image:w.image[U],Te[U]=_e(w,Te[U]);const he=Te[0],He=r.convert(w.format,w.colorSpace),te=r.convert(w.type);let J=C(w.internalFormat,He,te,w.normalized,w.colorSpace);const ce=w.isVideoTexture!==!0,Le=fe.__version===void 0||be===!0,x=ie.dataReady;let H=b(w,he);Mt(s.TEXTURE_CUBE_MAP,w);let q;if(w.isDepthTexture){if(J=M(w.format===As,w.type),Le)if(ce)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,J,he.width,he.height);else for(let U=0;U<6;U++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,J,he.width,he.height,0,He,te,null)}else if(Ue){ce&&Le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,H,J,he.width,he.height);for(let U=0;U<6;U++){q=Te[U].mipmaps;for(let ae=0;ae<q.length;ae++){const le=q[ae];w.format!==Ci?He!==null?ce?x&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae,0,0,le.width,le.height,He,le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae,J,le.width,le.height,0,le.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?x&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae,0,0,le.width,le.height,He,te,le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae,J,le.width,le.height,0,He,te,le.data)}}}else{if(q=w.mipmaps,ce&&Le){q.length>0&&H++;const U=We(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,H,J,U.width,U.height)}for(let U=0;U<6;U++)if(Z){ce?x&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Te[U].width,Te[U].height,He,te,Te[U].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,J,Te[U].width,Te[U].height,0,He,te,Te[U].data);for(let ae=0;ae<q.length;ae++){const Ze=q[ae].image[U].image;ce?x&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae+1,0,0,Ze.width,Ze.height,He,te,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae+1,J,Ze.width,Ze.height,0,He,te,Ze.data)}}else{ce?x&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,He,te,Te[U]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,J,He,te,Te[U]);for(let ae=0;ae<q.length;ae++){const le=q[ae];ce?x&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae+1,0,0,He,te,le.image[U]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae+1,J,He,te,le.image[U])}}}T(w)&&w.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),fe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Oe(R,w,z,be,ie,fe){const Ce=r.convert(z.format,z.colorSpace),de=r.convert(z.type),Se=C(z.internalFormat,Ce,de,z.normalized,z.colorSpace),Ue=n.get(w),Z=n.get(z);if(Z.__renderTarget=w,!Ue.__hasExternalTextures){const Te=Math.max(1,w.width>>fe),he=Math.max(1,w.height>>fe);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,fe,Se,Te,he,w.depth,0,Ce,de,null):t.texImage2D(ie,fe,Se,Te,he,0,Ce,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),we(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,ie,Z.__webglTexture,0,ge(w)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,be,ie,Z.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(R,w,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const be=w.depthTexture,ie=be&&be.isDepthTexture?be.type:null,fe=M(w.stencilBuffer,ie),Ce=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;we(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(w),fe,w.width,w.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(w),fe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,fe,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,R)}else{const be=w.textures;for(let ie=0;ie<be.length;ie++){const fe=be[ie],Ce=r.convert(fe.format,fe.colorSpace),de=r.convert(fe.type),Se=C(fe.internalFormat,Ce,de,fe.normalized,fe.colorSpace);we(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(w),Se,w.width,w.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(w),Se,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Se,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function rt(R,w,z){const be=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(w.depthTexture);ie.__renderTarget=w;const fe=be?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||fe.width!==w.width||fe.height!==w.height)&&(fe.width=w.width,fe.height=w.height,w.depthTexture.needsUpdate=!0),be?Ye(w.depthTexture,0):ke(w.depthTexture,0);const Ce=ie.__webglTexture,de=ge(w),Se=be?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,Ue=w.depthTexture.format===As?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Cs)we(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ue,Se,Ce,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Ue,Se,Ce,0);else if(w.depthTexture.format===As)we(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ue,Se,Ce,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Ue,Se,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(R){const w=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const be=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),be){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,be.removeEventListener("dispose",ie)};be.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=be}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let be=0;be<6;be++)rt(w.__webglFramebuffer[be],R,be);else R.texture.mipmaps.length>0?rt(w.__webglFramebuffer[0],R,0):rt(w.__webglFramebuffer,R,0);else if(z){w.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[be]),w.__webglDepthbuffer[be]===void 0)w.__webglDepthbuffer[be]=s.createRenderbuffer(),tt(w.__webglDepthbuffer[be],R,!1);else{const ie=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer[be];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,fe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),tt(w.__webglDepthbuffer,R,!1);else{const ie=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,fe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Tt(R,w,z){const be=n.get(R);w!==void 0&&Oe(be.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&ct(R)}function _t(R){const w=R.texture,z=n.get(R),be=n.get(w);R.addEventListener("dispose",ne),G(R);const ie=R.textures,fe=R.isWebGLCubeRenderTarget===!0,Ce=ie.length>1;if(Ce||(be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture()),be.__version=w.version,o.memory.textures++),fe){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(w.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let Se=0;Se<w.mipmaps.length;Se++)z.__webglFramebuffer[de][Se]=s.createFramebuffer()}else z.__webglFramebuffer[de]=s.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<w.mipmaps.length;de++)z.__webglFramebuffer[de]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let de=0,Se=ie.length;de<Se;de++){const Ue=n.get(ie[de]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&we(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){const Se=ie[de];z.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[de]);const Ue=r.convert(Se.format,Se.colorSpace),Z=r.convert(Se.type),Te=C(Se.internalFormat,Ue,Z,Se.normalized,Se.colorSpace,R.isXRRenderTarget===!0),he=ge(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,he,Te,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,z.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),tt(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,be.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,w);for(let de=0;de<6;de++)if(w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)Oe(z.__webglFramebuffer[de][Se],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se);else Oe(z.__webglFramebuffer[de],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);T(w)?S(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let de=0,Se=ie.length;de<Se;de++){const Ue=ie[de],Z=n.get(Ue);let Te=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Te=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,Z.__webglTexture),Mt(Te,Ue),Oe(z.__webglFramebuffer,R,Ue,s.COLOR_ATTACHMENT0+de,Te,0),T(Ue)&&S(Te)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,be.__webglTexture),Mt(de,w),w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)Oe(z.__webglFramebuffer[Se],R,w,s.COLOR_ATTACHMENT0,de,Se);else Oe(z.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,de,0);T(w)?S(de):w.mipmaps.length>0&&s.texParameteri(de,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ct(R)}function O(R){const w=R.textures;for(let z=0,be=w.length;z<be;z++){const ie=w[z];if(T(ie)&&ie.mipmapsAutoUpdate===!0){const fe=L(R),Ce=n.get(ie).__webglTexture;t.bindTexture(fe,Ce),S(fe),t.unbindTexture()}}}const $e=[];function Ge(R){if(R.samples>0){if(we(R)===!1){const w=R.textures,z=R.width,be=R.height;let ie=s.COLOR_BUFFER_BIT;const fe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(R),de=w.length>1;if(de)for(let Ue=0;Ue<w.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ue=0;Ue<w.length;Ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ue]);const Z=n.get(w[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Z,0)}s.blitFramebuffer(0,0,z,be,0,0,z,be,ie,s.NEAREST),l===!0&&($e.length=0,$e.push(s.COLOR_ATTACHMENT0+Ue),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&$e.push(fe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Ue=0;Ue<w.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ue]);const Z=n.get(w[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,Z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ge(R){return Math.min(i.maxSamples,R.samples)}function we(R){const w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Qe(R){const w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function _e(R,w){const z=R.colorSpace,be=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==gi&&z!==us&&(sn.getTransfer(z)===fn?(be!==Ci||ie!==pi)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",z)),w}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=W,this.getTextureUnits=xe,this.setTextureUnits=Be,this.setTexture2D=ke,this.setTexture2DArray=Je,this.setTexture3D=dt,this.setTextureCube=Ye,this.rebindTextures=Tt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=we,this.dispose=se}function m1(s,e){function t(n,i=us){let r;const o=sn.getTransfer(i);if(n===pi)return s.UNSIGNED_BYTE;if(n===_u)return s.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===cf)return s.BYTE;if(n===uf)return s.SHORT;if(n===Mo)return s.UNSIGNED_SHORT;if(n===gu)return s.INT;if(n===Li)return s.UNSIGNED_INT;if(n===Si)return s.FLOAT;if(n===ti)return s.HALF_FLOAT;if(n===ff)return s.ALPHA;if(n===pf)return s.RGB;if(n===Ci)return s.RGBA;if(n===Cs)return s.DEPTH_COMPONENT;if(n===As)return s.DEPTH_STENCIL;if(n===Qa)return s.RED;if(n===vu)return s.RED_INTEGER;if(n===ks)return s.RG;if(n===Mu)return s.RG_INTEGER;if(n===yu)return s.RGBA_INTEGER;if(n===ba||n===wa||n===Ta||n===Ea)if(o===fn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===_c||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===Mc||n===yc||n===Sc||n===bc||n===Na||n===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===Mc)return o===fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return r.COMPRESSED_R11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Dc||n===Ic||n===Nc||n===Uc||n===Oc||n===Fc||n===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===kc||n===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return o===fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Vc||n===Ua||n===Wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const g1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class x1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new If(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ai({vertexShader:g1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v1 extends gs{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null;const v=typeof XRWebGLBinding<"u",m=new x1,g={},y=t.getContextAttributes();let T=null,S=null;const L=[],C=[],M=new Ie;let b=null,G=null;const F=new ci;F.viewport=new mn;const K=new ci;K.viewport=new mn;const ne=[F,K],ee=new gg;let I=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ye){let ke=L[ye];return ke===void 0&&(ke=new Sl,L[ye]=ke),ke.getTargetRaySpace()},this.getControllerGrip=function(ye){let ke=L[ye];return ke===void 0&&(ke=new Sl,L[ye]=ke),ke.getGripSpace()},this.getHand=function(ye){let ke=L[ye];return ke===void 0&&(ke=new Sl,L[ye]=ke),ke.getHandSpace()};function oe(ye){const ke=C.indexOf(ye.inputSource);if(ke===-1)return;const Je=L[ke];Je!==void 0&&(Je.update(ye.inputSource,ye.frame,c||o),Je.dispatchEvent({type:ye.type,data:ye.inputSource}))}function Q(){i.removeEventListener("select",oe),i.removeEventListener("selectstart",oe),i.removeEventListener("selectend",oe),i.removeEventListener("squeeze",oe),i.removeEventListener("squeezestart",oe),i.removeEventListener("squeezeend",oe),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",Me);for(let ye=0;ye<L.length;ye++){const ke=C[ye];ke!==null&&(C[ye]=null,L[ye].disconnect(ke))}I=null,se=null,m.reset();for(const ye in g)delete g[ye];if(e.setRenderTarget(T),h=null,f=null,d=null,i=null,S=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),G!==null){const ye=G.camera;ye.fov=G.fov,ye.zoom=G.zoom,ye.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ye){r=ye,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ye){a=ye,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ye){c=ye},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ye){if(i=ye,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",oe),i.addEventListener("selectstart",oe),i.addEventListener("selectend",oe),i.addEventListener("squeeze",oe),i.addEventListener("squeezestart",oe),i.addEventListener("squeezeend",oe),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",Me),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Je=null,dt=null,Ye=null;y.depth&&(Ye=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Je=y.stencil?As:Cs,dt=y.stencil?wr:Li);const nt={colorFormat:t.RGBA8,depthFormat:Ye,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(nt),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ni(f.textureWidth,f.textureHeight,{format:Ci,type:pi,depthTexture:new Gs(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,Je),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Je={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,Je),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new ni(h.framebufferWidth,h.framebufferHeight,{format:Ci,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),st.setContext(i),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Me(ye){for(let ke=0;ke<ye.removed.length;ke++){const Je=ye.removed[ke],dt=C.indexOf(Je);dt>=0&&(C[dt]=null,L[dt].disconnect(Je))}for(let ke=0;ke<ye.added.length;ke++){const Je=ye.added[ke];let dt=C.indexOf(Je);if(dt===-1){for(let nt=0;nt<L.length;nt++)if(nt>=C.length){C.push(Je),dt=nt;break}else if(C[nt]===null){C[nt]=Je,dt=nt;break}if(dt===-1)break}const Ye=L[dt];Ye&&Ye.connect(Je)}}function re(ye,ke){ke===null?ye.matrixWorld.copy(ye.matrix):ye.matrixWorld.multiplyMatrices(ke.matrixWorld,ye.matrix),ye.matrixWorldInverse.copy(ye.matrixWorld).invert()}this.updateCamera=function(ye){if(i===null)return;let ke=ye.near,Je=ye.far;m.texture!==null&&(m.depthNear>0&&(ke=m.depthNear),m.depthFar>0&&(Je=m.depthFar)),ee.near=K.near=F.near=ke,ee.far=K.far=F.far=Je,(I!==ee.near||se!==ee.far)&&(i.updateRenderState({depthNear:ee.near,depthFar:ee.far}),I=ee.near,se=ee.far),ee.layers.mask=ye.layers.mask|6,F.layers.mask=ee.layers.mask&-5,K.layers.mask=ee.layers.mask&-3;const dt=ye.parent,Ye=ee.cameras;re(ee,dt);for(let nt=0;nt<Ye.length;nt++)re(Ye[nt],dt);ee.projectionMatrix.copy(F.projectionMatrix),ee.projectionMatrixInverse.copy(F.projectionMatrixInverse),G===null&&ye.isPerspectiveCamera&&(G={camera:ye,fov:ye.fov,zoom:ye.zoom}),W(ye,ee,dt)};function W(ye,ke,Je){Je===null?ye.matrix.copy(ke.matrixWorld):(ye.matrix.copy(Je.matrixWorld),ye.matrix.invert(),ye.matrix.multiply(ke.matrixWorld)),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.updateMatrixWorld(!0),ye.projectionMatrix.copy(ke.projectionMatrix),ye.projectionMatrixInverse.copy(ke.projectionMatrixInverse),ye.isPerspectiveCamera&&(ye.fov=Tr*2*Math.atan(1/ye.projectionMatrix.elements[5]),ye.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(ye){l=ye,f!==null&&(f.fixedFoveation=ye),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ye)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ee)},this.getCameraTexture=function(ye){return g[ye]};let xe=null;function Be(ye,ke){if(u=ke.getViewerPose(c||o),p=ke,u!==null){const Je=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let dt=!1;Je.length!==ee.cameras.length&&(ee.cameras.length=0,dt=!0);for(let gt=0;gt<Je.length;gt++){const Mt=Je[gt];let Ct=null;if(h!==null)Ct=h.getViewport(Mt);else{const qe=d.getViewSubImage(f,Mt);Ct=qe.viewport,gt===0&&(e.setRenderTargetTextures(S,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(S))}let Pe=ne[gt];Pe===void 0&&(Pe=new ci,Pe.layers.enable(gt),Pe.viewport=new mn,ne[gt]=Pe),Pe.matrix.fromArray(Mt.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Mt.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),gt===0&&(ee.matrix.copy(Pe.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),dt===!0&&ee.cameras.push(Pe)}const Ye=i.enabledFeatures;if(Ye&&Ye.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const gt=d.getDepthInformation(Je[0]);gt&&gt.isValid&&gt.texture&&m.init(gt,i.renderState)}if(Ye&&Ye.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let gt=0;gt<Je.length;gt++){const Mt=Je[gt].camera;if(Mt){let Ct=g[Mt];Ct||(Ct=new If,g[Mt]=Ct);const Pe=d.getCameraImage(Mt);Ct.sourceTexture=Pe}}}}for(let Je=0;Je<L.length;Je++){const dt=C[Je],Ye=L[Je];dt!==null&&Ye!==void 0&&Ye.update(dt,ke,c||o)}xe&&xe(ye,ke),ke.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ke}),p=null}const st=new ep;st.setAnimationLoop(Be),this.setAnimationLoop=function(ye){xe=ye},this.dispose=function(){}}}const M1=new Ut,up=new Yt;up.set(-1,0,0,0,1,0,0,0,1);function y1(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Wf(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ei&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ei&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),T=y.envMap,S=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(M1.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(up),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ei&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function S1(s,e,t,n){let i={},r={};function o(y,T){const S=T.program;n.uniformBlockBinding(y,S,i[y.id])}function a(y,T){let S=i[y.id];S===void 0&&(p(y),S=l(y),i[y.id]=S,y.addEventListener("dispose",m));const L=T.program;n.updateUBOMapping(y,L);const C=e.render.frame;r[y.id]!==C&&(c(y),r[y.id]=C)}function l(y){const T=s.createBuffer(),S=y.__size,L=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,S,L),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(y){const T=i[y.id],S=y.uniforms,L=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let C=0,M=S.length;C<M;C++){const b=S[C];if(Array.isArray(b))for(let G=0,F=b.length;G<F;G++)u(b[G],C,G,L);else u(b,C,0,L)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,T,S,L){if(f(y,T,S,L)===!0){const C=y.__offset,M=y.value;if(Array.isArray(M)){let b=0;for(let G=0;G<M.length;G++){const F=M[G],K=v(F,!0);d(F,y.__data,b),b+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,y.__data)}}function d(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function f(y,T,S,L){const C=y.value,M=T+"_"+S;if(Array.isArray(C)){L[M]===void 0&&(L[M]=[]);const b=L[M];let G=!1;for(let F=0;F<C.length;F++)h(C[F],b,F)===!0&&(G=!0);return G}return h(C,L,M)}function h(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{const L=T[S];if(typeof y=="number"||typeof y=="boolean"){if(L!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(L.equals(y)===!1)return L.copy(y),!0}}return!1}function p(y){const T=y.uniforms;let S=0;const L=16;for(let M=0,b=T.length;M<b;M++){const G=Array.isArray(T[M])?T[M]:[T[M]];for(let F=0,K=G.length;F<K;F++){const ne=G[F],ee=Array.isArray(ne.value)?ne.value:[ne.value],I=Array.isArray(T[M])||Array.isArray(ne.value);let se=S;for(let Q=0,Me=ee.length;Q<Me;Q++){const re=ee[Q],W=v(re,I),xe=S%L,Be=xe%W.boundary,st=xe+Be;S+=Be,st!==0&&L-st<W.storage&&(S+=L-st),Q===0&&(se=S),S+=W.storage}const oe=ne.type==="int"?Int32Array:ne.type==="uint"?Uint32Array:Float32Array;ne.__data=new oe((S-se)/Float32Array.BYTES_PER_ELEMENT),ne.__offset=se}}const C=S%L;return C>0&&(S+=L-C),y.__size=S,y.__cache={},this}function v(y,T){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){const T=y.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function g(){for(const y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}const b1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function w1(){return Oi===null&&(Oi=new tl(b1,16,16,ks,ti),Oi.name="DFG_LUT",Oi.minFilter=Xn,Oi.magFilter=Xn,Oi.wrapS=oi,Oi.wrapT=oi,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class T1{constructor(e={}){const{canvas:t=y0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=pi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=h,m=new Set([yu,Mu,vu]),g=new Set([pi,Li,Mo,wr,_u,xu]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let L=null,C=null;const M=[],b=[];let G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let K=!1,ne=null,ee=null,I=null,se=null;this._outputColorSpace=Un;let oe=0,Q=0,Me=null,re=-1,W=null;const xe=new mn,Be=new mn;let st=null;const ye=new yt(0);let ke=0,Je=t.width,dt=t.height,Ye=1,nt=null,Ft=null;const gt=new mn(0,0,Je,dt),Mt=new mn(0,0,Je,dt);let Ct=!1;const Pe=new Ao,qe=new Pu;let Ke=!1,it=!1;const Oe=new Ut,tt=new V,rt=new mn,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function _t(){return Me===null?Ye:1}let O=n;function $e(_,D){return t.getContext(_,D)}let Ge,ge,we,Qe,_e,We,R,w,z,be,ie,fe,Ce,de,Se,Ue,Z,Te,he,He,te,J,ce;try{const _={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cu}`),t.addEventListener("webglcontextlost",H,!1),t.addEventListener("webglcontextrestored",q,!1),t.addEventListener("webglcontextcreationerror",U,!1),O===null){const D="webgl2";if(O=$e(D,_),O===null)throw $e(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(_){throw t.removeEventListener("webglcontextlost",H,!1),t.removeEventListener("webglcontextrestored",q,!1),t.removeEventListener("webglcontextcreationerror",U,!1),zt("WebGLRenderer: "+_.message),_}function Le(){Ge=new Rv(O),Ge.init(),te=new m1(O,Ge),ge=new _v(O,Ge,e,te),we=new f1(O,Ge),ge.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),ee=O.createFramebuffer(),I=O.createFramebuffer(),se=O.createFramebuffer(),Qe=new Lv(O),_e=new QM,We=new p1(O,Ge,we,_e,ge,te,Qe),R=new Av(F),w=new Ig(O),J=new mv(O,w),z=new Cv(O,w,Qe,J),be=new Iv(O,z,w,J,Qe),Te=new Dv(O,ge,We),Se=new xv(_e),ie=new jM(F,R,Ge,ge,J,Se),fe=new y1(F,_e),Ce=new t1,de=new a1(Ge),Z=new pv(F,R,we,be,p,l),Ue=new d1(F,be,ge),ce=new S1(O,Qe,ge,we),he=new gv(O,Ge,Qe),He=new Pv(O,Ge,Qe),Qe.programs=ie.programs,F.capabilities=ge,F.extensions=Ge,F.properties=_e,F.renderLists=Ce,F.shadowMap=Ue,F.state=we,F.info=Qe}v!==pi&&(G=new Uv(v,t.width,t.height,a,i,r));const x=new v1(F,O);this.xr=x,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const _=Ge.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Ge.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Ye},this.setPixelRatio=function(_){_!==void 0&&(Ye=_,this.setSize(Je,dt,!1))},this.getSize=function(_){return _.set(Je,dt)},this.setSize=function(_,D,k=!0){if(x.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Je=_,dt=D,t.width=Math.floor(_*Ye),t.height=Math.floor(D*Ye),k===!0&&(t.style.width=_+"px",t.style.height=D+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(Je*Ye,dt*Ye).floor()},this.setDrawingBufferSize=function(_,D,k){Je=_,dt=D,Ye=k,t.width=Math.floor(_*k),t.height=Math.floor(D*k),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(v===pi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(xe)},this.getViewport=function(_){return _.copy(gt)},this.setViewport=function(_,D,k,$){_.isVector4?gt.set(_.x,_.y,_.z,_.w):gt.set(_,D,k,$),we.viewport(xe.copy(gt).multiplyScalar(_t()).round())},this.getScissor=function(_){return _.copy(Mt)},this.setScissor=function(_,D,k,$){_.isVector4?Mt.set(_.x,_.y,_.z,_.w):Mt.set(_,D,k,$),we.scissor(Be.copy(Mt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(_){we.setScissorTest(Ct=_)},this.setOpaqueSort=function(_){nt=_},this.setTransparentSort=function(_){Ft=_},this.getClearColor=function(_){return _.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,k=!0){let $=0;if(_){let B=!1;if(Me!==null){const ue=Me.texture.format;B=m.has(ue)}if(B){const ue=Me.texture.type,Ae=g.has(ue),Ee=Z.getClearColor(),Fe=Z.getClearAlpha(),Ve=Ee.r,ut=Ee.g,pt=Ee.b;Ae?(y[0]=Ve,y[1]=ut,y[2]=pt,y[3]=Fe,O.clearBufferuiv(O.COLOR,0,y)):(T[0]=Ve,T[1]=ut,T[2]=pt,T[3]=Fe,O.clearBufferiv(O.COLOR,0,T))}else $|=O.COLOR_BUFFER_BIT}D&&($|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),ne=_},this.dispose=function(){t.removeEventListener("webglcontextlost",H,!1),t.removeEventListener("webglcontextrestored",q,!1),t.removeEventListener("webglcontextcreationerror",U,!1),Z.dispose(),Ce.dispose(),de.dispose(),We.dispose(),_e.dispose(),R.dispose(),be.dispose(),z.dispose(),J.dispose(),ce.dispose(),ie.dispose(),x.dispose(),x.removeEventListener("sessionstart",ot),x.removeEventListener("sessionend",Vt),ft.stop()};function H(_){_.preventDefault(),Ba("WebGLRenderer: Context Lost."),K=!0}function q(){Ba("WebGLRenderer: Context Restored."),K=!1;const _=Qe.autoReset,D=Ue.enabled,k=Ue.autoUpdate,$=Ue.needsUpdate,B=Ue.type;Le(),Qe.autoReset=_,Ue.enabled=D,Ue.autoUpdate=k,Ue.needsUpdate=$,Ue.type=B}function U(_){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ae(_){const D=_.target;D.removeEventListener("dispose",ae),le(D)}function le(_){Ze(_),_e.remove(_)}function Ze(_){const D=_e.get(_).programs;D!==void 0&&(D.forEach(function(k){ie.releaseProgram(k)}),_.isShaderMaterial&&ie.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,k,$,B,ue){D===null&&(D=ct);const Ae=B.isMesh&&B.matrixWorld.determinantAffine()<0,Ee=pe(_,D,k,$,B);we.setMaterial($,Ae);let Fe=k.index,Ve=1;if($.wireframe===!0){if(Fe=z.getWireframeAttribute(k),Fe===void 0)return;Ve=2}const ut=k.drawRange,pt=k.attributes.position;let Xe=ut.start*Ve,Pt=(ut.start+ut.count)*Ve;ue!==null&&(Xe=Math.max(Xe,ue.start*Ve),Pt=Math.min(Pt,(ue.start+ue.count)*Ve)),Fe!==null?(Xe=Math.max(Xe,0),Pt=Math.min(Pt,Fe.count)):pt!=null&&(Xe=Math.max(Xe,0),Pt=Math.min(Pt,pt.count));const $t=Pt-Xe;if($t<0||$t===1/0)return;J.setup(B,$,Ee,k,Fe);let Rt,Lt=he;if(Fe!==null&&(Rt=w.get(Fe),Lt=He,Lt.setIndex(Rt)),B.isMesh)$.wireframe===!0?(we.setLineWidth($.wireframeLinewidth*_t()),Lt.setMode(O.LINES)):Lt.setMode(O.TRIANGLES);else if(B.isLine){let on=$.linewidth;on===void 0&&(on=1),we.setLineWidth(on*_t()),B.isLineSegments?Lt.setMode(O.LINES):B.isLineLoop?Lt.setMode(O.LINE_LOOP):Lt.setMode(O.LINE_STRIP)}else B.isPoints?Lt.setMode(O.POINTS):B.isSprite&&Lt.setMode(O.TRIANGLES);if(B.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))Lt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const on=B._multiDrawStarts,ht=B._multiDrawCounts,vn=B._multiDrawCount,Kt=Fe?w.get(Fe).bytesPerElement:1,Rn=_e.get($).currentProgram.getUniforms();for(let Tn=0;Tn<vn;Tn++)Rn.setValue(O,"_gl_DrawID",Tn),Lt.render(on[Tn]/Kt,ht[Tn])}else if(B.isInstancedMesh)Lt.renderInstances(Xe,$t,B.count);else if(k.isInstancedBufferGeometry){const on=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ht=Math.min(k.instanceCount,on);Lt.renderInstances(Xe,$t,ht)}else Lt.render(Xe,$t)};function St(_,D,k,$){ne!==null&&_.isNodeMaterial&&ne.setObject($,_),Ke===!0&&Se.setState(_,k,!1),_.transparent===!0&&_.side===bn&&_.forceSinglePass===!1?(_.side=ei,_.needsUpdate=!0,E(_,D,$),_.side=Rs,_.needsUpdate=!0,E(_,D,$),_.side=bn):E(_,D,$)}this.compile=function(_,D,k=null){k===null&&(k=_),ne!==null&&ne.renderStart(_,D,k),C=de.get(k),C.init(D),b.push(C),k.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(C.pushLight(B),B.castShadow&&C.pushShadow(B))}),_!==k&&_.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(C.pushLight(B),B.castShadow&&C.pushShadow(B))}),C.setupLights(),ne!==null&&ne.updateLights(C.state.lightsArray),it=this.localClippingEnabled,Ke=Se.init(this.clippingPlanes,it),Ke===!0&&Se.setGlobalState(this.clippingPlanes,D),ne!==null&&Ue.render(C.state.shadowsArray,k,D);const $=new Set;return _.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ue=B.material;if(ue)if(Array.isArray(ue))for(let Ae=0;Ae<ue.length;Ae++){const Ee=ue[Ae];St(Ee,k,D,B),$.add(Ee)}else St(ue,k,D,B),$.add(ue)}),C=b.pop(),ne!==null&&ne.renderEnd(),$},this.compileAsync=function(_,D,k=null){const $=this.compile(_,D,k);return new Promise(B=>{function ue(){if($.forEach(function(Ae){const Fe=_e.get(Ae).currentProgram;(Fe===void 0||Fe.isReady())&&$.delete(Ae)}),$.size===0){B(_);return}setTimeout(ue,10)}Ge.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let xt=null;function At(_){xt&&xt(_)}function ot(){ft.stop()}function Vt(){ft.start()}const ft=new ep;ft.setAnimationLoop(At),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(_){xt=_,x.setAnimationLoop(_),_===null?ft.stop():ft.start()},x.addEventListener("sessionstart",ot),x.addEventListener("sessionend",Vt),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;ne!==null&&ne.renderStart(_,D);const k=x.enabled===!0&&x.isPresenting===!0,$=G!==null&&(Me===null||k)&&G.begin(F,Me);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),x.enabled===!0&&x.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(x.cameraAutoUpdate===!0&&x.updateCamera(D),D=x.getCamera()),_.isScene===!0&&_.onBeforeRender(F,_,D,Me),C=de.get(_,b.length),C.init(D),C.state.textureUnits=We.getTextureUnits(),b.push(C),Oe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?qe.setFromArrayCamera(D):Pe.setFromProjectionMatrix(Oe,Pi,D.reversedDepth),it=this.localClippingEnabled,Ke=Se.init(this.clippingPlanes,it),L=Ce.get(_,M.length),L.init(),M.push(L),this.info.render.frame++,x.enabled===!0&&x.isPresenting===!0){const Ae=F.xr.getDepthSensingMesh();Ae!==null&&et(Ae,D,-1/0,F.sortObjects)}et(_,D,0,F.sortObjects),L.finish(),ne!==null&&ne.updateLights(C.state.lightsArray),F.sortObjects===!0&&L.sort(nt,Ft),Tt=x.enabled===!1||x.isPresenting===!1||x.hasDepthSensing()===!1,Tt&&Z.addToRenderList(L,_),this.info.autoReset===!0&&this.info.reset(),Ke===!0&&Se.beginShadows();const B=C.state.shadowsArray;if(Ue.render(B,_,D),Ke===!0&&Se.endShadows(),($&&G.hasRenderPass())===!1){const Ae=L.opaque,Ee=L.transmissive;if(C.setupLights(),D.isArrayCamera){const Fe=D.cameras;if(Ee.length>0)for(let Ve=0,ut=Fe.length;Ve<ut;Ve++){const pt=Fe[Ve];yn(Ae,Ee,_,pt)}Tt&&Z.render(_);for(let Ve=0,ut=Fe.length;Ve<ut;Ve++){const pt=Fe[Ve];bt(L,_,pt,pt.viewport)}}else Ee.length>0&&yn(Ae,Ee,_,D),Tt&&Z.render(_),bt(L,_,D)}Me!==null&&Q===0&&(We.updateMultisampleRenderTarget(Me),We.updateRenderTargetMipmap(Me)),$&&G.end(F),_.isScene===!0&&_.onAfterRender(F,_,D),J.resetDefaultState(),re=-1,W=null,b.pop(),b.length>0?(C=b[b.length-1],We.setTextureUnits(C.state.textureUnits),Ke===!0&&Se.setGlobalState(F.clippingPlanes,C.state.camera)):C=null,M.pop(),M.length>0?L=M[M.length-1]:L=null,ne!==null&&ne.renderEnd()};function et(_,D,k,$){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)k=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)C.pushLight(_),_.castShadow&&C.pushShadow(_);else if(_.isSprite){const Ae=D.isArrayCamera?qe:Pe;if(!_.frustumCulled||_.intersectsFrustum(Ae)){$&&rt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Oe);const Ee=be.update(_),Fe=_.material;Fe.visible&&L.push(_,Ee,Fe,k,rt.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){const Ae=D.isArrayCamera?qe:Pe;if(!_.frustumCulled||_.intersectsFrustum(Ae)){const Ee=be.update(_),Fe=_.material;if($&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),rt.copy(_.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),rt.copy(Ee.boundingSphere.center)),rt.applyMatrix4(_.matrixWorld).applyMatrix4(Oe)),Array.isArray(Fe)){const Ve=Ee.groups;for(let ut=0,pt=Ve.length;ut<pt;ut++){const Xe=Ve[ut],Pt=Fe[Xe.materialIndex];Pt&&Pt.visible&&L.push(_,Ee,Pt,k,rt.z,Xe,D)}}else Fe.visible&&L.push(_,Ee,Fe,k,rt.z,null,D)}}}const ue=_.children;for(let Ae=0,Ee=ue.length;Ae<Ee;Ae++)et(ue[Ae],D,k,$)}function bt(_,D,k,$){const{opaque:B,transmissive:ue,transparent:Ae}=_;C.setupLightsView(k),Ke===!0&&Se.setGlobalState(F.clippingPlanes,k),$&&we.viewport(xe.copy($)),B.length>0&&xn(B,D,k),ue.length>0&&xn(ue,D,k),Ae.length>0&&xn(Ae,D,k),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function yn(_,D,k,$){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[$.id]===void 0){const Xe=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[$.id]=new ni(1,1,{generateMipmaps:!0,type:Xe?ti:pi,minFilter:Gi,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sn.workingColorSpace})}const ue=C.state.transmissionRenderTarget[$.id],Ae=$.viewport||xe;ue.setSize(Ae.z*F.transmissionResolutionScale,Ae.w*F.transmissionResolutionScale);const Ee=F.getRenderTarget(),Fe=F.getActiveCubeFace(),Ve=F.getActiveMipmapLevel();F.setRenderTarget(ue),F.getClearColor(ye),ke=F.getClearAlpha(),ke<1&&F.setClearColor(16777215,.5),F.clear(),Tt&&Z.render(k);const ut=F.toneMapping;F.toneMapping=fs;const pt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),C.setupLightsView($),Ke===!0&&Se.setGlobalState(F.clippingPlanes,$),xn(_,k,$),We.updateMultisampleRenderTarget(ue),We.updateRenderTargetMipmap(ue),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Pt=0,$t=D.length;Pt<$t;Pt++){const Rt=D[Pt],{object:Lt,geometry:on,material:ht,group:vn}=Rt;if(ht.side===bn&&Lt.layers.test($.layers)){const Kt=ht.side;ht.side=ei,ht.needsUpdate=!0,Yn(Lt,k,$,on,ht,vn),ht.side=Kt,ht.needsUpdate=!0,Xe=!0}}Xe===!0&&(We.updateMultisampleRenderTarget(ue),We.updateRenderTargetMipmap(ue))}F.setRenderTarget(Ee,Fe,Ve),F.setClearColor(ye,ke),pt!==void 0&&($.viewport=pt),F.toneMapping=ut}function xn(_,D,k){const $=D.isScene===!0?D.overrideMaterial:null;for(let B=0,ue=_.length;B<ue;B++){const Ae=_[B],{object:Ee,geometry:Fe,group:Ve}=Ae;let ut=Ae.material;ut.allowOverride===!0&&$!==null&&(ut=$),Ee.layers.test(k.layers)&&Yn(Ee,D,k,Fe,ut,Ve)}}function Yn(_,D,k,$,B,ue){ne!==null&&B.isNodeMaterial&&ne.setObject(_,B),_.onBeforeRender(F,D,k,$,B,ue),_.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),B.onBeforeRender(F,D,k,$,_,ue),B.transparent===!0&&B.side===bn&&B.forceSinglePass===!1?(B.side=ei,B.needsUpdate=!0,F.renderBufferDirect(k,D,$,B,_,ue),B.side=Rs,B.needsUpdate=!0,F.renderBufferDirect(k,D,$,B,_,ue),B.side=bn):F.renderBufferDirect(k,D,$,B,_,ue),_.onAfterRender(F,D,k,$,B,ue)}function qn(_){let D=0;for(const k of _)k.texture!==null&&D++;return D}function E(_,D,k){D.isScene!==!0&&(D=ct);const $=_e.get(_),B=C.state.lights,ue=C.state.shadowsArray,Ae=B.state.version,Ee=ie.getParameters(_,B.state,ue,D,k,C.state.lightProbeGridArray),Fe=ie.getProgramCacheKey(Ee);let Ve=$.programs;$.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,$.fog=D.fog;const ut=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;$.envMap=R.get(_.envMap||$.environment,ut),$.envMapRotation=$.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Ve===void 0&&(_.addEventListener("dispose",ae),Ve=new Map,$.programs=Ve,$.programVariants=new Map);let pt=Ve.get(Fe);if(pt!==void 0){if($.currentProgram===pt&&$.lightsStateVersion===Ae)return j(_,Ee),pt}else Ee.uniforms=ie.getUniforms(_),ne!==null&&_.isNodeMaterial&&ne.build(_,k,Ee),_.onBeforeCompile(Ee,F),pt=ie.acquireProgram(Ee,Fe),Ve.set(Fe,pt),$.uniforms=Ee.uniforms;const Xe=$.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Xe.clippingPlanes=Se.uniform),j(_,Ee),$.needsLights=A(_),$.lightsStateVersion=Ae,$.needsLights&&(Xe.ambientLightColor.value=B.state.ambient,Xe.lightProbe.value=B.state.probe,Xe.sunLights.value=B.state.sun,Xe.sunLightShadows.value=B.state.sunShadow,Xe.directionalLights.value=B.state.directional,Xe.directionalLightShadows.value=B.state.directionalShadow,Xe.spotLights.value=B.state.spot,Xe.spotLightShadows.value=B.state.spotShadow,Xe.rectAreaLights.value=B.state.rectArea,Xe.ltc_1.value=B.state.rectAreaLTC1,Xe.ltc_2.value=B.state.rectAreaLTC2,Xe.pointLights.value=B.state.point,Xe.pointLightShadows.value=B.state.pointShadow,Xe.hemisphereLights.value=B.state.hemi,Xe.sunShadowMatrix.value=B.state.sunShadowMatrix,Xe.sunShadowCascade.value=B.state.sunShadowCascade,Xe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Xe.spotLightMatrix.value=B.state.spotLightMatrix,Xe.spotLightMap.value=B.state.spotLightMap,Xe.pointShadowMatrix.value=B.state.pointShadowMatrix),$.numLightProbeGrids=qn(C.state.lightProbeGridArray),$.currentProgram=pt,$.uniformsList=null,pt}function P(_,D,k,$,B){const ue=_e.get(_),Ae=ue.currentProgram.id+","+$+","+B;let Ee=ue.programVariants.get(Ae);return Ee===void 0?(Ee=E(_,D,k),ue.programVariants.set(Ae,Ee)):(ue.currentProgram=Ee,ue.uniformsList=null,ue.outputColorSpace=$,ue.toneMapping=B),Ee}function X(_){if(_.uniformsList===null){const D=_.currentProgram.getUniforms();_.uniformsList=Aa.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function j(_,D){const k=_e.get(_);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.batchingColor=D.batchingColor,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.instancingMorph=D.instancingMorph,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function pe(_,D,k,$,B){D.isScene!==!0&&(D=ct),We.resetTextureUnits();const ue=D.fog,Ae=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?D.environment:null,Ee=Me===null?F.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:sn.workingColorSpace,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ve=R.get($.envMap||Ae,Fe),ut=$.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pt=!!k.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xe=!!k.morphAttributes.position,Pt=!!k.morphAttributes.normal,$t=!!k.morphAttributes.color;let Rt=fs;$.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Rt=F.toneMapping);const Lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,on=Lt!==void 0?Lt.length:0,ht=_e.get($),vn=C.state.lights;if(Ke===!0&&(it===!0||_!==W)){const Wt=_===W&&$.id===re;Se.setState($,_,Wt)}let Kt=!1,Rn=!1;$.version===ht.__version?ht.needsLights&&ht.lightsStateVersion!==vn.state.version||B.isBatchedMesh&&ht.batching===!1||!B.isBatchedMesh&&ht.batching===!0||B.isBatchedMesh&&ht.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&ht.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&ht.instancing===!1||!B.isInstancedMesh&&ht.instancing===!0||B.isSkinnedMesh&&ht.skinning===!1||!B.isSkinnedMesh&&ht.skinning===!0||B.isInstancedMesh&&ht.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ht.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ht.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ht.instancingMorph===!1&&B.morphTexture!==null||ht.envMap!==Ve||$.fog===!0&&ht.fog!==ue||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Se.numPlanes||ht.numIntersection!==Se.numIntersection)||ht.vertexAlphas!==ut||ht.vertexTangents!==pt||ht.morphTargets!==Xe||ht.morphNormals!==Pt||ht.morphColors!==$t||ht.morphTargetsCount!==on||ht.numLightProbeGrids!==qn(C.state.lightProbeGridArray)?Kt=!0:(ht.outputColorSpace!==Ee||ht.toneMapping!==Rt)&&(Rn=!0):(Kt=!0,ht.__version=$.version);let Tn=ht.currentProgram;(Kt===!0||Rn===!0)&&(Tn=Rn===!0?P($,D,B,Ee,Rt):E($,D,B),ne&&$.isNodeMaterial&&ne.onUpdateProgram($,Tn,ht));let ui=!1,Vn=!1,Sn=!1;const Zt=Tn.getUniforms(),kt=ht.uniforms;if(we.useProgram(Tn.program)&&(ui=!0,Vn=!0,Sn=!0),$.id!==re&&(re=$.id,Vn=!0),ui||W!==_){we.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Zt.setValue(O,"projectionMatrix",_.projectionMatrix),Zt.setValue(O,"viewMatrix",_.matrixWorldInverse);const jt=Zt.map.cameraPosition;jt!==void 0&&jt.setValue(O,tt.setFromMatrixPosition(_.matrixWorld)),ge.logarithmicDepthBuffer&&Zt.setValue(O,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Zt.setValue(O,"isOrthographic",_.isOrthographicCamera===!0),W!==_&&(W=_,Vn=!0,Sn=!0)}if(ht.needsLights&&(vn.state.sunShadowMap.length>0&&Zt.setValue(O,"sunShadowMap",vn.state.sunShadowMap,We),vn.state.directionalShadowMap.length>0&&Zt.setValue(O,"directionalShadowMap",vn.state.directionalShadowMap,We),vn.state.spotShadowMap.length>0&&Zt.setValue(O,"spotShadowMap",vn.state.spotShadowMap,We),vn.state.pointShadowMap.length>0&&Zt.setValue(O,"pointShadowMap",vn.state.pointShadowMap,We)),B.isSkinnedMesh){Zt.setOptional(O,B,"bindMatrix"),Zt.setOptional(O,B,"bindMatrixInverse");const Wt=B.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Zt.setValue(O,"boneTexture",Wt.boneTexture,We))}B.isBatchedMesh&&(Zt.setOptional(O,B,"batchingTexture"),Zt.setValue(O,"batchingTexture",B._matricesTexture,We),Zt.setOptional(O,B,"batchingIdTexture"),Zt.setValue(O,"batchingIdTexture",B._indirectTexture,We),Zt.setOptional(O,B,"batchingColorTexture"),B._colorsTexture!==null&&Zt.setValue(O,"batchingColorTexture",B._colorsTexture,We));const ln=k.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Te.update(B,k,Tn),(Vn||ht.receiveShadow!==B.receiveShadow)&&(ht.receiveShadow=B.receiveShadow,Zt.setValue(O,"receiveShadow",B.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&D.environment!==null&&(kt.envMapIntensity.value=D.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=w1()),Vn){if(Zt.setValue(O,"toneMappingExposure",F.toneMappingExposure),ht.needsLights&&N(kt,Sn),ue&&$.fog===!0&&fe.refreshFogUniforms(kt,ue),fe.refreshMaterialUniforms(kt,$,Ye,dt,C.state.transmissionRenderTarget[_.id]),ht.needsLights&&ht.numLightProbeGrids>0){const Wt=S;let jt=0;for(const an of C.state.lightProbeGridArray)an.texture!==null&&(Wt.textures[jt]=an.texture,Wt.min[jt]=an.boundingBox.min,Wt.max[jt]=an.boundingBox.max,Wt.resolution[jt]=an.resolution,jt++);for(const an in Wt)Wt[an].length=jt;kt.probesSH.value=Wt.textures,kt.probesMin.value=Wt.min,kt.probesMax.value=Wt.max,kt.probesResolution.value=Wt.resolution}Aa.upload(O,X(ht),kt,We)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Aa.upload(O,X(ht),kt,We),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Zt.setValue(O,"center",B.center),Zt.setValue(O,"modelViewMatrix",B.modelViewMatrix),Zt.setValue(O,"normalMatrix",B.normalMatrix),Zt.setValue(O,"modelMatrix",B.matrixWorld),$.uniformsGroups!==void 0){const Wt=$.uniformsGroups;for(let jt=0,an=Wt.length;jt<an;jt++){const gn=Wt[jt];ce.update(gn,Tn),ce.bind(gn,Tn)}}return Tn}function N(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function A(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return Me},this.setRenderTargetTextures=function(_,D,k){const $=_e.get(_);$.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),_e.get(_.texture).__webglTexture=D,_e.get(_.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:k,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){const k=_e.get(_);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,k=0){Me=_,oe=D,Q=k;let $=null,B=!1,ue=!1;if(_){const Ee=_e.get(_);if(Ee.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(O.FRAMEBUFFER,Ee.__webglFramebuffer),xe.copy(_.viewport),Be.copy(_.scissor),st=_.scissorTest,we.viewport(xe),we.scissor(Be),we.setScissorTest(st),re=-1;return}else if(Ee.__webglFramebuffer===void 0)We.setupRenderTarget(_);else if(Ee.__hasExternalTextures)We.rebindTextures(_,_e.get(_.texture).__webglTexture,_e.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const ut=_.depthTexture;if(Ee.__boundDepthTexture!==ut){if(ut!==null&&_e.has(ut)&&(_.width!==ut.image.width||_.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(_)}}const Fe=_.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ue=!0);const Ve=_e.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ve[D])?$=Ve[D][k]:$=Ve[D],B=!0):_.samples>0&&We.useMultisampledRTT(_)===!1?$=_e.get(_).__webglMultisampledFramebuffer:Array.isArray(Ve)?$=Ve[k]:$=Ve,xe.copy(_.viewport),Be.copy(_.scissor),st=_.scissorTest}else xe.copy(gt).multiplyScalar(Ye).floor(),Be.copy(Mt).multiplyScalar(Ye).floor(),st=Ct;if(k!==0&&($=ee),we.bindFramebuffer(O.FRAMEBUFFER,$)&&we.drawBuffers(_,$),we.viewport(xe),we.scissor(Be),we.setScissorTest(st),B){const Ee=_e.get(_.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ee.__webglTexture,k)}else if(ue){const Ee=D;for(let Fe=0;Fe<_.textures.length;Fe++){const Ve=_e.get(_.textures[Fe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Fe,Ve.__webglTexture,k,Ee)}}else if(_!==null&&k!==0){const Ee=_e.get(_.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ee.__webglTexture,k)}re=-1};function ve(_){const D=_e.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=ge.textureFormatReadable(_.format),D.__typeReadable=ge.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,k,$,B,ue,Ae,Ee=0){if(!(_&&_.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=_e.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ae!==void 0&&(Fe=Fe[Ae],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){we.bindFramebuffer(O.FRAMEBUFFER,Fe);try{const Ve=_.textures[Ee],ut=Ve.format,pt=Ve.type;_.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee);const Xe=ve(Ve);if(Xe.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-$&&k>=0&&k<=_.height-B&&O.readPixels(D,k,$,B,te.convert(ut),te.convert(pt),ue)}finally{const Ve=Me!==null?_e.get(Me).__webglFramebuffer:null;we.bindFramebuffer(O.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(_,D,k,$,B,ue,Ae,Ee=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=_e.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ae!==void 0&&(Fe=Fe[Ae],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(D>=0&&D<=_.width-$&&k>=0&&k<=_.height-B){we.bindFramebuffer(O.FRAMEBUFFER,Fe);const Ve=_.textures[Ee],ut=Ve.format,pt=Ve.type;_.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee);const Xe=ve(Ve);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Pt),O.bufferData(O.PIXEL_PACK_BUFFER,ue.byteLength,O.STREAM_READ),O.readPixels(D,k,$,B,te.convert(ut),te.convert(pt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const $t=Me!==null?_e.get(Me).__webglFramebuffer:null;we.bindFramebuffer(O.FRAMEBUFFER,$t);const Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await S0(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Pt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ue),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Pt),O.deleteSync(Rt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,k=0){const $=Math.pow(2,-k),B=Math.floor(_.image.width*$),ue=Math.floor(_.image.height*$),Ae=D!==null?D.x:0,Ee=D!==null?D.y:0;We.setTexture2D(_,0),O.copyTexSubImage2D(O.TEXTURE_2D,k,0,0,Ae,Ee,B,ue),we.unbindTexture()},this.copyTextureToTexture=function(_,D,k=null,$=null,B=0,ue=0){let Ae,Ee,Fe,Ve,ut,pt,Xe,Pt,$t;const Rt=_.isCompressedTexture?_.mipmaps[ue]:_.image;if(k!==null)Ae=k.max.x-k.min.x,Ee=k.max.y-k.min.y,Fe=k.isBox3?k.max.z-k.min.z:1,Ve=k.min.x,ut=k.min.y,pt=k.isBox3?k.min.z:0;else{const Zt=Math.pow(2,-B);Ae=Math.floor(Rt.width*Zt),Ee=Math.floor(Rt.height*Zt),_.isDataArrayTexture?Fe=Rt.depth:_.isData3DTexture?Fe=Math.floor(Rt.depth*Zt):Fe=1,Ve=0,ut=0,pt=0}$!==null?(Xe=$.x,Pt=$.y,$t=$.z):(Xe=0,Pt=0,$t=0);const Lt=te.convert(D.format),on=te.convert(D.type);let ht;D.isData3DTexture?(We.setTexture3D(D,0),ht=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(We.setTexture2DArray(D,0),ht=O.TEXTURE_2D_ARRAY):(We.setTexture2D(D,0),ht=O.TEXTURE_2D),we.activeTexture(O.TEXTURE0),we.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),we.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),we.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);const vn=we.getParameter(O.UNPACK_ROW_LENGTH),Kt=we.getParameter(O.UNPACK_IMAGE_HEIGHT),Rn=we.getParameter(O.UNPACK_SKIP_PIXELS),Tn=we.getParameter(O.UNPACK_SKIP_ROWS),ui=we.getParameter(O.UNPACK_SKIP_IMAGES);we.pixelStorei(O.UNPACK_ROW_LENGTH,Rt.width),we.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt.height),we.pixelStorei(O.UNPACK_SKIP_PIXELS,Ve),we.pixelStorei(O.UNPACK_SKIP_ROWS,ut),we.pixelStorei(O.UNPACK_SKIP_IMAGES,pt);const Vn=_.isDataArrayTexture||_.isData3DTexture,Sn=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){const Zt=_e.get(_),kt=_e.get(D),ln=_e.get(Zt.__renderTarget),Wt=_e.get(kt.__renderTarget);we.bindFramebuffer(O.READ_FRAMEBUFFER,ln.__webglFramebuffer),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let jt=0;jt<Fe;jt++)Vn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.get(_).__webglTexture,B,pt+jt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.get(D).__webglTexture,ue,$t+jt)),O.blitFramebuffer(Ve,ut,Ve+Ae,ut+Ee,Xe,Pt,Xe+Ae,Pt+Ee,O.DEPTH_BUFFER_BIT,O.NEAREST);we.bindFramebuffer(O.READ_FRAMEBUFFER,null),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(B!==0||_.isRenderTargetTexture||_e.has(_)){const Zt=_e.get(_),kt=_e.get(D);we.bindFramebuffer(O.READ_FRAMEBUFFER,I),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,se);for(let ln=0;ln<Fe;ln++)Vn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.__webglTexture,B,pt+ln):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Zt.__webglTexture,B),Sn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.__webglTexture,ue,$t+ln):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,kt.__webglTexture,ue),B!==0?O.blitFramebuffer(Ve,ut,Ve+Ae,ut+Ee,Xe,Pt,Xe+Ae,Pt+Ee,O.COLOR_BUFFER_BIT,O.NEAREST):Sn?O.copyTexSubImage3D(ht,ue,Xe,Pt,$t+ln,Ve,ut,Ae,Ee):O.copyTexSubImage2D(ht,ue,Xe,Pt,Ve,ut,Ae,Ee);we.bindFramebuffer(O.READ_FRAMEBUFFER,null),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Sn?_.isDataTexture||_.isData3DTexture?O.texSubImage3D(ht,ue,Xe,Pt,$t,Ae,Ee,Fe,Lt,on,Rt.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(ht,ue,Xe,Pt,$t,Ae,Ee,Fe,Lt,Rt.data):O.texSubImage3D(ht,ue,Xe,Pt,$t,Ae,Ee,Fe,Lt,on,Rt):_.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ue,Xe,Pt,Ae,Ee,Lt,on,Rt.data):_.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ue,Xe,Pt,Rt.width,Rt.height,Lt,Rt.data):O.texSubImage2D(O.TEXTURE_2D,ue,Xe,Pt,Ae,Ee,Lt,on,Rt);we.pixelStorei(O.UNPACK_ROW_LENGTH,vn),we.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Kt),we.pixelStorei(O.UNPACK_SKIP_PIXELS,Rn),we.pixelStorei(O.UNPACK_SKIP_ROWS,Tn),we.pixelStorei(O.UNPACK_SKIP_IMAGES,ui),ue===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(ht),we.unbindTexture()},this.initRenderTarget=function(_){_e.get(_).__webglFramebuffer===void 0&&We.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?We.setTextureCube(_,0):_.isData3DTexture?We.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?We.setTexture2DArray(_,0):We.setTexture2D(_,0),we.unbindTexture()},this.resetState=function(){oe=0,Q=0,Me=null,we.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}}const Dd={type:"change"},Hu={type:"start"},hp={type:"end"},ma=new Lr,Id=new cs,E1=Math.cos(70*Er.DEG2RAD),On=new V,li=2*Math.PI,hn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kl=1e-6;class A1 extends Lg{constructor(e,t=null){super(e,t),this.state=hn.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xr.ROTATE,MIDDLE:xr.DOLLY,RIGHT:xr.PAN},this.touches={ONE:mr.ROTATE,TWO:mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new wn,this._lastTargetPosition=new V,this._quat=new wn().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cd,this._sphericalDelta=new cd,this._scale=1,this._panOffset=new V,this._rotateStart=new Ie,this._rotateEnd=new Ie,this._rotateDelta=new Ie,this._panStart=new Ie,this._panEnd=new Ie,this._panDelta=new Ie,this._dollyStart=new Ie,this._dollyEnd=new Ie,this._dollyDelta=new Ie,this._dollyDirection=new V,this._mouse=new Ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=C1.bind(this),this._onPointerDown=R1.bind(this),this._onPointerUp=P1.bind(this),this._onContextMenu=F1.bind(this),this._onMouseWheel=I1.bind(this),this._onKeyDown=N1.bind(this),this._onTouchStart=U1.bind(this),this._onTouchMove=O1.bind(this),this._onMouseDown=L1.bind(this),this._onMouseMove=D1.bind(this),this._interceptControlDown=B1.bind(this),this._interceptControlUp=z1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=hn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Dd),this.update(),this.state=hn.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;On.copy(t).sub(this.target),On.applyQuaternion(this._quat),this._spherical.setFromVector3(On),this.autoRotate&&this.state===hn.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=li:n>Math.PI&&(n-=li),i<-Math.PI?i+=li:i>Math.PI&&(i-=li),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(On.setFromSpherical(this._spherical),On.applyQuaternion(this._quatInverse),t.copy(this.target).add(On),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=On.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=On.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ma.origin.copy(this.object.position),ma.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ma.direction))<E1?this.object.lookAt(this.target):(Id.setFromNormalAndCoplanarPoint(this.object.up,this.target),ma.intersectPlane(Id,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Kl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kl||this._lastTargetPosition.distanceToSquared(this.target)>Kl?(this.dispatchEvent(Dd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?li/60*this.autoRotateSpeed*e:li/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){On.setFromMatrixColumn(t,0),On.multiplyScalar(-e),this._panOffset.add(On)}_panUp(e,t){this.screenSpacePanning===!0?On.setFromMatrixColumn(t,1):(On.setFromMatrixColumn(t,0),On.crossVectors(this.object.up,On)),On.multiplyScalar(e),this._panOffset.add(On)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;On.copy(i).sub(this.target);let r=On.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(li*this._rotateDelta.x/t.clientHeight),this._rotateUp(li*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(li*this._rotateDelta.x/t.clientHeight),this._rotateUp(li*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function R1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function C1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function P1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hp),this.state=hn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function L1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=hn.DOLLY;break;case xr.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=hn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=hn.ROTATE}break;case xr.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=hn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=hn.PAN}break;default:this.state=hn.NONE}this.state!==hn.NONE&&this.dispatchEvent(Hu)}function D1(s){switch(this.state){case hn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case hn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function I1(s){this.enabled===!1||this.enableZoom===!1||this.state!==hn.NONE||(s.preventDefault(),this.dispatchEvent(Hu),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(hp))}function N1(s){this.enabled!==!1&&this._handleKeyDown(s)}function U1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case mr.ROTATE:if(this.enableRotate===!1){this.state=hn.NONE;break}this._handleTouchStartRotate(s),this.state=hn.TOUCH_ROTATE;break;case mr.PAN:if(this.enablePan===!1){this.state=hn.NONE;break}this._handleTouchStartPan(s),this.state=hn.TOUCH_PAN;break;default:this.state=hn.NONE}break;case 2:switch(this.touches.TWO){case mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=hn.TOUCH_DOLLY_PAN;break;case mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=hn.TOUCH_DOLLY_ROTATE;break;default:this.state=hn.NONE}break;default:this.state=hn.NONE}this.state!==hn.NONE&&this.dispatchEvent(Hu)}function O1(s){switch(this._trackPointer(s),this.state){case hn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case hn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case hn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case hn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=hn.NONE}}function F1(s){this.enabled!==!1&&s.preventDefault()}function B1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ra={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Fr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const k1=new sl(-1,1,1,-1,0,1);class G1 extends dn{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}}const H1=new G1;class Vu{constructor(e){this._mesh=new Ot(H1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,k1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class qa extends Fr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ai?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Do.clone(e.uniforms),this.material=new ai({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Vu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Nd extends Fr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class V1 extends Fr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class W1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ie);this._width=n.width,this._height=n.height,t=new ni(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ti}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qa(Ra),this.copyPass.material.blending=zs,this.timer=new _g}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Nd!==void 0&&(o instanceof Nd?n=!0:o instanceof V1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const X1={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ie(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};class Y1 extends qa{constructor(){super(X1)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}}const ga={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class q1 extends Fr{constructor(){super(),this.isOutputPass=!0,this.uniforms=Do.clone(ga.uniforms),this.material=new Xf({name:ga.name,uniforms:this.uniforms,vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader}),this._fsQuad=new Vu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},sn.getTransfer(this._outputColorSpace)===fn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===du?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class K1 extends Fr{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new yt}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const Z1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new yt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Pr extends Fr{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ni(r,o,{type:ti,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new ni(r,o,{type:ti,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new ni(r,o,{type:ti,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Z1;this.highPassUniforms=Do.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ai({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Do.clone(Ra.uniforms),this.blendMaterial=new ai({uniforms:this.copyUniforms,vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader,premultipliedAlpha:!0,blending:Ai,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new yt,this._oldClearAlpha=1,this._basic=new Zn,this._fsQuad=new Vu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ie(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);const i=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new ai({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ai({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Pr.BlurDirectionX=new Ie(1,0);Pr.BlurDirectionY=new Ie(0,1);function al(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new dn;l.morphTargetsRelative=a;let c=0;for(let u=0;u<s.length;++u){const d=s[u];let f=0,h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const d=[];for(let f=0;f<s.length;++f){const h=s[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=s[f].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Ud(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][f]);const p=Ud(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Ud(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new zn(o,t,n);let l=0;for(let c=0;c<s.length;++c){const u=s[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<t;p++){const v=u.getComponent(f,p);a.setComponent(f+d,p,v)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Od(s,e){if(e===u0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Xc||e===mf){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Xc)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const Qn={fov:34,near:.5,far:900,home:{target:[0,0,2],position:[46,70,96]},minDistance:6,maxDistance:150,minPolarAngle:.12,maxPolarAngle:1.3,targetRadius:52,targetMinY:0,targetMaxY:4,minHeight:1.2},J1={library:[-.38,.92],court:[1,0]};function $1(s,e){const t=Mi[s],n=t.kind==="house"?Math.max(t.w,t.d)*1.15+8:t.r*1.6+7,i=J1[s]??e,r=Math.hypot(i[0],i[1]),[o,a]=r>0?[i[0]/r,i[1]/r]:[.45,.9];return{target:[t.x,1,t.z],position:[t.x+o*n,n*.85,t.z+a*n]}}function j1(s,e,t){if(!t||s<=0||e<=0)return null;const{left:n,right:i,top:r,bottom:o}=t;if(n+i>=s||r+o>=e)return null;const a=(i-n)/2,l=(o-r)/2;return a===0&&l===0?null:{x:a,y:l}}const Fd={x:0,y:0},eu=250;function Bd(s,e,t,n){if(n||t>=eu)return e;const r=1-(1-Math.max(0,t)/eu)**3;return{x:s.x+(e.x-s.x)*r,y:s.y+(e.y-s.y)*r}}const Zl={cold:"#5a2a10",one:"#f08a3c",busy:"#ffb15a"},Q1=4;function ey(s){const e=Math.max(0,Math.min(s,Q1));return{mouth:e===0?Zl.cold:e===1?Zl.one:Zl.busy,heat:.25+e*.35}}const ty=(s,e)=>e?0:Math.sin(s*9)*.08+Math.sin(s*23)*.05,dp={walk:"walk",type:"play_mobile_game",smash:"play_mobile_game",sit:"sit",readsit:"sit",drink:"sit",raise:"raise_hand"},Wu=new Set(["type","smash","readsit","sit","drink"]),ny=s=>dp[s]??"idle";function iy(s){return s.walking?"walk":s.needsYou&&s.hasRaise?"raise":s.needsYou||s.held?Wu.has(s.pose)?"sit":"idle":s.pose}const sy=new Set(["thinking","reading","writing","waiting"]);function ry(s,e){return!e.walking&&!e.held&&e.spot===ao[s]&&e.state!==null&&sy.has(e.state)}const oy=.55,ay={designer:[-1.6,-.5],frontend:[-2.1,-.5],backend:[1.1,-.5],reviewer:[2.4,-.5]},_a=s=>{const e=Kn[ao[s]],[t,n]=tf(Mi[e.room],...ay[s]);return{x:t,z:n,ry:Math.atan2(e.x-t,e.z-n)}},tu={designer:_a("designer"),frontend:_a("frontend"),backend:_a("backend"),reviewer:_a("reviewer")},ly=s=>Object.keys(tu).filter(e=>s.specialists[e].length>0),nu={lead:["garden-pond","court-well","yard-2"],designer:["garden-easel","garden-pond"],frontend:["yard-1","tavern-1"],backend:["tavern-2","yard-2"],reviewer:["court-bench","tavern-1"]},cy={lead:[8e3,15e3],others:[45e3,9e4]},uy=new Set(["frontend","backend"]);function Ka(s,e,t){const{room:n,pose:i}=Kn[e],r=uy.has(s)?n==="yard"?"sparks":i==="drink"?"mug":null:null;return{spot:e,clip:ny(i),prop:r,ms:t}}function hy(s,e,t){let n=(s^Math.imul(t+1,2654435761))>>>0;for(const i of e)n=Math.imul(n^i.charCodeAt(0),2246822507)>>>0;return()=>{n=n+1831565813>>>0;let i=n;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function zd(s,e,{seed:t,from:n=null,taken:i=new Set,reducedMotion:r=!1}){if(r)return Ka(s,Es[s],Number.POSITIVE_INFINITY);const o=hy(t,s,e),a=nu[s],l=Math.floor(o()*a.length),c=p=>!i.has(p),u=a.map((p,v)=>a[(l+v)%a.length]),d=u.find(p=>c(p)&&p!==n)??u.find(c)??Es[s],[f,h]=cy[s==="lead"?"lead":"others"];return Ka(s,d,Math.round(f+o()*(h-f)))}function dy(s,e,t,n,{seed:i,reducedMotion:r}){const o={},a={},l=c=>new Set(th.filter(u=>u!==c).map(u=>o[u]?.act.spot??s[u]?.act.spot??t[u].to??t[u].spot));for(const c of th){if(!e.has(c))continue;const u=t[c],d=s[c];if(!d){const v=zd(c,0,{seed:i,reducedMotion:r}).ms,m=l(c);if(!u.walking&&nu[c].includes(u.spot)&&!m.has(u.spot)){o[c]={n:0,act:Ka(c,u.spot,v),since:n};continue}const g=m.has(Es[c])?nu[c].find(y=>!m.has(y))??Es[c]:Es[c];o[c]={n:0,act:Ka(c,g,v),since:null},g!==Es[c]&&(a[c]=g);continue}const f=!u.walking&&u.spot===d.act.spot,h=d.since??(f?n:null);if(h===null||n-h<d.act.ms){o[c]=h===d.since?d:{...d,since:h};continue}const p=zd(c,d.n+1,{seed:i,from:d.act.spot,taken:l(c),reducedMotion:r});o[c]={n:d.n+1,act:p,since:null},p.spot!==u.spot&&(a[c]=p.spot)}return{runs:o,to:a}}const fy=2.5,kd=3e3,Wi=(s,e=Number.NEGATIVE_INFINITY)=>({spot:s,since:e,walk:null,holdUntil:null,next:null}),Xu=s=>({x:Kn[s].x,z:Kn[s].z});function py(s,e){const t=Kn[s],n=t.viaW?[{x:t.viaW[0],z:t.viaW[1],leave:t.anchor}]:[];return[Xu(s),...n,...ya(t.anchor,e)]}const my=s=>s.slice(1).reduce((e,t,n)=>e+Math.hypot(t.x-s[n].x,t.z-s[n].z),0);function Yu(s,e){let t=Math.max(0,e)/1e3*s.speed;const n=s.path;for(let r=1;r<n.length;r++){const o=n[r-1],a=n[r],l=Math.hypot(a.x-o.x,a.z-o.z);if(t<l-1e-9){const c=t/l;return{x:o.x+(a.x-o.x)*c,z:o.z+(a.z-o.z)*c,next:r,arrived:!1,heading:Math.atan2(a.x-o.x,a.z-o.z)}}t-=l}const i=n[n.length-1];return{x:i.x,z:i.z,next:n.length,arrived:!0,heading:Kn[s.to].ry}}function gy(s,e,t){const n=Yu(s,t-s.startedAt),i={x:n.x,z:n.z},r=s.path[n.next];return r?.node?[i,...ya(r.node,e)]:r?.leave?[i,r,...ya(r.leave,e)]:[i,...ya(Kn[s.to].anchor,e)]}function fp(s,e){return!s.walk||!Yu(s.walk,e-s.walk.startedAt).arrived?s:Wi(s.walk.to,s.walk.startedAt+my(s.walk.path)/s.walk.speed*1e3)}const pp=(s,e,t,n)=>({...Wi(s,t),walk:{path:py(s,e),to:e,startedAt:t,speed:n}});function Jl(s,e,t,n,i,r){const o=fp(s,t);return o.walk?o.walk.to===e?o:i?Wi(e,t):{...o,walk:{path:gy(o.walk,e,t),to:e,startedAt:t,speed:n*fy}}:o.holdUntil!==null?e===o.spot?Wi(o.spot,o.since):{...o,next:e}:r&&o.spot===r&&e!==r&&t-o.since<kd?{...o,next:e,holdUntil:o.since+kd}:o.spot===e?o:i?Wi(e,t):pp(o.spot,e,t,n)}function $l(s,e,t,n){return s.walk?fp(s,e):s.holdUntil===null||e<s.holdUntil?s:s.next?n?Wi(s.next,e):pp(s.spot,s.next,e,t):{...s,holdUntil:null}}function mp(s,e){return s.walk?Wi(s.walk.to,e):s.holdUntil!==null?Wi(s.next??s.spot,e):s}function _y(s,e,t){if(t){const i=mp(s,e).spot;return{...Xu(i),spot:i,track:!1}}const n=iu(s,e);return{x:n.x,z:n.z,spot:s.walk?s.walk.to:s.spot,track:n.walking}}const jl=(s,e)=>s.holdUntil!==null&&e<s.holdUntil;function iu(s,e){if(!s.walk)return{...Xu(s.spot),heading:Kn[s.spot].ry,walking:!1};const{x:t,z:n,heading:i,arrived:r}=Yu(s.walk,e-s.walk.startedAt);return{x:t,z:n,heading:i,walking:!r}}const{PI:tn}=Math,Gd=s=>{const e=Math.max(0,Math.min(1,s));return e*e*(3-2*e)};function xy(s,e,t,n,i){const{scene:r,M:o,COL:a,TEX:l,UP:c,toon:u,glow:d,mesh:f,at:h,rot:p,put:v,rr:m,pick:g,tiled:y,instanced:T}=s,{FLAGS:S,SPINNERS:L,skull:C,horns:M,flame:b,anvil:G,weaponRack:F,brazier:K,poleBanner:ne,skullPole:ee,barrel:I,well:se,bench:oe,stall:Q,lampPost:Me,crate:re,sack:W,torch:xe,dummy:Be,target:st,hay:ye,easel:ke,candle:Je,plantFlora:dt,bunk:Ye,chest:nt,hangingBanner:Ft,table:gt,partition:Mt,wolf:Ct,spikes:Pe,cart:qe,fence:Ke,skullCandle:it,tent:Oe,signPost:tt}=e,{patch:rt}=t,{buildHouse:ct,inH:Tt,outH:_t,onWall:O}=n,$e=new Cr({color:0,emissive:"#ff7a24",emissiveIntensity:1.4,roughness:1}),Ge=new Cr({color:0,emissive:"#ffd890",emissiveIntensity:2,roughness:1}),{fireLight:ge,chimneyTop:we,emberBase:Qe}=(()=>{const te=Mi.forge,J=new Re;J.position.set(te.x,0,te.z),r.add(J),r.add(i.forge);const ce=-.6,Le=new Re;Le.position.set(0,.16,ce),J.add(Le),Le.add(h(f(new Ri(1,24,0,tn),$e,!1),0,1.05,1.705)),Le.add(h(f(new cn(2,1.05),$e,!1),0,.53,1.705)),Le.add(h(f(new cn(1.4,.45),Ge,!1),0,.32,1.71));{const ae=new Re;for(let le=0;le<4;le++)ae.add(h(f(new De(.9-le*.08,.14,1.2-le*.1),le%2?o.redD:u("#5a3a2a")),0,.5+le*.16,0));ae.add(h(f(new De(1,.08,1.3),o.wood),0,.45,0)),ae.add(p(h(f(new je(.06,.1,1.2,8),o.iron),.7,.8,0),0,0,tn/2)),Le.add(h(ae,-2.9,0,.2))}const x=new Hi("#ff8a3a",14,16,2);x.position.set(0,1.4,2.8),Le.add(x),Le.updateMatrixWorld(!0);const H=Le.localToWorld(new V(0,10.9,-.5)),q=Le.localToWorld(new V(0,1,2));v(J,G(),-2.9,2.9,nf(-2.9,2.9,-3.9,3.9)+tn/2,.16);{const ae=new Re;ae.add(h(f(new De(1.5,.55,.7),o.wood),0,.27,0)),ae.add(p(h(f(new cn(1.35,.55),u("#3f6f8a",{emissive:"#28485a",emissiveIntensity:.4}),!1),0,.52,0),-tn/2,0,0)),v(J,ae,3.5,3,-.5,.16)}const U=[];for(let ae=0;ae<40;ae++)U.push({x:3.9+m(-.8,.8),y:.16+m(.05,.4),z:-2.4+m(-.7,.7),sx:m(.14,.22),sy:m(.1,.18),sz:m(.14,.22),ry:m(0,3),c:g(["#2e2a2c","#3a3538","#262224"])});T(new ki(1,0),U,{});for(let ae=0;ae<6;ae++)J.add(h(f(new rn(.05,6,4),d("#ff6a20",2.4),!1),3.9+m(-.5,.5),.3+m(0,.25),-2.4+m(-.4,.4)));v(J,F(4),-5.3,-2,Math.atan2(5.3,2),.16),v(J,F(4),5.7,.9,-tn/2,.16);{const ae=new Re;ae.add(h(f(new De(.9,.5,.5),o.wood),0,.25,0));const le=h(p(f(new je(.45,.45,.16,18),u("#8a8078")),0,0,tn/2),0,.8,0);ae.add(le),v(J,ae,-4.8,.2,.4,.16)}for(const ae of[.4,2,3.9,5.2])v(J,K(0),Math.cos(ae)*6.9,Math.sin(ae)*6.9,0,.16);return v(J,ne(4),-1.9,-3.8,0,.16),v(J,ne(4),1.9,-3.8,0,.16),v(J,ee(2.6),6,-3.6,0,.16),v(J,I(),-6,2,0,.16),{fireLight:x,chimneyTop:H,emberBase:q}})();{const te=Mi.court,J=new Re;J.position.set(te.x,0,te.z),r.add(J),v(J,se(),-5.8,2),v(J,oe(1.9,!0),-5.2,-4,0),v(J,Q(),6.2,1.2,-tn/2);{const ce=new Re;for(const Le of[-1,1])ce.add(h(f(new De(.12,2.2,.12),o.woodD),Le*.8,1.1,0));ce.add(h(f(new De(1.8,1.1,.08),o.wood),0,1.55,0));for(let Le=0;Le<6;Le++)ce.add(h(p(f(new cn(.34,.42),u(g(["#e6d9bc","#d8c8a0","#efe4cc"])),!1),0,0,m(-.15,.15)),-.6+Le%3*.6,1.8-Math.floor(Le/3)*.5,.05));ce.add(p(h(f(new De(2.1,.08,.4),o.red),0,2.2,.08),.4,0,0)),v(J,ce,5.6,-5.4,-tn/2)}v(J,Me(6),-5.8,-1),v(J,I(),8,-.6),v(J,re(.55),3.8,3.4,.3),v(J,W(),4.4,3),v(J,ee(2.4),-7.8,6);{const ce=new Re;ce.add(h(f(new De(1.6,.5,.6),o.wood),0,.25,0)),ce.add(p(h(f(new cn(1.45,.45),u("#3f6f8a"),!1),0,.47,0),-tn/2,0,0)),v(J,ce,-7.6,3.6,tn/2)}rt("dirt",te.x-4,te.z+.5,4.4,5.6,0,.013)}{const te=Mi.yard;if(te.kind==="house")throw new Error("the yard is an open area");const J=te.gate??0,ce=new Re;ce.position.set(te.x,0,te.z),r.add(ce),rt("sand",te.x,te.z,te.r+.6,te.r+.6,0,.014,5),ce.add(i.yard);{const Le=new Re,x=Math.cos(J),H=Math.sin(J);Le.position.set(x*te.r,0,H*te.r),Le.rotation.y=Math.atan2(x,H);for(const q of[-1,1])Le.add(h(xe(),q*1.55,2,.24));ce.add(Le),v(ce,ee(2.6),x*(te.r+1.6)-H*2.2,H*(te.r+1.6)+x*2.2),v(ce,ee(2.2),x*(te.r+1.6)+H*2.2,H*(te.r+1.6)-x*2.2)}v(ce,Be(),-3.2,2.1,tn),v(ce,Be(),1.6,3.2,tn),v(ce,st(),4.4,3.6,Math.atan2(-4.4,-3.6)),v(ce,F(4),-5.4,-2.6,Math.atan2(5.4,2.6)),v(ce,ye(),-5.6,3.8,.4),v(ce,ye(),-4.8,4.7,1.2),v(ce,p(ye(.36),0,0,0),-5.1,4.2,.8).position.y=.72;for(const Le of[2,3.4,4.6])v(ce,ne(3.4),Math.cos(Le)*(te.r-.7),Math.sin(Le)*(te.r-.7),Math.atan2(-Math.cos(Le),-Math.sin(Le)));v(ce,oe(1.8,!1),3,-4.6,Math.atan2(-3,4.6)),v(ce,I(),-.6,-5.8),v(ce,K(0,.9),Math.cos(J)*(te.r-1.2)-Math.sin(J)*1.8,Math.sin(J)*(te.r-1.2)+Math.cos(J)*1.8)}const _e={x:-30,z:-20,r:2.6,mouthA:0},We=l.ripple;We.wrapS=We.wrapT=bi;const R=new yt("#1f5f8c"),w=new yt("#6fb6d2"),z=new yt("#a6d8e6"),be="#bdb3c4",ie=te=>new Zn({map:We,color:be,vertexColors:!0,side:bn,polygonOffset:!0,polygonOffsetFactor:-1-te,polygonOffsetUnits:-4-te*4}),fe=new yt;function Ce(te,J,ce){const Le=Math.hypot(te-_e.x,J-_e.z),x=Gd(1-Le/_e.r);return fe.copy(w).lerp(R,x*.95),ce&&fe.lerp(z,ce*Gd((Le-_e.r)/1.2)*.45),[fe.r*1.27,fe.g*1.27,fe.b*1.27]}const de=2.2;{const Le=[],x=[],H=[],q=[],U=(N,A)=>{Le.push(N,.045,A),x.push(...Ce(N,A,0)),H.push(N/de,A/de)};U(_e.x,_e.z);for(let N=1;N<=5;N++)for(let A=0;A<72;A++){const ve=A/72*2*tn,_=_e.r*N/5;U(_e.x+Math.cos(ve)*_,_e.z+Math.sin(ve)*_)}for(let N=0;N<72;N++)q.push(0,1+(N+1)%72,1+N);for(let N=1;N<5;N++)for(let A=0;A<72;A++){const ve=1+(N-1)*72+A,_=1+(N-1)*72+(A+1)%72,D=ve+72,k=_+72;q.push(ve,_,D,_,k,D)}const ae=new dn;ae.setAttribute("position",new Nt(Le,3)),ae.setAttribute("color",new Nt(x,3)),ae.setAttribute("uv",new Nt(H,2)),ae.setIndex(q),r.add(f(ae,ie(0),!1));const le=La,Ze=le[0],St=Math.hypot(Ze[0]-_e.x,Ze[1]-_e.z),xt=(Ze[0]-_e.x)/St,At=(Ze[1]-_e.z)/St;_e.mouthA=Math.atan2(At,xt);const ot=[];for(let N=_e.r-1.2;N<St-.2;N+=.3)ot.push([_e.x+xt*N,_e.z+At*N]);ot.push(...le);const Vt=.7,ft=_e.r*_e.r,et=Math.sqrt(ft-1.5*1.5),bt=_e.r+.8,yn=-(et/1.5)*(bt-et),xn=N=>{const A=ot[N],ve=Math.hypot(A[0]-_e.x,A[1]-_e.z);if(ve<=et)return Math.sqrt(Math.max(0,ft-ve*ve))-.02;if(ve>=bt)return Vt;const _=(ve-et)/(bt-et),D=_*_,k=D*_;return(2*k-3*D+1)*1.48+(k-2*D+_)*yn+(-2*k+3*D)*Vt},Yn=[],qn=[],E=[],P=[],X=[-1,-.5,0,.5,1];for(let N=0;N<ot.length;N++){const A=ot[Math.max(0,N-1)],ve=ot[Math.min(ot.length-1,N+1)],_=ot[N],D=Math.hypot(ve[0]-A[0],ve[1]-A[1])||1,k=-(ve[1]-A[1])/D,$=(ve[0]-A[0])/D,B=xn(N);for(const ue of X){const Ae=_[0]+k*ue*B,Ee=_[1]+$*ue*B;Yn.push(Ae,.05,Ee),qn.push(...Ce(Ae,Ee,Math.abs(ue))),E.push(Ae/de,Ee/de)}if(N>0)for(let ue=0;ue<4;ue++){const Ae=(N-1)*5+ue,Ee=Ae+1,Fe=N*5+ue,Ve=Fe+1;P.push(Ae,Fe,Ee,Ee,Fe,Ve)}}const j=new dn;j.setAttribute("position",new Nt(Yn,3)),j.setAttribute("color",new Nt(qn,3)),j.setAttribute("uv",new Nt(E,2)),j.setIndex(P),r.add(f(j,ie(1),!1));const pe=[];for(let N=1;N<ot.length-1;N+=2){const A=ot[N];if(Math.hypot(A[0]-_e.x,A[1]-_e.z)<_e.r+.9)continue;const ve=ot[N-1],_=ot[N+1],D=Math.hypot(_[0]-ve[0],_[1]-ve[1])||1,k=-(_[1]-ve[1])/D,$=(_[0]-ve[0])/D,B=xn(N)+.16;for(const ue of[-1,1])pe.push({x:A[0]+k*ue*B,y:.06,z:A[1]+$*ue*B,sx:m(.25,.42),sy:m(.15,.25),sz:m(.25,.4),ry:m(0,3),c:g(["#8d837a","#80766e","#968b81","#6e665f"])})}T(new ki(1,0),pe,{})}for(const te of t.crossings){const J=i.bridge.clone();J.position.set(te.x,0,te.z),J.rotation.y=te.ang,J.scale.x=(te.len+.6)/3.4,r.add(J)}{const te=Mi.garden;if(te.kind==="house")throw new Error("the garden is an open area");const J=new Re;J.position.set(te.x,0,te.z),r.add(J);const ce=Math.atan2(4.6,5.6);J.add(i.garden);{const U=Math.cos(ce)*te.r,ae=Math.sin(ce)*te.r,le=new Re;le.position.set(U,0,ae),le.rotation.y=Math.atan2(Math.cos(ce),Math.sin(ce)),le.add(h(Me(0).children[2].clone(),0,2.6,0)),J.add(le)}const Le=[],x=[];for(let U=0;U<26;U++){const ae=U/26*2*tn;let le=Math.abs(ae-_e.mouthA);le=Math.min(le,2*tn-le),!(le<.62)&&Le.push({x:_e.x+Math.cos(ae)*2.75,y:.08,z:_e.z+Math.sin(ae)*2.75,sx:m(.25,.4),sy:m(.15,.25),sz:m(.25,.35),ry:m(0,3),c:g(["#8d837a","#80766e","#968b81"])})}for(let U=0;U<7;U++)x.push({x:_e.x+m(-1.6,1.6),y:.065,z:_e.z+m(-1.4,1.4),sx:m(.8,1.2),sz:m(.8,1.2),c:g(["#5f8a4a","#6e9452"])});T(new ki(1,0),Le,{}),T(new je(.22,.22,.02,12),x,{}),v(J,ke(),2.2,-4.3,Math.atan2(3-2.2,-3.4- -4.3)),v(J,oe(1.6,!0),-4.4,4.4,Math.atan2(3.4,-4.4));for(const[U,ae]of[[-5.6,-2.2],[4.9,-.6]]){const le=new Re;le.add(h(f(new je(.22,.28,.9,6),o.stone),0,.45,0)),le.add(h(f(new De(.5,.36,.5),o.stone),0,1.08,0)),le.add(h(f(new De(.3,.2,.52),d("#ffc070",1.6),!1),0,1.08,0)),le.add(h(f(new Ln(.48,.36,4),o.redD),0,1.44,0)),v(J,le,U,ae,tn/4)}{const U=new Re;U.add(h(f(new De(.9,.6,.6),o.stone),0,.3,0)),U.add(h(C(.26),0,.75,0));for(const ae of[-1,1])U.add(h(Je(.18),ae*.3,.6,.12));v(J,U,-4.4,-5.4,Math.atan2(4.4,5.4))}dt("tree_willow",1,te.x-6.2,te.z-2.8),dt("tree_cherry",.95,te.x+5.3,te.z-4.9),dt("tree_fruit",.85,te.x-3,te.z+6.2);const H=[];let q=0;for(;H.length<90&&q<4e3;){q++;const U=m(0,2*tn),ae=m(5.3,6.7),le=Math.cos(U)*ae,Ze=Math.sin(U)*ae;Math.min(Math.abs(U-ce),2*tn-Math.abs(U-ce))<.35||Math.hypot(le-3,Ze+3.4)<1.3||Math.hypot(le-2.2,Ze+4.3)<1||H.push({x:te.x+le,y:.18,z:te.z+Ze,sx:.9,sy:.9,sz:.9,c:g([a.red,a.bone,"#d98a3a",a.redL,"#e8c860"])})}T(new rn(.11,8,6),H,{})}const Se=y(l.water,1,6),Ue=[];{const te=La,[J,ce]=te[te.length-1],[Le,x]=te[te.length-3],H=Math.hypot(J-Le,ce-x),q=(J-Le)/H,U=(ce-x)/H,ae=new Ot(new cn(1.4,40),new Zn({map:Se,color:"#acb5c8",transparent:!0,opacity:.85,side:bn,depthWrite:!1}));ae.position.set(J+q*.9,-20+.05,ce+U*.9),ae.rotation.y=Math.atan2(q,U),r.add(ae);const le=new ms({map:l.soft,color:"#ffffff",transparent:!0,opacity:.5,depthWrite:!1});for(let Ze=0;Ze<9;Ze++){const St=new Vi(le);St.position.set(J+q*m(1,2.4),m(-38,-30),ce+U*m(1,2.4)+m(-1,1)),St.scale.setScalar(m(3,5.5)),r.add(St),Ue.push(St)}for(let Ze=0;Ze<4;Ze++){const St=new Vi(le);St.position.set(J+q*1,m(-.6,.3),ce+U*1+m(-.5,.5)),St.scale.setScalar(m(1,1.6)),r.add(St),Ue.push(St)}}for(const te of lu)if(te.kind==="hut"){const J=ct({...te,wallH:2.5},{id:te.id,pitch:.66,chimney:te.id==="barracks"?[1.4,-.6]:null});if(te.id==="barracks"&&(Tt(J,Ye(),-1.6,-.9),Tt(J,Ye(),.4,-.9),Tt(J,nt(),2.2,-1.6,-tn/2),Tt(J,K(0,.7),2.3,1.2),O(J,"W",F(3),0,Ht,.3),O(J,"S",Ft(.8,1.3),1.6,Ht+2.3,.04)),te.id==="store"){Tt(J,gt(1.6,.6,.9,o.wood),-1.2,-1.3);for(let ce=0;ce<4;ce++)Tt(J,re(.45),-1.8+ce*.4,-1.3).position.y=Ht+.95;Tt(J,I(),1.6,-1.2),Tt(J,I(.9),1.9,-.4),Tt(J,W(),.6,-1.3),Tt(J,W(),1,.6),Tt(J,re(.6),-1.8,.8,.3)}if(te.id==="stable"){const ce=f(new cn(te.w-.6,te.d-.6),o.straw,!1);ce.rotation.x=-tn/2,Tt(J,ce,0,0).position.y=Ht+.01;for(const Le of[-1,1.2])Tt(J,Mt(2.2,1.1),Le,-.6);Tt(J,Ct(),-2.2,-.3,.4),Tt(J,Ct(),.1,-.5,-.5).scale.setScalar(.9),Tt(J,ye(),2.4,-1,.2);{const Le=new Re;Le.add(h(f(new De(1.2,.4,.45),o.wood),0,.2,0)),Le.add(p(h(f(new cn(1.1,.36),u("#3f6f8a"),!1),0,.38,0),-tn/2,0,0)),Tt(J,Le,2.2,1)}}if(te.id==="granary"){for(let ce=0;ce<6;ce++)Tt(J,W(),-1.4+ce%3*.5,-1.2+Math.floor(ce/3)*.55);Tt(J,I(),1.5,-1.1);{const ce=f(new De(1.2,.8,.8),o.wood);ce.position.y=.4;const Le=new Re;Le.add(ce),Le.add(h(f(new De(1.1,.05,.7),o.straw),0,.78,0)),Tt(J,Le,1.2,.7)}}te.id==="barracks"&&(_t(J,F(4),-1.4,3.3),_t(J,Pe(2.6),3.8,3,.6),_t(J,ne(3),3.6,.6),_t(J,ee(2.4),-3.8,2.4)),te.id==="store"&&(_t(J,re(.7),-1.6,2.8,.2),_t(J,re(.5),-.9,3.1,.7),_t(J,W(),.6,2.9),_t(J,W(),1.1,3.2),_t(J,I(),2.3,2.9)),te.id==="stable"&&(_t(J,ye(),-2.8,2.6,.3),_t(J,ye(),-2,3,1.1),_t(J,qe(),2,3.4,-.3),Ke(J.g,[[-3.2,4.4],[3.2,4.4]],.9)),te.id==="granary"&&(_t(J,W(),-1.2,2.6),_t(J,W(),-.6,2.9),_t(J,W(),-1,3.3),_t(J,I(.9),1.6,2.7))}else if(te.kind==="windmill"){const J=new Re;J.position.set(te.x,0,te.z),J.add(h(f(new je(1.7,2.4,6.6,18),u("#ffffff",{map:y(l.castleWall,3,2.2)})),0,3.3,0)),J.add(h(f(new Ln(2.3,2.8,18),u("#ffffff",{map:y(l.roof,4,1.5)})),0,7.9,0)),J.add(h(f(new De(1,1.7,.2),o.woodD),0,.85,2.25));for(const[Le,x]of[[.6,3.6],[-.9,4.8]])J.add(h(p(f(new De(.5,.6,.1),o.pane,!1),0,Le,0),Math.sin(Le)*2,x,Math.cos(Le)*2));const ce=h(new Re,0,6.2,2);ce.add(p(f(new je(.22,.22,.5,10),o.woodD),tn/2,0,0));for(let Le=0;Le<4;Le++){const x=new Re;x.rotation.z=Le*tn/2,x.add(h(f(new De(.12,4.4,.08),o.woodD),0,2.3,.2)),x.add(h(f(new De(.9,3.4,.04),u("#e3d5b6",{side:bn})),.5,2.6,.24)),x.add(h(f(new De(.06,3.4,.06),o.wood),.95,2.6,.26)),ce.add(x)}J.add(ce),L.push({o:ce,axis:"z",v:.5}),J.add(h(W(),-1.6,0,2.6)),J.add(h(W(),-2.2,0,2.2)),r.add(J)}else if(te.kind==="watch"){const J=new Re;J.position.set(te.x,0,te.z),J.add(i.watch),J.add(h(K(0,.7),.6,6.5,-.6)),r.add(J)}else if(te.kind==="shrine"){const J=new Re;J.position.set(te.x,0,te.z),J.add(i.altar);for(const ce of[.9,2.5,4.1,5.6])J.add(h(it(),Math.cos(ce)*1.4,0,Math.sin(ce)*1.4));J.add(h(K(0,.8),1.6,0,1.4)),r.add(J),rt("dirt",te.x,te.z,3.4,3.4,0,.013)}else{const J=new Re;J.position.set(te.x,0,te.z),J.add(h(p(Oe(1.8,2.5,"#7a5a40"),0,Math.atan2(2.2,-1.6),0),-2.2,0,1.6)),J.add(h(p(Oe(1.6,2.3,"#6a2a22"),0,Math.atan2(-2,-2.2),0),2,0,2.2));for(let ce=0;ce<8;ce++){const Le=ce/8*2*tn;J.add(h(f(new ki(.18,0),o.stone),Math.cos(Le)*.55,.1,Math.sin(Le)*.55))}for(let ce=0;ce<3;ce++)J.add(p(h(f(new je(.07,.07,.8,6),o.woodD),0,.12,0),tn/2,ce*1.05,0));b(J,0,.12,0,1.8);for(const ce of[.6,2.4,4.4])J.add(h(p(f(new je(.2,.2,1.4,8),o.wood),0,-ce,tn/2),Math.cos(ce)*1.6,.2,Math.sin(ce)*1.6));J.add(h(ee(2.4),-3.2,0,-1.2)),J.add(h(I(),3.1,0,-.8)),r.add(J),rt("dirt",te.x,te.z,4.2,4,0,.013)}function Z(te,J,ce,Le=.018,x=o.dark){const H=new V(...J),q=new V(...ce),U=H.distanceTo(q),ae=f(new je(Le,Le,U,5),x,!1);return ae.position.copy(H).add(q).multiplyScalar(.5),ae.quaternion.setFromUnitVectors(c,q.clone().sub(H).normalize()),te.add(ae),ae}function Te(){const te=new Re,J=f(new rn(1,22,12,0,tn*2,tn/2,tn/2),u("#ffffff",{map:l.planks}));J.scale.set(2.7,1,1.15),te.add(J);const ce=f(new je(1,1,.1,24),o.woodL);ce.scale.set(2.62,1,1.1),te.add(h(ce,0,.02,0));const Le=f(new Pn(1,.06,6,36),o.woodD);Le.rotation.x=tn/2,Le.scale.set(2.68,1.13,1),Le.position.y=.14,te.add(Le),te.add(p(h(f(new je(.05,.08,1.6,8),o.woodD),3.2,.5,0),0,0,-1.2)),te.add(h(p(C(.32),0,tn/2,0),2.75,.32,0)),te.add(h(p(M(.8),0,tn/2,0),2.75,.42,0)),te.add(h(f(new je(.07,.09,2.8,8),o.woodD),.3,1.4,0));const x=h(new Re,.3,2.85,0);x.add(h(f(new De(.9,.36,.02),o.red),.45,0,0)),te.add(x),S.push(x);const H=h(new Re,-1.5,.06,0);H.add(h(f(new De(1.1,.8,1.1),u("#ffffff",{map:l.planks})),0,.4,0)),H.add(h(p(f(new je(.75,.75,1.3,3),u("#ffffff",{map:l.roof})),0,0,tn/2),0,1.05,0)),H.add(h(f(new De(.3,.3,.04),o.pane,!1),.56,.5,0)),te.add(H);const q=f(new rn(1,24,16),u("#ffffff",{map:l.balloon}));q.scale.set(3.6,1.5,1.7),q.position.y=4.4,te.add(q);const U=f(new Pn(1,.05,6,40),o.bone);U.rotation.x=tn/2,U.scale.set(3.62,1.72,1),U.position.y=4.1,te.add(U);for(const[le,Ze,St,xt]of[[2.6,1.15,2,.9],[2.6,-1.15,2,-.9],[-2.6,1.15,-2,.9],[-2.6,-1.15,-2,-.9],[0,1.7,0,1.12],[0,-1.7,0,-1.12]])Z(te,[le,4.05,Ze],[St,.16,xt]);const ae=h(new Re,-2.95,.65,0);ae.add(p(f(new je(.1,.1,.3,8),o.iron),0,0,tn/2));for(let le=0;le<3;le++){const Ze=h(new Re,0,0,0);Ze.rotation.x=le/3*tn*2,Ze.add(h(p(f(new De(.04,.75,.16),o.wood),.2,0,0),-.05,.4,0)),ae.add(Ze)}te.add(ae),L.push({o:ae,axis:"x",v:7}),te.add(h(f(new De(.06,.9,.7),o.redD),-2.75,.1,0));for(const le of[2.4,-2.4])te.add(h(f(new rn(.1,8,6),d("#ffc070",2.2),!1),le,.5,0));return te.add(h(re(.45),1.3,.07,.4)),te.add(h(I(.6),1.2,.07,-.45)),te}const he=Te(),He=Te();{const te=Bs.find(xt=>xt.id==="dock");if(!te)throw new Error("no dock road");const J=te.line,[ce,Le]=J[J.length-1],[x,H]=J[J.length-4],q=Math.hypot(ce-x,Le-H),U=(ce-x)/q,ae=(Le-H)/q,le=new Re;le.position.set(ce,0,Le),le.rotation.y=Math.atan2(U,ae),r.add(le),le.add(i.dock),le.add(h(re(.55),2.8,1.17,6.8));for(const[xt,At]of[[-1.5,3.2],[1.5,7.7],[-1.5,7.7]])le.add(h(f(new rn(.12,8,6),d("#ffc070",2.2),!1),xt,1.32,At));le.add(h(re(.6),-.85,.22,1.3)),le.add(h(re(.45),-.75,.22,2)),le.add(h(I(.85),.85,.22,1)),le.add(h(W(),.6,.22,3.6)),le.add(h(ne(3.4),-1.45,.22,.4)),he.position.set(4.1,-.4,5.6),he.rotation.y=-tn/2,le.add(he);const Ze=f(new De(1.6,.08,.7),o.woodL);Ze.position.set(2.3,.05,5.6),Ze.rotation.z=-.18,le.add(Ze);const St=h(new Re,-4.6,0,-3.8);St.add(h(xe(),-.2,1.6,1.3)),St.add(h(re(.6),1.9,0,.8)),St.add(h(I(),1.8,0,-.4)),le.add(St),le.add(h(p(tt("SKY DOCK"),0,tn/2,0),2.2,0,-2.4)),r.add(He),He.scale.setScalar(1.5),He.userData={a:1.2,r:96,y:15}}{const te=new Re;te.position.set(-44,0,26),r.add(te);for(const[J,ce,Le]of[[-2.4,-1.2,"#7a5a40"],[2.2,-2,"#6a2a22"],[.4,2.6,"#5a4a3a"]])te.add(h(p(Oe(1.8,2.6,Le),0,Math.atan2(-J,-ce),0),J,0,ce));for(let J=0;J<8;J++){const ce=J/8*2*tn;te.add(h(f(new ki(.18,0),o.stone),Math.cos(ce)*.55,.1,Math.sin(ce)*.55))}b(te,0,.1,0,1.8),te.add(h(ee(2.6),3.6,0,1.8)),te.add(h(ne(3),-3.6,0,1.6)),te.add(h(p(Pe(3),0,.6,0),4.6,0,-2.6)),rt("dirt",-44,26,5,4.6,.3,.013)}return rt("field",54,-8,6.5,4.2,.35,.013,3),rt("field",51,6,5.2,3.6,-.2,.013,3),rt("field",10,-44.5,6,3.6,.1,.013,3),v(r,Be(),55.5,-2.6,.4),v(r,ye(),48.6,-12.6,.4),v(r,ye(),49.4,-11.8,1.3),{mouthMat:$e,coreMat:Ge,fireLight:ge,chimneyTop:we,emberBase:Qe,waterTex:We,fallTex:Se,mists:Ue,skyBoat:he,airship:He}}const vy=["position","normal","uv"];function gp(s){return!(s instanceof mo)||s.transparent||s.emissive.getHex()!==0||s.emissiveMap||s.normalMap||s.bumpMap||s.alphaMap||s.aoMap||s.lightMap||s.displacementMap?s.uuid:[s.color.getHexString(),s.map?.uuid,s.gradientMap?.uuid,s.side,s.opacity,s.alphaTest,s.visible,s.fog,s.toneMapped,s.colorWrite,s.depthTest,s.depthWrite,s.polygonOffset,s.polygonOffsetFactor,s.polygonOffsetUnits,s.wireframe,s.shadowSide,s.customProgramCacheKey()].join("|")}function _p(s,e=new Set){if(!(s instanceof Ot)||s instanceof Uo||s instanceof Rf||s.children.length>0||Array.isArray(s.material)||!s.visible||s.renderOrder!==0||s.userData.noLine)return!1;const t=s.material,n=s.geometry;return t.transparent&&!e.has(t)||t.vertexColors||!t.depthWrite||t.isShaderMaterial||n.attributes.color?!1:!!n.attributes.normal&&(!!n.attributes.uv||!t.map)}function xp(s,e,t=!0){const n=s.geometry,i=n.index?n.toNonIndexed():n.clone();for(const r of Object.keys(i.attributes))vy.includes(r)||i.deleteAttribute(r);if(!i.attributes.uv){const r=i.attributes.position.count;i.setAttribute("uv",new zn(new Float32Array(r*2),2))}if(i.morphAttributes={},i.clearGroups(),i.applyMatrix4(e),t&&e.determinant()<0)for(const r of Object.values(i.attributes)){const{array:o,itemSize:a}=r;for(let l=0;l<o.length;l+=a*3)for(let c=0;c<a;c++){const u=l+a+c,d=l+a*2+c;[o[u],o[d]]=[o[d],o[u]]}}return i}function My(s,e,t=new Set){s.updateWorldMatrix(!0,!0);const n=s.matrixWorld.clone().invert(),i=new Map,r=o=>{if(o!==s&&e.has(o))return;for(const c of[...o.children])r(c);if(o===s||!_p(o,t))return;const a=[gp(o.material),o.castShadow,o.receiveShadow].join(),l=i.get(a);l?l.push(o):i.set(a,[o])};r(s);for(const o of i.values()){const a=o[0];if(!a||o.length<2)continue;const l=al(o.map(u=>xp(u,new Ut().multiplyMatrices(n,u.matrixWorld))),!1);if(!l)continue;const c=new Ot(l,a.material);c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,s.add(c);for(const u of o)u.removeFromParent()}}function Ca(s,e){for(const t of s.children)e.has(t)||(t.updateMatrix(),t.matrixAutoUpdate=!1,Ca(t,e))}const yy=[3,5,7,9,11];function Sy(s){const e=[];for(let t=0;t<s;t++)e.push(.39894*Math.exp(-.5*t*t/(s*s))/s);return new ai({defines:{KERNEL_RADIUS:s},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}const by=`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`,wy=`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`;function Ty(s){s.separableBlurMaterials.forEach((e,t)=>{e.dispose(),s.separableBlurMaterials[t]=Sy(yy[t]??3)}),s.materialHighPassFilter.fragmentShader=by,s.materialHighPassFilter.needsUpdate=!0,s.compositeMaterial.fragmentShader=wy,s.compositeMaterial.needsUpdate=!0,s.blendMaterial.premultipliedAlpha=!1,s.blendMaterial.needsUpdate=!0}function vp(s){const e=new Map,t=new Map,n=s.clone();return Mp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Mp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Mp(s.children[n],e.children[n],t)}class yp extends Ur{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Py(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Gy(t)}),this.register(function(t){return new Hy(t)}),this.register(function(t){return new Vy(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new By(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new zy(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new Hd(t,nn.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hd(t,nn.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wy(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=go.extractUrlBase(e);o=go.resolveURL(c,this.path)}else o=go.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Jf(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sp){try{o[nn.KHR_BINARY_GLTF]=new Xy(e)}catch(d){i&&i(d);return}r=JSON.parse(o[nn.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new sS(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case nn.KHR_MATERIALS_UNLIT:o[d]=new Ry;break;case nn.KHR_DRACO_MESH_COMPRESSION:o[d]=new Yy(r,this.dracoLoader);break;case nn.KHR_TEXTURE_TRANSFORM:o[d]=new qy;break;case nn.KHR_MESH_QUANTIZATION:o[d]=new Ky;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Ey(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function An(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const nn={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ay{constructor(e){this.parser=e,this.name=nn.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new yt(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],gi);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new jf(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hi(u),c.distance=d;break;case"spot":c=new dg(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class Ry{constructor(){this.name=nn.KHR_MATERIALS_UNLIT}getMaterialType(){return Zn}extendParams(e,t,n){const i=[];e.color=new yt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gi),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Un))}return Promise.all(i)}}class Cy{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Py{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(r,r)}return Promise.all(i)}}class Ly{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class Dy{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_DISPERSION}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Iy{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class Ny{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_SHEEN}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new yt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gi)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Un)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class Uy{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class Oy{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_VOLUME}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new yt().setRGB(r[0],r[1],r[2],gi),Promise.all(i)}}class Fy{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_IOR}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class By{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_SPECULAR}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new yt().setRGB(r[0],r[1],r[2],gi),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Un)),Promise.all(i)}}class zy{constructor(e){this.parser=e,this.name=nn.EXT_MATERIALS_BUMP}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class ky{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return An(this.parser,e,this.name)!==null?Ii:null}extendMaterialParams(e,t){const n=An(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class Gy{constructor(e){this.parser=e,this.name=nn.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Hy{constructor(e){this.parser=e,this.name=nn.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class Vy{constructor(e){this.parser=e,this.name=nn.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class Hd{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,u=i.count,d=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,i.mode,i.filter).then(function(h){return h.buffer}):o.ready.then(function(){const h=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(h),u,d,f,i.mode,i.filter),h})})}else return null}}class Wy{constructor(e){this.name=nn.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==vi.TRIANGLES&&c.mode!==vi.TRIANGLE_STRIP&&c.mode!==vi.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],f=c[0].count,h=[];for(const p of d){const v=new Ut,m=new V,g=new wn,y=new V(1,1,1),T=new Uo(p.geometry,p.material,f);for(let L=0;L<f;L++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,L),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,L),l.SCALE&&y.fromBufferAttribute(l.SCALE,L),T.setMatrixAt(L,v.compose(m,g,y));let S=null;for(const L in l)if(L==="_COLOR_0"){const C=l[L];T.instanceColor=new za(C.array,C.itemSize,C.normalized)}else if(L!=="TRANSLATION"&&L!=="ROTATION"&&L!=="SCALE"){if(S===null){const M=T.geometry;S=new dn,S.name=M.name;for(const b in M.attributes)S.setAttribute(b,M.attributes[b]);for(const b in M.morphAttributes)S.morphAttributes[b]=M.morphAttributes[b];M.index!==null&&S.setIndex(M.index),S.morphTargetsRelative=M.morphTargetsRelative;for(const b of M.groups)S.addGroup(b.start,b.count,b.materialIndex);M.boundingBox!==null&&(S.boundingBox=M.boundingBox.clone()),M.boundingSphere!==null&&(S.boundingSphere=M.boundingSphere.clone()),S.drawRange.start=M.drawRange.start,S.drawRange.count=M.drawRange.count,S.userData=Object.assign({},M.userData),T.geometry=S}const C=l[L];S.setAttribute(L,new za(C.array,C.itemSize,C.normalized))}Mn.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),h.push(T)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}}const Sp="glTF",$r=12,Vd={JSON:1313821514,BIN:5130562};class Xy{constructor(e){this.name=nn.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,$r),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-$r,r=new DataView(e,$r);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Vd.JSON){const c=new Uint8Array(e,$r+o,a);this.content=n.decode(c)}else if(l===Vd.BIN){const c=$r+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Yy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nn.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const d=su[u]||u.toLowerCase();a[d]=o[u]}for(const u in e.attributes){const d=su[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],h=Sr[f.componentType];c[d]=h.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){i.decodeDracoFile(u,function(h){for(const p in h.attributes){const v=h.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}d(h)},a,c,gi,f)})})}}class qy{constructor(){this.name=nn.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Ky{constructor(){this.name=nn.KHR_MESH_QUANTIZATION}}class bp extends Dr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,d=(n-t)/u,f=d*d,h=f*d,p=e*c,v=p-c,m=-2*h+3*f,g=h-f,y=1-m,T=g-f+d;for(let S=0;S!==a;S++){const L=o[v+S+a],C=o[v+S+l]*u,M=o[p+S+a],b=o[p+S]*u;r[S]=y*L+T*C+m*M+g*b}return r}}const Zy=new wn;class Jy extends bp{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Zy.fromArray(r).normalize().toArray(r),r}}const vi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wd={9728:Bn,9729:Xn,9984:lf,9985:Sa,9986:to,9987:Gi},Xd={33071:oi,33648:Ia,10497:bi},Ql={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},su={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$y={CUBICSPLINE:void 0,LINEAR:So,STEP:yo},ec={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Cr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rs})),s.DefaultMaterial}function Os(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Qy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(n){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(f)}if(i){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],d=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function eS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tS(s){let e;const t=s.extensions&&s.extensions[nn.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tc(t.attributes):e=s.indices+":"+tc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+tc(s.targets[n]);return e}function tc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ru(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const iS=new Ut;class sS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ey,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new cg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new mg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Os(r,a,i),Fi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nn.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(go.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ql[i.type],a=Sr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new zn(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Ql[i.type],c=Sr[i.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,f=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(h&&h!==d){const g=Math.floor(f/h),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let T=t.cache.get(y);T||(v=new c(a,g*h,i.count*h/u),T=new Ef(v,h/u),t.cache.add(y,T)),m=new Eo(T,l,f%h/u,p)}else a===null?v=new c(i.count*l):v=new c(a,f,i.count*l),m=new zn(v,l,p);if(i.sparse!==void 0){const g=Ql.SCALAR,y=Sr[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,L=new y(o[1],T,i.sparse.count*g),C=new c(o[2],S,i.sparse.count*l);a!==null&&(m=new zn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let M=0,b=L.length;M<b;M++){const G=L[M];if(m.setX(G,C[M*l]),l>=2&&m.setY(G,C[M*l+1]),l>=3&&m.setZ(G,C[M*l+2]),l>=4&&m.setW(G,C[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Wd[f.magFilter]||Xn,u.minFilter=Wd[f.minFilter]||Gi,u.wrapS=Xd[f.wrapS]||bi,u.wrapT=Xd[f.wrapT]||bi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Bn&&u.minFilter!==Xn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(h,p){t.parse(f,h,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const h=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(h,p){let v=h;t.isImageBitmapLoader===!0&&(v=function(m){const g=new kn(m);g.needsUpdate=!0,h(g)}),t.load(go.resolveURL(f,r.path),v,void 0,p)})})}const d=u.then(function(f){return c===!0&&a.revokeObjectURL(l),Fi(f,o),f.userData.mimeType=o.mimeType||nS(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nn.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[nn.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[nn.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new ho,mi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Pf,mi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Cr}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[nn.KHR_MATERIALS_UNLIT]){const d=i[nn.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new yt(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gi),a.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Un)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=bn);const u=r.alphaMode||ec.OPAQUE;if(u===ec.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ec.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Zn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Zn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Zn){const d=r.emissiveFactor;a.emissive=new yt().setRGB(d[0],d[1],d[2],gi)}return r.emissiveTexture!==void 0&&o!==Zn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Un)),Promise.all(c).then(function(){const d=new o(a);return r.name&&(d.name=r.name),Fi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Os(i,d,r),d})}createUniqueName(e){const t=pn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nn.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Yd(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=tS(c),d=i[u];if(d)o.push(d.promise);else{let f;c.extensions&&c.extensions[nn.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Yd(new dn,c,t),c.mode===vi.TRIANGLE_STRIP?f=f.then(h=>Od(h,mf)):c.mode===vi.TRIANGLE_FAN&&(f=f.then(h=>Od(h,Xc))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?jy(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let h=0,p=u.length;h<p;h++){const v=u[h],m=o[h];let g;const y=c[h];if(m.mode===vi.TRIANGLES||m.mode===vi.TRIANGLE_STRIP||m.mode===vi.TRIANGLE_FAN||m.mode===void 0){const T=r.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");T&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&S?new Rf(v,y):new Ot(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===vi.LINES)g=new um(v,y);else if(m.mode===vi.LINE_STRIP)g=new Lu(v,y);else if(m.mode===vi.LINE_LOOP)g=new hm(v,y);else if(m.mode===vi.POINTS)g=new no(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&eS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Fi(g,r),m.extensions&&Os(i,g,m),t.assignFinalMaterial(g),d.push(g)}for(let h=0,p=d.length;h<p;h++)t.associations.set(d[h],{meshes:e,primitives:h});if(d.length===1)return r.extensions&&Os(i,d[0],r),d[0];const f=new Re;r.extensions&&Os(i,f,r),t.associations.set(f,{meshes:e});for(let h=0,p=d.length;h<p;h++)f.add(d[h]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ci(Er.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new sl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const d=o[c];if(d){a.push(d);const f=new Ut;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Cu(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,f=i.channels.length;d<f;d++){const h=i.channels[d],p=i.samplers[h.sampler],v=h.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){const f=d[0],h=d[1],p=d[2],v=d[3],m=d[4],g=[];for(let T=0,S=f.length;T<S;T++){const L=f[T],C=h[T],M=p[T],b=v[T],G=m[T];if(L===void 0)continue;L.updateMatrix&&L.updateMatrix();const F=n._createAnimationTracks(L,C,M,b,G);if(F)for(let K=0;K<F.length;K++)g.push(F[K])}const y=new Jc(r,void 0,g);return Fi(y,i),y})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const u=c[0],d=c[1],f=c[2];f!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(f,iS)});for(let h=0,p=d.length;h<p;h++)u.add(d[h]);if(u.userData.pivot!==void 0&&d.length>0){const h=u.userData.pivot,p=d[0];u.pivot=new V().fromArray(h),u.position.x-=h[0],u.position.y-=h[1],u.position.z-=h[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Cf:c.length>1?u=new Re:c.length===1?u=c[0]:u=new Mn,u!==c[0])for(let d=0,f=c.length;d<f;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Fi(u,r),r.extensions&&Os(n,u,r),r.matrix!==void 0){const d=new Ut;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Re;n.name&&(r.name=i.createUniqueName(n.name)),Fi(r,n),n.extensions&&Os(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++){const f=l[u];f.parent!==null?r.add(vp(f)):r.add(f)}const c=u=>{const d=new Map;for(const[f,h]of i.associations)(f instanceof mi||f instanceof kn)&&d.set(f,h);return u.traverse(f=>{const h=i.associations.get(f);h!=null&&d.set(f,h)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];function c(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}ws[r.path]===ws.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ws[r.path]){case ws.weights:u=Io;break;case ws.rotation:u=No;break;case ws.translation:case ws.scale:u=Xa;break;default:n.itemSize===1?u=Io:u=Xa;break}const d=i.interpolation!==void 0?$y[i.interpolation]:So,f=this._getArrayFromAccessor(n);for(let h=0,p=l.length;h<p;h++){const v=new u(l[h]+"."+ws[r.path],t.array,f,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ru(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof No?Jy:bp;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function rS(s,e,t){const n=e.attributes,i=new Yi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){const u=ru(Sr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new V,l=new V;for(let c=0,u=r.length;c<u;c++){const d=r[c];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],h=f.min,p=f.max;if(h!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(h[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(h[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(h[2]),Math.abs(p[2]))),f.normalized){const v=ru(Sr[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new qi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Yd(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=su[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return sn.workingColorSpace!==gi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${sn.workingColorSpace}" not supported.`),Fi(s,e),rS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Qy(s,e.targets,t):s})}const oS="/assets/altar-BLnKV2Du.glb",aS="/assets/backend-0N1rHeCk.glb",lS="/assets/bridge-ETZK_L1i.glb",cS="/assets/designer-DbLc0S5w.glb",uS="/assets/dock-Dz4b5cxY.glb",hS="/assets/flora-7jxy9LaY.glb",dS="/assets/forge-DNia5kCh.glb",fS="/assets/frontend-BagVIkFr.glb",pS="/assets/garden-iFD0puy8.glb",mS="/assets/gate-CLzj2aEg.glb",gS="/assets/house_library-a_INcIO_.glb",_S="/assets/house_studio-prPn7xt-.glb",xS="/assets/house_tavern-DhJciONJ.glb",vS="/assets/house_war-CErgsJUC.glb",MS="/assets/house_workshop-DizOAfBl.glb",yS="/assets/lead-B8dKTGTU.glb",SS="/assets/reviewer-CjFLqSzL.glb",bS="/assets/towers-DiePBDd1.glb",wS="/assets/underside-CtDt-w8A.glb",TS="/assets/walls-DL6hLM5P.glb",ES="/assets/watch-D_FLfKo1.glb",AS="/assets/yard-BCXHtimJ.glb",RS="/assets/backend-BO6EdEPd.jpg",CS="/assets/designer-3Dfjr5eY.jpg",PS="/assets/frontend-ChC8gXK4.jpg",LS="/assets/lead-BVut_pmU.jpg",DS="/assets/reviewer-r8WJ7XTx.jpg",IS=Object.assign({"../models/altar.glb":oS,"../models/backend.glb":aS,"../models/bridge.glb":lS,"../models/designer.glb":cS,"../models/dock.glb":uS,"../models/flora.glb":hS,"../models/forge.glb":dS,"../models/frontend.glb":fS,"../models/garden.glb":pS,"../models/gate.glb":mS,"../models/house_library.glb":gS,"../models/house_studio.glb":_S,"../models/house_tavern.glb":xS,"../models/house_war.glb":vS,"../models/house_workshop.glb":MS,"../models/lead.glb":yS,"../models/reviewer.glb":SS,"../models/towers.glb":bS,"../models/underside.glb":wS,"../models/walls.glb":TS,"../models/watch.glb":ES,"../models/yard.glb":AS}),ou={underside:"static",walls:"static",towers:"static",gate:"static",forge:"static",house_war:"parts",house_workshop:"parts",house_tavern:"parts",house_library:"parts",house_studio:"parts",yard:"static",watch:"static",dock:"static",bridge:"static",altar:"static",garden:"static",flora:"parts"},zi=["lead","designer","frontend","backend","reviewer"],NS=Object.assign({"../models/backend.jpg":RS,"../models/designer.jpg":CS,"../models/frontend.jpg":PS,"../models/lead.jpg":LS,"../models/reviewer.jpg":DS});function qu(s){const e=IS[`../models/${s}.glb`];if(!e)throw new Error(`no model ${s} in the bundle`);return e}function US(s){const e=NS[`../models/${s}`];if(!e)throw new Error(`no texture ${s} in the bundle`);return e}const nc=new Ut,OS=new Ut;function wp(s){const e=new Set;return s.scene.traverse(t=>{const n=t.userData.woa_q;if(n&&(nc.makeScale(n[3],n[3],n[3]).setPosition(n[0],n[1],n[2]),t.matrix.compose(t.position,t.quaternion,t.scale).multiply(OS.copy(nc).invert()),t.matrix.decompose(t.position,t.quaternion,t.scale)),!(t instanceof Ot)||e.has(t.geometry))return;const i=t.geometry;e.add(i);for(const[o,a]of Object.entries(i.attributes)){if(o==="skinIndex"||a.array instanceof Float32Array&&!("isInterleavedBufferAttribute"in a))continue;const l=a.itemSize,c=new Float32Array(a.count*l);for(let u=0;u<a.count;u++)c[u*l]=a.getX(u),l>1&&(c[u*l+1]=a.getY(u)),l>2&&(c[u*l+2]=a.getZ(u)),l>3&&(c[u*l+3]=a.getW(u));i.setAttribute(o,new zn(c,l))}const r=n||t.parent?.userData.woa_q;r&&i.applyMatrix4(nc.makeScale(r[3],r[3],r[3]).setPosition(r[0],r[1],r[2])),i.attributes.normal||i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}),s}function Tp(s,e){const t=e,n=t.emissive;return n&&n.r+n.g+n.b>.01?s.glow("#"+n.getHexString(),Math.min(2.6,Math.round((t.emissiveIntensity||1)*40)/100)):s.toon("#"+t.color.getHexString())}const FS=s=>s.isMeshStandardMaterial===!0;function Ep(s,e){const t=new Map;return e.traverse(n=>{if(!(n instanceof Ot))return;const i=Tp(s,n.material),r=n.geometry,o=r.index?r.toNonIndexed():r.clone();for(const l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&o.deleteAttribute(l);o.applyMatrix4(n.matrixWorld);const a=t.get(i);a?a.push(o):t.set(i,[o])}),t}function BS(s,e){e.scene.updateMatrixWorld(!0);const t=new Re;for(const[n,i]of Ep(s,e.scene)){const r=i.length===1?i[0]:al(i,!1);if(!r)continue;const o=new Ot(r,n);o.castShadow=!FS(n),o.receiveShadow=!0,o.matrixAutoUpdate=!1,t.add(o)}return t}function Ap(s,e){let t=null;return s.scene.traverse(n=>{!t&&(n.userData.name===e||n.name===e)&&(t=n)}),t}async function zS(){const s=new yp,e=Object.keys(ou),t=await Promise.all(e.map(n=>s.loadAsync(qu(n)).then(wp)));return Object.fromEntries(e.map((n,i)=>[n,t[i]]))}function kS(s,e){const t={};for(const n of Object.keys(ou)){const i=e[n];t[n]=ou[n]==="static"?BS(s,i):i}return t}const Fs={lead:{H:1.32,hipY:.6,speed:2.4},designer:{H:1.78,hipY:.9,speed:2.35},frontend:{H:1.92,hipY:.98,speed:2.3},backend:{H:2.18,hipY:1.06,speed:2.25},reviewer:{H:1.95,hipY:.98,speed:2.1}};function GS(s,e){const t=.075*s/1.8,n=(e-t)*.5;return Math.max(.5,n+t-.02)}const ic={intensity:2.5,distance:4},HS=.59;function VS(s){const e=qu(s),t=new Zf;return t.setURLModifier(n=>n===e?n:US(n.slice(n.lastIndexOf("/")+1))),new yp(t)}async function WS(){const s=await Promise.all(zi.map(e=>VS(e).loadAsync(qu(e)).then(wp)));return s.forEach((e,t)=>{e.scene.traverse(n=>{if(n instanceof Ot&&!n.material.map)throw new Error(`the ${zi[t]} model's texture did not load`)})}),Object.fromEntries(zi.map((e,t)=>[e,s[t]]))}function XS(s){const e=Da.filter(n=>n.kind==="house"),t=Mi.forge;return(n,i)=>{for(const r of e){const[o,a]=_o(r,n,i);if(Math.abs(o)<r.w/2+.1&&Math.abs(a)<r.d/2+.1)return Ht;if(r.deck&&o>r.deck[0]&&o<r.deck[1]&&a>r.deck[2]&&a<r.deck[3])return .2}if(Math.hypot(n-t.x,i-t.z)<7.8)return .16;for(const r of s){const o=n-r.x,a=i-r.z,l=(r.len+.6)/2,c=o*Math.cos(r.ang)-a*Math.sin(r.ang),u=o*Math.sin(r.ang)+a*Math.cos(r.ang);if(Math.abs(c)<l&&Math.abs(u)<.6)return .12+.32*(1-(c/l)**2)}return .02}}const YS=.055,Za=new V,oo=new V,qd=new V,qS=new V,Pa=new V,sc=new V,KS=new V,Kd=new wn,Zd=new wn,Ja=new wn,Jd=new wn,rc=new Qf;function $d(s,e,t){Kd.setFromUnitVectors(e,t),s.getWorldQuaternion(Zd),s.parent.getWorldQuaternion(Ja).invert(),s.quaternion.copy(Ja.multiply(Kd).multiply(Zd)),s.updateMatrixWorld(!0)}function ZS(s,e,t,n){const i=s.up.getWorldPosition(oo),r=s.low.getWorldPosition(qd),o=s.foot.getWorldPosition(Za);s.foot.getWorldQuaternion(Jd);const a=i.distanceTo(r),l=r.distanceTo(o),c=Pa.set(o.x,e+t,o.z).sub(i),u=Er.clamp(c.length(),Math.abs(a-l)+1e-4,a+l-1e-4);c.normalize();const d=sc.subVectors(r,i);if(d.addScaledVector(c,-d.dot(c)),d.lengthSq()<1e-10)return;d.normalize();const f=Er.clamp((a*a+u*u-l*l)/(2*a*u),-1,1),h=KS.copy(i).addScaledVector(c,a*f).addScaledVector(d,a*Math.sqrt(1-f*f)),p=qS.copy(i).addScaledVector(c,u);$d(s.up,sc.subVectors(r,i).normalize(),Pa.subVectors(h,i).normalize());const v=s.low.getWorldPosition(qd),m=s.foot.getWorldPosition(Za);$d(s.low,sc.subVectors(m,v).normalize(),Pa.subVectors(p,v).normalize()),s.foot.parent.getWorldQuaternion(Ja).invert(),s.foot.quaternion.copy(Ja.multiply(Jd)),n<1&&(s.up.quaternion.slerpQuaternions(s.saved[0],s.up.quaternion,n),s.low.quaternion.slerpQuaternions(s.saved[1],s.low.quaternion,n),s.foot.quaternion.slerpQuaternions(s.saved[2],s.foot.quaternion,n)),s.up.updateMatrixWorld(!0)}function JS(s,e,t,n){const{toon:i}=s,r=n.reducedMotion,o={};for(const h of zi){const p=new Re;p.userData.agentId=h,e.add(p);const v=Kn[n.start[h]];p.position.set(v.x,n.groundY(v.x,v.z),v.z),p.rotation.y=v.ry;const{H:m,hipY:g,speed:y}=Fs[h],T=t[h],S=T.scene;S.updateMatrixWorld(!0);const L=new Yi().setFromObject(S),C=m/Math.max(.01,L.max.y-L.min.y);S.scale.setScalar(C);const M=-L.min.y*C;S.position.y=M;const b=new Map;S.traverse(W=>{if(!(W instanceof Ot))return;const xe=W.material;let Be=b.get(xe);Be||(xe.map&&(xe.map.colorSpace=Un),Be=i("#ffffff",{map:xe.map??null}),b.set(xe,Be)),W.material=Be,W.castShadow=!0,W.receiveShadow=!0,W.frustumCulled=!1,W.raycast=()=>{}});let G=null,F=null;if(h==="reviewer"){G=new Hi("#6dffa0",ic.intensity,ic.distance,2),G.position.set(-.18,2.2,.35),p.add(G);const W=S.getObjectByName("mixamorigRightHand");if(!W)throw new Error("the reviewer model has no right hand");const xe=new Re,Be=new Re;xe.add(Be);const st=new Vi(new ms({map:n.flameTex,color:new yt(.6,2.4,1.2),transparent:!0,depthWrite:!1,toneMapped:!1}));st.center.set(.5,.05),st.scale.set(.16,.3,1),st.position.y=.02;const ye=new Vi(new ms({map:s.TEX.soft,color:"#5effa0",transparent:!0,opacity:.55,depthWrite:!1,blending:Ai}));ye.scale.setScalar(.25),ye.position.y=.08,st.raycast=()=>{},ye.raycast=()=>{},Be.add(st,ye),W.add(xe),S.updateMatrixWorld(!0),xe.scale.setScalar(1/W.getWorldScale(new V).x),F={group:xe,flicker:Be}}const K={};for(const W of T.animations){const xe=W.tracks.find(Be=>/Hips\.position$/.test(Be.name));xe&&(K[W.name]=xe.values[1]*C)}const ne=new od(S),ee={};for(const W of T.animations){const xe=ne.clipAction(W);xe.enabled=!0,xe.setEffectiveTimeScale(1),xe.setEffectiveWeight(W.name==="idle"?1:0),xe.time=Math.random()*W.duration,xe.play(),ee[W.name]=xe}if(!ee.idle||!ee.walk||!ee.sit||!ee.play_mobile_game)throw new Error(`the ${h} model lacks one of its four clips`);const I=Math.min(2.6,Math.max(.8,y/(HS*m)));ee.walk.timeScale=I,ne.update(0);const se=W=>S.getObjectByName("mixamorig"+W),oe=["Left","Right"].map(W=>({up:se(W+"UpLeg"),low:se(W+"Leg"),foot:se(W+"Foot")}));S.updateMatrixWorld(!0);const Q=oe.every(W=>W.up&&W.low&&W.foot)?oe.map(W=>({up:W.up,low:W.low,foot:W.foot,saved:[new wn,new wn,new wn]})):null,Me=Q?Math.min(...Q.map(W=>W.foot.getWorldPosition(Za).y)):0,re=se("Hips");if(!re)throw new Error(`the ${h} model has no hips`);p.add(S),o[h]={id:h,root:p,H:m,seatY:GS(m,g),phase:n.phases[h],model:{obj:S,mixer:ne,acts:ee,cur:"idle",baseY:M,walkScale:I,seat:K,hips:re,legs:Q,ankleH:Me,bent:!1,ikW:0},lantern:G,lamp:F}}const a=Object.keys(tu).map(h=>{const p=tu[h],v=new Re;v.userData.agentId=`${h}-apprentice`;const m=vp(o[h].model.obj);for(const S of m.getObjectsByProperty("isSprite",!0))S.removeFromParent();m.traverse(S=>{if(S.raycast=()=>{},S instanceof Ot){const{map:L}=S.material;S.material=i("#ffffff",{map:L,emissive:"#ffffff",emissiveMap:L,emissiveIntensity:.6})}}),v.add(m),v.scale.setScalar(oy),v.position.set(p.x,n.groundY(p.x,p.z),p.z),v.rotation.y=p.ry,v.visible=!1;const g=new od(m),y=t[h].animations.find(S=>S.name==="idle"),T=g.clipAction(y);return T.play(),T.time=n.phases[h]/6*y.duration,g.update(0),{id:h,root:v,mixer:g}});function l(h,p){for(const v of a)v.root.visible=h.has(v.id),v.root.visible&&!r&&v.mixer.update(p)}const c=new Map;function u(h,p,v,m){const g=c.get(h);if(g!==void 0)return g;const y=[];for(const[S,L]of[[0,0],[.05,0],[-.05,0],[0,.05],[0,-.05]]){rc.set(Za.set(p+S,m+1.2,v+L),Pa.set(0,-1,0)),rc.far=1.3;for(const C of rc.intersectObjects(e.children,!0)){let M=!1,b=!0;for(let K=C.object;K;K=K.parent)K.userData.agentId&&(M=!0),K.visible||(b=!1);const G=C.point.y-m,F=C.object;if(!M&&b&&F.isMesh&&!F.material.transparent&&G>.25&&G<.66){y.push(G);break}}}const T=y.length?Math.max(...y):null;return c.set(h,T),T}function d(h,p,v,m,g=1){const y=h.model;if(y.bent&&y.legs)for(const ne of y.legs)ne.up.quaternion.copy(ne.saved[0]),ne.low.quaternion.copy(ne.saved[1]),ne.foot.quaternion.copy(ne.saved[2]);y.bent=!1;const T=dp[p],S=T&&y.acts[T]?T:"idle";if(S!==y.cur){const ne=y.acts[y.cur],ee=y.acts[S];ee.enabled=!0,ee.setEffectiveWeight(1),ee.time=0,r?ne.setEffectiveWeight(0):ne.crossFadeTo(ee,.3,!1),y.cur=S}S==="walk"&&(y.acts.walk.timeScale=Math.min(2.6,y.walkScale*g)),y.mixer.update(r?0:v);const L=S!=="walk"&&S!=="idle";let C=null;const M=n.groundY(h.root.position.x,h.root.position.z);if(L&&m&&y.legs&&y.acts[S].getEffectiveWeight()>.99){y.obj.updateWorldMatrix(!0,!0);const ne=y.hips.getWorldPosition(oo);C=u(m+"|"+h.id,ne.x,ne.z,M)}let b=y.baseY,G=0,F=0;if(C!==null){b=y.obj.position.y+(M+C+YS*h.H)-oo.y;const ne=h.root.rotation.y,ee=Math.cos(ne),I=Math.sin(ne),se=h.root.position.x-oo.x,oe=h.root.position.z-oo.z;G=y.obj.position.x+se*ee-oe*I,F=y.obj.position.z+se*I+oe*ee}else L&&y.seat[S]!==void 0&&(b=y.baseY+Math.max(-.22,Math.min(0,h.seatY-y.baseY-y.seat[S])));const K=r?1:Math.min(1,v*8);if(y.obj.position.x+=(G-y.obj.position.x)*K,y.obj.position.y+=(b-y.obj.position.y)*K,y.obj.position.z+=(F-y.obj.position.z)*K,y.ikW=C===null?0:Math.min(1,y.ikW+(r?1:v/.3)),C!==null&&y.legs){y.obj.updateWorldMatrix(!0,!0);for(const ne of y.legs)ne.saved[0].copy(ne.up.quaternion),ne.saved[1].copy(ne.low.quaternion),ne.saved[2].copy(ne.foot.quaternion),ZS(ne,M,y.ankleH,y.ikW);y.bent=!0}}function f(h,p,v){if(!(!h.lantern||!h.lamp)){if(!r){const m=1+Math.sin(v*11+h.phase)*.14+Math.sin(v*27)*.07;h.lantern.intensity=!Wu.has(p)&&p!=="read"?ic.intensity*m:0,h.lamp.flicker.scale.set(1/Math.sqrt(m),m,1)}h.lamp.group.visible=h.lantern.intensity>0}}return{actors:o,apprentices:a,drive:d,driveApprentices:l,lanternFor:f}}const jr=new V;function xi(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;jr.copy(e),jr[n]=0,jr.normalize();const c=.5*o/(o+a),u=1-jr.angleTo(s)/l;return Math.sign(jr[t])===1?u*c:a/(o+a)+c+c*(1-u)}class ll extends De{constructor(e=1,t=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new V,c=new V,u=new V(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=d.length/6,v=new V,m=.5/o;for(let g=0,y=0;g<d.length;g+=3,y+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),h[y+0]=xi(v,c,"z","y",r,n),h[y+1]=1-xi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),h[y+0]=1-xi(v,c,"z","y",r,n),h[y+1]=1-xi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),h[y+0]=1-xi(v,c,"x","z",r,e),h[y+1]=xi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),h[y+0]=1-xi(v,c,"x","z",r,e),h[y+1]=1-xi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),h[y+0]=1-xi(v,c,"x","y",r,e),h[y+1]=1-xi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),h[y+0]=xi(v,c,"x","y",r,e),h[y+1]=1-xi(v,c,"y","x",r,t);break}}static fromJSON(e){return new ll(e.width,e.height,e.depth,e.segments,e.radius)}}const $S="/assets/m-plus-rounded-1c-latin-800-normal-941enk6N.woff2",{PI:ls}=Math,au='"M PLUS Rounded 1c", "Inter Variable", sans-serif';async function jS(){const s=new FontFace("M PLUS Rounded 1c",`url("${$S}")`,{weight:"800"});try{await s.load(),document.fonts.add(s)}catch{}}const si={woodD:"#3f2820",wood:"#5c3b2a",woodL:"#7d5538",timber:"#3a2419",iron:"#3b3437",ironL:"#5a5254",rust:"#7a4128",bone:"#e3d5b6",boneD:"#b9a988",redD:"#5e1717",red:"#8a2420",redL:"#a63a2a",black:"#262022",gold:"#c79a45",stone:"#7b706a",stoneD:"#5d5550",straw:"#c9a75a",leaf:"#55804a",leafD:"#3f6a40",leafL:"#6e9452",autumn1:"#a5432c",autumn2:"#c0652f",autumn3:"#8a3426"};function QS(s,e,t,n){s.setPixelRatio(Math.min(n,2)),s.setSize(e,t),s.shadowMap.enabled=!0,s.shadowMap.type=lo,s.toneMapping=ja,s.toneMappingExposure=.95}function jd(s){let e=s;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function eb(s,e){const t=new tl(new Uint8Array([70,150,255]),3,1,Qa);t.minFilter=t.magFilter=Xn,t.generateMipmaps=!1,t.needsUpdate=!0;const n=new Zn({color:2824987,side:ei}),i=0,r=1,o=new V(0,1,0),a={uRimColor:{value:new yt("#ffd2a6")},uRimAmt:{value:.45}};function l(x){return x.onBeforeCompile=H=>{H.uniforms.uRimColor=a.uRimColor,H.uniforms.uRimAmt=a.uRimAmt,H.fragmentShader=`uniform vec3 uRimColor;
uniform float uRimAmt;
`+H.fragmentShader.replace("#include <opaque_fragment>",`float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
outgoingLight += uRimColor * smoothstep(0.62, 0.9, rimF) * uRimAmt * (1.0 - 0.9 * smoothstep(22.0, 55.0, length(vViewPosition))) * (0.35 + 0.65 * diffuseColor.rgb);
#include <opaque_fragment>`)},x.customProgramCacheKey=()=>"rim2",x}const c=new Map;function u(x,H){if(!H){let q=c.get(x);return q||(q=l(new mo({color:x,gradientMap:t})),c.set(x,q)),q}return l(new mo(Object.assign({color:x,gradientMap:t},H)))}const d=new Map;function f(x,H=2){const q=x+H;let U=d.get(q);return U||(U=new Cr({color:0,emissive:x,emissiveIntensity:H,roughness:1}),d.set(q,U)),U}function h(x,H,q=!0){H&&H.userData.autoUV&&x.attributes.uv&&!x.userData.planar&&(x.type==="BoxGeometry"||x.type==="RoundedBoxGeometry")&&(K(x,.9),x.userData.planar=!0);const U=new Ot(x,H);return U.castShadow=q,U.receiveShadow=!0,U}const p=(x,H,q,U=.03)=>new ll(x,H,q,2,Math.min(U,x/2.1,H/2.1,q/2.1));function v(x,H,q=i,U=!0){const ae=h(x,H,U);if(q){const le=new Ot(x,n);le.scale.setScalar(1+q*r),le.raycast=()=>{},ae.add(le)}return ae}function m(x,H,q,U){return x.position.set(H,q,U),x}function g(x,H,q,U){return x.rotation.set(H,q,U),x}function y(x,H,q,U,ae=0,le=0){return H.position.set(q,le,U),H.rotation.y=ae,x.add(H),H}function T(x,H,q,U,ae,le,Ze=i*1.6,St=7){const xt=q.clone().normalize(),At=v(new Ln(ae,U,St),le,Ze);return At.quaternion.setFromUnitVectors(o,xt),At.position.copy(H).addScaledVector(xt,U*.45),x.add(At),At}const S=jd(20261116),L=(x,H)=>x+(H-x)*S(),C=x=>x[Math.floor(S()*x.length)],M=jd(777),b=(x,H)=>x+(H-x)*M();function G(x,H,q,U){const ae=document.createElement("canvas");ae.width=x,ae.height=H;const le=ae.getContext("2d");le&&q(le,x,H);const Ze=new qc(ae);return Ze.colorSpace=Un,Ze.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),Ze.wrapS=Ze.wrapT=bi,U&&Ze.repeat.set(U[0],U[1]),Ze}function F(x,H,q){const U=x.clone();return U.wrapS=U.wrapT=bi,U.repeat.set(H,q),U.needsUpdate=!0,U}function K(x,H=1,q=H){const U=x.attributes.position,ae=x.attributes.normal,le=x.attributes.uv;for(let Ze=0;Ze<U.count;Ze++){const St=Math.abs(ae.getX(Ze)),xt=Math.abs(ae.getY(Ze)),At=Math.abs(ae.getZ(Ze));let ot,Vt;xt>=St&&xt>=At?(ot=U.getX(Ze),Vt=U.getZ(Ze)):St>=At?(ot=U.getZ(Ze),Vt=U.getY(Ze)):(ot=U.getX(Ze),Vt=U.getY(Ze)),le.setXY(Ze,ot/H,Vt/q)}return le.needsUpdate=!0,x}function ne(x,H,q,U=0,ae=H){const le=x.attributes.position,Ze=x.attributes.normal,St=x.attributes.uv;for(let xt=0;xt<le.count;xt++){const At=Math.abs(Ze.getX(xt)),ot=Math.abs(Ze.getZ(xt)),Vt=(At>ot?le.getZ(xt):le.getX(xt))/q;St.setXY(xt,Vt,(le.getY(xt)+H/2+U)/ae)}return St.needsUpdate=!0,x}const ee=new Ut,I=new wn,se=new Xi,oe=new V,Q=new V,Me=new yt;function re(x,H,q={}){if(!H.length)return null;const U=q.mat||l(new mo({color:16777215,gradientMap:t})),ae=new Uo(x,U,H.length);return ae.castShadow=!!q.cast,ae.receiveShadow=q.receive!==!1,H.forEach((le,Ze)=>{le.m?ee.copy(le.m):(se.set(le.rx||0,le.ry||0,le.rz||0),I.setFromEuler(se),oe.set(le.x??0,le.y??0,le.z??0),Q.set(le.sx??1,le.sy??1,le.sz??1),ee.compose(oe,I,Q)),ae.setMatrixAt(Ze,ee),(!q.mat||q.colors)&&ae.setColorAt(Ze,Me.set(le.c||"#ffffff"))}),ae.instanceMatrix.needsUpdate=!0,ae.instanceColor&&(ae.instanceColor.needsUpdate=!0),ae.computeBoundingSphere(),(q.parent||e).add(ae),ae}const W=new De(1,1,1);function xe(x,H,q,U=!0){return q.length?re(W,q.map(([ae,le,Ze,St,xt,At,ot=0,Vt=0,ft=0])=>({x:ae,y:le,z:Ze,sx:St,sy:xt,sz:At,rx:ot,ry:Vt,rz:ft})),{mat:H,parent:x,cast:U}):null}function Be(x,H,q,U,ae,le,Ze,St){for(let xt=0;xt<ae;xt++){const At=b(0,H),ot=b(0,q),Vt=b(le,Ze);for(const[ft,et]of[[0,0],[H,0],[-H,0],[0,q],[0,-q]]){const bt=x.createRadialGradient(At+ft,ot+et,0,At+ft,ot+et,Vt),yn=U[Math.floor(M()*U.length)];bt.addColorStop(0,yn+St),bt.addColorStop(1,yn+"00"),x.fillStyle=bt,x.fillRect(At+ft-Vt,ot+et-Vt,Vt*2,Vt*2)}}}function st(x,H,q,U=.16){x.globalCompositeOperation="destination-in";const ae=x.createLinearGradient(0,0,H,0);ae.addColorStop(0,"rgba(0,0,0,0)"),ae.addColorStop(U,"rgba(0,0,0,1)"),ae.addColorStop(1-U,"rgba(0,0,0,1)"),ae.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=ae,x.fillRect(0,0,H,q),x.globalCompositeOperation="source-over"}function ye(x,H,q,U,ae,le,Ze,St,xt,At,ot){for(let Vt=q;Vt<ae;Vt+=le){let ft=H-b(0,St);for(;ft<U;){const et=b(Ze,St);x.fillStyle=xt[Math.floor(M()*xt.length)],x.beginPath(),x.roundRect(ft+At,Vt+At,et-At*2,le-At*2,ot),x.fill(),x.fillStyle="rgba(255, 240, 220, 0.10)",x.fillRect(ft+At*2,Vt+At*1.5,et-At*4,3),ft+=et}}}function ke(x,H,q,U,ae,le,Ze,St,xt){const At=q/U;for(let ot=0;ot<U;ot++){const Vt=ot*At;let ft=b(0,le);const et=ft;for(;ft<et+H;){const bt=Math.min(b(ae,le),et+H-ft);if(bt<ae*.5)break;const yn=Ze[Math.floor(M()*Ze.length)];for(const xn of[0,-H])x.fillStyle=yn,x.beginPath(),x.roundRect(ft+xn+St,Vt+St,bt-St*2,At-St*2,xt),x.fill(),x.fillStyle="rgba(255, 240, 220, 0.10)",x.fillRect(ft+xn+St*2,Vt+St*1.5,bt-St*4,3);ft+=bt}}}function Je(x,H,q,U){for(let ae=0;ae<8;ae++){let le=-b(0,200);for(;le<H;){const Ze=b(160,340);x.fillStyle=U[Math.floor(M()*U.length)],x.fillRect(le,ae*64,Ze,64),x.strokeStyle="rgba(255, 230, 200, 0.06)",x.lineWidth=2;for(let St=0;St<3;St++){const xt=ae*64+b(10,54);x.beginPath(),x.moveTo(le+6,xt),x.bezierCurveTo(le+Ze*.3,xt+b(-4,4),le+Ze*.6,xt+b(-4,4),le+Ze-6,xt),x.stroke()}x.fillStyle="rgba(20, 10, 6, 0.4)",x.fillRect(le,ae*64,3,64),x.fillStyle="rgba(20, 10, 6, 0.35)",x.beginPath(),x.arc(le+10,ae*64+14,2.5,0,ls*2),x.arc(le+10,ae*64+50,2.5,0,ls*2),x.fill(),le+=Ze}x.fillStyle="rgba(20, 10, 6, 0.45)",x.fillRect(0,ae*64,H,3)}}const dt=(x,H,q)=>{const U=x.createRadialGradient(32,32,0,32,32,32);U.addColorStop(0,H),U.addColorStop(1,q),x.fillStyle=U,x.fillRect(0,0,64,64)},Ye=G(512,512,(x,H,q)=>{x.fillStyle="#6f8b49",x.fillRect(0,0,H,q),Be(x,H,q,["#7b9752","#64803f","#86a05a","#6a8443"],90,30,90,"55");for(let U=0;U<900;U++){x.strokeStyle=M()<.5?"rgba(140, 170, 95, 0.35)":"rgba(80, 105, 55, 0.3)",x.lineWidth=2;const ae=b(0,H),le=b(0,q);x.beginPath(),x.moveTo(ae,le),x.lineTo(ae+b(-2,2),le-b(5,10)),x.stroke()}}),nt=G(256,256,(x,H,q)=>{x.fillStyle="#8b6a4b",x.fillRect(0,0,H,q),Be(x,H,q,["#977556","#7e5f43","#a07e5c"],40,15,50,"66");for(let U=0;U<120;U++)x.fillStyle=M()<.5?"rgba(70, 50, 35, 0.35)":"rgba(190, 160, 120, 0.35)",x.beginPath(),x.ellipse(b(0,H),b(0,q),b(1.5,4),b(1,3),b(0,3),0,ls*2),x.fill()}),Ft=G(256,256,(x,H,q)=>{x.fillStyle="#b0906a",x.fillRect(0,0,H,q),Be(x,H,q,["#bb9c76","#a5865f","#c0a27b"],40,20,60,"55");for(let U=0;U<160;U++)x.fillStyle="rgba(120, 90, 60, 0.25)",x.fillRect(b(0,H),b(0,q),2,2)}),gt=G(512,512,(x,H,q)=>{x.fillStyle="#5b524c",x.fillRect(0,0,H,q),ke(x,H,q,16,26,46,["#8d837a","#80766e","#968b81","#7a7068","#887e75"],2.5,10)}),Mt=G(512,512,(x,H,q)=>{x.fillStyle="#6a6058",x.fillRect(0,0,H,q),ke(x,H,q,8,60,130,["#9b9086","#a69b90","#8f857c","#b0a497"],3,6)}),Ct=G(512,512,(x,H,q)=>{x.fillStyle="#8f6c4b",x.fillRect(0,0,H,q),Be(x,H,q,["#9a7756","#80603f","#a38160"],80,20,60,"55");for(let U=0;U<260;U++){const ae=b(6,H-6),le=b(6,q-6);x.fillStyle=M()<.5?"rgba(70, 50, 35, 0.4)":"rgba(200, 175, 140, 0.4)",x.beginPath(),x.ellipse(ae,le,b(1.5,4),b(1,3),0,0,ls*2),x.fill()}}),Pe=G(256,512,(x,H,q)=>{const U=[["#4f6e3c",.05],["#5a4030",.08],["#7a5a42",.12],["#8a6a4e",.1],["#6e5040",.14],["#957258",.1],["#76584a",.16],["#5f4a40",.25]];let ae=0;for(const[le,Ze]of U)x.fillStyle=le,x.fillRect(0,ae,H,Ze*q+2),ae+=Ze*q;Be(x,H,q,["#3e2c22","#a07e60","#5a4a44"],60,6,22,"40");for(let le=0;le<40;le++){x.strokeStyle="rgba(40, 26, 18, 0.35)",x.lineWidth=2;const Ze=b(0,H),St=b(.15*q,q);x.beginPath(),x.moveTo(Ze,St),x.lineTo(Ze+b(-10,10),St+b(10,40)),x.stroke()}x.fillStyle="#5a7a44";for(let le=0;le<H;le+=6)x.beginPath(),x.moveTo(le,0),x.lineTo(le+3,b(14,34)),x.lineTo(le+6,0),x.fill()}),qe=G(256,128,(x,H,q)=>{x.fillStyle="#7a2420",x.fillRect(0,0,H,q);for(let U=0;U<8;U++)x.fillStyle=U%2?"#8a2a24":"#6a1e1a",x.fillRect(U*32,0,32,q);x.fillStyle="#e3d5b6",x.fillRect(0,q*.46,H,q*.08),x.fillStyle="#2a2224",x.fillRect(0,q*.43,H,3),x.fillRect(0,q*.57,H,3)}),Ke=G(256,256,(x,H,q)=>{for(let U=0;U<2;U++)x.fillStyle=["#a59a8c","#958a7d"][U],x.beginPath(),x.ellipse(H/2+b(-20,20),q*(.25+U*.5),H*.32,q*.17,b(-.3,.3),0,ls*2),x.fill()}),it=G(512,512,(x,H,q)=>{x.fillStyle="#5f5650",x.fillRect(0,0,H,q),ye(x,0,0,H,q,64,64,128,["#8a8076","#958a80","#7f756c","#9d9287"],3,8)}),Oe=G(512,512,(x,H,q)=>Je(x,H,q,["#5a3a2a","#4e3224","#62402e","#553728"])),tt=G(512,512,(x,H,q)=>Je(x,H,q,["#4a3226","#553a2b","#3f2a20","#4e3428"])),rt=G(512,512,(x,H,q)=>Je(x,H,q,["#a17a55","#94704d","#ab845e","#9a7552"])),ct=G(512,512,(x,H,q)=>Je(x,H,q,["#7a5236","#6e4a31","#84593b","#734d33"])),Tt=G(512,512,(x,H,q)=>{x.fillStyle="#3f3a3a",x.fillRect(0,0,H,q);for(let U=0;U<4;U++)for(let ae=0;ae<4;ae++)x.fillStyle=["#5f5958","#575151","#676060","#5b5454"][(ae+U*3)%4],x.beginPath(),x.roundRect(ae*128+4,U*128+4,120,120,6),x.fill(),x.fillStyle="rgba(255,255,255,0.05)",x.fillRect(ae*128+10,U*128+10,108,6)}),_t=G(512,512,(x,H,q)=>{x.fillStyle="#4f4843",x.fillRect(0,0,H,q),ye(x,0,0,H,q,64,70,140,["#7b706a","#857a72","#72675f","#8a7f76","#6d635c"],3,9)}),O=G(512,512,(x,H,q)=>{x.fillStyle="#4a433f",x.fillRect(0,0,H,q),ye(x,0,0,H,q,85,110,200,["#746a63","#7e736b","#6a605a","#82766d"],4,10),Be(x,H,q,["#3e5a34","#4a3a30"],14,20,60,"30")}),$e=G(512,512,(x,H,q)=>{for(let U=0;U<8;U++)x.fillStyle=["#4f3124","#5a3829","#472c21","#553426"][U%4],x.fillRect(U*64,0,64,q),x.fillStyle="rgba(25, 14, 10, 0.45)",x.fillRect(U*64,0,3,q),x.fillStyle="rgba(255, 220, 190, 0.05)",x.fillRect(U*64+8,0,3,q);x.fillStyle="#7a2320",x.fillRect(0,34,H,70),x.strokeStyle="#d9c9a6",x.lineWidth=6,x.lineJoin="round",x.beginPath();for(let U=0;U<=H;U+=32)x.lineTo(U,U%64?52:86);x.stroke()}),Ge=G(256,256,(x,H,q)=>{x.fillStyle="#4e1612",x.fillRect(0,0,H,q);for(let U=0;U<8;U++){const ae=U%2?16:0;for(let le=-32;le<H+32;le+=32)x.fillStyle=["#7a2820","#842d22","#6f241d","#8c3226"][Math.floor(M()*4)],x.beginPath(),x.roundRect(le+ae+1,U*32+2,30,30,[2,2,12,12]),x.fill(),x.fillStyle="rgba(255, 200, 170, 0.12)",x.fillRect(le+ae+5,U*32+5,22,3);x.fillStyle="rgba(30, 6, 6, 0.35)",x.fillRect(0,U*32,H,3)}}),ge=G(256,256,(x,H,q)=>{for(let U=0;U<4;U++)x.fillStyle=["#5a2a1f","#652f22","#552719","#5f2d20"][U],x.fillRect(U*64,0,64,q),x.fillStyle="rgba(20, 8, 6, 0.45)",x.fillRect(U*64,0,3,q)}),we=G(256,512,(x,H,q)=>{x.fillStyle="#6e1a19",x.fillRect(0,0,H,q),x.fillStyle="#2a1e1f",x.fillRect(0,0,H,26),x.fillRect(0,0,14,q),x.fillRect(H-14,0,14,q),x.fillStyle="#b08a3e",x.fillRect(0,26,H,6),x.fillStyle="#e3d5b6",x.beginPath(),x.moveTo(52,300),x.lineTo(204,300),x.lineTo(188,332),x.lineTo(156,332),x.lineTo(164,368),x.lineTo(196,368),x.lineTo(196,396),x.lineTo(60,396),x.lineTo(60,368),x.lineTo(92,368),x.lineTo(100,332),x.lineTo(68,332),x.closePath(),x.fill(),x.beginPath(),x.moveTo(128,120),x.bezierCurveTo(168,164,176,192,164,216),x.bezierCurveTo(152,236,104,236,92,216),x.bezierCurveTo(80,192,100,176,112,152),x.bezierCurveTo(120,168,124,172,132,176),x.bezierCurveTo(132,160,128,140,128,120),x.fill(),x.fillStyle="#6e1a19",x.beginPath(),x.moveTo(0,q),x.lineTo(H/2,q-60),x.lineTo(H,q),x.fill()}),Qe=G(64,256,(x,H,q)=>{x.fillStyle="#6fa9c9",x.fillRect(0,0,H,q);for(let U=0;U<40;U++)x.fillStyle=U%3?"rgba(230, 245, 250, 0.4)":"rgba(40, 90, 120, 0.25)",x.fillRect(U*23%64,U*41%256,3+U%3*2,18+U%5*10)}),_e=G(128,128,(x,H,q)=>{x.fillStyle="#c4c4c4",x.fillRect(0,0,H,q);for(let U=0;U<70;U++){const ae=U*37%H,le=(U*59+U%7*11)%q,Ze=4+U%4*3;x.fillStyle=U%4?"rgba(255, 255, 255, 0.55)":"rgba(90, 90, 90, 0.35)",x.beginPath(),x.ellipse(ae,le,Ze,1.2+U%3*.5,U*.7%3.14,0,2*Math.PI),x.fill(),ae+Ze>H&&(x.beginPath(),x.ellipse(ae-H,le,Ze,1.4,U*.7%3.14,0,2*Math.PI),x.fill())}}),We=G(256,180,(x,H,q)=>{x.fillStyle="#efe4cc",x.fillRect(0,0,H,q),x.strokeStyle="#4f76b0",x.lineWidth=3,x.strokeRect(20,20,216,30),x.strokeRect(20,62,66,46),x.strokeRect(95,62,66,46),x.strokeRect(170,62,66,46),x.strokeRect(20,120,216,42),x.strokeStyle="#b8483e",x.beginPath(),x.moveTo(26,150),x.lineTo(80,132),x.lineTo(130,145),x.lineTo(226,126),x.stroke()}),R=G(256,200,(x,H,q)=>{const U=x.createLinearGradient(0,0,0,q);U.addColorStop(0,"#d98a62"),U.addColorStop(1,"#f2d2a8"),x.fillStyle=U,x.fillRect(0,0,H,q),x.fillStyle="#5c6f48",x.beginPath(),x.moveTo(0,150),x.quadraticCurveTo(80,100,150,140),x.quadraticCurveTo(210,120,256,135),x.lineTo(256,200),x.lineTo(0,200),x.fill(),x.fillStyle="#4a3a3c",x.fillRect(150,70,44,72),x.fillStyle="#7a2420",x.beginPath(),x.moveTo(144,72),x.lineTo(172,40),x.lineTo(200,72),x.fill(),x.fillStyle="#ffd27a",x.fillRect(165,92,14,18)}),w=G(256,200,x=>{x.fillStyle="#c8b18a",x.fillRect(0,0,256,200),["#ee8a45","#2b3a36","#efe4cc","#8a2420","#5f8a52","#3f5f8f"].forEach((H,q)=>{x.fillStyle=H,x.fillRect(16+q%3*78,16+Math.floor(q/3)*60,66,48)}),x.fillStyle="#efe4cc",x.fillRect(16,140,224,44),x.fillStyle="#2b3a36",x.fillRect(28,152,120,8),x.fillRect(28,166,80,6)}),z=G(256,160,(x,H,q)=>{x.fillStyle="rgba(40, 200, 220, 0.18)",x.fillRect(0,0,H,q);const U=["#bff8ff","#7fe0ff","#ffd27a","#ff9ec7"];for(let ae=0;ae<9;ae++)x.fillStyle=U[ae%4],x.fillRect(18+ae%3*12,18+ae*14,40+ae*53%140,6)}),be=G(256,128,(x,H,q)=>{x.fillStyle="#3d6f99",x.fillRect(0,0,H,q),x.fillStyle="#8aa866";for(const[U,ae,le,Ze]of[[50,50,30,20],[70,80,14,22],[140,40,36,18],[160,70,20,24],[210,90,22,12]])x.beginPath(),x.ellipse(U,ae,le,Ze,.3,0,ls*2),x.fill()}),ie=G(128,128,(x,H,q)=>{x.fillStyle="#c9a75a",x.fillRect(0,0,H,q);for(let U=0;U<160;U++){x.strokeStyle=U%2?"rgba(150, 115, 50, 0.5)":"rgba(240, 220, 160, 0.5)",x.lineWidth=2;const ae=b(0,H),le=b(0,q);x.beginPath(),x.moveTo(ae,le),x.lineTo(ae+6,le+2),x.stroke()}}),fe=G(128,128,x=>{["#e8dcc0","#8a2420","#e8dcc0","#3a3436","#c79a45"].forEach((H,q)=>{x.fillStyle=H,x.beginPath(),x.arc(64,64,62-q*12,0,ls*2),x.fill()})}),Ce=G(256,256,(x,H,q)=>{x.fillStyle="#7a5a3c",x.fillRect(0,0,H,q);for(let U=0;U<8;U++)x.fillStyle=U%2?"#8a9a48":"#a7a24e",x.fillRect(0,U*32+6,H,20)}),de=G(64,64,x=>dt(x,"rgba(255,255,255,1)","rgba(255,255,255,0)")),Se=G(64,64,x=>dt(x,"rgba(30,20,20,0.4)","rgba(30,20,20,0)")),Ue=G(64,64,x=>{x.translate(32,32),x.fillStyle="#fff6c8",x.beginPath();for(let H=0;H<8;H++){const q=H%2?9:30,U=H*ls/4;x.lineTo(Math.cos(U)*q,Math.sin(U)*q)}x.closePath(),x.fill()}),Z=G(8,512,(x,H,q)=>{const U=x.createLinearGradient(0,0,0,q);U.addColorStop(0,"#4c6994"),U.addColorStop(.38,"#8ea6c4"),U.addColorStop(.62,"#d8c2a6"),U.addColorStop(.8,"#e2a682"),U.addColorStop(1,"#b8674f"),x.fillStyle=U,x.fillRect(0,0,H,q)});Z.wrapS=Z.wrapT=oi;const Te={grass:Ye,dirt:nt,sand:Ft,tCobble:gt,tFlag:Mt,tDirt:Ct,strata:Pe,balloon:qe,roadStones:Ke,plaza:it,planksWar:Oe,planksDark:tt,planksLight:rt,planks:ct,slate:Tt,stoneWall:_t,castleWall:O,plankWall:$e,roof:Ge,gable:ge,banner:we,water:Qe,ripple:_e,paper:We,painting:R,moodboard:w,code:z,globe:be,straw:ie,target:fe,field:Ce,soft:de,blob:Se,spark:Ue,sky:Z,grain:void 0};function he(x,H=2.2){const q=x.image,U=q.width,ae=q.height;if(!(U>0)||!(ae>0))return x;const le=q.getContext("2d");if(!le)return x;const Ze=le.getImageData(0,0,U,ae).data,St=new Float32Array(U*ae);for(let ft=0;ft<U*ae;ft++)St[ft]=((Ze[ft*4]??0)*.299+(Ze[ft*4+1]??0)*.587+(Ze[ft*4+2]??0)*.114)/255;const xt=document.createElement("canvas");xt.width=U,xt.height=ae;const At=xt.getContext("2d");if(!At)return x;const ot=At.createImageData(U,ae);for(let ft=0;ft<ae;ft++)for(let et=0;et<U;et++){const bt=St[ft*U+(et-1+U)%U]??0,yn=St[ft*U+(et+1)%U]??0,xn=St[(ft-1+ae)%ae*U+et]??0,Yn=St[(ft+1)%ae*U+et]??0,qn=(bt-yn)*H,E=(Yn-xn)*H,P=Math.hypot(qn,E,1),X=(ft*U+et)*4;ot.data[X]=(qn/P*.5+.5)*255,ot.data[X+1]=(E/P*.5+.5)*255,ot.data[X+2]=(1/P*.5+.5)*255,ot.data[X+3]=255}At.putImageData(ot,0,0);const Vt=new qc(xt);return Vt.wrapS=Vt.wrapT=bi,Vt.colorSpace=us,Vt.anisotropy=x.anisotropy,Vt.repeat.copy(x.repeat),Vt}const He={},te=(x,H)=>He[x]||=he(Te[x],H);function J(x,H=1,q=1,U=2.2,ae={}){const le=H===1&&q===1?Te[x]:F(Te[x],H,q),Ze=H===1&&q===1?te(x,U):F(te(x,U),H,q);return u("#ffffff",Object.assign({map:le,normalMap:Ze,normalScale:new Ie(1,1)},ae))}Te.grain=G(256,256,(x,H,q)=>{x.fillStyle="#d6cbbf",x.fillRect(0,0,H,q);for(let U=0;U<70;U++){x.strokeStyle=M()<.5?"rgba(90, 60, 40, 0.18)":"rgba(255, 245, 230, 0.16)",x.lineWidth=b(1,3);const ae=b(0,H);x.beginPath(),x.moveTo(ae,0),x.bezierCurveTo(ae+b(-8,8),q*.3,ae+b(-8,8),q*.7,ae+b(-4,4),q),x.stroke()}for(let U=0;U<6;U++){const ae=b(10,H-10),le=b(10,q-10);x.strokeStyle="rgba(80, 50, 30, 0.3)",x.lineWidth=2,x.beginPath(),x.ellipse(ae,le,b(3,6),b(8,14),0,0,ls*2),x.stroke()}});const ce=x=>{const H=u(x,{map:Te.grain,normalMap:te("grain",1.5)});return H.userData.autoUV=!0,H},Le={stone:J("stoneWall",1,1,2),castle:J("castleWall",1,1,2),plankWall:J("plankWall",1,1,1.4),timber:u(si.timber),wood:ce(si.wood),woodD:ce(si.woodD),woodL:ce(si.woodL),iron:u(si.iron),ironL:u(si.ironL),rust:u(si.rust),bone:u(si.bone),boneD:u(si.boneD),red:u(si.red),redD:u(si.redD),redL:u(si.redL),black:u(si.black),gold:u(si.gold),straw:u("#ffffff",{map:Te.straw}),pane:f("#ffbf73",.85),fire:f("#ff8a2a",2.6),fireCore:f("#ffd88a",3.2),dark:u("#2a1a1a")};return{scene:e,renderer:s,COL:si,GRAD:t,INK:n,DEF_INK:i,INK_K:r,UP:o,rimify:l,toon:u,glow:f,mesh:h,rbox:p,part:v,at:m,rot:g,put:y,spike:T,rnd:S,rr:L,pick:C,trnd:M,tr:b,canvasTex:G,blobs:Be,edgeFade:st,tiled:F,planarUV:K,wallUV:ne,instanced:re,boxes:xe,UNIT_BOX:W,TEX:Te,nrm:te,relief:J,woodMat:ce,M:Le,_c:Me}}const{PI:un}=Math,Fn=.32,xa=s=>s.userData.up,tb=s=>s.userData.cutY;function nb(s,e,t,n,i){const{scene:r,M:o,COL:a,TEX:l,GRAD:c,UP:u,toon:d,glow:f,mesh:h,at:p,rot:v,put:m,spike:g,rr:y,pick:T,tiled:S,planarUV:L,wallUV:C,boxes:M}=s,{SPINNERS:b,skull:G,hornedSkull:F,horns:K,torch:ne,flame:ee,table:I,skullCandle:se,throne:oe,rug:Q,trophy:Me,hangingBanner:re,weaponRack:W,shield:xe,brazier:Be,chest:st,crate:ye,barrel:ke,stool:Je,drum:dt,poleBanner:Ye,skullPole:nt,woodpile:Ft,spikes:gt,bookshelf:Mt,desk:Ct,candle:Pe,fence:qe,plant:Ke,cauldron:it,bench:Oe,lampPost:tt,scrollStack:rt,telescope:ct,starGlobe:Tt,crystal:_t,wallMap:O,easel:$e,bottle:Ge,anvil:ge,sack:we,cart:Qe,roundTable:_e,mug:We,lanternString:R,signPost:w,bed:z,curtain:be,partition:ie,wardrobe:fe}=e,{patch:Ce}=t,de={},Se={war:[l.planksWar,2.6],dark:[l.planksDark,2.6],light:[l.planksLight,2.6],planks:[l.planks,2.6],tiles:[l.slate,3.6]};function Ue(N,A,ve,_,D,k,$={}){const B=$.T||Fn,ue=$.base||0,Ae=$.stone!==!1,Ee=Ae?1.15:ue,Fe=Ae?Ht:ue,Ve=Ae?Ee:ue+.9,ut=p(new Re,0,Ve,0);N.add(ut),N.userData.up=ut,ut.userData.movesWithWall=!0,N.userData.cutY=Ve;const pt={timber:[[],[]],panes:[[],[]],shutters:[[],[]]};function Xe(kt,ln){const[Wt,jt,an,gn,Jn,Zi,Ji=0,Ps=0,_s=0]=ln,$i=jt-Jn/2,hi=jt+Jn/2,[Ls,xs]=pt[kt];Ji||_s||$i>=Ve-.01?xs.push([Wt,jt-Ve,an,gn,Jn,Zi,Ji,Ps,_s]):hi<=Ve+.01?Ls.push(ln):(Ls.push([Wt,($i+Ve)/2,an,gn,Ve-$i,Zi,Ji,Ps,_s]),xs.push([Wt,(Ve+hi)/2-Ve,an,gn,hi-Ve,Zi,Ji,Ps,_s]))}const Pt=_?_.x-_.w/2:0,$t=_?_.x+_.w/2:0,Rt=_?[[-A/2,Pt],[$t,A/2]]:[[-A/2,A/2]],Lt=ve-Ee;for(const[kt,ln]of Rt){const Wt=ln-kt;if(Wt<.05)continue;const jt=(kt+ln)/2;if(Ae)N.add(p(h(L(new De(Wt,Ee,B+.08),1.6),o.stone),jt,Ee/2,0)),ut.add(p(h(C(new De(Wt,Lt,B),Lt,1.3),o.plankWall),jt,Lt/2,0));else{const an=Ve-Ee,gn=ve-Ve;N.add(p(h(C(new De(Wt,an,B),an,1.3,0,Lt),o.plankWall),jt,Ee+an/2,0)),ut.add(p(h(C(new De(Wt,gn,B),gn,1.3,an,Lt),o.plankWall),jt,gn/2,0))}}if(_){const kt=Ht+2.3,ln=ve-kt;ut.add(p(h(C(new De(_.w,ln,B),ln,1.3),o.plankWall),_.x,kt+ln/2-Ve,0)),Xe("timber",[_.x-_.w/2-.1,(kt+.1)/2,0,.24,kt+.1,B+.16]),Xe("timber",[_.x+_.w/2+.1,(kt+.1)/2,0,.24,kt+.1,B+.16]),Xe("timber",[_.x,kt+.08,0,_.w+.8,.3,B+.2]);for(const Wt of[-1,1])for(let jt=0;jt<4;jt++)Xe("timber",[_.x+Wt*(_.w/2+.1),.35+jt*.55,B/2+.09,.07,.07,.04]);ut.add(p(F(.26),_.x,kt+.42-Ve,B/2+.17));for(const Wt of[-1,1])ut.add(p(ne(),_.x+Wt*(_.w/2+.55),Ht+1.7-Ve,B/2+.02))}Xe("timber",[0,Ee+(Ae?0:.09),0,A,.18,B+.12]),Xe("timber",[0,ve-.1,0,A,.22,B+.12]);const on=Math.max(1,Math.round(A/2.3)),ht=[];for(let kt=1;kt<on;kt++){const ln=-A/2+kt*A/on;if(!(_&&ln>Pt-.45&&ln<$t+.45)){ht.push(ln),Xe("timber",[ln,Ee+Lt/2,0,.2,Lt,B+.1]);for(const Wt of[Ee+.09,ve-.1])Xe("timber",[ln,Wt,B/2+.08,.09,.09,.06])}}if(D)for(const kt of[-A/2+.2,A/2-.2])Xe("timber",[kt,(ue+ve+.12)/2,0,.42,ve-ue+.12,B+.18]);const vn=[-A/2+(D?.41:0),...ht,A/2-(D?.41:0)];_&&vn.push(Pt-.22,$t+.22),vn.sort((kt,ln)=>kt-ln);let Kt=0;for(let kt=0;kt<vn.length-1;kt++){const ln=vn[kt],Wt=vn[kt+1],jt=Wt-ln,an=(ln+Wt)/2;if(!(jt<.9)&&!(_&&an>Pt-.3&&an<$t+.3)){if(Kt++,k&&jt>1.5&&Kt%2===1){const gn=Fe+(Ae?1.62:1.35);Xe("panes",[an,gn,0,.86,.78,$.paneT||B+.04]);for(const Jn of[[an,gn+.44,0,1.08,.1,B+.12],[an,gn-.44,0,1.12,.12,B+.16],[an-.48,gn,0,.1,.96,B+.12],[an+.48,gn,0,.1,.96,B+.12],[an,gn,0,.06,.78,B+.06],[an,gn,0,.86,.05,B+.06]])Xe("timber",Jn);for(const Jn of[-1,1])Xe("shutters",[an+Jn*.78,gn,B/2+.05,.42,.86,.05,0,Jn*.35,0]),Xe("timber",[an+Jn*.78+Jn*.012,gn,B/2+.09,.44,.08,.03,0,Jn*.35,0])}else if(jt>1){const gn=Lt-.3,Jn=Math.atan2(gn,jt-.2),Zi=Math.hypot(gn,jt-.2);for(const Ji of[-1,1])Xe("timber",[an,Ee+Lt/2,B/2+.04,Zi,.13,.06,0,0,Ji*Jn])}}}const[Rn,Tn]=pt.timber,[ui,Vn]=pt.panes,[Sn,Zt]=pt.shutters;M(N,o.timber,Rn),M(ut,o.timber,Tn),M(N,o.pane,ui,!1),M(ut,o.pane,Vn,!1),M(N,o.red,Sn),M(ut,o.red,Zt),te(N,Ve)}const Z=new V,Te=new Ut,he=new Ut,He=new Ut;function te(N,A){const ve=xa(N),_=new Map;N.traverse(B=>{if(!(B instanceof Ot)||Array.isArray(B.material))return;for(let Ee=B;Ee&&Ee!==N;Ee=Ee.parent)if(Ee===ve)return;const ue=B.material,Ae=_.get(ue);Ae?Ae.push(B):_.set(ue,[B])});const D=B=>{const ue=B;return(ue.color?ue.color.r*.3+ue.color.g*.59+ue.color.b*.11:0)+(ue.map?.5:0)},k=[..._.keys()].sort((B,ue)=>D(B)-D(ue));N.updateWorldMatrix(!0,!0),He.copy(N.matrixWorld).invert();const $=new Set;k.forEach((B,ue)=>{if(ue)for(const Ae of _.get(B)??[]){const Ee=Ae.geometry;if($.has(Ee))continue;$.add(Ee),Te.multiplyMatrices(He,Ae.matrixWorld),he.copy(Te).invert();const Fe=Ee.attributes.position;let Ve=!1;for(let ut=0;ut<Fe.count;ut++)Z.fromBufferAttribute(Fe,ut).applyMatrix4(Te),!(Math.abs(Z.y-A)>.002)&&(Z.y-=.003*ue,Z.applyMatrix4(he),Fe.setXYZ(ut,Z.x,Z.y,Z.z),Ve=!0);Ve&&(Fe.needsUpdate=!0,Ee.computeBoundingBox(),Ee.computeBoundingSphere())}})}function J(N){const A=[],ve=new Map;return N.traverse(_=>{if(!(_ instanceof Ot))return;const D=_.material;let k=ve.get(D);k||(k=D.clone(),k.transparent=!0,ve.set(D,k),A.push(k)),_.material=k}),A}function ce(N,A,ve){const _=N.r,D=ve.pitch||.6,k=.6,$=_.d/2+k,B=new Re;B.position.y=A-k*Math.tan(D),N.g.add(B);const ue=$*Math.tan(D),Ae=k*Math.tan(D),Ee=$/Math.cos(D),Fe=d("#ffffff",{map:l.roof});for(const Rt of[-1,1]){const Lt=h(L(new De(_.w+k*2,.18,Ee),1.6),Fe);Lt.rotation.x=Rt<0?-D:D,Lt.position.set(0,ue/2,Rt*$/2),B.add(Lt)}const Ve=new Ro;Ve.moveTo(-_.d/2,Ae),Ve.lineTo(_.d/2,Ae),Ve.lineTo(0,ue-.12),Ve.closePath();const ut=new Ou(Ve),pt=d("#ffffff",{map:l.gable,side:bn});for(const Rt of[-1,1])B.add(p(v(h(ut,pt),0,un/2,0),Rt*(_.w/2+.02),0,0)),B.add(p(v(G(.34),0,Rt*un/2,0),Rt*(_.w/2+.2),Ae+(ue-Ae)*.42,0)),B.add(p(v(K(1.1),0,Rt*un/2,0),Rt*(_.w/2+k+.05),ue+.12,0));B.add(p(h(new De(_.w+k*2+.2,.2,.26),o.iron),0,ue+.04,0));const Xe=Math.floor((_.w+k)/1.5);for(let Rt=0;Rt<Xe;Rt++)g(B,new V(-_.w/2+.5+Rt*(_.w-1)/Math.max(1,Xe-1),ue+.12,0),u,.34,.06,o.boneD,0,5);let Pt=null;if(ve.chimney){const[Rt,Lt]=ve.chimney,on=ue+1.4;B.add(p(h(L(new De(.85,on,.85),1.2),o.stone),Rt,on/2,Lt)),B.add(p(h(new De(1.05,.16,1.05),o.iron),Rt,on+.05,Lt)),Pt=[Rt,on+.3,Lt]}const $t=J(B);return{R:B,mats:$t,base:B.position.y,hR:ue,smokeAt:Pt}}function Le(N){return{S:{c:[0,N.d/2],n:[0,1],L:N.w+Fn},N:{c:[0,-N.d/2],n:[0,-1],L:N.w+Fn},E:{c:[N.w/2,0],n:[1,0],L:N.d-Fn},W:{c:[-N.w/2,0],n:[-1,0],L:N.d-Fn}}}function x(N,A){const ve=new Re;N.add(ve);const _=new Re;return _.position.set(A.c[0],0,A.c[1]),_.rotation.y=Math.atan2(A.n[0],A.n[1]),ve.add(_),{sg:ve,sf:_}}function H(N,A,ve){if(!A)return;A.updateWorldMatrix(!0,!0),N.g.updateMatrixWorld(!0);const _=[];A.traverse(D=>{D instanceof Ot&&_.push(D)});for(const D of _){const k=D.geometry;k.attributes.uv||k.setAttribute("uv",new Nt(new Float32Array(k.attributes.position.count*2),2));const $=Tp(s,D.material),B=new Ot(k,$);B.castShadow=!$.isMeshStandardMaterial,B.receiveShadow=!0,D.matrixWorld.decompose(B.position,B.quaternion,B.scale),N.g.add(B),B.updateMatrixWorld(!0),ve.attach(B)}}function q(N,A,ve,_,D,k={}){const $=k.T||Fn,B=k.stone!==!1,ue=k.base||0,Ae=B?1.15:ue+.9,Ee=p(new Re,0,Ae,0);if(A.add(Ee),A.userData.up=Ee,Ee.userData.movesWithWall=!0,A.userData.cutY=Ae,H(N,ve,A),H(N,_,Ee),te(A,Ae),D)for(const Fe of[-1,1])Ee.add(p(ne(),D.x+Fe*(D.w/2+.55),Ht+1.7-Ae,$/2+.08))}function U(N,A,ve,_){const D=N.r,k=ve.pitch||.6,$=.6,B=D.d/2+$,ue=new Re;ue.position.y=A-$*Math.tan(k),N.g.add(ue);const Ae=B*Math.tan(k);H(N,_,ue);const Ee=J(ue);let Fe=null;if(ve.chimney){const[Ve,ut]=ve.chimney;Fe=[Ve,Ae+1.4+.3,ut]}return{R:ue,mats:Ee,base:ue.position.y,hR:Ae,smokeAt:Fe}}const ae={war:n.house_war,workshop:n.house_workshop,tavern:n.house_tavern,library:n.house_library,studio:n.house_studio};function le(N,A={}){const ve=new Re;ve.position.set(N.x,0,N.z),ve.rotation.y=N.ry||0,r.add(ve);const _=N.id||A.id,D={id:_,r:N,g:ve,sides:{},lift:0,view:"ground",deco:!!A.deco,name:N.name,top:0},k=ae[_],$=pt=>k?Ap(k,_+"_"+pt):null;k?H(D,$("base"),ve):ve.add(p(h(L(new De(N.w+.6,Ht+.3,N.d+.6),1.4),o.stone),0,(Ht+.3)/2-.3,0));const[B,ue]=Se[N.floor||"planks"];ve.add(v(p(h(new cn(N.w,N.d),d("#ffffff",{map:S(B,N.w/ue,N.d/ue)}),!1),0,Ht+.004,0),-un/2,0,0));const Ae=Ht+N.wallH,Ee=Le(N),Fe=N.doorLocal||[0,N.d/2],Ve=N.door?N.door.side:"S";for(const[pt,Xe]of Object.entries(Ee)){const{sg:Pt,sf:$t}=x(ve,Xe),Rt=Math.cos($t.rotation.y),Lt=-Math.sin($t.rotation.y),on=Ve===pt?{x:(Fe[0]-Xe.c[0])*Rt+(Fe[1]-Xe.c[1])*Lt,w:N.door&&N.door.width||1.4}:null;k?q(D,$t,$(pt+"_lo"),$(pt+"_hi"),on):Ue($t,Xe.L,Ae,on,pt==="N"||pt==="S",A.windows!==!1),D.sides[pt]={g:Pt,sf:$t,up:xa($t),n:Xe.n,s:1}}if(!k){const pt=N.doorN||[0,1],Xe=Math.abs(pt[0])>0?[.7,(N.door&&N.door.width||1.4)+.5]:[(N.door&&N.door.width||1.4)+.5,.7];ve.add(p(h(L(new De(Xe[0],.14,Xe[1]),1.2),o.stone),Fe[0]+pt[0]*.62,.07,Fe[1]+pt[1]*.62))}let ut=Ae;if(N.storeys===2){const pt=N.upperH||2.5,Xe=p(new Re,0,Ae,0);Xe.userData.movesWithWall=!0,ve.add(Xe);const Pt={U:Xe,sides:{},lift:0,mats:[],top:Ae};if(D.upper=Pt,k)H(D,$("Ufloor"),Xe);else{const Rt=d("#ffffff",{map:B}),[Lt,on,ht,vn]=A.stairHole||[0,0,0,0],Kt=N.w/2,Rn=N.d/2,Tn=A.stairHole?[[-Kt,Lt,-Rn,Rn],[on,Kt,-Rn,Rn],[Lt,on,-Rn,ht],[Lt,on,vn,Rn]]:[[-Kt,Kt,-Rn,Rn]];for(const[ui,Vn,Sn,Zt]of Tn)Vn-ui<.05||Zt-Sn<.05||Xe.add(p(h(L(new De(Vn-ui,.22,Zt-Sn),ue),Rt),(ui+Vn)/2,.09,(Sn+Zt)/2))}const $t=[];for(const[Rt,Lt]of Object.entries(Ee)){const{sg:on,sf:ht}=x(Xe,Lt);k?q(D,ht,$("U"+Rt+"_lo"),$("U"+Rt+"_hi"),null,{base:.2,stone:!1,T:Fn-.05}):(Ue(ht,Lt.L,.2+pt,null,Rt==="N"||Rt==="S",!0,{base:.2,stone:!1,T:Fn-.05,paneT:Fn-.03}),$t.push([0,.05,.2,Lt.L+.2,.2,.18]),M(ht,o.timber,$t.slice(-1))),Pt.sides[Rt]={g:on,sf:ht,up:xa(ht),n:Lt.n,s:1}}ut=Ae+.2+pt}return D.top=ut,D.roof=k?U(D,ut,A,$("roof")):ce(D,ut,A),de[_]=D,D}function Ze(N,A,ve,_,D){const k=N.upper,$=12,B=k.top+.2-Ht,ue=(_-ve)/$,Ae=[];for(let pt=0;pt<$;pt++){const Xe=B*(pt+1)/$;Ae.push([A,Ht+Xe/2,ve+ue*(pt+.5),D,Xe,Math.abs(ue)+.01])}M(N.g,o.wood,Ae);const Ee=A>0?-1:1,Fe=A+Ee*(D/2+.04);for(let pt=0;pt<=4;pt++){const Xe=ve+(_-ve)*pt/4,Pt=Ht+B*pt/4;N.g.add(p(h(new De(.07,.95,.07),o.woodD),Fe,Pt+.5,Xe))}const Ve=Math.hypot(_-ve,B),ut=p(h(new De(.08,.08,Ve),o.woodL),Fe,Ht+B/2+.95,(ve+_)/2);ut.rotation.x=-Math.atan2(B,_-ve),N.g.add(ut)}function St(N,A,ve,_,D){const k=tb(N);_>k?(A.position.set(ve,_-k,D),xa(N).add(A)):(A.position.set(ve,_,D),N.add(A))}const xt=(N,A)=>N==="S"?A:N==="N"||N==="E"?-A:A;function At(N,A,ve,_,D,k=.1){const $=N.upper.sides[A];return ve.rotation.y=un,St($.sf,ve,xt(A,_),D,-((Fn-.05)/2+k/2+.01)),ve}const ot=(N,A,ve,_,D=0)=>m(N.upper.U,A,ve,_,D,.2);function Vt(N,A,ve=0,_=.9){for(let D=0;D<A.length-1;D++){const[k,$]=A[D],[B,ue]=A[D+1],Ae=Math.hypot(B-k,ue-$),Ee=p(h(new De(Ae,.07,.07),o.woodL),(k+B)/2,ve+_,($+ue)/2);Ee.rotation.y=-Math.atan2(ue-$,B-k),N.add(Ee);const Fe=Math.max(1,Math.round(Ae/.5));for(let Ve=0;Ve<=Fe;Ve++)N.add(p(h(new De(.05,_,.05),o.woodD),k+(B-k)*Ve/Fe,ve+_/2,$+(ue-$)*Ve/Fe))}}function ft(N,A,ve,_,D,k=.1,$=!0){const B=N.sides[A];return $&&(ve.rotation.y=un),St(B.sf,ve,xt(A,_),D,$?-(Fn/2+k/2+.01):Fn/2+k/2+.01),ve}const et=(N,A,ve,_,D=0)=>m(N.g,A,ve,_,D,Ht),bt=(N,A,ve,_,D=0)=>m(N.g,A,ve,_,D,0),yn=(N,A,ve)=>tf(N,A,ve),xn=document.createElement("canvas");xn.width=512,xn.height=280;const Yn=new qc(xn);Yn.colorSpace=Un;let qn=i;function E(N=qn){qn=N;const A=xn.getContext("2d");if(!A)return;const ve=512,_=N.filter(k=>k==="done").length;A.fillStyle="#2e2422",A.fillRect(0,0,ve,280),A.fillStyle="#e3d5b6",A.font=`800 40px ${au}`,A.textAlign="left",A.fillText("TASKS",28,58),A.fillStyle="#ffd27a",A.textAlign="right",A.fillText(`${_} / 5`,ve-28,58);const D={done:"#6f9a52",work:"#d9762e",review:"#4f9a96",todo:"#6e6668"};["L","D","B","F","R"].forEach((k,$)=>{const B=28+$*94,ue=90;A.fillStyle=D[N[$]??"todo"],A.beginPath(),A.roundRect(B,ue,78,96,14),A.fill(),A.fillStyle="rgba(255, 255, 255, 0.22)",A.beginPath(),A.roundRect(B+6,ue+6,66,18,8),A.fill(),A.fillStyle="#1e1a1c",A.font=`800 46px ${au}`,A.textAlign="center",A.fillText(k,B+39,ue+70)}),A.fillStyle="#1b1616",A.beginPath(),A.roundRect(28,220,ve-56,28,14),A.fill(),_&&(A.fillStyle="#d9762e",A.beginPath(),A.roundRect(28,220,(ve-56)*_/5,28,14),A.fill()),Yn.needsUpdate=!0}E(),document.fonts&&document.fonts.ready.then(()=>E());function P(){const N=new Re;return N.add(h(new De(2.7,1.65,.1),o.woodD)),N.add(p(new Ot(new cn(2.45,1.35),new Zn({map:Yn,toneMapped:!1})),0,0,.06)),N.add(p(h(new De(2.9,.14,.2),o.wood),0,.9,.02)),N.add(p(G(.18),0,1.08,.06)),N}{const N=Mi.war,A=le(N,{pitch:.62}),ve=Ht+N.wallH;et(A,I(3.4,2,.86),-2.5,-.6);{const _=new cn(3,1.7,26,16),D=_.attributes.position,k=[];for(let B=0;B<D.count;B++){const ue=D.getX(B),Ae=D.getY(B),Ee=Math.max(0,Math.sin(ue*2.1+1)*Math.cos(Ae*2.7)*.1+Math.sin(ue*5+Ae*3)*.03);D.setZ(B,Ee),k.push(...Ee>.08?[.86,.82,.76]:Ee>.03?[.5,.38,.28]:Ee>.005?[.42,.55,.32]:[.32,.5,.62])}_.setAttribute("color",new Nt(k,3)),_.computeVertexNormals();const $=v(p(h(_,new mo({vertexColors:!0,gradientMap:c}),!1),-2.5,Ht+.91,-.6),-un/2,0,0);A.g.add($);for(const[B,ue,Ae]of[[-.9,-.3,a.red],[.4,.3,"#3f5f8f"],[1,-.4,a.gold],[-.2,-.5,a.red]])A.g.add(p(h(new je(.012,.012,.24,4),o.dark,!1),-2.5+B,Ht+1.05,-.6+ue)),A.g.add(p(h(new De(.12,.07,.01),d(Ae),!1),-2.5+B+.06,Ht+1.13,-.6+ue));for(const[B,ue]of[[-1.55,-.85],[1.55,.85]])et(A,se(),-2.5+B,-.6+ue).position.y=Ht+.9}et(A,oe(),-6.1,-2.6,nf(-6.1,-2.6,-2.5,-.6)),et(A,Q(1.6,[a.redD,a.bone,a.red,a.black,a.redL,a.redD]),-4.6,.6),ft(A,"N",P(),3.8,Ht+1.95,.12),ft(A,"N",Me(),-2.5,Ht+2.2,.1),ft(A,"N",Me(),.9,Ht+2.1,.1),ft(A,"N",re(1,1.9),-5.4,ve-.3,.04),ft(A,"N",re(1,1.9),6.4,ve-.3,.04),ft(A,"W",W(4),.6,Ht,.3),ft(A,"E",xe(a.red),-2,Ht+1.9,.1),ft(A,"E",xe(a.black),1.2,Ht+1.9,.1),et(A,Be(7),6.3,-3.3),et(A,Be(0,.85),-6.7,3.5),et(A,st(),6.3,1.6,-un/2),et(A,ye(.6),5.3,3.6,.3),et(A,ye(.45),5.9,3.7,.9),et(A,ke(.9),-6.6,-.6),et(A,Je(),-.9,-2.2),Ce("plaza",...yn(N,0,7.4),5.8,3.6,-N.ry,.014),bt(A,dt(),-4.4,6,.3),bt(A,dt(),5.6,5.9,-.2),bt(A,Ye(3.4),-2.6,5),bt(A,Ye(3.4),2.6,5),bt(A,nt(2.6),-7,6.2),bt(A,nt(2.2),7.8,5.4),bt(A,Be(0),-6.2,5),bt(A,Ft(2.4),-3,-6),bt(A,ke(),4.4,-5.6),bt(A,ke(.9),5,-6.1),bt(A,ke(1,!0),3.6,-6.2,.4),bt(A,v(W(4),0,un,0),.8,-5.6),bt(A,gt(3),-8.6,-1,un/2)}{const N=Mi.library,A=le(N,{pitch:.66,stairHole:[4,4.84,-2,0]}),ve=Ht+N.wallH;for(const k of[-3.6,-1.4])et(A,Mt(2),k,-N.d/2+Fn/2+.27);for(const k of[-2.1,.3])et(A,Mt(2),-N.w/2+Fn/2+.27,k,un/2);const _=Ct("books");et(A,_.g,1.8,-1.2),et(A,Pe(.18,4),2.45,-.95).position.y=Ht+.79;{const k=new Re;k.add(p(h(new De(1,.45,.9),d("#5a1f2a")),0,.3,0)),k.add(p(h(new De(.86,.12,.74),d("#7a2a36")),0,.58,.04)),k.add(p(h(new De(1,.95,.22),d("#5a1f2a")),0,.8,-.38));for(const $ of[-1,1])k.add(p(h(new De(.2,.6,.9),d("#4a1822")),$*.5,.52,0));et(A,k,-3.3,1.9,.9)}et(A,Q(1.5,["#3a1f3a",a.bone,"#5a2a4a",a.redD,"#e0cfa8","#3a1f3a"]),-1.2,.8);{const k=new Re;k.add(p(h(new je(.08,.2,1,8),o.woodD),0,.5,0)),k.add(v(p(h(new De(.6,.06,.44),o.wood),0,1.06,0),.35,0,0)),k.add(v(p(h(new De(.5,.03,.36),d("#e6d9bc")),0,1.1,.01),.35,0,0)),et(A,k,2.3,2.5,-.5)}{const k=new Re;k.add(p(h(new je(.05,.2,.9,10),o.woodD),0,.45,0));const $=p(new Re,0,1.25,0);$.rotation.z=.4;const B=h(new rn(.34,24,16),d("#ffffff",{map:l.globe}));$.add(B),$.add(v(h(new Pn(.4,.02,6,28),o.gold),0,un/2,0)),k.add($),et(A,k,.5,3),b.push({o:B,axis:"y",v:.25})}{const k=new Re;k.add(p(h(new je(.16,.26,.9,8),o.woodD),0,.45,0)),k.add(p(h(new rn(.22,16,12),f("#5fe0d0",1),!1),0,1.12,0));for(let $=0;$<3;$++){const B=$/3*un*2;g(k,new V(Math.cos(B)*.14,.92,Math.sin(B)*.14),new V(Math.cos(B),2,Math.sin(B)),.3,.03,o.bone,0,5)}et(A,k,3,-3.2)}const D=[];for(const[k,$,B]of[[.2,-3.4,5],[.75,-3.5,3],[-4.2,3.3,4]]){const[ue,Ae]=yn(N,k,$);let Ee=Ht;for(let Fe=0;Fe<B;Fe++){const Ve=y(.06,.1);D.push({x:ue+y(-.03,.03),y:Ee+Ve/2,z:Ae+y(-.03,.03),sx:y(.32,.42),sy:Ve,sz:y(.24,.3),ry:N.ry+y(-.3,.3),c:T(e.BOOK_COLS)}),Ee+=Ve}}s.instanced(s.UNIT_BOX,D,{cast:!0}),et(A,se(),-4.3,3.4).position.y=Ht+.42,et(A,Pe(.5),-4.5,2.9),et(A,Pe(.34),-4.2,2.7),ft(A,"E",re(.9,1.6),-3,ve-.3,.04),ft(A,"S",Me(),1.6,Ht+2.1,.1);{const k=new Re;k.add(p(h(new je(2.2,2.4,7.6,22),d("#ffffff",{map:S(l.castleWall,3.5,2.4)})),0,3.8,0)),k.add(p(h(new je(2.6,2.4,.4,22),o.stone),0,7.7,0)),k.add(p(h(new Ln(2.9,3.6,22),d("#ffffff",{map:S(l.roof,5,2)})),0,9.7,0)),k.add(p(G(.45),0,11.8,0));for(const[$,B]of[[.5,2.6],[2,4.6],[3.6,3.4],[5.2,5.6]])k.add(p(v(h(new De(.4,.9,.12),o.pane,!1),0,-$+un/2,0),Math.cos($)*2.32,B,Math.sin($)*2.32));k.add(p(v(re(1,2.2),0,.6,0),Math.sin(.6)*2.42,6.8,Math.cos(.6)*2.42)),bt(A,k,5.6,3.4)}qe(A.g,[[-5.8,4.9],[-5.8,7.6],[-9,7.6],[-9,4.9]],.7);for(let k=0;k<10;k++)bt(A,Ke(y(.6,.9)),y(-8.6,-6.2),y(5.3,7.1));bt(A,it(),1.2,6.2),bt(A,Oe(1.6,!0),3,6.7,un),bt(A,nt(2.2),-.4,5.6),bt(A,tt(0),-4.6,4.6),bt(A,ye(.55),6.2,-1.4,.3),bt(A,ye(.4),6.3,-.8,.8),Ce("dirt",...yn(N,.5,6.4),4.6,2.2,-N.ry,.013),Ze(A,4.42,-3.4,-.2,.84),Vt(A.upper.U,[[4,0],[4,-2],[4.84,-2]],.2);for(const k of[-3.6,-1.4,1])ot(A,Mt(2),k,-N.d/2+Fn/2+.27);for(const k of[-2.1,.3,2.5])ot(A,Mt(2),-N.w/2+Fn/2+.27,k,un/2);ot(A,I(2.2,1,.8,o.wood),.2,.7),ot(A,rt(),-.4,.6).position.y=1.04,ot(A,rt(),.9,.9).position.y=1.04,ot(A,p(h(new De(.5,.03,.36),d("#e6d9bc")),0,0,0),.3,.5).position.y=1.03,ot(A,Pe(.2),-.6,1).position.y=1,ot(A,Pe(.14),.95,.4).position.y=1,ot(A,Je(),.2,1.6),ot(A,Je(),-.9,1.5),ot(A,ct(),2.4,2.9,un),ot(A,Tt(),-2.6,2.6),ot(A,_t(),2.9,-2.8),ot(A,Q(1.3,["#3a1f3a",a.bone,"#5a2a4a",a.redD,"#e0cfa8","#3a1f3a"]),.2,.7),At(A,"S",O(),-.6,1.75,.06),At(A,"E",Me(),2.4,1.8,.1),ot(A,st(),-3.6,3.2,0)}{const N=Mi.studio,A=le(N,{pitch:.58}),ve=Ht+N.wallH,_=Ct("paper");et(A,_.g,-2,-1.6);{const Ae=new Re;Ae.add(h(new De(1.6,1.25,.08),o.wood)),Ae.add(p(new Ot(new cn(1.45,1.1),new Zn({map:l.moodboard,toneMapped:!1})),0,0,.05)),ft(A,"N",Ae,1.6,Ht+1.75,.08)}et(A,I(1.2,.7,.74,o.woodL),2.6,-2,.1);for(const[Ae,Ee,Fe]of[[-.35,-.1,"#3f5f8f"],[0,.12,a.red],[.32,-.05,a.gold],[.12,-.2,"#5f8a52"]])et(A,p(h(new je(.08,.09,.16,12),d(Fe)),0,.08,0),2.6+Ae,-2+Ee).position.y=Ht+.78;for(let Ae=0;Ae<3;Ae++){const Ee=p(h(new De(.8,.6,.04),d(T(["#efe4cc","#e2d4b6"]))),0,.3,0);Ee.rotation.x=-.22,et(A,Ee,3.7-Ae*.1,1.4+Ae*.12,-un/2)}et(A,Ke(1.1),3.8,2.8),et(A,Ke(.9),-3.8,2.9),et(A,Mt(1.6),-N.w/2+Fn/2+.27,.6,un/2),ft(A,"E",re(.9,1.5),.6,ve-.3,.04);const[D,k,$,B]=N.deck;A.g.add(p(h(L(new De(k-D,.2,B-$),2.6),d("#ffffff",{map:l.planks})),(D+k)/2,.1,($+B)/2));const ue=p(new Re,0,.2,0);A.g.add(ue),qe(ue,[[D,$+.1],[D,B],[-2,B]],.85),qe(ue,[[3.4,B],[k,B],[k,$+.1]],.85),m(ue,$e(),-1.5,5.3,Math.atan2(-2.4- -1.5,6.2-5.3)),m(ue,Oe(1.6,!0),3,4.4,0),m(ue,Ke(1),-3.7,4),m(ue,Ke(.8),3.8,7.1),m(ue,tt(0),-3.9,7.3),m(ue,p(h(new je(.16,.14,.3,10),o.wood),0,.15,0),-3,5),m(ue,p(h(new je(.14,.12,.26,10),o.red),0,.13,0),-2.7,4.6);for(let Ae=0;Ae<14;Ae++)bt(A,p(h(new rn(.14,8,6),d(T([a.red,a.bone,"#d98a3a",a.redL]))),0,.14,0),y(-3.5,3.5),y(-5.2,-4.2));bt(A,nt(2),4.9,-4.6)}const X=Ct("screen"),j=Ct("screen");{const N=Mi.workshop,A=le(N,{pitch:.6,chimney:[-4,-1.6]}),ve=Ht+N.wallH;et(A,X.g,-3,-1.4),et(A,j.g,2,-1.4),et(A,_t(),-5,2.6);{const _=new Re;for(const D of[.9,1.5])_.add(p(h(new De(2.4,.06,.4),o.wood),0,D,0));for(const D of[-1,1])_.add(p(h(new De(.06,1.7,.4),o.woodD),D*1.2,.85,0));for(let D=0;D<7;D++)_.add(p(Ge(T(["#5fb8c8","#8fbf5a","#d98a3a","#9a7ac8","#5fe0d0"])),-1+D*.32,.93+D%2*.6,0));_.add(p(G(.14),.9,1.65,0)),et(A,_,-.5,-N.d/2+Fn/2+.25)}{const _=I(2,.8,.86,o.woodD);_.add(p(ge(),.4,.9,0)),_.add(v(p(h(new je(.02,.02,.4,6),o.wood),-.5,.92,.1),un/2,0,.4)),et(A,_,3.9,-3.2)}{const _=new Re;_.add(p(h(new De(.9,.8,.8),o.iron),0,.4,0)),_.add(p(h(new cn(.4,.3),f("#ff7a2a",1.8),!1),0,.35,.41)),_.add(p(h(new je(.1,.1,2.2,8),o.iron),0,1.9,-.2)),et(A,_,-5.2,.7,un/2)}for(const[_,D,k,$]of[[4.2,1.7,.4,a.gold],[3.5,1.35,.26,a.ironL]]){const B=new Re;B.add(v(h(new je(k,k,.1,18),d($)),un/2,0,0));for(let ue=0;ue<10;ue++){const Ae=ue/10*un*2;B.add(p(h(new De(.12,.12,.1),d($)),Math.cos(Ae)*(k+.05),Math.sin(Ae)*(k+.05),0))}ft(A,"N",B,_,Ht+D,.1),b.push({o:B,axis:"z",v:$===a.gold?.6:-.9})}ft(A,"W",W(4),-1.2,Ht,.3),ft(A,"S",re(1,1.7),-2.4,ve-.3,.04),ft(A,"S",xe(a.red),2.6,Ht+1.8,.1),et(A,ke(),-5.2,-3.2),et(A,ye(.6),-4.6,-3.4,.3),et(A,ye(.6),5,3.2,.2),et(A,we(),4.3,3.4),Ce("dirt",...yn(N,0,6.2),6.6,2.8,-N.ry,.013),bt(A,Ft(2.6),-2.6,5.4),bt(A,Qe(),2.6,6.2,.4);{const _=new Re;_.add(p(h(new je(.4,.45,.6,12),o.woodL),0,.3,0)),_.add(v(p(h(new je(.03,.03,.7,6),o.woodD),.1,.8,0),0,0,.5)),_.add(v(p(h(new De(.26,.18,.04),o.ironL),-.08,1.1,0),0,0,.5)),bt(A,_,-5,5.6)}bt(A,ke(),5.2,5),bt(A,ke(.85),5.8,5.6),bt(A,nt(2.4),-6.6,6.8),bt(A,Be(0,.9),7.4,-1.4)}let pe;{const N=Mi.tavern,A=le(N,{pitch:.6,chimney:[-1.5,-3.1],stairHole:[-5.34,-4.44,-2.8,-.5]}),ve=Ht+N.wallH;{const _=new Re;_.add(p(h(new De(.9,1.1,5),o.wood),0,.55,0)),_.add(p(h(new De(1.1,.08,5.2),o.woodL),0,1.14,0));for(let k=0;k<5;k++)_.add(p(h(new De(.02,.9,.9),o.woodD),-.46,.5,-2+k));for(let k=0;k<6;k++)_.add(p(Ge(T(["#4f7a4a","#8a2a24","#b08a3e","#3f5f8f"])),y(-.2,.2),1.18,-2.2+k*.8));_.add(p(G(.2),0,1.3,2.3)),et(A,_,4.1,-.6);const D=new Re;for(const k of[1.5,2])D.add(p(h(new De(.3,.05,4),o.wood),0,k,0));for(let k=0;k<10;k++)D.add(p(Ge(T(["#4f7a4a","#8a2a24","#b08a3e","#3f5f8f","#5fb8c8"])),0,k%2?2.03:1.53,-1.8+k*.4));et(A,D,5.12,-.6),et(A,ke(.9,!0),4.85,2.6,un/2),et(A,ke(.9,!0),4.85,3.4,un/2)}{const _=new Re;_.add(p(h(L(new De(2.6,2,.9),1.4),o.stone),0,1,0)),_.add(p(h(new De(2.9,.18,1.1),o.wood),0,2.05,.05)),_.add(p(h(new cn(1.2,.8),f("#ff7a2a",2),!1),0,.55,.46)),_.add(p(it(),0,0,.85)),_.add(p(G(.22),0,2.32,.1)),pe=new Hi("#ff9a4a",12,9,2),pe.position.set(0,.9,1.2),_.add(pe),ee(_,0,.3,.3,1.4),et(A,_,-1.5,-N.d/2+Fn/2+.46)}et(A,_e(),-2.2,.8),et(A,Je(),-3.1,.8),et(A,Je(),-1.3,.8),et(A,_e(.65),1,2.3),et(A,Je(),.1,2.3),et(A,Je(),1.9,2.3),et(A,Je(),1,3.2);for(const[_,D]of[[-2.4,.6],[-1.9,1],[1.2,2.1],[.8,2.5]])et(A,We(),_,D).position.y=Ht+.8;et(A,Je(),3.2,-2.4),ft(A,"N",Me(),2.6,Ht+2.1,.1),ft(A,"S",xe(a.black),-3,Ht+1.9,.1),ft(A,"S",re(.9,1.6),1.6,ve-.3,.04),ft(A,"W",Me(),-2.6,Ht+2.2,.1),Ce("dirt",...yn(N,-.5,6.4),4.8,2.6,-N.ry,.013),bt(A,I(3.6,.9,.8,o.woodL),.4,6.55),bt(A,Oe(3.6,!1),.4,5.75),bt(A,Oe(3.6,!1),.4,7.35,un);for(const[_,D]of[[-.6,6.4],[.8,6.7],[1.6,6.4]])bt(A,We(),_,D).position.y=.84;qe(A.g,[[-4.6,6.6],[-4.6,8.6],[3.6,8.6],[3.6,4.3]],.9);for(const[_,D]of[[-4.6,8.6],[3.6,8.6],[3.6,4.3]])bt(A,p(h(new je(.06,.08,2.6,6),o.woodD),0,1.3,0),_,D);R(A.g,[[-4.6,8.6],[3.6,8.6],[3.6,4.3]],2.5,.35),bt(A,ke(),3,5.2),bt(A,ke(.8,!0),2.6,7.9,.3),bt(A,w("TAVERN"),-6.4,3.6,-un/2),bt(A,nt(2.2),-8.4,5.6),Ze(A,-4.89,-3.6,-.6,.9),Vt(A.upper.U,[[-4.44,-.5],[-4.44,-2.8],[-5.34,-2.8]],.2);for(const[_,D]of[[-2.6,a.red],[.8,"#3f5f8f"],[4,a.redD]])ot(A,z(D),_,-2.75),ot(A,st(),_+.95,-3.4,un/2).scale.setScalar(.7),ot(A,be(.8,1.6),_-.5,-1.35),ot(A,Pe(.16),_-.62,-3.55);for(const _ of[-.9,2.4])ot(A,ie(2.5),_,-2.6);{const _=h(new cn(8.6,1.1),d(a.redD),!1);_.rotation.x=-un/2,ot(A,_,.4,.9).position.y=.212}ot(A,fe(),.8,3.45,un),ot(A,Oe(1.6,!0),2.8,3.4,un),ot(A,I(.9,.7,.8,o.woodL),4.4,1.6),ot(A,Je(),4.4,2.4),ot(A,Pe(.16,0),4.5,1.5).position.y=1;{const _=new Re;_.add(p(h(new je(.06,.12,.8,8),o.woodD),0,.4,0)),_.add(p(h(new je(.28,.2,.14,14),d("#b8b0a8")),0,.86,0)),_.add(v(p(h(new Ri(.24,14),d("#5f8fa8"),!1),0,.92,0),-un/2,0,0)),ot(A,_,-2.2,3.3)}ot(A,Ke(.9),-3.6,3.3),At(A,"S",xe(a.red),-1.2,1.7,.1),At(A,"E",re(.9,1.5),1.6,2.5,.04)}return{HOUSES:de,buildHouse:le,inH:et,outH:bt,onWall:ft,W2:yn,deskF:X,deskB:j,hearthLight:pe,drawBoard:E}}const{PI:_n}=Math;function va(s,e,t){let n=1e9;for(let i=0;i<t.length-1;i++){const[r,o]=t[i],[a,l]=t[i+1],c=a-r,u=l-o,d=c*c+u*u||1,f=Math.max(0,Math.min(1,((s-r)*c+(e-o)*u)/d));n=Math.min(n,Math.hypot(s-r-c*f,e-o-u*f))}return n}function Qd(s,e,t,n){const i=t?[...s,s[0]]:s,r=[],o=[],a=[];let l=0;for(let u=0;u<i.length;u++){const d=i[Math.max(0,u-1)],f=i[Math.min(i.length-1,u+1)];let h=f[0]-d[0],p=f[1]-d[1];if(t&&(u===0||u===i.length-1)){const T=s[s.length-1],S=s[1];h=S[0]-T[0],p=S[1]-T[1]}const v=Math.hypot(h,p)||1,m=-p/v,g=h/v,y=i[u];if(u>0){const T=i[u-1];l+=Math.hypot(y[0]-T[0],y[1]-T[1])}if(r.push(y[0]+m*e/2,n,y[1]+g*e/2,y[0]-m*e/2,n,y[1]-g*e/2),o.push(0,l,1,l),u>0){const T=u*2;a.push(T-2,T,T-1,T-1,T,T+1)}}const c=new dn;return c.setAttribute("position",new Nt(r,3)),c.setAttribute("uv",new Nt(o,2)),c.setIndex(a),c.computeVertexNormals(),c}async function ib(s,e,t){const{scene:n,TEX:i,toon:r,mesh:o,at:a,rot:l,tiled:c,rnd:u,rr:d,pick:f,wallUV:h,nrm:p,M:v,instanced:m}=s,{SPINNERS:g,plantFlora:y,skullPole:T,totem:S,brazier:L,hay:C}=e,M=new V(-62,27,70).normalize(),b=new Ot(new rn(600,32,16),new ai({side:ei,depthWrite:!1,fog:!1,uniforms:{zen:{value:new yt("#2b3b78")},mid:{value:new yt("#7f8fc4")},hor:{value:new yt("#f2aa7c")},low:{value:new yt("#c98a72")},sunCol:{value:new yt("#ffa864")},sunDir:{value:M}},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 zen, mid, hor, low, sunCol, sunDir; varying vec3 vDir;
    void main() {
      vec3 d = normalize(vDir); float h = d.y;
      vec3 c = h > 0.0 ? mix(mix(hor, mid, smoothstep(0.0, 0.22, h)), zen, smoothstep(0.22, 0.85, h)) : mix(hor, low, smoothstep(0.0, -0.35, h));
      float s = max(dot(d, sunDir), 0.0);
      c += sunCol * (pow(s, 6.0) * 0.45 + pow(s, 90.0) * 0.8 + pow(s, 2000.0) * 6.0);
      gl_FragColor = vec4(c * 1.2, 1.0);
    }`}));b.renderOrder=-100,b.frustumCulled=!1,n.add(b);const G=new Ru("#d6a487",230,640);n.fog=G;const F=new ug("#9aa8d8","#4a3428",1.05);n.add(F);const K=new jf("#ffb070",2.3);K.position.copy(M).multiplyScalar(110),K.castShadow=!0,K.shadow.mapSize.set(4096,4096),Object.assign(K.shadow.camera,{left:-70,right:70,top:66,bottom:-66,near:1,far:260}),K.shadow.camera.updateProjectionMatrix(),K.shadow.bias=-5e-4,K.shadow.normalBias=.05,n.add(K);const ne=new Ro;for(let O=0;O<=160;O++){const $e=O/160*_n*2,Ge=Qr($e),ge=Math.cos($e)*Ge,we=-Math.sin($e)*Ge;O===0?ne.moveTo(ge,we):ne.lineTo(ge,we)}const ee=new Wa(ne,{depth:2.4,bevelEnabled:!0,bevelThickness:.5,bevelSize:.7,bevelSegments:3,curveSegments:4});ee.rotateX(-_n/2);const I=c(i.grass,1/9,1/9);function se(O,$e){const Ge=i.strata.clone();return Ge.wrapS=bi,Ge.wrapT=oi,Ge.repeat.set(1/8,-1/($e-O)),Ge.offset.set(0,$e/($e-O)),Ge.needsUpdate=!0,r("#ffffff",{map:Ge})}const oe=new Ot(ee,[r("#ffffff",{map:I}),se(-1.9,1.5)]);oe.position.y=-2.9,oe.receiveShadow=!0,n.add(oe);const Q=kS(s,await t);n.add(Q.underside);for(const O of["walls","towers","gate"])n.add(Q[O]);const Me=r("#fff4ea",{emissive:"#e8c8b0",emissiveIntensity:.25}),re=new rn(1,16,12),W=new Re;function xe(O){const $e=(ge,we,Qe)=>ge.set(we).lerp(new yt(Qe),O),Ge=b.material.uniforms;for(const ge of["zen","mid","hor","low","sunCol"])$e(Ge[ge].value,ts[ge],es[ge]);$e(G.color,ts.fog,es.fog),$e(F.color,ts.sky,es.sky),$e(F.groundColor,ts.ground,es.ground),F.intensity=Er.lerp(ts.skyLight,es.skyLight,O),$e(K.color,ts.sun,es.sun),K.intensity=Er.lerp(ts.sunLight,es.sunLight,O),$e(Me.color,ts.cloudBody,es.cloudBody),$e(Me.emissive,ts.cloud,es.cloud)}n.add(W);for(let O=0;O<22;O++){const $e=O/22*_n*2+d(-.12,.12),Ge=d(100,260),ge=d(1.6,3.2),we=new Re;for(let Qe=0;Qe<7;Qe++){const _e=new Ot(re,Me),We=d(1.6,2.8)*ge;_e.scale.set(We,We*.7,We),_e.position.set(d(-3.5,3.5)*ge,d(-.3,1.2)*ge,d(-1.8,1.8)*ge),we.add(_e)}we.position.set(Math.cos($e)*Ge,d(-45,28),Math.sin($e)*Ge),W.add(we)}{const O=[],$e=[],Ge=[];for(let ge=0;ge<420;ge++){const we=ge/420*_n*2+d(-.006,.006),Qe=Qr(we);if(u()<.55){const _e=d(.5,2.8),We=d(-.55,-1.8);O.push({x:Math.cos(we)*(Qe+.8),y:We-_e/2,z:Math.sin(we)*(Qe+.8),sx:d(.7,1.3),sy:_e,sz:d(.7,1.3),rx:_n+d(-.12,.12),rz:d(-.12,.12),c:f(["#4a3424","#3e2c20","#4f6a3a","#5a4a30"])})}ge%2===0&&$e.push({x:Math.cos(we)*(Qe+.3),y:-.06,z:Math.sin(we)*(Qe+.3),sx:d(.5,.8),sy:d(.18,.28),sz:d(.5,.8),c:f(["#5f7f42","#6a8a48","#55753c"])})}for(let ge=0;ge<7;ge++){const we=d(0,_n*2),Qe=Qr(we)+d(4,12);Ge.push({x:Math.cos(we)*Qe,y:d(-14,-4),z:Math.sin(we)*Qe,s:d(.8,2.2)})}m(new Ln(.06,1,4),O,{}),m(new rn(1,10,6),$e,{});for(const ge of Ge){const we=new Re;we.add(a(o(new ki(1.2*ge.s,0),r("#6e5240")),0,-.4*ge.s,0)),we.add(a(o(new je(1*ge.s,1.1*ge.s,.3*ge.s,9),r("#6f8b49")),0,.5*ge.s,0)),u()<.6&&we.add(a(e.tree(f(["pine","autumn","dead"]),.5*ge.s),0,.6*ge.s,0)),we.position.set(ge.x,ge.y,ge.z),we.rotation.y=d(0,6),n.add(we)}}const Be=se(-.75,1.35),st={ruin:{trees:["tree_pine","tree_spruce","tree_dead","tree_pine","tree_oak"],clear:[[-.25,-.1,.32],[.35,.3,.3],[.1,.5,.14]]},farm:{trees:["tree_oak","tree_fruit","tree_maple","tree_birch","tree_fruit"],clear:[[-.2,-.15,.32],[.3,.25,.46],[.35,-.45,.22],[.05,.55,.12]]},shrine:{trees:["tree_cherry","tree_maple","tree_cherry","tree_cypress"],clear:[[0,0,.45]]},falls:{trees:["tree_pine","tree_spruce","tree_birch","tree_willow","tree_spruce"],clear:[[.25,.3,.33],[.52,.52,.26]]}},ye=["bush_round","bush_round","bush_flower","bush_berry","bush_fern","bush_grass"];function ke(O,$e,Ge,ge,we){y($e,Ge,O.position.x+ge,O.position.z+we,O.position.y)}function Je(O,$e,Ge,ge){const{trees:we,clear:Qe}=st[Ge],_e=$e/10,We=[...Qe.map(([w,z,be])=>[w,z,be]),...ge.map(([w,z])=>[w,z,.16])],R=(w,z,be)=>{for(let ie=0;ie<60;ie++){const fe=d(0,_n*2),Ce=d(w,z),de=Math.cos(fe)*Ce,Se=Math.sin(fe)*Ce;if(We.every(([Ue,Z,Te])=>Math.hypot(de-Ue,Se-Z)>Te+be))return We.push([de,Se,be]),[de*$e,Se*$e]}return null};for(let w=0;w<7;w++){const z=R(.3,.74,.12);z&&y(we[w%we.length],d(1,1.3)*_e,O.position.x+z[0],O.position.z+z[1],O.position.y)}for(let w=0;w<9;w++){const z=R(.15,.78,.05);z&&y(f(ye),d(.75,1.25)*_e,O.position.x+z[0],O.position.z+z[1],O.position.y)}}const dt=c(i.water,1,4);function Ye(O,$e,Ge,ge,we,Qe){const _e=new Re;_e.position.set(O,$e,Ge),n.add(_e);const We=new Ro;for(let be=0;be<=56;be++){const ie=be/56*_n*2,fe=ge*(1+.12*Math.sin(3*ie+Qe)+.07*Math.sin(5*ie+2*Qe));be===0?We.moveTo(Math.cos(ie)*fe,-Math.sin(ie)*fe):We.lineTo(Math.cos(ie)*fe,-Math.sin(ie)*fe)}const R=new Wa(We,{depth:1.4,bevelEnabled:!0,bevelThickness:.35,bevelSize:.5,bevelSegments:2,curveSegments:3});R.rotateX(-_n/2),_e.add(a(new Ot(R,[r("#ffffff",{map:I}),Be]),0,-1.75,0));const w=o(new Ln(ge*.95,ge*2.3,12,3),r("#6e5240"),!1);w.rotation.x=_n,w.position.y=-2.1-ge*1.15,_e.add(w);for(let be=0;be<14;be++){const ie=d(0,_n*2),fe=d(.2,.9);_e.add(a(l(o(new ki(d(.8,2)*(ge/10),0),r(f(["#6e5240","#5f4636","#7a5c47"]))),d(0,3),d(0,3),0),Math.cos(ie)*ge*.95*fe,-2.1-(1-fe)*ge*2.3,Math.sin(ie)*ge*.95*fe))}for(let be=0;be<26;be++){const ie=d(0,_n*2),fe=d(.6,2.4);_e.add(a(l(o(new Ln(.07,fe,4),r("#4a3424")),_n,0,0),Math.cos(ie)*ge*1.02,-.6-fe/2,Math.sin(ie)*ge*1.02))}const z=ge/10;if(we==="ruin"){const be=a(new Re,-ge*.25,0,-ge*.1);be.add(a(o(new je(1.7*z,1.9*z,5.5*z,14),r("#ffffff",{map:c(i.castleWall,2.5,1.6)})),0,2.75*z,0));for(let fe=0;fe<7;fe++){const Ce=fe/7*_n*2;be.add(a(o(new De(.7*z,d(.4,1.6)*z,.5*z),v.stone),Math.cos(Ce)*1.6*z,5.6*z,Math.sin(Ce)*1.6*z))}be.add(a(o(new De(.4*z,1*z,.1),v.pane,!1),0,2.6*z,1.85*z)),_e.add(be);for(const fe of[-1,1])_e.add(a(o(new De(.7*z,3.2*z,.7*z),v.stone),ge*.35+fe*1.3*z,1.6*z,ge*.3));_e.add(a(o(new De(3.3*z,.6*z,.7*z),v.stone),ge*.35,3.4*z,ge*.3)),_e.add(a(T(2.4),ge*.1,0,ge*.5));const ie=[[.5,-.5,"tree_pine"],[-.6,.5,"tree_maple"],[.2,.6,"tree_dead"]];for(const[fe,Ce,de]of ie)ke(_e,de,1.2*z,fe*ge,Ce*ge);Je(_e,ge,we,[[.5,-.5],[-.6,.5],[.2,.6]])}else if(we==="farm"){const be=a(new Re,-ge*.2,0,-ge*.15);be.add(a(o(h(new De(3.6*z,2.2*z,2.8*z),2.2*z,1.3),v.plankWall),0,1.1*z,0));const ie=new je(2.1*z,2.1*z,4*z,3,1);be.add(a(l(o(ie,r("#ffffff",{map:i.roof})),0,0,_n/2),0,2.2*z+.9*z,0)),be.add(a(o(new De(.8*z,1.5*z,.1),v.woodD),0,.75*z,1.42*z)),be.add(a(o(new De(.6*z,.6*z,.1),v.pane,!1),1.1*z,1.3*z,1.42*z)),_e.add(be);const fe=o(new cn(ge*.8,ge*.5),r("#ffffff",{map:i.field}),!1);fe.rotation.x=-_n/2,fe.position.set(ge*.3,.03,ge*.25),_e.add(fe);const Ce=a(new Re,ge*.35,0,-ge*.45);Ce.add(a(o(new je(.8*z,1.2*z,4*z,12),r("#e3d5b6")),0,2*z,0)),Ce.add(a(o(new Ln(1.2*z,1.4*z,12),r("#ffffff",{map:i.roof})),0,4.7*z,0));const de=a(new Re,0,3.6*z,1*z);for(let Se=0;Se<4;Se++){const Ue=new Re;Ue.rotation.z=Se*_n/2,Ue.add(a(o(new De(.5*z,2.6*z,.04),r("#e3d5b6",{side:bn})),.3*z,1.5*z,0)),de.add(Ue)}Ce.add(de),g.push({o:de,axis:"z",v:.4}),_e.add(Ce),ke(_e,"tree_maple",1.1*z,-ge*.55,ge*.4),_e.add(a(C(.5*z),ge*.05,0,ge*.55)),Je(_e,ge,we,[[-.55,.4]])}else if(we==="shrine"){for(let ie=0;ie<6;ie++){const fe=ie/6*_n*2;_e.add(a(l(o(new De(.7*z,d(2,3)*z,.5*z),v.stone),0,-fe,d(-.1,.1)),Math.cos(fe)*3*z,1.2*z,Math.sin(fe)*3*z))}_e.add(S(4*z));for(const ie of[.8,3.9])_e.add(a(L(0,1.2*z),Math.cos(ie)*1.8*z,0,Math.sin(ie)*1.8*z));const be=[[.6,.4],[-.5,-.5],[.4,-.6]];for(const[ie,fe]of be)ke(_e,"tree_maple",1.1*z,ie*ge,fe*ge);Je(_e,ge,we,be)}else{const be=[[-.5,-.3,"tree_pine"],[-.2,-.6,"tree_pine"],[.4,-.4,"tree_oak"],[-.6,.3,"tree_maple"]];for(const[Ce,de,Se]of be)ke(_e,Se,1.2*z,Ce*ge,de*ge);Je(_e,ge,we,be),_e.add(a(l(o(new Ri(ge*.28,24),r("#5c96b4",{emissive:"#2c5a72",emissiveIntensity:.35}),!1),-_n/2,0,0),ge*.25,.04,ge*.3));const ie=new Ot(new cn(1.8*z,ge*3.2),new Zn({map:dt,color:"#acb5c8",transparent:!0,opacity:.85,side:bn,depthWrite:!1}));ie.position.set(ge*.62,-ge*1.6,ge*.62),ie.rotation.y=_n/4,_e.add(ie);const fe=o(new cn(1.2*z,ge*.55),r("#6fa9c9"),!1);fe.rotation.set(-_n/2,0,-_n/4),fe.position.set(ge*.45,.05,ge*.45),_e.add(fe)}return _e}Ye(-150,6,-105,11,"ruin",.4),Ye(165,-4,-60,13,"farm",1.7),Ye(115,20,135,9,"shrine",2.9),Ye(-165,-14,85,12,"falls",4.1);const nt={};function Ft(O){const $e=nt[O];if($e)return $e;const Ge={dirt:i.dirt,sand:i.sand,plaza:i.plaza,field:i.field}[O],ge=s.canvasTex(256,256,(Qe,_e,We)=>{const R=Qe.createRadialGradient(_e/2,We/2,_e*.3,_e/2,We/2,_e/2);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(1,"rgba(255,255,255,0)"),Qe.fillStyle=R,Qe.fillRect(0,0,_e,We)});ge.wrapS=ge.wrapT=oi;const we={src:Ge,mask:ge};return nt[O]=we,we}let gt=0;function Mt(O,$e,Ge,ge,we,Qe=0,_e=.012,We=4){const R=Ft(O),w=c(R.src,ge*2/We,we*2/We),z=new Ot(new cn(ge*2,we*2),r("#ffffff",{map:w,alphaMap:R.mask,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1-gt}));return z.rotation.set(-_n/2,0,Qe),z.position.set($e,_e,Ge),z.receiveShadow=!0,z.renderOrder=-10+gt++*.01,n.add(z),z}const Ct={cobble:[i.tCobble,4,.1,"tCobble"],flag:[i.tFlag,4,.1,"tFlag"],dirt:[i.tDirt,6,.45,"tDirt"]},Pe={},qe=O=>{const $e=Math.max(0,Math.min(1,O));return $e*$e*(3-2*$e)},Ke=[],it=O=>O==="cobble"||O==="flag",Oe=O=>O.closed?[...O.line,O.line[0]]:O.line;function tt(O,$e){let Ge=null,ge=1e9;for(const we of Bs){if(we===$e||we.kind==="stones")continue;const Qe=va(O[0],O[1],Oe(we))-we.w/2;Qe<ge&&(ge=Qe,Ge=we)}return ge<.6?Ge:null}function rt(O,$e,Ge){const ge=Oe(Ge),we=Ge.w/2+.02,Qe=$e?[...O].reverse():[...O];let _e=0;for(;_e<Qe.length-2&&va(Qe[_e][0],Qe[_e][1],ge)<we;)_e++;if(_e===0)return null;let We=Qe[_e-1],R=Qe[_e];for(let be=0;be<12;be++){const ie=[(We[0]+R[0])/2,(We[1]+R[1])/2];va(ie[0],ie[1],ge)<we?We=ie:R=ie}const z=[[(We[0]+R[0])/2,(We[1]+R[1])/2],...Qe.slice(_e)];return $e?z.reverse():z}function ct(O,$e){const Ge=O.kind;let ge=Oe(O);const we=O.closed?[!1,!1]:[!O.refs[0],!O.refs[O.refs.length-1]];if(!O.closed&&it(Ge))for(const he of[0,1]){if(!we[he])continue;const He=he?ge[ge.length-1]:ge[0],te=tt(He,O);if(!te||te.kind===Ge||!it(te.kind))continue;const J=rt(ge,he===1,te);if(!J)continue;ge=J,we[he]=!1;const ce=he?ge[ge.length-1]:ge[0],Le=he?ge[ge.length-2]:ge[1],x=Math.hypot(ce[0]-Le[0],ce[1]-Le[1])||1;Ke.push({x:ce[0],z:ce[1],tx:(ce[0]-Le[0])/x,tz:(ce[1]-Le[1])/x,w:O.w,kind:Ge})}const Qe=ge.length,[_e,We,R,w]=Ct[Ge],z=[0];for(let he=1;he<Qe;he++){const He=ge[he],te=ge[he-1];z.push(z[he-1]+Math.hypot(He[0]-te[0],He[1]-te[1]))}const be=z[Qe-1],ie=.02+$e*.0015,fe=[],Ce=[],de=[],Se=[];for(let he=0;he<Qe;he++){const He=ge[Math.max(0,he-1)],te=ge[Math.min(Qe-1,he+1)];let J=te[0]-He[0],ce=te[1]-He[1];if(O.closed&&(he===0||he===Qe-1)){const xt=ge[Qe-2],At=ge[1];J=At[0]-xt[0],ce=At[1]-xt[1]}const Le=Math.hypot(J,ce)||1,x=-ce/Le,H=J/Le;let q=1,U=1;if(!O.closed)for(const xt of[0,1]){const At=xt?be-z[he]:z[he];we[xt]&&(q=Math.max(q,1+.5*(1-qe(At/2.4))),U=Math.min(U,qe(At/2.2)))}const ae=O.w/2*q,le=[-(ae+R),-(ae-R),ae-R,ae+R],Ze=[0,U,U,0],St=ge[he];for(let xt=0;xt<4;xt++){const At=St[0]+x*le[xt],ot=St[1]+H*le[xt];fe.push(At,ie,ot),Ce.push(At/We,ot/We),de.push(1,1,1,Ze[xt])}if(he>0)for(let xt=0;xt<3;xt++){const At=(he-1)*4+xt,ot=At+1,Vt=he*4+xt,ft=Vt+1;Se.push(ot,ft,At,At,ft,Vt)}}const Ue=new dn;Ue.setAttribute("position",new Nt(fe,3)),Ue.setAttribute("uv",new Nt(Ce,2)),Ue.setAttribute("color",new Nt(de,4)),Ue.setIndex(Se),Ue.computeVertexNormals();let Z=Pe[Ge];Z||(Z=r("#ffffff",{map:_e,normalMap:p(w,Ge==="dirt"?1:1.8),vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),Pe[Ge]=Z);const Te=new Ot(Ue,Z);Te.receiveShadow=!0,Te.renderOrder=-5+$e*.01,n.add(Te)}const Tt=[];function _t(O){const $e=O.length,Ge=O.map(([_e,We])=>va(_e,We,La)<1.35);if(!Ge.some(Boolean))return[{pts:[...O],closed:!0}];const ge=Ge.findIndex((_e,We)=>!_e&&Ge[(We-1+$e)%$e]),we=[];let Qe=[];for(let _e=0;_e<=$e;_e++){const We=(ge+_e)%$e;if(!Ge[We]&&_e<$e){Qe.push(O[We]);continue}if(Qe.length>1&&we.push({pts:Qe,closed:!1}),_e<$e&&Ge[We]&&Qe.length){let R=_e;for(;R<$e&&Ge[(ge+R)%$e];)R++;const w=Qe[Qe.length-1],z=O[(ge+R)%$e],be=z[0]-w[0],ie=z[1]-w[1],fe=Math.hypot(be,ie);Tt.push({x:(w[0]+z[0])/2,z:(w[1]+z[1])/2,ang:Math.atan2(-ie,be),len:fe})}Qe=[]}return we}Bs.forEach((O,$e)=>{if(O.kind!=="stones"){ct(O,$e);return}const Ge=i.roadStones.clone();Ge.wrapS=oi,Ge.wrapT=bi,Ge.repeat.set(1,1/1.3),Ge.needsUpdate=!0;const ge=r("#ffffff",{map:Ge,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6});for(const we of _t(O.line)){const Qe=new Ot(Qd(we.pts,O.w,we.closed,.03),ge);Qe.receiveShadow=!0,n.add(Qe)}});{const O=(R,w,z,be,ie,fe)=>{const Ce=ie-z,de=fe-be,Se=Ce*Ce+de*de||1,Ue=Math.max(0,Math.min(1,((R-z)*Ce+(w-be)*de)/Se));return Math.hypot(R-z-Ce*Ue,w-be-de*Ue)},$e=(R,w,z,be)=>{for(const ie of Bs){if(ie===z)continue;const fe=Oe(ie),Ce=ie.w/2+be;for(let de=0;de<fe.length-1;de++){const Se=fe[de],Ue=fe[de+1];if(!(Math.abs(Se[0]-R)>Ce+1||Math.abs(Se[1]-w)>Ce+1)&&O(R,w,Se[0],Se[1],Ue[0],Ue[1])<Ce)return!0}}return!1},Ge=[1.5708,-1.6284,-.7646,.1159,-3.0065,2.36],ge=(R,w)=>{const z=Math.hypot(R,w),be=Math.atan2(w,R);if(z>7.4&&z<9&&Ge.some(ie=>{let fe=Math.abs(be-ie)%(2*_n);return fe=Math.min(fe,2*_n-fe),fe*z<1.45}))return!0;for(const ie of Da)if(ie.kind==="house"){const[fe,Ce]=_o(ie,R,w);if(Math.abs(fe)<ie.w/2+.9&&Math.abs(Ce)<ie.d/2+.9||ie.deck&&fe>ie.deck[0]-.5&&fe<ie.deck[1]+.5&&Ce>ie.deck[2]&&Ce<ie.deck[3]+.5)return!0}else if(Math.hypot(R-ie.x,w-ie.z)<ie.r+.6)return!0;for(const ie of lu)if(ie.kind==="hut"){const[fe,Ce]=_o(ie,R,w);if(Math.abs(fe)<ie.w/2+.9&&Math.abs(Ce)<ie.d/2+.9)return!0}else if(Math.hypot(R-ie.x,w-ie.z)<(ie.r||2)+.4)return!0;return Math.hypot(R,w)>Qr(Math.atan2(w,R))-1.2},we=[],Qe=[],_e=r("#5a4030",{transparent:!0,opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8});for(const R of Bs){if(R.kind==="stones")continue;const w=Oe(R),z=R.kind!=="dirt",be=ie=>{const fe=w[Math.max(0,ie-1)],Ce=w[Math.min(w.length-1,ie+1)],de=Math.hypot(Ce[0]-fe[0],Ce[1]-fe[1])||1;return[-(Ce[1]-fe[1])/de,(Ce[0]-fe[0])/de]};for(let ie=0;ie<w.length;ie++){const[fe,Ce]=be(ie),de=Math.atan2(fe,Ce)+_n/2,Se=w[ie];for(const Ue of[-1,1]){const Z=R.w/2+.07,Te=Se[0]+fe*Ue*Z,he=Se[1]+Ce*Ue*Z;if(!(ge(Te,he)||$e(Te,he,R,.25))&&(z&&we.push({x:Te,y:.04,z:he,sx:.2,sy:.13,sz:d(.4,.47),ry:de+d(-.04,.04),c:R.kind==="flag"?f(["#8a7a70","#7e6f66","#94857a"]):f(["#9a8f86","#8a8078","#a39a90"])}),ie%3===0&&u()<.7)){const He=Z+(z?.25:.1)+d(0,.35),te=Se[0]+fe*Ue*He,J=Se[1]+Ce*Ue*He;if(!ge(te,J)&&!$e(te,J,R,.2)){const ce=f(["#5f7f42","#6a8a48","#55753c","#7a9450"]);for(let Le=0;Le<5;Le++)Qe.push({x:te+d(-.15,.15),y:.11,z:J+d(-.15,.15),rx:d(-.4,.4),rz:d(-.4,.4),sy:d(.7,1.3),c:ce})}}}}if(!z&&R.w>1.5)for(const ie of[-1,1]){const fe=w.map((de,Se)=>{const[Ue,Z]=be(Se);return[de[0]+Ue*ie*.45,de[1]+Z*ie*.45]}),Ce=new Ot(Qd(fe,.18,!1,.035),_e);Ce.receiveShadow=!0,Ce.renderOrder=-4,n.add(Ce)}}for(const R of Ke){const w=-R.tz,z=R.tx,be=Math.max(2,Math.round((R.w+.3)/.42));for(let ie=0;ie<be;ie++){const fe=-((R.w+.3)/2)+(ie+.5)*(R.w+.3)/be;we.push({x:R.x+w*fe-R.tx*.1,y:.045,z:R.z+z*fe-R.tz*.1,sx:.4,sy:.12,sz:.24,ry:Math.atan2(w,z)+_n/2+d(-.04,.04),c:f(["#8a7a70","#7e6f66","#94857a"])})}}m(new ll(1,1,1,1,.2),we,{cast:!1});const We=m(new Ln(.06,.24,4),Qe,{});We&&(We.userData.noLine=!0)}return{models:Q,skyDome:b,setNight:xe,sun:K,island:oe,cloudRing:W,grassTex:I,strataMat:se,crossings:Tt,patch:Mt}}const oc={radius:.5,y:.14,scale:[1,.92,1.05]},sb=[[.18,.3,0],[.5,.4,.04],[.84,.52,.08],[1.14,.74,.08],[1.32,1.04,.05],[1.36,1.38,0],[1.28,1.66,-.05]],rb=.17,Ma=24,ac=8,ob=s=>1-.97*s**1.2;function ab(){const s=new Nf(sb.map(([r,o,a])=>new V(r,o,a))),e=new Fu(s,Ma,rb,ac,!1),t=e.attributes.position,n=new V,i=new V;for(let r=0;r<=Ma;r++){s.getPointAt(r/Ma,n);const o=ob(r/Ma);for(let a=0;a<=ac;a++){const l=r*(ac+1)+a;i.fromBufferAttribute(t,l).sub(n).multiplyScalar(o).add(n),t.setXYZ(l,i.x,i.y,i.z)}}return e}const{PI:vt}=Math;function lb(s){const{M:e,COL:t,TEX:n,toon:i,glow:r,mesh:o,rbox:a,at:l,rot:c,put:u,spike:d,rnd:f,rr:h,pick:p,canvasTex:v,tiled:m,planarUV:g,wallUV:y}=s,T=s.scene,S=[],L=[],C=[],M=[],b=v(64,128,(E,P,X)=>{const j=()=>{E.beginPath(),E.moveTo(P/2,2),E.bezierCurveTo(P*.62,X*.3,P*.98,X*.55,P*.86,X*.8),E.bezierCurveTo(P*.76,X*.98,P*.24,X*.98,P*.14,X*.8),E.bezierCurveTo(P*.02,X*.55,P*.38,X*.3,P/2,2),E.closePath()},pe=E.createLinearGradient(0,X,0,0);pe.addColorStop(0,"rgba(255, 246, 214, 1)"),pe.addColorStop(.3,"rgba(255, 196, 92, 1)"),pe.addColorStop(.65,"rgba(255, 110, 40, 0.95)"),pe.addColorStop(1,"rgba(220, 40, 30, 0)"),j(),E.fillStyle=pe,E.fill(),E.save(),E.translate(P*.5,X*.92),E.scale(.5,.55),E.translate(-P*.5,-X*.92),j(),E.fillStyle="rgba(255, 252, 235, 0.9)",E.fill(),E.restore()});b.wrapS=b.wrapT=oi;const G=new ms({map:b,color:new yt(1.6,1.25,1),transparent:!0,depthWrite:!1,toneMapped:!1}),F=new ms({map:b,color:new yt(2.2,2,1.6),transparent:!0,depthWrite:!1,toneMapped:!1}),K=new ms({map:n.soft,color:"#ff8a3a",transparent:!0,opacity:.4,depthWrite:!1,blending:Ai});function ne(E,P,X,j,pe=1){const N=new Re,A=new Vi(G);A.center.set(.5,.06),A.scale.set(.34*pe,.68*pe,1),N.add(A);const ve=new Vi(F);ve.center.set(.5,.04),ve.scale.set(.18*pe,.34*pe,1),N.add(ve);const _=new Vi(K);return _.scale.setScalar(1.5*pe),_.position.y=.2*pe,N.add(_),N.position.set(P,X,j),E.add(N),L.push({f:N,ph:h(0,6),s:pe}),N}const ee=(()=>{const E=new Re,P=o(new rn(oc.radius,16,12),e.bone);P.scale.set(...oc.scale),P.position.y=oc.y,E.add(P),E.add(l(o(new De(.62,.28,.5),e.bone),0,-.24,.16));for(const X of[-1,1]){const j=o(new rn(.14,10,8),e.dark,!1);j.scale.z=.5,j.position.set(X*.19,.08,.45),E.add(j)}return E.add(c(l(o(new Ln(.06,.12,3),e.dark,!1),0,-.1,.5),vt,0,0)),E.add(l(o(new De(.42,.03,.02),e.dark,!1),0,-.25,.42)),E})();function I(E=.3){const P=ee.clone();return P.scale.setScalar(E),P}const se=ab();function oe(E=.3){const P=ee.clone();for(const X of[-1,1]){const j=o(se,e.bone);j.scale.x=X,P.add(j)}return P.scale.setScalar(E),P}function Q(E=1,P=e.bone){const X=new Re;for(const j of[-1,1]){const pe=o(new Pn(.5*E,.09*E,6,12,vt*.6),P);pe.rotation.set(0,j>0?0:vt,.25),pe.position.set(j*.35*E,0,0),X.add(pe)}return X}let Me=7;const re=(E,P)=>E+(P-E)*((Me=Me*16807%2147483647)/2147483647);function W(E,P,X,j,pe,N,A,ve,_=0){const D=l(o(_?a(N,A,ve,_):new De(N,A,ve),P),X,j,pe);return E.add(D),D}function xe(E,P,X,j=.75){const pe=new De(E,P,X),N=pe.attributes.position;for(let A=0;A<N.count;A++)N.getY(A)<0&&(N.setX(A,N.getX(A)*j),N.setZ(A,N.getZ(A)*j));return pe.computeVertexNormals(),pe}function Be(E,P,X,j,pe,N,A=Math.max(2,Math.round(X/.2))){const ve=X/A;for(let _=0;_<A;_++)W(E,N,0,j+re(-.004,.004),-X/2+ve*(_+.5),P+re(-.02,.02),pe,ve-.012,.012)}function st(E,P,X,j,pe,N){W(E,e.iron,P-pe*.055,X,j-N*.012,.13,.014,.028),W(E,e.iron,P-pe*.012,X,j-N*.055,.028,.014,.13)}const ye=(()=>{const E=[];for(let P=0;P<=10;P++){const X=P/10;E.push(new Ie(.3+Math.sin(X*vt)*.06,(X-.5)*.8))}return new Nu(E,20)})(),ke=E=>.3+Math.sin((E/.8+.5)*vt)*.06;function Je(E=1,P=!1){const X=new Re,j=o(ye,i("#ffffff",{map:n.planks}));for(const pe of[-.33,-.17,.17,.33])j.add(l(c(o(new Pn(ke(pe)+.006,.02,5,24),e.iron),vt/2,0,0),0,pe,0));for(const pe of[-.17,.17])for(let N=0;N<6;N++){const A=N/6*vt*2;j.add(l(o(new rn(.016,5,4),e.ironL),Math.cos(A)*(ke(pe)+.025),pe,Math.sin(A)*(ke(pe)+.025)))}j.add(l(c(o(new Ri(.3,20),e.woodD),-vt/2,0,0),0,.392,0)),j.add(l(c(o(new Pn(.3,.018,4,24),e.woodD),vt/2,0,0),0,.4,0));for(const pe of[-.1,0,.1])j.add(l(o(new De(.004,.004,.5),e.dark,!1),pe,.394,0));return j.add(l(o(new je(.035,.035,.03,8),e.woodL),.15,.4,.05)),j.scale.setScalar(E),P?(j.rotation.z=vt/2,j.position.y=.36*E):j.position.y=.4*E,X.add(j),X}const dt=i("#ffffff",{map:v(128,128,(E,P,X)=>{E.fillStyle="#7a5538",E.fillRect(0,0,P,X);for(let j=0;j<4;j++)E.fillStyle=j%2?"#70502f":"#84603f",E.fillRect(0,j*32,P,30),E.fillStyle="rgba(40, 24, 14, 0.6)",E.fillRect(0,j*32+30,P,2)})});function Ye(E=.6){const P=new Re;W(P,dt,0,E/2,0,E*.94,E*.94,E*.94);const X=E*.09,j=E/2-X/2;for(const pe of[-1,1])for(const N of[-1,1])W(P,e.woodD,pe*j,E/2,N*j,X,E,X),W(P,e.woodD,0,E/2+pe*j,N*j,E-X*2,X,X),W(P,e.woodD,pe*j,E/2+N*j,0,X,X,E-X*2);for(const pe of[-1,1]){const N=W(P,e.woodD,0,E/2,pe*(E*.47+.006),E*1.1,X*.8,X*.4);N.rotation.z=pe*vt/4}for(const pe of[-1,1])for(const N of[-1,1])for(const A of[-1,1])W(P,e.iron,pe*(j+.006),E/2+N*(j+.006),A*(j+.006),X*1.2,X*1.2,X*1.2);return P}function nt(){const E=new Re,P=o(new rn(.28,12,10),i("#b8a07a"));return P.scale.set(1,1.15,.9),P.position.y=.3,E.add(P),E.add(l(o(new je(.08,.14,.14,10),i("#a88f6a")),0,.66,0)),E}function Ft(E,P,X=.8,j=e.wood){const pe=new Re,N=.07;Be(pe,E,P,X-N/2,N,j);for(const ve of[-1,1])W(pe,e.woodD,0,X-N-.06,ve*(P/2-.12),E-.34,.12,.04,.01),W(pe,e.woodD,ve*(E/2-.12),X-N-.06,0,.04,.12,P-.34,.01);const A=xe(.1,X-N,.1,.72);for(const[ve,_]of[[-1,-1],[1,-1],[-1,1],[1,1]])pe.add(l(o(A,e.woodD),ve*(E/2-.12),(X-N)/2,_*(P/2-.12))),st(pe,ve*E/2,X+.004,_*P/2,ve,_);W(pe,e.woodD,0,.17,0,E-.3,.06,.05,.01);for(const ve of[-1,1])W(pe,e.woodD,ve*(E/2-.12),.17,0,.05,.06,P-.3,.01);return pe}function gt(E=.7){const P=new Re;P.add(l(o(new je(E,E,.08,24),e.wood),0,.76,0)),P.add(l(c(o(new Pn(E,.022,5,32),e.iron),vt/2,0,0),0,.76,0));for(const X of[-E*.5,0,E*.5])W(P,e.dark,X,.801,0,.006,.004,Math.sqrt(E*E-X*X)*1.96);P.add(l(o(new je(.08,.11,.7,10),e.woodD),0,.37,0)),P.add(l(o(new je(.13,.13,.06,10),e.iron),0,.5,0));for(let X=0;X<4;X++){const j=X*vt/2+vt/4,pe=W(P,e.woodD,Math.sin(j)*E*.25,.05,Math.cos(j)*E*.25,.09,.08,E*.6,.015);pe.rotation.y=j}return P}function Mt(){const E=new Re;E.add(l(o(new je(.24,.24,.07,16),e.wood),0,.45,0)),E.add(l(c(o(new Pn(.24,.012,4,20),e.iron),vt/2,0,0),0,.45,0));for(let P=0;P<3;P++){const X=P/3*vt*2+.5,j=o(new je(.028,.034,.46,6),e.woodD);j.position.set(Math.cos(X)*.15,.22,Math.sin(X)*.15),j.rotation.set(-Math.sin(X)*.2,0,Math.cos(X)*.2),E.add(j)}return E.add(l(c(o(new Pn(.16,.014,4,14),e.woodD),vt/2,0,0),0,.17,0)),E}function Ct(E=1.8,P=!0){const X=new Re;for(const j of[-1,1])W(X,e.woodL,re(-.01,.01),.45,j*.11,E,.07,.2,.015);for(const j of[-1,1]){const pe=j*(E/2-.2);for(const N of[-1,1]){const A=l(o(xe(.08,.44,.07,1),e.woodD),pe,.21,N*.12);A.rotation.x=-N*.2,X.add(A)}W(X,e.woodD,pe,.385,0,.09,.06,.44,.01),W(X,e.iron,pe,.487,.2,.1,.012,.03)}if(W(X,e.woodD,0,.14,0,E-.4,.05,.05,.01),P){for(const j of[-1,1])W(X,e.woodD,j*(E/2-.2),.74,-.21,.07,.56,.06,.012);for(const j of[.64,.9])W(X,e.woodL,re(-.01,.01),j,-.225,E-.1,.11,.05,.015)}return X}function Pe(E=.16,P=0){const X=new Re;if(X.add(l(o(new je(.04,.045,E,10),i("#eadfc4")),0,E/2,0)),ne(X,0,E,0,.35),P){const j=new Hi("#ffb36a",P,5,2);j.position.y=E+.15,X.add(j)}return X}function qe(){const E=new Re;return E.add(l(I(.22),0,.12,0)),E.add(l(Pe(.14),0,.24,0)),E}function Ke(E){const P=new Re,X=i(E,{emissive:E,emissiveIntensity:.18});return P.add(l(o(new je(.06,.07,.2,10),X),0,.1,0)),P.add(l(o(new je(.022,.03,.1,8),X),0,.25,0)),P}function it(){const E=new Re;return E.add(l(o(new je(.07,.06,.15,12),e.woodL),0,.075,0)),E.add(l(c(o(new Ri(.062,12),i("#efe0b0")),-vt/2,0,0),0,.14,0)),E.add(l(o(new Pn(.045,.012,6,12),e.woodL),.08,.08,0)),E}function Oe(E=1){const P=new Re;P.add(l(o(new je(.22*E,.16*E,.34*E,12),i("#8a4a30")),0,.17*E,0));for(let X=0;X<6;X++){const j=X/6*vt*2;d(P,new V(Math.cos(j)*.06*E,.32*E,Math.sin(j)*.06*E),new V(Math.cos(j)*.5,1,Math.sin(j)*.5),.5*E,.1*E,i(p([t.leaf,t.leafD,t.leafL])),0,5)}return P}const tt=["#8a2a24","#3f5f8f","#b08a3e","#4f7a4a","#5a3f7a","#a85a2c","#2f4f45","#d8c8a0"],rt=s.UNIT_BOX;function ct(E=2){const P=new Re,X=2.4,j=.5;W(P,i("#3a2519"),0,X/2,-j/2+.03,E-.1,X-.1,.04);for(const N of[-1,1])W(P,e.woodD,N*(E/2-.04),X/2,0,.08,X,j,.015);for(let N=0;N<4;N++){const A=N<3?.27+N*.72:X-.03;W(P,e.wood,0,A,0,E-.14,.06,j-.04),W(P,e.woodL,0,A+.01,j/2-.02,E-.12,.08,.04,.01)}W(P,e.woodD,0,.1,.02,E,.2,j,.02),W(P,e.wood,0,X+.04,.02,E+.1,.08,j+.08,.02),W(P,e.woodD,0,X+.11,.03,E+.18,.07,j+.14,.02);for(const N of[-1,1])W(P,e.iron,N*(E/2-.02),X-.12,j/2+.004,.06,.2,.012),W(P,e.iron,N*(E/2-.1),X-.04,j/2+.004,.2,.06,.012);P.add(l(I(.13),E/2-.25,2.62,.05));const pe=[];for(let N=0;N<3;N++){let A=-E/2+.12;for(;A<E/2-.2;){if(f()<.12){A+=.18;continue}const ve=h(.07,.14),_=h(.34,.56),D=f()<.1?.18:0;pe.push({x:A+ve/2,y:.33+N*.72+_/2,z:.08,sx:ve,sy:_,sz:h(.28,.36),rz:D,c:p(tt)}),A+=ve+.012+D*.4}}return s.instanced(rt,pe,{parent:P,cast:!0}),P}function Tt(E,P){const X=v(512,512,(N,A)=>{P.forEach((ve,_)=>{N.fillStyle=ve,N.beginPath(),N.arc(A/2,A/2,A/2-_*34,0,vt*2),N.fill()}),N.fillStyle=P[1];for(let ve=0;ve<12;ve++){const _=ve/12*vt*2;N.beginPath(),N.arc(256+Math.cos(_)*196,256+Math.sin(_)*196,10,0,vt*2),N.fill()}}),j=o(new Ri(E,48),i("#ffffff",{map:X}),!1);j.rotation.x=-vt/2,j.position.y=.012;const pe=new Re;return pe.add(j),pe}function _t(E=n.painting){const P=new Re;for(const X of[-1,1]){const j=l(o(new De(.06,1.8,.06),e.wood),X*.36,.9,0);j.rotation.z=X*-.12,P.add(j)}return P.add(c(l(o(new De(.06,1.7,.06),e.wood),0,.84,-.3),.35,0,0)),P.add(l(o(new De(1.05,.82,.05),i("#efe4cc")),0,1.25,.05)),P.add(l(new Ot(new cn(.95,.72),new Zn({map:E,toneMapped:!1})),0,1.25,.079)),P.add(l(o(new De(1,.05,.14),e.wood),0,.82,.08)),P}function O(E){const P=new Re;Be(P,1.7,.84,.745,.08,e.woodL,4),W(P,e.woodD,0,.78,.43,1.74,.05,.03,.01),W(P,e.wood,.55,.36,0,.5,.66,.76,.02);for(let j=0;j<3;j++)W(P,e.woodL,.55,.15+j*.2,.385,.44,.17,.02,.01),W(P,e.iron,.55,.17+j*.2,.402,.12,.025,.02);for(const j of[-.34,.34])P.add(l(o(xe(.09,.7,.09,.7),e.woodD),-.76,.35,j));W(P,e.woodD,-.76,.14,0,.05,.05,.62,.01);for(const j of[-1,1])st(P,j*.85,.79,.42,j,1);const X={g:P,kb:null,screen:null,light:null};if(E==="screen"){const j=l(new Re,-.12,.805,-.25);j.userData.y0=.805,j.add(o(new De(.62,.035,.2),e.iron));for(const[_,D]of[[-.06,.54],[0,.56],[.06,.5]])j.add(l(o(new De(D,.012,.04),r("#ff5a3a",.55),!1),0,.022,_));P.add(j),X.kb=j;const pe=new Re;pe.add(o(new De(1.04,.7,.05),e.woodD));const N=new Zn({map:n.code,transparent:!0,opacity:.4,toneMapped:!1}),A=c(l(new Ot(new cn(.92,.58),N),0,0,-.03),0,vt,0);pe.add(A),X.screen=A,pe.add(l(new Ot(new cn(.92,.58),N),0,0,.03)),pe.add(l(o(new De(.08,.13,.08),e.woodD),0,-.41,0)),pe.add(l(o(new De(.34,.02,.2),e.woodD),0,-.455,0)),pe.add(l(I(.09),.46,.4,0)),pe.position.set(-.12,1.25,.17),P.add(pe);const ve=new Hi("#7fe8ff",0,3.2,2);ve.position.set(-.12,1.25,-.35),P.add(ve),X.light=ve,P.add(l(it(),.6,.79,.15))}else E==="paper"?(P.add(c(l(new Ot(new cn(.9,.63),i("#ffffff",{map:n.paper})),-.15,.796,0),-vt/2,0,0)),P.add(c(l(o(new je(.012,.012,.22,6),e.red),.35,.81,.1),0,0,vt/2)),P.add(l(Pe(.12),.65,.79,-.25))):E==="books"&&(P.add(l(o(new De(.42,.06,.3),e.red),-.35,.82,0)),P.add(l(o(new De(.36,.05,.28),i("#3f5f8f")),-.33,.875,.01)),P.add(l(o(new De(.5,.03,.34),i("#e6d9bc")),.1,.81,.05)),P.add(l(qe(),.62,.79,-.22)));return P.add(l(o(new je(.25,.21,.44,14),e.woodD),0,.22,-.78)),X}function $e(){const E=new Re;return E.add(l(o(new je(.3,.38,.5,10),e.woodD),0,.25,0)),E.add(l(o(new De(.34,.2,.22),e.iron),0,.6,0)),E.add(l(o(new De(.7,.14,.3),e.ironL),0,.77,0)),d(E,new V(.35,.77,0),new V(1,0,0),.32,.1,e.ironL,0,10),E.add(l(o(new De(.4,.02,.06),r("#ff7a2a",1.6),!1),.05,.85,-.05)),E}function Ge(){const E=new Re;return E.add(l(o(new je(.06,.06,1.6,8),e.wood),0,.8,0)),E.add(l(o(new je(.28,.32,.8,12),e.straw),0,1.15,0)),E.add(l(o(new rn(.22,12,10),e.straw),0,1.75,0)),E.add(l(o(new De(.9,.08,.08),e.wood),0,1.35,0)),E.add(l(c(o(new Pn(.3,.03,6,16),e.red),vt/2,0,0),0,1.2,0)),E}function ge(){const E=new Re;E.add(c(l(o(new je(.6,.6,.2,24),i("#ffffff",{map:n.target})),0,1,0),vt/2,0,0));for(const P of[-1,1])E.add(c(l(o(new De(.06,1.4,.06),e.wood),P*.35,.7,-.2),0,0,P*.2));return E}function we(E=.42){const P=new Re;return P.add(c(l(o(new je(E,E,.7,16),e.straw),0,E,0),0,0,vt/2)),P}function Qe(E=0,P=1){const X=new Re;for(let j=0;j<3;j++){const pe=j/3*vt*2,N=o(new je(.035,.045,1.1,6),e.iron);N.position.set(Math.cos(pe)*.22,.5,Math.sin(pe)*.22),N.rotation.set(Math.sin(pe)*.3,0,-Math.cos(pe)*.3),X.add(N)}X.add(l(o(new je(.42,.24,.3,14,1,!0),e.iron),0,1.05,0)),X.add(c(l(o(new Ri(.36,14),e.dark,!1),0,1.12,0),-vt/2,0,0)),X.add(l(o(new rn(.3,10,6,0,vt*2,0,vt/2),r("#ff6a20",1.4),!1),0,1.08,0));for(let j=0;j<4;j++){const pe=j/4*vt*2;d(X,new V(Math.cos(pe)*.42,1.18,Math.sin(pe)*.42),new V(Math.cos(pe)*.4,1,Math.sin(pe)*.4),.22,.04,e.iron,0,5)}if(ne(X,0,1.12,0,1.6),E){const j=new Hi("#ff9a4a",E,9,2);j.position.y=1.7,X.add(j),M.push({l:j,base:E,ph:h(0,6)})}return X.scale.setScalar(P),X}function _e(){const E=new Re;E.add(c(l(o(new De(.06,.06,.3),e.iron),0,0,.12),0,0,0));const P=l(o(new je(.045,.06,.5,8),e.woodD),0,.12,.26);return P.rotation.x=.35,E.add(P),E.add(l(o(new je(.08,.06,.12,8),e.iron),0,.36,.34)),ne(E,0,.4,.35,.9),E}function We(E=3.2,P=n.banner){const X=new Re;X.add(l(o(new je(.05,.07,E+.6,8),e.woodD),0,(E+.6)/2,0)),X.add(c(l(o(new je(.03,.03,1,6),e.iron),0,E+.4,.05),0,0,vt/2)),X.add(l(I(.16),0,E+.72,.02));const j=new Ot(new cn(.9,1.9,1,8),i("#ffffff",{map:P,side:bn})),pe=j.geometry.attributes.position;for(let N=0;N<pe.count;N++)pe.setZ(N,Math.sin(pe.getY(N)*2.6)*.05);return j.geometry.computeVertexNormals(),j.position.set(0,E-.55,.08),j.castShadow=!0,X.add(j),X}function R(E=1.2,P=2.6){const X=new Re;X.add(c(l(o(new je(.04,.04,E+.3,6),e.iron),0,0,.04),0,0,vt/2));const j=o(new cn(E,P),i("#ffffff",{map:n.banner,side:bn}),!1);return j.position.set(0,-P/2,.05),X.add(j),X}function w(E=2.4){const P=new Re;P.add(l(o(new je(.05,.08,E,7),e.woodD),0,E/2,0)),P.add(l(oe(.24),0,E+.12,0));for(let X=0;X<3;X++){const j=o(new cn(.12,h(.5,.9)),i(p([t.red,t.redD,t.bone]),{side:bn}),!1);j.position.set(Math.cos(X*2.1)*.08,E-.5,Math.sin(X*2.1)*.08),j.rotation.y=X*2.1,P.add(j)}return P}function z(E=3){const P=new Re,X=Math.max(2,Math.round(E/.9));P.add(c(l(o(new je(.1,.1,E,8),e.wood),0,.45,0),0,0,vt/2));for(let j=0;j<X;j++){const pe=-E/2+(j+.5)*E/X;for(const N of[-1,1]){const A=new Re;A.add(l(o(new je(.07,.07,1.4,7),e.woodL),0,0,0)),A.add(l(o(new Ln(.07,.3,7),e.boneD),0,.85,0)),A.position.set(pe,.45,0),A.rotation.x=N*.8,P.add(A)}}return P}function be(){const E=new Re;E.add(l(o(new je(.55,.5,.9,18),e.redD),0,.75,0)),E.add(l(o(new je(.57,.57,.06,18),i("#d8c4a0")),0,1.22,0));for(let P=0;P<3;P++){const X=P/3*vt*2;E.add(c(l(o(new je(.04,.05,.7,6),e.woodD),Math.cos(X)*.42,.3,Math.sin(X)*.42),Math.sin(X)*.2,0,-Math.cos(X)*.2))}return E.add(l(c(o(new Pn(.53,.03,6,20),e.bone),vt/2,0,0),0,1.05,0)),E}function ie(E=4){const P=new Re,X=[t.red,t.woodL,t.redD,t.wood];for(let j=0;j<4;j++){const pe=o(new je(.42,.46,E/4,10),i(X[j]));pe.position.y=E/8+j*E/4,P.add(pe);for(const N of[-1,1])P.add(l(o(new De(.12,.08,.06),e.bone),N*.15,pe.position.y+.05,.42));P.add(l(o(new De(.36,.06,.06),e.dark),0,pe.position.y-.18,.43))}P.add(l(I(.45),0,E+.25,0)),P.add(l(Q(1.1),0,E+.35,0));for(const j of[-1,1])P.add(c(l(o(new De(1,.12,.1),e.woodD),j*.55,E*.72,0),0,0,j*.2));return P}function fe(E=1.9,P=2.6,X="#8a6a4a"){const j=new Re,pe=o(new Ln(E,P,8,1,!0),i(X,{side:bn}));pe.position.y=P/2,j.add(pe);for(let N=0;N<3;N++){const A=N/3*vt*2+.4;j.add(c(l(o(new je(.04,.04,.9,6),e.woodD),Math.cos(A)*.12,P+.25,Math.sin(A)*.12),Math.sin(A)*.4,0,-Math.cos(A)*.4))}return j.add(c(l(o(new cn(.9,1.3),e.dark,!1),0,.65,E*.82),-.6,0,0)),j.add(c(l(o(new Pn(E*.62,.05,6,24),e.redD),0,P*.35,0),vt/2,0,0)),j}function Ce(E=4){const P=new Re;P.add(l(o(new De(1.8,.1,.1),e.wood),0,1.25,0)),P.add(l(o(new De(1.8,.1,.1),e.wood),0,.3,.12));for(const X of[-1,1])P.add(l(o(new De(.1,1.35,.1),e.woodD),X*.85,.67,0));for(let X=0;X<E;X++){const j=-.6+X*1.2/(E-1),pe=new Re;X%2?(pe.add(l(o(new De(.07,1.2,.03),i("#c8ccd2")),0,.6,0)),pe.add(l(o(new De(.22,.05,.06),e.gold),0,.2,0))):(pe.add(l(o(new je(.03,.03,1.4,6),e.woodD),0,.7,0)),pe.add(l(o(new De(.34,.24,.04),i("#a8acb2")),.12,1.25,0))),pe.position.set(j,.05,.08),pe.rotation.z=.08,P.add(pe)}return P}function de(E=2){const P=new Re,X=[];for(let j=0;j<4;j++)for(let pe=0;pe<Math.floor(E/.26)-j;pe++)X.push([-E/2+.13+pe*.26+j*.13,.13+j*.22,0]);for(const[j,pe]of X)P.add(c(l(o(new je(.12,.12,.9,8),i(p([t.woodL,"#8a6440","#6e4a30"]))),j,pe,0),vt/2,0,0));return P}function Se(){const E=new Re;E.add(l(o(new De(1.6,.12,1),e.wood),0,.62,0));for(const P of[-1,1])E.add(l(o(new De(1.6,.36,.06),e.woodL),0,.85,P*.47)),E.add(c(l(o(new je(.42,.42,.08,14),e.woodD),0,.42,P*.58),vt/2,0,0));for(const P of[-1,1])E.add(c(l(o(new De(1.4,.07,.07),e.woodD),1.3,.55,P*.35),0,0,-.18));return E.add(l(nt(),-.3,.68,.1)),E.add(l(Ye(.4),.35,.68,-.15)),E}function Ue(){const E=new Re;E.add(Ft(2.2,.9,.9,e.woodL));for(const[j,pe]of[[-1.05,-.4],[1.05,-.4],[-1.05,.4],[1.05,.4]])E.add(l(o(new De(.08,2.2,.08),e.woodD),j,1.1,pe));const P=v(256,64,(j,pe,N)=>{for(let A=0;A<8;A++)j.fillStyle=A%2?"#e3d5b6":"#8a2420",j.fillRect(A*32,0,32,N)}),X=o(new De(2.5,.05,1.4),i("#ffffff",{map:P}));X.position.set(0,2.2,.15),X.rotation.x=.22,E.add(X);for(let j=0;j<9;j++)E.add(l(o(new rn(.09,8,6),i(p(["#c0392b","#e0a030","#7aa04a","#d06030"]))),h(-.9,.9),.95,h(-.3,.3)));return E.add(l(Ye(.5),-1.4,0,.3)),E.add(l(Je(.8),1.5,0,-.1)),E}function Z(){const E=new Re;E.add(l(o(g(new je(1,1.1,.9,22),1.2),e.stone),0,.45,0)),E.add(c(l(o(new Ri(.85,20),i("#3f6f8a",{emissive:"#28485a",emissiveIntensity:.3}),!1),0,.82,0),-vt/2,0,0));for(const X of[-1,1])E.add(l(o(new De(.14,1.7,.14),e.woodD),X*.95,1.5,0));const P=o(new Ln(1.45,.8,4),i("#ffffff",{map:m(n.roof,2,1)}));return P.position.y=2.65,P.rotation.y=vt/4,E.add(P),E.add(c(l(o(new je(.06,.06,1.9,8),e.wood),0,2.05,0),0,0,vt/2)),E.add(l(o(new je(.15,.13,.22,10),e.woodL),.2,1.55,0)),E.add(l(I(.18),0,3.15,0)),E}function Te(E=0){const P=new Re;P.add(l(o(new je(.07,.1,2.8,8),e.iron),0,1.4,0)),P.add(l(o(new De(.55,.06,.06),e.iron),.22,2.7,0));const X=new Re;if(X.add(o(new je(.14,.18,.32,8),e.iron)),X.add(l(o(new rn(.11,10,8),r("#ffc070",2.2),!1),0,-.02,0)),E){const j=new Hi("#ffc477",E,9,2);X.add(j)}return X.position.set(.44,2.44,0),P.add(X),P}function he(){const E=new Re;W(E,e.wood,0,.25,0,1,.5,.6,.02),E.add(c(l(o(new je(.3,.3,1,16,1,!1,0,vt),e.woodL),0,.5,0),0,0,vt/2));for(const P of[-.38,.38])W(E,e.iron,P,.27,0,.07,.52,.62),E.add(l(c(o(new Pn(.31,.025,4,16,vt),e.iron),0,vt/2,0),P,.5,0));for(const P of[-1,1])for(const X of[-1,1])W(E,e.iron,P*.49,.05,X*.29,.06,.1,.06);W(E,e.gold,0,.44,.31,.16,.2,.025),W(E,e.dark,0,.42,.325,.03,.06,.01);for(const P of[-1,1])E.add(l(c(o(new Pn(.06,.012,4,12),e.iron),0,vt/2,0),P*.51,.3,0));return E.add(l(I(.1),0,.62,.22)),E}function He(){const E=new Re;W(E,e.woodD,0,.25,0,1.3,.5,1.1,.03),W(E,e.red,0,.58,.05,1.08,.16,.9,.06),W(E,e.woodD,0,1.2,-.48,1.3,1.9,.2,.03),W(E,e.red,0,1.25,-.36,.9,1.3,.06,.03);for(let P=0;P<4;P++)for(const X of[-1,1])E.add(l(o(new rn(.03,6,4),e.gold),X*.4,.7+P*.36,-.32));for(const P of[-1,1])W(E,e.woodD,P*.62,.75,0,.18,.5,1,.03),W(E,e.iron,P*.62,1.01,.1,.22,.04,.8,.01),E.add(l(I(.12),P*.62,1.1,.45)),d(E,new V(P*.55,2.15,-.48),new V(P*.3,1,0),.5,.08,e.bone,0,6);return E.add(l(I(.32),0,2.25,-.4)),E.add(l(Q(1),0,2.3,-.4)),E}function te(E=t.red){const P=new Re;return P.add(c(o(new je(.42,.42,.06,18),i(E)),vt/2,0,0)),P.add(c(l(o(new Pn(.42,.04,6,20),e.iron),0,0,.03),0,0,0)),P.add(l(I(.16),0,0,.08)),P}function J(){const E=new Re;return E.add(o(new De(.7,.8,.08),e.woodD)),E.add(l(oe(.32),0,.02,.18)),E}function ce(E=.7,P=6){const X=new Re;X.add(l(o(new je(.012,.012,1,4),e.iron),0,.5,0)),X.add(c(o(new Pn(E,.04,6,24),e.iron),vt/2,0,0));for(let j=0;j<P;j++){const pe=j/P*vt*2;X.add(l(Pe(.12),Math.cos(pe)*E,.02,Math.sin(pe)*E))}return X}function Le(E,P,X,j){for(let pe=0;pe<P.length-1;pe++){const[N,A]=P[pe],[ve,_]=P[pe+1],D=5;for(let B=1;B<D;B++){const ue=B/D,Ae=N+(ve-N)*ue,Ee=A+(_-A)*ue,Fe=X-Math.sin(ue*vt)*j;E.add(l(o(new rn(.09,8,6),r(p(["#ffc070","#ff9a50","#ffe0a0"]),2),!1),Ae,Fe,Ee))}const k=Math.hypot(ve-N,_-A),$=o(new je(.008,.008,k,3),e.dark,!1);$.position.set((N+ve)/2,X-j*.6,(A+_)/2),$.rotation.set(0,-Math.atan2(_-A,ve-N),vt/2),E.add($)}}function x(E="round",P=1){const X=new Re;if(X.add(l(o(new je(.18*P,.3*P,1.8*P,8),e.wood),0,.9*P,0)),E==="pine")for(let j=0;j<4;j++)X.add(l(o(new Ln((1.5-j*.3)*P,1.4*P,9),i(p(["#3e6a46","#47744c","#355f40"]))),0,(1.6+j*.8)*P,0));else if(E==="dead")for(let j=0;j<4;j++){const pe=o(new je(.04*P,.1*P,1.2*P,6),e.woodD),N=j*1.7;pe.position.set(Math.cos(N)*.3*P,(1.6+j*.25)*P,Math.sin(N)*.3*P),pe.rotation.set(Math.sin(N)*.8,0,-Math.cos(N)*.8),X.add(pe)}else{const j=E==="autumn"?[t.autumn1,t.autumn2,t.autumn3]:[t.leaf,t.leafD,t.leafL];for(const[pe,N,A,ve]of[[0,2.2,0,1.1],[.7,1.9,.3,.8],[-.6,2,-.3,.85],[.1,2.9,-.1,.7],[-.2,2.4,.6,.7]])X.add(l(o(new rn(ve*P,14,10),i(p(j))),pe*P,N*P,A*P))}return X.rotation.y=h(0,3),X}const H=new Map;function q(E,P,X,j,pe=0){const N=new Ut().compose(new V(X,pe,j),new wn().setFromAxisAngle(new V(0,1,0),h(0,2*vt)),new V(P*h(.92,1.08),P*h(.9,1.12),P*h(.92,1.08))),A=H.get(E);return A?A.push(N):H.set(E,[N]),!0}function U(E){E.flora.scene.updateMatrixWorld(!0);for(const[P,X]of H){const j=Ap(E.flora,P);if(!j)throw new Error(`no flora model for ${P}`);for(const[pe,N]of Ep(s,j)){const A=N.length===1?N[0]:al(N,!1);if(!A)continue;const ve=new Uo(A,pe,X.length);X.forEach((_,D)=>ve.setMatrixAt(D,_)),ve.castShadow=!pe.isMeshStandardMaterial,ve.receiveShadow=!0,ve.frustumCulled=!1,T.add(ve)}}}function ae(){const E=new Re;E.add(l(o(new je(.3,.38,.6,8),e.stone),0,.3,0));const P=l(o(new Uu(.32,0),r("#5fe0d0",1.3),!1),0,1,0);return P.scale.y=1.7,E.add(P),C.push({o:P,axis:"y",v:.6,bob:!0,y0:1}),E}function le(){const E=new Re;E.add(l(o(new rn(.5,16,10,0,vt*2,vt*.3,vt*.7),i("#2e2a2c",{side:bn})),0,.55,0)),E.add(c(l(o(new Ri(.44,16),r("#7a9a3a",.6),!1),0,.8,0),-vt/2,0,0));for(let P=0;P<3;P++){const X=P/3*vt*2;E.add(l(o(new je(.04,.04,.3,6),e.iron),Math.cos(X)*.32,.12,Math.sin(X)*.32))}return E}function Ze(E,P,X=.9,j=-1){for(let pe=0;pe<P.length-1;pe++){if(pe===j)continue;const[N,A]=P[pe],[ve,_]=P[pe+1],D=Math.hypot(ve-N,_-A),k=-Math.atan2(_-A,ve-N);for(const $ of[X*.45,X*.85]){const B=o(new De(D,.07,.06),e.woodL);B.position.set((N+ve)/2,$,(A+_)/2),B.rotation.y=k,E.add(B)}for(const[$,B]of[[N,A],[ve,_]])E.add(l(o(new De(.12,X+.15,.12),e.woodD),$,(X+.15)/2,B))}}function St(E){const P=new Re;P.add(l(o(new De(.1,2.2,.1),e.woodD),0,1.1,0));const X=v(256,96,(j,pe,N)=>{j.fillStyle="#6a4630",j.fillRect(0,0,pe,N),j.strokeStyle="#3a2419",j.lineWidth=8,j.strokeRect(4,4,pe-8,N-8),j.fillStyle="#e3d5b6",j.font=`800 40px ${au}`,j.textAlign="center",j.textBaseline="middle",j.fillText(E,pe/2,N/2+2)});return P.add(l(o(new De(1.1,.42,.06),i("#ffffff",{map:X})),.25,1.85,0)),P}function xt(E=t.red){const P=new Re;for(const X of[-1,1])W(P,e.woodD,X*.48,.24,0,.07,.18,1.96,.015);for(const[X,j,pe]of[[-.48,-.98,1],[.48,-.98,1],[-.48,.98,.62],[.48,.98,.62]])W(P,e.woodD,X,pe/2,j,.1,pe,.1,.015),P.add(l(o(new rn(.065,8,6),e.wood),X,pe+.04,j));for(let X=0;X<5;X++)W(P,e.wood,-.32+X*.16,.66,-.98,.07,.5,.04,.01);return W(P,e.woodD,0,.92,-.98,.98,.09,.07,.015),W(P,e.woodD,0,.42,-.98,.98,.07,.07,.015),W(P,e.woodD,0,.5,.98,.98,.14,.06,.015),W(P,i("#e6d9bc"),0,.4,0,.9,.16,1.88,.05),W(P,i(E),0,.5,.25,.96,.07,1.36,.03),W(P,i(E),0,.535,-.38,.96,.05,.16,.025),W(P,i("#efe4cc"),0,.54,-.72,.6,.12,.32,.055),W(P,i("#8a7660"),0,.545,.72,.98,.04,.36,.02),P.add(l(I(.12),0,1.08,-.94)),P}function At(){const E=new Re;E.add(xt(t.redD));const P=xt("#4a3a30");P.position.y=1.15,E.add(P);for(const[X,j]of[[-.52,-1],[.52,-1],[-.52,1],[.52,1]])E.add(l(o(new De(.1,2.2,.1),e.wood),X,1.1,j));for(let X=0;X<5;X++)E.add(l(o(new De(.06,.05,.06),e.woodL),.52,.4+X*.3,.9));return E}function ot(){const E=new Re;W(E,e.woodD,0,1.05,0,1.2,1.9,.6,.02);for(const P of[-1,1]){W(E,e.wood,P*.3,1.05,.31,.56,1.78,.03,.01);for(const X of[.62,1.48])W(E,e.woodL,P*.3,X,.33,.4,.66,.02,.008);for(const X of[.4,1.7])W(E,e.iron,P*.52,X,.33,.14,.05,.015);W(E,e.gold,P*.06,1.08,.34,.03,.14,.03)}W(E,e.wood,0,2.05,0,1.32,.1,.68,.02),W(E,e.woodD,0,2.13,.01,1.4,.06,.74,.02);for(const P of[-1,1])for(const X of[-1,1])W(E,e.woodD,P*.54,.05,X*.24,.12,.1,.12,.02);return E}function Vt(E,P=1.8){const X=new Re;return X.add(l(o(y(new De(.12,P,E),P,1.3),e.plankWall),0,P/2,0)),X.add(l(o(new De(.18,.1,E+.04),e.timber),0,P,0)),X}function ft(E=.8,P=1.6){const X=new Ot(new cn(E,P,6,1),i(t.red,{side:bn})),j=X.geometry.attributes.position;for(let N=0;N<j.count;N++)j.setZ(N,Math.sin(j.getX(N)*14)*.04);X.geometry.computeVertexNormals(),X.position.y=P/2+.1;const pe=new Re;return pe.add(X),pe.add(l(c(o(new je(.02,.02,E+.2,6),e.iron),0,0,vt/2),0,P+.12,0)),pe}function et(){const E=new Re;for(let P=0;P<5;P++)E.add(c(l(o(new je(.045,.045,.42,8),i(p(["#e6d9bc","#d8c8a0","#efe4cc"]))),h(-.15,.15),.05+P%3*.08,h(-.1,.1)),0,h(-.4,.4),vt/2));return E}function bt(){const E=new Re;for(let X=0;X<3;X++){const j=X/3*vt*2;E.add(c(l(o(new je(.025,.03,1.3,6),e.woodD),Math.cos(j)*.22,.62,Math.sin(j)*.22),Math.sin(j)*.32,0,-Math.cos(j)*.32))}const P=l(c(o(new je(.07,.11,1.3,12),e.gold),.9,0,0),0,1.35,.15);return E.add(P),E}function yn(){const E=new Re;E.add(l(o(new je(.06,.22,.9,10),e.woodD),0,.45,0)),E.add(l(o(new rn(.34,20,14),i("#2a3050")),0,1.25,0));for(let P=0;P<14;P++){const X=h(0,2*vt),j=h(-1.2,1.2);E.add(l(o(new rn(.018,5,4),r("#ffd88a",1.6),!1),Math.cos(X)*Math.cos(j)*.345,1.25+Math.sin(j)*.345,Math.sin(X)*Math.cos(j)*.345))}return E.add(l(c(o(new Pn(.4,.02,6,28),e.gold),0,vt/2,.3),0,1.25,0)),E}const xn=v(256,192,(E,P,X)=>{E.fillStyle="#d8c8a0",E.fillRect(0,0,P,X),E.strokeStyle="#6a4a30",E.lineWidth=3,E.beginPath(),E.moveTo(30,150),E.bezierCurveTo(60,60,140,40,220,90),E.bezierCurveTo(200,150,120,170,30,150),E.stroke(),E.fillStyle="#8a2420";for(const[j,pe]of[[90,100],[150,80],[180,120]])E.beginPath(),E.arc(j,pe,6,0,vt*2),E.fill();E.strokeStyle="rgba(106, 74, 48, 0.5)",E.setLineDash([6,6]),E.beginPath(),E.moveTo(90,100),E.lineTo(150,80),E.lineTo(180,120),E.stroke()});function Yn(){const E=new Re;return E.add(o(new De(1.4,1.05,.04),e.woodD)),E.add(l(new Ot(new cn(1.3,.95),new Zn({map:xn,toneMapped:!1})),0,0,.03)),E}function qn(){const E=new Re,P=i("#6e6668"),X=i("#4a4446"),j=i("#b8b0a8"),pe=o(new Ha(.32,.8,6,12),P);pe.rotation.x=vt/2,pe.position.set(0,.34,0),pe.scale.set(1.05,1,.85),E.add(pe),E.add(l(o(new rn(.24,12,10),j),0,.22,.25));const N=l(new Re,0,.5,.78);N.add(o(new rn(.24,14,10),P)),N.add(c(l(o(new Ln(.12,.34,10),X),0,-.05,.26),vt/2,0,0)),N.add(l(o(new rn(.04,6,4),e.dark,!1),0,-.03,.43));for(const A of[-1,1])N.add(c(l(o(new Ln(.07,.2,6),X),A*.13,.22,-.02),0,0,-A*.3)),N.add(l(o(new rn(.03,6,4),r("#ffb84a",1.2),!1),A*.1,.05,.2));N.rotation.x=.25,E.add(N);for(const[A,ve]of[[-.2,.55],[.2,.55]])E.add(c(l(o(new Ha(.07,.36,4,8),P),A,.08,ve+.15),vt/2,0,0));return E.add(c(l(o(new Ln(.12,.7,8),X),.25,.22,-.75),1.2,.6,0)),E.add(c(l(o(new Pn(.2,.03,6,16),e.red),0,.42,.62),vt/2.4,0,0)),E}return{FLAGS:S,FLAMES:L,SPINNERS:C,FIRE_LIGHTS:M,BOOK_COLS:tt,flameTex:b,flame:ne,skull:I,hornedSkull:oe,horns:Q,fj:re,bx:W,taper:xe,boards:Be,cornerIron:st,barrel:Je,crate:Ye,sack:nt,table:Ft,roundTable:gt,stool:Mt,bench:Ct,candle:Pe,skullCandle:qe,bottle:Ke,mug:it,plant:Oe,bookshelf:ct,rug:Tt,easel:_t,desk:O,anvil:$e,dummy:Ge,target:ge,hay:we,brazier:Qe,torch:_e,poleBanner:We,hangingBanner:R,skullPole:w,spikes:z,drum:be,totem:ie,tent:fe,weaponRack:Ce,woodpile:de,cart:Se,stall:Ue,well:Z,lampPost:Te,chest:he,throne:He,shield:te,trophy:J,chandelier:ce,lanternString:Le,tree:x,plantFlora:q,growFlora:U,crystal:ae,cauldron:le,fence:Ze,signPost:St,bed:xt,bunk:At,wardrobe:ot,partition:Vt,curtain:ft,scrollStack:et,telescope:bt,starGlobe:yn,wallMap:Yn,wolf:qn,put:u}}const{PI:ef}=Math;function cb(s,e,t,n){const{scene:i,COL:r,toon:o,mesh:a,at:l,rot:c,put:u,rnd:d,rr:f,pick:h,instanced:p}=s,{plantFlora:v,growFlora:m,lampPost:g,skullPole:y}=e,T=nh.pts;function S(ee,I){let se=!1;for(let oe=0,Q=T.length-1;oe<T.length;Q=oe++){const[Me,re]=T[oe],[W,xe]=T[Q];re>I!=xe>I&&ee<(W-Me)*(I-re)/(xe-re)+Me&&(se=!se)}return se}function L(ee,I,se,oe,Q,Me){const re=Q-se,W=Me-oe,xe=re*re+W*W||1,Be=Math.max(0,Math.min(1,((ee-se)*re+(I-oe)*W)/xe));return Math.hypot(ee-se-re*Be,I-oe-W*Be)}const C=[...Bs.map(ee=>({w:ee.w*.65,pts:ee.closed?[...ee.line,ee.line[0]]:ee.line})),{w:1,pts:La}],M=[],b=Ip.map(ee=>Kn[ee]);function G(ee,I,se=.6){const oe=Math.atan2(I,ee);if(Math.hypot(ee,I)>Qr(oe)-1.6)return!1;for(const Q of C){const Me=Q.pts;for(let re=0;re<Me.length-1;re++){const W=Me[re],xe=Me[re+1];if(!(Math.abs(W[0]-ee)>Q.w+se+1.5||Math.abs(W[1]-I)>Q.w+se+1.5)&&L(ee,I,W[0],W[1],xe[0],xe[1])<Q.w+se)return!1}}for(const Q of Da)if(Q.kind==="house"){const[Me,re]=_o(Q,ee,I),W=3.4+se;if(Math.abs(Me)<Q.w/2+W&&re>-Q.d/2-W&&re<Q.d/2+W+(Q.deck?4.5:0)+(Q.id==="tavern"?5:0))return!1}else if(Math.hypot(ee-Q.x,I-Q.z)<Q.r+(Q.kind==="open"?2.2:1.4)+se)return!1;for(const Q of lu)if(Q.kind==="hut"){const[Me,re]=_o(Q,ee,I);if(Math.abs(Me)<Q.w/2+2.6+se&&Math.abs(re)<Q.d/2+2.6+se)return!1}else if(Math.hypot(ee-Q.x,I-Q.z)<Q.r+1.8+se)return!1;for(let Q=0;Q<T.length;Q++){const[Me,re]=T[Q],[W,xe]=T[(Q+1)%T.length];if(L(ee,I,Me,re,W,xe)<nh.thick/2+.8+se||Math.hypot(ee-Me,I-re)<3.6+se)return!1}if(Math.hypot(ee+44,I-26)<6+se||Math.hypot(ee-ih[0],I-ih[1])<9+se)return!1;for(const Q of b)if(Math.hypot(ee-Q.x,I-Q.z)<1.2+se)return!1;for(const Q of M)if(Math.hypot(ee-Q.x,I-Q.z)<Q.r+se)return!1;return!0}function F(ee,I,se,oe){let Q=0;for(let Me=0;Me<I&&Q<ee;Me++){const re=f(0,2*ef),W=Math.sqrt(d())*58,xe=Math.cos(re)*W*1.04,Be=Math.sin(re)*W*.9;se(xe,Be)&&(oe(xe,Be),Q++)}}F(34,6e3,(ee,I)=>S(ee,I)&&G(ee,I,1.4),(ee,I)=>{v(h(["tree_maple","tree_maple","tree_oak","tree_cherry","tree_fruit","tree_birch","tree_cypress","tree_maple","tree_oak"]),f(.8,1.1),ee,I),M.push({x:ee,z:I,r:2.2})}),F(80,9e3,(ee,I)=>!S(ee,I)&&G(ee,I,1.6),(ee,I)=>{v(h(["tree_pine","tree_pine","tree_spruce","tree_spruce","tree_oak","tree_birch","tree_dead","tree_maple","tree_pine"]),f(.9,1.3),ee,I),M.push({x:ee,z:I,r:2.4})});{const ee=[],I=[],se=[];F(90,9e3,(oe,Q)=>G(oe,Q,.5),(oe,Q)=>{const Me=f(.55,1);v(h(["bush_round","bush_round","bush_flower","bush_berry","bush_fern","bush_grass","bush_flower"]),Me*1.25,oe,Q),M.push({x:oe,z:Q,r:Me})}),F(60,6e3,(oe,Q)=>G(oe,Q,.4),(oe,Q)=>{const Me=f(.25,.8);ee.push({x:oe,y:Me*.3,z:Q,sx:Me,sy:Me*f(.5,.85),sz:Me*f(.8,1.1),ry:f(0,3),c:h(["#8a8078","#7a706a","#968b81","#6e665f"])}),M.push({x:oe,z:Q,r:Me})}),F(1200,16e3,(oe,Q)=>G(oe,Q,.1),(oe,Q)=>{const Me=h(["#5f7f42","#6a8a48","#55753c","#7a9450"]);for(let re=0;re<4;re++)I.push({x:oe+f(-.12,.12),y:.11,z:Q+f(-.12,.12),rx:f(-.35,.35),rz:f(-.35,.35),sy:f(.7,1.2),c:Me})}),F(320,12e3,(oe,Q)=>G(oe,Q,.1),(oe,Q)=>{se.push({x:oe,y:.16,z:Q,c:h([r.red,r.bone,"#d98a3a",r.redL,"#e8c860"])})}),p(new ki(1,0),ee,{cast:!0});for(const oe of[p(new Ln(.06,.24,4),I,{}),p(new rn(.09,7,5),se,{})])oe&&(oe.userData.noLine=!0)}m(n);for(const[ee,I,se]of[["main",9,"lamp"],["ring",13,"skull"],["workshop",6,"skull"],["library",8,"skull"],["dock",6,"skull"]]){const oe=Bs.find(Me=>Me.id===ee);if(!oe)continue;const Q=oe.line;for(let Me=6;Me<Q.length-6;Me+=I*2){const[re,W]=Q[Me-1],[xe,Be]=Q[Me+1],st=Q[Me],ye=Math.hypot(xe-re,Be-W)||1,ke=-(Be-W)/ye,Je=(xe-re)/ye,dt=Me/(I*2)%2?1:-1,Ye=st[0]+ke*dt*(oe.w*.62+.5),nt=st[1]+Je*dt*(oe.w*.62+.5);if(ee==="ring"&&Math.hypot(Ye,nt)<10)continue;let Ft=!0;for(const gt of b)Math.hypot(Ye-gt.x,nt-gt.z)<2&&(Ft=!1);for(const gt of Da)gt.kind!=="house"&&Math.hypot(Ye-gt.x,nt-gt.z)<gt.r+.5&&gt.id!=="court"&&(Ft=!1);Ft&&u(i,se==="lamp"?g(0):y(f(2,2.6)),Ye,nt,Math.atan2(-ke*dt,-Je*dt))}}const K=[];function ne(){const ee=new Re,I=o("#2a2426");ee.add(l(a(new rn(.16,8,6),I),0,0,0)),ee.children[0].scale.set(1,.8,1.6),ee.add(l(a(new rn(.1,8,6),I),0,.08,.2)),ee.add(c(l(a(new Ln(.03,.12,4),o("#c79a45")),0,.07,.33),ef/2,0,0));for(const se of[-1,1]){const oe=l(new Re,se*.1,.02,0);oe.add(l(a(new De(.55,.03,.22),I),se*.27,0,0)),ee.add(oe)}return ee}for(let ee=0;ee<6;ee++){const I=ne();I.userData={r:f(30,55),y:f(16,28),a:f(0,6.28),s:f(.08,.14)},I.scale.setScalar(1.8),i.add(I),K.push(I)}for(const ee of["war","library","tavern"]){const I=t.HOUSES[ee];if(!I)continue;const se=I.roof;for(let oe=0;oe<2;oe++){const Q=ne(),Me=Q.children[3],re=Q.children[4];Me.visible=re.visible=!0,Me.rotation.z=.9,re.rotation.z=-.9,Q.position.set(f(-I.r.w/3,I.r.w/3),se.hR+.3,0),Q.rotation.y=f(0,6),se.R.add(Q)}}return{CROWS:K}}const fr={scales:[1,.8,.65],shadowMap:1024,shadowMoving:3,shadowStill:20,fps:30},ub=24,hb=3e3;async function fb(s){const e=s.reducedMotion;let t=s.width,n=s.height;const i=new T1({canvas:s.canvas,antialias:!0,powerPreference:"high-performance"});QS(i,t,n,s.dpr);const r=new j0,o=eb(i,r),a=zS(),l=WS(),c=jS(),u=lb(o),d=await ib(o,u,a);await c;const f=nb(o,u,d,d.models,s.tasks??["todo","todo","todo","todo","todo"]),h=xy(o,u,d,f,d.models),p=cb(o,u,f,d.models),{TEX:v,COL:m,toon:g,rnd:y,rr:T,pick:S,_c:L}=o,{FLAMES:C,SPINNERS:M,FLAGS:b,FIRE_LIGHTS:G}=u,{HOUSES:F,deskF:K,deskB:ne,hearthLight:ee}=f,{mouthMat:I,coreMat:se,fireLight:oe,chimneyTop:Q,emberBase:Me,waterTex:re,fallTex:W,mists:xe,skyBoat:Be,airship:st}=h,{CROWS:ye}=p,{skyDome:ke,cloudRing:Je}=d,dt=Object.fromEntries(zi.map(Y=>[Y,y()*6])),Ye=XS(d.crossings),nt=JS(o,r,await l,{reducedMotion:e,phases:dt,start:Es,groundY:Ye,flameTex:u.flameTex}),Ft=Object.values(nt.actors),gt=()=>Object.fromEntries(zi.map(Y=>[Y,Wi(Es[Y])]));let Mt=gt(),Ct=null,Pe=!1;const qe=new Set,Ke={},it=[],Oe=new Set;{for(const at of Object.values(F)){for(const Et of Object.values(at.sides))Oe.add(Et.up);if(Oe.add(at.roof.R),at.upper){const Et=at.upper;Oe.add(Et.U);const ze=new Map;Et.U.traverse(Gt=>{if(!(Gt instanceof Ot))return;const Bt=Gt.material;let Xt=ze.get(Bt);Xt||(Xt=Bt.clone(),ze.set(Bt,Xt),Et.mats.push(Xt)),Gt.material=Xt})}}for(const at of Ft)Oe.add(at.root);for(const at of nt.apprentices)r.add(at.root),Oe.add(at.root);for(const{f:at}of C)Oe.add(at);for(const at of M)Oe.add(at.o);for(const at of b)Oe.add(at);for(const at of ye)Oe.add(at);[K.g,ne.g,Be,st,Je,ke].forEach(at=>Oe.add(at));const Y=new Set(Oe),me=[[Be],[st],[Je]];for(const at of Object.values(F)){me.push([at.roof.R,new Set(at.roof.mats)]);for(const Et of[...Object.values(at.sides),...Object.values(at.upper?.sides??{})])Y.add(Et.up),me.push([Et.up]);at.upper&&me.push([at.upper.U])}for(const at of M)me.push([at.o]);for(const[at,Et]of me)Oe.add(at),My(at,Y,Et);r.updateMatrixWorld(!0);const Ne=new Map,lt=at=>{if(Oe.has(at))return;for(const Xt of[...at.children])lt(Xt);if(!_p(at))return;const Et=at.material,ze=xp(at,at.matrixWorld,!at.geometry.attributes.uv),Gt=gp(Et)+(at.castShadow?"s":"n"),Bt=Ne.get(Gt);Bt?Bt.geos.push(ze):Ne.set(Gt,{m:Et,cast:at.castShadow,geos:[ze]}),at.parent?.remove(at)};lt(r);for(const{m:at,cast:Et,geos:ze}of Ne.values()){const Gt=al(ze,!1);if(!Gt){console.warn("could not merge",at.type);continue}const Bt=new Ot(Gt,at);Bt.castShadow=Et,Bt.receiveShadow=!0,Bt.matrixAutoUpdate=!1,r.add(Bt)}const It=new Zn({visible:!1});for(const[at,Et]of Object.entries(F)){const ze=Et.top+Et.roof.hR,Gt=new Ot(new De(Et.r.w+.6,ze,Et.r.d+.6),It);Gt.position.set(Et.r.x,ze/2,Et.r.z),Gt.rotation.y=Et.r.ry||0,Gt.userData.houseId=at,r.add(Gt),Gt.updateMatrixWorld(!0),it.push(Gt)}}const tt=new ci(Qn.fov,t/n,Qn.near,Qn.far),rt={t:new V(...Qn.home.target),p:new V(...Qn.home.position)};tt.position.copy(rt.p);const ct=new A1(tt,i.domElement);ct.target.copy(rt.t),ct.enableDamping=!0,ct.dampingFactor=.08,ct.minDistance=Qn.minDistance,ct.maxDistance=Qn.maxDistance,ct.maxPolarAngle=Qn.maxPolarAngle,ct.minPolarAngle=Qn.minPolarAngle,ct.screenSpacePanning=!1,ct.zoomSpeed=.8,ct.update();function Tt(){const Y=ct.target,me=Math.hypot(Y.x,Y.z),Ne=Qn.targetRadius;if(me>Ne){const lt=Ne/me;tt.position.x-=Y.x*(1-lt),tt.position.z-=Y.z*(1-lt),Y.x*=lt,Y.z*=lt}if(Y.y<Qn.targetMinY||Y.y>Qn.targetMaxY){const lt=Math.max(Qn.targetMinY,Math.min(Qn.targetMaxY,Y.y));tt.position.y+=lt-Y.y,Y.y=lt}tt.position.y<Qn.minHeight&&(tt.position.y=Qn.minHeight)}let _t=null,O=null,$e=null,Ge=!1;function ge(Y,me){if(e){ct.target.copy(Y),tt.position.copy(me),ct.update();return}_t={t0:performance.now(),dur:1100,ft:ct.target.clone(),fp:tt.position.clone(),tt:Y,tp:me}}function we(Y){if(O=null,Y==="overview"){$e=null,ge(rt.t.clone(),rt.p.clone());return}const me=F[Y];$e=Y,me&&(me.view="ground");const Ne=$1(Y,[tt.position.x-ct.target.x,tt.position.z-ct.target.z]);ge(new V(...Ne.target),new V(...Ne.position))}let Qe=null,_e=null,We=null,R=null;const w=new Qf,z=new Ie,be=Ft.map(Y=>Y.root);function ie(Y){const me=i.domElement.getBoundingClientRect();if(me.width===0||me.height===0)return null;z.set((Y.clientX-me.left)/me.width*2-1,-((Y.clientY-me.top)/me.height)*2+1),w.setFromCamera(z,tt);for(let Ne=w.intersectObjects(be,!0)[0]?.object??null;Ne;Ne=Ne.parent){const lt=Ne.userData.agentId;if(lt)return lt}return null}const fe=()=>{_t=null,O=null,We=null,Qe?.()};let Ce=0;const de=Y=>{_t=null,O=null,R={x:Y.clientX,y:Y.clientY,moved:!1}},Se=Y=>{!R&&Y.pointerType==="mouse"&&Y.timeStamp-Ce>90&&(Ce=Y.timeStamp,i.domElement.style.cursor=ie(Y)?"pointer":""),!(!R||R.moved||Math.hypot(Y.clientX-R.x,Y.clientY-R.y)<=4)&&(R.moved=!0,fe())},Ue=Y=>{const me=R&&!R.moved;if(R=null,Y.type!=="pointerup"||!me)return;const Ne=ie(Y);Ne&&_e?.(Ne)},Te=[["pointerdown",de],["pointermove",Se],["pointerup",Ue],["pointercancel",Ue],["wheel",fe],["keydown",Y=>{Y.key.startsWith("Arrow")&&fe()}]];for(const[Y,me]of Te)i.domElement.addEventListener(Y,me,{passive:!0});ct.listenToKeyEvents(i.domElement);const he=Y=>{if(!We)return!1;const me=Kn[Mt[We].spot];return me.room===Y.id&&!me.out},He=Y=>Ge||$e===Y.id||!!Y.near||he(Y);function te(Y,me){const Ne=ct.target,lt=Math.hypot(Y.r.x-Ne.x,Y.r.z-Ne.z),It=Math.max(Y.r.w,Y.r.d)*.8+9;Y.near=Y.near?me<72&&lt<It+4:me<64&&lt<It}function J(Y,me,Ne){if(Ne.fading!==me){Ne.fading=me;for(const lt of Y)lt.transparent=me,lt.needsUpdate=!0}}function ce(Y,me,Ne){const lt=me?0:1;Y.s+=(lt-Y.s)*Ne,Math.abs(Y.s-lt)<.004&&(Y.s=lt),Y.up.scale.y=Math.max(.001,Y.s),Y.up.visible=Y.s>.03}function Le(Y){const me=tt.position.distanceTo(ct.target),Ne=e?1:Math.min(1,Y*5),lt=e?1:Math.min(1,Y*6);for(const It of Object.values(F)){te(It,me);const at=He(It),Et=at&&!!It.upper&&It.view==="upper",ze=at?1:0;It.lift+=(ze-It.lift)*Ne,Math.abs(It.lift-ze)<.002&&(It.lift=ze);const Gt=It.roof;Gt.R.position.y=Gt.base+It.lift*3.4,Gt.R.visible=It.lift<.97;for(const Qt of Gt.mats)Qt.opacity=1-It.lift;const Bt=tt.position.x-It.r.x,Xt=tt.position.z-It.r.z,wt=Math.hypot(Bt,Xt)||1,qt=Math.cos(It.r.ry||0),Dn=Math.sin(It.r.ry||0),In=Qt=>{const Cn=((Qt.n[0]*qt+Qt.n[1]*Dn)*Bt+(-Qt.n[0]*Dn+Qt.n[1]*qt)*Xt)/wt;return Cn>.32?Qt.wish=!0:Cn<.06&&(Qt.wish=!1),!!Qt.wish};for(const Qt of Object.values(It.sides))ce(Qt,at&&!Et&&In(Qt),lt);if(It.upper){const Qt=It.upper,Cn=at&&!Et?1:0;Qt.lift+=(Cn-Qt.lift)*Ne,Math.abs(Qt.lift-Cn)<.002&&(Qt.lift=Cn),J(Qt.mats,Qt.lift>0,Qt),Qt.U.position.y=Qt.top+Qt.lift*3.4,Qt.U.visible=Qt.lift<.97;for(const ji of Qt.mats)ji.opacity=1-Qt.lift;for(const ji of Object.values(Qt.sides))ce(ji,Et&&In(ji),lt)}}}function x(Y,me,Ne,lt,It,at){const Et=new dn;Et.setAttribute("position",new zn(new Float32Array(Y*3),3));const ze=new no(Et,new ho({color:me,size:Ne,map:lt,transparent:!0,opacity:It,depthWrite:!1,blending:lt?vr:Ai}));return ze.frustumCulled=!1,ze.userData.seed=Float32Array.from({length:Y},()=>Math.random()),ze.userData.h=Float32Array.from({length:Y},()=>Math.random()*at),ze.userData.top=at,ze.visible=!e,r.add(ze),ze}const H=[{at:Q,p:x(30,"#d8cfc6",2.2,v.soft,.5,9),heat:!0}];for(const Y of Object.values(F)){if(!Y.roof.smokeAt)continue;Y.g.updateMatrixWorld(!0);const me=Y.roof.R.localToWorld(new V(...Y.roof.smokeAt));H.push({at:me,p:x(14,"#d8cfc6",1.4,v.soft,.45,5),house:Y})}const q=x(60,"#ffb04a",.11,null,.9,4),U=[];for(let Y=0;Y<4;Y++){const me=new Vi(new ms({map:v.spark,color:Y%2?"#ffd27a":"#ffffff",transparent:!0,opacity:0,depthWrite:!1,blending:Ai}));me.scale.setScalar(.25),K.g.add(me),U.push(me)}const ae=Y=>{const me=new Vi(new ms({map:v.spark,color:Y%2?"#ffd27a":"#ffffff",transparent:!0,opacity:0,depthWrite:!1,blending:Ai}));return me.scale.setScalar(.22),me.raycast=()=>{},me},le=["yard-1","yard-2"].map((Y,me)=>{const Ne=Kn[Y],lt=new Re;lt.position.set(Ne.x+Math.sin(Ne.ry)*1.1,1.2,Ne.z+Math.cos(Ne.ry)*1.1);const It=[0,1,2].map(ae);return lt.add(...It),r.add(lt),{spot:Y,sprites:It,ph:me*1.7}}),Ze={};for(const Y of["frontend","backend"]){const me=nt.actors[Y].root.getObjectByName("mixamorigRightHand");if(!me)continue;const Ne=new Re,lt=new Ot(new je(.055,.05,.13,10),g(m.woodL)),It=new Ot(new je(.057,.057,.025,10),g("#f3ead2"));It.position.y=.075,Ne.add(lt,It),Ne.position.set(0,.09,.05),me.add(Ne),nt.actors[Y].root.updateMatrixWorld(!0),Ne.scale.setScalar(1/me.getWorldScale(new V).x),Ne.visible=!1,Ze[Y]=Ne}const St=[];{const Y=new Set;for(const Ne of Object.values(F)){Y.add(Ne.roof.R);for(const lt of Object.values(Ne.sides))Y.add(lt.up);if(Ne.upper){Y.add(Ne.upper.U);for(const lt of Object.values(Ne.upper.sides))Y.add(lt.up)}}r.updateMatrixWorld(!0);const me=[];r.traverse(Ne=>{Ne instanceof Hi&&me.push(Ne)});for(const Ne of me){const lt=[];let It=!1;for(let at=Ne.parent,Et=0;at&&Et<40;at=at.parent,Et++)Y.has(at)&&lt.push(at),at.userData.agentId&&(It=!0);It||(r.attach(Ne),lt.length&&St.push({l:Ne,anc:lt,base:Ne.intensity}))}}for(const{sprites:Y}of le)for(const me of Y)Oe.add(me);Ca(r,Oe);for(const Y of Object.values(F)){for(const me of[Y.roof.R,Y.upper?.U,...Object.values(Y.sides).map(Ne=>Ne.up)])me&&Ca(me,Oe);for(const me of Object.values(Y.upper?.sides??{}))Ca(me.up,Oe)}r.matrixWorldAutoUpdate=!1;function xt(){for(const Y of St)Y.anc.every(Ne=>Ne.visible)?Y.l.intensity===0&&(Y.l.intensity=Y.base):Y.l.intensity=0}const At=1;r.updateMatrixWorld(!0);const ot=[];for(const{f:Y,s:me}of C){if(me<1.3)continue;let Ne=Y,lt=!1;for(let It=0;Ne&&It<40;It++)Ne.userData.movesWithWall===!0&&(lt=!0),Ne=Ne.parent;lt||ot.push(Y.getWorldPosition(new V))}function Vt(Y){const me=new dn;me.setAttribute("position",new zn(new Float32Array(Y*3),3)),me.setAttribute("color",new zn(new Float32Array(Y*3),3));const Ne=new no(me,new ho({size:.09,map:v.soft,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ai,toneMapped:!1}));return Ne.frustumCulled=!1,Ne.visible=!e,r.add(Ne),Ne}const ft=Vt(Math.max(1,ot.length*7)),et=ft.geometry.attributes.position.count,bt={src:Float32Array.from({length:et},(Y,me)=>me%Math.max(1,ot.length)),life:Float32Array.from({length:et},()=>Math.random()),sd:Float32Array.from({length:et},()=>Math.random())},yn=240,xn=new no(new dn,new ho({size:.07,map:v.soft,color:"#ffe2b0",transparent:!0,opacity:.75,depthWrite:!1,blending:Ai}));xn.geometry.setAttribute("position",new zn(new Float32Array(yn*3),3));const Yn=Float32Array.from({length:yn*3},()=>Math.random());xn.frustumCulled=!1,xn.visible=!e,r.add(xn);const qn=80,E=new cn(.16,.1),P=new Uo(E,g("#ffffff",{side:bn}),qn),X=[];for(let Y=0;Y<qn;Y++)P.setColorAt(Y,L.set(S([m.autumn1,m.autumn2,m.autumn3,"#c9a03a"]))),X.push({x:T(-30,30),y:T(0,12),z:T(-30,30),r:T(0,6),v:T(.5,.9),w:T(1,3)});P.instanceColor&&(P.instanceColor.needsUpdate=!0),P.frustumCulled=!1,P.visible=!e,r.add(P);const j=new Ut,pe=new wn,N=new Xi,A=new V,ve=new V(1,1,1);function _(Y,me){const Ne=ft.geometry.attributes.position,lt=ft.geometry.attributes.color;for(let Et=0;Et<Ne.count;Et++){const ze=ot[bt.src[Et]];if(!ze)break;bt.life[Et]=bt.life[Et]+me*(.35+bt.sd[Et]*.4),bt.life[Et]>1&&(bt.life[Et]=bt.life[Et]-1);const Gt=bt.life[Et],Bt=bt.sd[Et];Ne.setXYZ(Et,ze.x+Math.sin(Y*(1+Bt)+Bt*20)*.25*Gt,ze.y+.2+Gt*2.2,ze.z+Math.cos(Y*(.8+Bt)+Bt*9)*.25*Gt);const Xt=(1-Gt)*(.75+.25*Math.sin(Y*4+Bt*30))*2.2;lt.setXYZ(Et,Xt,Xt*.48,Xt*.16)}Ne.needsUpdate=!0,lt.needsUpdate=!0;const It=xn.geometry.attributes.position,at=ct.target;for(let Et=0;Et<yn;Et++){const ze=Yn[Et*3],Gt=Yn[Et*3+1],Bt=Yn[Et*3+2],Xt=((ze*44+Y*.25*(Gt-.5)-at.x)%44+66)%44-22,wt=((Gt*44+Y*.18*(ze-.3)-at.z)%44+66)%44-22;It.setXYZ(Et,at.x+Xt,.6+Bt*9+Math.sin(Y*.5+ze*20)*.4,at.z+wt)}It.needsUpdate=!0;for(let Et=0;Et<qn;Et++){const ze=X[Et];ze.y-=me*ze.v,ze.y<.05&&(ze.y=T(8,13),ze.x=at.x+T(-28,28),ze.z=at.z+T(-28,28)),A.set(ze.x+Math.sin(Y*.9+ze.r)*.9,ze.y,ze.z+Math.cos(Y*.7+ze.r)*.6),N.set(Y*ze.w+ze.r,Y*.6+ze.r,Math.sin(Y*2+ze.r)*1.2),j.compose(A,pe.setFromEuler(N),ve),P.setMatrixAt(Et,j)}P.instanceMatrix.needsUpdate=!0}r.traverse(Y=>{const me=Y.material;(Y instanceof no||Y instanceof Vi||Y.userData.noLine||me&&!Array.isArray(me)&&(me.blending===Ai||me.depthWrite===!1))&&Y.layers.set(At)});for(const Y of[Je,P,ke])Y.traverse(me=>me.layers.set(At));tt.layers.enable(At);const D=new qm({side:bn}),k=new ni(1,1,{type:ti});k.depthTexture=new Gs(1,1),k.depthTexture.type=Li;const $=new yt(.5,.5,1),B=new yt;function ue(){r.overrideMaterial=D,tt.layers.disable(At);const Y=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,i.getClearColor(B);const me=i.getClearAlpha();i.setClearColor($,1),i.setRenderTarget(k),i.clear(),i.render(r,tt),i.setRenderTarget(null),i.setClearColor(B,me),i.shadowMap.autoUpdate=Y,tt.layers.enable(At),r.overrideMaterial=null}const Ae=new W1(i,new ni(1,1,{type:ti,samples:4}));Ae.setPixelRatio(i.getPixelRatio()),Ae.addPass(new K1(r,tt));const Ee="varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Fe=new qa({uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},texel:{value:new Ie},width:{value:1},near:{value:.5},far:{value:900}},vertexShader:Ee,fragmentShader:`#include <packing>
    uniform sampler2D tDiffuse, tNormal, tDepth; uniform vec2 texel; uniform float width, near, far; varying vec2 vUv;
    float vz(vec2 uv) { return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, near, far); }
    vec3 nr(vec2 uv) { return texture2D(tNormal, uv).xyz * 2.0 - 1.0; }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float z = vz(vUv);
      if (z > far * 0.98) { gl_FragColor = c; return; }
      vec2 ox = vec2(texel.x * width, 0.0), oy = vec2(0.0, texel.y * width);
      float zl = vz(vUv - ox), zr = vz(vUv + ox), zu = vz(vUv + oy), zd = vz(vUv - oy);
      // silhouettes: neighbours fall away behind this pixel (second difference, so flat ground stays clean)
      float d2 = max(zl + zr - 2.0 * z, zu + zd - 2.0 * z) / z;
      float sil = smoothstep(0.012, 0.03, d2);
      // creases: the surface turns sharply
      vec3 n = nr(vUv);
      float cr = max(1.0 - dot(n, nr(vUv + ox)), 1.0 - dot(n, nr(vUv + oy)));
      float crease = smoothstep(0.28, 0.5, cr);
      float line = max(sil, crease) * (1.0 - 0.6 * smoothstep(70.0, 260.0, z));
      vec3 ink = c.rgb * vec3(0.26, 0.2, 0.24) + vec3(0.012, 0.004, 0.01);
      gl_FragColor = vec4(mix(c.rgb, ink, line * 0.65), c.a);
    }`});Ae.addPass(Fe);const Ve=new Pr(new Ie(t,n),.42,.55,.88);Ty(Ve),Ae.addPass(Ve),Ae.addPass(new q1);const ut=new qa({uniforms:{tDiffuse:{value:null},tDepth:{value:null},texel:{value:new Ie},near:{value:.5},far:{value:900},focus:{value:100},dof:{value:3},ca:{value:0}},vertexShader:Ee,fragmentShader:`#include <packing>
    uniform sampler2D tDiffuse, tDepth; uniform vec2 texel; uniform float near, far, focus, dof, ca; varying vec2 vUv;
    void main() {
      float z = -perspectiveDepthToViewZ(texture2D(tDepth, vUv).x, near, far);
      float coc = clamp((abs(z - focus) / focus - 0.35) * 1.3, 0.0, 1.0) * dof;
      vec2 dc = vUv - 0.5, cao = dc * dot(dc, dc) * ca * 4.0;
      vec3 col;
      if (coc < 0.5) col = vec3(texture2D(tDiffuse, vUv + cao).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - cao).b);
      else {
        col = vec3(0.0);
        for (int i = 0; i < 12; i++) {
          float fi = float(i), r = sqrt((fi + 0.5) / 12.0) * coc, a = fi * 2.39996;
          vec2 o = vec2(cos(a), sin(a)) * r * texel;
          col += vec3(texture2D(tDiffuse, vUv + o + cao).r, texture2D(tDiffuse, vUv + o).g, texture2D(tDiffuse, vUv + o - cao).b);
        }
        col /= 12.0;
      }
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, 1.12);
      col = (col - 0.5) * 1.07 + 0.5;
      col *= mix(vec3(0.9, 0.97, 1.08), vec3(1.05, 1.0, 0.93), smoothstep(0.15, 0.75, l));
      col *= mix(0.8, 1.0, 1.0 - smoothstep(0.35, 0.95, length(dc * vec2(1.0, 0.8))));
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`});Ae.addPass(ut),Ae.addPass(new Y1);const pt=Fe.uniforms,Xe=ut.uniforms,Pt=(Y,me)=>Y[me];Pt(pt,"tDepth").value=k.depthTexture,Pt(Xe,"tDepth").value=k.depthTexture;const $t=i.getPixelRatio();let Rt=!1,Lt=0;const on=d.sun.shadow.mapSize.x,ht=[];r.traverse(Y=>{if(!(!(Y instanceof Hi)||Y===oe||Y===ee)){for(let me=Y;me;me=me.parent)if(me.userData.agentId)return;ht.push(Y)}});function vn(Y){if(Y===Rt)return;Rt=Y,Lt=0,hi=-1,Fe.enabled=Ve.enabled=ut.enabled=!Y;for(const Ne of ht)Ne.visible=!Y;xn.visible=P.visible=ft.visible=!Y&&!e;const{shadow:me}=d.sun;me.mapSize.setScalar(Y?fr.shadowMap:on),me.map?.dispose(),me.map=null,i.shadowMap.autoUpdate=!Y,i.shadowMap.needsUpdate=!0,Kt()}function Kt(){const Y=Rt?Math.min($t,1.5)*(fr.scales[Lt]??1):$t;i.setPixelRatio(Y),Ae.setPixelRatio(Y),Rn(t,n)}function Rn(Y,me){const Ne=i.getPixelRatio();i.setSize(Y,me),Ae.setSize(Y,me),Ve.setSize(Y,me),k.setSize(Math.floor(Y*Ne),Math.floor(me*Ne)),Pt(pt,"texel").value.set(1/(Y*Ne),1/(me*Ne)),Pt(Xe,"texel").value.copy(Pt(pt,"texel").value),Pt(pt,"width").value=Math.max(1,Ne*.85),tt.aspect=Y/me,ln()}let Tn=null,ui=!1,Vn=Fd,Sn=null;const Zt=()=>j1(t,n,Tn)??Fd;function kt(Y){Vn=Y,Y.x===0&&Y.y===0?tt.clearViewOffset():tt.setViewOffset(t,n,Y.x,Y.y,t,n)}function ln(){Sn=null,kt(Zt())}for(const Y of[pt,Xe])Pt(Y,"near").value=tt.near,Pt(Y,"far").value=tt.far;Rn(t,n);let Wt=0,jt=new Set,an="evening",gn=0,Jn="",Zi=-1,Ji=0,Ps=0,_s=!1,$i=null,hi=-1,Ls=0,xs=0;function Rp(Y){hi<0&&(hi=Y+1e3,Ls=0,xs=0),!(Y<hi)&&(Ls++,!(Y-hi<hb)&&(xs=Ls*1e3/(Y-hi)<ub?xs+1:0,hi=Y,Ls=0,!(xs<2)&&(xs=0,Rt&&Lt<fr.scales.length-1?(Lt++,Kt(),hi=-1):$i?.())))}const cl=new V,Br=new V,Vs={};let Ws={},ju=Number.NEGATIVE_INFINITY;const Cp=24301,Qu=new Set(["idle","done"]),eh={};let Xs=null,Ys=null,ul="";function Pp(){if(!Ys)return;const Y={};for(const Ne of Ft){const lt=Mt[Ne.id];Y[Ne.id]=Kn[lt.next??lt.walk?.to??lt.spot].room}const me=Ft.map(Ne=>Y[Ne.id]).join();me!==ul&&(ul=me,Ys(Y))}const qs=new V;function Lp(){if(!Xs)return;const Y={};for(const me of Ft){me.root.getWorldPosition(qs),qs.y+=Fs[me.id].H*(eh[me.id]?.74:1)+.25,qs.project(tt);const Ne=!!Vs[me.id],lt=Ne?null:Kn[Mt[me.id].spot].room;Y[me.id]={x:qs.x,y:qs.y,z:qs.z,walking:Ne,room:lt}}Xs(Y)}function Dp(Y){Zi<0&&(Zi=Y);const me=(Y-Zi)/1e3,Ne=Math.min(.05,me-Ji);Ji=me;for(const ze of Ft){const Gt=Fs[ze.id].speed;let Bt=$l(Mt[ze.id],Y,Gt,e);if(Ct&&Pe&&!Bt.walk&&Bt.spot===Up[ze.id]&&dl(ze.id,Ct,Pe,qe)===Bt.spot){for(const ji of Ct.tasks)ji.owner===ze.id&&qe.add(ji.id);const Cn=dl(ze.id,Ct,Pe,qe);Cn&&(Bt=Jl(Bt,Cn,Y,Gt,e,ao[ze.id]))}Mt[ze.id]=Bt;const Xt=iu(Bt,Y);if(ze.root.position.x=Xt.x,ze.root.position.z=Xt.z,Xt.walking){const Cn=Xt.heading-ze.root.rotation.y;ze.root.rotation.y+=Math.atan2(Math.sin(Cn),Math.cos(Cn))*Math.min(1,Ne*10)}else ze.root.rotation.y=Xt.heading;const wt=Ye(ze.root.position.x,ze.root.position.z);ze.root.position.y+=(wt-ze.root.position.y)*Math.min(1,Ne*12);const qt=jl(Bt,Y),Dn=Kn[Bt.spot].pose,In=iy({walking:Xt.walking,pose:Dn,held:qt,needsYou:Ct?.agents[ze.id].state==="needs-you",hasRaise:!!ze.model.acts.raise_hand});Ke[ze.id]=ry(ze.id,{spot:Bt.spot,walking:Xt.walking,held:qt,state:Ct?.agents[ze.id].state??null}),Vs[ze.id]=Xt.walking,eh[ze.id]=!Xt.walking&&(In==="sit"||Wu.has(Dn)),nt.lanternFor(ze,In,me),nt.drive(ze,In,Ne,Xt.walking?null:Bt.spot,Bt.walk?Bt.walk.speed/Gt:1);const Qt=Ze[ze.id];if(Qt){const Cn=Ws[ze.id];Qt.visible=!!Cn&&Cn.act.prop==="mug"&&!Xt.walking&&Bt.spot===Cn.act.spot}}if(nt.driveApprentices(jt,Ne),an==="clock"&&Y-gn>=3e4&&(gn=Y,d.setNight(sh(an,new Date))),Ct&&Y-ju>=250){ju=Y;const ze=new Set(zi.filter(Xt=>Qu.has(Ct?.agents[Xt].state??"idle"))),Gt={};for(const Xt of zi){const wt=Mt[Xt];Gt[Xt]={spot:wt.spot,to:wt.walk?.to??null,walking:!!Vs[Xt]}}const Bt=dy(Ws,ze,Gt,Y,{seed:Cp,reducedMotion:e});Ws=Bt.runs;for(const[Xt,wt]of Object.entries(Bt.to))Mt[Xt]=Jl(Mt[Xt],wt,Y,Fs[Xt].speed,e,ao[Xt])}const lt=!!Ke.frontend&&Ct?.agents.frontend.state==="writing",It=ey(Wt),at=It.heat,Et=ty(me,e);It.mouth!==Jn&&(Jn=It.mouth,I.emissive.set(It.mouth)),I.emissiveIntensity=.9+at*1.4+Et,se.emissiveIntensity=1.2+at*1.8+Et,oe.intensity=8+at*16+Et*20;for(const[ze,Gt]of[[K,"frontend"],[ne,"backend"]]){const Bt=!!Ke[Gt],Xt=ze.screen?.material;Xt&&(Xt.opacity+=((Bt?1:.3)-Xt.opacity)*Math.min(1,Ne*4)),ze.light&&(ze.light.intensity=Bt?3.5:0)}if(Le(Ne),!e){for(const{f:wt,ph:qt}of C){const Dn=1+Math.sin(me*3.4+qt)*.1+Math.sin(me*6.1+qt*2)*.05;wt.scale.set(1/Math.sqrt(Dn),Dn,1/Math.sqrt(Dn))}for(const wt of G)wt.l.intensity=wt.base*(1+Math.sin(me*2.6+wt.ph)*.07+Math.sin(me*5.3+wt.ph)*.04);ee.intensity=11+Math.sin(me*2.9)*.9;for(const wt of M)wt.o.rotation[wt.axis]+=Ne*wt.v,wt.bob&&(wt.o.position.y=(wt.y0??0)+Math.sin(me*1.6)*.06);const ze=Math.abs(Math.sin(me*5.2+dt.frontend));U.forEach((wt,qt)=>{const Dn=lt&&ze<.25;wt.material.opacity=Dn?1-ze*4:0,wt.position.set(-.4+qt*.19,.95+qt%2*.12+(Dn?(.25-ze)*.8:0),qt%2*.08-.29),wt.material.rotation=me*3+qt});for(const wt of le){const qt=["frontend","backend"].some(In=>{const Qt=Ws[In];return Qt?.act.prop==="sparks"&&Qt.act.spot===wt.spot&&Mt[In].spot===wt.spot&&!Vs[In]}),Dn=Math.abs(Math.sin(me*.9+wt.ph));wt.sprites.forEach((In,Qt)=>{const Cn=qt&&Dn>.97;In.material.opacity=Cn?(Dn-.97)*33:0,In.position.set((Qt-1)*.16,Qt%2*.1+(Cn?(1-Dn)*6:0),0),In.material.rotation=me*3+Qt})}K.kb&&(K.kb.position.y=K.kb.userData.y0+(lt&&ze<.2?.03:0));const Gt=q.geometry.attributes.position,Bt=q.userData.h,Xt=q.userData.seed;for(let wt=0;wt<Gt.count;wt++){const qt=Xt[wt];Bt[wt]=Bt[wt]+Ne*(.5+qt*.7)*(.5+at),Bt[wt]>q.userData.top&&(Bt[wt]=0),Gt.setXYZ(wt,Me.x+Math.sin(me*(.6+qt)+qt*10)*.8*qt,Me.y+Bt[wt],Me.z+Math.cos(me*.7+qt*7)*.5*qt)}Gt.needsUpdate=!0,q.material.opacity=Math.min(.95,.2+at*.5);for(const wt of H){const qt=wt.p,Dn=qt.geometry.attributes.position,In=qt.userData.h,Qt=qt.userData.seed,Cn=wt.house?wt.house.lift:0;qt.visible=Cn<.5;const ji=wt.heat?.6+at:.7;for(let Qi=0;Qi<Dn.count;Qi++){const hl=Qt[Qi];In[Qi]=In[Qi]+Ne*(.5+hl*.4)*ji,In[Qi]>qt.userData.top&&(In[Qi]=0);const Ks=In[Qi];Dn.setXYZ(Qi,wt.at.x+Math.sin(Ks*.8+hl*6)*Ks*.16+Ks*.3,wt.at.y+Ks,wt.at.z+Math.cos(Ks*.6+hl*4)*Ks*.14)}Dn.needsUpdate=!0}W.offset.y=(W.offset.y+Ne*1.6)%1,re.offset.x=(re.offset.x+Ne*.12)%1,Je.rotation.y+=Ne*.004,xe.forEach((wt,qt)=>{wt.material.opacity=.42+Math.sin(me*.8+qt)*.1});for(const wt of ye){const qt=wt.userData;qt.a+=Ne*qt.s,wt.position.set(Math.cos(qt.a)*qt.r,qt.y+Math.sin(qt.a*3)*.8,Math.sin(qt.a)*qt.r),wt.rotation.y=-qt.a,wt.children[3].rotation.z=Math.sin(me*10+qt.r)*.6,wt.children[4].rotation.z=-Math.sin(me*10+qt.r)*.6}b.forEach((wt,qt)=>{wt.rotation.y=Math.sin(me*2+qt)*.3}),Be.position.y=-.4+Math.sin(me*.9)*.2,Be.rotation.x=Math.sin(me*.7)*.03;{const wt=st.userData;wt.a+=Ne*.022,st.position.set(Math.cos(wt.a)*wt.r,wt.y+Math.sin(me*.5)*.8,Math.sin(wt.a)*wt.r),st.rotation.y=Math.atan2(-Math.cos(wt.a),-Math.sin(wt.a))}}if(O&&(nt.actors[O].root.getWorldPosition(Br),Br.y+=.8),_t){O&&(_t.tp.add(Br).sub(_t.tt),_t.tt.copy(Br));const ze=Math.min(1,(performance.now()-_t.t0)/_t.dur),Gt=ze<.5?4*ze*ze*ze:1-Math.pow(-2*ze+2,3)/2;ct.target.lerpVectors(_t.ft,_t.tt,Gt),tt.position.lerpVectors(_t.fp,_t.tp,Gt),ze>=1&&(_t=null)}else if(O)if(!Vs[O])O=null;else{const ze=Br.sub(ct.target).multiplyScalar(Math.min(1,Ne*4));ct.target.add(ze),tt.position.add(ze)}else if(We){nt.actors[We].root.getWorldPosition(cl),cl.y+=.8;const ze=cl.sub(ct.target).multiplyScalar(e?1:Math.min(1,Ne*4));ct.target.add(ze),tt.position.add(ze)}if(Sn){const ze=performance.now()-Sn.t0;kt(Bd(Sn.from,Sn.to,ze,e)),(e||ze>=eu)&&(Sn=null)}if(xt(),ct.update(),Tt(),Lp(),Pp(),!e&&!Rt&&_(me,Ne),ke.position.copy(tt.position),r.updateMatrixWorld(),Pt(Xe,"focus").value=tt.position.distanceTo(ct.target),Rt){const ze=Ft.some(Gt=>Vs[Gt.id]);Ps%(ze?fr.shadowMoving:fr.shadowStill)===0&&(i.shadowMap.needsUpdate=!0)}else ue();Ae.render(),Ps++}return{renderer:i,scene:r,camera:tt,controls:ct,housePicks:it,houses:F,agentPhase:dt,cast:nt,groundY:Ye,place(Y,me){const Ne=Kn[me];nt.actors[Y].root.position.y=Ye(Ne.x,Ne.z),Mt[Y]=Wi(me,performance.now())},update(Y,me){Ct=Y,Pe=me,Wt=Np(Y),jt=new Set(ly(Y));const Ne=performance.now();for(const lt of zi){const It=Qu.has(Y.agents[lt].state)?Ws[lt]:void 0,at=It?It.act.spot:dl(lt,Y,Pe,qe);at&&(Mt[lt]=Jl(Mt[lt],at,Ne,Fs[lt].speed,e,ao[lt]))}},land(){const Y=performance.now();for(const me of zi)Mt[me]=mp(Mt[me],Y)},restart(){Mt=gt(),qe.clear(),Ws={}},whereIs(Y){const me=performance.now(),Ne=$l(Mt[Y],me,Fs[Y].speed,e),lt=iu(Ne,me).walking,It=lt?Ne.walk:null;return{spot:Ne.spot,to:It?.to??null,path:It?.path??null,walking:lt,held:jl(Ne,me)}},get frames(){return Ps},start(){_s=!1,hi=-1;let Y=0;i.setAnimationLoop(me=>{_s||Rt&&me-Y<1e3/fr.fps-5||(Y=me,Dp(me),Rp(me))})},stop(){_s=!0,i.setAnimationLoop(null)},resize(Y,me){t=Y,n=me,Rn(Y,me)},flyToRoom:we,onHandMove(Y){return Qe=Y,()=>{Qe===Y&&(Qe=null)}},onFrame(Y){return Xs=Y,()=>{Xs===Y&&(Xs=null)}},onRooms(Y){return Ys=Y,ul="",()=>{Ys===Y&&(Ys=null)}},onPick(Y){return _e=Y,()=>{_e===Y&&(_e=null)}},flyToAgent(Y){We=null;const me=performance.now(),Ne=$l(Mt[Y],me,Fs[Y].speed,e),lt=_y(Ne,me,e),It=Kn[lt.spot];$e=F[It.room]&&!It.out?It.room:null,O=lt.track?Y:null;const Et=!e||!Ne.walk&&!jl(Ne,me)?nt.actors[Y].root.getWorldPosition(new V):new V(lt.x,Ye(lt.x,lt.z),lt.z);Et.y+=.8;const ze=tt.position.clone().sub(ct.target);ze.lengthSq()<1e-6&&ze.set(.45,.85,.9),ze.normalize(),ze.y=Math.max(ze.y,.6),ze.normalize(),ge(Et,Et.clone().addScaledVector(ze,14))},follow(Y){We=Y,O=null,Y&&(_t=null,$e=null)},setLight(Y){an=Y,gn=performance.now(),d.setNight(sh(Y,new Date))},onSlow(Y){return $i=Y,()=>{$i===Y&&($i=null)}},setLow:vn,setNight:d.setNight,setOpenHouses(Y){Ge=Y},setFreeArea(Y){Tn=Y;const me=Zt(),Ne=!ui;ui=!0;const lt=Sn?Sn.to:Vn;me.x===lt.x&&me.y===lt.y||(Sn={from:Ne?me:Vn,to:me,t0:performance.now()},kt(Bd(Sn.from,me,0,e)))},setTasks(Y){f.drawBoard(Y)},dispose(){i.setAnimationLoop(null);for(const[Y,me]of Te)i.domElement.removeEventListener(Y,me);Qe=null,_e=null,Xs=null,Ys=null,$i=null,ct.dispose(),Ae.dispose(),k.dispose(),i.dispose()}}}export{fb as createWorld};
