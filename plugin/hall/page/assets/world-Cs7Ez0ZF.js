import{R as yi,W as oo,S as Yn,t as jd,a as Es,A as jh,r as va,f as Qd,B as Ca,D as sh,F as Xe,b as Os,c as Pa,d as mo,i as jr,N as es,E as ns,e as Tp,C as Qh,g as tu,l as eu,w as Ep,p as al,h as Ap}from"./index-BAC3KRTt.js";const rh="187",_r={ROTATE:0,DOLLY:1,PAN:2},pr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rp=0,nu=1,Cp=2,ao=1,Pp=2,Qr=3,Rs=0,jn=1,Sn=2,Fs=0,xr=1,Ri=2,iu=3,su=4,Lp=5,fr=100,Dp=101,Ip=102,Np=103,Up=104,Op=200,Fp=201,Bp=202,kp=203,tf=204,ef=205,zp=206,Hp=207,Gp=208,Vp=209,Wp=210,Xp=211,Yp=212,qp=213,Kp=214,ic=0,sc=1,rc=2,go=3,oc=4,ac=5,lc=6,cc=7,nf=0,Zp=1,Jp=2,ps=0,oh=1,ah=2,lh=3,Za=4,ch=5,hh=6,uh=7,ru="attached",$p="detached",sf=300,Sr=301,_o=302,ll=303,cl=304,wi=1e3,oi=1001,La=1002,Un=1003,rf=1004,to=1005,qn=1006,Ma=1007,Gi=1008,fi=1009,of=1010,af=1011,xo=1012,dh=1013,Di=1014,bi=1015,Qn=1016,fh=1017,ph=1018,br=1020,lf=35902,cf=35899,hf=1021,uf=1022,Pi=1023,Cs=1026,As=1027,Ja=1028,mh=1029,Bs=1030,gh=1031,_h=1033,ya=33776,Sa=33777,ba=33778,wa=33779,hc=35840,uc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,_c=37488,xc=37489,Da=37490,vc=37491,Mc=37808,yc=37809,Sc=37810,bc=37811,wc=37812,Tc=37813,Ec=37814,Ac=37815,Rc=37816,Cc=37817,Pc=37818,Lc=37819,Dc=37820,Ic=37821,Nc=36492,Uc=36494,Oc=36495,Fc=36283,Bc=36284,Ia=36285,kc=36286,jp=2200,Qp=2201,t0=2202,vo=2300,Mo=2301,hl=2302,ou=2303,mr=2400,gr=2401,Na=2402,xh=2500,e0=2501,n0=0,df=1,zc=2,i0=3200,yo=0,s0=1,us="",Nn="srgb",mi="srgb-linear",Ua="linear",pn="srgb",ul=7680,r0=519,o0=512,a0=513,l0=514,ff=515,c0=516,h0=517,pf=518,mf=519,gf=35044,au="300 es",Li=2e3,So=2001;function u0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function d0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function bo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function f0(){const s=bo("canvas");return s.style.display="block",s}const lu={};function Oa(...s){const t="THREE."+s.shift();console.log(t,...s)}function _f(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ce(...s){s=_f(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ke(...s){s=_f(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function vr(...s){const t=s.join(" ");t in lu||(lu[t]=!0,Ce(...s))}function p0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const m0={[ic]:ic,[rc]:lc,[oc]:oc,[go]:ac,[sc]:sc,[lc]:rc,[cc]:cc,[ac]:go};class _s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cu=1234567;const lo=Math.PI/180,wr=180/Math.PI;function Ii(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[s&255]+Zn[s>>8&255]+Zn[s>>16&255]+Zn[s>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function $e(s,t,e){return Math.max(t,Math.min(e,s))}function vh(s,t){return(s%t+t)%t}function g0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function _0(s,t,e){return s!==t?(e-s)/(t-s):0}function co(s,t,e){return(1-e)*s+e*t}function x0(s,t,e,n){return co(s,t,1-Math.exp(-e*n))}function v0(s,t=1){return t-Math.abs(vh(s,t*2)-t)}function M0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function y0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function S0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function b0(s,t){return s+Math.random()*(t-s)}function w0(s){return s*(.5-Math.random())}function T0(s){s!==void 0&&(cu=s);let t=cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function E0(s){return s*lo}function A0(s){return s*wr}function R0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function C0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function xf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function P0(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*u,a*c);break;case"YXY":s.set(l*u,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*u,a*h,a*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $a(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mh(s,t){if(t.constructor===Float32Array)return s;const e=$a(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function yh(s,t){if(t.constructor===Float32Array)return s;const e=$a(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Tr={DEG2RAD:lo,RAD2DEG:wr,generateUUID:Ii,clamp:$e,euclideanModulo:vh,mapLinear:g0,inverseLerp:_0,lerp:co,damp:x0,pingpong:v0,smoothstep:M0,smootherstep:y0,randInt:S0,randFloat:b0,randFloatSpread:w0,seededRandom:T0,degToRad:E0,radToDeg:A0,isPowerOfTwo:R0,ceilPowerOfTwo:C0,floorPowerOfTwo:xf,setQuaternionFromProperEuler:P0,normalize:yh,denormalize:Mh},Xh=class Xh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$e(this.x,t.x,e.x),this.y=$e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$e(this.x,t,e),this.y=$e(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xh.prototype.isVector2=!0;let Nt=Xh;class bn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[o+0],u=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*v;m<0&&(f=-f,u=-u,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,a=Math.sin(a*y)/T,l=l*g+f*a,c=c*g+u*a,h=h*g+p*a,d=d*g+v*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+p*a,d=d*g+v*a;const y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-a*u,t[e+2]=c*p+h*u+a*f-l*d,t[e+3]=h*p-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),f=l(n/2),u=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Yh=class Yh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$e(this.x,t.x,e.x),this.y=$e(this.y,t.y,e.y),this.z=$e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$e(this.x,t,e),this.y=$e(this.y,t,e),this.z=$e(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yh.prototype.isVector3=!0;let V=Yh;const dl=new V,hu=new bn,qh=class qh{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],v=i[0],m=i[3],g=i[6],y=i[1],T=i[4],S=i[7],L=i[2],R=i[5],M=i[8];return r[0]=o*v+a*y+l*L,r[3]=o*m+a*T+l*R,r[6]=o*g+a*S+l*M,r[1]=c*v+h*y+d*L,r[4]=c*m+h*T+d*R,r[7]=c*g+h*S+d*M,r[2]=f*v+u*y+p*L,r[5]=f*m+u*T+p*R,r[8]=f*g+u*S+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,p=e*d+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fl.makeScale(t,e)),this}rotate(t){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fl.makeRotation(-t)),this}translate(t,e){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};qh.prototype.isMatrix3=!0;let Ye=qh;const fl=new Ye,uu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){const s={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pn&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pn&&(i.r=Mr(i.r),i.g=Mr(i.g),i.b=Mr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?Ua:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[mi]:{primaries:t,whitePoint:n,transfer:Ua,toXYZ:uu,fromXYZ:du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:pn,toXYZ:uu,fromXYZ:du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),s}const sn=L0();function ms(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Mr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ks;class D0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=bo("canvas")),Ks.width=t.width,Ks.height=t.height;const i=Ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let I0=0;class Sh{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(pl(i[o].image)):r.push(pl(i[o]))}else r=pl(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function pl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?D0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}let N0=0;const ml=new V;class Bn extends _s{constructor(t=Bn.DEFAULT_IMAGE,e=Bn.DEFAULT_MAPPING,n=oi,i=oi,r=qn,o=Gi,a=Pi,l=fi,c=Bn.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Ii(),this.name="",this.source=new Sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ce(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=sf;Bn.DEFAULT_ANISOTROPY=1;const Kh=class Kh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,S=(u+1)/2,L=(g+1)/2,R=(h+f)/4,M=(d+v)/4,b=(p+m)/4;return T>S&&T>L?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=R/n,r=M/n):S>L?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=R/i,r=b/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=M/r,i=b/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$e(this.x,t.x,e.x),this.y=$e(this.y,t.y,e.y),this.z=$e(this.z,t.z,e.z),this.w=$e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$e(this.x,t,e),this.y=$e(this.y,t,e),this.z=$e(this.z,t,e),this.w=$e(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kh.prototype.isVector4=!0;let gn=Kh;class U0 extends _s{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new gn(0,0,t,e),this.scissorTest=!1,this.viewport=new gn(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Sh(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends U0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vf extends Bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Un,this.minFilter=Un,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class O0 extends Bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Un,this.minFilter=Un,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ka=class Ka{constructor(t,e,n,i,r,o,a,l,c,h,d,f,u,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,f,u,p,v,m)}set(t,e,n,i,r,o,a,l,c,h,d,f,u,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ka().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),o=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,p=c*h,v=c*d;e[0]=f+v*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,p=c*h,v=c*d;e[0]=f-v*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,u=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,u=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*d,e[8]=p*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-v*d}else if(t.order==="XZY"){const f=o*l,u=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=o*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(F0,t,B0)}lookAt(t,e,n){const i=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),vs.crossVectors(n,ui),vs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),vs.crossVectors(n,ui)),vs.normalize(),Uo.crossVectors(ui,vs),i[0]=vs.x,i[4]=Uo.x,i[8]=ui.x,i[1]=vs.y,i[5]=Uo.y,i[9]=ui.y,i[2]=vs.z,i[6]=Uo.z,i[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],T=n[7],S=n[11],L=n[15],R=i[0],M=i[4],b=i[8],z=i[12],O=i[1],K=i[5],nt=i[9],tt=i[13],I=i[2],st=i[6],ot=i[10],Q=i[14],vt=i[3],rt=i[7],W=i[11],_t=i[15];return r[0]=o*R+a*O+l*I+c*vt,r[4]=o*M+a*K+l*st+c*rt,r[8]=o*b+a*nt+l*ot+c*W,r[12]=o*z+a*tt+l*Q+c*_t,r[1]=h*R+d*O+f*I+u*vt,r[5]=h*M+d*K+f*st+u*rt,r[9]=h*b+d*nt+f*ot+u*W,r[13]=h*z+d*tt+f*Q+u*_t,r[2]=p*R+v*O+m*I+g*vt,r[6]=p*M+v*K+m*st+g*rt,r[10]=p*b+v*nt+m*ot+g*W,r[14]=p*z+v*tt+m*Q+g*_t,r[3]=y*R+T*O+S*I+L*vt,r[7]=y*M+T*K+S*st+L*rt,r[11]=y*b+T*nt+S*ot+L*W,r[15]=y*z+T*tt+S*Q+L*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*u-c*f,T=a*u-c*d,S=a*f-l*d,L=o*u-c*h,R=o*f-l*h,M=o*d-a*h;return e*(v*y-m*T+g*S)-n*(p*y-m*L+g*R)+i*(p*T-v*L+g*M)-r*(p*S-v*R+m*M)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*a-n*o,T=e*l-i*o,S=e*c-r*o,L=n*l-i*a,R=n*c-r*a,M=i*c-r*l,b=h*v-d*p,z=h*m-f*p,O=h*g-u*p,K=d*m-f*v,nt=d*g-u*v,tt=f*g-u*m,I=y*tt-T*nt+S*K+L*O-R*z+M*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const st=1/I;return t[0]=(a*tt-l*nt+c*K)*st,t[1]=(i*nt-n*tt-r*K)*st,t[2]=(v*M-m*R+g*L)*st,t[3]=(f*R-d*M-u*L)*st,t[4]=(l*O-o*tt-c*z)*st,t[5]=(e*tt-i*O+r*z)*st,t[6]=(m*S-p*M-g*T)*st,t[7]=(h*M-f*S+u*T)*st,t[8]=(o*nt-a*O+c*b)*st,t[9]=(n*O-e*nt-r*b)*st,t[10]=(p*R-v*S+g*y)*st,t[11]=(d*S-h*R-u*y)*st,t[12]=(a*z-o*K-l*b)*st,t[13]=(e*K-n*z+i*b)*st,t[14]=(v*T-p*L-m*y)*st,t[15]=(h*L-d*T+f*y)*st,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,p=r*d,v=o*h,m=o*d,g=a*d,y=l*c,T=l*h,S=l*d,L=n.x,R=n.y,M=n.z;return i[0]=(1-(v+g))*L,i[1]=(u+S)*L,i[2]=(p-T)*L,i[3]=0,i[4]=(u-S)*R,i[5]=(1-(f+g))*R,i[6]=(m+y)*R,i[7]=0,i[8]=(p+T)*M,i[9]=(m-y)*M,i[10]=(1-(f+v))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Zs.set(i[0],i[1],i[2]).length();const a=Zs.set(i[4],i[5],i[6]).length(),l=Zs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ti.copy(this);const c=1/o,h=1/a,d=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=d,Ti.elements[9]*=d,Ti.elements[10]*=d,e.setFromRotationMatrix(Ti),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Li,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Li)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===So)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Li,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Li)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===So)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ka.prototype.isMatrix4=!0;let Ue=Ka;const Zs=new V,Ti=new Ue,F0=new V(0,0,0),B0=new V(1,1,1),vs=new V,Uo=new V,ui=new V,fu=new Ue,pu=new bn;class Yi{constructor(t=0,e=0,n=0,i=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class bh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let k0=0;const mu=new V,Js=new bn,is=new Ue,Oo=new V,Br=new V,z0=new V,H0=new bn,gu=new V(1,0,0),_u=new V(0,1,0),xu=new V(0,0,1),vu={type:"added"},G0={type:"removed"},$s={type:"childadded",child:null},gl={type:"childremoved",child:null};class yn extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const t=new V,e=new Yi,n=new bn,i=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ye}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(gu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Br,Oo,this.up):is.lookAt(Oo,Br,this.up),this.quaternion.setFromRotationMatrix(is),i&&(is.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(is),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),$s.child=t,this.dispatchEvent($s),$s.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(G0),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,H0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new V(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class At extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const V0={type:"move"};class _l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new At;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function xl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Me{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,sn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=sn.workingColorSpace){return this.r=t,this.g=e,this.b=n,sn.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=sn.workingColorSpace){if(t=vh(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xl(o,r,t+1/3),this.g=xl(o,r,t),this.b=xl(o,r,t-1/3)}return sn.colorSpaceToWorking(this,i),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ce("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){const n=Mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return sn.workingToColorSpace(Jn.copy(this),t),Math.round($e(Jn.r*255,0,255))*65536+Math.round($e(Jn.g*255,0,255))*256+Math.round($e(Jn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=sn.workingColorSpace){sn.workingToColorSpace(Jn.copy(this),e);const n=Jn.r,i=Jn.g,r=Jn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=sn.workingColorSpace){return sn.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=Nn){sn.workingToColorSpace(Jn.copy(this),t);const e=Jn.r,n=Jn.g,i=Jn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(Fo);const n=co(Ms.h,Fo.h,e),i=co(Ms.s,Fo.s,e),r=co(Ms.l,Fo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jn=new Me;Me.NAMES=Mf;class wh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Me(t),this.near=e,this.far=n}clone(){return new wh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class W0 extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ei=new V,ss=new V,vl=new V,rs=new V,js=new V,Qs=new V,Mu=new V,Ml=new V,yl=new V,Sl=new V,bl=new gn,wl=new gn,Tl=new gn;class Si{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ei.subVectors(t,e),i.cross(Ei);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ei.subVectors(i,e),ss.subVectors(n,e),vl.subVectors(t,e);const o=Ei.dot(Ei),a=Ei.dot(ss),l=Ei.dot(vl),c=ss.dot(ss),h=ss.dot(vl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return bl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),bl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,n),Tl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(bl,r.x),o.addScaledVector(wl,r.y),o.addScaledVector(Tl,r.z),o}static isFrontFacing(t,e,n,i){return Ei.subVectors(n,e),ss.subVectors(t,e),Ei.cross(ss).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ei.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Si.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;js.subVectors(i,n),Qs.subVectors(r,n),Ml.subVectors(t,n);const l=js.dot(Ml),c=Qs.dot(Ml);if(l<=0&&c<=0)return e.copy(n);yl.subVectors(t,i);const h=js.dot(yl),d=Qs.dot(yl);if(h>=0&&d<=h)return e.copy(i);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(js,o);Sl.subVectors(t,r);const u=js.dot(Sl),p=Qs.dot(Sl);if(p>=0&&u<=p)return e.copy(r);const v=u*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Qs,a);const m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Mu.subVectors(r,i),a=(d-h)/(d-h+(u-p)),e.copy(i).addScaledVector(Mu,a);const g=1/(m+v+f);return o=v*g,a=f*g,e.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class qi{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kr),ko.subVectors(this.max,kr),tr.subVectors(t.a,kr),er.subVectors(t.b,kr),nr.subVectors(t.c,kr),ys.subVectors(er,tr),Ss.subVectors(nr,er),Ps.subVectors(tr,nr);let e=[0,-ys.z,ys.y,0,-Ss.z,Ss.y,0,-Ps.z,Ps.y,ys.z,0,-ys.x,Ss.z,0,-Ss.x,Ps.z,0,-Ps.x,-ys.y,ys.x,0,-Ss.y,Ss.x,0,-Ps.y,Ps.x,0];return!El(e,tr,er,nr,ko)||(e=[1,0,0,0,1,0,0,0,1],!El(e,tr,er,nr,ko))?!1:(zo.crossVectors(ys,Ss),e=[zo.x,zo.y,zo.z],El(e,tr,er,nr,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const os=[new V,new V,new V,new V,new V,new V,new V,new V],Ai=new V,Bo=new qi,tr=new V,er=new V,nr=new V,ys=new V,Ss=new V,Ps=new V,kr=new V,ko=new V,zo=new V,Ls=new V;function El(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ls.fromArray(s,r);const a=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const In=new V,Ho=new Nt;let X0=0;class Vn extends _s{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gf,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=t!==void 0?$a(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix3(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.array)}}class yf extends Vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Sf extends Vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class De extends Vn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Y0=new qi,zr=new V,Al=new V;class Ki{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Y0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);const e=zr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(zr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Al)),this.expandByPoint(zr.copy(t.center).sub(Al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let q0=0;const xi=new Ue,Rl=new yn,ir=new V,di=new qi,Hr=new qi,Gn=new V;class fn extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(u0(t)?Sf:yf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,n){return xi.makeTranslation(t,e,n),this.applyMatrix4(xi),this}scale(t,e,n){return xi.makeScale(t,e,n),this.applyMatrix4(xi),this}lookAt(t){return Rl.lookAt(t),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const n=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gn.addVectors(di.min,Hr.min),di.expandByPoint(Gn),Gn.addVectors(di.max,Hr.max),di.expandByPoint(Gn)):(di.expandByPoint(Hr.min),di.expandByPoint(Hr.max))}di.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Gn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Gn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gn.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),Gn.add(ir)),i=Math.max(i,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)a[z]=new V,l[z]=new V;const h=new V,d=new V,f=new V,u=new Nt,p=new Nt,v=new Nt,m=new V,g=new V;function y(z,O,K){c[z]=c[O]=c[K]=1,h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,O),f.fromBufferAttribute(n,K),u.fromBufferAttribute(r,z),p.fromBufferAttribute(r,O),v.fromBufferAttribute(r,K),d.sub(h),f.sub(h),p.sub(u),v.sub(u);const nt=1/(p.x*v.y-v.x*p.y);isFinite(nt)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(nt),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(nt),a[z].add(m),a[O].add(m),a[K].add(m),l[z].add(g),l[O].add(g),l[K].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let z=0,O=T.length;z<O;++z){const K=T[z],nt=K.start,tt=K.count;for(let I=nt,st=nt+tt;I<st;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const S=new V,L=new V,R=new V,M=new V;function b(z){R.fromBufferAttribute(i,z),M.copy(R);const O=a[z];S.copy(O),S.sub(R.multiplyScalar(R.dot(O))).normalize(),L.crossVectors(M,O);const nt=L.dot(l[z])<0?-1:1;o.setXYZW(z,S.x,S.y,S.z,nt)}for(let z=0,O=n.count;z<O;++z)c[z]&&b(z);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,d=new V;if(t)for(let f=0,u=t.count;f<u;f+=3){const p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let u=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new Vn(f,h,d)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gf,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=yu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=yu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function yu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ii()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const ii=new V;class wo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?$a(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new wo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.data.array)}}const Cl=new V,K0=new V,Z0=new Ye;class hs{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Cl.subVectors(n,e).cross(K0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Cl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Z0.getNormalMatrix(t),i=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let J0=0;class pi extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=xr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tf,this.blendDst=ef,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ce(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class gs extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let sr;const Gr=new V,rr=new V,or=new V,ar=new Nt,Vr=new Nt,wf=new Ue,Go=new V,Wr=new V,Vo=new V,Su=new Nt,Pl=new Nt,bu=new Nt;class Wi extends yn{constructor(t=new gs){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new fn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bf(e,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new wo(n,3,0,!1)),sr.setAttribute("uv",new wo(n,2,3,!1))}this.geometry=sr,this.material=t,this.center=new Nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Wo(Go.set(-.5,-.5,0),or,o,rr,i,r),Wo(Wr.set(.5,-.5,0),or,o,rr,i,r),Wo(Vo.set(.5,.5,0),or,o,rr,i,r),Su.set(0,0),Pl.set(1,0),bu.set(1,1);let a=t.ray.intersectTriangle(Go,Wr,Vo,!1,Gr);if(a===null&&(Wo(Wr.set(-.5,.5,0),or,o,rr,i,r),Pl.set(0,1),a=t.ray.intersectTriangle(Go,Vo,Wr,!1,Gr),a===null))return;const l=t.ray.origin.distanceTo(Gr);l<t.near||l>t.far||e.push({distance:l,point:Gr.clone(),uv:Si.getInterpolation(Gr,Go,Wr,Vo,Su,Pl,bu,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Wo(s,t,e,n,i,r){ar.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Vr.x=r*ar.x-i*ar.y,Vr.y=i*ar.x+r*ar.y):Vr.copy(ar),s.copy(t),s.x+=Vr.x,s.y+=Vr.y,s.applyMatrix4(wf)}const as=new V,Ll=new V,Xo=new V,Yo=new V;class Pr{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ll.copy(t).add(e).multiplyScalar(.5),Xo.copy(e).sub(t).normalize(),Yo.copy(this.origin).sub(Ll);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Xo),a=Yo.dot(this.direction),l=-Yo.dot(Xo),c=Yo.lengthSq(),h=Math.abs(1-o*o);let d,f,u,p;if(h>0)if(d=o*l-a,f=o*a-l,p=r*h,d>=0)if(f>=-p)if(f<=p){const v=1/h;d*=v,f*=v,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ll).addScaledVector(Xo,f),u}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);const n=as.dot(this.direction),i=as.dot(as)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,i,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,T=n.z-o.z,S=Math.abs(l),L=Math.abs(c),R=Math.abs(h);let M,b,z,O,K,nt,tt,I,st,ot,Q,vt;if(S>=L&&S>=R?(z=l,nt=d,st=p,vt=g,l>=0?(M=c,b=h,O=f,K=u,tt=v,I=m,ot=y,Q=T):(M=h,b=c,O=u,K=f,tt=m,I=v,ot=T,Q=y)):L>=R?(z=c,nt=f,st=v,vt=y,c>=0?(M=h,b=l,O=u,K=d,tt=m,I=p,ot=T,Q=g):(M=l,b=h,O=d,K=u,tt=p,I=m,ot=g,Q=T)):(z=h,nt=u,st=m,vt=T,h>=0?(M=l,b=c,O=d,K=f,tt=p,I=v,ot=g,Q=y):(M=c,b=l,O=f,K=d,tt=v,I=p,ot=y,Q=g)),z===0)return null;const rt=M/z,W=b/z,_t=1/z,kt=O-rt*nt,oe=K-W*nt,bt=tt-rt*st,Ht=I-W*st,$t=ot-rt*vt,ue=Q-W*vt,qt=$t*Ht-ue*bt,ne=kt*ue-oe*$t,Oe=bt*oe-Ht*kt;if(i){if(qt<0||ne<0||Oe<0)return null}else if((qt<0||ne<0||Oe<0)&&(qt>0||ne>0||Oe>0))return null;const pe=qt+ne+Oe;if(pe===0)return null;const xe=_t*(qt*nt+ne*st+Oe*vt);return(pe>0?xe<0:xe>0)?null:this.at(xe/pe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kn extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const wu=new Ue,Ds=new Pr,qo=new Ki,Tu=new V,Ko=new V,Zo=new V,Jo=new V,Dl=new V,$o=new V,Eu=new V,jo=new V;class ze extends yn{constructor(t=new fn,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(Dl.fromBufferAttribute(d,t),o?$o.addScaledVector(Dl,h):$o.addScaledVector(Dl.sub(e),h))}e.add($o)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(qo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(qo,Tu)===null||Ds.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(wu),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),T=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let S=y,L=T;S<L;S+=3){const R=a.getX(S),M=a.getX(S+1),b=a.getX(S+2);i=Qo(this,g,t,n,c,h,d,R,M,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){const y=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);i=Qo(this,o,t,n,c,h,d,y,T,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=y,L=T;S<L;S+=3){const R=S,M=S+1,b=S+2;i=Qo(this,g,t,n,c,h,d,R,M,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){const y=m,T=m+1,S=m+2;i=Qo(this,o,t,n,c,h,d,y,T,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function $0(s,t,e,n,i,r,o,a){let l;if(t.side===jn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Rs,a),l===null)return null;jo.copy(a),jo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:s}}function Qo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ko),s.getVertexPosition(l,Zo),s.getVertexPosition(c,Jo);const h=$0(s,t,e,n,Ko,Zo,Jo,Eu);if(h){const d=new V;Si.getBarycoord(Eu,Ko,Zo,Jo,d),i&&(h.uv=Si.getInterpolatedAttribute(i,a,l,c,d,new Nt)),r&&(h.uv1=Si.getInterpolatedAttribute(r,a,l,c,d,new Nt)),o&&(h.normal=Si.getInterpolatedAttribute(o,a,l,c,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new V,materialIndex:0};Si.getNormal(Ko,Zo,Jo,f.normal),h.face=f,h.barycoord=d}return h}const Xr=new gn,Au=new gn,Ru=new gn,j0=new gn,Cu=new Ue,ta=new V,Il=new Ki,Pu=new Ue,Nl=new Pr;class Q0 extends ze{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ru,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new qi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ta),this.boundingBox.expandByPoint(ta)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ki),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ta),this.boundingSphere.expandByPoint(ta)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(i),t.ray.intersectsSphere(Il)!==!1&&(Pu.copy(i).invert(),Nl.copy(t.ray).applyMatrix4(Pu),!(this.boundingBox!==null&&Nl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Nl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new gn,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$p?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Au.fromBufferAttribute(i.attributes.skinIndex,t),Ru.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Xr.copy(e),e.set(0,0,0,0)):(Xr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Ru.getComponent(r);if(o!==0){const a=Au.getComponent(r);Cu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(j0.copy(Xr).applyMatrix4(Cu),o)}}return e.isVector4&&(e.w=Xr.w),e.applyMatrix4(this.bindMatrixInverse)}}class Tf extends yn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ja extends Bn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Un,h=Un,d,f){super(null,o,a,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Lu=new Ue,tm=new Ue;class Th{constructor(t=[],e=[]){this.uuid=Ii(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ue;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:tm;Lu.multiplyMatrices(a,e[r]),Lu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Th(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new ja(e,t,t,Pi,bi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(Ce("Skeleton: No bone found with UUID:",r),o=new Tf),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Fa extends Vn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const lr=new Ue,Du=new Ue,ea=[],Iu=new qi,em=new Ue,Yr=new ze,qr=new Ki;class To extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,em)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Iu.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(Iu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),qr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,lr),Du.multiplyMatrices(n,lr),Yr.matrixWorld=Du,Yr.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){const l=ea[o];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ja(new Float32Array(i*this.count),i,this.count,Ja,bi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Is=new Ki,nm=new Nt(.5,.5),na=new V;class Eo{constructor(t=new hs,e=new hs,n=new hs,i=new hs,r=new hs,o=new hs){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],T=r[13],S=r[14],L=r[15];if(i[0].setComponents(c-o,u-h,g-p,L-y).normalize(),i[1].setComponents(c+o,u+h,g+p,L+y).normalize(),i[2].setComponents(c+a,u+d,g+v,L+T).normalize(),i[3].setComponents(c-a,u-d,g-v,L-T).normalize(),n)i[4].setComponents(l,f,m,S).normalize(),i[5].setComponents(c-l,u-f,g-m,L-S).normalize();else if(i[4].setComponents(c-l,u-f,g-m,L-S).normalize(),e===Li)i[5].setComponents(c+l,u+f,g+m,L+S).normalize();else if(e===So)i[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);const e=nm.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(na.x=i.normal.x>0?t.max.x:t.min.x,na.y=i.normal.y>0?t.max.y:t.min.y,na.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Nu=new Ue;class Eh{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Eo),n[i].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Eo),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Eh().copy(this)}}class Ef extends pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ba=new V,ka=new V,Uu=new Ue,Kr=new Pr,ia=new Ki,Ul=new V,Ou=new V;class Ah extends yn{constructor(t=new fn,e=new Ef){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ba.fromBufferAttribute(e,i-1),ka.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ba.distanceTo(ka);t.setAttribute("lineDistance",new De(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;Uu.copy(i).invert(),Kr.copy(t.ray).applyMatrix4(Uu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=u,m=p-1;v<m;v+=c){const g=h.getX(v),y=h.getX(v+1),T=sa(this,t,Kr,l,g,y,v);T&&e.push(T)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(u),g=sa(this,t,Kr,l,v,m,p-1);g&&e.push(g)}}else{const u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=u,m=p-1;v<m;v+=c){const g=sa(this,t,Kr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=sa(this,t,Kr,l,p-1,u,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function sa(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(Ba.fromBufferAttribute(a,i),ka.fromBufferAttribute(a,r),e.distanceSqToSegment(Ba,ka,Ul,Ou)>n)return;Ul.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ul);if(!(c<t.near||c>t.far))return{distance:c,point:Ou.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Fu=new V,Bu=new V;class im extends Ah{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Fu.fromBufferAttribute(e,i),Bu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fu.distanceTo(Bu);t.setAttribute("lineDistance",new De(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sm extends Ah{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class ho extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ku=new Ue,Hc=new Pr,ra=new Ki,oa=new V;class eo extends yn{constructor(t=new fn,e=new ho){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;ku.copy(i).invert(),Hc.copy(t.ray).applyMatrix4(ku);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=f,v=u;p<v;p++){const m=c.getX(p);oa.fromBufferAttribute(d,m),zu(oa,m,l,i,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let p=f,v=u;p<v;p++)oa.fromBufferAttribute(d,p),zu(oa,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zu(s,t,e,n,i,r,o){const a=Hc.distanceSqToPoint(s);if(a<e){const l=new V;Hc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Af extends Bn{constructor(t=[],e=Sr,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gc extends Bn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ks extends Bn{constructor(t,e,n=Di,i,r,o,a=Un,l=Un,c,h=Cs,d=1){if(h!==Cs&&h!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Rf extends ks{constructor(t,e=Di,n=Sr,i,r,o=Un,a=Un,l,c=Cs){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Cf extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class It extends fn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2));function p(v,m,g,y,T,S,L,R,M,b,z){const O=S/M,K=L/b,nt=S/2,tt=L/2,I=R/2,st=M+1,ot=b+1;let Q=0,vt=0;const rt=new V;for(let W=0;W<ot;W++){const _t=W*K-tt;for(let kt=0;kt<st;kt++){const oe=kt*O-nt;rt[v]=oe*y,rt[m]=_t*T,rt[g]=I,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[m]=0,rt[g]=R>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(kt/M),d.push(1-W/b),Q+=1}}for(let W=0;W<b;W++)for(let _t=0;_t<M;_t++){const kt=f+_t+st*W,oe=f+_t+st*(W+1),bt=f+(_t+1)+st*(W+1),Ht=f+(_t+1)+st*W;l.push(kt,oe,Ht),l.push(oe,bt,Ht),vt+=6}a.addGroup(u,vt,z),u+=vt,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new It(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class za extends fn{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=n*2+r,v=i+1,m=new V,g=new V;for(let y=0;y<=p;y++){let T=0,S=0,L=0,R=0;if(y<=n){const z=y/n,O=z*Math.PI/2;S=-h-t*Math.cos(O),L=t*Math.sin(O),R=-t*Math.cos(O),T=z*d}else if(y<=n+r){const z=(y-n)/r;S=-h+z*e,L=t,R=0,T=d+z*f}else{const z=(y-n-r)/n,O=z*Math.PI/2;S=h+t*Math.sin(O),L=t*Math.cos(O),R=t*Math.sin(O),T=d+f+z*d}const M=Math.max(0,Math.min(1,T/u));let b=0;y===0?b=.5/i:y===p&&(b=-.5/i);for(let z=0;z<=i;z++){const O=z/i,K=O*Math.PI*2,nt=Math.sin(K),tt=Math.cos(K);g.x=-L*tt,g.y=S,g.z=L*nt,a.push(g.x,g.y,g.z),m.set(-L*tt,R,L*nt),m.normalize(),l.push(m.x,m.y,m.z),c.push(O+b,M)}if(y>0){const z=(y-1)*v;for(let O=0;O<i;O++){const K=z+O,nt=z+O+1,tt=y*v+O,I=y*v+O+1;o.push(K,nt,tt),o.push(nt,I,tt)}}}this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new za(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ci extends fn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new V,h=new Nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class te extends fn{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],u=[];let p=0;const v=[],m=n/2;let g=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(u,2));function y(){const S=new V,L=new V;let R=0;const M=(e-t)/n;for(let b=0;b<=r;b++){const z=[],O=b/r,K=O*(e-t)+t;for(let nt=0;nt<=i;nt++){const tt=nt/i,I=tt*l+a,st=Math.sin(I),ot=Math.cos(I);L.x=K*st,L.y=-O*n+m,L.z=K*ot,d.push(L.x,L.y,L.z),S.set(st,M,ot).normalize(),f.push(S.x,S.y,S.z),u.push(tt,1-O),z.push(p++)}v.push(z)}for(let b=0;b<i;b++)for(let z=0;z<r;z++){const O=v[z][b],K=v[z+1][b],nt=v[z+1][b+1],tt=v[z][b+1];(t>0||z!==0)&&(h.push(O,K,tt),R+=3),(e>0||z!==r-1)&&(h.push(K,nt,tt),R+=3)}c.addGroup(g,R,0),g+=R}function T(S){const L=p,R=new Nt,M=new V;let b=0;const z=S===!0?t:e,O=S===!0?1:-1;for(let nt=1;nt<=i;nt++)d.push(0,m*O,0),f.push(0,O,0),u.push(.5,.5),p++;const K=p;for(let nt=0;nt<=i;nt++){const I=nt/i*l+a,st=Math.cos(I),ot=Math.sin(I);M.x=z*ot,M.y=m*O,M.z=z*st,d.push(M.x,M.y,M.z),f.push(0,O,0),R.x=st*.5+.5,R.y=ot*.5*O+.5,u.push(R.x,R.y),p++}for(let nt=0;nt<i;nt++){const tt=L+nt,I=K+nt;S===!0?h.push(I,I+1,tt):h.push(I+1,I,tt),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pn extends te{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Pn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qa extends fn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(r.slice(),3)),this.setAttribute("uv",new De(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const T=new V,S=new V,L=new V;for(let R=0;R<e.length;R+=3)u(e[R+0],T),u(e[R+1],S),u(e[R+2],L),l(T,S,L,y)}function l(y,T,S,L){const R=L+1,M=[];for(let b=0;b<=R;b++){M[b]=[];const z=y.clone().lerp(S,b/R),O=T.clone().lerp(S,b/R),K=R-b;for(let nt=0;nt<=K;nt++)nt===0&&b===R?M[b][nt]=z:M[b][nt]=z.clone().lerp(O,nt/K)}for(let b=0;b<R;b++)for(let z=0;z<2*(R-b)-1;z++){const O=Math.floor(z/2);z%2===0?(f(M[b][O+1]),f(M[b+1][O]),f(M[b][O])):(f(M[b][O+1]),f(M[b+1][O+1]),f(M[b+1][O]))}}function c(y){const T=new V;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(y),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){const y=new V;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];const S=m(y)/2/Math.PI+.5,L=g(y)/Math.PI+.5;o.push(S,1-L)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){const T=o[y+0],S=o[y+2],L=o[y+4],R=Math.max(T,S,L),M=Math.min(T,S,L);R>.9&&M<.1&&(T<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),L<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,T){const S=y*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function p(){const y=new V,T=new V,S=new V,L=new V,R=new Nt,M=new Nt,b=new Nt;for(let z=0,O=0;z<r.length;z+=9,O+=6){y.set(r[z+0],r[z+1],r[z+2]),T.set(r[z+3],r[z+4],r[z+5]),S.set(r[z+6],r[z+7],r[z+8]),R.set(o[O+0],o[O+1]),M.set(o[O+2],o[O+3]),b.set(o[O+4],o[O+5]),L.copy(y).add(T).add(S).divideScalar(3);const K=m(L);v(R,O+0,y,K),v(M,O+2,T,K),v(b,O+4,S,K)}}function v(y,T,S,L){L<0&&y.x===1&&(o[T]=y.x-1),S.x===0&&S.z===0&&(o[T]=L/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qa(t.vertices,t.indices,t.radius,t.detail)}}class Hi extends Qa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hi(t.radius,t.detail)}}class Zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Nt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new V,i=[],r=[],o=[],a=new V,l=new Ue;for(let u=0;u<=t;u++){const p=u/t;i[u]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos($e(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos($e(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Rh extends Zi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Nt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class rm extends Rh{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ch(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Hu=new V,Gu=new V,Ol=new Ch,Fl=new Ch,Bl=new Ch;class Pf extends Zi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Gu.subVectors(i[0],i[1]).add(i[0]),c=Gu);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Hu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Hu),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Ol.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,v,m),Fl.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,v,m),Bl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Fl.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Bl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Ol.calc(l),Fl.calc(l),Bl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vu(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function om(s,t){const e=1-s;return e*e*t}function am(s,t){return 2*(1-s)*s*t}function lm(s,t){return s*s*t}function uo(s,t,e,n){return om(s,t)+am(s,e)+lm(s,n)}function cm(s,t){const e=1-s;return e*e*e*t}function hm(s,t){const e=1-s;return 3*e*e*s*t}function um(s,t){return 3*(1-s)*s*s*t}function dm(s,t){return s*s*s*t}function fo(s,t,e,n,i){return cm(s,t)+hm(s,e)+um(s,n)+dm(s,i)}class Lf extends Zi{constructor(t=new Nt,e=new Nt,n=new Nt,i=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Nt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,i.x,r.x,o.x,a.x),fo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fm extends Zi{constructor(t=new V,e=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new V){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,i.x,r.x,o.x,a.x),fo(t,i.y,r.y,o.y,a.y),fo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Df extends Zi{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pm extends Zi{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class If extends Zi{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(uo(t,i.x,r.x,o.x),uo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nf extends Zi{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(uo(t,i.x,r.x,o.x),uo(t,i.y,r.y,o.y),uo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uf extends Zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Vu(a,l.x,c.x,h.x,d.x),Vu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Nt().fromArray(i))}return this}}var Ha=Object.freeze({__proto__:null,ArcCurve:rm,CatmullRomCurve3:Pf,CubicBezierCurve:Lf,CubicBezierCurve3:fm,EllipseCurve:Rh,LineCurve:Df,LineCurve3:pm,QuadraticBezierCurve:If,QuadraticBezierCurve3:Nf,SplineCurve:Uf});class mm extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ha[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Wu extends mm{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Df(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new If(this.currentPoint.clone(),new Nt(t,e),new Nt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Lf(this.currentPoint.clone(),new Nt(t,e),new Nt(n,i),new Nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Uf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Rh(t,e,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ao extends Wu{constructor(t){super(t),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Wu().fromJSON(i))}return this}}function gm(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Of(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ym(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,d=l;for(let f=e;f<i;f+=e){const u=s[f],p=s[f+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ro(r,o,e,a,l,c,0),o}function Of(s,t,e,n,i){let r;if(i===Dm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Xu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Xu(o/n|0,s[o],s[o+1],r);return r&&Er(r,r.next)&&(Po(r),r=r.next),r}function zs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Er(e,e.next)||Tn(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ro(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Em(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?xm(s,n,i,r):_m(s)){t.push(l.i,s.i,c.i),Po(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=vm(zs(s),t),Ro(s,t,e,n,i,r,2)):o===2&&Mm(s,t,e,n,i,r):Ro(zs(s),t,e,n,i,r,1);break}}}function _m(s){const t=s.prev,e=s,n=s.next;if(Tn(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),d=Math.min(a,l,c),f=Math.max(i,r,o),u=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&no(i,a,r,l,o,c,p.x,p.y)&&Tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xm(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Tn(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,f=o.y,u=Math.min(a,l,c),p=Math.min(h,d,f),v=Math.max(a,l,c),m=Math.max(h,d,f),g=Vc(u,p,t,e,n),y=Vc(v,m,t,e,n);let T=s.prevZ,S=s.nextZ;for(;T&&T.z>=g&&S&&S.z<=y;){if(T.x>=u&&T.x<=v&&T.y>=p&&T.y<=m&&T!==i&&T!==o&&no(a,h,l,d,c,f,T.x,T.y)&&Tn(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=u&&S.x<=v&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&no(a,h,l,d,c,f,S.x,S.y)&&Tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=u&&T.x<=v&&T.y>=p&&T.y<=m&&T!==i&&T!==o&&no(a,h,l,d,c,f,T.x,T.y)&&Tn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=y;){if(S.x>=u&&S.x<=v&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&no(a,h,l,d,c,f,S.x,S.y)&&Tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function vm(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Er(n,i)&&Bf(n,e,e.next,i)&&Co(n,i)&&Co(i,n)&&(t.push(n.i,e.i,i.i),Po(e),Po(e.next),e=s=i),e=e.next}while(e!==s);return zs(e)}function Mm(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cm(o,a)){let l=kf(o,a);o=zs(o,o.next),l=zs(l,l.next),Ro(o,t,e,n,i,r,0),Ro(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ym(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Of(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Rm(c))}i.sort(Sm);for(let r=0;r<i.length;r++)e=bm(i[r],e);return e}function Sm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function bm(s,t){const e=wm(s,t);if(!e)return t;const n=kf(e,s);return zs(n,n.next),zs(e,e.next)}function wm(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Er(s,e))return e;do{if(Er(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ff(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);Co(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Tm(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Tm(s,t){return Tn(s.prev,s,t.prev)<0&&Tn(t.next,s,s.next)<0}function Em(s,t,e,n){let i=s;do i.z===0&&(i.z=Vc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Am(i)}function Am(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Vc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Rm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ff(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function no(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Ff(s,t,e,n,i,r,o,a)}function Cm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Pm(s,t)&&(Co(s,t)&&Co(t,s)&&Lm(s,t)&&(Tn(s.prev,s,t.prev)||Tn(s,t.prev,t))||Er(s,t)&&Tn(s.prev,s,s.next)>0&&Tn(t.prev,t,t.next)>0)}function Tn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Er(s,t){return s.x===t.x&&s.y===t.y}function Bf(s,t,e,n){const i=la(Tn(s,t,e)),r=la(Tn(s,t,n)),o=la(Tn(e,n,s)),a=la(Tn(e,n,t));return!!(i!==r&&o!==a||i===0&&aa(s,e,t)||r===0&&aa(s,n,t)||o===0&&aa(e,s,n)||a===0&&aa(e,t,n))}function aa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function la(s){return s>0?1:s<0?-1:0}function Pm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Co(s,t){return Tn(s.prev,s,s.next)<0?Tn(s,t,s.next)>=0&&Tn(s,s.prev,t)>=0:Tn(s,t,s.prev)<0||Tn(s,s.next,t)<0}function Lm(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function kf(s,t){const e=Wc(s.i,s.x,s.y),n=Wc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xu(s,t,e,n){const i=Wc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Po(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Im{static triangulate(t,e,n=2){return gm(t,e,n)}}class ds{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ds.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Yu(t),qu(n,t);let o=t.length;e.forEach(Yu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,qu(n,e[l]);const a=Im.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Yu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function qu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ga extends fn{constructor(t=new Ao([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new De(i,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Nm;let T,S=!1,L,R,M,b;if(g){T=g.getSpacedPoints(h),S=!0,f=!1;const Rt=g.isCatmullRomCurve3?g.closed:!1;L=g.computeFrenetFrames(h,Rt),R=new V,M=new V,b=new V}f||(m=0,u=0,p=0,v=0);const z=a.extractPoints(c);let O=z.shape;const K=z.holes;if(!ds.isClockWise(O)){O=O.reverse();for(let Rt=0,Kt=K.length;Rt<Kt;Rt++){const Zt=K[Rt];ds.isClockWise(Zt)&&(K[Rt]=Zt.reverse())}}function tt(Rt){const Zt=10000000000000001e-36;let ie=Rt[0];for(let Dt=1;Dt<=Rt.length;Dt++){const Ae=Dt%Rt.length,Xt=Rt[Ae],Fe=Xt.x-ie.x,re=Xt.y-ie.y,ye=Fe*Fe+re*re,B=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(ie.x),Math.abs(ie.y)),Qt=Zt*B*B;if(ye<=Qt){Rt.splice(Ae,1),Dt--;continue}ie=Xt}}tt(O),K.forEach(tt);const I=K.length,st=O;for(let Rt=0;Rt<I;Rt++){const Kt=K[Rt];O=O.concat(Kt)}function ot(Rt,Kt,Zt){return Kt||ke("ExtrudeGeometry: vec does not exist"),Rt.clone().addScaledVector(Kt,Zt)}const Q=O.length;function vt(Rt,Kt,Zt){let ie,Dt,Ae;const Xt=Rt.x-Kt.x,Fe=Rt.y-Kt.y,re=Zt.x-Rt.x,ye=Zt.y-Rt.y,B=Xt*Xt+Fe*Fe,Qt=Xt*ye-Fe*re;if(Math.abs(Qt)>Number.EPSILON){const Gt=Math.sqrt(B),gt=Math.sqrt(re*re+ye*ye),yt=Kt.x-Fe/Gt,ee=Kt.y+Xt/Gt,mt=Zt.x-ye/gt,Vt=Zt.y+re/gt,C=((mt-yt)*ye-(Vt-ee)*re)/(Xt*ye-Fe*re);ie=yt+Xt*C-Rt.x,Dt=ee+Fe*C-Rt.y;const w=ie*ie+Dt*Dt;if(w<=2)return new Nt(ie,Dt);Ae=Math.sqrt(w/2)}else{let Gt=!1;Xt>Number.EPSILON?re>Number.EPSILON&&(Gt=!0):Xt<-Number.EPSILON?re<-Number.EPSILON&&(Gt=!0):Math.sign(Fe)===Math.sign(ye)&&(Gt=!0),Gt?(ie=-Fe,Dt=Xt,Ae=Math.sqrt(B)):(ie=Xt,Dt=Fe,Ae=Math.sqrt(B/2))}return new Nt(ie/Ae,Dt/Ae)}const rt=[];for(let Rt=0,Kt=st.length,Zt=Kt-1,ie=Rt+1;Rt<Kt;Rt++,Zt++,ie++)Zt===Kt&&(Zt=0),ie===Kt&&(ie=0),rt[Rt]=vt(st[Rt],st[Zt],st[ie]);const W=[];let _t,kt=rt.concat();for(let Rt=0,Kt=I;Rt<Kt;Rt++){const Zt=K[Rt];_t=[];for(let ie=0,Dt=Zt.length,Ae=Dt-1,Xt=ie+1;ie<Dt;ie++,Ae++,Xt++)Ae===Dt&&(Ae=0),Xt===Dt&&(Xt=0),_t[ie]=vt(Zt[ie],Zt[Ae],Zt[Xt]);W.push(_t),kt=kt.concat(_t)}let oe;if(m===0)oe=ds.triangulateShape(st,K);else{const Rt=[],Kt=[];for(let Zt=0;Zt<m;Zt++){const ie=Zt/m,Dt=u*Math.cos(ie*Math.PI/2),Ae=p*Math.sin(ie*Math.PI/2)+v;for(let Xt=0,Fe=st.length;Xt<Fe;Xt++){const re=ot(st[Xt],rt[Xt],Ae);ne(re.x,re.y,-Dt),ie===0&&Rt.push(re)}for(let Xt=0,Fe=I;Xt<Fe;Xt++){const re=K[Xt];_t=W[Xt];const ye=[];for(let B=0,Qt=re.length;B<Qt;B++){const Gt=ot(re[B],_t[B],Ae);ne(Gt.x,Gt.y,-Dt),ie===0&&ye.push(Gt)}ie===0&&Kt.push(ye)}}oe=ds.triangulateShape(Rt,Kt)}const bt=oe.length,Ht=p+v;for(let Rt=0;Rt<Q;Rt++){const Kt=f?ot(O[Rt],kt[Rt],Ht):O[Rt];S?(M.copy(L.normals[0]).multiplyScalar(Kt.x),R.copy(L.binormals[0]).multiplyScalar(Kt.y),b.copy(T[0]).add(M).add(R),ne(b.x,b.y,b.z)):ne(Kt.x,Kt.y,0)}for(let Rt=1;Rt<=h;Rt++)for(let Kt=0;Kt<Q;Kt++){const Zt=f?ot(O[Kt],kt[Kt],Ht):O[Kt];S?(M.copy(L.normals[Rt]).multiplyScalar(Zt.x),R.copy(L.binormals[Rt]).multiplyScalar(Zt.y),b.copy(T[Rt]).add(M).add(R),ne(b.x,b.y,b.z)):ne(Zt.x,Zt.y,d/h*Rt)}for(let Rt=m-1;Rt>=0;Rt--){const Kt=Rt/m,Zt=u*Math.cos(Kt*Math.PI/2),ie=p*Math.sin(Kt*Math.PI/2)+v;for(let Dt=0,Ae=st.length;Dt<Ae;Dt++){const Xt=ot(st[Dt],rt[Dt],ie);ne(Xt.x,Xt.y,d+Zt)}for(let Dt=0,Ae=K.length;Dt<Ae;Dt++){const Xt=K[Dt];_t=W[Dt];for(let Fe=0,re=Xt.length;Fe<re;Fe++){const ye=ot(Xt[Fe],_t[Fe],ie);S?ne(ye.x,ye.y+T[h-1].y,T[h-1].x+Zt):ne(ye.x,ye.y,d+Zt)}}}$t(),ue();function $t(){const Rt=i.length/3;if(f){let Kt=0,Zt=Q*Kt;for(let ie=0;ie<bt;ie++){const Dt=oe[ie];Oe(Dt[2]+Zt,Dt[1]+Zt,Dt[0]+Zt)}Kt=h+m*2,Zt=Q*Kt;for(let ie=0;ie<bt;ie++){const Dt=oe[ie];Oe(Dt[0]+Zt,Dt[1]+Zt,Dt[2]+Zt)}}else{for(let Kt=0;Kt<bt;Kt++){const Zt=oe[Kt];Oe(Zt[2],Zt[1],Zt[0])}for(let Kt=0;Kt<bt;Kt++){const Zt=oe[Kt];Oe(Zt[0]+Q*h,Zt[1]+Q*h,Zt[2]+Q*h)}}n.addGroup(Rt,i.length/3-Rt,0)}function ue(){const Rt=i.length/3;let Kt=0;qt(st,Kt),Kt+=st.length;for(let Zt=0,ie=K.length;Zt<ie;Zt++){const Dt=K[Zt];qt(Dt,Kt),Kt+=Dt.length}n.addGroup(Rt,i.length/3-Rt,1)}function qt(Rt,Kt){let Zt=Rt.length;for(;--Zt>=0;){const ie=Zt;let Dt=Zt-1;Dt<0&&(Dt=Rt.length-1);for(let Ae=0,Xt=h+m*2;Ae<Xt;Ae++){const Fe=Q*Ae,re=Q*(Ae+1),ye=Kt+ie+Fe,B=Kt+Dt+Fe,Qt=Kt+Dt+re,Gt=Kt+ie+re;pe(ye,B,Qt,Gt)}}}function ne(Rt,Kt,Zt){l.push(Rt),l.push(Kt),l.push(Zt)}function Oe(Rt,Kt,Zt){xe(Rt),xe(Kt),xe(Zt);const ie=i.length/3,Dt=y.generateTopUV(n,i,ie-3,ie-2,ie-1);Te(Dt[0]),Te(Dt[1]),Te(Dt[2])}function pe(Rt,Kt,Zt,ie){xe(Rt),xe(Kt),xe(ie),xe(Kt),xe(Zt),xe(ie);const Dt=i.length/3,Ae=y.generateSideWallUV(n,i,Dt-6,Dt-3,Dt-2,Dt-1);Te(Ae[0]),Te(Ae[1]),Te(Ae[3]),Te(Ae[1]),Te(Ae[2]),Te(Ae[3])}function xe(Rt){i.push(l[Rt*3+0]),i.push(l[Rt*3+1]),i.push(l[Rt*3+2])}function Te(Rt){r.push(Rt.x),r.push(Rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Um(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ha[i.type]().fromJSON(i)),new Ga(n,t.options)}}const Nm={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Nt(r,o),new Nt(a,l),new Nt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[i*3],u=t[i*3+1],p=t[i*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Nt(o,1-l),new Nt(c,1-d),new Nt(f,1-p),new Nt(v,1-g)]:[new Nt(a,1-l),new Nt(h,1-d),new Nt(u,1-p),new Nt(m,1-g)]}};function Um(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ph extends fn{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=$e(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,d=new V,f=new Nt,u=new V,p=new V,v=new V;let m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(p)}for(let y=0;y<=e;y++){const T=n+y*h*i,S=Math.sin(T),L=Math.cos(T);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*S,d.y=t[R].y,d.z=t[R].x*L,o.push(d.x,d.y,d.z),f.x=y/e,f.y=R/(t.length-1),a.push(f.x,f.y);const M=l[3*R+0]*S,b=l[3*R+1],z=l[3*R+0]*L;c.push(M,b,z)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){const S=T+y*t.length,L=S,R=S+t.length,M=S+t.length+1,b=S+1;r.push(L,R,b),r.push(M,b,R)}this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("uv",new De(a,2)),this.setAttribute("normal",new De(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ph(t.points,t.segments,t.phiStart,t.phiLength)}}class Lh extends Qa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lh(t.radius,t.detail)}}class cn extends fn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,f=e/l,u=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const y=g*f-o;for(let T=0;T<c;T++){const S=T*d-r;p.push(S,-y,0),v.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){const T=y+c*g,S=y+c*(g+1),L=y+1+c*(g+1),R=y+1+c*g;u.push(T,S,R),u.push(S,L,R)}this.setIndex(u),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Dh extends fn{constructor(t=new Ao([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new De(i,3)),this.setAttribute("normal",new De(r,3)),this.setAttribute("uv",new De(o,2));function c(h){const d=i.length/3,f=h.extractPoints(e);let u=f.shape;const p=f.holes;ds.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){const y=p[m];ds.isClockWise(y)===!0&&(p[m]=y.reverse())}const v=ds.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){const y=p[m];u=u.concat(y)}for(let m=0,g=u.length;m<g;m++){const y=u[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){const y=v[m],T=y[0]+d,S=y[1]+d,L=y[2]+d;n.push(T,S,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Om(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Dh(n,t.curveSegments)}}function Om(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class on extends fn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new V,f=new V,u=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const y=[],T=g/n,S=o+T*a,L=t*Math.cos(S),R=Math.sqrt(t*t-L*L);let M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const z=b/e,O=i+z*r;d.x=-R*Math.cos(O),d.y=L,d.z=R*Math.sin(O),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(z+M,1-T),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){const T=h[g][y+1],S=h[g][y],L=h[g+1][y],R=h[g+1][y+1];(g!==0||o>0)&&u.push(T,S,R),(g!==n-1||l<Math.PI)&&u.push(S,L,R)}this.setIndex(u),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Cn extends fn{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],f=new V,u=new V,p=new V;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let g=0;g<=i;g++){const y=g/i*r;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const g=(i+1)*v+m-1,y=(i+1)*(v-1)+m-1,T=(i+1)*(v-1)+m,S=(i+1)*v+m;l.push(g,y,S),l.push(y,T,S)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Ih extends fn{constructor(t=new Nf(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new V,l=new V,c=new Nt;let h=new V;const d=[],f=[],u=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(u,2));function v(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),y(),g()}function m(T){h=t.getPointAt(T/e,h);const S=o.normals[T],L=o.binormals[T];for(let R=0;R<=i;R++){const M=R/i*Math.PI*2,b=Math.sin(M),z=-Math.cos(M);l.x=z*S.x+b*L.x,l.y=z*S.y+b*L.y,l.z=z*S.z+b*L.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=e;T++)for(let S=1;S<=i;S++){const L=(i+1)*(T-1)+(S-1),R=(i+1)*T+(S-1),M=(i+1)*T+S,b=(i+1)*(T-1)+S;p.push(L,R,b),p.push(R,M,b)}}function y(){for(let T=0;T<=e;T++)for(let S=0;S<=i;S++)c.x=T/e,c.y=S/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ih(new Ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ar(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Ku(i))i.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ku(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ri(s){const t={};for(let e=0;e<s.length;e++){const n=Ar(s[e]);for(const i in n)t[i]=n[i]}return t}function Ku(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Fm(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zf(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:sn.workingColorSpace}const Lo={clone:Ar,merge:ri};var Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=Fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(i.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new gn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Hf extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rr extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ni extends Rr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ta extends pi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Me(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class zm extends pi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Hm extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gm extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ts(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function io(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Vm(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Zu(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Wm(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class Lr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Xm extends Lr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mr,endingEnd:mr}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case gr:r=t,a=2*e-n;break;case Na:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gr:o=t,l=2*n-e;break;case Na:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-u)*m+(1.5+u)*v+.5*p,S=u*m-u*v;for(let L=0;L!==a;++L)r[L]=g*o[h+L]+y*o[c+L]+T*o[l+L]+S*o[d+L];return r}}class Gf extends Lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}}class Ym extends Lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class qm extends Lr{interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){const p=(n-e)/(i-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}const f=a*2,u=t-1;for(let p=0;p!==a;++p){const v=o[c+p],m=o[l+p],g=u*f+p*2,y=d[g],T=d[g+1],S=t*f+p*2,L=h[S],R=h[S+1],M=Zm(n,e,y,L,i);r[p]=Vf(M,v,T,R,m)}return r}}function Vf(s,t,e,n,i){const r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Km(s,t,e,n,i){const r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Zm(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){const a=Vf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;const l=Km(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Ui{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),io(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ym(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new qm(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth;break;case ou:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return ou}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;io(this.settings)&&(Ju(this.settings.inTangents,t),Ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;io(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ke("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&d0(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hl,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const d=a*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){const v=e[d+p];if(v!==e[f+p]||v!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,io(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Ju(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function $u(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Mo;class Dr extends Ui{constructor(t,e,n){super(t,e,n)}}Dr.prototype.ValueTypeName="bool";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=vo;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;class Wf extends Ui{constructor(t,e,n,i){super(t,e,n,i)}}Wf.prototype.ValueTypeName="color";class Do extends Ui{constructor(t,e,n,i){super(t,e,n,i)}}Do.prototype.ValueTypeName="number";class Jm extends Lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Io extends Ui{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Jm(this.times,this.values,this.getValueSize(),t)}}Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;class Ir extends Ui{constructor(t,e,n){super(t,e,n)}}Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=vo;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;class Va extends Ui{constructor(t,e,n,i){super(t,e,n,i)}}Va.prototype.ValueTypeName="vector";class Xc{constructor(t="",e=-1,n=[],i=xh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(jm(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Ui.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Vm(l);l=Zu(l,1,h),c=Zu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Do(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let f=i[d];f||(i[d]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function $m(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Do;case"vector":case"vector2":case"vector3":case"vector4":return Va;case"color":return Wf;case"quaternion":return Io;case"bool":case"boolean":return Dr;case"string":return Ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function jm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=$m(s.type);if(s.times===void 0){const n=[],i=[];Wm(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),io(s.settings)&&(e.settings={inTangents:Ts(s.settings.inTangents,Float32Array),outTangents:Ts(s.settings.outTangents,Float32Array)}),e}const fs={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(ju(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!ju(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ju(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Xf{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Qm=new Xf;class Nr{constructor(t){this.manager=t!==void 0?t:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Nr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ls={};class tg extends Error{constructor(t,e){super(t),this.response=e}}class Yf extends Nr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=fs.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ls[t]!==void 0){ls[t].push({onLoad:e,onProgress:n,onError:i});return}ls[t]=[],ls[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ls[t],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,p=u!==0;let v=0;const m=new ReadableStream({start(g){y();function y(){d.read().then(({done:T,value:S})=>{if(T)g.close();else{v+=S.byteLength;const L=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:u});for(let R=0,M=h.length;R<M;R++){const b=h[R];b.onProgress&&b.onProgress(L)}g.enqueue(S),y()}},T=>{g.error(T)})}}});return new Response(m)}else throw new tg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(p=>u.decode(p))}}}).then(c=>{fs.add(`file:${t}`,c);const h=ls[t];delete ls[t];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{const h=ls[t];if(h===void 0)throw this.manager.itemError(t),c;delete ls[t];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onError&&u.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const cr=new WeakMap;class eg extends Nr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=fs.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=cr.get(o);d===void 0&&(d=[],cr.set(o,d)),d.push({onLoad:e,onError:i})}return o}const a=bo("img");function l(){h(),e&&e(this);const d=cr.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}cr.delete(this),r.manager.itemEnd(t)}function c(d){h(),i&&i(d),fs.remove(`image:${t}`);const f=cr.get(this)||[];for(let u=0;u<f.length;u++){const p=f[u];p.onError&&p.onError(d)}cr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fs.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class ng extends Nr{constructor(t){super(t)}load(t,e,n,i){const r=new Bn,o=new eg(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class tl extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ig extends tl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const kl=new Ue,Qu=new V,td=new V;class Nh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(kl,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===So||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ca=new V,ha=new bn,Oi=new V;class qf extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ha,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ca,ha,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bs=new V,ed=new Nt,nd=new Nt;class ci extends qf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,ed,nd),e.subVectors(nd,ed)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class sg extends Nh{constructor(){super(new ci(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=wr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class rg extends tl{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class og extends Nh{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}}class Vi extends tl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new og}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class el extends qf{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ag extends Nh{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kf extends tl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new ag}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class po{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const zl=new WeakMap;class lg extends Nr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=fs.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{zl.has(o)===!0?(i&&i(zl.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return fs.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),zl.set(l,c),fs.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});fs.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const hr=-90,ur=1;class Yc extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ci(hr,ur,t,e);i.layers=this.layers,this.add(i);const r=new ci(hr,ur,t,e);r.layers=this.layers,this.add(r);const o=new ci(hr,ur,t,e);o.layers=this.layers,this.add(o);const a=new ci(hr,ur,t,e);a.layers=this.layers,this.add(a);const l=new ci(hr,ur,t,e);l.layers=this.layers,this.add(l);const c=new ci(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class cg extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class hg{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ug.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ug(){this._document.hidden===!1&&this.reset()}class dg{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){bn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const o=this._workIndex*r;bn.multiplyQuaternionsFlat(t,o,t,e,t,n),bn.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const Uh="\\[\\]\\.:\\/",fg=new RegExp("["+Uh+"]","g"),Oh="[^"+Uh+"]",pg="[^"+Uh.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",Oh),gg=/(WCOD+)?/.source.replace("WCOD",pg),_g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),vg=new RegExp("^"+mg+gg+_g+xg+"$"),Mg=["material","materials","bones","map"];class yg{constructor(t,e,n){const i=n||mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class mn{constructor(t,e,n){this.path=e,this.parsedPath=n||mn.parseTrackName(e),this.node=mn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new mn.Composite(t,e,n):new mn(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){const e=vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=mn.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mn.Composite=yg;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Sg{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,o=r.length,a=new Array(o),l={endingStart:mr,endingEnd:mr};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Qp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){const i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case e0:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case xh:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const o=n===t0;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===jp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=gr,i.endingEnd=gr):(t?i.endingStart=this.zeroSlopeAtStart?gr:mr:i.endingStart=Na,e?i.endingEnd=this.zeroSlopeAtEnd?gr:mr:i.endingEnd=Na)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}}const bg=new Float32Array(1);class id extends _s{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==r;++d){const f=i[d],u=f.name;let p=h[u];if(p!==void 0)++p.referenceCount,o[d]=p;else{if(p=o[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,u));continue}const v=e&&e._propertyBindings[d].binding.parsedPath;p=new dg(mn.create(n,u,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,u),o[d]=p}a[d].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const d=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete d[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Gf(new Float32Array(2),new Float32Array(2),1,bg),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let o=typeof t=="string"?Xc.findByName(i,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=xh),l!==void 0){const d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new Sg(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){const n=e||this._root,i=n.uuid,r=typeof t=="string"?Xc.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,e[h]=d,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const sd=new Ue;class Zf{constructor(t,e,n=0,i=1/0){this.ray=new Pr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new bh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ke("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sd),this}intersectObject(t,e=!0,n=[]){return qc(t,this,n,e),n.sort(rd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)qc(t[i],this,n,e);return n.sort(rd),n}}function rd(s,t){return s.distance-t.distance}function qc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)qc(r[o],t,e,!0)}}class od{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos($e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class wg extends _s{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function ad(s,t,e,n){const i=Tg(n);switch(e){case hf:return s*t;case Ja:return s*t/i.components*i.byteLength;case mh:return s*t/i.components*i.byteLength;case Bs:return s*t*2/i.components*i.byteLength;case gh:return s*t*2/i.components*i.byteLength;case uf:return s*t*3/i.components*i.byteLength;case Pi:return s*t*4/i.components*i.byteLength;case _h:return s*t*4/i.components*i.byteLength;case ya:case Sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ba:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uc:case fc:return Math.max(s,16)*Math.max(t,8)/4;case hc:case dc:return Math.max(s,8)*Math.max(t,8)/2;case pc:case mc:case _c:case xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case gc:case Da:case vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Uc:case Oc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fc:case Bc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ia:case kc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tg(s){switch(s){case fi:case of:return{byteLength:1,components:1};case xo:case af:case Qn:return{byteLength:2,components:1};case fh:case ph:return{byteLength:2,components:4};case Di:case dh:case bi:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rh}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rh);function Jf(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Eg(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){const p=d[f],v=d[u];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){const v=d[u];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",i_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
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
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x_=`#ifdef USE_ENVMAP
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
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,w_=`uniform sampler2D dfgLUT;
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
}`,T_=`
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O_=`#if defined( USE_POINTS_UV )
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
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z_=`#if defined( USE_MORPHCOLORS )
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
#endif`,H_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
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
#endif`,V_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z_=`#ifdef USE_NORMALMAP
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
#endif`,J_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
}`,kx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,Yx=`#define NORMAL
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
}`,qx=`#define NORMAL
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
}`,Kx=`#define PHONG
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
}`,Zx=`#define PHONG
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
}`,Jx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,jx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,tv=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,tn={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Pg,alphatest_fragment:Lg,alphatest_pars_fragment:Dg,aomap_fragment:Ig,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Og,begin_vertex:Fg,beginnormal_vertex:Bg,bsdfs:kg,iridescence_fragment:zg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:Yg,color_pars_fragment:qg,color_pars_vertex:Kg,color_vertex:Zg,common:Jg,defaultnormal_vertex:$g,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:t_,emissivemap_pars_fragment:e_,colorspace_fragment:n_,colorspace_pars_fragment:i_,envmap_fragment:s_,envmap_common_pars_fragment:r_,envmap_pars_fragment:o_,envmap_pars_vertex:a_,envmap_physical_pars_fragment:x_,envmap_vertex:l_,fog_vertex:c_,fog_pars_vertex:h_,fog_fragment:u_,fog_pars_fragment:d_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:__,lights_toon_fragment:v_,lights_toon_pars_fragment:M_,lights_phong_fragment:y_,lights_phong_pars_fragment:S_,lights_physical_fragment:b_,lights_physical_pars_fragment:w_,lights_fragment_begin:T_,lights_fragment_maps:E_,lights_fragment_end:A_,lightprobes_pars_fragment:R_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:D_,map_fragment:I_,map_pars_fragment:N_,map_particle_fragment:U_,map_particle_pars_fragment:O_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:B_,morphinstance_vertex:k_,morphcolor_vertex:z_,morphnormal_vertex:H_,morphtarget_pars_vertex:G_,morphtarget_vertex:V_,normal_fragment_begin:W_,normal_fragment_maps:X_,normal_pars_fragment:Y_,normal_pars_vertex:q_,normal_vertex:K_,normalmap_pars_fragment:Z_,clearcoat_normal_fragment_begin:J_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:j_,iridescence_pars_fragment:Q_,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:_x,tonemapping_fragment:xx,tonemapping_pars_fragment:vx,transmission_fragment:Mx,transmission_pars_fragment:yx,uv_pars_fragment:Sx,uv_pars_vertex:bx,uv_vertex:wx,worldpos_vertex:Tx,background_vert:Ex,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Lx,depth_vert:Dx,depth_frag:Ix,distance_vert:Nx,distance_frag:Ux,equirect_vert:Ox,equirect_frag:Fx,linedashed_vert:Bx,linedashed_frag:kx,meshbasic_vert:zx,meshbasic_frag:Hx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:Yx,meshnormal_frag:qx,meshphong_vert:Kx,meshphong_frag:Zx,meshphysical_vert:Jx,meshphysical_frag:$x,meshtoon_vert:jx,meshtoon_frag:Qx,points_vert:tv,points_frag:ev,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},fe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ki={basic:{uniforms:ri([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:ri([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:ri([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:ri([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:ri([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Me(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:ri([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:ri([fe.points,fe.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:ri([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:ri([fe.common,fe.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:ri([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:ri([fe.sprite,fe.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distance:{uniforms:ri([fe.common,fe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distance_vert,fragmentShader:tn.distance_frag},shadow:{uniforms:ri([fe.lights,fe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};ki.physical={uniforms:ri([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};const ua={r:0,b:0,g:0},ov=new Ue,$f=new Ye;$f.set(-1,0,0,0,1,0,0,0,1);function av(s,t,e,n,i,r){const o=new Me(0);let a=i===!0?0:1,l,c,h=null,d=0,f=null;function u(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){const S=y.backgroundBlurriness>0;T=t.get(T,S)}return T}function p(y){let T=!1;const S=u(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),T=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,T){const S=u(T);S&&S.isCubeTexture?(c===void 0&&(c=new ze(new It(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Ar(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,R,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($f),c.material.toneMapped=sn.getTransfer(S.colorSpace)!==pn,(h!==S||d!==S.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ze(new cn(2,2),new ai({name:"BackgroundMaterial",uniforms:Ar(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=sn.getTransfer(S.colorSpace)!==pn,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(ua,zf(s)),e.buffers.color.setClear(ua.r,ua.g,ua.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:v,dispose:g}}function lv(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(K,nt,tt,I,st){let ot=!1;const Q=d(K,I,tt,nt);r!==Q&&(r=Q,c(r.object)),ot=u(K,I,tt,st),ot&&p(K,I,tt,st),st!==null&&t.update(st,s.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,S(K,nt,tt,I),st!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function l(){return s.createVertexArray()}function c(K){return s.bindVertexArray(K)}function h(K){return s.deleteVertexArray(K)}function d(K,nt,tt,I){const st=I.wireframe===!0;let ot=n[nt.id];ot===void 0&&(ot={},n[nt.id]=ot);const Q=K.isInstancedMesh===!0?K.id:0;let vt=ot[Q];vt===void 0&&(vt={},ot[Q]=vt);let rt=vt[tt.id];rt===void 0&&(rt={},vt[tt.id]=rt);let W=rt[st];return W===void 0&&(W=f(l()),rt[st]=W),W}function f(K){const nt=[],tt=[],I=[];for(let st=0;st<e;st++)nt[st]=0,tt[st]=0,I[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:tt,attributeDivisors:I,object:K,attributes:{},index:null}}function u(K,nt,tt,I){const st=r.attributes,ot=nt.attributes;let Q=0;const vt=tt.getAttributes();for(const rt in vt)if(vt[rt].location>=0){const _t=st[rt];let kt=ot[rt];if(kt===void 0&&(rt==="instanceMatrix"&&K.instanceMatrix&&(kt=K.instanceMatrix),rt==="instanceColor"&&K.instanceColor&&(kt=K.instanceColor)),_t===void 0||_t.attribute!==kt||kt&&_t.data!==kt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==I}function p(K,nt,tt,I){const st={},ot=nt.attributes;let Q=0;const vt=tt.getAttributes();for(const rt in vt)if(vt[rt].location>=0){let _t=ot[rt];_t===void 0&&(rt==="instanceMatrix"&&K.instanceMatrix&&(_t=K.instanceMatrix),rt==="instanceColor"&&K.instanceColor&&(_t=K.instanceColor));const kt={};kt.attribute=_t,_t&&_t.data&&(kt.data=_t.data),st[rt]=kt,Q++}r.attributes=st,r.attributesNum=Q,r.index=I}function v(){const K=r.newAttributes;for(let nt=0,tt=K.length;nt<tt;nt++)K[nt]=0}function m(K){g(K,0)}function g(K,nt){const tt=r.newAttributes,I=r.enabledAttributes,st=r.attributeDivisors;tt[K]=1,I[K]===0&&(s.enableVertexAttribArray(K),I[K]=1),st[K]!==nt&&(s.vertexAttribDivisor(K,nt),st[K]=nt)}function y(){const K=r.newAttributes,nt=r.enabledAttributes;for(let tt=0,I=nt.length;tt<I;tt++)nt[tt]!==K[tt]&&(s.disableVertexAttribArray(tt),nt[tt]=0)}function T(K,nt,tt,I,st,ot,Q){Q===!0?s.vertexAttribIPointer(K,nt,tt,st,ot):s.vertexAttribPointer(K,nt,tt,I,st,ot)}function S(K,nt,tt,I){v();const st=I.attributes,ot=tt.getAttributes(),Q=nt.defaultAttributeValues;for(const vt in ot){const rt=ot[vt];if(rt.location>=0){let W=st[vt];if(W===void 0&&(vt==="instanceMatrix"&&K.instanceMatrix&&(W=K.instanceMatrix),vt==="instanceColor"&&K.instanceColor&&(W=K.instanceColor)),W!==void 0){const _t=W.normalized,kt=W.itemSize,oe=t.get(W);if(oe===void 0)continue;const bt=oe.buffer,Ht=oe.type,$t=oe.bytesPerElement,ue=Ht===s.INT||Ht===s.UNSIGNED_INT||W.gpuType===dh;if(W.isInterleavedBufferAttribute){const qt=W.data,ne=qt.isInterleavedBuffer===!0?qt.stride:qt.itemSize,Oe=W.offset;if(qt.isInstancedInterleavedBuffer||qt.isInstancedBufferAttribute){for(let pe=0;pe<rt.locationSize;pe++)g(rt.location+pe,qt.meshPerAttribute);K.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=qt.meshPerAttribute*qt.count)}else for(let pe=0;pe<rt.locationSize;pe++)m(rt.location+pe);s.bindBuffer(s.ARRAY_BUFFER,bt);for(let pe=0;pe<rt.locationSize;pe++)T(rt.location+pe,kt/rt.locationSize,Ht,_t,ne*$t,(Oe+kt/rt.locationSize*pe)*$t,ue)}else{if(W.isInstancedBufferAttribute){for(let qt=0;qt<rt.locationSize;qt++)g(rt.location+qt,W.meshPerAttribute);K.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let qt=0;qt<rt.locationSize;qt++)m(rt.location+qt);s.bindBuffer(s.ARRAY_BUFFER,bt);for(let qt=0;qt<rt.locationSize;qt++)T(rt.location+qt,kt/rt.locationSize,Ht,_t,kt*$t,kt/rt.locationSize*qt*$t,ue)}}else if(Q!==void 0){const _t=Q[vt];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(rt.location,_t);break;case 3:s.vertexAttrib3fv(rt.location,_t);break;case 4:s.vertexAttrib4fv(rt.location,_t);break;default:s.vertexAttrib1fv(rt.location,_t)}}}}y()}function L(){z();for(const K in n){const nt=n[K];for(const tt in nt){const I=nt[tt];for(const st in I){const ot=I[st];for(const Q in ot)h(ot[Q].object),delete ot[Q];delete I[st]}}delete n[K]}}function R(K){if(n[K.id]===void 0)return;const nt=n[K.id];for(const tt in nt){const I=nt[tt];for(const st in I){const ot=I[st];for(const Q in ot)h(ot[Q].object),delete ot[Q];delete I[st]}}delete n[K.id]}function M(K){for(const nt in n){const tt=n[nt];for(const I in tt){const st=tt[I];if(st[K.id]===void 0)continue;const ot=st[K.id];for(const Q in ot)h(ot[Q].object),delete ot[Q];delete st[K.id]}}}function b(K){for(const nt in n){const tt=n[nt],I=K.isInstancedMesh===!0?K.id:0,st=tt[I];if(st!==void 0){for(const ot in st){const Q=st[ot];for(const vt in Q)h(Q[vt].object),delete Q[vt];delete st[ot]}delete tt[I],Object.keys(tt).length===0&&delete n[nt]}}}function z(){O(),o=!0,r!==i&&(r=i,c(r.object))}function O(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:z,resetDefaultState:O,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function cv(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==Pi&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const b=M===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==fi&&M!==bi&&!b&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=s.getParameter(s.MAX_SAMPLES),R=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:L,samples:R}}function uv(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new hs,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,T=y*4;let S=g.clippingState||null;l.value=S,S=h(p,f,T,u);for(let L=0;L!==T;++L)S[L]=e[L];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=u+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=u;T!==v;++T,S+=4)o.copy(d[T]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class Fh extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Af(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new It(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:Fs});r.uniforms.tEquirect.value=e;const o=new ze(i,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=qn),new Yc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const ld=256,dv=3,fv=20,jf=256,Qf=16,pv=3,mv=new V,gv=new Me;class Wa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yc(1,10,null),this._boxMesh=new ze(new It(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=mv}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(gv));const m=new Yc(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ld,xf(t))}_fromTexture(t,e){t.mapping===Sr||t.mapping===_o?this._setSize(t.image.length===0?ld:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=cd(t,!1,!1),n=Math.log2(t)-dv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Sr||t.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_v(),this._integrationMaterial=xv());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qf);for(let o=0;o<=n;o++){const a=Wa.lodToRoughness(o,n);if(o>n-pv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(jf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vv());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function cd(s,t,e){return new Fh(s,{minFilter:Gi,generateMipmaps:t,type:Qn,colorSpace:mi,depthBuffer:e})}function No(s,t,e){return new ai({name:s,uniforms:t,vertexShader:tn.cube_vert,fragmentShader:e,side:jn,blending:Fs,depthTest:!1,depthWrite:!1})}function _v(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function xv(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function vv(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fv}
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
	`)}function hd(){return No("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ud(){return No("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===ll||u===cl)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Fh(p.height);return v.fromEquirectangularTexture(s,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,p=u===ll||u===cl,v=u===Sr||u===_o;if(p||v){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Wa(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Wa(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===ll?f.mapping=Sr:u===cl&&(f.mapping=_o),f}function l(f){let u=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&u++;return u===p}function c(f){const u=f.target;u.removeEventListener("dispose",c);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){const u=f.target;u.removeEventListener("dispose",h);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function yv(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&vr("WebGLRenderer: "+n+" extension not supported."),i}}}function Sv(s,t,e,n){const i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)t.update(v[m],s.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=v!==null?v.array.length:m.array.length/3-1,T=m.count>=65535?Sf:yf,S=new T(Math.ceil(y/3)*6,1),L=S.array;if(v!==null){const M=v.array;g=v.version;for(let b=0,z=0;b<y;b+=3){const O=M[b+0],K=M[b+1],nt=M[b+2];L[z++]=O,L[z++]=K,L[z++]=K,L[z++]=nt,L[z++]=nt,L[z++]=O}}else{g=m.version;for(let M=0,b=0;M<y;M+=3){const z=M+0,O=M+1,K=M+2;L[b++]=z,L[b++]=O,L[b++]=O,L[b++]=K,L[b++]=K,L[b++]=z}}S.version=g;const R=r.get(p);R&&t.remove(R),r.set(p,S)}function f(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(const p in i){const v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function bv(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let v=0;for(let m=0;m<u;m++)v+=f[m];e.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tv(s,t,e){const n=new WeakMap,i=new gn;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let z=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();const u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let T=0;u===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let S=a.attributes.position.count*T,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const R=new Float32Array(S*L*4*d),M=new vf(R,S,L,d);M.type=bi,M.needsUpdate=!0;const b=T*4;for(let O=0;O<d;O++){const K=m[O],nt=g[O],tt=y[O],I=S*L*4*O;for(let st=0;st<K.count;st++){const ot=st*b;u===!0&&(i.fromBufferAttribute(K,st),R[I+ot+0]=i.x,R[I+ot+1]=i.y,R[I+ot+2]=i.z,R[I+ot+3]=0),p===!0&&(i.fromBufferAttribute(nt,st),R[I+ot+4]=i.x,R[I+ot+5]=i.y,R[I+ot+6]=i.z,R[I+ot+7]=0),v===!0&&(i.fromBufferAttribute(tt,st),R[I+ot+8]=i.x,R[I+ot+9]=i.y,R[I+ot+10]=i.z,R[I+ot+11]=tt.itemSize===4?i.w:1)}}f={count:d,texture:M,size:new Nt(S,L)},n.set(a,f),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];const p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ev(s,t,e,n,i){let r=new WeakMap;function o(c){const h=i.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const Av={[oh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[Za]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function Rv(s,t,e,n,i,r){const o=new ti(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new fn;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));const d=new Hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ze(h,d),u=new el(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,y=null,T=[],S=!1;this.setSize=function(L,R){o.setSize(L,R),a!==null&&a.setSize(L,R),l!==null&&l.setSize(L,R);for(let M=0;M<T.length;M++){const b=T[M];b.setSize&&b.setSize(L,R)}},this.setEffects=function(L){T=L,S=T.length>0&&T[0].isRenderPass===!0;const R=o.width,M=o.height;T.length>0&&a===null&&(a=new ti(R,M,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new ti(R,M,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));const b=i===!0&&T.some(z=>z.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new ks(R,M),r===!0&&(c.format=As,c.type=br)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let z=0;z<T.length;z++){const O=T[z];O.setSize&&O.setSize(R,M),b&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(L,R){if(m||L.toneMapping===ps&&T.length===0)return!1;if(y=R,R!==null){const M=R.width,b=R.height;(o.width!==M||o.height!==b)&&this.setSize(M,b)}return S===!1&&L.setRenderTarget(o),g=L.toneMapping,L.toneMapping=ps,!0},this.hasRenderPass=function(){return S},this.end=function(L,R){L.toneMapping=g,m=!0;let M=o,b=a;for(let z=0;z<T.length;z++){const O=T[z];O.enabled!==!1&&(O.render(L,b,M,R),O.needsSwap!==!1&&(M=b,b=b===a?l:a))}if(p!==L.outputColorSpace||v!==L.toneMapping){p=L.outputColorSpace,v=L.toneMapping,d.defines={},sn.getTransfer(p)===pn&&(d.defines.SRGB_TRANSFER="");const z=Av[v];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,L.setRenderTarget(y),L.render(f,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const tp=new Bn,ep=new ks(1,1),np=new Rf(1),ip=new vf,sp=new O0,rp=new Af,dd=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function Ur(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=dd[i];if(r===void 0&&(r=new Float32Array(i),dd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function kn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function zn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function nl(s,t){let e=fd[t];e===void 0&&(e=new Int32Array(t),fd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Cv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Pv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;s.uniform2fv(this.addr,t),zn(e,t)}}function Lv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;s.uniform3fv(this.addr,t),zn(e,t)}}function Dv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;s.uniform4fv(this.addr,t),zn(e,t)}}function Iv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;gd.set(n),s.uniformMatrix2fv(this.addr,!1,gd),zn(e,n)}}function Nv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;md.set(n),s.uniformMatrix3fv(this.addr,!1,md),zn(e,n)}}function Uv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;pd.set(n),s.uniformMatrix4fv(this.addr,!1,pd),zn(e,n)}}function Ov(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;s.uniform2iv(this.addr,t),zn(e,t)}}function Bv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;s.uniform3iv(this.addr,t),zn(e,t)}}function kv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;s.uniform4iv(this.addr,t),zn(e,t)}}function zv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;s.uniform2uiv(this.addr,t),zn(e,t)}}function Gv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;s.uniform3uiv(this.addr,t),zn(e,t)}}function Vv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;s.uniform4uiv(this.addr,t),zn(e,t)}}function il(s){return s.version===0&&(s.compareFunction=mf,s.needsUpdate=!0),s}function Wv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=il(ep):r=tp,e.setTexture2D(t||r,i)}function Xv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||sp,i)}function Yv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=il(np):r=rp,e.setTextureCube(t||r,i)}function qv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ip,i)}function Kv(s){switch(s){case 5126:return Cv;case 35664:return Pv;case 35665:return Lv;case 35666:return Dv;case 35674:return Iv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Ov;case 35667:case 35671:return Fv;case 35668:case 35672:return Bv;case 35669:case 35673:return kv;case 5125:return zv;case 36294:return Hv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return qv}}function Zv(s,t){s.uniform1fv(this.addr,t)}function Jv(s,t){const e=Ur(t,this.size,2);s.uniform2fv(this.addr,e)}function $v(s,t){const e=Ur(t,this.size,3);s.uniform3fv(this.addr,e)}function jv(s,t){const e=Ur(t,this.size,4);s.uniform4fv(this.addr,e)}function Qv(s,t){const e=Ur(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function tM(s,t){const e=Ur(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function eM(s,t){const e=Ur(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function nM(s,t){s.uniform1iv(this.addr,t)}function iM(s,t){s.uniform2iv(this.addr,t)}function sM(s,t){s.uniform3iv(this.addr,t)}function rM(s,t){s.uniform4iv(this.addr,t)}function oM(s,t){s.uniform1uiv(this.addr,t)}function aM(s,t){s.uniform2uiv(this.addr,t)}function lM(s,t){s.uniform3uiv(this.addr,t)}function cM(s,t){s.uniform4uiv(this.addr,t)}function hM(s,t,e){const n=this.cache,i=t.length,r=nl(e,i);kn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=il(ep):o=tp;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function uM(s,t,e){const n=this.cache,i=t.length,r=nl(e,i);kn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||sp,r[o])}function dM(s,t,e){const n=this.cache,i=t.length,r=nl(e,i);kn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=il(np):o=rp;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function fM(s,t,e){const n=this.cache,i=t.length,r=nl(e,i);kn(n,r)||(s.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ip,r[o])}function pM(s){switch(s){case 5126:return Zv;case 35664:return Jv;case 35665:return $v;case 35666:return jv;case 35674:return Qv;case 35675:return tM;case 35676:return eM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return rM;case 5125:return oM;case 36294:return aM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return fM}}class mM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kv(e.type)}}class gM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pM(e.type)}}class _M{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Hl=/(\w+)(\])?(\[|\.)?/g;function _d(s,t){s.seq.push(t),s.map[t.id]=t}function xM(s,t,e){const n=s.name,i=n.length;for(Hl.lastIndex=0;;){const r=Hl.exec(n),o=Hl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){_d(e,c===void 0?new mM(a,s,t):new gM(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new _M(a),_d(e,d)),e=d}}}class Ea{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);xM(a,l,this)}const i=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function xd(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const vM=37297;let MM=0;function yM(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const vd=new Ye;function SM(s){sn._getMatrix(vd,sn.workingColorSpace,s);const t=`mat3( ${vd.elements.map(e=>e.toFixed(4))} )`;switch(sn.getTransfer(s)){case Ua:return[t,"LinearTransferOETF"];case pn:return[t,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Md(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+yM(s.getShaderSource(t),a)}else return r}function bM(s,t){const e=SM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const wM={[oh]:"Linear",[ah]:"Reinhard",[lh]:"Cineon",[Za]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function TM(s,t){const e=wM[t];return e===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const da=new V;function EM(){sn.getLuminanceCoefficients(da);const s=da.x.toFixed(4),t=da.y.toFixed(4),e=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function RM(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function CM(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function so(s){return s!==""}function yd(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const PM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(s){return s.replace(PM,LM)}function LM(s,t){const e=tn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kc(e)}const DM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(s){return s.replace(DM,IM)}function IM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wd(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const NM={[ao]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function UM(s){return NM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const OM={[_o]:"ENVMAP_MODE_REFRACTION"};function FM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":OM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const BM={[nf]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};function kM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":BM[s.combine]||"ENVMAP_BLENDING_NONE"}function zM(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=UM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=FM(e),d=kM(e),f=AM(e),u=RM(r),p=i.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(so).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(so).join(`
`),m.length>0&&(m+=`
`)):(v=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),m=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?tn.tonemapping_pars_fragment:"",e.toneMapping!==ps?TM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,bM("linearToOutputTexel",e.outputColorSpace),EM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),o=Kc(o),o=yd(o,e),o=Sd(o,e),a=Kc(a),a=yd(a,e),a=Sd(a,e),o=bd(o),a=bd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+v+o,T=g+m+a,S=xd(i,i.VERTEX_SHADER,y),L=xd(i,i.FRAGMENT_SHADER,T);i.attachShader(p,S),i.attachShader(p,L),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function R(O){if(s.debug.checkShaderErrors){const K=i.getProgramInfoLog(p)||"",nt=i.getShaderInfoLog(S)||"",tt=i.getShaderInfoLog(L)||"",I=K.trim(),st=nt.trim(),ot=tt.trim();let Q=!0,vt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,L);else{const rt=Md(i,S,"vertex"),W=Md(i,L,"fragment");ke("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+I+`
`+rt+`
`+W)}else I!==""?Ce("WebGLProgram: Program Info Log:",I):(st===""||ot==="")&&(vt=!1);vt&&(O.diagnostics={runnable:Q,programLog:I,vertexShader:{log:st,prefix:v},fragmentShader:{log:ot,prefix:m}})}i.deleteShader(S),i.deleteShader(L),M=new Ea(i,p),b=CM(i,p)}let M;this.getUniforms=function(){return M===void 0&&R(this),M};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(p,vM)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=MM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=L,this}let HM=0;class GM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new VM(t),e.set(t,n)),n}}class VM{constructor(t){this.id=HM++,this.code=t,this.usedTimes=0}}function WM(s){return s===Bs||s===Da||s===Ia}function XM(s,t,e,n,i,r){const o=new bh,a=new GM,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,z,O,K,nt){const tt=O.fog,I=K.geometry,st=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,ot=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Q=t.get(M.envMap||st,ot),vt=f[M.type];let rt=n.precision;M.precision!==null&&(rt=n.getMaxPrecision(M.precision),rt!==M.precision&&Ce("WebGLProgram.getParameters:",M.precision,"not supported, using",rt,"instead."));const W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,_t=W!==void 0?W.length:0;let kt=0;I.morphAttributes.position!==void 0&&(kt=1),I.morphAttributes.normal!==void 0&&(kt=2),I.morphAttributes.color!==void 0&&(kt=3);let oe,bt,Ht,$t;if(vt){const U=ki[vt];oe=U.vertexShader,bt=U.fragmentShader}else{oe=M.vertexShader,bt=M.fragmentShader;const U=a.getVertexShaderStage(M),at=a.getFragmentShaderStage(M);a.update(M,U,at),Ht=U.id,$t=at.id}const ue=s.getRenderTarget(),qt=s.state.buffers.depth.getReversed(),ne=K.isInstancedMesh===!0,Oe=K.isBatchedMesh===!0,pe=!!M.map,xe=!!M.matcap,Te=!!Q,Rt=Te&&Q.isPMREMTexture===!0,Kt=!!M.aoMap,Zt=!!M.lightMap,ie=!!M.bumpMap&&M.wireframe===!1,Dt=!!M.normalMap,Ae=!!M.displacementMap,Xt=!!M.emissiveMap,Fe=!!M.metalnessMap,re=!!M.roughnessMap,ye=M.anisotropy>0,B=M.clearcoat>0,Qt=M.diffuseRoughness>0,Gt=M.dispersion>0,gt=M.retroreflectivity>0,yt=M.iridescence>0,ee=M.sheen>0,mt=M.transmission>0,Vt=ye&&!!M.anisotropyMap,C=B&&!!M.clearcoatMap,w=B&&!!M.clearcoatNormalMap,k=B&&!!M.clearcoatRoughnessMap,wt=Qt&&!!M.diffuseRoughnessMap,it=yt&&!!M.iridescenceMap,pt=yt&&!!M.iridescenceThicknessMap,Ct=ee&&!!M.sheenColorMap,dt=ee&&!!M.sheenRoughnessMap,St=!!M.specularMap,Ut=!!M.specularColorMap,q=!!M.specularIntensityMap,Tt=mt&&!!M.transmissionMap,ut=mt&&!!M.thicknessMap,Wt=!!M.gradientMap,et=!!M.alphaMap,Z=M.alphaTest>0,ht=!!M.alphaHash,Lt=!!M.extensions;let x=ps;M.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(x=s.toneMapping);const H=Rt?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,J={shaderID:vt,shaderType:M.type,shaderName:M.name,vertexShader:oe,fragmentShader:bt,defines:M.defines,customVertexShaderID:Ht,customFragmentShaderID:$t,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:rt,batching:Oe,batchingColor:Oe&&K._colorsTexture!==null,instancing:ne,instancingColor:ne&&K.instanceColor!==null,instancingMorph:ne&&K.morphTexture!==null,outputColorSpace:ue===null?s.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:sn.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:pe,matcap:xe,envMap:Te,envMapMode:Te&&Q.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?H.length-1:null,envMapSize:Rt?H[0].width:null,aoMap:Kt,lightMap:Zt,bumpMap:ie,normalMap:Dt,displacementMap:Ae,emissiveMap:Xt,normalMapObjectSpace:Dt&&M.normalMapType===s0,normalMapTangentSpace:Dt&&M.normalMapType===yo,packedNormalMap:Dt&&M.normalMapType===yo&&WM(M.normalMap.format),metalnessMap:Fe,roughnessMap:re,anisotropy:ye,anisotropyMap:Vt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:k,diffuseRoughness:Qt,diffuseRoughnessMap:wt,dispersion:Gt,retroreflection:gt,iridescence:yt,iridescenceMap:it,iridescenceThicknessMap:pt,sheen:ee,sheenColorMap:Ct,sheenRoughnessMap:dt,specularMap:St,specularColorMap:Ut,specularIntensityMap:q,transmission:mt,transmissionMap:Tt,thicknessMap:ut,gradientMap:Wt,opaque:M.transparent===!1&&M.blending===xr&&M.alphaToCoverage===!1,alphaMap:et,alphaTest:Z,alphaHash:ht,combine:M.combine,mapUv:pe&&u(M.map.channel),aoMapUv:Kt&&u(M.aoMap.channel),lightMapUv:Zt&&u(M.lightMap.channel),bumpMapUv:ie&&u(M.bumpMap.channel),normalMapUv:Dt&&u(M.normalMap.channel),displacementMapUv:Ae&&u(M.displacementMap.channel),emissiveMapUv:Xt&&u(M.emissiveMap.channel),metalnessMapUv:Fe&&u(M.metalnessMap.channel),roughnessMapUv:re&&u(M.roughnessMap.channel),anisotropyMapUv:Vt&&u(M.anisotropyMap.channel),clearcoatMapUv:C&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:dt&&u(M.sheenRoughnessMap.channel),specularMapUv:St&&u(M.specularMap.channel),specularColorMapUv:Ut&&u(M.specularColorMap.channel),specularIntensityMapUv:q&&u(M.specularIntensityMap.channel),transmissionMapUv:Tt&&u(M.transmissionMap.channel),thicknessMapUv:ut&&u(M.thicknessMap.channel),alphaMapUv:et&&u(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Dt||ye),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!I.attributes.uv&&(pe||et),fog:!!tt,useFog:M.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&Dt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:qt,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:kt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:nt.filter(U=>U.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:x,decodeVideoTexture:pe&&M.map.isVideoTexture===!0&&sn.getTransfer(M.map.colorSpace)===pn,decodeVideoTextureEmissive:Xt&&M.emissiveMap.isVideoTexture===!0&&sn.getTransfer(M.emissiveMap.colorSpace)===pn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Sn,flipSided:M.side===jn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Lt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&M.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return J.vertexUv1s=l.has(1),J.vertexUv2s=l.has(2),J.vertexUv3s=l.has(3),l.clear(),J}function v(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const z in M.defines)b.push(z),b.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(m(b,M),g(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){const b=f[M.type];let z;if(b){const O=ki[b];z=Lo.clone(O.uniforms)}else z=M.uniforms;return z}function T(M,b){let z=h.get(b);return z!==void 0?++z.usedTimes:(z=new zM(s,b,M,i),c.push(z),h.set(b,z)),z}function S(M){if(--M.usedTimes===0){const b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function L(M){a.remove(M)}function R(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:L,programs:c,dispose:R}}function YM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function qM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Td(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ed(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,v,m,g){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},s[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=p,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,u,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);const T=a(f,u,p,v,m,g);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):e.push(T)}function c(f,u,p,v,m,g){const y=a(f,u,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||qM),n.length>1&&n.sort(u||Td),i.length>1&&i.sort(u||Td)}function d(){for(let f=t,u=s.length;f<u;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function KM(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Ed,s.set(n,[o])):i>=r.length?(o=new Ed,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ZM(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Me};break;case"SpotLight":e={position:new V,direction:new V,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function JM(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let $M=0;function jM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function QM(s){const t=new ZM,e=JM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);const i=new V,r=new Ue,o=new Ue;function a(c){let h=0,d=0,f=0;for(let nt=0;nt<9;nt++)n.probe[nt].set(0,0,0);let u=0,p=0,v=0,m=0,g=0,y=0,T=0,S=0,L=0,R=0,M=0,b=0,z=0,O=0;c.sort(jM);for(let nt=0,tt=c.length;nt<tt;nt++){const I=c[nt],st=I.color,ot=I.intensity,Q=I.distance;let vt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Bs?vt=I.shadow.map.texture:vt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=st.r*ot,d+=st.g*ot,f+=st.b*ot;else if(I.isLightProbe){for(let rt=0;rt<9;rt++)n.probe[rt].addScaledVector(I.sh.coefficients[rt],ot);O++}else if(I.isSunLight){const rt=t.get(I);if(rt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,_t=e.get(I);_t.shadowIntensity=W.intensity,_t.shadowBias=W.bias,_t.shadowNormalBias=W.normalBias,_t.shadowRadius=W.radius,_t.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=_t,n.sunShadowMap[p]=vt;const kt=W.getViewportCount();for(let oe=0;oe<kt;oe++)n.sunShadowMatrix[v+oe]=W.getMatrix(oe),n.sunShadowCascade[v+oe]=W._cascadeData[oe];v+=kt,p++}n.sun[u]=rt,u++}else if(I.isDirectionalLight){const rt=t.get(I);if(rt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,_t=e.get(I);_t.shadowIntensity=W.intensity,_t.shadowBias=W.bias,_t.shadowNormalBias=W.normalBias,_t.shadowRadius=W.radius,_t.shadowMapSize=W.mapSize,n.directionalShadow[m]=_t,n.directionalShadowMap[m]=vt,n.directionalShadowMatrix[m]=I.shadow.matrix,L++}n.directional[m]=rt,m++}else if(I.isSpotLight){const rt=t.get(I);rt.position.setFromMatrixPosition(I.matrixWorld),rt.color.copy(st).multiplyScalar(ot),rt.distance=Q,rt.coneCos=Math.cos(I.angle),rt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),rt.decay=I.decay,n.spot[y]=rt;const W=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,W.updateMatrices(I),I.castShadow&&z++),n.spotLightMatrix[y]=W.matrix,I.castShadow){const _t=e.get(I);_t.shadowIntensity=W.intensity,_t.shadowBias=W.bias,_t.shadowNormalBias=W.normalBias,_t.shadowRadius=W.radius,_t.shadowMapSize=W.mapSize,n.spotShadow[y]=_t,n.spotShadowMap[y]=vt,M++}y++}else if(I.isRectAreaLight){const rt=t.get(I);rt.color.copy(st).multiplyScalar(ot),rt.halfWidth.set(I.width*.5,0,0),rt.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=rt,T++}else if(I.isPointLight){const rt=t.get(I);if(rt.color.copy(I.color).multiplyScalar(I.intensity),rt.distance=I.distance,rt.decay=I.decay,I.castShadow){const W=I.shadow,_t=e.get(I);_t.shadowIntensity=W.intensity,_t.shadowBias=W.bias,_t.shadowNormalBias=W.normalBias,_t.shadowRadius=W.radius,_t.shadowMapSize=W.mapSize,_t.shadowCameraNear=W.camera.near,_t.shadowCameraFar=W.camera.far,n.pointShadow[g]=_t,n.pointShadowMap[g]=vt,n.pointShadowMatrix[g]=I.shadow.matrix,R++}n.point[g]=rt,g++}else if(I.isHemisphereLight){const rt=t.get(I);rt.skyColor.copy(I.color).multiplyScalar(ot),rt.groundColor.copy(I.groundColor).multiplyScalar(ot),n.hemi[S]=rt,S++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const K=n.hash;(K.sunLength!==u||K.directionalLength!==m||K.pointLength!==g||K.spotLength!==y||K.rectAreaLength!==T||K.hemiLength!==S||K.numSunShadows!==p||K.numDirectionalShadows!==L||K.numPointShadows!==R||K.numSpotShadows!==M||K.numSpotMaps!==b||K.numLightProbes!==O)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-z,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=O,K.sunLength=u,K.directionalLength=m,K.pointLength=g,K.spotLength=y,K.rectAreaLength=T,K.hemiLength=S,K.numSunShadows=p,K.numDirectionalShadows=L,K.numPointShadows=R,K.numSpotShadows=M,K.numSpotMaps=b,K.numLightProbes=O,n.version=$M++)}function l(c,h){let d=0,f=0,u=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){const S=c[y];if(S.isSunLight){const L=n.sun[d];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(g),d++}else if(S.isDirectionalLight){const L=n.directional[f];L.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(i),L.direction.transformDirection(g),f++}else if(S.isSpotLight){const L=n.spot[p];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(i),L.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const L=n.rectArea[v];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const L=n.point[u];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){const L=n.hemi[m];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Ad(s){const t=new QM(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ty(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Ad(s),t.set(i,[a])):r>=o.length?(a=new Ad(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ny=`uniform sampler2D shadow_pass;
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
}`,iy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],sy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Rd=new Ue,Zr=new V,Gl=new V;function ry(s,t,e){let n=new Eo;const i=new Nt,r=new Nt,o=new gn,a=new Hm,l=new Gm,c={},h=e.maxTextureSize,d={[Rs]:jn,[jn]:Rs,[Sn]:Sn},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:ey,fragmentShader:ny}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new fn;p.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ze(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let g=this.type;this.render=function(R,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===Pp&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);const z=s.getRenderTarget(),O=s.getActiveCubeFace(),K=s.getActiveMipmapLevel(),nt=s.state;nt.setBlending(Fs),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const tt=g!==this.type;tt&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(st=>st.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,st=R.length;I<st;I++){const ot=R[I],Q=ot.shadow;if(Q===void 0){Ce("WebGLShadowMap:",ot,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);const vt=Q.getFrameExtents();i.multiply(vt),r.copy(Q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/vt.x),i.x=r.x*vt.x,Q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/vt.y),i.y=r.y*vt.y,Q.mapSize.y=r.y));const rt=s.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=rt,Q.map===null||tt===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Qr){if(ot.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new ti(i.x,i.y,{format:Bs,type:Qn,minFilter:qn,magFilter:qn,generateMipmaps:!1}),Q.map.texture.name=ot.name+".shadowMap",Q.map.depthTexture=new ks(i.x,i.y,bi),Q.map.depthTexture.name=ot.name+".shadowMapDepth",Q.map.depthTexture.format=Cs,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Un,Q.map.depthTexture.magFilter=Un}else ot.isPointLight?(Q.map=new Fh(i.x),Q.map.depthTexture=new Rf(i.x,Di)):(Q.map=new ti(i.x,i.y),Q.map.depthTexture=new ks(i.x,i.y,Di)),Q.map.depthTexture.name=ot.name+".shadowMap",Q.map.depthTexture.format=Cs,this.type===ao?(Q.map.depthTexture.compareFunction=rt?pf:ff,Q.map.depthTexture.minFilter=qn,Q.map.depthTexture.magFilter=qn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Un,Q.map.depthTexture.magFilter=Un);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==i.x||Q.map.height!==i.y)&&Q.map.setSize(i.x,i.y);const W=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ot.isPointLight!==!0&&Q.updateMatrices(ot,b);const _t=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:b.layers;for(let kt=0;kt<W;kt++){const oe=Q.getCamera(kt);if(ot.isPointLight){const bt=Q.camera,Ht=Q.matrix,$t=ot.distance||bt.far;$t!==bt.far&&(bt.far=$t,bt.updateProjectionMatrix()),Zr.setFromMatrixPosition(ot.matrixWorld),bt.position.copy(Zr),Gl.copy(bt.position),Gl.add(iy[kt]),bt.up.copy(sy[kt]),bt.lookAt(Gl),bt.updateMatrixWorld(),Ht.makeTranslation(-Zr.x,-Zr.y,-Zr.z),Rd.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Rd,bt.coordinateSystem,bt.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)s.setRenderTarget(Q.map,kt),s.clear();else{kt===0&&(s.setRenderTarget(Q.map),s.clear());const bt=Q.getViewport(kt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),nt.viewport(o)}n=Q.getFrustum(kt),S(M,b,oe,ot,_t,this.type)}Q.isPointLightShadow!==!0&&this.type===Qr&&y(Q,b),Q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(z,O,K)};function y(R,M){const b=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null?R.mapPass=new ti(i.x,i.y,{format:Bs,type:Qn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(M,null,b,f,v,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(M,null,b,u,v,null)}function T(R,M,b,z){let O=null;const K=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(K!==void 0)O=K;else if(O=b.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const nt=O.uuid,tt=M.uuid;let I=c[nt];I===void 0&&(I={},c[nt]=I);let st=I[tt];st===void 0&&(st=O.clone(),I[tt]=st,M.addEventListener("dispose",L)),O=st}if(O.visible=M.visible,O.wireframe=M.wireframe,z===Qr?O.side=M.shadowSide!==null?M.shadowSide:M.side:O.side=M.shadowSide!==null?M.shadowSide:d[M.side],O.alphaMap=M.alphaMap,O.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,O.map=M.map,O.clipShadows=M.clipShadows,O.clippingPlanes=M.clippingPlanes,O.clipIntersection=M.clipIntersection,O.displacementMap=M.displacementMap,O.displacementScale=M.displacementScale,O.displacementBias=M.displacementBias,O.wireframeLinewidth=M.wireframeLinewidth,O.linewidth=M.linewidth,b.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const nt=s.properties.get(O);nt.light=b}return O}function S(R,M,b,z,O,K){if(R.visible===!1)return;if(R.layers.test(O)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&K===Qr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);const I=t.update(R),st=R.material;if(Array.isArray(st)){const ot=I.groups;for(let Q=0,vt=ot.length;Q<vt;Q++){const rt=ot[Q],W=st[rt.materialIndex];if(W&&W.visible){const _t=T(R,W,z,K);R.onBeforeShadow(s,R,M,b,I,_t,rt),s.renderBufferDirect(b,null,I,_t,R,rt),R.onAfterShadow(s,R,M,b,I,_t,rt)}}}else if(st.visible){const ot=T(R,st,z,K);R.onBeforeShadow(s,R,M,b,I,ot,null),s.renderBufferDirect(b,null,I,ot,R,null),R.onAfterShadow(s,R,M,b,I,ot,null)}}const tt=R.children;for(let I=0,st=tt.length;I<st;I++)S(tt[I],M,b,z,O,K)}function L(R){R.target.removeEventListener("dispose",L);for(const b in c){const z=c[b],O=R.target.uuid;O in z&&(z[O].dispose(),delete z[O])}}}function oy(s,t){function e(){let q=!1;const Tt=new gn;let ut=null;const Wt=new gn(0,0,0,0);return{setMask:function(et){ut!==et&&!q&&(s.colorMask(et,et,et,et),ut=et)},setLocked:function(et){q=et},setClear:function(et,Z,ht,Lt,x){x===!0&&(et*=Lt,Z*=Lt,ht*=Lt),Tt.set(et,Z,ht,Lt),Wt.equals(Tt)===!1&&(s.clearColor(et,Z,ht,Lt),Wt.copy(Tt))},reset:function(){q=!1,ut=null,Wt.set(-1,0,0,0)}}}function n(){let q=!1,Tt=!1,ut=null,Wt=null,et=null;return{setReversed:function(Z){if(Tt!==Z){const ht=t.get("EXT_clip_control");Z?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),Tt=Z;const Lt=et;et=null,this.setClear(Lt)}},getReversed:function(){return Tt},setTest:function(Z){Z?qt(s.DEPTH_TEST):ne(s.DEPTH_TEST)},setMask:function(Z){ut!==Z&&!q&&(s.depthMask(Z),ut=Z)},setFunc:function(Z){if(Tt&&(Z=m0[Z]),Wt!==Z){switch(Z){case ic:s.depthFunc(s.NEVER);break;case sc:s.depthFunc(s.ALWAYS);break;case rc:s.depthFunc(s.LESS);break;case go:s.depthFunc(s.LEQUAL);break;case oc:s.depthFunc(s.EQUAL);break;case ac:s.depthFunc(s.GEQUAL);break;case lc:s.depthFunc(s.GREATER);break;case cc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Wt=Z}},setLocked:function(Z){q=Z},setClear:function(Z){et!==Z&&(et=Z,Tt&&(Z=1-Z),s.clearDepth(Z))},reset:function(){q=!1,ut=null,Wt=null,et=null,Tt=!1}}}function i(){let q=!1,Tt=null,ut=null,Wt=null,et=null,Z=null,ht=null,Lt=null,x=null;return{setTest:function(H){q||(H?qt(s.STENCIL_TEST):ne(s.STENCIL_TEST))},setMask:function(H){Tt!==H&&!q&&(s.stencilMask(H),Tt=H)},setFunc:function(H,J,U){(ut!==H||Wt!==J||et!==U)&&(s.stencilFunc(H,J,U),ut=H,Wt=J,et=U)},setOp:function(H,J,U){(Z!==H||ht!==J||Lt!==U)&&(s.stencilOp(H,J,U),Z=H,ht=J,Lt=U)},setLocked:function(H){q=H},setClear:function(H){x!==H&&(s.clearStencil(H),x=H)},reset:function(){q=!1,Tt=null,ut=null,Wt=null,et=null,Z=null,ht=null,Lt=null,x=null}}}const r=new e,o=new n,a=new i;let l={};const c=new WeakMap;let h={},d={},f={},u=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,S=null,L=null,R=null,M=null,b=new Me(0,0,0),z=0,O=!1,K=null,nt=null,tt=null,I=null,st=null;const ot=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,vt=0;const rt=s.getParameter(s.VERSION);rt.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Q=vt>=1):rt.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Q=vt>=2);let W=null,_t={};const kt=s.getParameter(s.SCISSOR_BOX),oe=s.getParameter(s.VIEWPORT),bt=new gn().fromArray(kt),Ht=new gn().fromArray(oe);function $t(q,Tt,ut,Wt){const et=new Uint8Array(4),Z=s.createTexture();s.bindTexture(q,Z),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ht=0;ht<ut;ht++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Tt,0,s.RGBA,1,1,Wt,0,s.RGBA,s.UNSIGNED_BYTE,et):s.texImage2D(Tt+ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,et);return Z}const ue={};ue[s.TEXTURE_2D]=$t(s.TEXTURE_2D,s.TEXTURE_2D,1),ue[s.TEXTURE_CUBE_MAP]=$t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[s.TEXTURE_2D_ARRAY]=$t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ue[s.TEXTURE_3D]=$t(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),qt(s.DEPTH_TEST),o.setFunc(go),ie(!1),Dt(nu),qt(s.CULL_FACE),Kt(Fs);function qt(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function ne(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function Oe(q,Tt){return f[q]!==Tt?(s.bindFramebuffer(q,Tt),f[q]=Tt,q===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Tt),q===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Tt),!0):!1}function pe(q,Tt){let ut=p,Wt=!1;if(q){ut=u.get(Tt),ut===void 0&&(ut=[],u.set(Tt,ut));const et=q.textures;if(ut.length!==et.length||ut[0]!==s.COLOR_ATTACHMENT0){for(let Z=0,ht=et.length;Z<ht;Z++)ut[Z]=s.COLOR_ATTACHMENT0+Z;ut.length=et.length,Wt=!0}}else ut[0]!==s.BACK&&(ut[0]=s.BACK,Wt=!0);Wt&&s.drawBuffers(ut)}function xe(q){return v!==q?(s.useProgram(q),v=q,!0):!1}const Te={[fr]:s.FUNC_ADD,[Dp]:s.FUNC_SUBTRACT,[Ip]:s.FUNC_REVERSE_SUBTRACT};Te[Np]=s.MIN,Te[Up]=s.MAX;const Rt={[Op]:s.ZERO,[Fp]:s.ONE,[Bp]:s.SRC_COLOR,[tf]:s.SRC_ALPHA,[Wp]:s.SRC_ALPHA_SATURATE,[Gp]:s.DST_COLOR,[zp]:s.DST_ALPHA,[kp]:s.ONE_MINUS_SRC_COLOR,[ef]:s.ONE_MINUS_SRC_ALPHA,[Vp]:s.ONE_MINUS_DST_COLOR,[Hp]:s.ONE_MINUS_DST_ALPHA,[Xp]:s.CONSTANT_COLOR,[Yp]:s.ONE_MINUS_CONSTANT_COLOR,[qp]:s.CONSTANT_ALPHA,[Kp]:s.ONE_MINUS_CONSTANT_ALPHA};function Kt(q,Tt,ut,Wt,et,Z,ht,Lt,x,H){if(q===Fs){m===!0&&(ne(s.BLEND),m=!1);return}if(m===!1&&(qt(s.BLEND),m=!0),q!==Lp){if(q!==g||H!==O){if((y!==fr||L!==fr)&&(s.blendEquation(s.FUNC_ADD),y=fr,L=fr),H)switch(q){case xr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFunc(s.ONE,s.ONE);break;case iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case su:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ke("WebGLState: Invalid blending: ",q);break}else switch(q){case xr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case iu:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",q);break}T=null,S=null,R=null,M=null,b.set(0,0,0),z=0,g=q,O=H}return}et=et||Tt,Z=Z||ut,ht=ht||Wt,(Tt!==y||et!==L)&&(s.blendEquationSeparate(Te[Tt],Te[et]),y=Tt,L=et),(ut!==T||Wt!==S||Z!==R||ht!==M)&&(s.blendFuncSeparate(Rt[ut],Rt[Wt],Rt[Z],Rt[ht]),T=ut,S=Wt,R=Z,M=ht),(Lt.equals(b)===!1||x!==z)&&(s.blendColor(Lt.r,Lt.g,Lt.b,x),b.copy(Lt),z=x),g=q,O=!1}function Zt(q,Tt){q.side===Sn?ne(s.CULL_FACE):qt(s.CULL_FACE);let ut=q.side===jn;Tt&&(ut=!ut),ie(ut),q.blending===xr&&q.transparent===!1?Kt(Fs):Kt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);const Wt=q.stencilWrite;a.setTest(Wt),Wt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Xt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?qt(s.SAMPLE_ALPHA_TO_COVERAGE):ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function ie(q){K!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),K=q)}function Dt(q){q!==Rp?(qt(s.CULL_FACE),q!==nt&&(q===nu?s.cullFace(s.BACK):q===Cp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ne(s.CULL_FACE),nt=q}function Ae(q){q!==tt&&(Q&&s.lineWidth(q),tt=q)}function Xt(q,Tt,ut){q?(qt(s.POLYGON_OFFSET_FILL),(I!==Tt||st!==ut)&&(I=Tt,st=ut,o.getReversed()&&(Tt=-Tt,ut=-ut),s.polygonOffset(Tt,ut))):ne(s.POLYGON_OFFSET_FILL)}function Fe(q){q?qt(s.SCISSOR_TEST):ne(s.SCISSOR_TEST)}function re(q){q===void 0&&(q=s.TEXTURE0+ot-1),W!==q&&(s.activeTexture(q),W=q)}function ye(q,Tt,ut){ut===void 0&&(W===null?ut=s.TEXTURE0+ot-1:ut=W);let Wt=_t[ut];Wt===void 0&&(Wt={type:void 0,texture:void 0},_t[ut]=Wt),(Wt.type!==q||Wt.texture!==Tt)&&(W!==ut&&(s.activeTexture(ut),W=ut),s.bindTexture(q,Tt||ue[q]),Wt.type=q,Wt.texture=Tt)}function B(){const q=_t[W];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Qt(){try{s.compressedTexImage2D(...arguments)}catch(q){ke("WebGLState:",q)}}function Gt(){try{s.compressedTexImage3D(...arguments)}catch(q){ke("WebGLState:",q)}}function gt(){try{s.texSubImage2D(...arguments)}catch(q){ke("WebGLState:",q)}}function yt(){try{s.texSubImage3D(...arguments)}catch(q){ke("WebGLState:",q)}}function ee(){try{s.compressedTexSubImage2D(...arguments)}catch(q){ke("WebGLState:",q)}}function mt(){try{s.compressedTexSubImage3D(...arguments)}catch(q){ke("WebGLState:",q)}}function Vt(){try{s.texStorage2D(...arguments)}catch(q){ke("WebGLState:",q)}}function C(){try{s.texStorage3D(...arguments)}catch(q){ke("WebGLState:",q)}}function w(){try{s.texImage2D(...arguments)}catch(q){ke("WebGLState:",q)}}function k(){try{s.texImage3D(...arguments)}catch(q){ke("WebGLState:",q)}}function wt(q){return d[q]!==void 0?d[q]:s.getParameter(q)}function it(q,Tt){d[q]!==Tt&&(s.pixelStorei(q,Tt),d[q]=Tt)}function pt(q){bt.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),bt.copy(q))}function Ct(q){Ht.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),Ht.copy(q))}function dt(q,Tt){let ut=c.get(Tt);ut===void 0&&(ut=new WeakMap,c.set(Tt,ut));let Wt=ut.get(q);Wt===void 0&&(Wt=s.getUniformBlockIndex(Tt,q.name),s.uniformBlockBinding(Tt,Wt,Wt),ut.set(q,Wt))}function St(q,Tt,ut){const et=c.get(Tt).get(q);l[et]!==ut&&(s.bindBufferBase(s.UNIFORM_BUFFER,et,ut),l[et]=ut)}function Ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,_t={},f={},l={},u=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,S=null,L=null,R=null,M=null,b=new Me(0,0,0),z=0,O=!1,K=null,nt=null,tt=null,I=null,st=null,bt.set(0,0,s.canvas.width,s.canvas.height),Ht.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:qt,disable:ne,bindFramebuffer:Oe,drawBuffers:pe,useProgram:xe,setBlending:Kt,setMaterial:Zt,setFlipSided:ie,setCullFace:Dt,setLineWidth:Ae,setPolygonOffset:Xt,setScissorTest:Fe,activeTexture:re,bindTexture:ye,unbindTexture:B,compressedTexImage2D:Qt,compressedTexImage3D:Gt,texImage2D:w,texImage3D:k,pixelStorei:it,getParameter:wt,updateUBOMapping:dt,uniformBlockBinding:St,texStorage2D:Vt,texStorage3D:C,texSubImage2D:gt,texSubImage3D:yt,compressedTexSubImage2D:ee,compressedTexSubImage3D:mt,scissor:pt,viewport:Ct,reset:Ut}}function ay(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,d=new Set;let f;const u=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):bo("canvas")}function y(C,w,k){let wt=1;const it=Vt(C);if((it.width>k||it.height>k)&&(wt=k/Math.max(it.width,it.height)),wt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const pt=Math.floor(wt*it.width),Ct=Math.floor(wt*it.height);f===void 0&&(f=g(pt,Ct));const dt=w?g(pt,Ct):f;return dt.width=pt,dt.height=Ct,dt.getContext("2d").drawImage(C,0,0,pt,Ct),Ce("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+pt+"x"+Ct+")."),dt}else return"data"in C&&Ce("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function T(C){return C.generateMipmaps}function S(C){s.generateMipmap(C)}function L(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(C,w,k,wt,it,pt=!1){if(C!==null){if(s[C]!==void 0)return s[C];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ct;wt&&(Ct=t.get("EXT_texture_norm16"),Ct||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=w;if(w===s.RED&&(k===s.FLOAT&&(dt=s.R32F),k===s.HALF_FLOAT&&(dt=s.R16F),k===s.UNSIGNED_BYTE&&(dt=s.R8),k===s.UNSIGNED_SHORT&&Ct&&(dt=Ct.R16_EXT),k===s.SHORT&&Ct&&(dt=Ct.R16_SNORM_EXT)),w===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(dt=s.R8UI),k===s.UNSIGNED_SHORT&&(dt=s.R16UI),k===s.UNSIGNED_INT&&(dt=s.R32UI),k===s.BYTE&&(dt=s.R8I),k===s.SHORT&&(dt=s.R16I),k===s.INT&&(dt=s.R32I)),w===s.RG&&(k===s.FLOAT&&(dt=s.RG32F),k===s.HALF_FLOAT&&(dt=s.RG16F),k===s.UNSIGNED_BYTE&&(dt=s.RG8),k===s.UNSIGNED_SHORT&&Ct&&(dt=Ct.RG16_EXT),k===s.SHORT&&Ct&&(dt=Ct.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(dt=s.RG8UI),k===s.UNSIGNED_SHORT&&(dt=s.RG16UI),k===s.UNSIGNED_INT&&(dt=s.RG32UI),k===s.BYTE&&(dt=s.RG8I),k===s.SHORT&&(dt=s.RG16I),k===s.INT&&(dt=s.RG32I)),w===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(dt=s.RGB8UI),k===s.UNSIGNED_SHORT&&(dt=s.RGB16UI),k===s.UNSIGNED_INT&&(dt=s.RGB32UI),k===s.BYTE&&(dt=s.RGB8I),k===s.SHORT&&(dt=s.RGB16I),k===s.INT&&(dt=s.RGB32I)),w===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(dt=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(dt=s.RGBA16UI),k===s.UNSIGNED_INT&&(dt=s.RGBA32UI),k===s.BYTE&&(dt=s.RGBA8I),k===s.SHORT&&(dt=s.RGBA16I),k===s.INT&&(dt=s.RGBA32I)),w===s.RGB&&(k===s.UNSIGNED_SHORT&&Ct&&(dt=Ct.RGB16_EXT),k===s.SHORT&&Ct&&(dt=Ct.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(dt=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(dt=s.R11F_G11F_B10F)),w===s.RGBA){const St=pt?Ua:sn.getTransfer(it);k===s.FLOAT&&(dt=s.RGBA32F),k===s.HALF_FLOAT&&(dt=s.RGBA16F),k===s.UNSIGNED_BYTE&&(dt=St===pn?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&Ct&&(dt=Ct.RGBA16_EXT),k===s.SHORT&&Ct&&(dt=Ct.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(dt=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(dt=s.RGB5_A1)}return(dt===s.R16F||dt===s.R32F||dt===s.RG16F||dt===s.RG32F||dt===s.RGBA16F||dt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function M(C,w){let k;return C?w===null||w===Di||w===br?k=s.DEPTH24_STENCIL8:w===bi?k=s.DEPTH32F_STENCIL8:w===xo&&(k=s.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Di||w===br?k=s.DEPTH_COMPONENT24:w===bi?k=s.DEPTH_COMPONENT32F:w===xo&&(k=s.DEPTH_COMPONENT16),k}function b(C,w){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Un&&C.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function z(C){const w=new WeakRef(C);n.get(C).__ref=w,p.add(w),v.register(C,w,w)}function O(C){const w=n.get(C).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function K(C){tt(C.target)}function nt(C){I(C.target)}function tt(C){C.removeEventListener("dispose",K),O(C),ot(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",nt),O(C),vt(C)}function st(){for(const C of p){const w=C.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):tt(w))}p.clear(),d.clear()}function ot(C){const w=n.get(C);if(w.__webglInit===void 0)return;const k=C.source,wt=u.get(k);if(wt){const it=wt[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&Q(C),Object.keys(wt).length===0&&u.delete(k)}n.remove(C)}function Q(C){const w=n.get(C);s.deleteTexture(w.__webglTexture);const k=C.source,wt=u.get(k);delete wt[w.__cacheKey],o.memory.textures--}function vt(C){const w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();const k=C.depthTexture;if(k&&k.renderTarget===C&&tt(k),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let pt=0;pt<w.__webglFramebuffer[it].length;pt++)s.deleteFramebuffer(w.__webglFramebuffer[it][pt]);else s.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)s.deleteFramebuffer(w.__webglFramebuffer[it]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const wt=C.textures;for(let it=0,pt=wt.length;it<pt;it++){const Ct=n.get(wt[it]);Ct.__webglTexture&&(s.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(wt[it])}n.remove(C)}let rt=0;function W(){rt=0}function _t(){return rt}function kt(C){rt=C}function oe(){const C=rt;return C>=i.maxTextures&&Ce("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),rt+=1,C}function bt(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function Ht(C,w){const k=n.get(C);if(C.isVideoTexture&&ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const wt=C.image;if(wt===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(k,C,w);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+w)}function $t(C,w){const k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Zt(k,C,w);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+w)}function ue(C,w){const k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Zt(k,C,w);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+w)}function qt(C,w){const k=n.get(C);if(C.version>0&&k.__version!==C.version){ie(k,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+w)}const ne={[wi]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[La]:s.MIRRORED_REPEAT},Oe={[Un]:s.NEAREST,[rf]:s.NEAREST_MIPMAP_NEAREST,[to]:s.NEAREST_MIPMAP_LINEAR,[qn]:s.LINEAR,[Ma]:s.LINEAR_MIPMAP_NEAREST,[Gi]:s.LINEAR_MIPMAP_LINEAR},pe={[o0]:s.NEVER,[mf]:s.ALWAYS,[a0]:s.LESS,[ff]:s.LEQUAL,[l0]:s.EQUAL,[pf]:s.GEQUAL,[c0]:s.GREATER,[h0]:s.NOTEQUAL};function xe(C,w){if(w.type===bi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===qn||w.magFilter===Ma||w.magFilter===to||w.magFilter===Gi||w.minFilter===qn||w.minFilter===Ma||w.minFilter===to||w.minFilter===Gi)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ne[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ne[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ne[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Oe[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Oe[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,pe[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Un||w.minFilter!==to&&w.minFilter!==Gi||w.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Te(C,w){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",K),z(w));const wt=w.source;let it=u.get(wt);it===void 0&&(it={},u.set(wt,it));const pt=bt(w);if(pt!==C.__cacheKey){it[pt]===void 0&&(it[pt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),it[pt].usedTimes++;const Ct=it[C.__cacheKey];Ct!==void 0&&(it[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&Q(w)),C.__cacheKey=pt,C.__webglTexture=it[pt].texture}return k}function Rt(C,w,k){return Math.floor(Math.floor(C/k)/w)}function Kt(C,w,k,wt){const pt=C.updateRanges;if(pt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,k,wt,w.data);else{pt.sort((q,Tt)=>q.start-Tt.start);let Ct=0;for(let q=1;q<pt.length;q++){const Tt=pt[Ct],ut=pt[q],Wt=Tt.start+Tt.count,et=Rt(ut.start,w.width,4),Z=Rt(Tt.start,w.width,4);ut.start<=Wt+1&&et===Z&&Rt(ut.start+ut.count-1,w.width,4)===et?Tt.count=Math.max(Tt.count,ut.start+ut.count-Tt.start):(++Ct,pt[Ct]=ut)}pt.length=Ct+1;const dt=e.getParameter(s.UNPACK_ROW_LENGTH),St=e.getParameter(s.UNPACK_SKIP_PIXELS),Ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let q=0,Tt=pt.length;q<Tt;q++){const ut=pt[q],Wt=Math.floor(ut.start/4),et=Math.ceil(ut.count/4),Z=Wt%w.width,ht=Math.floor(Wt/w.width),Lt=et,x=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(s.TEXTURE_2D,0,Z,ht,Lt,x,k,wt,w.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,dt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,St),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ut)}}function Zt(C,w,k){let wt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(wt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(wt=s.TEXTURE_3D);const it=Te(C,w),pt=w.source;e.bindTexture(wt,C.__webglTexture,s.TEXTURE0+k);const Ct=n.get(pt);if(pt.version!==Ct.__version||it===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const x=sn.getPrimaries(sn.workingColorSpace),H=w.colorSpace===us?null:sn.getPrimaries(w.colorSpace),J=w.colorSpace===us||x===H?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let St=y(w.image,!1,i.maxTextureSize);St=mt(w,St);const Ut=r.convert(w.format,w.colorSpace),q=r.convert(w.type);let Tt=R(w.internalFormat,Ut,q,w.normalized,w.colorSpace,w.isVideoTexture);xe(wt,w);let ut;const Wt=w.mipmaps,et=w.isVideoTexture!==!0,Z=Ct.__version===void 0||it===!0,ht=pt.dataReady,Lt=b(w,St);if(w.isDepthTexture)Tt=M(w.format===As,w.type),Z&&(et?e.texStorage2D(s.TEXTURE_2D,1,Tt,St.width,St.height):e.texImage2D(s.TEXTURE_2D,0,Tt,St.width,St.height,0,Ut,q,null));else if(w.isDataTexture)if(Wt.length>0){et&&Z&&e.texStorage2D(s.TEXTURE_2D,Lt,Tt,Wt[0].width,Wt[0].height);for(let x=0,H=Wt.length;x<H;x++)ut=Wt[x],et?ht&&e.texSubImage2D(s.TEXTURE_2D,x,0,0,ut.width,ut.height,Ut,q,ut.data):e.texImage2D(s.TEXTURE_2D,x,Tt,ut.width,ut.height,0,Ut,q,ut.data);w.generateMipmaps=!1}else et?(Z&&e.texStorage2D(s.TEXTURE_2D,Lt,Tt,St.width,St.height),ht&&Kt(w,St,Ut,q)):e.texImage2D(s.TEXTURE_2D,0,Tt,St.width,St.height,0,Ut,q,St.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){et&&Z&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Lt,Tt,Wt[0].width,Wt[0].height,St.depth);for(let x=0,H=Wt.length;x<H;x++)if(ut=Wt[x],w.format!==Pi)if(Ut!==null)if(et){if(ht)if(w.layerUpdates.size>0){const J=ad(ut.width,ut.height,w.format,w.type);for(const U of w.layerUpdates){const at=ut.data.subarray(U*J/ut.data.BYTES_PER_ELEMENT,(U+1)*J/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,x,0,0,U,ut.width,ut.height,1,Ut,at)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,x,0,0,0,ut.width,ut.height,St.depth,Ut,ut.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,x,Tt,ut.width,ut.height,St.depth,0,ut.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?ht&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,x,0,0,0,ut.width,ut.height,St.depth,Ut,q,ut.data):e.texImage3D(s.TEXTURE_2D_ARRAY,x,Tt,ut.width,ut.height,St.depth,0,Ut,q,ut.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{et&&Z&&e.texStorage2D(s.TEXTURE_2D,Lt,Tt,Wt[0].width,Wt[0].height);for(let x=0,H=Wt.length;x<H;x++)ut=Wt[x],w.format!==Pi?Ut!==null?et?ht&&e.compressedTexSubImage2D(s.TEXTURE_2D,x,0,0,ut.width,ut.height,Ut,ut.data):e.compressedTexImage2D(s.TEXTURE_2D,x,Tt,ut.width,ut.height,0,ut.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?ht&&e.texSubImage2D(s.TEXTURE_2D,x,0,0,ut.width,ut.height,Ut,q,ut.data):e.texImage2D(s.TEXTURE_2D,x,Tt,ut.width,ut.height,0,Ut,q,ut.data)}else if(w.isDataArrayTexture)if(et){if(Z&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Lt,Tt,St.width,St.height,St.depth),ht)if(w.layerUpdates.size>0){const x=ad(St.width,St.height,w.format,w.type);for(const H of w.layerUpdates){const J=St.data.subarray(H*x/St.data.BYTES_PER_ELEMENT,(H+1)*x/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,H,St.width,St.height,1,Ut,q,J)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ut,q,St.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Tt,St.width,St.height,St.depth,0,Ut,q,St.data);else if(w.isData3DTexture)et?(Z&&e.texStorage3D(s.TEXTURE_3D,Lt,Tt,St.width,St.height,St.depth),ht&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ut,q,St.data)):e.texImage3D(s.TEXTURE_3D,0,Tt,St.width,St.height,St.depth,0,Ut,q,St.data);else if(w.isFramebufferTexture){if(Z)if(et)e.texStorage2D(s.TEXTURE_2D,Lt,Tt,St.width,St.height);else{let x=St.width,H=St.height;for(let J=0;J<Lt;J++)e.texImage2D(s.TEXTURE_2D,J,Tt,x,H,0,Ut,q,null),x>>=1,H>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){const x=s.canvas;if(x.hasAttribute("layoutsubtree")||x.setAttribute("layoutsubtree","true"),St.parentNode!==x){x.appendChild(St),d.add(w),x.onpaint=H=>{const J=H.changedElements;for(const U of d)J.includes(U.image)&&(U.needsUpdate=!0)},x.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,St);else{const J=s.RGBA,U=s.RGBA,at=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,J,U,at,St)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Wt.length>0){if(et&&Z){const x=Vt(Wt[0]);e.texStorage2D(s.TEXTURE_2D,Lt,Tt,x.width,x.height)}for(let x=0,H=Wt.length;x<H;x++)ut=Wt[x],et?ht&&e.texSubImage2D(s.TEXTURE_2D,x,0,0,Ut,q,ut):e.texImage2D(s.TEXTURE_2D,x,Tt,Ut,q,ut);w.generateMipmaps=!1}else if(et){if(Z){const x=Vt(St);e.texStorage2D(s.TEXTURE_2D,Lt,Tt,x.width,x.height)}ht&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ut,q,St)}else e.texImage2D(s.TEXTURE_2D,0,Tt,Ut,q,St);T(w)&&w.mipmapsAutoUpdate===!0&&S(wt),Ct.__version=pt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ie(C,w,k){if(w.image.length!==6)return;const wt=Te(C,w),it=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+k);const pt=n.get(it);if(it.version!==pt.__version||wt===!0){e.activeTexture(s.TEXTURE0+k);const Ct=sn.getPrimaries(sn.workingColorSpace),dt=w.colorSpace===us?null:sn.getPrimaries(w.colorSpace),St=w.colorSpace===us||Ct===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Ut=w.isCompressedTexture||w.image[0].isCompressedTexture,q=w.image[0]&&w.image[0].isDataTexture,Tt=[];for(let U=0;U<6;U++)!Ut&&!q?Tt[U]=y(w.image[U],!0,i.maxCubemapSize):Tt[U]=q?w.image[U].image:w.image[U],Tt[U]=mt(w,Tt[U]);const ut=Tt[0],Wt=r.convert(w.format,w.colorSpace),et=r.convert(w.type);let Z=R(w.internalFormat,Wt,et,w.normalized,w.colorSpace);const ht=w.isVideoTexture!==!0,Lt=pt.__version===void 0||wt===!0,x=it.dataReady;let H=b(w,ut);xe(s.TEXTURE_CUBE_MAP,w);let J;if(w.isDepthTexture){if(Z=M(w.format===As,w.type),Lt)if(ht)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Z,ut.width,ut.height);else for(let U=0;U<6;U++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Z,ut.width,ut.height,0,Wt,et,null)}else if(Ut){ht&&Lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,H,Z,ut.width,ut.height);for(let U=0;U<6;U++){J=Tt[U].mipmaps;for(let at=0;at<J.length;at++){const ct=J[at];w.format!==Pi?Wt!==null?ht?x&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,at,0,0,ct.width,ct.height,Wt,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,at,Z,ct.width,ct.height,0,ct.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?x&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,at,0,0,ct.width,ct.height,Wt,et,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,at,Z,ct.width,ct.height,0,Wt,et,ct.data)}}}else{if(J=w.mipmaps,ht&&Lt){J.length>0&&H++;const U=Vt(Tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,H,Z,U.width,U.height)}for(let U=0;U<6;U++)if(q){ht?x&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Tt[U].width,Tt[U].height,Wt,et,Tt[U].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Z,Tt[U].width,Tt[U].height,0,Wt,et,Tt[U].data);for(let at=0;at<J.length;at++){const Jt=J[at].image[U].image;ht?x&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,at+1,0,0,Jt.width,Jt.height,Wt,et,Jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,at+1,Z,Jt.width,Jt.height,0,Wt,et,Jt.data)}}else{ht?x&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Wt,et,Tt[U]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Z,Wt,et,Tt[U]);for(let at=0;at<J.length;at++){const ct=J[at];ht?x&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,at+1,0,0,Wt,et,ct.image[U]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,at+1,Z,Wt,et,ct.image[U])}}}T(w)&&w.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),pt.__version=it.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Dt(C,w,k,wt,it,pt){const Ct=r.convert(k.format,k.colorSpace),dt=r.convert(k.type),St=R(k.internalFormat,Ct,dt,k.normalized,k.colorSpace),Ut=n.get(w),q=n.get(k);if(q.__renderTarget=w,!Ut.__hasExternalTextures){const Tt=Math.max(1,w.width>>pt),ut=Math.max(1,w.height>>pt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,pt,St,Tt,ut,w.depth,0,Ct,dt,null):e.texImage2D(it,pt,St,Tt,ut,0,Ct,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),yt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,it,q.__webglTexture,0,gt(w)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,wt,it,q.__webglTexture,pt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(C,w,k){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){const wt=w.depthTexture,it=wt&&wt.isDepthTexture?wt.type:null,pt=M(w.stencilBuffer,it),Ct=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt(w),pt,w.width,w.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt(w),pt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,pt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,C)}else{const wt=w.textures;for(let it=0;it<wt.length;it++){const pt=wt[it],Ct=r.convert(pt.format,pt.colorSpace),dt=r.convert(pt.type),St=R(pt.internalFormat,Ct,dt,pt.normalized,pt.colorSpace);yt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt(w),St,w.width,w.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt(w),St,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,St,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xt(C,w,k){const wt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(w.depthTexture);it.__renderTarget=w;const pt=wt?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||pt.width!==w.width||pt.height!==w.height)&&(pt.width=w.width,pt.height=w.height,w.depthTexture.needsUpdate=!0),wt?qt(w.depthTexture,0):Ht(w.depthTexture,0);const Ct=it.__webglTexture,dt=gt(w),St=wt?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,Ut=w.depthTexture.format===As?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Cs)yt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ut,St,Ct,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,Ut,St,Ct,0);else if(w.depthTexture.format===As)yt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ut,St,Ct,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,Ut,St,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(C){const w=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const wt=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),wt){const it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,wt.removeEventListener("dispose",it)};wt.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=wt}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(k)for(let wt=0;wt<6;wt++)Xt(w.__webglFramebuffer[wt],C,wt);else C.texture.mipmaps.length>0?Xt(w.__webglFramebuffer[0],C,0):Xt(w.__webglFramebuffer,C,0);else if(k){w.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[wt]),w.__webglDepthbuffer[wt]===void 0)w.__webglDepthbuffer[wt]=s.createRenderbuffer(),Ae(w.__webglDepthbuffer[wt],C,!1);else{const it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[wt];s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,pt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Ae(w.__webglDepthbuffer,C,!1);else{const it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,pt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function re(C,w,k){const wt=n.get(C);w!==void 0&&Dt(wt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Fe(C)}function ye(C){const w=C.texture,k=n.get(C),wt=n.get(w);C.addEventListener("dispose",nt),z(C);const it=C.textures,pt=C.isWebGLCubeRenderTarget===!0,Ct=it.length>1;if(Ct||(wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture()),wt.__version=w.version,o.memory.textures++),pt){k.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps.length>0){k.__webglFramebuffer[dt]=[];for(let St=0;St<w.mipmaps.length;St++)k.__webglFramebuffer[dt][St]=s.createFramebuffer()}else k.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(w.mipmaps.length>0){k.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)k.__webglFramebuffer[dt]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let dt=0,St=it.length;dt<St;dt++){const Ut=n.get(it[dt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&yt(C)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let dt=0;dt<it.length;dt++){const St=it[dt];k.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[dt]);const Ut=r.convert(St.format,St.colorSpace),q=r.convert(St.type),Tt=R(St.internalFormat,Ut,q,St.normalized,St.colorSpace,C.isXRRenderTarget===!0),ut=gt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Tt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,k.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Ae(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pt){e.bindTexture(s.TEXTURE_CUBE_MAP,wt.__webglTexture),xe(s.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)Dt(k.__webglFramebuffer[dt][St],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,St);else Dt(k.__webglFramebuffer[dt],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);T(w)?S(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let dt=0,St=it.length;dt<St;dt++){const Ut=it[dt],q=n.get(Ut);let Tt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Tt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Tt,q.__webglTexture),xe(Tt,Ut),Dt(k.__webglFramebuffer,C,Ut,s.COLOR_ATTACHMENT0+dt,Tt,0),T(Ut)&&S(Tt)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,wt.__webglTexture),xe(dt,w),w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)Dt(k.__webglFramebuffer[St],C,w,s.COLOR_ATTACHMENT0,dt,St);else Dt(k.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,dt,0);T(w)?S(dt):w.mipmaps.length>0&&s.texParameteri(dt,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Fe(C)}function B(C){const w=C.textures;for(let k=0,wt=w.length;k<wt;k++){const it=w[k];if(T(it)&&it.mipmapsAutoUpdate===!0){const pt=L(C),Ct=n.get(it).__webglTexture;e.bindTexture(pt,Ct),S(pt),e.unbindTexture()}}}const Qt=[];function Gt(C){if(C.samples>0){if(yt(C)===!1){const w=C.textures,k=C.width,wt=C.height;let it=s.COLOR_BUFFER_BIT;const pt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(C),dt=w.length>1;if(dt)for(let Ut=0;Ut<w.length;Ut++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Ut=0;Ut<w.length;Ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Ut]);const q=n.get(w[Ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,q,0)}s.blitFramebuffer(0,0,k,wt,0,0,k,wt,it,s.NEAREST),l===!0&&(Qt.length=0,Qt.push(s.COLOR_ATTACHMENT0+Ut),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Qt.push(pt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let Ut=0;Ut<w.length;Ut++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ut,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Ut]);const q=n.get(w[Ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ut,s.TEXTURE_2D,q,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function gt(C){return Math.min(i.maxSamples,C.samples)}function yt(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ee(C){const w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function mt(C,w){const k=C.colorSpace,wt=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==mi&&k!==us&&(sn.getTransfer(k)===pn?(wt!==Pi||it!==fi)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",k)),w}function Vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=W,this.getTextureUnits=_t,this.setTextureUnits=kt,this.setTexture2D=Ht,this.setTexture2DArray=$t,this.setTexture3D=ue,this.setTextureCube=qt,this.rebindTextures=re,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=yt,this.dispose=st}function ly(s,t){function e(n,i=us){let r;const o=sn.getTransfer(i);if(n===fi)return s.UNSIGNED_BYTE;if(n===fh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return s.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===of)return s.BYTE;if(n===af)return s.SHORT;if(n===xo)return s.UNSIGNED_SHORT;if(n===dh)return s.INT;if(n===Di)return s.UNSIGNED_INT;if(n===bi)return s.FLOAT;if(n===Qn)return s.HALF_FLOAT;if(n===hf)return s.ALPHA;if(n===uf)return s.RGB;if(n===Pi)return s.RGBA;if(n===Cs)return s.DEPTH_COMPONENT;if(n===As)return s.DEPTH_STENCIL;if(n===Ja)return s.RED;if(n===mh)return s.RED_INTEGER;if(n===Bs)return s.RG;if(n===gh)return s.RG_INTEGER;if(n===_h)return s.RGBA_INTEGER;if(n===ya||n===Sa||n===ba||n===wa)if(o===pn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===dc||n===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===_c||n===xc||n===Da||n===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return o===pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===yc||n===Sc||n===bc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Dc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Uc||n===Oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return o===pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Bc||n===Ia||n===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hy=`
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

}`;class uy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Cf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ai({vertexShader:cy,fragmentShader:hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dy extends _s{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null;const v=typeof XRWebGLBinding<"u",m=new uy,g={},y=e.getContextAttributes();let T=null,S=null;const L=[],R=[],M=new Nt;let b=null,z=null;const O=new ci;O.viewport=new gn;const K=new ci;K.viewport=new gn;const nt=[O,K],tt=new cg;let I=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(bt){let Ht=L[bt];return Ht===void 0&&(Ht=new _l,L[bt]=Ht),Ht.getTargetRaySpace()},this.getControllerGrip=function(bt){let Ht=L[bt];return Ht===void 0&&(Ht=new _l,L[bt]=Ht),Ht.getGripSpace()},this.getHand=function(bt){let Ht=L[bt];return Ht===void 0&&(Ht=new _l,L[bt]=Ht),Ht.getHandSpace()};function ot(bt){const Ht=R.indexOf(bt.inputSource);if(Ht===-1)return;const $t=L[Ht];$t!==void 0&&($t.update(bt.inputSource,bt.frame,c||o),$t.dispatchEvent({type:bt.type,data:bt.inputSource}))}function Q(){i.removeEventListener("select",ot),i.removeEventListener("selectstart",ot),i.removeEventListener("selectend",ot),i.removeEventListener("squeeze",ot),i.removeEventListener("squeezestart",ot),i.removeEventListener("squeezeend",ot),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",vt);for(let bt=0;bt<L.length;bt++){const Ht=R[bt];Ht!==null&&(R[bt]=null,L[bt].disconnect(Ht))}I=null,st=null,m.reset();for(const bt in g)delete g[bt];if(t.setRenderTarget(T),u=null,f=null,d=null,i=null,S=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),z!==null){const bt=z.camera;bt.fov=z.fov,bt.zoom=z.zoom,bt.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(bt){r=bt,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(bt){a=bt,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(bt){c=bt},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(bt){if(i=bt,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",ot),i.addEventListener("selectstart",ot),i.addEventListener("selectend",ot),i.addEventListener("squeeze",ot),i.addEventListener("squeezestart",ot),i.addEventListener("squeezeend",ot),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",vt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $t=null,ue=null,qt=null;y.depth&&(qt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$t=y.stencil?As:Cs,ue=y.stencil?br:Di);const ne={colorFormat:e.RGBA8,depthFormat:qt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(ne),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new ti(f.textureWidth,f.textureHeight,{format:Pi,type:fi,depthTexture:new ks(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,$t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const $t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,$t),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new ti(u.framebufferWidth,u.framebufferHeight,{format:Pi,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function vt(bt){for(let Ht=0;Ht<bt.removed.length;Ht++){const $t=bt.removed[Ht],ue=R.indexOf($t);ue>=0&&(R[ue]=null,L[ue].disconnect($t))}for(let Ht=0;Ht<bt.added.length;Ht++){const $t=bt.added[Ht];let ue=R.indexOf($t);if(ue===-1){for(let ne=0;ne<L.length;ne++)if(ne>=R.length){R.push($t),ue=ne;break}else if(R[ne]===null){R[ne]=$t,ue=ne;break}if(ue===-1)break}const qt=L[ue];qt&&qt.connect($t)}}function rt(bt,Ht){Ht===null?bt.matrixWorld.copy(bt.matrix):bt.matrixWorld.multiplyMatrices(Ht.matrixWorld,bt.matrix),bt.matrixWorldInverse.copy(bt.matrixWorld).invert()}this.updateCamera=function(bt){if(i===null)return;let Ht=bt.near,$t=bt.far;m.texture!==null&&(m.depthNear>0&&(Ht=m.depthNear),m.depthFar>0&&($t=m.depthFar)),tt.near=K.near=O.near=Ht,tt.far=K.far=O.far=$t,(I!==tt.near||st!==tt.far)&&(i.updateRenderState({depthNear:tt.near,depthFar:tt.far}),I=tt.near,st=tt.far),tt.layers.mask=bt.layers.mask|6,O.layers.mask=tt.layers.mask&-5,K.layers.mask=tt.layers.mask&-3;const ue=bt.parent,qt=tt.cameras;rt(tt,ue);for(let ne=0;ne<qt.length;ne++)rt(qt[ne],ue);tt.projectionMatrix.copy(O.projectionMatrix),tt.projectionMatrixInverse.copy(O.projectionMatrixInverse),z===null&&bt.isPerspectiveCamera&&(z={camera:bt,fov:bt.fov,zoom:bt.zoom}),W(bt,tt,ue)};function W(bt,Ht,$t){$t===null?bt.matrix.copy(Ht.matrixWorld):(bt.matrix.copy($t.matrixWorld),bt.matrix.invert(),bt.matrix.multiply(Ht.matrixWorld)),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.updateMatrixWorld(!0),bt.projectionMatrix.copy(Ht.projectionMatrix),bt.projectionMatrixInverse.copy(Ht.projectionMatrixInverse),bt.isPerspectiveCamera&&(bt.fov=wr*2*Math.atan(1/bt.projectionMatrix.elements[5]),bt.zoom=1)}this.getCamera=function(){return tt},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(bt){l=bt,f!==null&&(f.fixedFoveation=bt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=bt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(tt)},this.getCameraTexture=function(bt){return g[bt]};let _t=null;function kt(bt,Ht){if(h=Ht.getViewerPose(c||o),p=Ht,h!==null){const $t=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let ue=!1;$t.length!==tt.cameras.length&&(tt.cameras.length=0,ue=!0);for(let pe=0;pe<$t.length;pe++){const xe=$t[pe];let Te=null;if(u!==null)Te=u.getViewport(xe);else{const Kt=d.getViewSubImage(f,xe);Te=Kt.viewport,pe===0&&(t.setRenderTargetTextures(S,Kt.colorTexture,Kt.depthStencilTexture),t.setRenderTarget(S))}let Rt=nt[pe];Rt===void 0&&(Rt=new ci,Rt.layers.enable(pe),Rt.viewport=new gn,nt[pe]=Rt),Rt.matrix.fromArray(xe.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(xe.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Te.x,Te.y,Te.width,Te.height),pe===0&&(tt.matrix.copy(Rt.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale)),ue===!0&&tt.cameras.push(Rt)}const qt=i.enabledFeatures;if(qt&&qt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const pe=d.getDepthInformation($t[0]);pe&&pe.isValid&&pe.texture&&m.init(pe,i.renderState)}if(qt&&qt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let pe=0;pe<$t.length;pe++){const xe=$t[pe].camera;if(xe){let Te=g[xe];Te||(Te=new Cf,g[xe]=Te);const Rt=d.getCameraImage(xe);Te.sourceTexture=Rt}}}}for(let $t=0;$t<L.length;$t++){const ue=R[$t],qt=L[$t];ue!==null&&qt!==void 0&&qt.update(ue,Ht,c||o)}_t&&_t(bt,Ht),Ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ht}),p=null}const oe=new Jf;oe.setAnimationLoop(kt),this.setAnimationLoop=function(bt){_t=bt},this.dispose=function(){}}}const fy=new Ue,op=new Ye;op.set(-1,0,0,0,1,0,0,0,1);function py(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,zf(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===jn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===jn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=t.get(g),T=y.envMap,S=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(op),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function my(s,t,e,n){let i={},r={};function o(y,T){const S=T.program;n.uniformBlockBinding(y,S,i[y.id])}function a(y,T){let S=i[y.id];S===void 0&&(p(y),S=l(y),i[y.id]=S,y.addEventListener("dispose",m));const L=T.program;n.updateUBOMapping(y,L);const R=t.render.frame;r[y.id]!==R&&(c(y),r[y.id]=R)}function l(y){const T=s.createBuffer(),S=y.__size,L=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,S,L),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(y){const T=i[y.id],S=y.uniforms,L=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let R=0,M=S.length;R<M;R++){const b=S[R];if(Array.isArray(b))for(let z=0,O=b.length;z<O;z++)h(b[z],R,z,L);else h(b,R,0,L)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,T,S,L){if(f(y,T,S,L)===!0){const R=y.__offset,M=y.value;if(Array.isArray(M)){let b=0;for(let z=0;z<M.length;z++){const O=M[z],K=v(O,!0);d(O,y.__data,b),b+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,R,y.__data)}}function d(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function f(y,T,S,L){const R=y.value,M=T+"_"+S;if(Array.isArray(R)){L[M]===void 0&&(L[M]=[]);const b=L[M];let z=!1;for(let O=0;O<R.length;O++)u(R[O],b,O)===!0&&(z=!0);return z}return u(R,L,M)}function u(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{const L=T[S];if(typeof y=="number"||typeof y=="boolean"){if(L!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(L.equals(y)===!1)return L.copy(y),!0}}return!1}function p(y){const T=y.uniforms;let S=0;const L=16;for(let M=0,b=T.length;M<b;M++){const z=Array.isArray(T[M])?T[M]:[T[M]];for(let O=0,K=z.length;O<K;O++){const nt=z[O],tt=Array.isArray(nt.value)?nt.value:[nt.value],I=Array.isArray(T[M])||Array.isArray(nt.value);let st=S;for(let Q=0,vt=tt.length;Q<vt;Q++){const rt=tt[Q],W=v(rt,I),_t=S%L,kt=_t%W.boundary,oe=_t+kt;S+=kt,oe!==0&&L-oe<W.storage&&(S+=L-oe),Q===0&&(st=S),S+=W.storage}const ot=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new ot((S-st)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=st}}const R=S%L;return R>0&&(S+=L-R),y.__size=S,y.__cache={},this}function v(y,T){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){const T=y.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function g(){for(const y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}const gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function _y(){return Fi===null&&(Fi=new ja(gy,16,16,Bs,Qn),Fi.name="DFG_LUT",Fi.minFilter=qn,Fi.magFilter=qn,Fi.wrapS=oi,Fi.wrapT=oi,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class xy{constructor(t={}){const{canvas:e=f0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=fi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=u,m=new Set([_h,gh,mh]),g=new Set([fi,Di,xo,br,fh,ph]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let L=null,R=null;const M=[],b=[];let z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let K=!1,nt=null,tt=null,I=null,st=null;this._outputColorSpace=Nn;let ot=0,Q=0,vt=null,rt=-1,W=null;const _t=new gn,kt=new gn;let oe=null;const bt=new Me(0);let Ht=0,$t=e.width,ue=e.height,qt=1,ne=null,Oe=null;const pe=new gn(0,0,$t,ue),xe=new gn(0,0,$t,ue);let Te=!1;const Rt=new Eo,Kt=new Eh;let Zt=!1,ie=!1;const Dt=new Ue,Ae=new V,Xt=new gn,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function ye(){return vt===null?qt:1}let B=n;function Qt(_,P){return e.getContext(_,P)}let Gt,gt,yt,ee,mt,Vt,C,w,k,wt,it,pt,Ct,dt,St,Ut,q,Tt,ut,Wt,et,Z,ht;try{const _={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rh}`),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",U,!1),B===null){const P="webgl2";if(B=Qt(P,_),B===null)throw Qt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(_){throw e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",U,!1),ke("WebGLRenderer: "+_.message),_}function Lt(){Gt=new yv(B),Gt.init(),et=new ly(B,Gt),gt=new hv(B,Gt,t,et),yt=new oy(B,Gt),gt.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),tt=B.createFramebuffer(),I=B.createFramebuffer(),st=B.createFramebuffer(),ee=new wv(B),mt=new YM,Vt=new ay(B,Gt,yt,mt,gt,et,ee),C=new Mv(O),w=new Eg(B),Z=new lv(B,w),k=new Sv(B,w,ee,Z),wt=new Ev(B,k,w,Z,ee),Tt=new Tv(B,gt,Vt),St=new uv(mt),it=new XM(O,C,Gt,gt,Z,St),pt=new py(O,mt),Ct=new KM,dt=new ty(Gt),q=new av(O,C,yt,wt,p,l),Ut=new ry(O,wt,gt),ht=new my(B,ee,gt,yt),ut=new cv(B,Gt,ee),Wt=new bv(B,Gt,ee),ee.programs=it.programs,O.capabilities=gt,O.extensions=Gt,O.properties=mt,O.renderLists=Ct,O.shadowMap=Ut,O.state=yt,O.info=ee}v!==fi&&(z=new Rv(v,e.width,e.height,a,i,r));const x=new dy(O,B);this.xr=x,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const _=Gt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Gt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return qt},this.setPixelRatio=function(_){_!==void 0&&(qt=_,this.setSize($t,ue,!1))},this.getSize=function(_){return _.set($t,ue)},this.setSize=function(_,P,G=!0){if(x.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}$t=_,ue=P,e.width=Math.floor(_*qt),e.height=Math.floor(P*qt),G===!0&&(e.style.width=_+"px",e.style.height=P+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set($t*qt,ue*qt).floor()},this.setDrawingBufferSize=function(_,P,G){$t=_,ue=P,qt=G,e.width=Math.floor(_*G),e.height=Math.floor(P*G),this.setViewport(0,0,_,P)},this.setEffects=function(_){if(v===fi){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let P=0;P<_.length;P++)if(_[P].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(_t)},this.getViewport=function(_){return _.copy(pe)},this.setViewport=function(_,P,G,$){_.isVector4?pe.set(_.x,_.y,_.z,_.w):pe.set(_,P,G,$),yt.viewport(_t.copy(pe).multiplyScalar(ye()).round())},this.getScissor=function(_){return _.copy(xe)},this.setScissor=function(_,P,G,$){_.isVector4?xe.set(_.x,_.y,_.z,_.w):xe.set(_,P,G,$),yt.scissor(kt.copy(xe).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(_){yt.setScissorTest(Te=_)},this.setOpaqueSort=function(_){ne=_},this.setTransparentSort=function(_){Oe=_},this.getClearColor=function(_){return _.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,G=!0){let $=0;if(_){let F=!1;if(vt!==null){const lt=vt.texture.format;F=m.has(lt)}if(F){const lt=vt.texture.type,Pt=g.has(lt),Et=q.getClearColor(),Bt=q.getClearAlpha(),Yt=Et.r,ae=Et.g,ge=Et.b;Pt?(y[0]=Yt,y[1]=ae,y[2]=ge,y[3]=Bt,B.clearBufferuiv(B.COLOR,0,y)):(T[0]=Yt,T[1]=ae,T[2]=ge,T[3]=Bt,B.clearBufferiv(B.COLOR,0,T))}else $|=B.COLOR_BUFFER_BIT}P&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),nt=_},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",U,!1),q.dispose(),Ct.dispose(),dt.dispose(),Vt.dispose(),mt.dispose(),C.dispose(),wt.dispose(),k.dispose(),Z.dispose(),ht.dispose(),it.dispose(),x.dispose(),x.removeEventListener("sessionstart",le),x.removeEventListener("sessionend",He),me.stop()};function H(_){_.preventDefault(),Oa("WebGLRenderer: Context Lost."),K=!0}function J(){Oa("WebGLRenderer: Context Restored."),K=!1;const _=ee.autoReset,P=Ut.enabled,G=Ut.autoUpdate,$=Ut.needsUpdate,F=Ut.type;Lt(),ee.autoReset=_,Ut.enabled=P,Ut.autoUpdate=G,Ut.needsUpdate=$,Ut.type=F}function U(_){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function at(_){const P=_.target;P.removeEventListener("dispose",at),ct(P)}function ct(_){Jt(_),mt.remove(_)}function Jt(_){const P=mt.get(_).programs;P!==void 0&&(P.forEach(function(G){it.releaseProgram(G)}),_.isShaderMaterial&&it.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,G,$,F,lt){P===null&&(P=Fe);const Pt=F.isMesh&&F.matrixWorld.determinantAffine()<0,Et=ft(_,P,G,$,F);yt.setMaterial($,Pt);let Bt=G.index,Yt=1;if($.wireframe===!0){if(Bt=k.getWireframeAttribute(G),Bt===void 0)return;Yt=2}const ae=G.drawRange,ge=G.attributes.position;let zt=ae.start*Yt,Ie=(ae.start+ae.count)*Yt;lt!==null&&(zt=Math.max(zt,lt.start*Yt),Ie=Math.min(Ie,(lt.start+lt.count)*Yt)),Bt!==null?(zt=Math.max(zt,0),Ie=Math.min(Ie,Bt.count)):ge!=null&&(zt=Math.max(zt,0),Ie=Math.min(Ie,ge.count));const Ke=Ie-zt;if(Ke<0||Ke===1/0)return;Z.setup(F,$,Et,G,Bt);let Pe,Re=ut;if(Bt!==null&&(Pe=w.get(Bt),Re=Wt,Re.setIndex(Pe)),F.isMesh)$.wireframe===!0?(yt.setLineWidth($.wireframeLinewidth*ye()),Re.setMode(B.LINES)):Re.setMode(B.TRIANGLES);else if(F.isLine){let an=$.linewidth;an===void 0&&(an=1),yt.setLineWidth(an*ye()),F.isLineSegments?Re.setMode(B.LINES):F.isLineLoop?Re.setMode(B.LINE_LOOP):Re.setMode(B.LINE_STRIP)}else F.isPoints?Re.setMode(B.POINTS):F.isSprite&&Re.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))Re.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const an=F._multiDrawStarts,ce=F._multiDrawCounts,vn=F._multiDrawCount,Ze=Bt?w.get(Bt).bytesPerElement:1,An=mt.get($).currentProgram.getUniforms();for(let un=0;un<vn;un++)An.setValue(B,"_gl_DrawID",un),Re.render(an[un]/Ze,ce[un])}else if(F.isInstancedMesh)Re.renderInstances(zt,Ke,F.count);else if(G.isInstancedBufferGeometry){const an=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ce=Math.min(G.instanceCount,an);Re.renderInstances(zt,Ke,ce)}else Re.render(zt,Ke)};function Se(_,P,G,$){nt!==null&&_.isNodeMaterial&&nt.setObject($,_),Zt===!0&&St.setState(_,G,!1),_.transparent===!0&&_.side===Sn&&_.forceSinglePass===!1?(_.side=jn,_.needsUpdate=!0,E(_,P,$),_.side=Rs,_.needsUpdate=!0,E(_,P,$),_.side=Sn):E(_,P,$)}this.compile=function(_,P,G=null){G===null&&(G=_),nt!==null&&nt.renderStart(_,P,G),R=dt.get(G),R.init(P),b.push(R),G.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(R.pushLight(F),F.castShadow&&R.pushShadow(F))}),_!==G&&_.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(R.pushLight(F),F.castShadow&&R.pushShadow(F))}),R.setupLights(),nt!==null&&nt.updateLights(R.state.lightsArray),ie=this.localClippingEnabled,Zt=St.init(this.clippingPlanes,ie),Zt===!0&&St.setGlobalState(this.clippingPlanes,P),nt!==null&&Ut.render(R.state.shadowsArray,G,P);const $=new Set;return _.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const lt=F.material;if(lt)if(Array.isArray(lt))for(let Pt=0;Pt<lt.length;Pt++){const Et=lt[Pt];Se(Et,G,P,F),$.add(Et)}else Se(lt,G,P,F),$.add(lt)}),R=b.pop(),nt!==null&&nt.renderEnd(),$},this.compileAsync=function(_,P,G=null){const $=this.compile(_,P,G);return new Promise(F=>{function lt(){if($.forEach(function(Pt){const Bt=mt.get(Pt).currentProgram;(Bt===void 0||Bt.isReady())&&$.delete(Pt)}),$.size===0){F(_);return}setTimeout(lt,10)}Gt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let he=null;function Ee(_){he&&he(_)}function le(){me.stop()}function He(){me.start()}const me=new Jf;me.setAnimationLoop(Ee),typeof self<"u"&&me.setContext(self),this.setAnimationLoop=function(_){he=_,x.setAnimationLoop(_),_===null?me.stop():me.start()},x.addEventListener("sessionstart",le),x.addEventListener("sessionend",He),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;nt!==null&&nt.renderStart(_,P);const G=x.enabled===!0&&x.isPresenting===!0,$=z!==null&&(vt===null||G)&&z.begin(O,vt);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),x.enabled===!0&&x.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(x.cameraAutoUpdate===!0&&x.updateCamera(P),P=x.getCamera()),_.isScene===!0&&_.onBeforeRender(O,_,P,vt),R=dt.get(_,b.length),R.init(P),R.state.textureUnits=Vt.getTextureUnits(),b.push(R),Dt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Kt.setFromArrayCamera(P):Rt.setFromProjectionMatrix(Dt,Li,P.reversedDepth),ie=this.localClippingEnabled,Zt=St.init(this.clippingPlanes,ie),L=Ct.get(_,M.length),L.init(),M.push(L),this.info.render.frame++,x.enabled===!0&&x.isPresenting===!0){const Pt=O.xr.getDepthSensingMesh();Pt!==null&&jt(Pt,P,-1/0,O.sortObjects)}jt(_,P,0,O.sortObjects),L.finish(),nt!==null&&nt.updateLights(R.state.lightsArray),O.sortObjects===!0&&L.sort(ne,Oe),re=x.enabled===!1||x.isPresenting===!1||x.hasDepthSensing()===!1,re&&q.addToRenderList(L,_),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&St.beginShadows();const F=R.state.shadowsArray;if(Ut.render(F,_,P),Zt===!0&&St.endShadows(),($&&z.hasRenderPass())===!1){const Pt=L.opaque,Et=L.transmissive;if(R.setupLights(),P.isArrayCamera){const Bt=P.cameras;if(Et.length>0)for(let Yt=0,ae=Bt.length;Yt<ae;Yt++){const ge=Bt[Yt];_n(Pt,Et,_,ge)}re&&q.render(_);for(let Yt=0,ae=Bt.length;Yt<ae;Yt++){const ge=Bt[Yt];we(L,_,ge,ge.viewport)}}else Et.length>0&&_n(Pt,Et,_,P),re&&q.render(_),we(L,_,P)}vt!==null&&Q===0&&(Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt)),$&&z.end(O),_.isScene===!0&&_.onAfterRender(O,_,P),Z.resetDefaultState(),rt=-1,W=null,b.pop(),b.length>0?(R=b[b.length-1],Vt.setTextureUnits(R.state.textureUnits),Zt===!0&&St.setGlobalState(O.clippingPlanes,R.state.camera)):R=null,M.pop(),M.length>0?L=M[M.length-1]:L=null,nt!==null&&nt.renderEnd()};function jt(_,P,G,$){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)G=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)R.pushLight(_),_.castShadow&&R.pushShadow(_);else if(_.isSprite){const Pt=P.isArrayCamera?Kt:Rt;if(!_.frustumCulled||_.intersectsFrustum(Pt)){$&&Xt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Dt);const Et=wt.update(_),Bt=_.material;Bt.visible&&L.push(_,Et,Bt,G,Xt.z,null,P)}}else if(_.isMesh||_.isLine||_.isPoints){const Pt=P.isArrayCamera?Kt:Rt;if(!_.frustumCulled||_.intersectsFrustum(Pt)){const Et=wt.update(_),Bt=_.material;if($&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Xt.copy(_.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Xt.copy(Et.boundingSphere.center)),Xt.applyMatrix4(_.matrixWorld).applyMatrix4(Dt)),Array.isArray(Bt)){const Yt=Et.groups;for(let ae=0,ge=Yt.length;ae<ge;ae++){const zt=Yt[ae],Ie=Bt[zt.materialIndex];Ie&&Ie.visible&&L.push(_,Et,Ie,G,Xt.z,zt,P)}}else Bt.visible&&L.push(_,Et,Bt,G,Xt.z,null,P)}}}const lt=_.children;for(let Pt=0,Et=lt.length;Pt<Et;Pt++)jt(lt[Pt],P,G,$)}function we(_,P,G,$){const{opaque:F,transmissive:lt,transparent:Pt}=_;R.setupLightsView(G),Zt===!0&&St.setGlobalState(O.clippingPlanes,G),$&&yt.viewport(_t.copy($)),F.length>0&&wn(F,P,G),lt.length>0&&wn(lt,P,G),Pt.length>0&&wn(Pt,P,G),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function _n(_,P,G,$){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[$.id]===void 0){const zt=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[$.id]=new ti(1,1,{generateMipmaps:!0,type:zt?Qn:fi,minFilter:Gi,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sn.workingColorSpace})}const lt=R.state.transmissionRenderTarget[$.id],Pt=$.viewport||_t;lt.setSize(Pt.z*O.transmissionResolutionScale,Pt.w*O.transmissionResolutionScale);const Et=O.getRenderTarget(),Bt=O.getActiveCubeFace(),Yt=O.getActiveMipmapLevel();O.setRenderTarget(lt),O.getClearColor(bt),Ht=O.getClearAlpha(),Ht<1&&O.setClearColor(16777215,.5),O.clear(),re&&q.render(G);const ae=O.toneMapping;O.toneMapping=ps;const ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),R.setupLightsView($),Zt===!0&&St.setGlobalState(O.clippingPlanes,$),wn(_,G,$),Vt.updateMultisampleRenderTarget(lt),Vt.updateRenderTargetMipmap(lt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ie=0,Ke=P.length;Ie<Ke;Ie++){const Pe=P[Ie],{object:Re,geometry:an,material:ce,group:vn}=Pe;if(ce.side===Sn&&Re.layers.test($.layers)){const Ze=ce.side;ce.side=jn,ce.needsUpdate=!0,Wn(Re,G,$,an,ce,vn),ce.side=Ze,ce.needsUpdate=!0,zt=!0}}zt===!0&&(Vt.updateMultisampleRenderTarget(lt),Vt.updateRenderTargetMipmap(lt))}O.setRenderTarget(Et,Bt,Yt),O.setClearColor(bt,Ht),ge!==void 0&&($.viewport=ge),O.toneMapping=ae}function wn(_,P,G){const $=P.isScene===!0?P.overrideMaterial:null;for(let F=0,lt=_.length;F<lt;F++){const Pt=_[F],{object:Et,geometry:Bt,group:Yt}=Pt;let ae=Pt.material;ae.allowOverride===!0&&$!==null&&(ae=$),Et.layers.test(G.layers)&&Wn(Et,P,G,Bt,ae,Yt)}}function Wn(_,P,G,$,F,lt){nt!==null&&F.isNodeMaterial&&nt.setObject(_,F),_.onBeforeRender(O,P,G,$,F,lt),_.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),F.onBeforeRender(O,P,G,$,_,lt),F.transparent===!0&&F.side===Sn&&F.forceSinglePass===!1?(F.side=jn,F.needsUpdate=!0,O.renderBufferDirect(G,P,$,F,_,lt),F.side=Rs,F.needsUpdate=!0,O.renderBufferDirect(G,P,$,F,_,lt),F.side=Sn):O.renderBufferDirect(G,P,$,F,_,lt),_.onAfterRender(O,P,G,$,F,lt)}function ei(_){let P=0;for(const G of _)G.texture!==null&&P++;return P}function E(_,P,G){P.isScene!==!0&&(P=Fe);const $=mt.get(_),F=R.state.lights,lt=R.state.shadowsArray,Pt=F.state.version,Et=it.getParameters(_,F.state,lt,P,G,R.state.lightProbeGridArray),Bt=it.getProgramCacheKey(Et);let Yt=$.programs;$.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,$.fog=P.fog;const ae=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;$.envMap=C.get(_.envMap||$.environment,ae),$.envMapRotation=$.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,Yt===void 0&&(_.addEventListener("dispose",at),Yt=new Map,$.programs=Yt,$.programVariants=new Map);let ge=Yt.get(Bt);if(ge!==void 0){if($.currentProgram===ge&&$.lightsStateVersion===Pt)return j(_,Et),ge}else Et.uniforms=it.getUniforms(_),nt!==null&&_.isNodeMaterial&&nt.build(_,G,Et),_.onBeforeCompile(Et,O),ge=it.acquireProgram(Et,Bt),Yt.set(Bt,ge),$.uniforms=Et.uniforms;const zt=$.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(zt.clippingPlanes=St.uniform),j(_,Et),$.needsLights=A(_),$.lightsStateVersion=Pt,$.needsLights&&(zt.ambientLightColor.value=F.state.ambient,zt.lightProbe.value=F.state.probe,zt.sunLights.value=F.state.sun,zt.sunLightShadows.value=F.state.sunShadow,zt.directionalLights.value=F.state.directional,zt.directionalLightShadows.value=F.state.directionalShadow,zt.spotLights.value=F.state.spot,zt.spotLightShadows.value=F.state.spotShadow,zt.rectAreaLights.value=F.state.rectArea,zt.ltc_1.value=F.state.rectAreaLTC1,zt.ltc_2.value=F.state.rectAreaLTC2,zt.pointLights.value=F.state.point,zt.pointLightShadows.value=F.state.pointShadow,zt.hemisphereLights.value=F.state.hemi,zt.sunShadowMatrix.value=F.state.sunShadowMatrix,zt.sunShadowCascade.value=F.state.sunShadowCascade,zt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,zt.spotLightMatrix.value=F.state.spotLightMatrix,zt.spotLightMap.value=F.state.spotLightMap,zt.pointShadowMatrix.value=F.state.pointShadowMatrix),$.numLightProbeGrids=ei(R.state.lightProbeGridArray),$.currentProgram=ge,$.uniformsList=null,ge}function D(_,P,G,$,F){const lt=mt.get(_),Pt=lt.currentProgram.id+","+$+","+F;let Et=lt.programVariants.get(Pt);return Et===void 0?(Et=E(_,P,G),lt.programVariants.set(Pt,Et)):(lt.currentProgram=Et,lt.uniformsList=null,lt.outputColorSpace=$,lt.toneMapping=F),Et}function X(_){if(_.uniformsList===null){const P=_.currentProgram.getUniforms();_.uniformsList=Ea.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function j(_,P){const G=mt.get(_);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function ft(_,P,G,$,F){P.isScene!==!0&&(P=Fe),Vt.resetTextureUnits();const lt=P.fog,Pt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?P.environment:null,Et=vt===null?O.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:sn.workingColorSpace,Bt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Yt=C.get($.envMap||Pt,Bt),ae=$.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ge=!!G.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),zt=!!G.morphAttributes.position,Ie=!!G.morphAttributes.normal,Ke=!!G.morphAttributes.color;let Pe=ps;$.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Pe=O.toneMapping);const Re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,an=Re!==void 0?Re.length:0,ce=mt.get($),vn=R.state.lights;if(Zt===!0&&(ie===!0||_!==W)){const Ve=_===W&&$.id===rt;St.setState($,_,Ve)}let Ze=!1,An=!1;$.version===ce.__version?ce.needsLights&&ce.lightsStateVersion!==vn.state.version||F.isBatchedMesh&&ce.batching===!1||!F.isBatchedMesh&&ce.batching===!0||F.isBatchedMesh&&ce.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&ce.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&ce.instancing===!1||!F.isInstancedMesh&&ce.instancing===!0||F.isSkinnedMesh&&ce.skinning===!1||!F.isSkinnedMesh&&ce.skinning===!0||F.isInstancedMesh&&ce.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&ce.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&ce.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&ce.instancingMorph===!1&&F.morphTexture!==null||ce.envMap!==Yt||$.fog===!0&&ce.fog!==lt||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==St.numPlanes||ce.numIntersection!==St.numIntersection)||ce.vertexAlphas!==ae||ce.vertexTangents!==ge||ce.morphTargets!==zt||ce.morphNormals!==Ie||ce.morphColors!==Ke||ce.morphTargetsCount!==an||ce.numLightProbeGrids!==ei(R.state.lightProbeGridArray)?Ze=!0:(ce.outputColorSpace!==Et||ce.toneMapping!==Pe)&&(An=!0):(Ze=!0,ce.__version=$.version);let un=ce.currentProgram;(Ze===!0||An===!0)&&(un=An===!0?D($,P,F,Et,Pe):E($,P,F),nt&&$.isNodeMaterial&&nt.onUpdateProgram($,un,ce));let hi=!1,Hn=!1,ni=!1;const Je=un.getUniforms(),Ge=ce.uniforms;if(yt.useProgram(un.program)&&(hi=!0,Hn=!0,ni=!0),$.id!==rt&&(rt=$.id,Hn=!0),hi||W!==_){yt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Je.setValue(B,"projectionMatrix",_.projectionMatrix),Je.setValue(B,"viewMatrix",_.matrixWorldInverse);const je=Je.map.cameraPosition;je!==void 0&&je.setValue(B,Ae.setFromMatrixPosition(_.matrixWorld)),gt.logarithmicDepthBuffer&&Je.setValue(B,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Je.setValue(B,"isOrthographic",_.isOrthographicCamera===!0),W!==_&&(W=_,Hn=!0,ni=!0)}if(ce.needsLights&&(vn.state.sunShadowMap.length>0&&Je.setValue(B,"sunShadowMap",vn.state.sunShadowMap,Vt),vn.state.directionalShadowMap.length>0&&Je.setValue(B,"directionalShadowMap",vn.state.directionalShadowMap,Vt),vn.state.spotShadowMap.length>0&&Je.setValue(B,"spotShadowMap",vn.state.spotShadowMap,Vt),vn.state.pointShadowMap.length>0&&Je.setValue(B,"pointShadowMap",vn.state.pointShadowMap,Vt)),F.isSkinnedMesh){Je.setOptional(B,F,"bindMatrix"),Je.setOptional(B,F,"bindMatrixInverse");const Ve=F.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Je.setValue(B,"boneTexture",Ve.boneTexture,Vt))}F.isBatchedMesh&&(Je.setOptional(B,F,"batchingTexture"),Je.setValue(B,"batchingTexture",F._matricesTexture,Vt),Je.setOptional(B,F,"batchingIdTexture"),Je.setValue(B,"batchingIdTexture",F._indirectTexture,Vt),Je.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&Je.setValue(B,"batchingColorTexture",F._colorsTexture,Vt));const rn=G.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Tt.update(F,G,un),(Hn||ce.receiveShadow!==F.receiveShadow)&&(ce.receiveShadow=F.receiveShadow,Je.setValue(B,"receiveShadow",F.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&P.environment!==null&&(Ge.envMapIntensity.value=P.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=_y()),Hn){if(Je.setValue(B,"toneMappingExposure",O.toneMappingExposure),ce.needsLights&&N(Ge,ni),lt&&$.fog===!0&&pt.refreshFogUniforms(Ge,lt),pt.refreshMaterialUniforms(Ge,$,qt,ue,R.state.transmissionRenderTarget[_.id]),ce.needsLights&&ce.numLightProbeGrids>0){const Ve=S;let je=0;for(const ln of R.state.lightProbeGridArray)ln.texture!==null&&(Ve.textures[je]=ln.texture,Ve.min[je]=ln.boundingBox.min,Ve.max[je]=ln.boundingBox.max,Ve.resolution[je]=ln.resolution,je++);for(const ln in Ve)Ve[ln].length=je;Ge.probesSH.value=Ve.textures,Ge.probesMin.value=Ve.min,Ge.probesMax.value=Ve.max,Ge.probesResolution.value=Ve.resolution}Ea.upload(B,X(ce),Ge,Vt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ea.upload(B,X(ce),Ge,Vt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Je.setValue(B,"center",F.center),Je.setValue(B,"modelViewMatrix",F.modelViewMatrix),Je.setValue(B,"normalMatrix",F.normalMatrix),Je.setValue(B,"modelMatrix",F.matrixWorld),$.uniformsGroups!==void 0){const Ve=$.uniformsGroups;for(let je=0,ln=Ve.length;je<ln;je++){const Mn=Ve[je];ht.update(Mn,un),ht.bind(Mn,un)}}return un}function N(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.sunLights.needsUpdate=P,_.sunLightShadows.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function A(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(_,P,G){const $=mt.get(_);$.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),mt.get(_.texture).__webglTexture=P,mt.get(_.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:G,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){const G=mt.get(_);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(_,P=0,G=0){vt=_,ot=P,Q=G;let $=null,F=!1,lt=!1;if(_){const Et=mt.get(_);if(Et.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(B.FRAMEBUFFER,Et.__webglFramebuffer),_t.copy(_.viewport),kt.copy(_.scissor),oe=_.scissorTest,yt.viewport(_t),yt.scissor(kt),yt.setScissorTest(oe),rt=-1;return}else if(Et.__webglFramebuffer===void 0)Vt.setupRenderTarget(_);else if(Et.__hasExternalTextures)Vt.rebindTextures(_,mt.get(_.texture).__webglTexture,mt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const ae=_.depthTexture;if(Et.__boundDepthTexture!==ae){if(ae!==null&&mt.has(ae)&&(_.width!==ae.image.width||_.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(_)}}const Bt=_.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(lt=!0);const Yt=mt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Yt[P])?$=Yt[P][G]:$=Yt[P],F=!0):_.samples>0&&Vt.useMultisampledRTT(_)===!1?$=mt.get(_).__webglMultisampledFramebuffer:Array.isArray(Yt)?$=Yt[G]:$=Yt,_t.copy(_.viewport),kt.copy(_.scissor),oe=_.scissorTest}else _t.copy(pe).multiplyScalar(qt).floor(),kt.copy(xe).multiplyScalar(qt).floor(),oe=Te;if(G!==0&&($=tt),yt.bindFramebuffer(B.FRAMEBUFFER,$)&&yt.drawBuffers(_,$),yt.viewport(_t),yt.scissor(kt),yt.setScissorTest(oe),F){const Et=mt.get(_.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+P,Et.__webglTexture,G)}else if(lt){const Et=P;for(let Bt=0;Bt<_.textures.length;Bt++){const Yt=mt.get(_.textures[Bt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Bt,Yt.__webglTexture,G,Et)}}else if(_!==null&&G!==0){const Et=mt.get(_.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Et.__webglTexture,G)}rt=-1};function xt(_){const P=mt.get(_);return(P.__readFormat!==_.format||P.__readType!==_.type)&&(P.__readFormat=_.format,P.__readType=_.type,P.__formatReadable=gt.textureFormatReadable(_.format),P.__typeReadable=gt.textureTypeReadable(_.type)),P}this.readRenderTargetPixels=function(_,P,G,$,F,lt,Pt,Et=0){if(!(_&&_.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=mt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pt!==void 0&&(Bt=Bt[Pt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){yt.bindFramebuffer(B.FRAMEBUFFER,Bt);try{const Yt=_.textures[Et],ae=Yt.format,ge=Yt.type;_.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Et);const zt=xt(Yt);if(zt.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-$&&G>=0&&G<=_.height-F&&B.readPixels(P,G,$,F,et.convert(ae),et.convert(ge),lt)}finally{const Yt=vt!==null?mt.get(vt).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(_,P,G,$,F,lt,Pt,Et=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=mt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pt!==void 0&&(Bt=Bt[Pt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(P>=0&&P<=_.width-$&&G>=0&&G<=_.height-F){yt.bindFramebuffer(B.FRAMEBUFFER,Bt);const Yt=_.textures[Et],ae=Yt.format,ge=Yt.type;_.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Et);const zt=xt(Yt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ie),B.bufferData(B.PIXEL_PACK_BUFFER,lt.byteLength,B.STREAM_READ),B.readPixels(P,G,$,F,et.convert(ae),et.convert(ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Ke=vt!==null?mt.get(vt).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,Ke);const Pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await p0(B,Pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ie),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,lt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ie),B.deleteSync(Pe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,G=0){const $=Math.pow(2,-G),F=Math.floor(_.image.width*$),lt=Math.floor(_.image.height*$),Pt=P!==null?P.x:0,Et=P!==null?P.y:0;Vt.setTexture2D(_,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,Pt,Et,F,lt),yt.unbindTexture()},this.copyTextureToTexture=function(_,P,G=null,$=null,F=0,lt=0){let Pt,Et,Bt,Yt,ae,ge,zt,Ie,Ke;const Pe=_.isCompressedTexture?_.mipmaps[lt]:_.image;if(G!==null)Pt=G.max.x-G.min.x,Et=G.max.y-G.min.y,Bt=G.isBox3?G.max.z-G.min.z:1,Yt=G.min.x,ae=G.min.y,ge=G.isBox3?G.min.z:0;else{const Je=Math.pow(2,-F);Pt=Math.floor(Pe.width*Je),Et=Math.floor(Pe.height*Je),_.isDataArrayTexture?Bt=Pe.depth:_.isData3DTexture?Bt=Math.floor(Pe.depth*Je):Bt=1,Yt=0,ae=0,ge=0}$!==null?(zt=$.x,Ie=$.y,Ke=$.z):(zt=0,Ie=0,Ke=0);const Re=et.convert(P.format),an=et.convert(P.type);let ce;P.isData3DTexture?(Vt.setTexture3D(P,0),ce=B.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Vt.setTexture2DArray(P,0),ce=B.TEXTURE_2D_ARRAY):(Vt.setTexture2D(P,0),ce=B.TEXTURE_2D),yt.activeTexture(B.TEXTURE0),yt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,P.flipY),yt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),yt.pixelStorei(B.UNPACK_ALIGNMENT,P.unpackAlignment);const vn=yt.getParameter(B.UNPACK_ROW_LENGTH),Ze=yt.getParameter(B.UNPACK_IMAGE_HEIGHT),An=yt.getParameter(B.UNPACK_SKIP_PIXELS),un=yt.getParameter(B.UNPACK_SKIP_ROWS),hi=yt.getParameter(B.UNPACK_SKIP_IMAGES);yt.pixelStorei(B.UNPACK_ROW_LENGTH,Pe.width),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pe.height),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,Yt),yt.pixelStorei(B.UNPACK_SKIP_ROWS,ae),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,ge);const Hn=_.isDataArrayTexture||_.isData3DTexture,ni=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){const Je=mt.get(_),Ge=mt.get(P),rn=mt.get(Je.__renderTarget),Ve=mt.get(Ge.__renderTarget);yt.bindFramebuffer(B.READ_FRAMEBUFFER,rn.__webglFramebuffer),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let je=0;je<Bt;je++)Hn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mt.get(_).__webglTexture,F,ge+je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mt.get(P).__webglTexture,lt,Ke+je)),B.blitFramebuffer(Yt,ae,Yt+Pt,ae+Et,zt,Ie,zt+Pt,Ie+Et,B.DEPTH_BUFFER_BIT,B.NEAREST);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(F!==0||_.isRenderTargetTexture||mt.has(_)){const Je=mt.get(_),Ge=mt.get(P);yt.bindFramebuffer(B.READ_FRAMEBUFFER,I),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,st);for(let rn=0;rn<Bt;rn++)Hn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Je.__webglTexture,F,ge+rn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Je.__webglTexture,F),ni?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.__webglTexture,lt,Ke+rn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ge.__webglTexture,lt),F!==0?B.blitFramebuffer(Yt,ae,Yt+Pt,ae+Et,zt,Ie,zt+Pt,Ie+Et,B.COLOR_BUFFER_BIT,B.NEAREST):ni?B.copyTexSubImage3D(ce,lt,zt,Ie,Ke+rn,Yt,ae,Pt,Et):B.copyTexSubImage2D(ce,lt,zt,Ie,Yt,ae,Pt,Et);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ni?_.isDataTexture||_.isData3DTexture?B.texSubImage3D(ce,lt,zt,Ie,Ke,Pt,Et,Bt,Re,an,Pe.data):P.isCompressedArrayTexture?B.compressedTexSubImage3D(ce,lt,zt,Ie,Ke,Pt,Et,Bt,Re,Pe.data):B.texSubImage3D(ce,lt,zt,Ie,Ke,Pt,Et,Bt,Re,an,Pe):_.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,lt,zt,Ie,Pt,Et,Re,an,Pe.data):_.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,lt,zt,Ie,Pe.width,Pe.height,Re,Pe.data):B.texSubImage2D(B.TEXTURE_2D,lt,zt,Ie,Pt,Et,Re,an,Pe);yt.pixelStorei(B.UNPACK_ROW_LENGTH,vn),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ze),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,An),yt.pixelStorei(B.UNPACK_SKIP_ROWS,un),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,hi),lt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&B.generateMipmap(ce),yt.unbindTexture()},this.initRenderTarget=function(_){mt.get(_).__webglFramebuffer===void 0&&Vt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Vt.setTextureCube(_,0):_.isData3DTexture?Vt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Vt.setTexture2DArray(_,0):Vt.setTexture2D(_,0),yt.unbindTexture()},this.resetState=function(){ot=0,Q=0,vt=null,yt.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(t),e.unpackColorSpace=sn._getUnpackColorSpace()}}const Cd={type:"change"},Bh={type:"start"},ap={type:"end"},fa=new Pr,Pd=new hs,vy=Math.cos(70*Tr.DEG2RAD),On=new V,li=2*Math.PI,dn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vl=1e-6;class My extends wg{constructor(t,e=null){super(t,e),this.state=dn.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_r.ROTATE,MIDDLE:_r.DOLLY,RIGHT:_r.PAN},this.touches={ONE:pr.ROTATE,TWO:pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new bn,this._lastTargetPosition=new V,this._quat=new bn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new od,this._sphericalDelta=new od,this._scale=1,this._panOffset=new V,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new V,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sy.bind(this),this._onPointerDown=yy.bind(this),this._onPointerUp=by.bind(this),this._onContextMenu=Py.bind(this),this._onMouseWheel=Ey.bind(this),this._onKeyDown=Ay.bind(this),this._onTouchStart=Ry.bind(this),this._onTouchMove=Cy.bind(this),this._onMouseDown=wy.bind(this),this._onMouseMove=Ty.bind(this),this._interceptControlDown=Ly.bind(this),this._interceptControlUp=Dy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=dn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cd),this.update(),this.state=dn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;On.copy(e).sub(this.target),On.applyQuaternion(this._quat),this._spherical.setFromVector3(On),this.autoRotate&&this.state===dn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=li:n>Math.PI&&(n-=li),i<-Math.PI?i+=li:i>Math.PI&&(i-=li),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(On.setFromSpherical(this._spherical),On.applyQuaternion(this._quatInverse),e.copy(this.target).add(On),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=On.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=On.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fa.origin.copy(this.object.position),fa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fa.direction))<vy?this.object.lookAt(this.target):(Pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),fa.intersectPlane(Pd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Vl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vl||this._lastTargetPosition.distanceToSquared(this.target)>Vl?(this.dispatchEvent(Cd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?li/60*this.autoRotateSpeed*t:li/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){On.setFromMatrixColumn(e,0),On.multiplyScalar(-t),this._panOffset.add(On)}_panUp(t,e){this.screenSpacePanning===!0?On.setFromMatrixColumn(e,1):(On.setFromMatrixColumn(e,0),On.crossVectors(this.object.up,On)),On.multiplyScalar(t),this._panOffset.add(On)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;On.copy(i).sub(this.target);let r=On.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(li*this._rotateDelta.x/e.clientHeight),this._rotateUp(li*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(li*this._rotateDelta.x/e.clientHeight),this._rotateUp(li*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function yy(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Sy(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function by(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ap),this.state=dn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function wy(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _r.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=dn.DOLLY;break;case _r.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=dn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=dn.ROTATE}break;case _r.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=dn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=dn.PAN}break;default:this.state=dn.NONE}this.state!==dn.NONE&&this.dispatchEvent(Bh)}function Ty(s){switch(this.state){case dn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case dn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case dn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Ey(s){this.enabled===!1||this.enableZoom===!1||this.state!==dn.NONE||(s.preventDefault(),this.dispatchEvent(Bh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(ap))}function Ay(s){this.enabled!==!1&&this._handleKeyDown(s)}function Ry(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case pr.ROTATE:if(this.enableRotate===!1){this.state=dn.NONE;break}this._handleTouchStartRotate(s),this.state=dn.TOUCH_ROTATE;break;case pr.PAN:if(this.enablePan===!1){this.state=dn.NONE;break}this._handleTouchStartPan(s),this.state=dn.TOUCH_PAN;break;default:this.state=dn.NONE}break;case 2:switch(this.touches.TWO){case pr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=dn.TOUCH_DOLLY_PAN;break;case pr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=dn.TOUCH_DOLLY_ROTATE;break;default:this.state=dn.NONE}break;default:this.state=dn.NONE}this.state!==dn.NONE&&this.dispatchEvent(Bh)}function Cy(s){switch(this._trackPointer(s),this.state){case dn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case dn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case dn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case dn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=dn.NONE}}function Py(s){this.enabled!==!1&&s.preventDefault()}function Ly(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dy(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Or{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Iy=new el(-1,1,1,-1,0,1);class Ny extends fn{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}}const Uy=new Ny;class kh{constructor(t){this._mesh=new ze(Uy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Iy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Zc extends Or{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ai?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Lo.clone(t.uniforms),this.material=new ai({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new kh(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ld extends Or{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Oy extends Or{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Fy{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Nt);this._width=n.width,this._height=n.height,e=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zc(Aa),this.copyPass.material.blending=Fs,this.timer=new hg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ld!==void 0&&(o instanceof Ld?n=!0:o instanceof Oy&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const pa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class By extends Or{constructor(){super(),this.isOutputPass=!0,this.uniforms=Lo.clone(pa.uniforms),this.material=new Hf({name:pa.name,uniforms:this.uniforms,vertexShader:pa.vertexShader,fragmentShader:pa.fragmentShader}),this._fsQuad=new kh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},sn.getTransfer(this._outputColorSpace)===pn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ch&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ky extends Or{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Me}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const zy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Cr extends Or{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Nt(t.x,t.y):new Nt(256,256),this.clearColor=new Me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(r,o,{type:Qn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new ti(r,o,{type:Qn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new ti(r,o,{type:Qn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=zy;this.highPassUniforms=Lo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ai({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Lo.clone(Aa.uniforms),this.blendMaterial=new ai({uniforms:this.copyUniforms,vertexShader:Aa.vertexShader,fragmentShader:Aa.fragmentShader,premultipliedAlpha:!0,blending:Ri,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Me,this._oldClearAlpha=1,this._basic=new Kn,this._fsQuad=new kh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Nt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Cr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Cr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);const i=[],r=[];for(let o=1;o<t;o+=2){const a=e[o],l=o+1<t?e[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new ai({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Nt(.5,.5)},direction:{value:new Nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ai({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Cr.BlurDirectionX=new Nt(1,0);Cr.BlurDirectionY=new Nt(0,1);function zh(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new fn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){const d=s[h];let f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let f=0;f<s.length;++f){const u=s[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Dd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][f]);const p=Dd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Dd(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Vn(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);a.setComponent(f+d,p,v)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Id(s,t){if(t===n0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===zc||t===df){let e=s.getIndex();if(e===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===zc)for(let r=1;r<=n;r++)i.push(e.getX(0)),i.push(e.getX(r)),i.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(e.getX(r)),i.push(e.getX(r+1)),i.push(e.getX(r+2))):(i.push(e.getX(r+2)),i.push(e.getX(r+1)),i.push(e.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}const $n={fov:34,near:.5,far:900,home:{target:[0,0,2],position:[46,70,96]},minDistance:6,maxDistance:150,minPolarAngle:.12,maxPolarAngle:1.3,targetRadius:52,targetMinY:0,targetMaxY:4,minHeight:1.2},Hy={library:[-.38,.92],court:[1,0]};function Gy(s,t){const e=yi[s],n=e.kind==="house"?Math.max(e.w,e.d)*1.15+8:e.r*1.6+7,i=Hy[s]??t,r=Math.hypot(i[0],i[1]),[o,a]=r>0?[i[0]/r,i[1]/r]:[.45,.9];return{target:[e.x,1,e.z],position:[e.x+o*n,n*.85,e.z+a*n]}}function Vy(s,t,e){if(!e||s<=0||t<=0)return null;const{left:n,right:i,top:r,bottom:o}=e;if(n+i>=s||r+o>=t)return null;const a=(i-n)/2,l=(o-r)/2;return a===0&&l===0?null:{x:a,y:l}}const Nd={x:0,y:0},Jc=250;function Ud(s,t,e,n){if(n||e>=Jc)return t;const r=1-(1-Math.max(0,e)/Jc)**3;return{x:s.x+(t.x-s.x)*r,y:s.y+(t.y-s.y)*r}}const Wl={cold:"#5a2a10",one:"#f08a3c",busy:"#ffb15a"},Wy=4;function Xy(s){const t=Math.max(0,Math.min(s,Wy));return{mouth:t===0?Wl.cold:t===1?Wl.one:Wl.busy,heat:.25+t*.35}}const Yy=(s,t)=>t?0:Math.sin(s*9)*.08+Math.sin(s*23)*.05,lp={walk:"walk",type:"play_mobile_game",smash:"play_mobile_game",sit:"sit",readsit:"sit",drink:"sit",raise:"raise_hand"},Hh=new Set(["type","smash","readsit","sit","drink"]),qy=s=>lp[s]??"idle";function Ky(s){return s.walking?"walk":s.needsYou&&s.hasRaise?"raise":s.needsYou||s.held?Hh.has(s.pose)?"sit":"idle":s.pose}const Zy=new Set(["thinking","reading","writing","waiting"]);function Jy(s,t){return!t.walking&&!t.held&&t.spot===oo[s]&&t.state!==null&&Zy.has(t.state)}const $y=.55,jy={designer:[-1.6,-.5],frontend:[-2.1,-.5],backend:[1.1,-.5],reviewer:[2.4,-.5]},ma=s=>{const t=Yn[oo[s]],[e,n]=jd(yi[t.room],...jy[s]);return{x:e,z:n,ry:Math.atan2(t.x-e,t.z-n)}},$c={designer:ma("designer"),frontend:ma("frontend"),backend:ma("backend"),reviewer:ma("reviewer")},Qy=s=>Object.keys($c).filter(t=>s.specialists[t].length>0),jc={lead:["garden-pond","court-well","yard-2"],designer:["garden-easel","garden-pond"],frontend:["yard-1","tavern-1"],backend:["tavern-2","yard-2"],reviewer:["court-bench","tavern-1"]},t1={lead:[8e3,15e3],others:[45e3,9e4]},e1=new Set(["frontend","backend"]);function Xa(s,t,e){const{room:n,pose:i}=Yn[t],r=e1.has(s)?n==="yard"?"sparks":i==="drink"?"mug":null:null;return{spot:t,clip:qy(i),prop:r,ms:e}}function n1(s,t,e){let n=(s^Math.imul(e+1,2654435761))>>>0;for(const i of t)n=Math.imul(n^i.charCodeAt(0),2246822507)>>>0;return()=>{n=n+1831565813>>>0;let i=n;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function Od(s,t,{seed:e,from:n=null,taken:i=new Set,reducedMotion:r=!1}){if(r)return Xa(s,Es[s],Number.POSITIVE_INFINITY);const o=n1(e,s,t),a=jc[s],l=Math.floor(o()*a.length),c=p=>!i.has(p),h=a.map((p,v)=>a[(l+v)%a.length]),d=h.find(p=>c(p)&&p!==n)??h.find(c)??Es[s],[f,u]=t1[s==="lead"?"lead":"others"];return Xa(s,d,Math.round(f+o()*(u-f)))}function i1(s,t,e,n,{seed:i,reducedMotion:r}){const o={},a={},l=c=>new Set(jh.filter(h=>h!==c).map(h=>o[h]?.act.spot??s[h]?.act.spot??e[h].to??e[h].spot));for(const c of jh){if(!t.has(c))continue;const h=e[c],d=s[c];if(!d){const v=Od(c,0,{seed:i,reducedMotion:r}).ms,m=l(c);if(!h.walking&&jc[c].includes(h.spot)&&!m.has(h.spot)){o[c]={n:0,act:Xa(c,h.spot,v),since:n};continue}const g=m.has(Es[c])?jc[c].find(y=>!m.has(y))??Es[c]:Es[c];o[c]={n:0,act:Xa(c,g,v),since:null},g!==Es[c]&&(a[c]=g);continue}const f=!h.walking&&h.spot===d.act.spot,u=d.since??(f?n:null);if(u===null||n-u<d.act.ms){o[c]=u===d.since?d:{...d,since:u};continue}const p=Od(c,d.n+1,{seed:i,from:d.act.spot,taken:l(c),reducedMotion:r});o[c]={n:d.n+1,act:p,since:null},p.spot!==h.spot&&(a[c]=p.spot)}return{runs:o,to:a}}const s1=2.5,Fd=3e3,Xi=(s,t=Number.NEGATIVE_INFINITY)=>({spot:s,since:t,walk:null,holdUntil:null,next:null}),Gh=s=>({x:Yn[s].x,z:Yn[s].z});function r1(s,t){const e=Yn[s],n=e.viaW?[{x:e.viaW[0],z:e.viaW[1],leave:e.anchor}]:[];return[Gh(s),...n,...va(e.anchor,t)]}const o1=s=>s.slice(1).reduce((t,e,n)=>t+Math.hypot(e.x-s[n].x,e.z-s[n].z),0);function Vh(s,t){let e=Math.max(0,t)/1e3*s.speed;const n=s.path;for(let r=1;r<n.length;r++){const o=n[r-1],a=n[r],l=Math.hypot(a.x-o.x,a.z-o.z);if(e<l-1e-9){const c=e/l;return{x:o.x+(a.x-o.x)*c,z:o.z+(a.z-o.z)*c,next:r,arrived:!1,heading:Math.atan2(a.x-o.x,a.z-o.z)}}e-=l}const i=n[n.length-1];return{x:i.x,z:i.z,next:n.length,arrived:!0,heading:Yn[s.to].ry}}function a1(s,t,e){const n=Vh(s,e-s.startedAt),i={x:n.x,z:n.z},r=s.path[n.next];return r?.node?[i,...va(r.node,t)]:r?.leave?[i,r,...va(r.leave,t)]:[i,...va(Yn[s.to].anchor,t)]}function cp(s,t){return!s.walk||!Vh(s.walk,t-s.walk.startedAt).arrived?s:Xi(s.walk.to,s.walk.startedAt+o1(s.walk.path)/s.walk.speed*1e3)}const hp=(s,t,e,n)=>({...Xi(s,e),walk:{path:r1(s,t),to:t,startedAt:e,speed:n}});function Xl(s,t,e,n,i,r){const o=cp(s,e);return o.walk?o.walk.to===t?o:i?Xi(t,e):{...o,walk:{path:a1(o.walk,t,e),to:t,startedAt:e,speed:n*s1}}:o.holdUntil!==null?t===o.spot?Xi(o.spot,o.since):{...o,next:t}:r&&o.spot===r&&t!==r&&e-o.since<Fd?{...o,next:t,holdUntil:o.since+Fd}:o.spot===t?o:i?Xi(t,e):hp(o.spot,t,e,n)}function Yl(s,t,e,n){return s.walk?cp(s,t):s.holdUntil===null||t<s.holdUntil?s:s.next?n?Xi(s.next,t):hp(s.spot,s.next,t,e):{...s,holdUntil:null}}function up(s,t){return s.walk?Xi(s.walk.to,t):s.holdUntil!==null?Xi(s.next??s.spot,t):s}function l1(s,t,e){if(e){const i=up(s,t).spot;return{...Gh(i),spot:i,track:!1}}const n=Qc(s,t);return{x:n.x,z:n.z,spot:s.walk?s.walk.to:s.spot,track:n.walking}}const ql=(s,t)=>s.holdUntil!==null&&t<s.holdUntil;function Qc(s,t){if(!s.walk)return{...Gh(s.spot),heading:Yn[s.spot].ry,walking:!1};const{x:e,z:n,heading:i,arrived:r}=Vh(s.walk,t-s.walk.startedAt);return{x:e,z:n,heading:i,walking:!r}}const{PI:en}=Math,Bd=s=>{const t=Math.max(0,Math.min(1,s));return t*t*(3-2*t)};function c1(s,t,e,n,i){const{scene:r,M:o,COL:a,TEX:l,UP:c,toon:h,glow:d,mesh:f,at:u,rot:p,put:v,rr:m,pick:g,tiled:y,instanced:T}=s,{FLAGS:S,SPINNERS:L,skull:R,horns:M,flame:b,anvil:z,weaponRack:O,brazier:K,poleBanner:nt,skullPole:tt,barrel:I,well:st,bench:ot,stall:Q,lampPost:vt,crate:rt,sack:W,torch:_t,dummy:kt,target:oe,hay:bt,easel:Ht,candle:$t,plantFlora:ue,bunk:qt,chest:ne,hangingBanner:Oe,table:pe,partition:xe,wolf:Te,spikes:Rt,cart:Kt,fence:Zt,skullCandle:ie,tent:Dt,signPost:Ae}=t,{patch:Xt}=e,{buildHouse:Fe,inH:re,outH:ye,onWall:B}=n,Qt=new Rr({color:0,emissive:"#ff7a24",emissiveIntensity:1.4,roughness:1}),Gt=new Rr({color:0,emissive:"#ffd890",emissiveIntensity:2,roughness:1}),{fireLight:gt,chimneyTop:yt,emberBase:ee}=(()=>{const et=yi.forge,Z=new At;Z.position.set(et.x,0,et.z),r.add(Z),r.add(i.forge);const ht=-.6,Lt=new At;Lt.position.set(0,.16,ht),Z.add(Lt),Lt.add(u(f(new Ci(1,24,0,en),Qt,!1),0,1.05,1.705)),Lt.add(u(f(new cn(2,1.05),Qt,!1),0,.53,1.705)),Lt.add(u(f(new cn(1.4,.45),Gt,!1),0,.32,1.71));{const at=new At;for(let ct=0;ct<4;ct++)at.add(u(f(new It(.9-ct*.08,.14,1.2-ct*.1),ct%2?o.redD:h("#5a3a2a")),0,.5+ct*.16,0));at.add(u(f(new It(1,.08,1.3),o.wood),0,.45,0)),at.add(p(u(f(new te(.06,.1,1.2,8),o.iron),.7,.8,0),0,0,en/2)),Lt.add(u(at,-2.9,0,.2))}const x=new Vi("#ff8a3a",14,16,2);x.position.set(0,1.4,2.8),Lt.add(x),Lt.updateMatrixWorld(!0);const H=Lt.localToWorld(new V(0,10.9,-.5)),J=Lt.localToWorld(new V(0,1,2));v(Z,z(),-2.9,2.9,Qd(-2.9,2.9,-3.9,3.9)+en/2,.16);{const at=new At;at.add(u(f(new It(1.5,.55,.7),o.wood),0,.27,0)),at.add(p(u(f(new cn(1.35,.55),h("#3f6f8a",{emissive:"#28485a",emissiveIntensity:.4}),!1),0,.52,0),-en/2,0,0)),v(Z,at,3.5,3,-.5,.16)}const U=[];for(let at=0;at<40;at++)U.push({x:3.9+m(-.8,.8),y:.16+m(.05,.4),z:-2.4+m(-.7,.7),sx:m(.14,.22),sy:m(.1,.18),sz:m(.14,.22),ry:m(0,3),c:g(["#2e2a2c","#3a3538","#262224"])});T(new Hi(1,0),U,{});for(let at=0;at<6;at++)Z.add(u(f(new on(.05,6,4),d("#ff6a20",2.4),!1),3.9+m(-.5,.5),.3+m(0,.25),-2.4+m(-.4,.4)));v(Z,O(4),-5.3,-2,Math.atan2(5.3,2),.16),v(Z,O(4),5.7,.9,-en/2,.16);{const at=new At;at.add(u(f(new It(.9,.5,.5),o.wood),0,.25,0));const ct=u(p(f(new te(.45,.45,.16,18),h("#8a8078")),0,0,en/2),0,.8,0);at.add(ct),v(Z,at,-4.8,.2,.4,.16)}for(const at of[.4,2,3.9,5.2])v(Z,K(0),Math.cos(at)*6.9,Math.sin(at)*6.9,0,.16);return v(Z,nt(4),-1.9,-3.8,0,.16),v(Z,nt(4),1.9,-3.8,0,.16),v(Z,tt(2.6),6,-3.6,0,.16),v(Z,I(),-6,2,0,.16),{fireLight:x,chimneyTop:H,emberBase:J}})();{const et=yi.court,Z=new At;Z.position.set(et.x,0,et.z),r.add(Z),v(Z,st(),-5.8,2),v(Z,ot(1.9,!0),-5.2,-4,0),v(Z,Q(),6.2,1.2,-en/2);{const ht=new At;for(const Lt of[-1,1])ht.add(u(f(new It(.12,2.2,.12),o.woodD),Lt*.8,1.1,0));ht.add(u(f(new It(1.8,1.1,.08),o.wood),0,1.55,0));for(let Lt=0;Lt<6;Lt++)ht.add(u(p(f(new cn(.34,.42),h(g(["#e6d9bc","#d8c8a0","#efe4cc"])),!1),0,0,m(-.15,.15)),-.6+Lt%3*.6,1.8-Math.floor(Lt/3)*.5,.05));ht.add(p(u(f(new It(2.1,.08,.4),o.red),0,2.2,.08),.4,0,0)),v(Z,ht,5.6,-5.4,-en/2)}v(Z,vt(6),-5.8,-1),v(Z,I(),8,-.6),v(Z,rt(.55),3.8,3.4,.3),v(Z,W(),4.4,3),v(Z,tt(2.4),-7.8,6);{const ht=new At;ht.add(u(f(new It(1.6,.5,.6),o.wood),0,.25,0)),ht.add(p(u(f(new cn(1.45,.45),h("#3f6f8a"),!1),0,.47,0),-en/2,0,0)),v(Z,ht,-7.6,3.6,en/2)}Xt("dirt",et.x-4,et.z+.5,4.4,5.6,0,.013)}{const et=yi.yard;if(et.kind==="house")throw new Error("the yard is an open area");const Z=et.gate??0,ht=new At;ht.position.set(et.x,0,et.z),r.add(ht),Xt("sand",et.x,et.z,et.r+.6,et.r+.6,0,.014,5),ht.add(i.yard);{const Lt=new At,x=Math.cos(Z),H=Math.sin(Z);Lt.position.set(x*et.r,0,H*et.r),Lt.rotation.y=Math.atan2(x,H);for(const J of[-1,1])Lt.add(u(_t(),J*1.55,2,.24));ht.add(Lt),v(ht,tt(2.6),x*(et.r+1.6)-H*2.2,H*(et.r+1.6)+x*2.2),v(ht,tt(2.2),x*(et.r+1.6)+H*2.2,H*(et.r+1.6)-x*2.2)}v(ht,kt(),-3.2,2.1,en),v(ht,kt(),1.6,3.2,en),v(ht,oe(),4.4,3.6,Math.atan2(-4.4,-3.6)),v(ht,O(4),-5.4,-2.6,Math.atan2(5.4,2.6)),v(ht,bt(),-5.6,3.8,.4),v(ht,bt(),-4.8,4.7,1.2),v(ht,p(bt(.36),0,0,0),-5.1,4.2,.8).position.y=.72;for(const Lt of[2,3.4,4.6])v(ht,nt(3.4),Math.cos(Lt)*(et.r-.7),Math.sin(Lt)*(et.r-.7),Math.atan2(-Math.cos(Lt),-Math.sin(Lt)));v(ht,ot(1.8,!1),3,-4.6,Math.atan2(-3,4.6)),v(ht,I(),-.6,-5.8),v(ht,K(0,.9),Math.cos(Z)*(et.r-1.2)-Math.sin(Z)*1.8,Math.sin(Z)*(et.r-1.2)+Math.cos(Z)*1.8)}const mt={x:-30,z:-20,r:2.6,mouthA:0},Vt=l.ripple;Vt.wrapS=Vt.wrapT=wi;const C=new Me("#1f5f8c"),w=new Me("#6fb6d2"),k=new Me("#a6d8e6"),wt="#bdb3c4",it=et=>new Kn({map:Vt,color:wt,vertexColors:!0,side:Sn,polygonOffset:!0,polygonOffsetFactor:-1-et,polygonOffsetUnits:-4-et*4}),pt=new Me;function Ct(et,Z,ht){const Lt=Math.hypot(et-mt.x,Z-mt.z),x=Bd(1-Lt/mt.r);return pt.copy(w).lerp(C,x*.95),ht&&pt.lerp(k,ht*Bd((Lt-mt.r)/1.2)*.45),[pt.r*1.27,pt.g*1.27,pt.b*1.27]}const dt=2.2;{const Lt=[],x=[],H=[],J=[],U=(N,A)=>{Lt.push(N,.045,A),x.push(...Ct(N,A,0)),H.push(N/dt,A/dt)};U(mt.x,mt.z);for(let N=1;N<=5;N++)for(let A=0;A<72;A++){const xt=A/72*2*en,_=mt.r*N/5;U(mt.x+Math.cos(xt)*_,mt.z+Math.sin(xt)*_)}for(let N=0;N<72;N++)J.push(0,1+(N+1)%72,1+N);for(let N=1;N<5;N++)for(let A=0;A<72;A++){const xt=1+(N-1)*72+A,_=1+(N-1)*72+(A+1)%72,P=xt+72,G=_+72;J.push(xt,_,P,_,G,P)}const at=new fn;at.setAttribute("position",new De(Lt,3)),at.setAttribute("color",new De(x,3)),at.setAttribute("uv",new De(H,2)),at.setIndex(J),r.add(f(at,it(0),!1));const ct=Ca,Jt=ct[0],Se=Math.hypot(Jt[0]-mt.x,Jt[1]-mt.z),he=(Jt[0]-mt.x)/Se,Ee=(Jt[1]-mt.z)/Se;mt.mouthA=Math.atan2(Ee,he);const le=[];for(let N=mt.r-1.2;N<Se-.2;N+=.3)le.push([mt.x+he*N,mt.z+Ee*N]);le.push(...ct);const He=.7,me=mt.r*mt.r,jt=Math.sqrt(me-1.5*1.5),we=mt.r+.8,_n=-(jt/1.5)*(we-jt),wn=N=>{const A=le[N],xt=Math.hypot(A[0]-mt.x,A[1]-mt.z);if(xt<=jt)return Math.sqrt(Math.max(0,me-xt*xt))-.02;if(xt>=we)return He;const _=(xt-jt)/(we-jt),P=_*_,G=P*_;return(2*G-3*P+1)*1.48+(G-2*P+_)*_n+(-2*G+3*P)*He},Wn=[],ei=[],E=[],D=[],X=[-1,-.5,0,.5,1];for(let N=0;N<le.length;N++){const A=le[Math.max(0,N-1)],xt=le[Math.min(le.length-1,N+1)],_=le[N],P=Math.hypot(xt[0]-A[0],xt[1]-A[1])||1,G=-(xt[1]-A[1])/P,$=(xt[0]-A[0])/P,F=wn(N);for(const lt of X){const Pt=_[0]+G*lt*F,Et=_[1]+$*lt*F;Wn.push(Pt,.05,Et),ei.push(...Ct(Pt,Et,Math.abs(lt))),E.push(Pt/dt,Et/dt)}if(N>0)for(let lt=0;lt<4;lt++){const Pt=(N-1)*5+lt,Et=Pt+1,Bt=N*5+lt,Yt=Bt+1;D.push(Pt,Bt,Et,Et,Bt,Yt)}}const j=new fn;j.setAttribute("position",new De(Wn,3)),j.setAttribute("color",new De(ei,3)),j.setAttribute("uv",new De(E,2)),j.setIndex(D),r.add(f(j,it(1),!1));const ft=[];for(let N=1;N<le.length-1;N+=2){const A=le[N];if(Math.hypot(A[0]-mt.x,A[1]-mt.z)<mt.r+.9)continue;const xt=le[N-1],_=le[N+1],P=Math.hypot(_[0]-xt[0],_[1]-xt[1])||1,G=-(_[1]-xt[1])/P,$=(_[0]-xt[0])/P,F=wn(N)+.16;for(const lt of[-1,1])ft.push({x:A[0]+G*lt*F,y:.06,z:A[1]+$*lt*F,sx:m(.25,.42),sy:m(.15,.25),sz:m(.25,.4),ry:m(0,3),c:g(["#8d837a","#80766e","#968b81","#6e665f"])})}T(new Hi(1,0),ft,{})}for(const et of e.crossings){const Z=i.bridge.clone();Z.position.set(et.x,0,et.z),Z.rotation.y=et.ang,Z.scale.x=(et.len+.6)/3.4,r.add(Z)}{const et=yi.garden;if(et.kind==="house")throw new Error("the garden is an open area");const Z=new At;Z.position.set(et.x,0,et.z),r.add(Z);const ht=Math.atan2(4.6,5.6);Z.add(i.garden);{const U=Math.cos(ht)*et.r,at=Math.sin(ht)*et.r,ct=new At;ct.position.set(U,0,at),ct.rotation.y=Math.atan2(Math.cos(ht),Math.sin(ht)),ct.add(u(vt(0).children[2].clone(),0,2.6,0)),Z.add(ct)}const Lt=[],x=[];for(let U=0;U<26;U++){const at=U/26*2*en;let ct=Math.abs(at-mt.mouthA);ct=Math.min(ct,2*en-ct),!(ct<.62)&&Lt.push({x:mt.x+Math.cos(at)*2.75,y:.08,z:mt.z+Math.sin(at)*2.75,sx:m(.25,.4),sy:m(.15,.25),sz:m(.25,.35),ry:m(0,3),c:g(["#8d837a","#80766e","#968b81"])})}for(let U=0;U<7;U++)x.push({x:mt.x+m(-1.6,1.6),y:.065,z:mt.z+m(-1.4,1.4),sx:m(.8,1.2),sz:m(.8,1.2),c:g(["#5f8a4a","#6e9452"])});T(new Hi(1,0),Lt,{}),T(new te(.22,.22,.02,12),x,{}),v(Z,Ht(),2.2,-4.3,Math.atan2(3-2.2,-3.4- -4.3)),v(Z,ot(1.6,!0),-4.4,4.4,Math.atan2(3.4,-4.4));for(const[U,at]of[[-5.6,-2.2],[4.9,-.6]]){const ct=new At;ct.add(u(f(new te(.22,.28,.9,6),o.stone),0,.45,0)),ct.add(u(f(new It(.5,.36,.5),o.stone),0,1.08,0)),ct.add(u(f(new It(.3,.2,.52),d("#ffc070",1.6),!1),0,1.08,0)),ct.add(u(f(new Pn(.48,.36,4),o.redD),0,1.44,0)),v(Z,ct,U,at,en/4)}{const U=new At;U.add(u(f(new It(.9,.6,.6),o.stone),0,.3,0)),U.add(u(R(.26),0,.75,0));for(const at of[-1,1])U.add(u($t(.18),at*.3,.6,.12));v(Z,U,-4.4,-5.4,Math.atan2(4.4,5.4))}ue("tree_willow",1,et.x-6.2,et.z-2.8),ue("tree_cherry",.95,et.x+5.3,et.z-4.9),ue("tree_fruit",.85,et.x-3,et.z+6.2);const H=[];let J=0;for(;H.length<90&&J<4e3;){J++;const U=m(0,2*en),at=m(5.3,6.7),ct=Math.cos(U)*at,Jt=Math.sin(U)*at;Math.min(Math.abs(U-ht),2*en-Math.abs(U-ht))<.35||Math.hypot(ct-3,Jt+3.4)<1.3||Math.hypot(ct-2.2,Jt+4.3)<1||H.push({x:et.x+ct,y:.18,z:et.z+Jt,sx:.9,sy:.9,sz:.9,c:g([a.red,a.bone,"#d98a3a",a.redL,"#e8c860"])})}T(new on(.11,8,6),H,{})}const St=y(l.water,1,6),Ut=[];{const et=Ca,[Z,ht]=et[et.length-1],[Lt,x]=et[et.length-3],H=Math.hypot(Z-Lt,ht-x),J=(Z-Lt)/H,U=(ht-x)/H,at=new ze(new cn(1.4,40),new Kn({map:St,color:"#acb5c8",transparent:!0,opacity:.85,side:Sn,depthWrite:!1}));at.position.set(Z+J*.9,-20+.05,ht+U*.9),at.rotation.y=Math.atan2(J,U),r.add(at);const ct=new gs({map:l.soft,color:"#ffffff",transparent:!0,opacity:.5,depthWrite:!1});for(let Jt=0;Jt<9;Jt++){const Se=new Wi(ct);Se.position.set(Z+J*m(1,2.4),m(-38,-30),ht+U*m(1,2.4)+m(-1,1)),Se.scale.setScalar(m(3,5.5)),r.add(Se),Ut.push(Se)}for(let Jt=0;Jt<4;Jt++){const Se=new Wi(ct);Se.position.set(Z+J*1,m(-.6,.3),ht+U*1+m(-.5,.5)),Se.scale.setScalar(m(1,1.6)),r.add(Se),Ut.push(Se)}}for(const et of sh)if(et.kind==="hut"){const Z=Fe({...et,wallH:2.5},{id:et.id,pitch:.66,chimney:et.id==="barracks"?[1.4,-.6]:null});if(et.id==="barracks"&&(re(Z,qt(),-1.6,-.9),re(Z,qt(),.4,-.9),re(Z,ne(),2.2,-1.6,-en/2),re(Z,K(0,.7),2.3,1.2),B(Z,"W",O(3),0,Xe,.3),B(Z,"S",Oe(.8,1.3),1.6,Xe+2.3,.04)),et.id==="store"){re(Z,pe(1.6,.6,.9,o.wood),-1.2,-1.3);for(let ht=0;ht<4;ht++)re(Z,rt(.45),-1.8+ht*.4,-1.3).position.y=Xe+.95;re(Z,I(),1.6,-1.2),re(Z,I(.9),1.9,-.4),re(Z,W(),.6,-1.3),re(Z,W(),1,.6),re(Z,rt(.6),-1.8,.8,.3)}if(et.id==="stable"){const ht=f(new cn(et.w-.6,et.d-.6),o.straw,!1);ht.rotation.x=-en/2,re(Z,ht,0,0).position.y=Xe+.01;for(const Lt of[-1,1.2])re(Z,xe(2.2,1.1),Lt,-.6);re(Z,Te(),-2.2,-.3,.4),re(Z,Te(),.1,-.5,-.5).scale.setScalar(.9),re(Z,bt(),2.4,-1,.2);{const Lt=new At;Lt.add(u(f(new It(1.2,.4,.45),o.wood),0,.2,0)),Lt.add(p(u(f(new cn(1.1,.36),h("#3f6f8a"),!1),0,.38,0),-en/2,0,0)),re(Z,Lt,2.2,1)}}if(et.id==="granary"){for(let ht=0;ht<6;ht++)re(Z,W(),-1.4+ht%3*.5,-1.2+Math.floor(ht/3)*.55);re(Z,I(),1.5,-1.1);{const ht=f(new It(1.2,.8,.8),o.wood);ht.position.y=.4;const Lt=new At;Lt.add(ht),Lt.add(u(f(new It(1.1,.05,.7),o.straw),0,.78,0)),re(Z,Lt,1.2,.7)}}et.id==="barracks"&&(ye(Z,O(4),-1.4,3.3),ye(Z,Rt(2.6),3.8,3,.6),ye(Z,nt(3),3.6,.6),ye(Z,tt(2.4),-3.8,2.4)),et.id==="store"&&(ye(Z,rt(.7),-1.6,2.8,.2),ye(Z,rt(.5),-.9,3.1,.7),ye(Z,W(),.6,2.9),ye(Z,W(),1.1,3.2),ye(Z,I(),2.3,2.9)),et.id==="stable"&&(ye(Z,bt(),-2.8,2.6,.3),ye(Z,bt(),-2,3,1.1),ye(Z,Kt(),2,3.4,-.3),Zt(Z.g,[[-3.2,4.4],[3.2,4.4]],.9)),et.id==="granary"&&(ye(Z,W(),-1.2,2.6),ye(Z,W(),-.6,2.9),ye(Z,W(),-1,3.3),ye(Z,I(.9),1.6,2.7))}else if(et.kind==="windmill"){const Z=new At;Z.position.set(et.x,0,et.z),Z.add(u(f(new te(1.7,2.4,6.6,18),h("#ffffff",{map:y(l.castleWall,3,2.2)})),0,3.3,0)),Z.add(u(f(new Pn(2.3,2.8,18),h("#ffffff",{map:y(l.roof,4,1.5)})),0,7.9,0)),Z.add(u(f(new It(1,1.7,.2),o.woodD),0,.85,2.25));for(const[Lt,x]of[[.6,3.6],[-.9,4.8]])Z.add(u(p(f(new It(.5,.6,.1),o.pane,!1),0,Lt,0),Math.sin(Lt)*2,x,Math.cos(Lt)*2));const ht=u(new At,0,6.2,2);ht.add(p(f(new te(.22,.22,.5,10),o.woodD),en/2,0,0));for(let Lt=0;Lt<4;Lt++){const x=new At;x.rotation.z=Lt*en/2,x.add(u(f(new It(.12,4.4,.08),o.woodD),0,2.3,.2)),x.add(u(f(new It(.9,3.4,.04),h("#e3d5b6",{side:Sn})),.5,2.6,.24)),x.add(u(f(new It(.06,3.4,.06),o.wood),.95,2.6,.26)),ht.add(x)}Z.add(ht),L.push({o:ht,axis:"z",v:.5}),Z.add(u(W(),-1.6,0,2.6)),Z.add(u(W(),-2.2,0,2.2)),r.add(Z)}else if(et.kind==="watch"){const Z=new At;Z.position.set(et.x,0,et.z),Z.add(i.watch),Z.add(u(K(0,.7),.6,6.5,-.6)),r.add(Z)}else if(et.kind==="shrine"){const Z=new At;Z.position.set(et.x,0,et.z),Z.add(i.altar);for(const ht of[.9,2.5,4.1,5.6])Z.add(u(ie(),Math.cos(ht)*1.4,0,Math.sin(ht)*1.4));Z.add(u(K(0,.8),1.6,0,1.4)),r.add(Z),Xt("dirt",et.x,et.z,3.4,3.4,0,.013)}else{const Z=new At;Z.position.set(et.x,0,et.z),Z.add(u(p(Dt(1.8,2.5,"#7a5a40"),0,Math.atan2(2.2,-1.6),0),-2.2,0,1.6)),Z.add(u(p(Dt(1.6,2.3,"#6a2a22"),0,Math.atan2(-2,-2.2),0),2,0,2.2));for(let ht=0;ht<8;ht++){const Lt=ht/8*2*en;Z.add(u(f(new Hi(.18,0),o.stone),Math.cos(Lt)*.55,.1,Math.sin(Lt)*.55))}for(let ht=0;ht<3;ht++)Z.add(p(u(f(new te(.07,.07,.8,6),o.woodD),0,.12,0),en/2,ht*1.05,0));b(Z,0,.12,0,1.8);for(const ht of[.6,2.4,4.4])Z.add(u(p(f(new te(.2,.2,1.4,8),o.wood),0,-ht,en/2),Math.cos(ht)*1.6,.2,Math.sin(ht)*1.6));Z.add(u(tt(2.4),-3.2,0,-1.2)),Z.add(u(I(),3.1,0,-.8)),r.add(Z),Xt("dirt",et.x,et.z,4.2,4,0,.013)}function q(et,Z,ht,Lt=.018,x=o.dark){const H=new V(...Z),J=new V(...ht),U=H.distanceTo(J),at=f(new te(Lt,Lt,U,5),x,!1);return at.position.copy(H).add(J).multiplyScalar(.5),at.quaternion.setFromUnitVectors(c,J.clone().sub(H).normalize()),et.add(at),at}function Tt(){const et=new At,Z=f(new on(1,22,12,0,en*2,en/2,en/2),h("#ffffff",{map:l.planks}));Z.scale.set(2.7,1,1.15),et.add(Z);const ht=f(new te(1,1,.1,24),o.woodL);ht.scale.set(2.62,1,1.1),et.add(u(ht,0,.02,0));const Lt=f(new Cn(1,.06,6,36),o.woodD);Lt.rotation.x=en/2,Lt.scale.set(2.68,1.13,1),Lt.position.y=.14,et.add(Lt),et.add(p(u(f(new te(.05,.08,1.6,8),o.woodD),3.2,.5,0),0,0,-1.2)),et.add(u(p(R(.32),0,en/2,0),2.75,.32,0)),et.add(u(p(M(.8),0,en/2,0),2.75,.42,0)),et.add(u(f(new te(.07,.09,2.8,8),o.woodD),.3,1.4,0));const x=u(new At,.3,2.85,0);x.add(u(f(new It(.9,.36,.02),o.red),.45,0,0)),et.add(x),S.push(x);const H=u(new At,-1.5,.06,0);H.add(u(f(new It(1.1,.8,1.1),h("#ffffff",{map:l.planks})),0,.4,0)),H.add(u(p(f(new te(.75,.75,1.3,3),h("#ffffff",{map:l.roof})),0,0,en/2),0,1.05,0)),H.add(u(f(new It(.3,.3,.04),o.pane,!1),.56,.5,0)),et.add(H);const J=f(new on(1,24,16),h("#ffffff",{map:l.balloon}));J.scale.set(3.6,1.5,1.7),J.position.y=4.4,et.add(J);const U=f(new Cn(1,.05,6,40),o.bone);U.rotation.x=en/2,U.scale.set(3.62,1.72,1),U.position.y=4.1,et.add(U);for(const[ct,Jt,Se,he]of[[2.6,1.15,2,.9],[2.6,-1.15,2,-.9],[-2.6,1.15,-2,.9],[-2.6,-1.15,-2,-.9],[0,1.7,0,1.12],[0,-1.7,0,-1.12]])q(et,[ct,4.05,Jt],[Se,.16,he]);const at=u(new At,-2.95,.65,0);at.add(p(f(new te(.1,.1,.3,8),o.iron),0,0,en/2));for(let ct=0;ct<3;ct++){const Jt=u(new At,0,0,0);Jt.rotation.x=ct/3*en*2,Jt.add(u(p(f(new It(.04,.75,.16),o.wood),.2,0,0),-.05,.4,0)),at.add(Jt)}et.add(at),L.push({o:at,axis:"x",v:7}),et.add(u(f(new It(.06,.9,.7),o.redD),-2.75,.1,0));for(const ct of[2.4,-2.4])et.add(u(f(new on(.1,8,6),d("#ffc070",2.2),!1),ct,.5,0));return et.add(u(rt(.45),1.3,.07,.4)),et.add(u(I(.6),1.2,.07,-.45)),et}const ut=Tt(),Wt=Tt();{const et=Os.find(he=>he.id==="dock");if(!et)throw new Error("no dock road");const Z=et.line,[ht,Lt]=Z[Z.length-1],[x,H]=Z[Z.length-4],J=Math.hypot(ht-x,Lt-H),U=(ht-x)/J,at=(Lt-H)/J,ct=new At;ct.position.set(ht,0,Lt),ct.rotation.y=Math.atan2(U,at),r.add(ct),ct.add(i.dock),ct.add(u(rt(.55),2.8,1.17,6.8));for(const[he,Ee]of[[-1.5,3.2],[1.5,7.7],[-1.5,7.7]])ct.add(u(f(new on(.12,8,6),d("#ffc070",2.2),!1),he,1.32,Ee));ct.add(u(rt(.6),-.85,.22,1.3)),ct.add(u(rt(.45),-.75,.22,2)),ct.add(u(I(.85),.85,.22,1)),ct.add(u(W(),.6,.22,3.6)),ct.add(u(nt(3.4),-1.45,.22,.4)),ut.position.set(4.1,-.4,5.6),ut.rotation.y=-en/2,ct.add(ut);const Jt=f(new It(1.6,.08,.7),o.woodL);Jt.position.set(2.3,.05,5.6),Jt.rotation.z=-.18,ct.add(Jt);const Se=u(new At,-4.6,0,-3.8);Se.add(u(_t(),-.2,1.6,1.3)),Se.add(u(rt(.6),1.9,0,.8)),Se.add(u(I(),1.8,0,-.4)),ct.add(Se),ct.add(u(p(Ae("SKY DOCK"),0,en/2,0),2.2,0,-2.4)),r.add(Wt),Wt.scale.setScalar(1.5),Wt.userData={a:1.2,r:96,y:15}}{const et=new At;et.position.set(-44,0,26),r.add(et);for(const[Z,ht,Lt]of[[-2.4,-1.2,"#7a5a40"],[2.2,-2,"#6a2a22"],[.4,2.6,"#5a4a3a"]])et.add(u(p(Dt(1.8,2.6,Lt),0,Math.atan2(-Z,-ht),0),Z,0,ht));for(let Z=0;Z<8;Z++){const ht=Z/8*2*en;et.add(u(f(new Hi(.18,0),o.stone),Math.cos(ht)*.55,.1,Math.sin(ht)*.55))}b(et,0,.1,0,1.8),et.add(u(tt(2.6),3.6,0,1.8)),et.add(u(nt(3),-3.6,0,1.6)),et.add(u(p(Rt(3),0,.6,0),4.6,0,-2.6)),Xt("dirt",-44,26,5,4.6,.3,.013)}return Xt("field",54,-8,6.5,4.2,.35,.013,3),Xt("field",51,6,5.2,3.6,-.2,.013,3),Xt("field",10,-44.5,6,3.6,.1,.013,3),v(r,kt(),55.5,-2.6,.4),v(r,bt(),48.6,-12.6,.4),v(r,bt(),49.4,-11.8,1.3),{mouthMat:Qt,coreMat:Gt,fireLight:gt,chimneyTop:yt,emberBase:ee,waterTex:Vt,fallTex:St,mists:Ut,skyBoat:ut,airship:Wt}}const h1=[3,5,7,9,11];function u1(s){const t=[];for(let e=0;e<s;e++)t.push(.39894*Math.exp(-.5*e*e/(s*s))/s);return new ai({defines:{KERNEL_RADIUS:s},uniforms:{colorTexture:{value:null},invSize:{value:new Nt(.5,.5)},direction:{value:new Nt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}const d1=`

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

		}`,f1=`varying vec2 vUv;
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
				}`;function p1(s){s.separableBlurMaterials.forEach((t,e)=>{t.dispose(),s.separableBlurMaterials[e]=u1(h1[e]??3)}),s.materialHighPassFilter.fragmentShader=d1,s.materialHighPassFilter.needsUpdate=!0,s.compositeMaterial.fragmentShader=f1,s.compositeMaterial.needsUpdate=!0,s.blendMaterial.premultipliedAlpha=!1,s.blendMaterial.needsUpdate=!0}function dp(s){const t=new Map,e=new Map,n=s.clone();return fp(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=t.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function fp(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)fp(s.children[n],t.children[n],e)}class pp extends Nr{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new v1(e)}),this.register(function(e){return new M1(e)}),this.register(function(e){return new y1(e)}),this.register(function(e){return new P1(e)}),this.register(function(e){return new L1(e)}),this.register(function(e){return new D1(e)}),this.register(function(e){return new b1(e)}),this.register(function(e){return new w1(e)}),this.register(function(e){return new T1(e)}),this.register(function(e){return new E1(e)}),this.register(function(e){return new x1(e)}),this.register(function(e){return new A1(e)}),this.register(function(e){return new S1(e)}),this.register(function(e){return new C1(e)}),this.register(function(e){return new R1(e)}),this.register(function(e){return new g1(e)}),this.register(function(e){return new kd(e,nn.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new kd(e,nn.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new I1(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=po.extractUrlBase(t);o=po.resolveURL(c,this.path)}else o=po.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Yf(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===mp){try{o[nn.KHR_BINARY_GLTF]=new N1(t)}catch(d){i&&i(d);return}r=JSON.parse(o[nn.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new q1(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(d){case nn.KHR_MATERIALS_UNLIT:o[d]=new _1;break;case nn.KHR_DRACO_MESH_COMPRESSION:o[d]=new U1(r,this.dracoLoader);break;case nn.KHR_TEXTURE_TRANSFORM:o[d]=new O1;break;case nn.KHR_MESH_QUANTIZATION:o[d]=new F1;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function m1(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}function En(s,t,e){const n=s.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}const nn={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class g1{constructor(t){this.parser=t,this.name=nn.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new Me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],mi);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Kf(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vi(h),c.distance=d;break;case"spot":c=new rg(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class _1{constructor(){this.name=nn.KHR_MATERIALS_UNLIT}getMaterialType(){return Kn}extendParams(t,e,n){const i=[];t.color=new Me(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],mi),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Nn))}return Promise.all(i)}}class x1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class v1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Nt(r,r)}return Promise.all(i)}}class M1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class y1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_DISPERSION}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class S1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class b1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_SHEEN}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];if(e.sheenColor=new Me(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],mi)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Nn)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class w1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class T1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_VOLUME}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return e.attenuationColor=new Me().setRGB(r[0],r[1],r[2],mi),Promise.all(i)}}class E1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_IOR}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class A1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_SPECULAR}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return e.specularColor=new Me().setRGB(r[0],r[1],r[2],mi),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Nn)),Promise.all(i)}}class R1{constructor(t){this.parser=t,this.name=nn.EXT_MATERIALS_BUMP}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}}class C1{constructor(t){this.parser=t,this.name=nn.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return En(this.parser,t,this.name)!==null?Ni:null}extendMaterialParams(t,e){const n=En(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class P1{constructor(t){this.parser=t,this.name=nn.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class L1{constructor(t){this.parser=t,this.name=nn.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class D1{constructor(t){this.parser=t,this.name=nn.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class kd{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,f,i.mode,i.filter).then(function(u){return u.buffer}):o.ready.then(function(){const u=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(u),h,d,f,i.mode,i.filter),u})})}else return null}}class I1{constructor(t){this.name=nn.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Mi.TRIANGLES&&c.mode!==Mi.TRIANGLE_STRIP&&c.mode!==Mi.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],f=c[0].count,u=[];for(const p of d){const v=new Ue,m=new V,g=new bn,y=new V(1,1,1),T=new To(p.geometry,p.material,f);for(let L=0;L<f;L++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,L),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,L),l.SCALE&&y.fromBufferAttribute(l.SCALE,L),T.setMatrixAt(L,v.compose(m,g,y));let S=null;for(const L in l)if(L==="_COLOR_0"){const R=l[L];T.instanceColor=new Fa(R.array,R.itemSize,R.normalized)}else if(L!=="TRANSLATION"&&L!=="ROTATION"&&L!=="SCALE"){if(S===null){const M=T.geometry;S=new fn,S.name=M.name;for(const b in M.attributes)S.setAttribute(b,M.attributes[b]);for(const b in M.morphAttributes)S.morphAttributes[b]=M.morphAttributes[b];M.index!==null&&S.setIndex(M.index),S.morphTargetsRelative=M.morphTargetsRelative;for(const b of M.groups)S.addGroup(b.start,b.count,b.materialIndex);M.boundingBox!==null&&(S.boundingBox=M.boundingBox.clone()),M.boundingSphere!==null&&(S.boundingSphere=M.boundingSphere.clone()),S.drawRange.start=M.drawRange.start,S.drawRange.count=M.drawRange.count,S.userData=Object.assign({},M.userData),T.geometry=S}const R=l[L];S.setAttribute(L,new Fa(R.array,R.itemSize,R.normalized))}yn.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),u.push(T)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}}const mp="glTF",Jr=12,zd={JSON:1313821514,BIN:5130562};class N1{constructor(t){this.name=nn.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Jr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==mp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Jr,r=new DataView(t,Jr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===zd.JSON){const c=new Uint8Array(t,Jr+o,a);this.content=n.decode(c)}else if(l===zd.BIN){const c=Jr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class U1{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nn.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const d=th[h]||h.toLowerCase();a[d]=o[h]}for(const h in t.attributes){const d=th[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],u=yr[f.componentType];c[d]=u.name,l[d]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(d,f){i.decodeDracoFile(h,function(u){for(const p in u.attributes){const v=u.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}d(u)},a,c,mi,f)})})}}class O1{constructor(){this.name=nn.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class F1{constructor(){this.name=nn.KHR_MESH_QUANTIZATION}}class gp extends Lr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,d=(n-e)/h,f=d*d,u=f*d,p=t*c,v=p-c,m=-2*u+3*f,g=u-f,y=1-m,T=g-f+d;for(let S=0;S!==a;S++){const L=o[v+S+a],R=o[v+S+l]*h,M=o[p+S+a],b=o[p+S]*h;r[S]=y*L+T*R+m*M+g*b}return r}}const B1=new bn;class k1 extends gp{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return B1.fromArray(r).normalize().toArray(r),r}}const Mi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hd={9728:Un,9729:qn,9984:rf,9985:Ma,9986:to,9987:Gi},Gd={33071:oi,33648:La,10497:wi},Kl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},th={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},z1={CUBICSPLINE:void 0,LINEAR:Mo,STEP:vo},Zl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function H1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rs})),s.DefaultMaterial}function Ns(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Bi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function G1(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const d=t[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const d=t[c];if(n){const f=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):s.attributes.position;o.push(f)}if(i){const f=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function V1(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function W1(s){let t;const e=s.extensions&&s.extensions[nn.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Jl(e.attributes):t=s.indices+":"+Jl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Jl(s.targets[n]);return t}function Jl(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function eh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function X1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Y1=new Ue;class q1{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new m1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new ng(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new lg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ns(r,a,i),Bi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[nn.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(po.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Kl[i.type],a=yr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Vn(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Kl[i.type],c=yr[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,f=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(u&&u!==d){const g=Math.floor(f/u),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let T=e.cache.get(y);T||(v=new c(a,g*u,i.count*u/h),T=new bf(v,u/h),e.cache.add(y,T)),m=new wo(T,l,f%u/h,p)}else a===null?v=new c(i.count*l):v=new c(a,f,i.count*l),m=new Vn(v,l,p);if(i.sparse!==void 0){const g=Kl.SCALAR,y=yr[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,L=new y(o[1],T,i.sparse.count*g),R=new c(o[2],S,i.sparse.count*l);a!==null&&(m=new Vn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let M=0,b=L.length;M<b;M++){const z=L[M];if(m.setX(z,R[M*l]),l>=2&&m.setY(z,R[M*l+1]),l>=3&&m.setZ(z,R[M*l+2]),l>=4&&m.setW(z,R[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Hd[f.magFilter]||qn,h.minFilter=Hd[f.minFilter]||Gi,h.wrapS=Gd[f.wrapS]||wi,h.wrapT=Gd[f.wrapT]||wi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Un&&h.minFilter!==qn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(u,p){e.parse(f,u,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const u=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(u,p){let v=u;e.isImageBitmapLoader===!0&&(v=function(m){const g=new Bn(m);g.needsUpdate=!0,u(g)}),e.load(po.resolveURL(f,r.path),v,void 0,p)})})}const d=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Bi(f,o),f.userData.mimeType=o.mimeType||X1(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[t]=d,d}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nn.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[nn.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[nn.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new ho,pi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ef,pi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Rr}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[nn.KHR_MATERIALS_UNLIT]){const d=i[nn.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,e))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new Me(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],mi),a.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",d.baseColorTexture,Nn)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Sn);const h=r.alphaMode||Zl.OPAQUE;if(h===Zl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Zl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Kn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Nt(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Kn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Kn){const d=r.emissiveFactor;a.emissive=new Me().setRGB(d[0],d[1],d[2],mi)}return r.emissiveTexture!==void 0&&o!==Kn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Nn)),Promise.all(c).then(function(){const d=new o(a);return r.name&&(d.name=r.name),Bi(d,r),e.associations.set(d,{materials:t}),r.extensions&&Ns(i,d,r),d})}createUniqueName(t){const e=mn.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nn.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Vd(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=W1(c),d=i[h];if(d)o.push(d.promise);else{let f;c.extensions&&c.extensions[nn.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Vd(new fn,c,e),c.mode===Mi.TRIANGLE_STRIP?f=f.then(u=>Id(u,df)):c.mode===Mi.TRIANGLE_FAN&&(f=f.then(u=>Id(u,zc))),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?H1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let u=0,p=h.length;u<p;u++){const v=h[u],m=o[u];let g;const y=c[u];if(m.mode===Mi.TRIANGLES||m.mode===Mi.TRIANGLE_STRIP||m.mode===Mi.TRIANGLE_FAN||m.mode===void 0){const T=r.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");T&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&S?new Q0(v,y):new ze(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Mi.LINES)g=new im(v,y);else if(m.mode===Mi.LINE_STRIP)g=new Ah(v,y);else if(m.mode===Mi.LINE_LOOP)g=new sm(v,y);else if(m.mode===Mi.POINTS)g=new eo(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&V1(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),Bi(g,r),m.extensions&&Ns(i,g,m),e.assignFinalMaterial(g),d.push(g)}for(let u=0,p=d.length;u<p;u++)e.associations.set(d[u],{meshes:t,primitives:u});if(d.length===1)return r.extensions&&Ns(i,d[0],r),d[0];const f=new At;r.extensions&&Ns(i,f,r),e.associations.set(f,{meshes:t});for(let u=0,p=d.length;u<p;u++)f.add(d[u]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new ci(Tr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new el(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Bi(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const d=o[c];if(d){a.push(d);const f=new Ue;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Th(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let d=0,f=i.channels.length;d<f;d++){const u=i.channels[d],p=i.samplers[u.sampler],v=u.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const f=d[0],u=d[1],p=d[2],v=d[3],m=d[4],g=[];for(let T=0,S=f.length;T<S;T++){const L=f[T],R=u[T],M=p[T],b=v[T],z=m[T];if(L===void 0)continue;L.updateMatrix&&L.updateMatrix();const O=n._createAnimationTracks(L,R,M,b,z);if(O)for(let K=0;K<O.length;K++)g.push(O[K])}const y=new Xc(r,void 0,g);return Bi(y,i),y})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],d=c[1],f=c[2];f!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(f,Y1)});for(let u=0,p=d.length;u<p;u++)h.add(d[u]);if(h.userData.pivot!==void 0&&d.length>0){const u=h.userData.pivot,p=d[0];h.pivot=new V().fromArray(u),h.position.x-=u[0],h.position.y-=u[1],h.position.z-=u[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Tf:c.length>1?h=new At:c.length===1?h=c[0]:h=new yn,h!==c[0])for(let d=0,f=c.length;d<f;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=o),Bi(h,r),r.extensions&&Ns(n,h,r),r.matrix!==void 0){const d=new Ue;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new At;n.name&&(r.name=i.createUniqueName(n.name)),Bi(r,n),n.extensions&&Ns(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++){const f=l[h];f.parent!==null?r.add(dp(f)):r.add(f)}const c=h=>{const d=new Map;for(const[f,u]of i.associations)(f instanceof pi||f instanceof Bn)&&d.set(f,u);return h.traverse(f=>{const u=i.associations.get(f);u!=null&&d.set(f,u)}),d};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];function c(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}ws[r.path]===ws.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let h;switch(ws[r.path]){case ws.weights:h=Do;break;case ws.rotation:h=Io;break;case ws.translation:case ws.scale:h=Va;break;default:n.itemSize===1?h=Do:h=Va;break}const d=i.interpolation!==void 0?z1[i.interpolation]:Mo,f=this._getArrayFromAccessor(n);for(let u=0,p=l.length;u<p;u++){const v=new h(l[u]+"."+ws[r.path],e.array,f,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=eh(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Io?k1:gp;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function K1(s,t,e){const n=t.attributes,i=new qi;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){const h=eh(yr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new V,l=new V;for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d.POSITION!==void 0){const f=e.json.accessors[d.POSITION],u=f.min,p=f.max;if(u!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(p[2]))),f.normalized){const v=eh(yr[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Ki;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Vd(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=th[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return sn.workingColorSpace!==mi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${sn.workingColorSpace}" not supported.`),Bi(s,t),K1(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?G1(s,t.targets,e):s})}const Z1="/assets/altar-BLnKV2Du.glb",J1="/assets/backend-0N1rHeCk.glb",$1="/assets/bridge-ETZK_L1i.glb",j1="/assets/designer-DbLc0S5w.glb",Q1="/assets/dock-Dz4b5cxY.glb",tS="/assets/flora-7jxy9LaY.glb",eS="/assets/forge-DNia5kCh.glb",nS="/assets/frontend-BagVIkFr.glb",iS="/assets/garden-iFD0puy8.glb",sS="/assets/gate-CLzj2aEg.glb",rS="/assets/house_library-a_INcIO_.glb",oS="/assets/house_studio-prPn7xt-.glb",aS="/assets/house_tavern-DhJciONJ.glb",lS="/assets/house_war-CErgsJUC.glb",cS="/assets/house_workshop-DizOAfBl.glb",hS="/assets/lead-B8dKTGTU.glb",uS="/assets/reviewer-CjFLqSzL.glb",dS="/assets/towers-DiePBDd1.glb",fS="/assets/underside-CtDt-w8A.glb",pS="/assets/walls-DL6hLM5P.glb",mS="/assets/watch-D_FLfKo1.glb",gS="/assets/yard-BCXHtimJ.glb",_S="/assets/backend-BO6EdEPd.jpg",xS="/assets/designer-3Dfjr5eY.jpg",vS="/assets/frontend-ChC8gXK4.jpg",MS="/assets/lead-BVut_pmU.jpg",yS="/assets/reviewer-r8WJ7XTx.jpg",SS=Object.assign({"../models/altar.glb":Z1,"../models/backend.glb":J1,"../models/bridge.glb":$1,"../models/designer.glb":j1,"../models/dock.glb":Q1,"../models/flora.glb":tS,"../models/forge.glb":eS,"../models/frontend.glb":nS,"../models/garden.glb":iS,"../models/gate.glb":sS,"../models/house_library.glb":rS,"../models/house_studio.glb":oS,"../models/house_tavern.glb":aS,"../models/house_war.glb":lS,"../models/house_workshop.glb":cS,"../models/lead.glb":hS,"../models/reviewer.glb":uS,"../models/towers.glb":dS,"../models/underside.glb":fS,"../models/walls.glb":pS,"../models/watch.glb":mS,"../models/yard.glb":gS}),nh={underside:"static",walls:"static",towers:"static",gate:"static",forge:"static",house_war:"parts",house_workshop:"parts",house_tavern:"parts",house_library:"parts",house_studio:"parts",yard:"static",watch:"static",dock:"static",bridge:"static",altar:"static",garden:"static",flora:"parts"},zi=["lead","designer","frontend","backend","reviewer"],bS=Object.assign({"../models/backend.jpg":_S,"../models/designer.jpg":xS,"../models/frontend.jpg":vS,"../models/lead.jpg":MS,"../models/reviewer.jpg":yS});function Wh(s){const t=SS[`../models/${s}.glb`];if(!t)throw new Error(`no model ${s} in the bundle`);return t}function wS(s){const t=bS[`../models/${s}`];if(!t)throw new Error(`no texture ${s} in the bundle`);return t}const $l=new Ue,TS=new Ue;function _p(s){const t=new Set;return s.scene.traverse(e=>{const n=e.userData.woa_q;if(n&&($l.makeScale(n[3],n[3],n[3]).setPosition(n[0],n[1],n[2]),e.matrix.compose(e.position,e.quaternion,e.scale).multiply(TS.copy($l).invert()),e.matrix.decompose(e.position,e.quaternion,e.scale)),!(e instanceof ze)||t.has(e.geometry))return;const i=e.geometry;t.add(i);for(const[o,a]of Object.entries(i.attributes)){if(o==="skinIndex"||a.array instanceof Float32Array&&!("isInterleavedBufferAttribute"in a))continue;const l=a.itemSize,c=new Float32Array(a.count*l);for(let h=0;h<a.count;h++)c[h*l]=a.getX(h),l>1&&(c[h*l+1]=a.getY(h)),l>2&&(c[h*l+2]=a.getZ(h)),l>3&&(c[h*l+3]=a.getW(h));i.setAttribute(o,new Vn(c,l))}const r=n||e.parent?.userData.woa_q;r&&i.applyMatrix4($l.makeScale(r[3],r[3],r[3]).setPosition(r[0],r[1],r[2])),i.attributes.normal||i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}),s}function xp(s,t){const e=t,n=e.emissive;return n&&n.r+n.g+n.b>.01?s.glow("#"+n.getHexString(),Math.min(2.6,Math.round((e.emissiveIntensity||1)*40)/100)):s.toon("#"+e.color.getHexString())}const ES=s=>s.isMeshStandardMaterial===!0;function vp(s,t){const e=new Map;return t.traverse(n=>{if(!(n instanceof ze))return;const i=xp(s,n.material),r=n.geometry,o=r.index?r.toNonIndexed():r.clone();for(const l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&o.deleteAttribute(l);o.applyMatrix4(n.matrixWorld);const a=e.get(i);a?a.push(o):e.set(i,[o])}),e}function AS(s,t){t.scene.updateMatrixWorld(!0);const e=new At;for(const[n,i]of vp(s,t.scene)){const r=i.length===1?i[0]:zh(i,!1);if(!r)continue;const o=new ze(r,n);o.castShadow=!ES(n),o.receiveShadow=!0,o.matrixAutoUpdate=!1,e.add(o)}return e}function Mp(s,t){let e=null;return s.scene.traverse(n=>{!e&&(n.userData.name===t||n.name===t)&&(e=n)}),e}async function RS(){const s=new pp,t=Object.keys(nh),e=await Promise.all(t.map(n=>s.loadAsync(Wh(n)).then(_p)));return Object.fromEntries(t.map((n,i)=>[n,e[i]]))}function CS(s,t){const e={};for(const n of Object.keys(nh)){const i=t[n];e[n]=nh[n]==="static"?AS(s,i):i}return e}const Us={lead:{H:1.32,hipY:.6,speed:2.4},designer:{H:1.78,hipY:.9,speed:2.35},frontend:{H:1.92,hipY:.98,speed:2.3},backend:{H:2.18,hipY:1.06,speed:2.25},reviewer:{H:1.95,hipY:.98,speed:2.1}};function PS(s,t){const e=.075*s/1.8,n=(t-e)*.5;return Math.max(.5,n+e-.02)}const jl={intensity:2.5,distance:4},LS=.59;function DS(s){const t=Wh(s),e=new Xf;return e.setURLModifier(n=>n===t?n:wS(n.slice(n.lastIndexOf("/")+1))),new pp(e)}async function IS(){const s=await Promise.all(zi.map(t=>DS(t).loadAsync(Wh(t)).then(_p)));return s.forEach((t,e)=>{t.scene.traverse(n=>{if(n instanceof ze&&!n.material.map)throw new Error(`the ${zi[e]} model's texture did not load`)})}),Object.fromEntries(zi.map((t,e)=>[t,s[e]]))}function NS(s){const t=Pa.filter(n=>n.kind==="house"),e=yi.forge;return(n,i)=>{for(const r of t){const[o,a]=mo(r,n,i);if(Math.abs(o)<r.w/2+.1&&Math.abs(a)<r.d/2+.1)return Xe;if(r.deck&&o>r.deck[0]&&o<r.deck[1]&&a>r.deck[2]&&a<r.deck[3])return .2}if(Math.hypot(n-e.x,i-e.z)<7.8)return .16;for(const r of s){const o=n-r.x,a=i-r.z,l=(r.len+.6)/2,c=o*Math.cos(r.ang)-a*Math.sin(r.ang),h=o*Math.sin(r.ang)+a*Math.cos(r.ang);if(Math.abs(c)<l&&Math.abs(h)<.6)return .12+.32*(1-(c/l)**2)}return .02}}const US=.055,Ya=new V,ro=new V,Wd=new V,OS=new V,Ra=new V,Ql=new V,FS=new V,Xd=new bn,Yd=new bn,qa=new bn,qd=new bn,tc=new Zf;function Kd(s,t,e){Xd.setFromUnitVectors(t,e),s.getWorldQuaternion(Yd),s.parent.getWorldQuaternion(qa).invert(),s.quaternion.copy(qa.multiply(Xd).multiply(Yd)),s.updateMatrixWorld(!0)}function BS(s,t,e,n){const i=s.up.getWorldPosition(ro),r=s.low.getWorldPosition(Wd),o=s.foot.getWorldPosition(Ya);s.foot.getWorldQuaternion(qd);const a=i.distanceTo(r),l=r.distanceTo(o),c=Ra.set(o.x,t+e,o.z).sub(i),h=Tr.clamp(c.length(),Math.abs(a-l)+1e-4,a+l-1e-4);c.normalize();const d=Ql.subVectors(r,i);if(d.addScaledVector(c,-d.dot(c)),d.lengthSq()<1e-10)return;d.normalize();const f=Tr.clamp((a*a+h*h-l*l)/(2*a*h),-1,1),u=FS.copy(i).addScaledVector(c,a*f).addScaledVector(d,a*Math.sqrt(1-f*f)),p=OS.copy(i).addScaledVector(c,h);Kd(s.up,Ql.subVectors(r,i).normalize(),Ra.subVectors(u,i).normalize());const v=s.low.getWorldPosition(Wd),m=s.foot.getWorldPosition(Ya);Kd(s.low,Ql.subVectors(m,v).normalize(),Ra.subVectors(p,v).normalize()),s.foot.parent.getWorldQuaternion(qa).invert(),s.foot.quaternion.copy(qa.multiply(qd)),n<1&&(s.up.quaternion.slerpQuaternions(s.saved[0],s.up.quaternion,n),s.low.quaternion.slerpQuaternions(s.saved[1],s.low.quaternion,n),s.foot.quaternion.slerpQuaternions(s.saved[2],s.foot.quaternion,n)),s.up.updateMatrixWorld(!0)}function kS(s,t,e,n){const{toon:i}=s,r=n.reducedMotion,o={};for(const u of zi){const p=new At;p.userData.agentId=u,t.add(p);const v=Yn[n.start[u]];p.position.set(v.x,n.groundY(v.x,v.z),v.z),p.rotation.y=v.ry;const{H:m,hipY:g,speed:y}=Us[u],T=e[u],S=T.scene;S.updateMatrixWorld(!0);const L=new qi().setFromObject(S),R=m/Math.max(.01,L.max.y-L.min.y);S.scale.setScalar(R);const M=-L.min.y*R;S.position.y=M;const b=new Map;S.traverse(W=>{if(!(W instanceof ze))return;const _t=W.material;let kt=b.get(_t);kt||(_t.map&&(_t.map.colorSpace=Nn),kt=i("#ffffff",{map:_t.map??null}),b.set(_t,kt)),W.material=kt,W.castShadow=!0,W.receiveShadow=!0,W.frustumCulled=!1,W.raycast=()=>{}});let z=null,O=null;if(u==="reviewer"){z=new Vi("#6dffa0",jl.intensity,jl.distance,2),z.position.set(-.18,2.2,.35),p.add(z);const W=S.getObjectByName("mixamorigRightHand");if(!W)throw new Error("the reviewer model has no right hand");const _t=new At,kt=new At;_t.add(kt);const oe=new Wi(new gs({map:n.flameTex,color:new Me(.6,2.4,1.2),transparent:!0,depthWrite:!1,toneMapped:!1}));oe.center.set(.5,.05),oe.scale.set(.16,.3,1),oe.position.y=.02;const bt=new Wi(new gs({map:s.TEX.soft,color:"#5effa0",transparent:!0,opacity:.55,depthWrite:!1,blending:Ri}));bt.scale.setScalar(.25),bt.position.y=.08,oe.raycast=()=>{},bt.raycast=()=>{},kt.add(oe,bt),W.add(_t),S.updateMatrixWorld(!0),_t.scale.setScalar(1/W.getWorldScale(new V).x),O={group:_t,flicker:kt}}const K={};for(const W of T.animations){const _t=W.tracks.find(kt=>/Hips\.position$/.test(kt.name));_t&&(K[W.name]=_t.values[1]*R)}const nt=new id(S),tt={};for(const W of T.animations){const _t=nt.clipAction(W);_t.enabled=!0,_t.setEffectiveTimeScale(1),_t.setEffectiveWeight(W.name==="idle"?1:0),_t.time=Math.random()*W.duration,_t.play(),tt[W.name]=_t}if(!tt.idle||!tt.walk||!tt.sit||!tt.play_mobile_game)throw new Error(`the ${u} model lacks one of its four clips`);const I=Math.min(2.6,Math.max(.8,y/(LS*m)));tt.walk.timeScale=I,nt.update(0);const st=W=>S.getObjectByName("mixamorig"+W),ot=["Left","Right"].map(W=>({up:st(W+"UpLeg"),low:st(W+"Leg"),foot:st(W+"Foot")}));S.updateMatrixWorld(!0);const Q=ot.every(W=>W.up&&W.low&&W.foot)?ot.map(W=>({up:W.up,low:W.low,foot:W.foot,saved:[new bn,new bn,new bn]})):null,vt=Q?Math.min(...Q.map(W=>W.foot.getWorldPosition(Ya).y)):0,rt=st("Hips");if(!rt)throw new Error(`the ${u} model has no hips`);p.add(S),o[u]={id:u,root:p,H:m,seatY:PS(m,g),phase:n.phases[u],model:{obj:S,mixer:nt,acts:tt,cur:"idle",baseY:M,walkScale:I,seat:K,hips:rt,legs:Q,ankleH:vt,bent:!1,ikW:0},lantern:z,lamp:O}}const a=Object.keys($c).map(u=>{const p=$c[u],v=new At;v.userData.agentId=`${u}-apprentice`;const m=dp(o[u].model.obj);for(const S of m.getObjectsByProperty("isSprite",!0))S.removeFromParent();m.traverse(S=>{if(S.raycast=()=>{},S instanceof ze){const{map:L}=S.material;S.material=i("#ffffff",{map:L,emissive:"#ffffff",emissiveMap:L,emissiveIntensity:.6})}}),v.add(m),v.scale.setScalar($y),v.position.set(p.x,n.groundY(p.x,p.z),p.z),v.rotation.y=p.ry,v.visible=!1;const g=new id(m),y=e[u].animations.find(S=>S.name==="idle"),T=g.clipAction(y);return T.play(),T.time=n.phases[u]/6*y.duration,g.update(0),{id:u,root:v,mixer:g}});function l(u,p){for(const v of a)v.root.visible=u.has(v.id),v.root.visible&&!r&&v.mixer.update(p)}const c=new Map;function h(u,p,v,m){const g=c.get(u);if(g!==void 0)return g;const y=[];for(const[S,L]of[[0,0],[.05,0],[-.05,0],[0,.05],[0,-.05]]){tc.set(Ya.set(p+S,m+1.2,v+L),Ra.set(0,-1,0)),tc.far=1.3;for(const R of tc.intersectObjects(t.children,!0)){let M=!1,b=!0;for(let K=R.object;K;K=K.parent)K.userData.agentId&&(M=!0),K.visible||(b=!1);const z=R.point.y-m,O=R.object;if(!M&&b&&O.isMesh&&!O.material.transparent&&z>.25&&z<.66){y.push(z);break}}}const T=y.length?Math.max(...y):null;return c.set(u,T),T}function d(u,p,v,m,g=1){const y=u.model;if(y.bent&&y.legs)for(const nt of y.legs)nt.up.quaternion.copy(nt.saved[0]),nt.low.quaternion.copy(nt.saved[1]),nt.foot.quaternion.copy(nt.saved[2]);y.bent=!1;const T=lp[p],S=T&&y.acts[T]?T:"idle";if(S!==y.cur){const nt=y.acts[y.cur],tt=y.acts[S];tt.enabled=!0,tt.setEffectiveWeight(1),tt.time=0,r?nt.setEffectiveWeight(0):nt.crossFadeTo(tt,.3,!1),y.cur=S}S==="walk"&&(y.acts.walk.timeScale=Math.min(2.6,y.walkScale*g)),y.mixer.update(r?0:v);const L=S!=="walk"&&S!=="idle";let R=null;const M=n.groundY(u.root.position.x,u.root.position.z);if(L&&m&&y.legs&&y.acts[S].getEffectiveWeight()>.99){y.obj.updateWorldMatrix(!0,!0);const nt=y.hips.getWorldPosition(ro);R=h(m+"|"+u.id,nt.x,nt.z,M)}let b=y.baseY,z=0,O=0;if(R!==null){b=y.obj.position.y+(M+R+US*u.H)-ro.y;const nt=u.root.rotation.y,tt=Math.cos(nt),I=Math.sin(nt),st=u.root.position.x-ro.x,ot=u.root.position.z-ro.z;z=y.obj.position.x+st*tt-ot*I,O=y.obj.position.z+st*I+ot*tt}else L&&y.seat[S]!==void 0&&(b=y.baseY+Math.max(-.22,Math.min(0,u.seatY-y.baseY-y.seat[S])));const K=r?1:Math.min(1,v*8);if(y.obj.position.x+=(z-y.obj.position.x)*K,y.obj.position.y+=(b-y.obj.position.y)*K,y.obj.position.z+=(O-y.obj.position.z)*K,y.ikW=R===null?0:Math.min(1,y.ikW+(r?1:v/.3)),R!==null&&y.legs){y.obj.updateWorldMatrix(!0,!0);for(const nt of y.legs)nt.saved[0].copy(nt.up.quaternion),nt.saved[1].copy(nt.low.quaternion),nt.saved[2].copy(nt.foot.quaternion),BS(nt,M,y.ankleH,y.ikW);y.bent=!0}}function f(u,p,v){if(!(!u.lantern||!u.lamp)){if(!r){const m=1+Math.sin(v*11+u.phase)*.14+Math.sin(v*27)*.07;u.lantern.intensity=!Hh.has(p)&&p!=="read"?jl.intensity*m:0,u.lamp.flicker.scale.set(1/Math.sqrt(m),m,1)}u.lamp.group.visible=u.lantern.intensity>0}}return{actors:o,apprentices:a,drive:d,driveApprentices:l,lanternFor:f}}const $r=new V;function vi(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;$r.copy(t),$r[n]=0,$r.normalize();const c=.5*o/(o+a),h=1-$r.angleTo(s)/l;return Math.sign($r[e])===1?h*c:a/(o+a)+c+c*(1-h)}class sl extends It{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new V,c=new V,h=new V(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,v=new V,m=.5/o;for(let g=0,y=0;g<d.length;g+=3,y+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),u[y+0]=vi(v,c,"z","y",r,n),u[y+1]=1-vi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),u[y+0]=1-vi(v,c,"z","y",r,n),u[y+1]=1-vi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),u[y+0]=1-vi(v,c,"x","z",r,t),u[y+1]=vi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),u[y+0]=1-vi(v,c,"x","z",r,t),u[y+1]=1-vi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),u[y+0]=1-vi(v,c,"x","y",r,t),u[y+1]=1-vi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),u[y+0]=vi(v,c,"x","y",r,t),u[y+1]=1-vi(v,c,"y","x",r,e);break}}static fromJSON(t){return new sl(t.width,t.height,t.depth,t.segments,t.radius)}}const zS="/assets/m-plus-rounded-1c-latin-800-normal-941enk6N.woff2",{PI:cs}=Math,ih='"M PLUS Rounded 1c", "Inter Variable", sans-serif';async function HS(){const s=new FontFace("M PLUS Rounded 1c",`url("${zS}")`,{weight:"800"});try{await s.load(),document.fonts.add(s)}catch{}}const si={woodD:"#3f2820",wood:"#5c3b2a",woodL:"#7d5538",timber:"#3a2419",iron:"#3b3437",ironL:"#5a5254",rust:"#7a4128",bone:"#e3d5b6",boneD:"#b9a988",redD:"#5e1717",red:"#8a2420",redL:"#a63a2a",black:"#262022",gold:"#c79a45",stone:"#7b706a",stoneD:"#5d5550",straw:"#c9a75a",leaf:"#55804a",leafD:"#3f6a40",leafL:"#6e9452",autumn1:"#a5432c",autumn2:"#c0652f",autumn3:"#8a3426"};function GS(s,t,e,n){s.setPixelRatio(Math.min(n,2)),s.setSize(t,e),s.shadowMap.enabled=!0,s.shadowMap.type=ao,s.toneMapping=Za,s.toneMappingExposure=.95}function Zd(s){let t=s;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function VS(s,t){const e=new ja(new Uint8Array([70,150,255]),3,1,Ja);e.minFilter=e.magFilter=Un,e.generateMipmaps=!1,e.needsUpdate=!0;const n=new Kn({color:2824987,side:jn}),i=0,r=1,o=new V(0,1,0),a={uRimColor:{value:new Me("#ffd2a6")},uRimAmt:{value:.45}};function l(x){return x.onBeforeCompile=H=>{H.uniforms.uRimColor=a.uRimColor,H.uniforms.uRimAmt=a.uRimAmt,H.fragmentShader=`uniform vec3 uRimColor;
uniform float uRimAmt;
`+H.fragmentShader.replace("#include <opaque_fragment>",`float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
outgoingLight += uRimColor * smoothstep(0.62, 0.9, rimF) * uRimAmt * (0.35 + 0.65 * diffuseColor.rgb);
#include <opaque_fragment>`)},x.customProgramCacheKey=()=>"rim1",x}const c=new Map;function h(x,H){if(!H){let J=c.get(x);return J||(J=l(new Ta({color:x,gradientMap:e})),c.set(x,J)),J}return l(new Ta(Object.assign({color:x,gradientMap:e},H)))}const d=new Map;function f(x,H=2){const J=x+H;let U=d.get(J);return U||(U=new Rr({color:0,emissive:x,emissiveIntensity:H,roughness:1}),d.set(J,U)),U}function u(x,H,J=!0){H&&H.userData.autoUV&&x.attributes.uv&&!x.userData.planar&&(x.type==="BoxGeometry"||x.type==="RoundedBoxGeometry")&&(K(x,.9),x.userData.planar=!0);const U=new ze(x,H);return U.castShadow=J,U.receiveShadow=!0,U}const p=(x,H,J,U=.03)=>new sl(x,H,J,2,Math.min(U,x/2.1,H/2.1,J/2.1));function v(x,H,J=i,U=!0){const at=u(x,H,U);if(J){const ct=new ze(x,n);ct.scale.setScalar(1+J*r),ct.raycast=()=>{},at.add(ct)}return at}function m(x,H,J,U){return x.position.set(H,J,U),x}function g(x,H,J,U){return x.rotation.set(H,J,U),x}function y(x,H,J,U,at=0,ct=0){return H.position.set(J,ct,U),H.rotation.y=at,x.add(H),H}function T(x,H,J,U,at,ct,Jt=i*1.6,Se=7){const he=J.clone().normalize(),Ee=v(new Pn(at,U,Se),ct,Jt);return Ee.quaternion.setFromUnitVectors(o,he),Ee.position.copy(H).addScaledVector(he,U*.45),x.add(Ee),Ee}const S=Zd(20261116),L=(x,H)=>x+(H-x)*S(),R=x=>x[Math.floor(S()*x.length)],M=Zd(777),b=(x,H)=>x+(H-x)*M();function z(x,H,J,U){const at=document.createElement("canvas");at.width=x,at.height=H;const ct=at.getContext("2d");ct&&J(ct,x,H);const Jt=new Gc(at);return Jt.colorSpace=Nn,Jt.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),Jt.wrapS=Jt.wrapT=wi,U&&Jt.repeat.set(U[0],U[1]),Jt}function O(x,H,J){const U=x.clone();return U.wrapS=U.wrapT=wi,U.repeat.set(H,J),U.needsUpdate=!0,U}function K(x,H=1,J=H){const U=x.attributes.position,at=x.attributes.normal,ct=x.attributes.uv;for(let Jt=0;Jt<U.count;Jt++){const Se=Math.abs(at.getX(Jt)),he=Math.abs(at.getY(Jt)),Ee=Math.abs(at.getZ(Jt));let le,He;he>=Se&&he>=Ee?(le=U.getX(Jt),He=U.getZ(Jt)):Se>=Ee?(le=U.getZ(Jt),He=U.getY(Jt)):(le=U.getX(Jt),He=U.getY(Jt)),ct.setXY(Jt,le/H,He/J)}return ct.needsUpdate=!0,x}function nt(x,H,J,U=0,at=H){const ct=x.attributes.position,Jt=x.attributes.normal,Se=x.attributes.uv;for(let he=0;he<ct.count;he++){const Ee=Math.abs(Jt.getX(he)),le=Math.abs(Jt.getZ(he)),He=(Ee>le?ct.getZ(he):ct.getX(he))/J;Se.setXY(he,He,(ct.getY(he)+H/2+U)/at)}return Se.needsUpdate=!0,x}const tt=new Ue,I=new bn,st=new Yi,ot=new V,Q=new V,vt=new Me;function rt(x,H,J={}){if(!H.length)return null;const U=J.mat||l(new Ta({color:16777215,gradientMap:e})),at=new To(x,U,H.length);return at.castShadow=!!J.cast,at.receiveShadow=J.receive!==!1,H.forEach((ct,Jt)=>{ct.m?tt.copy(ct.m):(st.set(ct.rx||0,ct.ry||0,ct.rz||0),I.setFromEuler(st),ot.set(ct.x??0,ct.y??0,ct.z??0),Q.set(ct.sx??1,ct.sy??1,ct.sz??1),tt.compose(ot,I,Q)),at.setMatrixAt(Jt,tt),(!J.mat||J.colors)&&at.setColorAt(Jt,vt.set(ct.c||"#ffffff"))}),at.instanceMatrix.needsUpdate=!0,at.instanceColor&&(at.instanceColor.needsUpdate=!0),at.computeBoundingSphere(),(J.parent||t).add(at),at}const W=new It(1,1,1);function _t(x,H,J,U=!0){return J.length?rt(W,J.map(([at,ct,Jt,Se,he,Ee,le=0,He=0,me=0])=>({x:at,y:ct,z:Jt,sx:Se,sy:he,sz:Ee,rx:le,ry:He,rz:me})),{mat:H,parent:x,cast:U}):null}function kt(x,H,J,U,at,ct,Jt,Se){for(let he=0;he<at;he++){const Ee=b(0,H),le=b(0,J),He=b(ct,Jt);for(const[me,jt]of[[0,0],[H,0],[-H,0],[0,J],[0,-J]]){const we=x.createRadialGradient(Ee+me,le+jt,0,Ee+me,le+jt,He),_n=U[Math.floor(M()*U.length)];we.addColorStop(0,_n+Se),we.addColorStop(1,_n+"00"),x.fillStyle=we,x.fillRect(Ee+me-He,le+jt-He,He*2,He*2)}}}function oe(x,H,J,U=.16){x.globalCompositeOperation="destination-in";const at=x.createLinearGradient(0,0,H,0);at.addColorStop(0,"rgba(0,0,0,0)"),at.addColorStop(U,"rgba(0,0,0,1)"),at.addColorStop(1-U,"rgba(0,0,0,1)"),at.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=at,x.fillRect(0,0,H,J),x.globalCompositeOperation="source-over"}function bt(x,H,J,U,at,ct,Jt,Se,he,Ee,le){for(let He=J;He<at;He+=ct){let me=H-b(0,Se);for(;me<U;){const jt=b(Jt,Se);x.fillStyle=he[Math.floor(M()*he.length)],x.beginPath(),x.roundRect(me+Ee,He+Ee,jt-Ee*2,ct-Ee*2,le),x.fill(),x.fillStyle="rgba(255, 240, 220, 0.10)",x.fillRect(me+Ee*2,He+Ee*1.5,jt-Ee*4,3),me+=jt}}}function Ht(x,H,J,U,at,ct,Jt,Se,he){const Ee=J/U;for(let le=0;le<U;le++){const He=le*Ee;let me=b(0,ct);const jt=me;for(;me<jt+H;){const we=Math.min(b(at,ct),jt+H-me);if(we<at*.5)break;const _n=Jt[Math.floor(M()*Jt.length)];for(const wn of[0,-H])x.fillStyle=_n,x.beginPath(),x.roundRect(me+wn+Se,He+Se,we-Se*2,Ee-Se*2,he),x.fill(),x.fillStyle="rgba(255, 240, 220, 0.10)",x.fillRect(me+wn+Se*2,He+Se*1.5,we-Se*4,3);me+=we}}}function $t(x,H,J,U){for(let at=0;at<8;at++){let ct=-b(0,200);for(;ct<H;){const Jt=b(160,340);x.fillStyle=U[Math.floor(M()*U.length)],x.fillRect(ct,at*64,Jt,64),x.strokeStyle="rgba(255, 230, 200, 0.06)",x.lineWidth=2;for(let Se=0;Se<3;Se++){const he=at*64+b(10,54);x.beginPath(),x.moveTo(ct+6,he),x.bezierCurveTo(ct+Jt*.3,he+b(-4,4),ct+Jt*.6,he+b(-4,4),ct+Jt-6,he),x.stroke()}x.fillStyle="rgba(20, 10, 6, 0.4)",x.fillRect(ct,at*64,3,64),x.fillStyle="rgba(20, 10, 6, 0.35)",x.beginPath(),x.arc(ct+10,at*64+14,2.5,0,cs*2),x.arc(ct+10,at*64+50,2.5,0,cs*2),x.fill(),ct+=Jt}x.fillStyle="rgba(20, 10, 6, 0.45)",x.fillRect(0,at*64,H,3)}}const ue=(x,H,J)=>{const U=x.createRadialGradient(32,32,0,32,32,32);U.addColorStop(0,H),U.addColorStop(1,J),x.fillStyle=U,x.fillRect(0,0,64,64)},qt=z(512,512,(x,H,J)=>{x.fillStyle="#6f8b49",x.fillRect(0,0,H,J),kt(x,H,J,["#7b9752","#64803f","#86a05a","#6a8443"],90,30,90,"55");for(let U=0;U<900;U++){x.strokeStyle=M()<.5?"rgba(140, 170, 95, 0.35)":"rgba(80, 105, 55, 0.3)",x.lineWidth=2;const at=b(0,H),ct=b(0,J);x.beginPath(),x.moveTo(at,ct),x.lineTo(at+b(-2,2),ct-b(5,10)),x.stroke()}}),ne=z(256,256,(x,H,J)=>{x.fillStyle="#8b6a4b",x.fillRect(0,0,H,J),kt(x,H,J,["#977556","#7e5f43","#a07e5c"],40,15,50,"66");for(let U=0;U<120;U++)x.fillStyle=M()<.5?"rgba(70, 50, 35, 0.35)":"rgba(190, 160, 120, 0.35)",x.beginPath(),x.ellipse(b(0,H),b(0,J),b(1.5,4),b(1,3),b(0,3),0,cs*2),x.fill()}),Oe=z(256,256,(x,H,J)=>{x.fillStyle="#b0906a",x.fillRect(0,0,H,J),kt(x,H,J,["#bb9c76","#a5865f","#c0a27b"],40,20,60,"55");for(let U=0;U<160;U++)x.fillStyle="rgba(120, 90, 60, 0.25)",x.fillRect(b(0,H),b(0,J),2,2)}),pe=z(512,512,(x,H,J)=>{x.fillStyle="#5b524c",x.fillRect(0,0,H,J),Ht(x,H,J,16,26,46,["#8d837a","#80766e","#968b81","#7a7068","#887e75"],2.5,10)}),xe=z(512,512,(x,H,J)=>{x.fillStyle="#6a6058",x.fillRect(0,0,H,J),Ht(x,H,J,8,60,130,["#9b9086","#a69b90","#8f857c","#b0a497"],3,6)}),Te=z(512,512,(x,H,J)=>{x.fillStyle="#8f6c4b",x.fillRect(0,0,H,J),kt(x,H,J,["#9a7756","#80603f","#a38160"],80,20,60,"55");for(let U=0;U<260;U++){const at=b(6,H-6),ct=b(6,J-6);x.fillStyle=M()<.5?"rgba(70, 50, 35, 0.4)":"rgba(200, 175, 140, 0.4)",x.beginPath(),x.ellipse(at,ct,b(1.5,4),b(1,3),0,0,cs*2),x.fill()}}),Rt=z(256,512,(x,H,J)=>{const U=[["#4f6e3c",.05],["#5a4030",.08],["#7a5a42",.12],["#8a6a4e",.1],["#6e5040",.14],["#957258",.1],["#76584a",.16],["#5f4a40",.25]];let at=0;for(const[ct,Jt]of U)x.fillStyle=ct,x.fillRect(0,at,H,Jt*J+2),at+=Jt*J;kt(x,H,J,["#3e2c22","#a07e60","#5a4a44"],60,6,22,"40");for(let ct=0;ct<40;ct++){x.strokeStyle="rgba(40, 26, 18, 0.35)",x.lineWidth=2;const Jt=b(0,H),Se=b(.15*J,J);x.beginPath(),x.moveTo(Jt,Se),x.lineTo(Jt+b(-10,10),Se+b(10,40)),x.stroke()}x.fillStyle="#5a7a44";for(let ct=0;ct<H;ct+=6)x.beginPath(),x.moveTo(ct,0),x.lineTo(ct+3,b(14,34)),x.lineTo(ct+6,0),x.fill()}),Kt=z(256,128,(x,H,J)=>{x.fillStyle="#7a2420",x.fillRect(0,0,H,J);for(let U=0;U<8;U++)x.fillStyle=U%2?"#8a2a24":"#6a1e1a",x.fillRect(U*32,0,32,J);x.fillStyle="#e3d5b6",x.fillRect(0,J*.46,H,J*.08),x.fillStyle="#2a2224",x.fillRect(0,J*.43,H,3),x.fillRect(0,J*.57,H,3)}),Zt=z(256,256,(x,H,J)=>{for(let U=0;U<2;U++)x.fillStyle=["#a59a8c","#958a7d"][U],x.beginPath(),x.ellipse(H/2+b(-20,20),J*(.25+U*.5),H*.32,J*.17,b(-.3,.3),0,cs*2),x.fill()}),ie=z(512,512,(x,H,J)=>{x.fillStyle="#5f5650",x.fillRect(0,0,H,J),bt(x,0,0,H,J,64,64,128,["#8a8076","#958a80","#7f756c","#9d9287"],3,8)}),Dt=z(512,512,(x,H,J)=>$t(x,H,J,["#5a3a2a","#4e3224","#62402e","#553728"])),Ae=z(512,512,(x,H,J)=>$t(x,H,J,["#4a3226","#553a2b","#3f2a20","#4e3428"])),Xt=z(512,512,(x,H,J)=>$t(x,H,J,["#a17a55","#94704d","#ab845e","#9a7552"])),Fe=z(512,512,(x,H,J)=>$t(x,H,J,["#7a5236","#6e4a31","#84593b","#734d33"])),re=z(512,512,(x,H,J)=>{x.fillStyle="#3f3a3a",x.fillRect(0,0,H,J);for(let U=0;U<4;U++)for(let at=0;at<4;at++)x.fillStyle=["#5f5958","#575151","#676060","#5b5454"][(at+U*3)%4],x.beginPath(),x.roundRect(at*128+4,U*128+4,120,120,6),x.fill(),x.fillStyle="rgba(255,255,255,0.05)",x.fillRect(at*128+10,U*128+10,108,6)}),ye=z(512,512,(x,H,J)=>{x.fillStyle="#4f4843",x.fillRect(0,0,H,J),bt(x,0,0,H,J,64,70,140,["#7b706a","#857a72","#72675f","#8a7f76","#6d635c"],3,9)}),B=z(512,512,(x,H,J)=>{x.fillStyle="#4a433f",x.fillRect(0,0,H,J),bt(x,0,0,H,J,85,110,200,["#746a63","#7e736b","#6a605a","#82766d"],4,10),kt(x,H,J,["#3e5a34","#4a3a30"],14,20,60,"30")}),Qt=z(512,512,(x,H,J)=>{for(let U=0;U<8;U++)x.fillStyle=["#4f3124","#5a3829","#472c21","#553426"][U%4],x.fillRect(U*64,0,64,J),x.fillStyle="rgba(25, 14, 10, 0.45)",x.fillRect(U*64,0,3,J),x.fillStyle="rgba(255, 220, 190, 0.05)",x.fillRect(U*64+8,0,3,J);x.fillStyle="#7a2320",x.fillRect(0,34,H,70),x.strokeStyle="#d9c9a6",x.lineWidth=6,x.lineJoin="round",x.beginPath();for(let U=0;U<=H;U+=32)x.lineTo(U,U%64?52:86);x.stroke()}),Gt=z(256,256,(x,H,J)=>{x.fillStyle="#4e1612",x.fillRect(0,0,H,J);for(let U=0;U<8;U++){const at=U%2?16:0;for(let ct=-32;ct<H+32;ct+=32)x.fillStyle=["#7a2820","#842d22","#6f241d","#8c3226"][Math.floor(M()*4)],x.beginPath(),x.roundRect(ct+at+1,U*32+2,30,30,[2,2,12,12]),x.fill(),x.fillStyle="rgba(255, 200, 170, 0.12)",x.fillRect(ct+at+5,U*32+5,22,3);x.fillStyle="rgba(30, 6, 6, 0.35)",x.fillRect(0,U*32,H,3)}}),gt=z(256,256,(x,H,J)=>{for(let U=0;U<4;U++)x.fillStyle=["#5a2a1f","#652f22","#552719","#5f2d20"][U],x.fillRect(U*64,0,64,J),x.fillStyle="rgba(20, 8, 6, 0.45)",x.fillRect(U*64,0,3,J)}),yt=z(256,512,(x,H,J)=>{x.fillStyle="#6e1a19",x.fillRect(0,0,H,J),x.fillStyle="#2a1e1f",x.fillRect(0,0,H,26),x.fillRect(0,0,14,J),x.fillRect(H-14,0,14,J),x.fillStyle="#b08a3e",x.fillRect(0,26,H,6),x.fillStyle="#e3d5b6",x.beginPath(),x.moveTo(52,300),x.lineTo(204,300),x.lineTo(188,332),x.lineTo(156,332),x.lineTo(164,368),x.lineTo(196,368),x.lineTo(196,396),x.lineTo(60,396),x.lineTo(60,368),x.lineTo(92,368),x.lineTo(100,332),x.lineTo(68,332),x.closePath(),x.fill(),x.beginPath(),x.moveTo(128,120),x.bezierCurveTo(168,164,176,192,164,216),x.bezierCurveTo(152,236,104,236,92,216),x.bezierCurveTo(80,192,100,176,112,152),x.bezierCurveTo(120,168,124,172,132,176),x.bezierCurveTo(132,160,128,140,128,120),x.fill(),x.fillStyle="#6e1a19",x.beginPath(),x.moveTo(0,J),x.lineTo(H/2,J-60),x.lineTo(H,J),x.fill()}),ee=z(64,256,(x,H,J)=>{x.fillStyle="#6fa9c9",x.fillRect(0,0,H,J);for(let U=0;U<40;U++)x.fillStyle=U%3?"rgba(230, 245, 250, 0.4)":"rgba(40, 90, 120, 0.25)",x.fillRect(U*23%64,U*41%256,3+U%3*2,18+U%5*10)}),mt=z(128,128,(x,H,J)=>{x.fillStyle="#c4c4c4",x.fillRect(0,0,H,J);for(let U=0;U<70;U++){const at=U*37%H,ct=(U*59+U%7*11)%J,Jt=4+U%4*3;x.fillStyle=U%4?"rgba(255, 255, 255, 0.55)":"rgba(90, 90, 90, 0.35)",x.beginPath(),x.ellipse(at,ct,Jt,1.2+U%3*.5,U*.7%3.14,0,2*Math.PI),x.fill(),at+Jt>H&&(x.beginPath(),x.ellipse(at-H,ct,Jt,1.4,U*.7%3.14,0,2*Math.PI),x.fill())}}),Vt=z(256,180,(x,H,J)=>{x.fillStyle="#efe4cc",x.fillRect(0,0,H,J),x.strokeStyle="#4f76b0",x.lineWidth=3,x.strokeRect(20,20,216,30),x.strokeRect(20,62,66,46),x.strokeRect(95,62,66,46),x.strokeRect(170,62,66,46),x.strokeRect(20,120,216,42),x.strokeStyle="#b8483e",x.beginPath(),x.moveTo(26,150),x.lineTo(80,132),x.lineTo(130,145),x.lineTo(226,126),x.stroke()}),C=z(256,200,(x,H,J)=>{const U=x.createLinearGradient(0,0,0,J);U.addColorStop(0,"#d98a62"),U.addColorStop(1,"#f2d2a8"),x.fillStyle=U,x.fillRect(0,0,H,J),x.fillStyle="#5c6f48",x.beginPath(),x.moveTo(0,150),x.quadraticCurveTo(80,100,150,140),x.quadraticCurveTo(210,120,256,135),x.lineTo(256,200),x.lineTo(0,200),x.fill(),x.fillStyle="#4a3a3c",x.fillRect(150,70,44,72),x.fillStyle="#7a2420",x.beginPath(),x.moveTo(144,72),x.lineTo(172,40),x.lineTo(200,72),x.fill(),x.fillStyle="#ffd27a",x.fillRect(165,92,14,18)}),w=z(256,200,x=>{x.fillStyle="#c8b18a",x.fillRect(0,0,256,200),["#ee8a45","#2b3a36","#efe4cc","#8a2420","#5f8a52","#3f5f8f"].forEach((H,J)=>{x.fillStyle=H,x.fillRect(16+J%3*78,16+Math.floor(J/3)*60,66,48)}),x.fillStyle="#efe4cc",x.fillRect(16,140,224,44),x.fillStyle="#2b3a36",x.fillRect(28,152,120,8),x.fillRect(28,166,80,6)}),k=z(256,160,(x,H,J)=>{x.fillStyle="rgba(40, 200, 220, 0.18)",x.fillRect(0,0,H,J);const U=["#bff8ff","#7fe0ff","#ffd27a","#ff9ec7"];for(let at=0;at<9;at++)x.fillStyle=U[at%4],x.fillRect(18+at%3*12,18+at*14,40+at*53%140,6)}),wt=z(256,128,(x,H,J)=>{x.fillStyle="#3d6f99",x.fillRect(0,0,H,J),x.fillStyle="#8aa866";for(const[U,at,ct,Jt]of[[50,50,30,20],[70,80,14,22],[140,40,36,18],[160,70,20,24],[210,90,22,12]])x.beginPath(),x.ellipse(U,at,ct,Jt,.3,0,cs*2),x.fill()}),it=z(128,128,(x,H,J)=>{x.fillStyle="#c9a75a",x.fillRect(0,0,H,J);for(let U=0;U<160;U++){x.strokeStyle=U%2?"rgba(150, 115, 50, 0.5)":"rgba(240, 220, 160, 0.5)",x.lineWidth=2;const at=b(0,H),ct=b(0,J);x.beginPath(),x.moveTo(at,ct),x.lineTo(at+6,ct+2),x.stroke()}}),pt=z(128,128,x=>{["#e8dcc0","#8a2420","#e8dcc0","#3a3436","#c79a45"].forEach((H,J)=>{x.fillStyle=H,x.beginPath(),x.arc(64,64,62-J*12,0,cs*2),x.fill()})}),Ct=z(256,256,(x,H,J)=>{x.fillStyle="#7a5a3c",x.fillRect(0,0,H,J);for(let U=0;U<8;U++)x.fillStyle=U%2?"#8a9a48":"#a7a24e",x.fillRect(0,U*32+6,H,20)}),dt=z(64,64,x=>ue(x,"rgba(255,255,255,1)","rgba(255,255,255,0)")),St=z(64,64,x=>ue(x,"rgba(30,20,20,0.4)","rgba(30,20,20,0)")),Ut=z(64,64,x=>{x.translate(32,32),x.fillStyle="#fff6c8",x.beginPath();for(let H=0;H<8;H++){const J=H%2?9:30,U=H*cs/4;x.lineTo(Math.cos(U)*J,Math.sin(U)*J)}x.closePath(),x.fill()}),q=z(8,512,(x,H,J)=>{const U=x.createLinearGradient(0,0,0,J);U.addColorStop(0,"#4c6994"),U.addColorStop(.38,"#8ea6c4"),U.addColorStop(.62,"#d8c2a6"),U.addColorStop(.8,"#e2a682"),U.addColorStop(1,"#b8674f"),x.fillStyle=U,x.fillRect(0,0,H,J)});q.wrapS=q.wrapT=oi;const Tt={grass:qt,dirt:ne,sand:Oe,tCobble:pe,tFlag:xe,tDirt:Te,strata:Rt,balloon:Kt,roadStones:Zt,plaza:ie,planksWar:Dt,planksDark:Ae,planksLight:Xt,planks:Fe,slate:re,stoneWall:ye,castleWall:B,plankWall:Qt,roof:Gt,gable:gt,banner:yt,water:ee,ripple:mt,paper:Vt,painting:C,moodboard:w,code:k,globe:wt,straw:it,target:pt,field:Ct,soft:dt,blob:St,spark:Ut,sky:q,grain:void 0};function ut(x,H=2.2){const J=x.image,U=J.width,at=J.height;if(!(U>0)||!(at>0))return x;const ct=J.getContext("2d");if(!ct)return x;const Jt=ct.getImageData(0,0,U,at).data,Se=new Float32Array(U*at);for(let me=0;me<U*at;me++)Se[me]=((Jt[me*4]??0)*.299+(Jt[me*4+1]??0)*.587+(Jt[me*4+2]??0)*.114)/255;const he=document.createElement("canvas");he.width=U,he.height=at;const Ee=he.getContext("2d");if(!Ee)return x;const le=Ee.createImageData(U,at);for(let me=0;me<at;me++)for(let jt=0;jt<U;jt++){const we=Se[me*U+(jt-1+U)%U]??0,_n=Se[me*U+(jt+1)%U]??0,wn=Se[(me-1+at)%at*U+jt]??0,Wn=Se[(me+1)%at*U+jt]??0,ei=(we-_n)*H,E=(Wn-wn)*H,D=Math.hypot(ei,E,1),X=(me*U+jt)*4;le.data[X]=(ei/D*.5+.5)*255,le.data[X+1]=(E/D*.5+.5)*255,le.data[X+2]=(1/D*.5+.5)*255,le.data[X+3]=255}Ee.putImageData(le,0,0);const He=new Gc(he);return He.wrapS=He.wrapT=wi,He.colorSpace=us,He.anisotropy=x.anisotropy,He.repeat.copy(x.repeat),He}const Wt={},et=(x,H)=>Wt[x]||=ut(Tt[x],H);function Z(x,H=1,J=1,U=2.2,at={}){const ct=H===1&&J===1?Tt[x]:O(Tt[x],H,J),Jt=H===1&&J===1?et(x,U):O(et(x,U),H,J);return h("#ffffff",Object.assign({map:ct,normalMap:Jt,normalScale:new Nt(1,1)},at))}Tt.grain=z(256,256,(x,H,J)=>{x.fillStyle="#d6cbbf",x.fillRect(0,0,H,J);for(let U=0;U<70;U++){x.strokeStyle=M()<.5?"rgba(90, 60, 40, 0.18)":"rgba(255, 245, 230, 0.16)",x.lineWidth=b(1,3);const at=b(0,H);x.beginPath(),x.moveTo(at,0),x.bezierCurveTo(at+b(-8,8),J*.3,at+b(-8,8),J*.7,at+b(-4,4),J),x.stroke()}for(let U=0;U<6;U++){const at=b(10,H-10),ct=b(10,J-10);x.strokeStyle="rgba(80, 50, 30, 0.3)",x.lineWidth=2,x.beginPath(),x.ellipse(at,ct,b(3,6),b(8,14),0,0,cs*2),x.stroke()}});const ht=x=>{const H=h(x,{map:Tt.grain,normalMap:et("grain",1.5)});return H.userData.autoUV=!0,H},Lt={stone:Z("stoneWall",1,1,2),castle:Z("castleWall",1,1,2),plankWall:Z("plankWall",1,1,1.4),timber:h(si.timber),wood:ht(si.wood),woodD:ht(si.woodD),woodL:ht(si.woodL),iron:h(si.iron),ironL:h(si.ironL),rust:h(si.rust),bone:h(si.bone),boneD:h(si.boneD),red:h(si.red),redD:h(si.redD),redL:h(si.redL),black:h(si.black),gold:h(si.gold),straw:h("#ffffff",{map:Tt.straw}),pane:f("#ffbf73",.85),fire:f("#ff8a2a",2.6),fireCore:f("#ffd88a",3.2),dark:h("#2a1a1a")};return{scene:t,renderer:s,COL:si,GRAD:e,INK:n,DEF_INK:i,INK_K:r,UP:o,rimify:l,toon:h,glow:f,mesh:u,rbox:p,part:v,at:m,rot:g,put:y,spike:T,rnd:S,rr:L,pick:R,trnd:M,tr:b,canvasTex:z,blobs:kt,edgeFade:oe,tiled:O,planarUV:K,wallUV:nt,instanced:rt,boxes:_t,UNIT_BOX:W,TEX:Tt,nrm:et,relief:Z,woodMat:ht,M:Lt,_c:vt}}const{PI:hn}=Math,Fn=.32,ga=s=>s.userData.up,WS=s=>s.userData.cutY;function XS(s,t,e,n,i){const{scene:r,M:o,COL:a,TEX:l,GRAD:c,UP:h,toon:d,glow:f,mesh:u,at:p,rot:v,put:m,spike:g,rr:y,pick:T,tiled:S,planarUV:L,wallUV:R,boxes:M}=s,{SPINNERS:b,skull:z,hornedSkull:O,horns:K,torch:nt,flame:tt,table:I,skullCandle:st,throne:ot,rug:Q,trophy:vt,hangingBanner:rt,weaponRack:W,shield:_t,brazier:kt,chest:oe,crate:bt,barrel:Ht,stool:$t,drum:ue,poleBanner:qt,skullPole:ne,woodpile:Oe,spikes:pe,bookshelf:xe,desk:Te,candle:Rt,fence:Kt,plant:Zt,cauldron:ie,bench:Dt,lampPost:Ae,scrollStack:Xt,telescope:Fe,starGlobe:re,crystal:ye,wallMap:B,easel:Qt,bottle:Gt,anvil:gt,sack:yt,cart:ee,roundTable:mt,mug:Vt,lanternString:C,signPost:w,bed:k,curtain:wt,partition:it,wardrobe:pt}=t,{patch:Ct}=e,dt={},St={war:[l.planksWar,2.6],dark:[l.planksDark,2.6],light:[l.planksLight,2.6],planks:[l.planks,2.6],tiles:[l.slate,3.6]};function Ut(N,A,xt,_,P,G,$={}){const F=$.T||Fn,lt=$.base||0,Pt=$.stone!==!1,Et=Pt?1.15:lt,Bt=Pt?Xe:lt,Yt=Pt?Et:lt+.9,ae=p(new At,0,Yt,0);N.add(ae),N.userData.up=ae,ae.userData.movesWithWall=!0,N.userData.cutY=Yt;const ge={timber:[[],[]],panes:[[],[]],shutters:[[],[]]};function zt(Ge,rn){const[Ve,je,ln,Mn,Xn,Ji,gi=0,_i=0,$i=0]=rn,ji=je-Xn/2,Fr=je+Xn/2,[Hs,xs]=ge[Ge];gi||$i||ji>=Yt-.01?xs.push([Ve,je-Yt,ln,Mn,Xn,Ji,gi,_i,$i]):Fr<=Yt+.01?Hs.push(rn):(Hs.push([Ve,(ji+Yt)/2,ln,Mn,Yt-ji,Ji,gi,_i,$i]),xs.push([Ve,(Yt+Fr)/2-Yt,ln,Mn,Fr-Yt,Ji,gi,_i,$i]))}const Ie=_?_.x-_.w/2:0,Ke=_?_.x+_.w/2:0,Pe=_?[[-A/2,Ie],[Ke,A/2]]:[[-A/2,A/2]],Re=xt-Et;for(const[Ge,rn]of Pe){const Ve=rn-Ge;if(Ve<.05)continue;const je=(Ge+rn)/2;if(Pt)N.add(p(u(L(new It(Ve,Et,F+.08),1.6),o.stone),je,Et/2,0)),ae.add(p(u(R(new It(Ve,Re,F),Re,1.3),o.plankWall),je,Re/2,0));else{const ln=Yt-Et,Mn=xt-Yt;N.add(p(u(R(new It(Ve,ln,F),ln,1.3,0,Re),o.plankWall),je,Et+ln/2,0)),ae.add(p(u(R(new It(Ve,Mn,F),Mn,1.3,ln,Re),o.plankWall),je,Mn/2,0))}}if(_){const Ge=Xe+2.3,rn=xt-Ge;ae.add(p(u(R(new It(_.w,rn,F),rn,1.3),o.plankWall),_.x,Ge+rn/2-Yt,0)),zt("timber",[_.x-_.w/2-.1,(Ge+.1)/2,0,.24,Ge+.1,F+.16]),zt("timber",[_.x+_.w/2+.1,(Ge+.1)/2,0,.24,Ge+.1,F+.16]),zt("timber",[_.x,Ge+.08,0,_.w+.8,.3,F+.2]);for(const Ve of[-1,1])for(let je=0;je<4;je++)zt("timber",[_.x+Ve*(_.w/2+.1),.35+je*.55,F/2+.09,.07,.07,.04]);ae.add(p(O(.26),_.x,Ge+.42-Yt,F/2+.17));for(const Ve of[-1,1])ae.add(p(nt(),_.x+Ve*(_.w/2+.55),Xe+1.7-Yt,F/2+.02))}zt("timber",[0,Et+(Pt?0:.09),0,A,.18,F+.12]),zt("timber",[0,xt-.1,0,A,.22,F+.12]);const an=Math.max(1,Math.round(A/2.3)),ce=[];for(let Ge=1;Ge<an;Ge++){const rn=-A/2+Ge*A/an;if(!(_&&rn>Ie-.45&&rn<Ke+.45)){ce.push(rn),zt("timber",[rn,Et+Re/2,0,.2,Re,F+.1]);for(const Ve of[Et+.09,xt-.1])zt("timber",[rn,Ve,F/2+.08,.09,.09,.06])}}if(P)for(const Ge of[-A/2+.2,A/2-.2])zt("timber",[Ge,(lt+xt+.12)/2,0,.42,xt-lt+.12,F+.18]);const vn=[-A/2+(P?.41:0),...ce,A/2-(P?.41:0)];_&&vn.push(Ie-.22,Ke+.22),vn.sort((Ge,rn)=>Ge-rn);let Ze=0;for(let Ge=0;Ge<vn.length-1;Ge++){const rn=vn[Ge],Ve=vn[Ge+1],je=Ve-rn,ln=(rn+Ve)/2;if(!(je<.9)&&!(_&&ln>Ie-.3&&ln<Ke+.3)){if(Ze++,G&&je>1.5&&Ze%2===1){const Mn=Bt+(Pt?1.62:1.35);zt("panes",[ln,Mn,0,.86,.78,$.paneT||F+.04]);for(const Xn of[[ln,Mn+.44,0,1.08,.1,F+.12],[ln,Mn-.44,0,1.12,.12,F+.16],[ln-.48,Mn,0,.1,.96,F+.12],[ln+.48,Mn,0,.1,.96,F+.12],[ln,Mn,0,.06,.78,F+.06],[ln,Mn,0,.86,.05,F+.06]])zt("timber",Xn);for(const Xn of[-1,1])zt("shutters",[ln+Xn*.78,Mn,F/2+.05,.42,.86,.05,0,Xn*.35,0]),zt("timber",[ln+Xn*.78+Xn*.012,Mn,F/2+.09,.44,.08,.03,0,Xn*.35,0])}else if(je>1){const Mn=Re-.3,Xn=Math.atan2(Mn,je-.2),Ji=Math.hypot(Mn,je-.2);for(const gi of[-1,1])zt("timber",[ln,Et+Re/2,F/2+.04,Ji,.13,.06,0,0,gi*Xn])}}}const[An,un]=ge.timber,[hi,Hn]=ge.panes,[ni,Je]=ge.shutters;M(N,o.timber,An),M(ae,o.timber,un),M(N,o.pane,hi,!1),M(ae,o.pane,Hn,!1),M(N,o.red,ni),M(ae,o.red,Je),et(N,Yt)}const q=new V,Tt=new Ue,ut=new Ue,Wt=new Ue;function et(N,A){const xt=ga(N),_=new Map;N.traverse(F=>{if(!(F instanceof ze)||Array.isArray(F.material))return;for(let Et=F;Et&&Et!==N;Et=Et.parent)if(Et===xt)return;const lt=F.material,Pt=_.get(lt);Pt?Pt.push(F):_.set(lt,[F])});const P=F=>{const lt=F;return(lt.color?lt.color.r*.3+lt.color.g*.59+lt.color.b*.11:0)+(lt.map?.5:0)},G=[..._.keys()].sort((F,lt)=>P(F)-P(lt));N.updateWorldMatrix(!0,!0),Wt.copy(N.matrixWorld).invert();const $=new Set;G.forEach((F,lt)=>{if(lt)for(const Pt of _.get(F)??[]){const Et=Pt.geometry;if($.has(Et))continue;$.add(Et),Tt.multiplyMatrices(Wt,Pt.matrixWorld),ut.copy(Tt).invert();const Bt=Et.attributes.position;let Yt=!1;for(let ae=0;ae<Bt.count;ae++)q.fromBufferAttribute(Bt,ae).applyMatrix4(Tt),!(Math.abs(q.y-A)>.002)&&(q.y-=.003*lt,q.applyMatrix4(ut),Bt.setXYZ(ae,q.x,q.y,q.z),Yt=!0);Yt&&(Bt.needsUpdate=!0,Et.computeBoundingBox(),Et.computeBoundingSphere())}})}function Z(N){const A=[],xt=new Map;return N.traverse(_=>{if(!(_ instanceof ze))return;const P=_.material;let G=xt.get(P);G||(G=P.clone(),G.transparent=!0,xt.set(P,G),A.push(G)),_.material=G}),A}function ht(N,A,xt){const _=N.r,P=xt.pitch||.6,G=.6,$=_.d/2+G,F=new At;F.position.y=A-G*Math.tan(P),N.g.add(F);const lt=$*Math.tan(P),Pt=G*Math.tan(P),Et=$/Math.cos(P),Bt=d("#ffffff",{map:l.roof});for(const Pe of[-1,1]){const Re=u(L(new It(_.w+G*2,.18,Et),1.6),Bt);Re.rotation.x=Pe<0?-P:P,Re.position.set(0,lt/2,Pe*$/2),F.add(Re)}const Yt=new Ao;Yt.moveTo(-_.d/2,Pt),Yt.lineTo(_.d/2,Pt),Yt.lineTo(0,lt-.12),Yt.closePath();const ae=new Dh(Yt),ge=d("#ffffff",{map:l.gable,side:Sn});for(const Pe of[-1,1])F.add(p(v(u(ae,ge),0,hn/2,0),Pe*(_.w/2+.02),0,0)),F.add(p(v(z(.34),0,Pe*hn/2,0),Pe*(_.w/2+.2),Pt+(lt-Pt)*.42,0)),F.add(p(v(K(1.1),0,Pe*hn/2,0),Pe*(_.w/2+G+.05),lt+.12,0));F.add(p(u(new It(_.w+G*2+.2,.2,.26),o.iron),0,lt+.04,0));const zt=Math.floor((_.w+G)/1.5);for(let Pe=0;Pe<zt;Pe++)g(F,new V(-_.w/2+.5+Pe*(_.w-1)/Math.max(1,zt-1),lt+.12,0),h,.34,.06,o.boneD,0,5);let Ie=null;if(xt.chimney){const[Pe,Re]=xt.chimney,an=lt+1.4;F.add(p(u(L(new It(.85,an,.85),1.2),o.stone),Pe,an/2,Re)),F.add(p(u(new It(1.05,.16,1.05),o.iron),Pe,an+.05,Re)),Ie=[Pe,an+.3,Re]}const Ke=Z(F);return{R:F,mats:Ke,base:F.position.y,hR:lt,smokeAt:Ie}}function Lt(N){return{S:{c:[0,N.d/2],n:[0,1],L:N.w+Fn},N:{c:[0,-N.d/2],n:[0,-1],L:N.w+Fn},E:{c:[N.w/2,0],n:[1,0],L:N.d-Fn},W:{c:[-N.w/2,0],n:[-1,0],L:N.d-Fn}}}function x(N,A){const xt=new At;N.add(xt);const _=new At;return _.position.set(A.c[0],0,A.c[1]),_.rotation.y=Math.atan2(A.n[0],A.n[1]),xt.add(_),{sg:xt,sf:_}}function H(N,A,xt){if(!A)return;A.updateWorldMatrix(!0,!0),N.g.updateMatrixWorld(!0);const _=[];A.traverse(P=>{P instanceof ze&&_.push(P)});for(const P of _){const G=P.geometry;G.attributes.uv||G.setAttribute("uv",new De(new Float32Array(G.attributes.position.count*2),2));const $=xp(s,P.material),F=new ze(G,$);F.castShadow=!$.isMeshStandardMaterial,F.receiveShadow=!0,P.matrixWorld.decompose(F.position,F.quaternion,F.scale),N.g.add(F),F.updateMatrixWorld(!0),xt.attach(F)}}function J(N,A,xt,_,P,G={}){const $=G.T||Fn,F=G.stone!==!1,lt=G.base||0,Pt=F?1.15:lt+.9,Et=p(new At,0,Pt,0);if(A.add(Et),A.userData.up=Et,Et.userData.movesWithWall=!0,A.userData.cutY=Pt,H(N,xt,A),H(N,_,Et),et(A,Pt),P)for(const Bt of[-1,1])Et.add(p(nt(),P.x+Bt*(P.w/2+.55),Xe+1.7-Pt,$/2+.08))}function U(N,A,xt,_){const P=N.r,G=xt.pitch||.6,$=.6,F=P.d/2+$,lt=new At;lt.position.y=A-$*Math.tan(G),N.g.add(lt);const Pt=F*Math.tan(G);H(N,_,lt);const Et=Z(lt);let Bt=null;if(xt.chimney){const[Yt,ae]=xt.chimney;Bt=[Yt,Pt+1.4+.3,ae]}return{R:lt,mats:Et,base:lt.position.y,hR:Pt,smokeAt:Bt}}const at={war:n.house_war,workshop:n.house_workshop,tavern:n.house_tavern,library:n.house_library,studio:n.house_studio};function ct(N,A={}){const xt=new At;xt.position.set(N.x,0,N.z),xt.rotation.y=N.ry||0,r.add(xt);const _=N.id||A.id,P={id:_,r:N,g:xt,sides:{},lift:0,view:"ground",deco:!!A.deco,name:N.name,top:0},G=at[_],$=ge=>G?Mp(G,_+"_"+ge):null;G?H(P,$("base"),xt):xt.add(p(u(L(new It(N.w+.6,Xe+.3,N.d+.6),1.4),o.stone),0,(Xe+.3)/2-.3,0));const[F,lt]=St[N.floor||"planks"];xt.add(v(p(u(new cn(N.w,N.d),d("#ffffff",{map:S(F,N.w/lt,N.d/lt)}),!1),0,Xe+.004,0),-hn/2,0,0));const Pt=Xe+N.wallH,Et=Lt(N),Bt=N.doorLocal||[0,N.d/2],Yt=N.door?N.door.side:"S";for(const[ge,zt]of Object.entries(Et)){const{sg:Ie,sf:Ke}=x(xt,zt),Pe=Math.cos(Ke.rotation.y),Re=-Math.sin(Ke.rotation.y),an=Yt===ge?{x:(Bt[0]-zt.c[0])*Pe+(Bt[1]-zt.c[1])*Re,w:N.door&&N.door.width||1.4}:null;G?J(P,Ke,$(ge+"_lo"),$(ge+"_hi"),an):Ut(Ke,zt.L,Pt,an,ge==="N"||ge==="S",A.windows!==!1),P.sides[ge]={g:Ie,sf:Ke,up:ga(Ke),n:zt.n,s:1}}if(!G){const ge=N.doorN||[0,1],zt=Math.abs(ge[0])>0?[.7,(N.door&&N.door.width||1.4)+.5]:[(N.door&&N.door.width||1.4)+.5,.7];xt.add(p(u(L(new It(zt[0],.14,zt[1]),1.2),o.stone),Bt[0]+ge[0]*.62,.07,Bt[1]+ge[1]*.62))}let ae=Pt;if(N.storeys===2){const ge=N.upperH||2.5,zt=p(new At,0,Pt,0);zt.userData.movesWithWall=!0,xt.add(zt);const Ie={U:zt,sides:{},lift:0,mats:[],top:Pt};if(P.upper=Ie,G)H(P,$("Ufloor"),zt);else{const Pe=d("#ffffff",{map:F}),[Re,an,ce,vn]=A.stairHole||[0,0,0,0],Ze=N.w/2,An=N.d/2,un=A.stairHole?[[-Ze,Re,-An,An],[an,Ze,-An,An],[Re,an,-An,ce],[Re,an,vn,An]]:[[-Ze,Ze,-An,An]];for(const[hi,Hn,ni,Je]of un)Hn-hi<.05||Je-ni<.05||zt.add(p(u(L(new It(Hn-hi,.22,Je-ni),lt),Pe),(hi+Hn)/2,.09,(ni+Je)/2))}const Ke=[];for(const[Pe,Re]of Object.entries(Et)){const{sg:an,sf:ce}=x(zt,Re);G?J(P,ce,$("U"+Pe+"_lo"),$("U"+Pe+"_hi"),null,{base:.2,stone:!1,T:Fn-.05}):(Ut(ce,Re.L,.2+ge,null,Pe==="N"||Pe==="S",!0,{base:.2,stone:!1,T:Fn-.05,paneT:Fn-.03}),Ke.push([0,.05,.2,Re.L+.2,.2,.18]),M(ce,o.timber,Ke.slice(-1))),Ie.sides[Pe]={g:an,sf:ce,up:ga(ce),n:Re.n,s:1}}ae=Pt+.2+ge}return P.top=ae,P.roof=G?U(P,ae,A,$("roof")):ht(P,ae,A),dt[_]=P,P}function Jt(N,A,xt,_,P){const G=N.upper,$=12,F=G.top+.2-Xe,lt=(_-xt)/$,Pt=[];for(let ge=0;ge<$;ge++){const zt=F*(ge+1)/$;Pt.push([A,Xe+zt/2,xt+lt*(ge+.5),P,zt,Math.abs(lt)+.01])}M(N.g,o.wood,Pt);const Et=A>0?-1:1,Bt=A+Et*(P/2+.04);for(let ge=0;ge<=4;ge++){const zt=xt+(_-xt)*ge/4,Ie=Xe+F*ge/4;N.g.add(p(u(new It(.07,.95,.07),o.woodD),Bt,Ie+.5,zt))}const Yt=Math.hypot(_-xt,F),ae=p(u(new It(.08,.08,Yt),o.woodL),Bt,Xe+F/2+.95,(xt+_)/2);ae.rotation.x=-Math.atan2(F,_-xt),N.g.add(ae)}function Se(N,A,xt,_,P){const G=WS(N);_>G?(A.position.set(xt,_-G,P),ga(N).add(A)):(A.position.set(xt,_,P),N.add(A))}const he=(N,A)=>N==="S"?A:N==="N"||N==="E"?-A:A;function Ee(N,A,xt,_,P,G=.1){const $=N.upper.sides[A];return xt.rotation.y=hn,Se($.sf,xt,he(A,_),P,-((Fn-.05)/2+G/2+.01)),xt}const le=(N,A,xt,_,P=0)=>m(N.upper.U,A,xt,_,P,.2);function He(N,A,xt=0,_=.9){for(let P=0;P<A.length-1;P++){const[G,$]=A[P],[F,lt]=A[P+1],Pt=Math.hypot(F-G,lt-$),Et=p(u(new It(Pt,.07,.07),o.woodL),(G+F)/2,xt+_,($+lt)/2);Et.rotation.y=-Math.atan2(lt-$,F-G),N.add(Et);const Bt=Math.max(1,Math.round(Pt/.5));for(let Yt=0;Yt<=Bt;Yt++)N.add(p(u(new It(.05,_,.05),o.woodD),G+(F-G)*Yt/Bt,xt+_/2,$+(lt-$)*Yt/Bt))}}function me(N,A,xt,_,P,G=.1,$=!0){const F=N.sides[A];return $&&(xt.rotation.y=hn),Se(F.sf,xt,he(A,_),P,$?-(Fn/2+G/2+.01):Fn/2+G/2+.01),xt}const jt=(N,A,xt,_,P=0)=>m(N.g,A,xt,_,P,Xe),we=(N,A,xt,_,P=0)=>m(N.g,A,xt,_,P,0),_n=(N,A,xt)=>jd(N,A,xt),wn=document.createElement("canvas");wn.width=512,wn.height=280;const Wn=new Gc(wn);Wn.colorSpace=Nn;let ei=i;function E(N=ei){ei=N;const A=wn.getContext("2d");if(!A)return;const xt=512,_=N.filter(G=>G==="done").length;A.fillStyle="#2e2422",A.fillRect(0,0,xt,280),A.fillStyle="#e3d5b6",A.font=`800 40px ${ih}`,A.textAlign="left",A.fillText("TASKS",28,58),A.fillStyle="#ffd27a",A.textAlign="right",A.fillText(`${_} / 5`,xt-28,58);const P={done:"#6f9a52",work:"#d9762e",review:"#4f9a96",todo:"#6e6668"};["L","D","B","F","R"].forEach((G,$)=>{const F=28+$*94,lt=90;A.fillStyle=P[N[$]??"todo"],A.beginPath(),A.roundRect(F,lt,78,96,14),A.fill(),A.fillStyle="rgba(255, 255, 255, 0.22)",A.beginPath(),A.roundRect(F+6,lt+6,66,18,8),A.fill(),A.fillStyle="#1e1a1c",A.font=`800 46px ${ih}`,A.textAlign="center",A.fillText(G,F+39,lt+70)}),A.fillStyle="#1b1616",A.beginPath(),A.roundRect(28,220,xt-56,28,14),A.fill(),_&&(A.fillStyle="#d9762e",A.beginPath(),A.roundRect(28,220,(xt-56)*_/5,28,14),A.fill()),Wn.needsUpdate=!0}E(),document.fonts&&document.fonts.ready.then(()=>E());function D(){const N=new At;return N.add(u(new It(2.7,1.65,.1),o.woodD)),N.add(p(new ze(new cn(2.45,1.35),new Kn({map:Wn,toneMapped:!1})),0,0,.06)),N.add(p(u(new It(2.9,.14,.2),o.wood),0,.9,.02)),N.add(p(z(.18),0,1.08,.06)),N}{const N=yi.war,A=ct(N,{pitch:.62}),xt=Xe+N.wallH;jt(A,I(3.4,2,.86),-2.5,-.6);{const _=new cn(3,1.7,26,16),P=_.attributes.position,G=[];for(let F=0;F<P.count;F++){const lt=P.getX(F),Pt=P.getY(F),Et=Math.max(0,Math.sin(lt*2.1+1)*Math.cos(Pt*2.7)*.1+Math.sin(lt*5+Pt*3)*.03);P.setZ(F,Et),G.push(...Et>.08?[.86,.82,.76]:Et>.03?[.5,.38,.28]:Et>.005?[.42,.55,.32]:[.32,.5,.62])}_.setAttribute("color",new De(G,3)),_.computeVertexNormals();const $=v(p(u(_,new Ta({vertexColors:!0,gradientMap:c}),!1),-2.5,Xe+.91,-.6),-hn/2,0,0);A.g.add($);for(const[F,lt,Pt]of[[-.9,-.3,a.red],[.4,.3,"#3f5f8f"],[1,-.4,a.gold],[-.2,-.5,a.red]])A.g.add(p(u(new te(.012,.012,.24,4),o.dark,!1),-2.5+F,Xe+1.05,-.6+lt)),A.g.add(p(u(new It(.12,.07,.01),d(Pt),!1),-2.5+F+.06,Xe+1.13,-.6+lt));for(const[F,lt]of[[-1.55,-.85],[1.55,.85]])jt(A,st(),-2.5+F,-.6+lt).position.y=Xe+.9}jt(A,ot(),-6.1,-2.6,Qd(-6.1,-2.6,-2.5,-.6)),jt(A,Q(1.6,[a.redD,a.bone,a.red,a.black,a.redL,a.redD]),-4.6,.6),me(A,"N",D(),3.8,Xe+1.95,.12),me(A,"N",vt(),-2.5,Xe+2.2,.1),me(A,"N",vt(),.9,Xe+2.1,.1),me(A,"N",rt(1,1.9),-5.4,xt-.3,.04),me(A,"N",rt(1,1.9),6.4,xt-.3,.04),me(A,"W",W(4),.6,Xe,.3),me(A,"E",_t(a.red),-2,Xe+1.9,.1),me(A,"E",_t(a.black),1.2,Xe+1.9,.1),jt(A,kt(7),6.3,-3.3),jt(A,kt(0,.85),-6.7,3.5),jt(A,oe(),6.3,1.6,-hn/2),jt(A,bt(.6),5.3,3.6,.3),jt(A,bt(.45),5.9,3.7,.9),jt(A,Ht(.9),-6.6,-.6),jt(A,$t(),-.9,-2.2),Ct("plaza",..._n(N,0,7.4),5.8,3.6,-N.ry,.014),we(A,ue(),-4.4,6,.3),we(A,ue(),5.6,5.9,-.2),we(A,qt(3.4),-2.6,5),we(A,qt(3.4),2.6,5),we(A,ne(2.6),-7,6.2),we(A,ne(2.2),7.8,5.4),we(A,kt(0),-6.2,5),we(A,Oe(2.4),-3,-6),we(A,Ht(),4.4,-5.6),we(A,Ht(.9),5,-6.1),we(A,Ht(1,!0),3.6,-6.2,.4),we(A,v(W(4),0,hn,0),.8,-5.6),we(A,pe(3),-8.6,-1,hn/2)}{const N=yi.library,A=ct(N,{pitch:.66,stairHole:[4,4.84,-2,0]}),xt=Xe+N.wallH;for(const G of[-3.6,-1.4])jt(A,xe(2),G,-N.d/2+Fn/2+.27);for(const G of[-2.1,.3])jt(A,xe(2),-N.w/2+Fn/2+.27,G,hn/2);const _=Te("books");jt(A,_.g,1.8,-1.2),jt(A,Rt(.18,4),2.45,-.95).position.y=Xe+.79;{const G=new At;G.add(p(u(new It(1,.45,.9),d("#5a1f2a")),0,.3,0)),G.add(p(u(new It(.86,.12,.74),d("#7a2a36")),0,.58,.04)),G.add(p(u(new It(1,.95,.22),d("#5a1f2a")),0,.8,-.38));for(const $ of[-1,1])G.add(p(u(new It(.2,.6,.9),d("#4a1822")),$*.5,.52,0));jt(A,G,-3.3,1.9,.9)}jt(A,Q(1.5,["#3a1f3a",a.bone,"#5a2a4a",a.redD,"#e0cfa8","#3a1f3a"]),-1.2,.8);{const G=new At;G.add(p(u(new te(.08,.2,1,8),o.woodD),0,.5,0)),G.add(v(p(u(new It(.6,.06,.44),o.wood),0,1.06,0),.35,0,0)),G.add(v(p(u(new It(.5,.03,.36),d("#e6d9bc")),0,1.1,.01),.35,0,0)),jt(A,G,2.3,2.5,-.5)}{const G=new At;G.add(p(u(new te(.05,.2,.9,10),o.woodD),0,.45,0));const $=p(new At,0,1.25,0);$.rotation.z=.4;const F=u(new on(.34,24,16),d("#ffffff",{map:l.globe}));$.add(F),$.add(v(u(new Cn(.4,.02,6,28),o.gold),0,hn/2,0)),G.add($),jt(A,G,.5,3),b.push({o:F,axis:"y",v:.25})}{const G=new At;G.add(p(u(new te(.16,.26,.9,8),o.woodD),0,.45,0)),G.add(p(u(new on(.22,16,12),f("#5fe0d0",1),!1),0,1.12,0));for(let $=0;$<3;$++){const F=$/3*hn*2;g(G,new V(Math.cos(F)*.14,.92,Math.sin(F)*.14),new V(Math.cos(F),2,Math.sin(F)),.3,.03,o.bone,0,5)}jt(A,G,3,-3.2)}const P=[];for(const[G,$,F]of[[.2,-3.4,5],[.75,-3.5,3],[-4.2,3.3,4]]){const[lt,Pt]=_n(N,G,$);let Et=Xe;for(let Bt=0;Bt<F;Bt++){const Yt=y(.06,.1);P.push({x:lt+y(-.03,.03),y:Et+Yt/2,z:Pt+y(-.03,.03),sx:y(.32,.42),sy:Yt,sz:y(.24,.3),ry:N.ry+y(-.3,.3),c:T(t.BOOK_COLS)}),Et+=Yt}}s.instanced(s.UNIT_BOX,P,{cast:!0}),jt(A,st(),-4.3,3.4).position.y=Xe+.42,jt(A,Rt(.5),-4.5,2.9),jt(A,Rt(.34),-4.2,2.7),me(A,"E",rt(.9,1.6),-3,xt-.3,.04),me(A,"S",vt(),1.6,Xe+2.1,.1);{const G=new At;G.add(p(u(new te(2.2,2.4,7.6,22),d("#ffffff",{map:S(l.castleWall,3.5,2.4)})),0,3.8,0)),G.add(p(u(new te(2.6,2.4,.4,22),o.stone),0,7.7,0)),G.add(p(u(new Pn(2.9,3.6,22),d("#ffffff",{map:S(l.roof,5,2)})),0,9.7,0)),G.add(p(z(.45),0,11.8,0));for(const[$,F]of[[.5,2.6],[2,4.6],[3.6,3.4],[5.2,5.6]])G.add(p(v(u(new It(.4,.9,.12),o.pane,!1),0,-$+hn/2,0),Math.cos($)*2.32,F,Math.sin($)*2.32));G.add(p(v(rt(1,2.2),0,.6,0),Math.sin(.6)*2.42,6.8,Math.cos(.6)*2.42)),we(A,G,5.6,3.4)}Kt(A.g,[[-5.8,4.9],[-5.8,7.6],[-9,7.6],[-9,4.9]],.7);for(let G=0;G<10;G++)we(A,Zt(y(.6,.9)),y(-8.6,-6.2),y(5.3,7.1));we(A,ie(),1.2,6.2),we(A,Dt(1.6,!0),3,6.7,hn),we(A,ne(2.2),-.4,5.6),we(A,Ae(0),-4.6,4.6),we(A,bt(.55),6.2,-1.4,.3),we(A,bt(.4),6.3,-.8,.8),Ct("dirt",..._n(N,.5,6.4),4.6,2.2,-N.ry,.013),Jt(A,4.42,-3.4,-.2,.84),He(A.upper.U,[[4,0],[4,-2],[4.84,-2]],.2);for(const G of[-3.6,-1.4,1])le(A,xe(2),G,-N.d/2+Fn/2+.27);for(const G of[-2.1,.3,2.5])le(A,xe(2),-N.w/2+Fn/2+.27,G,hn/2);le(A,I(2.2,1,.8,o.wood),.2,.7),le(A,Xt(),-.4,.6).position.y=1.04,le(A,Xt(),.9,.9).position.y=1.04,le(A,p(u(new It(.5,.03,.36),d("#e6d9bc")),0,0,0),.3,.5).position.y=1.03,le(A,Rt(.2),-.6,1).position.y=1,le(A,Rt(.14),.95,.4).position.y=1,le(A,$t(),.2,1.6),le(A,$t(),-.9,1.5),le(A,Fe(),2.4,2.9,hn),le(A,re(),-2.6,2.6),le(A,ye(),2.9,-2.8),le(A,Q(1.3,["#3a1f3a",a.bone,"#5a2a4a",a.redD,"#e0cfa8","#3a1f3a"]),.2,.7),Ee(A,"S",B(),-.6,1.75,.06),Ee(A,"E",vt(),2.4,1.8,.1),le(A,oe(),-3.6,3.2,0)}{const N=yi.studio,A=ct(N,{pitch:.58}),xt=Xe+N.wallH,_=Te("paper");jt(A,_.g,-2,-1.6);{const Pt=new At;Pt.add(u(new It(1.6,1.25,.08),o.wood)),Pt.add(p(new ze(new cn(1.45,1.1),new Kn({map:l.moodboard,toneMapped:!1})),0,0,.05)),me(A,"N",Pt,1.6,Xe+1.75,.08)}jt(A,I(1.2,.7,.74,o.woodL),2.6,-2,.1);for(const[Pt,Et,Bt]of[[-.35,-.1,"#3f5f8f"],[0,.12,a.red],[.32,-.05,a.gold],[.12,-.2,"#5f8a52"]])jt(A,p(u(new te(.08,.09,.16,12),d(Bt)),0,.08,0),2.6+Pt,-2+Et).position.y=Xe+.78;for(let Pt=0;Pt<3;Pt++){const Et=p(u(new It(.8,.6,.04),d(T(["#efe4cc","#e2d4b6"]))),0,.3,0);Et.rotation.x=-.22,jt(A,Et,3.7-Pt*.1,1.4+Pt*.12,-hn/2)}jt(A,Zt(1.1),3.8,2.8),jt(A,Zt(.9),-3.8,2.9),jt(A,xe(1.6),-N.w/2+Fn/2+.27,.6,hn/2),me(A,"E",rt(.9,1.5),.6,xt-.3,.04);const[P,G,$,F]=N.deck;A.g.add(p(u(L(new It(G-P,.2,F-$),2.6),d("#ffffff",{map:l.planks})),(P+G)/2,.1,($+F)/2));const lt=p(new At,0,.2,0);A.g.add(lt),Kt(lt,[[P,$+.1],[P,F],[-2,F]],.85),Kt(lt,[[3.4,F],[G,F],[G,$+.1]],.85),m(lt,Qt(),-1.5,5.3,Math.atan2(-2.4- -1.5,6.2-5.3)),m(lt,Dt(1.6,!0),3,4.4,0),m(lt,Zt(1),-3.7,4),m(lt,Zt(.8),3.8,7.1),m(lt,Ae(0),-3.9,7.3),m(lt,p(u(new te(.16,.14,.3,10),o.wood),0,.15,0),-3,5),m(lt,p(u(new te(.14,.12,.26,10),o.red),0,.13,0),-2.7,4.6);for(let Pt=0;Pt<14;Pt++)we(A,p(u(new on(.14,8,6),d(T([a.red,a.bone,"#d98a3a",a.redL]))),0,.14,0),y(-3.5,3.5),y(-5.2,-4.2));we(A,ne(2),4.9,-4.6)}const X=Te("screen"),j=Te("screen");{const N=yi.workshop,A=ct(N,{pitch:.6,chimney:[-4,-1.6]}),xt=Xe+N.wallH;jt(A,X.g,-3,-1.4),jt(A,j.g,2,-1.4),jt(A,ye(),-5,2.6);{const _=new At;for(const P of[.9,1.5])_.add(p(u(new It(2.4,.06,.4),o.wood),0,P,0));for(const P of[-1,1])_.add(p(u(new It(.06,1.7,.4),o.woodD),P*1.2,.85,0));for(let P=0;P<7;P++)_.add(p(Gt(T(["#5fb8c8","#8fbf5a","#d98a3a","#9a7ac8","#5fe0d0"])),-1+P*.32,.93+P%2*.6,0));_.add(p(z(.14),.9,1.65,0)),jt(A,_,-.5,-N.d/2+Fn/2+.25)}{const _=I(2,.8,.86,o.woodD);_.add(p(gt(),.4,.9,0)),_.add(v(p(u(new te(.02,.02,.4,6),o.wood),-.5,.92,.1),hn/2,0,.4)),jt(A,_,3.9,-3.2)}{const _=new At;_.add(p(u(new It(.9,.8,.8),o.iron),0,.4,0)),_.add(p(u(new cn(.4,.3),f("#ff7a2a",1.8),!1),0,.35,.41)),_.add(p(u(new te(.1,.1,2.2,8),o.iron),0,1.9,-.2)),jt(A,_,-5.2,.7,hn/2)}for(const[_,P,G,$]of[[4.2,1.7,.4,a.gold],[3.5,1.35,.26,a.ironL]]){const F=new At;F.add(v(u(new te(G,G,.1,18),d($)),hn/2,0,0));for(let lt=0;lt<10;lt++){const Pt=lt/10*hn*2;F.add(p(u(new It(.12,.12,.1),d($)),Math.cos(Pt)*(G+.05),Math.sin(Pt)*(G+.05),0))}me(A,"N",F,_,Xe+P,.1),b.push({o:F,axis:"z",v:$===a.gold?.6:-.9})}me(A,"W",W(4),-1.2,Xe,.3),me(A,"S",rt(1,1.7),-2.4,xt-.3,.04),me(A,"S",_t(a.red),2.6,Xe+1.8,.1),jt(A,Ht(),-5.2,-3.2),jt(A,bt(.6),-4.6,-3.4,.3),jt(A,bt(.6),5,3.2,.2),jt(A,yt(),4.3,3.4),Ct("dirt",..._n(N,0,6.2),6.6,2.8,-N.ry,.013),we(A,Oe(2.6),-2.6,5.4),we(A,ee(),2.6,6.2,.4);{const _=new At;_.add(p(u(new te(.4,.45,.6,12),o.woodL),0,.3,0)),_.add(v(p(u(new te(.03,.03,.7,6),o.woodD),.1,.8,0),0,0,.5)),_.add(v(p(u(new It(.26,.18,.04),o.ironL),-.08,1.1,0),0,0,.5)),we(A,_,-5,5.6)}we(A,Ht(),5.2,5),we(A,Ht(.85),5.8,5.6),we(A,ne(2.4),-6.6,6.8),we(A,kt(0,.9),7.4,-1.4)}let ft;{const N=yi.tavern,A=ct(N,{pitch:.6,chimney:[-1.5,-3.1],stairHole:[-5.34,-4.44,-2.8,-.5]}),xt=Xe+N.wallH;{const _=new At;_.add(p(u(new It(.9,1.1,5),o.wood),0,.55,0)),_.add(p(u(new It(1.1,.08,5.2),o.woodL),0,1.14,0));for(let G=0;G<5;G++)_.add(p(u(new It(.02,.9,.9),o.woodD),-.46,.5,-2+G));for(let G=0;G<6;G++)_.add(p(Gt(T(["#4f7a4a","#8a2a24","#b08a3e","#3f5f8f"])),y(-.2,.2),1.18,-2.2+G*.8));_.add(p(z(.2),0,1.3,2.3)),jt(A,_,4.1,-.6);const P=new At;for(const G of[1.5,2])P.add(p(u(new It(.3,.05,4),o.wood),0,G,0));for(let G=0;G<10;G++)P.add(p(Gt(T(["#4f7a4a","#8a2a24","#b08a3e","#3f5f8f","#5fb8c8"])),0,G%2?2.03:1.53,-1.8+G*.4));jt(A,P,5.12,-.6),jt(A,Ht(.9,!0),4.85,2.6,hn/2),jt(A,Ht(.9,!0),4.85,3.4,hn/2)}{const _=new At;_.add(p(u(L(new It(2.6,2,.9),1.4),o.stone),0,1,0)),_.add(p(u(new It(2.9,.18,1.1),o.wood),0,2.05,.05)),_.add(p(u(new cn(1.2,.8),f("#ff7a2a",2),!1),0,.55,.46)),_.add(p(ie(),0,0,.85)),_.add(p(z(.22),0,2.32,.1)),ft=new Vi("#ff9a4a",12,9,2),ft.position.set(0,.9,1.2),_.add(ft),tt(_,0,.3,.3,1.4),jt(A,_,-1.5,-N.d/2+Fn/2+.46)}jt(A,mt(),-2.2,.8),jt(A,$t(),-3.1,.8),jt(A,$t(),-1.3,.8),jt(A,mt(.65),1,2.3),jt(A,$t(),.1,2.3),jt(A,$t(),1.9,2.3),jt(A,$t(),1,3.2);for(const[_,P]of[[-2.4,.6],[-1.9,1],[1.2,2.1],[.8,2.5]])jt(A,Vt(),_,P).position.y=Xe+.8;jt(A,$t(),3.2,-2.4),me(A,"N",vt(),2.6,Xe+2.1,.1),me(A,"S",_t(a.black),-3,Xe+1.9,.1),me(A,"S",rt(.9,1.6),1.6,xt-.3,.04),me(A,"W",vt(),-2.6,Xe+2.2,.1),Ct("dirt",..._n(N,-.5,6.4),4.8,2.6,-N.ry,.013),we(A,I(3.6,.9,.8,o.woodL),.4,6.55),we(A,Dt(3.6,!1),.4,5.75),we(A,Dt(3.6,!1),.4,7.35,hn);for(const[_,P]of[[-.6,6.4],[.8,6.7],[1.6,6.4]])we(A,Vt(),_,P).position.y=.84;Kt(A.g,[[-4.6,6.6],[-4.6,8.6],[3.6,8.6],[3.6,4.3]],.9);for(const[_,P]of[[-4.6,8.6],[3.6,8.6],[3.6,4.3]])we(A,p(u(new te(.06,.08,2.6,6),o.woodD),0,1.3,0),_,P);C(A.g,[[-4.6,8.6],[3.6,8.6],[3.6,4.3]],2.5,.35),we(A,Ht(),3,5.2),we(A,Ht(.8,!0),2.6,7.9,.3),we(A,w("TAVERN"),-6.4,3.6,-hn/2),we(A,ne(2.2),-8.4,5.6),Jt(A,-4.89,-3.6,-.6,.9),He(A.upper.U,[[-4.44,-.5],[-4.44,-2.8],[-5.34,-2.8]],.2);for(const[_,P]of[[-2.6,a.red],[.8,"#3f5f8f"],[4,a.redD]])le(A,k(P),_,-2.75),le(A,oe(),_+.95,-3.4,hn/2).scale.setScalar(.7),le(A,wt(.8,1.6),_-.5,-1.35),le(A,Rt(.16),_-.62,-3.55);for(const _ of[-.9,2.4])le(A,it(2.5),_,-2.6);{const _=u(new cn(8.6,1.1),d(a.redD),!1);_.rotation.x=-hn/2,le(A,_,.4,.9).position.y=.212}le(A,pt(),.8,3.45,hn),le(A,Dt(1.6,!0),2.8,3.4,hn),le(A,I(.9,.7,.8,o.woodL),4.4,1.6),le(A,$t(),4.4,2.4),le(A,Rt(.16,0),4.5,1.5).position.y=1;{const _=new At;_.add(p(u(new te(.06,.12,.8,8),o.woodD),0,.4,0)),_.add(p(u(new te(.28,.2,.14,14),d("#b8b0a8")),0,.86,0)),_.add(v(p(u(new Ci(.24,14),d("#5f8fa8"),!1),0,.92,0),-hn/2,0,0)),le(A,_,-2.2,3.3)}le(A,Zt(.9),-3.6,3.3),Ee(A,"S",_t(a.red),-1.2,1.7,.1),Ee(A,"E",rt(.9,1.5),1.6,2.5,.04)}return{HOUSES:dt,buildHouse:ct,inH:jt,outH:we,onWall:me,W2:_n,deskF:X,deskB:j,hearthLight:ft,drawBoard:E}}const{PI:xn}=Math;function _a(s,t,e){let n=1e9;for(let i=0;i<e.length-1;i++){const[r,o]=e[i],[a,l]=e[i+1],c=a-r,h=l-o,d=c*c+h*h||1,f=Math.max(0,Math.min(1,((s-r)*c+(t-o)*h)/d));n=Math.min(n,Math.hypot(s-r-c*f,t-o-h*f))}return n}function Jd(s,t,e,n){const i=e?[...s,s[0]]:s,r=[],o=[],a=[];let l=0;for(let h=0;h<i.length;h++){const d=i[Math.max(0,h-1)],f=i[Math.min(i.length-1,h+1)];let u=f[0]-d[0],p=f[1]-d[1];if(e&&(h===0||h===i.length-1)){const T=s[s.length-1],S=s[1];u=S[0]-T[0],p=S[1]-T[1]}const v=Math.hypot(u,p)||1,m=-p/v,g=u/v,y=i[h];if(h>0){const T=i[h-1];l+=Math.hypot(y[0]-T[0],y[1]-T[1])}if(r.push(y[0]+m*t/2,n,y[1]+g*t/2,y[0]-m*t/2,n,y[1]-g*t/2),o.push(0,l,1,l),h>0){const T=h*2;a.push(T-2,T,T-1,T-1,T,T+1)}}const c=new fn;return c.setAttribute("position",new De(r,3)),c.setAttribute("uv",new De(o,2)),c.setIndex(a),c.computeVertexNormals(),c}async function YS(s,t,e){const{scene:n,TEX:i,toon:r,mesh:o,at:a,rot:l,tiled:c,rnd:h,rr:d,pick:f,wallUV:u,nrm:p,M:v,instanced:m}=s,{SPINNERS:g,plantFlora:y,skullPole:T,totem:S,brazier:L,hay:R}=t,M=new V(-62,27,70).normalize(),b=new ze(new on(600,32,16),new ai({side:jn,depthWrite:!1,fog:!1,uniforms:{zen:{value:new Me("#2b3b78")},mid:{value:new Me("#7f8fc4")},hor:{value:new Me("#f2aa7c")},low:{value:new Me("#c98a72")},sunCol:{value:new Me("#ffa864")},sunDir:{value:M}},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 zen, mid, hor, low, sunCol, sunDir; varying vec3 vDir;
    void main() {
      vec3 d = normalize(vDir); float h = d.y;
      vec3 c = h > 0.0 ? mix(mix(hor, mid, smoothstep(0.0, 0.22, h)), zen, smoothstep(0.22, 0.85, h)) : mix(hor, low, smoothstep(0.0, -0.35, h));
      float s = max(dot(d, sunDir), 0.0);
      c += sunCol * (pow(s, 6.0) * 0.45 + pow(s, 90.0) * 0.8 + pow(s, 2000.0) * 6.0);
      gl_FragColor = vec4(c * 1.2, 1.0);
    }`}));b.renderOrder=-100,b.frustumCulled=!1,n.add(b);const z=new wh("#d6a487",230,640);n.fog=z;const O=new ig("#9aa8d8","#4a3428",1.05);n.add(O);const K=new Kf("#ffb070",2.3);K.position.copy(M).multiplyScalar(110),K.castShadow=!0,K.shadow.mapSize.set(4096,4096),Object.assign(K.shadow.camera,{left:-70,right:70,top:66,bottom:-66,near:1,far:260}),K.shadow.camera.updateProjectionMatrix(),K.shadow.bias=-5e-4,K.shadow.normalBias=.05,n.add(K);const nt=new Ao;for(let B=0;B<=160;B++){const Qt=B/160*xn*2,Gt=jr(Qt),gt=Math.cos(Qt)*Gt,yt=-Math.sin(Qt)*Gt;B===0?nt.moveTo(gt,yt):nt.lineTo(gt,yt)}const tt=new Ga(nt,{depth:2.4,bevelEnabled:!0,bevelThickness:.5,bevelSize:.7,bevelSegments:3,curveSegments:4});tt.rotateX(-xn/2);const I=c(i.grass,1/9,1/9);function st(B,Qt){const Gt=i.strata.clone();return Gt.wrapS=wi,Gt.wrapT=oi,Gt.repeat.set(1/8,-1/(Qt-B)),Gt.offset.set(0,Qt/(Qt-B)),Gt.needsUpdate=!0,r("#ffffff",{map:Gt})}const ot=new ze(tt,[r("#ffffff",{map:I}),st(-1.9,1.5)]);ot.position.y=-2.9,ot.receiveShadow=!0,n.add(ot);const Q=CS(s,await e);n.add(Q.underside);for(const B of["walls","towers","gate"])n.add(Q[B]);const vt=r("#fff4ea",{emissive:"#e8c8b0",emissiveIntensity:.25}),rt=new on(1,16,12),W=new At;function _t(B){const Qt=(gt,yt,ee)=>gt.set(yt).lerp(new Me(ee),B),Gt=b.material.uniforms;for(const gt of["zen","mid","hor","low","sunCol"])Qt(Gt[gt].value,ns[gt],es[gt]);Qt(z.color,ns.fog,es.fog),Qt(O.color,ns.sky,es.sky),Qt(O.groundColor,ns.ground,es.ground),O.intensity=Tr.lerp(ns.skyLight,es.skyLight,B),Qt(K.color,ns.sun,es.sun),K.intensity=Tr.lerp(ns.sunLight,es.sunLight,B),Qt(vt.color,ns.cloudBody,es.cloudBody),Qt(vt.emissive,ns.cloud,es.cloud)}n.add(W);for(let B=0;B<22;B++){const Qt=B/22*xn*2+d(-.12,.12),Gt=d(100,260),gt=d(1.6,3.2),yt=new At;for(let ee=0;ee<7;ee++){const mt=new ze(rt,vt),Vt=d(1.6,2.8)*gt;mt.scale.set(Vt,Vt*.7,Vt),mt.position.set(d(-3.5,3.5)*gt,d(-.3,1.2)*gt,d(-1.8,1.8)*gt),yt.add(mt)}yt.position.set(Math.cos(Qt)*Gt,d(-45,28),Math.sin(Qt)*Gt),W.add(yt)}{const B=[],Qt=[],Gt=[];for(let gt=0;gt<420;gt++){const yt=gt/420*xn*2+d(-.006,.006),ee=jr(yt);if(h()<.55){const mt=d(.5,2.8),Vt=d(-.55,-1.8);B.push({x:Math.cos(yt)*(ee+.8),y:Vt-mt/2,z:Math.sin(yt)*(ee+.8),sx:d(.7,1.3),sy:mt,sz:d(.7,1.3),rx:xn+d(-.12,.12),rz:d(-.12,.12),c:f(["#4a3424","#3e2c20","#4f6a3a","#5a4a30"])})}gt%2===0&&Qt.push({x:Math.cos(yt)*(ee+.3),y:-.06,z:Math.sin(yt)*(ee+.3),sx:d(.5,.8),sy:d(.18,.28),sz:d(.5,.8),c:f(["#5f7f42","#6a8a48","#55753c"])})}for(let gt=0;gt<7;gt++){const yt=d(0,xn*2),ee=jr(yt)+d(4,12);Gt.push({x:Math.cos(yt)*ee,y:d(-14,-4),z:Math.sin(yt)*ee,s:d(.8,2.2)})}m(new Pn(.06,1,4),B,{}),m(new on(1,10,6),Qt,{});for(const gt of Gt){const yt=new At;yt.add(a(o(new Hi(1.2*gt.s,0),r("#6e5240")),0,-.4*gt.s,0)),yt.add(a(o(new te(1*gt.s,1.1*gt.s,.3*gt.s,9),r("#6f8b49")),0,.5*gt.s,0)),h()<.6&&yt.add(a(t.tree(f(["pine","autumn","dead"]),.5*gt.s),0,.6*gt.s,0)),yt.position.set(gt.x,gt.y,gt.z),yt.rotation.y=d(0,6),n.add(yt)}}const kt=st(-.75,1.35),oe={ruin:{trees:["tree_pine","tree_spruce","tree_dead","tree_pine","tree_oak"],clear:[[-.25,-.1,.32],[.35,.3,.3],[.1,.5,.14]]},farm:{trees:["tree_oak","tree_fruit","tree_maple","tree_birch","tree_fruit"],clear:[[-.2,-.15,.32],[.3,.25,.46],[.35,-.45,.22],[.05,.55,.12]]},shrine:{trees:["tree_cherry","tree_maple","tree_cherry","tree_cypress"],clear:[[0,0,.45]]},falls:{trees:["tree_pine","tree_spruce","tree_birch","tree_willow","tree_spruce"],clear:[[.25,.3,.33],[.52,.52,.26]]}},bt=["bush_round","bush_round","bush_flower","bush_berry","bush_fern","bush_grass"];function Ht(B,Qt,Gt,gt,yt){y(Qt,Gt,B.position.x+gt,B.position.z+yt,B.position.y)}function $t(B,Qt,Gt,gt){const{trees:yt,clear:ee}=oe[Gt],mt=Qt/10,Vt=[...ee.map(([w,k,wt])=>[w,k,wt]),...gt.map(([w,k])=>[w,k,.16])],C=(w,k,wt)=>{for(let it=0;it<60;it++){const pt=d(0,xn*2),Ct=d(w,k),dt=Math.cos(pt)*Ct,St=Math.sin(pt)*Ct;if(Vt.every(([Ut,q,Tt])=>Math.hypot(dt-Ut,St-q)>Tt+wt))return Vt.push([dt,St,wt]),[dt*Qt,St*Qt]}return null};for(let w=0;w<7;w++){const k=C(.3,.74,.12);k&&y(yt[w%yt.length],d(1,1.3)*mt,B.position.x+k[0],B.position.z+k[1],B.position.y)}for(let w=0;w<9;w++){const k=C(.15,.78,.05);k&&y(f(bt),d(.75,1.25)*mt,B.position.x+k[0],B.position.z+k[1],B.position.y)}}const ue=c(i.water,1,4);function qt(B,Qt,Gt,gt,yt,ee){const mt=new At;mt.position.set(B,Qt,Gt),n.add(mt);const Vt=new Ao;for(let wt=0;wt<=56;wt++){const it=wt/56*xn*2,pt=gt*(1+.12*Math.sin(3*it+ee)+.07*Math.sin(5*it+2*ee));wt===0?Vt.moveTo(Math.cos(it)*pt,-Math.sin(it)*pt):Vt.lineTo(Math.cos(it)*pt,-Math.sin(it)*pt)}const C=new Ga(Vt,{depth:1.4,bevelEnabled:!0,bevelThickness:.35,bevelSize:.5,bevelSegments:2,curveSegments:3});C.rotateX(-xn/2),mt.add(a(new ze(C,[r("#ffffff",{map:I}),kt]),0,-1.75,0));const w=o(new Pn(gt*.95,gt*2.3,12,3),r("#6e5240"),!1);w.rotation.x=xn,w.position.y=-2.1-gt*1.15,mt.add(w);for(let wt=0;wt<14;wt++){const it=d(0,xn*2),pt=d(.2,.9);mt.add(a(l(o(new Hi(d(.8,2)*(gt/10),0),r(f(["#6e5240","#5f4636","#7a5c47"]))),d(0,3),d(0,3),0),Math.cos(it)*gt*.95*pt,-2.1-(1-pt)*gt*2.3,Math.sin(it)*gt*.95*pt))}for(let wt=0;wt<26;wt++){const it=d(0,xn*2),pt=d(.6,2.4);mt.add(a(l(o(new Pn(.07,pt,4),r("#4a3424")),xn,0,0),Math.cos(it)*gt*1.02,-.6-pt/2,Math.sin(it)*gt*1.02))}const k=gt/10;if(yt==="ruin"){const wt=a(new At,-gt*.25,0,-gt*.1);wt.add(a(o(new te(1.7*k,1.9*k,5.5*k,14),r("#ffffff",{map:c(i.castleWall,2.5,1.6)})),0,2.75*k,0));for(let pt=0;pt<7;pt++){const Ct=pt/7*xn*2;wt.add(a(o(new It(.7*k,d(.4,1.6)*k,.5*k),v.stone),Math.cos(Ct)*1.6*k,5.6*k,Math.sin(Ct)*1.6*k))}wt.add(a(o(new It(.4*k,1*k,.1),v.pane,!1),0,2.6*k,1.85*k)),mt.add(wt);for(const pt of[-1,1])mt.add(a(o(new It(.7*k,3.2*k,.7*k),v.stone),gt*.35+pt*1.3*k,1.6*k,gt*.3));mt.add(a(o(new It(3.3*k,.6*k,.7*k),v.stone),gt*.35,3.4*k,gt*.3)),mt.add(a(T(2.4),gt*.1,0,gt*.5));const it=[[.5,-.5,"tree_pine"],[-.6,.5,"tree_maple"],[.2,.6,"tree_dead"]];for(const[pt,Ct,dt]of it)Ht(mt,dt,1.2*k,pt*gt,Ct*gt);$t(mt,gt,yt,[[.5,-.5],[-.6,.5],[.2,.6]])}else if(yt==="farm"){const wt=a(new At,-gt*.2,0,-gt*.15);wt.add(a(o(u(new It(3.6*k,2.2*k,2.8*k),2.2*k,1.3),v.plankWall),0,1.1*k,0));const it=new te(2.1*k,2.1*k,4*k,3,1);wt.add(a(l(o(it,r("#ffffff",{map:i.roof})),0,0,xn/2),0,2.2*k+.9*k,0)),wt.add(a(o(new It(.8*k,1.5*k,.1),v.woodD),0,.75*k,1.42*k)),wt.add(a(o(new It(.6*k,.6*k,.1),v.pane,!1),1.1*k,1.3*k,1.42*k)),mt.add(wt);const pt=o(new cn(gt*.8,gt*.5),r("#ffffff",{map:i.field}),!1);pt.rotation.x=-xn/2,pt.position.set(gt*.3,.03,gt*.25),mt.add(pt);const Ct=a(new At,gt*.35,0,-gt*.45);Ct.add(a(o(new te(.8*k,1.2*k,4*k,12),r("#e3d5b6")),0,2*k,0)),Ct.add(a(o(new Pn(1.2*k,1.4*k,12),r("#ffffff",{map:i.roof})),0,4.7*k,0));const dt=a(new At,0,3.6*k,1*k);for(let St=0;St<4;St++){const Ut=new At;Ut.rotation.z=St*xn/2,Ut.add(a(o(new It(.5*k,2.6*k,.04),r("#e3d5b6",{side:Sn})),.3*k,1.5*k,0)),dt.add(Ut)}Ct.add(dt),g.push({o:dt,axis:"z",v:.4}),mt.add(Ct),Ht(mt,"tree_maple",1.1*k,-gt*.55,gt*.4),mt.add(a(R(.5*k),gt*.05,0,gt*.55)),$t(mt,gt,yt,[[-.55,.4]])}else if(yt==="shrine"){for(let it=0;it<6;it++){const pt=it/6*xn*2;mt.add(a(l(o(new It(.7*k,d(2,3)*k,.5*k),v.stone),0,-pt,d(-.1,.1)),Math.cos(pt)*3*k,1.2*k,Math.sin(pt)*3*k))}mt.add(S(4*k));for(const it of[.8,3.9])mt.add(a(L(0,1.2*k),Math.cos(it)*1.8*k,0,Math.sin(it)*1.8*k));const wt=[[.6,.4],[-.5,-.5],[.4,-.6]];for(const[it,pt]of wt)Ht(mt,"tree_maple",1.1*k,it*gt,pt*gt);$t(mt,gt,yt,wt)}else{const wt=[[-.5,-.3,"tree_pine"],[-.2,-.6,"tree_pine"],[.4,-.4,"tree_oak"],[-.6,.3,"tree_maple"]];for(const[Ct,dt,St]of wt)Ht(mt,St,1.2*k,Ct*gt,dt*gt);$t(mt,gt,yt,wt),mt.add(a(l(o(new Ci(gt*.28,24),r("#5c96b4",{emissive:"#2c5a72",emissiveIntensity:.35}),!1),-xn/2,0,0),gt*.25,.04,gt*.3));const it=new ze(new cn(1.8*k,gt*3.2),new Kn({map:ue,color:"#acb5c8",transparent:!0,opacity:.85,side:Sn,depthWrite:!1}));it.position.set(gt*.62,-gt*1.6,gt*.62),it.rotation.y=xn/4,mt.add(it);const pt=o(new cn(1.2*k,gt*.55),r("#6fa9c9"),!1);pt.rotation.set(-xn/2,0,-xn/4),pt.position.set(gt*.45,.05,gt*.45),mt.add(pt)}return mt}qt(-150,6,-105,11,"ruin",.4),qt(165,-4,-60,13,"farm",1.7),qt(115,20,135,9,"shrine",2.9),qt(-165,-14,85,12,"falls",4.1);const ne={};function Oe(B){const Qt=ne[B];if(Qt)return Qt;const Gt={dirt:i.dirt,sand:i.sand,plaza:i.plaza,field:i.field}[B],gt=s.canvasTex(256,256,(ee,mt,Vt)=>{const C=ee.createRadialGradient(mt/2,Vt/2,mt*.3,mt/2,Vt/2,mt/2);C.addColorStop(0,"rgba(255,255,255,1)"),C.addColorStop(1,"rgba(255,255,255,0)"),ee.fillStyle=C,ee.fillRect(0,0,mt,Vt)});gt.wrapS=gt.wrapT=oi;const yt={src:Gt,mask:gt};return ne[B]=yt,yt}let pe=0;function xe(B,Qt,Gt,gt,yt,ee=0,mt=.012,Vt=4){const C=Oe(B),w=c(C.src,gt*2/Vt,yt*2/Vt),k=new ze(new cn(gt*2,yt*2),r("#ffffff",{map:w,alphaMap:C.mask,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1-pe}));return k.rotation.set(-xn/2,0,ee),k.position.set(Qt,mt,Gt),k.receiveShadow=!0,k.renderOrder=-10+pe++*.01,n.add(k),k}const Te={cobble:[i.tCobble,4,.1,"tCobble"],flag:[i.tFlag,4,.1,"tFlag"],dirt:[i.tDirt,6,.45,"tDirt"]},Rt={},Kt=B=>{const Qt=Math.max(0,Math.min(1,B));return Qt*Qt*(3-2*Qt)},Zt=[],ie=B=>B==="cobble"||B==="flag",Dt=B=>B.closed?[...B.line,B.line[0]]:B.line;function Ae(B,Qt){let Gt=null,gt=1e9;for(const yt of Os){if(yt===Qt||yt.kind==="stones")continue;const ee=_a(B[0],B[1],Dt(yt))-yt.w/2;ee<gt&&(gt=ee,Gt=yt)}return gt<.6?Gt:null}function Xt(B,Qt,Gt){const gt=Dt(Gt),yt=Gt.w/2+.02,ee=Qt?[...B].reverse():[...B];let mt=0;for(;mt<ee.length-2&&_a(ee[mt][0],ee[mt][1],gt)<yt;)mt++;if(mt===0)return null;let Vt=ee[mt-1],C=ee[mt];for(let wt=0;wt<12;wt++){const it=[(Vt[0]+C[0])/2,(Vt[1]+C[1])/2];_a(it[0],it[1],gt)<yt?Vt=it:C=it}const k=[[(Vt[0]+C[0])/2,(Vt[1]+C[1])/2],...ee.slice(mt)];return Qt?k.reverse():k}function Fe(B,Qt){const Gt=B.kind;let gt=Dt(B);const yt=B.closed?[!1,!1]:[!B.refs[0],!B.refs[B.refs.length-1]];if(!B.closed&&ie(Gt))for(const ut of[0,1]){if(!yt[ut])continue;const Wt=ut?gt[gt.length-1]:gt[0],et=Ae(Wt,B);if(!et||et.kind===Gt||!ie(et.kind))continue;const Z=Xt(gt,ut===1,et);if(!Z)continue;gt=Z,yt[ut]=!1;const ht=ut?gt[gt.length-1]:gt[0],Lt=ut?gt[gt.length-2]:gt[1],x=Math.hypot(ht[0]-Lt[0],ht[1]-Lt[1])||1;Zt.push({x:ht[0],z:ht[1],tx:(ht[0]-Lt[0])/x,tz:(ht[1]-Lt[1])/x,w:B.w,kind:Gt})}const ee=gt.length,[mt,Vt,C,w]=Te[Gt],k=[0];for(let ut=1;ut<ee;ut++){const Wt=gt[ut],et=gt[ut-1];k.push(k[ut-1]+Math.hypot(Wt[0]-et[0],Wt[1]-et[1]))}const wt=k[ee-1],it=.02+Qt*.0015,pt=[],Ct=[],dt=[],St=[];for(let ut=0;ut<ee;ut++){const Wt=gt[Math.max(0,ut-1)],et=gt[Math.min(ee-1,ut+1)];let Z=et[0]-Wt[0],ht=et[1]-Wt[1];if(B.closed&&(ut===0||ut===ee-1)){const he=gt[ee-2],Ee=gt[1];Z=Ee[0]-he[0],ht=Ee[1]-he[1]}const Lt=Math.hypot(Z,ht)||1,x=-ht/Lt,H=Z/Lt;let J=1,U=1;if(!B.closed)for(const he of[0,1]){const Ee=he?wt-k[ut]:k[ut];yt[he]&&(J=Math.max(J,1+.5*(1-Kt(Ee/2.4))),U=Math.min(U,Kt(Ee/2.2)))}const at=B.w/2*J,ct=[-(at+C),-(at-C),at-C,at+C],Jt=[0,U,U,0],Se=gt[ut];for(let he=0;he<4;he++){const Ee=Se[0]+x*ct[he],le=Se[1]+H*ct[he];pt.push(Ee,it,le),Ct.push(Ee/Vt,le/Vt),dt.push(1,1,1,Jt[he])}if(ut>0)for(let he=0;he<3;he++){const Ee=(ut-1)*4+he,le=Ee+1,He=ut*4+he,me=He+1;St.push(le,me,Ee,Ee,me,He)}}const Ut=new fn;Ut.setAttribute("position",new De(pt,3)),Ut.setAttribute("uv",new De(Ct,2)),Ut.setAttribute("color",new De(dt,4)),Ut.setIndex(St),Ut.computeVertexNormals();let q=Rt[Gt];q||(q=r("#ffffff",{map:mt,normalMap:p(w,Gt==="dirt"?1:1.8),vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),Rt[Gt]=q);const Tt=new ze(Ut,q);Tt.receiveShadow=!0,Tt.renderOrder=-5+Qt*.01,n.add(Tt)}const re=[];function ye(B){const Qt=B.length,Gt=B.map(([mt,Vt])=>_a(mt,Vt,Ca)<1.35);if(!Gt.some(Boolean))return[{pts:[...B],closed:!0}];const gt=Gt.findIndex((mt,Vt)=>!mt&&Gt[(Vt-1+Qt)%Qt]),yt=[];let ee=[];for(let mt=0;mt<=Qt;mt++){const Vt=(gt+mt)%Qt;if(!Gt[Vt]&&mt<Qt){ee.push(B[Vt]);continue}if(ee.length>1&&yt.push({pts:ee,closed:!1}),mt<Qt&&Gt[Vt]&&ee.length){let C=mt;for(;C<Qt&&Gt[(gt+C)%Qt];)C++;const w=ee[ee.length-1],k=B[(gt+C)%Qt],wt=k[0]-w[0],it=k[1]-w[1],pt=Math.hypot(wt,it);re.push({x:(w[0]+k[0])/2,z:(w[1]+k[1])/2,ang:Math.atan2(-it,wt),len:pt})}ee=[]}return yt}Os.forEach((B,Qt)=>{if(B.kind!=="stones"){Fe(B,Qt);return}const Gt=i.roadStones.clone();Gt.wrapS=oi,Gt.wrapT=wi,Gt.repeat.set(1,1/1.3),Gt.needsUpdate=!0;const gt=r("#ffffff",{map:Gt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6});for(const yt of ye(B.line)){const ee=new ze(Jd(yt.pts,B.w,yt.closed,.03),gt);ee.receiveShadow=!0,n.add(ee)}});{const B=(C,w,k,wt,it,pt)=>{const Ct=it-k,dt=pt-wt,St=Ct*Ct+dt*dt||1,Ut=Math.max(0,Math.min(1,((C-k)*Ct+(w-wt)*dt)/St));return Math.hypot(C-k-Ct*Ut,w-wt-dt*Ut)},Qt=(C,w,k,wt)=>{for(const it of Os){if(it===k)continue;const pt=Dt(it),Ct=it.w/2+wt;for(let dt=0;dt<pt.length-1;dt++){const St=pt[dt],Ut=pt[dt+1];if(!(Math.abs(St[0]-C)>Ct+1||Math.abs(St[1]-w)>Ct+1)&&B(C,w,St[0],St[1],Ut[0],Ut[1])<Ct)return!0}}return!1},Gt=[1.5708,-1.6284,-.7646,.1159,-3.0065,2.36],gt=(C,w)=>{const k=Math.hypot(C,w),wt=Math.atan2(w,C);if(k>7.4&&k<9&&Gt.some(it=>{let pt=Math.abs(wt-it)%(2*xn);return pt=Math.min(pt,2*xn-pt),pt*k<1.45}))return!0;for(const it of Pa)if(it.kind==="house"){const[pt,Ct]=mo(it,C,w);if(Math.abs(pt)<it.w/2+.9&&Math.abs(Ct)<it.d/2+.9||it.deck&&pt>it.deck[0]-.5&&pt<it.deck[1]+.5&&Ct>it.deck[2]&&Ct<it.deck[3]+.5)return!0}else if(Math.hypot(C-it.x,w-it.z)<it.r+.6)return!0;for(const it of sh)if(it.kind==="hut"){const[pt,Ct]=mo(it,C,w);if(Math.abs(pt)<it.w/2+.9&&Math.abs(Ct)<it.d/2+.9)return!0}else if(Math.hypot(C-it.x,w-it.z)<(it.r||2)+.4)return!0;return Math.hypot(C,w)>jr(Math.atan2(w,C))-1.2},yt=[],ee=[],mt=r("#5a4030",{transparent:!0,opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8});for(const C of Os){if(C.kind==="stones")continue;const w=Dt(C),k=C.kind!=="dirt",wt=it=>{const pt=w[Math.max(0,it-1)],Ct=w[Math.min(w.length-1,it+1)],dt=Math.hypot(Ct[0]-pt[0],Ct[1]-pt[1])||1;return[-(Ct[1]-pt[1])/dt,(Ct[0]-pt[0])/dt]};for(let it=0;it<w.length;it++){const[pt,Ct]=wt(it),dt=Math.atan2(pt,Ct)+xn/2,St=w[it];for(const Ut of[-1,1]){const q=C.w/2+.07,Tt=St[0]+pt*Ut*q,ut=St[1]+Ct*Ut*q;if(!(gt(Tt,ut)||Qt(Tt,ut,C,.25))&&(k&&yt.push({x:Tt,y:.04,z:ut,sx:.2,sy:.13,sz:d(.4,.47),ry:dt+d(-.04,.04),c:C.kind==="flag"?f(["#8a7a70","#7e6f66","#94857a"]):f(["#9a8f86","#8a8078","#a39a90"])}),it%3===0&&h()<.7)){const Wt=q+(k?.25:.1)+d(0,.35),et=St[0]+pt*Ut*Wt,Z=St[1]+Ct*Ut*Wt;if(!gt(et,Z)&&!Qt(et,Z,C,.2)){const ht=f(["#5f7f42","#6a8a48","#55753c","#7a9450"]);for(let Lt=0;Lt<5;Lt++)ee.push({x:et+d(-.15,.15),y:.11,z:Z+d(-.15,.15),rx:d(-.4,.4),rz:d(-.4,.4),sy:d(.7,1.3),c:ht})}}}}if(!k&&C.w>1.5)for(const it of[-1,1]){const pt=w.map((dt,St)=>{const[Ut,q]=wt(St);return[dt[0]+Ut*it*.45,dt[1]+q*it*.45]}),Ct=new ze(Jd(pt,.18,!1,.035),mt);Ct.receiveShadow=!0,Ct.renderOrder=-4,n.add(Ct)}}for(const C of Zt){const w=-C.tz,k=C.tx,wt=Math.max(2,Math.round((C.w+.3)/.42));for(let it=0;it<wt;it++){const pt=-((C.w+.3)/2)+(it+.5)*(C.w+.3)/wt;yt.push({x:C.x+w*pt-C.tx*.1,y:.045,z:C.z+k*pt-C.tz*.1,sx:.4,sy:.12,sz:.24,ry:Math.atan2(w,k)+xn/2+d(-.04,.04),c:f(["#8a7a70","#7e6f66","#94857a"])})}}m(new sl(1,1,1,1,.2),yt,{cast:!1});const Vt=m(new Pn(.06,.24,4),ee,{});Vt&&(Vt.userData.noLine=!0)}return{models:Q,skyDome:b,setNight:_t,sun:K,island:ot,cloudRing:W,grassTex:I,strataMat:st,crossings:re,patch:xe}}const ec={radius:.5,y:.14,scale:[1,.92,1.05]},qS=[[.18,.3,0],[.5,.4,.04],[.84,.52,.08],[1.14,.74,.08],[1.32,1.04,.05],[1.36,1.38,0],[1.28,1.66,-.05]],KS=.17,xa=24,nc=8,ZS=s=>1-.97*s**1.2;function JS(){const s=new Pf(qS.map(([r,o,a])=>new V(r,o,a))),t=new Ih(s,xa,KS,nc,!1),e=t.attributes.position,n=new V,i=new V;for(let r=0;r<=xa;r++){s.getPointAt(r/xa,n);const o=ZS(r/xa);for(let a=0;a<=nc;a++){const l=r*(nc+1)+a;i.fromBufferAttribute(e,l).sub(n).multiplyScalar(o).add(n),e.setXYZ(l,i.x,i.y,i.z)}}return t}const{PI:_e}=Math;function $S(s){const{M:t,COL:e,TEX:n,toon:i,glow:r,mesh:o,rbox:a,at:l,rot:c,put:h,spike:d,rnd:f,rr:u,pick:p,canvasTex:v,tiled:m,planarUV:g,wallUV:y}=s,T=s.scene,S=[],L=[],R=[],M=[],b=v(64,128,(E,D,X)=>{const j=()=>{E.beginPath(),E.moveTo(D/2,2),E.bezierCurveTo(D*.62,X*.3,D*.98,X*.55,D*.86,X*.8),E.bezierCurveTo(D*.76,X*.98,D*.24,X*.98,D*.14,X*.8),E.bezierCurveTo(D*.02,X*.55,D*.38,X*.3,D/2,2),E.closePath()},ft=E.createLinearGradient(0,X,0,0);ft.addColorStop(0,"rgba(255, 246, 214, 1)"),ft.addColorStop(.3,"rgba(255, 196, 92, 1)"),ft.addColorStop(.65,"rgba(255, 110, 40, 0.95)"),ft.addColorStop(1,"rgba(220, 40, 30, 0)"),j(),E.fillStyle=ft,E.fill(),E.save(),E.translate(D*.5,X*.92),E.scale(.5,.55),E.translate(-D*.5,-X*.92),j(),E.fillStyle="rgba(255, 252, 235, 0.9)",E.fill(),E.restore()});b.wrapS=b.wrapT=oi;const z=new gs({map:b,color:new Me(1.6,1.25,1),transparent:!0,depthWrite:!1,toneMapped:!1}),O=new gs({map:b,color:new Me(2.2,2,1.6),transparent:!0,depthWrite:!1,toneMapped:!1}),K=new gs({map:n.soft,color:"#ff8a3a",transparent:!0,opacity:.4,depthWrite:!1,blending:Ri});function nt(E,D,X,j,ft=1){const N=new At,A=new Wi(z);A.center.set(.5,.06),A.scale.set(.34*ft,.68*ft,1),N.add(A);const xt=new Wi(O);xt.center.set(.5,.04),xt.scale.set(.18*ft,.34*ft,1),N.add(xt);const _=new Wi(K);return _.scale.setScalar(1.5*ft),_.position.y=.2*ft,N.add(_),N.position.set(D,X,j),E.add(N),L.push({f:N,ph:u(0,6),s:ft}),N}const tt=(()=>{const E=new At,D=o(new on(ec.radius,16,12),t.bone);D.scale.set(...ec.scale),D.position.y=ec.y,E.add(D),E.add(l(o(new It(.62,.28,.5),t.bone),0,-.24,.16));for(const X of[-1,1]){const j=o(new on(.14,10,8),t.dark,!1);j.scale.z=.5,j.position.set(X*.19,.08,.45),E.add(j)}return E.add(c(l(o(new Pn(.06,.12,3),t.dark,!1),0,-.1,.5),_e,0,0)),E.add(l(o(new It(.42,.03,.02),t.dark,!1),0,-.25,.42)),E})();function I(E=.3){const D=tt.clone();return D.scale.setScalar(E),D}const st=JS();function ot(E=.3){const D=tt.clone();for(const X of[-1,1]){const j=o(st,t.bone);j.scale.x=X,D.add(j)}return D.scale.setScalar(E),D}function Q(E=1,D=t.bone){const X=new At;for(const j of[-1,1]){const ft=o(new Cn(.5*E,.09*E,6,12,_e*.6),D);ft.rotation.set(0,j>0?0:_e,.25),ft.position.set(j*.35*E,0,0),X.add(ft)}return X}let vt=7;const rt=(E,D)=>E+(D-E)*((vt=vt*16807%2147483647)/2147483647);function W(E,D,X,j,ft,N,A,xt,_=0){const P=l(o(_?a(N,A,xt,_):new It(N,A,xt),D),X,j,ft);return E.add(P),P}function _t(E,D,X,j=.75){const ft=new It(E,D,X),N=ft.attributes.position;for(let A=0;A<N.count;A++)N.getY(A)<0&&(N.setX(A,N.getX(A)*j),N.setZ(A,N.getZ(A)*j));return ft.computeVertexNormals(),ft}function kt(E,D,X,j,ft,N,A=Math.max(2,Math.round(X/.2))){const xt=X/A;for(let _=0;_<A;_++)W(E,N,0,j+rt(-.004,.004),-X/2+xt*(_+.5),D+rt(-.02,.02),ft,xt-.012,.012)}function oe(E,D,X,j,ft,N){W(E,t.iron,D-ft*.055,X,j-N*.012,.13,.014,.028),W(E,t.iron,D-ft*.012,X,j-N*.055,.028,.014,.13)}const bt=(()=>{const E=[];for(let D=0;D<=10;D++){const X=D/10;E.push(new Nt(.3+Math.sin(X*_e)*.06,(X-.5)*.8))}return new Ph(E,20)})(),Ht=E=>.3+Math.sin((E/.8+.5)*_e)*.06;function $t(E=1,D=!1){const X=new At,j=o(bt,i("#ffffff",{map:n.planks}));for(const ft of[-.33,-.17,.17,.33])j.add(l(c(o(new Cn(Ht(ft)+.006,.02,5,24),t.iron),_e/2,0,0),0,ft,0));for(const ft of[-.17,.17])for(let N=0;N<6;N++){const A=N/6*_e*2;j.add(l(o(new on(.016,5,4),t.ironL),Math.cos(A)*(Ht(ft)+.025),ft,Math.sin(A)*(Ht(ft)+.025)))}j.add(l(c(o(new Ci(.3,20),t.woodD),-_e/2,0,0),0,.392,0)),j.add(l(c(o(new Cn(.3,.018,4,24),t.woodD),_e/2,0,0),0,.4,0));for(const ft of[-.1,0,.1])j.add(l(o(new It(.004,.004,.5),t.dark,!1),ft,.394,0));return j.add(l(o(new te(.035,.035,.03,8),t.woodL),.15,.4,.05)),j.scale.setScalar(E),D?(j.rotation.z=_e/2,j.position.y=.36*E):j.position.y=.4*E,X.add(j),X}const ue=i("#ffffff",{map:v(128,128,(E,D,X)=>{E.fillStyle="#7a5538",E.fillRect(0,0,D,X);for(let j=0;j<4;j++)E.fillStyle=j%2?"#70502f":"#84603f",E.fillRect(0,j*32,D,30),E.fillStyle="rgba(40, 24, 14, 0.6)",E.fillRect(0,j*32+30,D,2)})});function qt(E=.6){const D=new At;W(D,ue,0,E/2,0,E*.94,E*.94,E*.94);const X=E*.09,j=E/2-X/2;for(const ft of[-1,1])for(const N of[-1,1])W(D,t.woodD,ft*j,E/2,N*j,X,E,X),W(D,t.woodD,0,E/2+ft*j,N*j,E-X*2,X,X),W(D,t.woodD,ft*j,E/2+N*j,0,X,X,E-X*2);for(const ft of[-1,1]){const N=W(D,t.woodD,0,E/2,ft*(E*.47+.006),E*1.1,X*.8,X*.4);N.rotation.z=ft*_e/4}for(const ft of[-1,1])for(const N of[-1,1])for(const A of[-1,1])W(D,t.iron,ft*(j+.006),E/2+N*(j+.006),A*(j+.006),X*1.2,X*1.2,X*1.2);return D}function ne(){const E=new At,D=o(new on(.28,12,10),i("#b8a07a"));return D.scale.set(1,1.15,.9),D.position.y=.3,E.add(D),E.add(l(o(new te(.08,.14,.14,10),i("#a88f6a")),0,.66,0)),E}function Oe(E,D,X=.8,j=t.wood){const ft=new At,N=.07;kt(ft,E,D,X-N/2,N,j);for(const xt of[-1,1])W(ft,t.woodD,0,X-N-.06,xt*(D/2-.12),E-.34,.12,.04,.01),W(ft,t.woodD,xt*(E/2-.12),X-N-.06,0,.04,.12,D-.34,.01);const A=_t(.1,X-N,.1,.72);for(const[xt,_]of[[-1,-1],[1,-1],[-1,1],[1,1]])ft.add(l(o(A,t.woodD),xt*(E/2-.12),(X-N)/2,_*(D/2-.12))),oe(ft,xt*E/2,X+.004,_*D/2,xt,_);W(ft,t.woodD,0,.17,0,E-.3,.06,.05,.01);for(const xt of[-1,1])W(ft,t.woodD,xt*(E/2-.12),.17,0,.05,.06,D-.3,.01);return ft}function pe(E=.7){const D=new At;D.add(l(o(new te(E,E,.08,24),t.wood),0,.76,0)),D.add(l(c(o(new Cn(E,.022,5,32),t.iron),_e/2,0,0),0,.76,0));for(const X of[-E*.5,0,E*.5])W(D,t.dark,X,.801,0,.006,.004,Math.sqrt(E*E-X*X)*1.96);D.add(l(o(new te(.08,.11,.7,10),t.woodD),0,.37,0)),D.add(l(o(new te(.13,.13,.06,10),t.iron),0,.5,0));for(let X=0;X<4;X++){const j=X*_e/2+_e/4,ft=W(D,t.woodD,Math.sin(j)*E*.25,.05,Math.cos(j)*E*.25,.09,.08,E*.6,.015);ft.rotation.y=j}return D}function xe(){const E=new At;E.add(l(o(new te(.24,.24,.07,16),t.wood),0,.45,0)),E.add(l(c(o(new Cn(.24,.012,4,20),t.iron),_e/2,0,0),0,.45,0));for(let D=0;D<3;D++){const X=D/3*_e*2+.5,j=o(new te(.028,.034,.46,6),t.woodD);j.position.set(Math.cos(X)*.15,.22,Math.sin(X)*.15),j.rotation.set(-Math.sin(X)*.2,0,Math.cos(X)*.2),E.add(j)}return E.add(l(c(o(new Cn(.16,.014,4,14),t.woodD),_e/2,0,0),0,.17,0)),E}function Te(E=1.8,D=!0){const X=new At;for(const j of[-1,1])W(X,t.woodL,rt(-.01,.01),.45,j*.11,E,.07,.2,.015);for(const j of[-1,1]){const ft=j*(E/2-.2);for(const N of[-1,1]){const A=l(o(_t(.08,.44,.07,1),t.woodD),ft,.21,N*.12);A.rotation.x=-N*.2,X.add(A)}W(X,t.woodD,ft,.385,0,.09,.06,.44,.01),W(X,t.iron,ft,.487,.2,.1,.012,.03)}if(W(X,t.woodD,0,.14,0,E-.4,.05,.05,.01),D){for(const j of[-1,1])W(X,t.woodD,j*(E/2-.2),.74,-.21,.07,.56,.06,.012);for(const j of[.64,.9])W(X,t.woodL,rt(-.01,.01),j,-.225,E-.1,.11,.05,.015)}return X}function Rt(E=.16,D=0){const X=new At;if(X.add(l(o(new te(.04,.045,E,10),i("#eadfc4")),0,E/2,0)),nt(X,0,E,0,.35),D){const j=new Vi("#ffb36a",D,5,2);j.position.y=E+.15,X.add(j)}return X}function Kt(){const E=new At;return E.add(l(I(.22),0,.12,0)),E.add(l(Rt(.14),0,.24,0)),E}function Zt(E){const D=new At,X=i(E,{emissive:E,emissiveIntensity:.18});return D.add(l(o(new te(.06,.07,.2,10),X),0,.1,0)),D.add(l(o(new te(.022,.03,.1,8),X),0,.25,0)),D}function ie(){const E=new At;return E.add(l(o(new te(.07,.06,.15,12),t.woodL),0,.075,0)),E.add(l(c(o(new Ci(.062,12),i("#efe0b0")),-_e/2,0,0),0,.14,0)),E.add(l(o(new Cn(.045,.012,6,12),t.woodL),.08,.08,0)),E}function Dt(E=1){const D=new At;D.add(l(o(new te(.22*E,.16*E,.34*E,12),i("#8a4a30")),0,.17*E,0));for(let X=0;X<6;X++){const j=X/6*_e*2;d(D,new V(Math.cos(j)*.06*E,.32*E,Math.sin(j)*.06*E),new V(Math.cos(j)*.5,1,Math.sin(j)*.5),.5*E,.1*E,i(p([e.leaf,e.leafD,e.leafL])),0,5)}return D}const Ae=["#8a2a24","#3f5f8f","#b08a3e","#4f7a4a","#5a3f7a","#a85a2c","#2f4f45","#d8c8a0"],Xt=s.UNIT_BOX;function Fe(E=2){const D=new At,X=2.4,j=.5;W(D,i("#3a2519"),0,X/2,-j/2+.03,E-.1,X-.1,.04);for(const N of[-1,1])W(D,t.woodD,N*(E/2-.04),X/2,0,.08,X,j,.015);for(let N=0;N<4;N++){const A=N<3?.27+N*.72:X-.03;W(D,t.wood,0,A,0,E-.14,.06,j-.04),W(D,t.woodL,0,A+.01,j/2-.02,E-.12,.08,.04,.01)}W(D,t.woodD,0,.1,.02,E,.2,j,.02),W(D,t.wood,0,X+.04,.02,E+.1,.08,j+.08,.02),W(D,t.woodD,0,X+.11,.03,E+.18,.07,j+.14,.02);for(const N of[-1,1])W(D,t.iron,N*(E/2-.02),X-.12,j/2+.004,.06,.2,.012),W(D,t.iron,N*(E/2-.1),X-.04,j/2+.004,.2,.06,.012);D.add(l(I(.13),E/2-.25,2.62,.05));const ft=[];for(let N=0;N<3;N++){let A=-E/2+.12;for(;A<E/2-.2;){if(f()<.12){A+=.18;continue}const xt=u(.07,.14),_=u(.34,.56),P=f()<.1?.18:0;ft.push({x:A+xt/2,y:.33+N*.72+_/2,z:.08,sx:xt,sy:_,sz:u(.28,.36),rz:P,c:p(Ae)}),A+=xt+.012+P*.4}}return s.instanced(Xt,ft,{parent:D,cast:!0}),D}function re(E,D){const X=v(512,512,(N,A)=>{D.forEach((xt,_)=>{N.fillStyle=xt,N.beginPath(),N.arc(A/2,A/2,A/2-_*34,0,_e*2),N.fill()}),N.fillStyle=D[1];for(let xt=0;xt<12;xt++){const _=xt/12*_e*2;N.beginPath(),N.arc(256+Math.cos(_)*196,256+Math.sin(_)*196,10,0,_e*2),N.fill()}}),j=o(new Ci(E,48),i("#ffffff",{map:X}),!1);j.rotation.x=-_e/2,j.position.y=.012;const ft=new At;return ft.add(j),ft}function ye(E=n.painting){const D=new At;for(const X of[-1,1]){const j=l(o(new It(.06,1.8,.06),t.wood),X*.36,.9,0);j.rotation.z=X*-.12,D.add(j)}return D.add(c(l(o(new It(.06,1.7,.06),t.wood),0,.84,-.3),.35,0,0)),D.add(l(o(new It(1.05,.82,.05),i("#efe4cc")),0,1.25,.05)),D.add(l(new ze(new cn(.95,.72),new Kn({map:E,toneMapped:!1})),0,1.25,.079)),D.add(l(o(new It(1,.05,.14),t.wood),0,.82,.08)),D}function B(E){const D=new At;kt(D,1.7,.84,.745,.08,t.woodL,4),W(D,t.woodD,0,.78,.43,1.74,.05,.03,.01),W(D,t.wood,.55,.36,0,.5,.66,.76,.02);for(let j=0;j<3;j++)W(D,t.woodL,.55,.15+j*.2,.385,.44,.17,.02,.01),W(D,t.iron,.55,.17+j*.2,.402,.12,.025,.02);for(const j of[-.34,.34])D.add(l(o(_t(.09,.7,.09,.7),t.woodD),-.76,.35,j));W(D,t.woodD,-.76,.14,0,.05,.05,.62,.01);for(const j of[-1,1])oe(D,j*.85,.79,.42,j,1);const X={g:D,kb:null,screen:null,light:null};if(E==="screen"){const j=l(new At,-.12,.805,-.25);j.userData.y0=.805,j.add(o(new It(.62,.035,.2),t.iron));for(const[_,P]of[[-.06,.54],[0,.56],[.06,.5]])j.add(l(o(new It(P,.012,.04),r("#ff5a3a",.55),!1),0,.022,_));D.add(j),X.kb=j;const ft=new At;ft.add(o(new It(1.04,.7,.05),t.woodD));const N=new Kn({map:n.code,transparent:!0,opacity:.4,toneMapped:!1}),A=c(l(new ze(new cn(.92,.58),N),0,0,-.03),0,_e,0);ft.add(A),X.screen=A,ft.add(l(new ze(new cn(.92,.58),N),0,0,.03)),ft.add(l(o(new It(.08,.13,.08),t.woodD),0,-.41,0)),ft.add(l(o(new It(.34,.02,.2),t.woodD),0,-.455,0)),ft.add(l(I(.09),.46,.4,0)),ft.position.set(-.12,1.25,.17),D.add(ft);const xt=new Vi("#7fe8ff",0,3.2,2);xt.position.set(-.12,1.25,-.35),D.add(xt),X.light=xt,D.add(l(ie(),.6,.79,.15))}else E==="paper"?(D.add(c(l(new ze(new cn(.9,.63),i("#ffffff",{map:n.paper})),-.15,.796,0),-_e/2,0,0)),D.add(c(l(o(new te(.012,.012,.22,6),t.red),.35,.81,.1),0,0,_e/2)),D.add(l(Rt(.12),.65,.79,-.25))):E==="books"&&(D.add(l(o(new It(.42,.06,.3),t.red),-.35,.82,0)),D.add(l(o(new It(.36,.05,.28),i("#3f5f8f")),-.33,.875,.01)),D.add(l(o(new It(.5,.03,.34),i("#e6d9bc")),.1,.81,.05)),D.add(l(Kt(),.62,.79,-.22)));return D.add(l(o(new te(.25,.21,.44,14),t.woodD),0,.22,-.78)),X}function Qt(){const E=new At;return E.add(l(o(new te(.3,.38,.5,10),t.woodD),0,.25,0)),E.add(l(o(new It(.34,.2,.22),t.iron),0,.6,0)),E.add(l(o(new It(.7,.14,.3),t.ironL),0,.77,0)),d(E,new V(.35,.77,0),new V(1,0,0),.32,.1,t.ironL,0,10),E.add(l(o(new It(.4,.02,.06),r("#ff7a2a",1.6),!1),.05,.85,-.05)),E}function Gt(){const E=new At;return E.add(l(o(new te(.06,.06,1.6,8),t.wood),0,.8,0)),E.add(l(o(new te(.28,.32,.8,12),t.straw),0,1.15,0)),E.add(l(o(new on(.22,12,10),t.straw),0,1.75,0)),E.add(l(o(new It(.9,.08,.08),t.wood),0,1.35,0)),E.add(l(c(o(new Cn(.3,.03,6,16),t.red),_e/2,0,0),0,1.2,0)),E}function gt(){const E=new At;E.add(c(l(o(new te(.6,.6,.2,24),i("#ffffff",{map:n.target})),0,1,0),_e/2,0,0));for(const D of[-1,1])E.add(c(l(o(new It(.06,1.4,.06),t.wood),D*.35,.7,-.2),0,0,D*.2));return E}function yt(E=.42){const D=new At;return D.add(c(l(o(new te(E,E,.7,16),t.straw),0,E,0),0,0,_e/2)),D}function ee(E=0,D=1){const X=new At;for(let j=0;j<3;j++){const ft=j/3*_e*2,N=o(new te(.035,.045,1.1,6),t.iron);N.position.set(Math.cos(ft)*.22,.5,Math.sin(ft)*.22),N.rotation.set(Math.sin(ft)*.3,0,-Math.cos(ft)*.3),X.add(N)}X.add(l(o(new te(.42,.24,.3,14,1,!0),t.iron),0,1.05,0)),X.add(c(l(o(new Ci(.36,14),t.dark,!1),0,1.12,0),-_e/2,0,0)),X.add(l(o(new on(.3,10,6,0,_e*2,0,_e/2),r("#ff6a20",1.4),!1),0,1.08,0));for(let j=0;j<4;j++){const ft=j/4*_e*2;d(X,new V(Math.cos(ft)*.42,1.18,Math.sin(ft)*.42),new V(Math.cos(ft)*.4,1,Math.sin(ft)*.4),.22,.04,t.iron,0,5)}if(nt(X,0,1.12,0,1.6),E){const j=new Vi("#ff9a4a",E,9,2);j.position.y=1.7,X.add(j),M.push({l:j,base:E,ph:u(0,6)})}return X.scale.setScalar(D),X}function mt(){const E=new At;E.add(c(l(o(new It(.06,.06,.3),t.iron),0,0,.12),0,0,0));const D=l(o(new te(.045,.06,.5,8),t.woodD),0,.12,.26);return D.rotation.x=.35,E.add(D),E.add(l(o(new te(.08,.06,.12,8),t.iron),0,.36,.34)),nt(E,0,.4,.35,.9),E}function Vt(E=3.2,D=n.banner){const X=new At;X.add(l(o(new te(.05,.07,E+.6,8),t.woodD),0,(E+.6)/2,0)),X.add(c(l(o(new te(.03,.03,1,6),t.iron),0,E+.4,.05),0,0,_e/2)),X.add(l(I(.16),0,E+.72,.02));const j=new ze(new cn(.9,1.9,1,8),i("#ffffff",{map:D,side:Sn})),ft=j.geometry.attributes.position;for(let N=0;N<ft.count;N++)ft.setZ(N,Math.sin(ft.getY(N)*2.6)*.05);return j.geometry.computeVertexNormals(),j.position.set(0,E-.55,.08),j.castShadow=!0,X.add(j),X}function C(E=1.2,D=2.6){const X=new At;X.add(c(l(o(new te(.04,.04,E+.3,6),t.iron),0,0,.04),0,0,_e/2));const j=o(new cn(E,D),i("#ffffff",{map:n.banner,side:Sn}),!1);return j.position.set(0,-D/2,.05),X.add(j),X}function w(E=2.4){const D=new At;D.add(l(o(new te(.05,.08,E,7),t.woodD),0,E/2,0)),D.add(l(ot(.24),0,E+.12,0));for(let X=0;X<3;X++){const j=o(new cn(.12,u(.5,.9)),i(p([e.red,e.redD,e.bone]),{side:Sn}),!1);j.position.set(Math.cos(X*2.1)*.08,E-.5,Math.sin(X*2.1)*.08),j.rotation.y=X*2.1,D.add(j)}return D}function k(E=3){const D=new At,X=Math.max(2,Math.round(E/.9));D.add(c(l(o(new te(.1,.1,E,8),t.wood),0,.45,0),0,0,_e/2));for(let j=0;j<X;j++){const ft=-E/2+(j+.5)*E/X;for(const N of[-1,1]){const A=new At;A.add(l(o(new te(.07,.07,1.4,7),t.woodL),0,0,0)),A.add(l(o(new Pn(.07,.3,7),t.boneD),0,.85,0)),A.position.set(ft,.45,0),A.rotation.x=N*.8,D.add(A)}}return D}function wt(){const E=new At;E.add(l(o(new te(.55,.5,.9,18),t.redD),0,.75,0)),E.add(l(o(new te(.57,.57,.06,18),i("#d8c4a0")),0,1.22,0));for(let D=0;D<3;D++){const X=D/3*_e*2;E.add(c(l(o(new te(.04,.05,.7,6),t.woodD),Math.cos(X)*.42,.3,Math.sin(X)*.42),Math.sin(X)*.2,0,-Math.cos(X)*.2))}return E.add(l(c(o(new Cn(.53,.03,6,20),t.bone),_e/2,0,0),0,1.05,0)),E}function it(E=4){const D=new At,X=[e.red,e.woodL,e.redD,e.wood];for(let j=0;j<4;j++){const ft=o(new te(.42,.46,E/4,10),i(X[j]));ft.position.y=E/8+j*E/4,D.add(ft);for(const N of[-1,1])D.add(l(o(new It(.12,.08,.06),t.bone),N*.15,ft.position.y+.05,.42));D.add(l(o(new It(.36,.06,.06),t.dark),0,ft.position.y-.18,.43))}D.add(l(I(.45),0,E+.25,0)),D.add(l(Q(1.1),0,E+.35,0));for(const j of[-1,1])D.add(c(l(o(new It(1,.12,.1),t.woodD),j*.55,E*.72,0),0,0,j*.2));return D}function pt(E=1.9,D=2.6,X="#8a6a4a"){const j=new At,ft=o(new Pn(E,D,8,1,!0),i(X,{side:Sn}));ft.position.y=D/2,j.add(ft);for(let N=0;N<3;N++){const A=N/3*_e*2+.4;j.add(c(l(o(new te(.04,.04,.9,6),t.woodD),Math.cos(A)*.12,D+.25,Math.sin(A)*.12),Math.sin(A)*.4,0,-Math.cos(A)*.4))}return j.add(c(l(o(new cn(.9,1.3),t.dark,!1),0,.65,E*.82),-.6,0,0)),j.add(c(l(o(new Cn(E*.62,.05,6,24),t.redD),0,D*.35,0),_e/2,0,0)),j}function Ct(E=4){const D=new At;D.add(l(o(new It(1.8,.1,.1),t.wood),0,1.25,0)),D.add(l(o(new It(1.8,.1,.1),t.wood),0,.3,.12));for(const X of[-1,1])D.add(l(o(new It(.1,1.35,.1),t.woodD),X*.85,.67,0));for(let X=0;X<E;X++){const j=-.6+X*1.2/(E-1),ft=new At;X%2?(ft.add(l(o(new It(.07,1.2,.03),i("#c8ccd2")),0,.6,0)),ft.add(l(o(new It(.22,.05,.06),t.gold),0,.2,0))):(ft.add(l(o(new te(.03,.03,1.4,6),t.woodD),0,.7,0)),ft.add(l(o(new It(.34,.24,.04),i("#a8acb2")),.12,1.25,0))),ft.position.set(j,.05,.08),ft.rotation.z=.08,D.add(ft)}return D}function dt(E=2){const D=new At,X=[];for(let j=0;j<4;j++)for(let ft=0;ft<Math.floor(E/.26)-j;ft++)X.push([-E/2+.13+ft*.26+j*.13,.13+j*.22,0]);for(const[j,ft]of X)D.add(c(l(o(new te(.12,.12,.9,8),i(p([e.woodL,"#8a6440","#6e4a30"]))),j,ft,0),_e/2,0,0));return D}function St(){const E=new At;E.add(l(o(new It(1.6,.12,1),t.wood),0,.62,0));for(const D of[-1,1])E.add(l(o(new It(1.6,.36,.06),t.woodL),0,.85,D*.47)),E.add(c(l(o(new te(.42,.42,.08,14),t.woodD),0,.42,D*.58),_e/2,0,0));for(const D of[-1,1])E.add(c(l(o(new It(1.4,.07,.07),t.woodD),1.3,.55,D*.35),0,0,-.18));return E.add(l(ne(),-.3,.68,.1)),E.add(l(qt(.4),.35,.68,-.15)),E}function Ut(){const E=new At;E.add(Oe(2.2,.9,.9,t.woodL));for(const[j,ft]of[[-1.05,-.4],[1.05,-.4],[-1.05,.4],[1.05,.4]])E.add(l(o(new It(.08,2.2,.08),t.woodD),j,1.1,ft));const D=v(256,64,(j,ft,N)=>{for(let A=0;A<8;A++)j.fillStyle=A%2?"#e3d5b6":"#8a2420",j.fillRect(A*32,0,32,N)}),X=o(new It(2.5,.05,1.4),i("#ffffff",{map:D}));X.position.set(0,2.2,.15),X.rotation.x=.22,E.add(X);for(let j=0;j<9;j++)E.add(l(o(new on(.09,8,6),i(p(["#c0392b","#e0a030","#7aa04a","#d06030"]))),u(-.9,.9),.95,u(-.3,.3)));return E.add(l(qt(.5),-1.4,0,.3)),E.add(l($t(.8),1.5,0,-.1)),E}function q(){const E=new At;E.add(l(o(g(new te(1,1.1,.9,22),1.2),t.stone),0,.45,0)),E.add(c(l(o(new Ci(.85,20),i("#3f6f8a",{emissive:"#28485a",emissiveIntensity:.3}),!1),0,.82,0),-_e/2,0,0));for(const X of[-1,1])E.add(l(o(new It(.14,1.7,.14),t.woodD),X*.95,1.5,0));const D=o(new Pn(1.45,.8,4),i("#ffffff",{map:m(n.roof,2,1)}));return D.position.y=2.65,D.rotation.y=_e/4,E.add(D),E.add(c(l(o(new te(.06,.06,1.9,8),t.wood),0,2.05,0),0,0,_e/2)),E.add(l(o(new te(.15,.13,.22,10),t.woodL),.2,1.55,0)),E.add(l(I(.18),0,3.15,0)),E}function Tt(E=0){const D=new At;D.add(l(o(new te(.07,.1,2.8,8),t.iron),0,1.4,0)),D.add(l(o(new It(.55,.06,.06),t.iron),.22,2.7,0));const X=new At;if(X.add(o(new te(.14,.18,.32,8),t.iron)),X.add(l(o(new on(.11,10,8),r("#ffc070",2.2),!1),0,-.02,0)),E){const j=new Vi("#ffc477",E,9,2);X.add(j)}return X.position.set(.44,2.44,0),D.add(X),D}function ut(){const E=new At;W(E,t.wood,0,.25,0,1,.5,.6,.02),E.add(c(l(o(new te(.3,.3,1,16,1,!1,0,_e),t.woodL),0,.5,0),0,0,_e/2));for(const D of[-.38,.38])W(E,t.iron,D,.27,0,.07,.52,.62),E.add(l(c(o(new Cn(.31,.025,4,16,_e),t.iron),0,_e/2,0),D,.5,0));for(const D of[-1,1])for(const X of[-1,1])W(E,t.iron,D*.49,.05,X*.29,.06,.1,.06);W(E,t.gold,0,.44,.31,.16,.2,.025),W(E,t.dark,0,.42,.325,.03,.06,.01);for(const D of[-1,1])E.add(l(c(o(new Cn(.06,.012,4,12),t.iron),0,_e/2,0),D*.51,.3,0));return E.add(l(I(.1),0,.62,.22)),E}function Wt(){const E=new At;W(E,t.woodD,0,.25,0,1.3,.5,1.1,.03),W(E,t.red,0,.58,.05,1.08,.16,.9,.06),W(E,t.woodD,0,1.2,-.48,1.3,1.9,.2,.03),W(E,t.red,0,1.25,-.36,.9,1.3,.06,.03);for(let D=0;D<4;D++)for(const X of[-1,1])E.add(l(o(new on(.03,6,4),t.gold),X*.4,.7+D*.36,-.32));for(const D of[-1,1])W(E,t.woodD,D*.62,.75,0,.18,.5,1,.03),W(E,t.iron,D*.62,1.01,.1,.22,.04,.8,.01),E.add(l(I(.12),D*.62,1.1,.45)),d(E,new V(D*.55,2.15,-.48),new V(D*.3,1,0),.5,.08,t.bone,0,6);return E.add(l(I(.32),0,2.25,-.4)),E.add(l(Q(1),0,2.3,-.4)),E}function et(E=e.red){const D=new At;return D.add(c(o(new te(.42,.42,.06,18),i(E)),_e/2,0,0)),D.add(c(l(o(new Cn(.42,.04,6,20),t.iron),0,0,.03),0,0,0)),D.add(l(I(.16),0,0,.08)),D}function Z(){const E=new At;return E.add(o(new It(.7,.8,.08),t.woodD)),E.add(l(ot(.32),0,.02,.18)),E}function ht(E=.7,D=6){const X=new At;X.add(l(o(new te(.012,.012,1,4),t.iron),0,.5,0)),X.add(c(o(new Cn(E,.04,6,24),t.iron),_e/2,0,0));for(let j=0;j<D;j++){const ft=j/D*_e*2;X.add(l(Rt(.12),Math.cos(ft)*E,.02,Math.sin(ft)*E))}return X}function Lt(E,D,X,j){for(let ft=0;ft<D.length-1;ft++){const[N,A]=D[ft],[xt,_]=D[ft+1],P=5;for(let F=1;F<P;F++){const lt=F/P,Pt=N+(xt-N)*lt,Et=A+(_-A)*lt,Bt=X-Math.sin(lt*_e)*j;E.add(l(o(new on(.09,8,6),r(p(["#ffc070","#ff9a50","#ffe0a0"]),2),!1),Pt,Bt,Et))}const G=Math.hypot(xt-N,_-A),$=o(new te(.008,.008,G,3),t.dark,!1);$.position.set((N+xt)/2,X-j*.6,(A+_)/2),$.rotation.set(0,-Math.atan2(_-A,xt-N),_e/2),E.add($)}}function x(E="round",D=1){const X=new At;if(X.add(l(o(new te(.18*D,.3*D,1.8*D,8),t.wood),0,.9*D,0)),E==="pine")for(let j=0;j<4;j++)X.add(l(o(new Pn((1.5-j*.3)*D,1.4*D,9),i(p(["#3e6a46","#47744c","#355f40"]))),0,(1.6+j*.8)*D,0));else if(E==="dead")for(let j=0;j<4;j++){const ft=o(new te(.04*D,.1*D,1.2*D,6),t.woodD),N=j*1.7;ft.position.set(Math.cos(N)*.3*D,(1.6+j*.25)*D,Math.sin(N)*.3*D),ft.rotation.set(Math.sin(N)*.8,0,-Math.cos(N)*.8),X.add(ft)}else{const j=E==="autumn"?[e.autumn1,e.autumn2,e.autumn3]:[e.leaf,e.leafD,e.leafL];for(const[ft,N,A,xt]of[[0,2.2,0,1.1],[.7,1.9,.3,.8],[-.6,2,-.3,.85],[.1,2.9,-.1,.7],[-.2,2.4,.6,.7]])X.add(l(o(new on(xt*D,14,10),i(p(j))),ft*D,N*D,A*D))}return X.rotation.y=u(0,3),X}const H=new Map;function J(E,D,X,j,ft=0){const N=new Ue().compose(new V(X,ft,j),new bn().setFromAxisAngle(new V(0,1,0),u(0,2*_e)),new V(D*u(.92,1.08),D*u(.9,1.12),D*u(.92,1.08))),A=H.get(E);return A?A.push(N):H.set(E,[N]),!0}function U(E){E.flora.scene.updateMatrixWorld(!0);for(const[D,X]of H){const j=Mp(E.flora,D);if(!j)throw new Error(`no flora model for ${D}`);for(const[ft,N]of vp(s,j)){const A=N.length===1?N[0]:zh(N,!1);if(!A)continue;const xt=new To(A,ft,X.length);X.forEach((_,P)=>xt.setMatrixAt(P,_)),xt.castShadow=!ft.isMeshStandardMaterial,xt.receiveShadow=!0,xt.frustumCulled=!1,T.add(xt)}}}function at(){const E=new At;E.add(l(o(new te(.3,.38,.6,8),t.stone),0,.3,0));const D=l(o(new Lh(.32,0),r("#5fe0d0",1.3),!1),0,1,0);return D.scale.y=1.7,E.add(D),R.push({o:D,axis:"y",v:.6,bob:!0,y0:1}),E}function ct(){const E=new At;E.add(l(o(new on(.5,16,10,0,_e*2,_e*.3,_e*.7),i("#2e2a2c",{side:Sn})),0,.55,0)),E.add(c(l(o(new Ci(.44,16),r("#7a9a3a",.6),!1),0,.8,0),-_e/2,0,0));for(let D=0;D<3;D++){const X=D/3*_e*2;E.add(l(o(new te(.04,.04,.3,6),t.iron),Math.cos(X)*.32,.12,Math.sin(X)*.32))}return E}function Jt(E,D,X=.9,j=-1){for(let ft=0;ft<D.length-1;ft++){if(ft===j)continue;const[N,A]=D[ft],[xt,_]=D[ft+1],P=Math.hypot(xt-N,_-A),G=-Math.atan2(_-A,xt-N);for(const $ of[X*.45,X*.85]){const F=o(new It(P,.07,.06),t.woodL);F.position.set((N+xt)/2,$,(A+_)/2),F.rotation.y=G,E.add(F)}for(const[$,F]of[[N,A],[xt,_]])E.add(l(o(new It(.12,X+.15,.12),t.woodD),$,(X+.15)/2,F))}}function Se(E){const D=new At;D.add(l(o(new It(.1,2.2,.1),t.woodD),0,1.1,0));const X=v(256,96,(j,ft,N)=>{j.fillStyle="#6a4630",j.fillRect(0,0,ft,N),j.strokeStyle="#3a2419",j.lineWidth=8,j.strokeRect(4,4,ft-8,N-8),j.fillStyle="#e3d5b6",j.font=`800 40px ${ih}`,j.textAlign="center",j.textBaseline="middle",j.fillText(E,ft/2,N/2+2)});return D.add(l(o(new It(1.1,.42,.06),i("#ffffff",{map:X})),.25,1.85,0)),D}function he(E=e.red){const D=new At;for(const X of[-1,1])W(D,t.woodD,X*.48,.24,0,.07,.18,1.96,.015);for(const[X,j,ft]of[[-.48,-.98,1],[.48,-.98,1],[-.48,.98,.62],[.48,.98,.62]])W(D,t.woodD,X,ft/2,j,.1,ft,.1,.015),D.add(l(o(new on(.065,8,6),t.wood),X,ft+.04,j));for(let X=0;X<5;X++)W(D,t.wood,-.32+X*.16,.66,-.98,.07,.5,.04,.01);return W(D,t.woodD,0,.92,-.98,.98,.09,.07,.015),W(D,t.woodD,0,.42,-.98,.98,.07,.07,.015),W(D,t.woodD,0,.5,.98,.98,.14,.06,.015),W(D,i("#e6d9bc"),0,.4,0,.9,.16,1.88,.05),W(D,i(E),0,.5,.25,.96,.07,1.36,.03),W(D,i(E),0,.535,-.38,.96,.05,.16,.025),W(D,i("#efe4cc"),0,.54,-.72,.6,.12,.32,.055),W(D,i("#8a7660"),0,.545,.72,.98,.04,.36,.02),D.add(l(I(.12),0,1.08,-.94)),D}function Ee(){const E=new At;E.add(he(e.redD));const D=he("#4a3a30");D.position.y=1.15,E.add(D);for(const[X,j]of[[-.52,-1],[.52,-1],[-.52,1],[.52,1]])E.add(l(o(new It(.1,2.2,.1),t.wood),X,1.1,j));for(let X=0;X<5;X++)E.add(l(o(new It(.06,.05,.06),t.woodL),.52,.4+X*.3,.9));return E}function le(){const E=new At;W(E,t.woodD,0,1.05,0,1.2,1.9,.6,.02);for(const D of[-1,1]){W(E,t.wood,D*.3,1.05,.31,.56,1.78,.03,.01);for(const X of[.62,1.48])W(E,t.woodL,D*.3,X,.33,.4,.66,.02,.008);for(const X of[.4,1.7])W(E,t.iron,D*.52,X,.33,.14,.05,.015);W(E,t.gold,D*.06,1.08,.34,.03,.14,.03)}W(E,t.wood,0,2.05,0,1.32,.1,.68,.02),W(E,t.woodD,0,2.13,.01,1.4,.06,.74,.02);for(const D of[-1,1])for(const X of[-1,1])W(E,t.woodD,D*.54,.05,X*.24,.12,.1,.12,.02);return E}function He(E,D=1.8){const X=new At;return X.add(l(o(y(new It(.12,D,E),D,1.3),t.plankWall),0,D/2,0)),X.add(l(o(new It(.18,.1,E+.04),t.timber),0,D,0)),X}function me(E=.8,D=1.6){const X=new ze(new cn(E,D,6,1),i(e.red,{side:Sn})),j=X.geometry.attributes.position;for(let N=0;N<j.count;N++)j.setZ(N,Math.sin(j.getX(N)*14)*.04);X.geometry.computeVertexNormals(),X.position.y=D/2+.1;const ft=new At;return ft.add(X),ft.add(l(c(o(new te(.02,.02,E+.2,6),t.iron),0,0,_e/2),0,D+.12,0)),ft}function jt(){const E=new At;for(let D=0;D<5;D++)E.add(c(l(o(new te(.045,.045,.42,8),i(p(["#e6d9bc","#d8c8a0","#efe4cc"]))),u(-.15,.15),.05+D%3*.08,u(-.1,.1)),0,u(-.4,.4),_e/2));return E}function we(){const E=new At;for(let X=0;X<3;X++){const j=X/3*_e*2;E.add(c(l(o(new te(.025,.03,1.3,6),t.woodD),Math.cos(j)*.22,.62,Math.sin(j)*.22),Math.sin(j)*.32,0,-Math.cos(j)*.32))}const D=l(c(o(new te(.07,.11,1.3,12),t.gold),.9,0,0),0,1.35,.15);return E.add(D),E}function _n(){const E=new At;E.add(l(o(new te(.06,.22,.9,10),t.woodD),0,.45,0)),E.add(l(o(new on(.34,20,14),i("#2a3050")),0,1.25,0));for(let D=0;D<14;D++){const X=u(0,2*_e),j=u(-1.2,1.2);E.add(l(o(new on(.018,5,4),r("#ffd88a",1.6),!1),Math.cos(X)*Math.cos(j)*.345,1.25+Math.sin(j)*.345,Math.sin(X)*Math.cos(j)*.345))}return E.add(l(c(o(new Cn(.4,.02,6,28),t.gold),0,_e/2,.3),0,1.25,0)),E}const wn=v(256,192,(E,D,X)=>{E.fillStyle="#d8c8a0",E.fillRect(0,0,D,X),E.strokeStyle="#6a4a30",E.lineWidth=3,E.beginPath(),E.moveTo(30,150),E.bezierCurveTo(60,60,140,40,220,90),E.bezierCurveTo(200,150,120,170,30,150),E.stroke(),E.fillStyle="#8a2420";for(const[j,ft]of[[90,100],[150,80],[180,120]])E.beginPath(),E.arc(j,ft,6,0,_e*2),E.fill();E.strokeStyle="rgba(106, 74, 48, 0.5)",E.setLineDash([6,6]),E.beginPath(),E.moveTo(90,100),E.lineTo(150,80),E.lineTo(180,120),E.stroke()});function Wn(){const E=new At;return E.add(o(new It(1.4,1.05,.04),t.woodD)),E.add(l(new ze(new cn(1.3,.95),new Kn({map:wn,toneMapped:!1})),0,0,.03)),E}function ei(){const E=new At,D=i("#6e6668"),X=i("#4a4446"),j=i("#b8b0a8"),ft=o(new za(.32,.8,6,12),D);ft.rotation.x=_e/2,ft.position.set(0,.34,0),ft.scale.set(1.05,1,.85),E.add(ft),E.add(l(o(new on(.24,12,10),j),0,.22,.25));const N=l(new At,0,.5,.78);N.add(o(new on(.24,14,10),D)),N.add(c(l(o(new Pn(.12,.34,10),X),0,-.05,.26),_e/2,0,0)),N.add(l(o(new on(.04,6,4),t.dark,!1),0,-.03,.43));for(const A of[-1,1])N.add(c(l(o(new Pn(.07,.2,6),X),A*.13,.22,-.02),0,0,-A*.3)),N.add(l(o(new on(.03,6,4),r("#ffb84a",1.2),!1),A*.1,.05,.2));N.rotation.x=.25,E.add(N);for(const[A,xt]of[[-.2,.55],[.2,.55]])E.add(c(l(o(new za(.07,.36,4,8),D),A,.08,xt+.15),_e/2,0,0));return E.add(c(l(o(new Pn(.12,.7,8),X),.25,.22,-.75),1.2,.6,0)),E.add(c(l(o(new Cn(.2,.03,6,16),t.red),0,.42,.62),_e/2.4,0,0)),E}return{FLAGS:S,FLAMES:L,SPINNERS:R,FIRE_LIGHTS:M,BOOK_COLS:Ae,flameTex:b,flame:nt,skull:I,hornedSkull:ot,horns:Q,fj:rt,bx:W,taper:_t,boards:kt,cornerIron:oe,barrel:$t,crate:qt,sack:ne,table:Oe,roundTable:pe,stool:xe,bench:Te,candle:Rt,skullCandle:Kt,bottle:Zt,mug:ie,plant:Dt,bookshelf:Fe,rug:re,easel:ye,desk:B,anvil:Qt,dummy:Gt,target:gt,hay:yt,brazier:ee,torch:mt,poleBanner:Vt,hangingBanner:C,skullPole:w,spikes:k,drum:wt,totem:it,tent:pt,weaponRack:Ct,woodpile:dt,cart:St,stall:Ut,well:q,lampPost:Tt,chest:ut,throne:Wt,shield:et,trophy:Z,chandelier:ht,lanternString:Lt,tree:x,plantFlora:J,growFlora:U,crystal:at,cauldron:ct,fence:Jt,signPost:Se,bed:he,bunk:Ee,wardrobe:le,partition:He,curtain:me,scrollStack:jt,telescope:we,starGlobe:_n,wallMap:Wn,wolf:ei,put:h}}const{PI:$d}=Math;function jS(s,t,e,n){const{scene:i,COL:r,toon:o,mesh:a,at:l,rot:c,put:h,rnd:d,rr:f,pick:u,instanced:p}=s,{plantFlora:v,growFlora:m,lampPost:g,skullPole:y}=t,T=Qh.pts;function S(tt,I){let st=!1;for(let ot=0,Q=T.length-1;ot<T.length;Q=ot++){const[vt,rt]=T[ot],[W,_t]=T[Q];rt>I!=_t>I&&tt<(W-vt)*(I-rt)/(_t-rt)+vt&&(st=!st)}return st}function L(tt,I,st,ot,Q,vt){const rt=Q-st,W=vt-ot,_t=rt*rt+W*W||1,kt=Math.max(0,Math.min(1,((tt-st)*rt+(I-ot)*W)/_t));return Math.hypot(tt-st-rt*kt,I-ot-W*kt)}const R=[...Os.map(tt=>({w:tt.w*.65,pts:tt.closed?[...tt.line,tt.line[0]]:tt.line})),{w:1,pts:Ca}],M=[],b=Tp.map(tt=>Yn[tt]);function z(tt,I,st=.6){const ot=Math.atan2(I,tt);if(Math.hypot(tt,I)>jr(ot)-1.6)return!1;for(const Q of R){const vt=Q.pts;for(let rt=0;rt<vt.length-1;rt++){const W=vt[rt],_t=vt[rt+1];if(!(Math.abs(W[0]-tt)>Q.w+st+1.5||Math.abs(W[1]-I)>Q.w+st+1.5)&&L(tt,I,W[0],W[1],_t[0],_t[1])<Q.w+st)return!1}}for(const Q of Pa)if(Q.kind==="house"){const[vt,rt]=mo(Q,tt,I),W=3.4+st;if(Math.abs(vt)<Q.w/2+W&&rt>-Q.d/2-W&&rt<Q.d/2+W+(Q.deck?4.5:0)+(Q.id==="tavern"?5:0))return!1}else if(Math.hypot(tt-Q.x,I-Q.z)<Q.r+(Q.kind==="open"?2.2:1.4)+st)return!1;for(const Q of sh)if(Q.kind==="hut"){const[vt,rt]=mo(Q,tt,I);if(Math.abs(vt)<Q.w/2+2.6+st&&Math.abs(rt)<Q.d/2+2.6+st)return!1}else if(Math.hypot(tt-Q.x,I-Q.z)<Q.r+1.8+st)return!1;for(let Q=0;Q<T.length;Q++){const[vt,rt]=T[Q],[W,_t]=T[(Q+1)%T.length];if(L(tt,I,vt,rt,W,_t)<Qh.thick/2+.8+st||Math.hypot(tt-vt,I-rt)<3.6+st)return!1}if(Math.hypot(tt+44,I-26)<6+st||Math.hypot(tt-tu[0],I-tu[1])<9+st)return!1;for(const Q of b)if(Math.hypot(tt-Q.x,I-Q.z)<1.2+st)return!1;for(const Q of M)if(Math.hypot(tt-Q.x,I-Q.z)<Q.r+st)return!1;return!0}function O(tt,I,st,ot){let Q=0;for(let vt=0;vt<I&&Q<tt;vt++){const rt=f(0,2*$d),W=Math.sqrt(d())*58,_t=Math.cos(rt)*W*1.04,kt=Math.sin(rt)*W*.9;st(_t,kt)&&(ot(_t,kt),Q++)}}O(34,6e3,(tt,I)=>S(tt,I)&&z(tt,I,1.4),(tt,I)=>{v(u(["tree_maple","tree_maple","tree_oak","tree_cherry","tree_fruit","tree_birch","tree_cypress","tree_maple","tree_oak"]),f(.8,1.1),tt,I),M.push({x:tt,z:I,r:2.2})}),O(80,9e3,(tt,I)=>!S(tt,I)&&z(tt,I,1.6),(tt,I)=>{v(u(["tree_pine","tree_pine","tree_spruce","tree_spruce","tree_oak","tree_birch","tree_dead","tree_maple","tree_pine"]),f(.9,1.3),tt,I),M.push({x:tt,z:I,r:2.4})});{const tt=[],I=[],st=[];O(90,9e3,(ot,Q)=>z(ot,Q,.5),(ot,Q)=>{const vt=f(.55,1);v(u(["bush_round","bush_round","bush_flower","bush_berry","bush_fern","bush_grass","bush_flower"]),vt*1.25,ot,Q),M.push({x:ot,z:Q,r:vt})}),O(60,6e3,(ot,Q)=>z(ot,Q,.4),(ot,Q)=>{const vt=f(.25,.8);tt.push({x:ot,y:vt*.3,z:Q,sx:vt,sy:vt*f(.5,.85),sz:vt*f(.8,1.1),ry:f(0,3),c:u(["#8a8078","#7a706a","#968b81","#6e665f"])}),M.push({x:ot,z:Q,r:vt})}),O(1200,16e3,(ot,Q)=>z(ot,Q,.1),(ot,Q)=>{const vt=u(["#5f7f42","#6a8a48","#55753c","#7a9450"]);for(let rt=0;rt<4;rt++)I.push({x:ot+f(-.12,.12),y:.11,z:Q+f(-.12,.12),rx:f(-.35,.35),rz:f(-.35,.35),sy:f(.7,1.2),c:vt})}),O(320,12e3,(ot,Q)=>z(ot,Q,.1),(ot,Q)=>{st.push({x:ot,y:.16,z:Q,c:u([r.red,r.bone,"#d98a3a",r.redL,"#e8c860"])})}),p(new Hi(1,0),tt,{cast:!0});for(const ot of[p(new Pn(.06,.24,4),I,{}),p(new on(.09,7,5),st,{})])ot&&(ot.userData.noLine=!0)}m(n);for(const[tt,I,st]of[["main",9,"lamp"],["ring",13,"skull"],["workshop",6,"skull"],["library",8,"skull"],["dock",6,"skull"]]){const ot=Os.find(vt=>vt.id===tt);if(!ot)continue;const Q=ot.line;for(let vt=6;vt<Q.length-6;vt+=I*2){const[rt,W]=Q[vt-1],[_t,kt]=Q[vt+1],oe=Q[vt],bt=Math.hypot(_t-rt,kt-W)||1,Ht=-(kt-W)/bt,$t=(_t-rt)/bt,ue=vt/(I*2)%2?1:-1,qt=oe[0]+Ht*ue*(ot.w*.62+.5),ne=oe[1]+$t*ue*(ot.w*.62+.5);if(tt==="ring"&&Math.hypot(qt,ne)<10)continue;let Oe=!0;for(const pe of b)Math.hypot(qt-pe.x,ne-pe.z)<2&&(Oe=!1);for(const pe of Pa)pe.kind!=="house"&&Math.hypot(qt-pe.x,ne-pe.z)<pe.r+.5&&pe.id!=="court"&&(Oe=!1);Oe&&h(i,st==="lamp"?g(0):y(f(2,2.6)),qt,ne,Math.atan2(-Ht*ue,-$t*ue))}}const K=[];function nt(){const tt=new At,I=o("#2a2426");tt.add(l(a(new on(.16,8,6),I),0,0,0)),tt.children[0].scale.set(1,.8,1.6),tt.add(l(a(new on(.1,8,6),I),0,.08,.2)),tt.add(c(l(a(new Pn(.03,.12,4),o("#c79a45")),0,.07,.33),$d/2,0,0));for(const st of[-1,1]){const ot=l(new At,st*.1,.02,0);ot.add(l(a(new It(.55,.03,.22),I),st*.27,0,0)),tt.add(ot)}return tt}for(let tt=0;tt<6;tt++){const I=nt();I.userData={r:f(30,55),y:f(16,28),a:f(0,6.28),s:f(.08,.14)},I.scale.setScalar(1.8),i.add(I),K.push(I)}for(const tt of["war","library","tavern"]){const I=e.HOUSES[tt];if(!I)continue;const st=I.roof;for(let ot=0;ot<2;ot++){const Q=nt(),vt=Q.children[3],rt=Q.children[4];vt.visible=rt.visible=!0,vt.rotation.z=.9,rt.rotation.z=-.9,Q.position.set(f(-I.r.w/3,I.r.w/3),st.hR+.3,0),Q.rotation.y=f(0,6),st.R.add(Q)}}return{CROWS:K}}const dr={scale:.75,samples:2,shadowMap:1024,shadowMoving:3,shadowStill:20,fps:30},QS=24,tb=3e3;async function nb(s){const t=s.reducedMotion;let e=s.width,n=s.height;const i=new xy({canvas:s.canvas,antialias:!0,powerPreference:"high-performance"});GS(i,e,n,s.dpr);const r=new W0,o=VS(i,r),a=RS(),l=IS(),c=HS(),h=$S(o),d=await YS(o,h,a);await c;const f=XS(o,h,d,d.models,s.tasks??["todo","todo","todo","todo","todo"]),u=c1(o,h,d,f,d.models),p=jS(o,h,f,d.models),{TEX:v,COL:m,toon:g,rnd:y,rr:T,pick:S,_c:L}=o,{FLAMES:R,SPINNERS:M,FLAGS:b,FIRE_LIGHTS:z}=h,{HOUSES:O,deskF:K,deskB:nt,hearthLight:tt}=f,{mouthMat:I,coreMat:st,fireLight:ot,chimneyTop:Q,emberBase:vt,waterTex:rt,fallTex:W,mists:_t,skyBoat:kt,airship:oe}=u,{CROWS:bt}=p,{skyDome:Ht,cloudRing:$t}=d,ue=Object.fromEntries(zi.map(Y=>[Y,y()*6])),qt=NS(d.crossings),ne=kS(o,r,await l,{reducedMotion:t,phases:ue,start:Es,groundY:qt,flameTex:h.flameTex}),Oe=Object.values(ne.actors),pe=()=>Object.fromEntries(zi.map(Y=>[Y,Xi(Es[Y])]));let xe=pe(),Te=null,Rt=!1;const Kt=new Set,Zt={},ie=[];{const Y=new Set;for(const ve of Object.values(O)){for(const be of Object.values(ve.sides))Y.add(be.up);if(Y.add(ve.roof.R),ve.upper){const be=ve.upper;Y.add(be.U);const Ft=new Map;be.U.traverse(Ne=>{if(!(Ne instanceof ze))return;const Be=Ne.material;let We=Ft.get(Be);We||(We=Be.clone(),Ft.set(Be,We),be.mats.push(We)),Ne.material=We})}}for(const ve of Oe)Y.add(ve.root);for(const ve of ne.apprentices)r.add(ve.root),Y.add(ve.root);for(const{f:ve}of R)Y.add(ve);for(const ve of M)Y.add(ve.o);for(const ve of b)Y.add(ve);for(const ve of bt)Y.add(ve);[K.g,nt.g,kt,oe,$t,Ht].forEach(ve=>Y.add(ve)),r.updateMatrixWorld(!0);const Mt=new Map,Ot=["position","normal","uv"],se=ve=>{if(Y.has(ve))return;for(const de of[...ve.children])se(de);if(!(ve instanceof ze)||ve instanceof To||ve.children.length||Array.isArray(ve.material))return;const be=ve.material,Ft=ve.geometry;if(be.transparent||be.vertexColors||be.isShaderMaterial||be.depthWrite===!1||!Ft.attributes.uv||!Ft.attributes.normal||Ft.attributes.color)return;const Ne=Ft.index?Ft.toNonIndexed():Ft.clone();for(const de of Object.keys(Ne.attributes))Ot.includes(de)||Ne.deleteAttribute(de);Ne.morphAttributes={},Ne.clearGroups(),Ne.applyMatrix4(ve.matrixWorld);const Be=be.uuid+(ve.castShadow?"s":"n"),We=Mt.get(Be);We?We.geos.push(Ne):Mt.set(Be,{m:be,cast:ve.castShadow,geos:[Ne]}),ve.parent?.remove(ve)};se(r);for(const{m:ve,cast:be,geos:Ft}of Mt.values()){const Ne=zh(Ft,!1);if(!Ne){console.warn("could not merge",ve.type);continue}const Be=new ze(Ne,ve);Be.castShadow=be,Be.receiveShadow=!0,Be.matrixAutoUpdate=!1,r.add(Be)}const Le=new Kn({visible:!1});for(const[ve,be]of Object.entries(O)){const Ft=be.top+be.roof.hR,Ne=new ze(new It(be.r.w+.6,Ft,be.r.d+.6),Le);Ne.position.set(be.r.x,Ft/2,be.r.z),Ne.rotation.y=be.r.ry||0,Ne.userData.houseId=ve,r.add(Ne),Ne.updateMatrixWorld(!0),ie.push(Ne)}}const Dt=new ci($n.fov,e/n,$n.near,$n.far),Ae={t:new V(...$n.home.target),p:new V(...$n.home.position)};Dt.position.copy(Ae.p);const Xt=new My(Dt,i.domElement);Xt.target.copy(Ae.t),Xt.enableDamping=!0,Xt.dampingFactor=.08,Xt.minDistance=$n.minDistance,Xt.maxDistance=$n.maxDistance,Xt.maxPolarAngle=$n.maxPolarAngle,Xt.minPolarAngle=$n.minPolarAngle,Xt.screenSpacePanning=!1,Xt.zoomSpeed=.8,Xt.update();function Fe(){const Y=Xt.target,Mt=Math.hypot(Y.x,Y.z),Ot=$n.targetRadius;if(Mt>Ot){const se=Ot/Mt;Dt.position.x-=Y.x*(1-se),Dt.position.z-=Y.z*(1-se),Y.x*=se,Y.z*=se}if(Y.y<$n.targetMinY||Y.y>$n.targetMaxY){const se=Math.max($n.targetMinY,Math.min($n.targetMaxY,Y.y));Dt.position.y+=se-Y.y,Y.y=se}Dt.position.y<$n.minHeight&&(Dt.position.y=$n.minHeight)}let re=null,ye=null,B=null,Qt=!1;function Gt(Y,Mt){if(t){Xt.target.copy(Y),Dt.position.copy(Mt),Xt.update();return}re={t0:performance.now(),dur:1100,ft:Xt.target.clone(),fp:Dt.position.clone(),tt:Y,tp:Mt}}function gt(Y){if(ye=null,Y==="overview"){B=null,Gt(Ae.t.clone(),Ae.p.clone());return}const Mt=O[Y];B=Y,Mt&&(Mt.view="ground");const Ot=Gy(Y,[Dt.position.x-Xt.target.x,Dt.position.z-Xt.target.z]);Gt(new V(...Ot.target),new V(...Ot.position))}let yt=null,ee=null,mt=null,Vt=null;const C=new Zf,w=new Nt,k=Oe.map(Y=>Y.root);function wt(Y){const Mt=i.domElement.getBoundingClientRect();if(Mt.width===0||Mt.height===0)return null;w.set((Y.clientX-Mt.left)/Mt.width*2-1,-((Y.clientY-Mt.top)/Mt.height)*2+1),C.setFromCamera(w,Dt);for(let Ot=C.intersectObjects(k,!0)[0]?.object??null;Ot;Ot=Ot.parent){const se=Ot.userData.agentId;if(se)return se}return null}const it=()=>{re=null,ye=null,mt=null,yt?.()};let pt=0;const Ct=Y=>{re=null,ye=null,Vt={x:Y.clientX,y:Y.clientY,moved:!1}},dt=Y=>{!Vt&&Y.pointerType==="mouse"&&Y.timeStamp-pt>90&&(pt=Y.timeStamp,i.domElement.style.cursor=wt(Y)?"pointer":""),!(!Vt||Vt.moved||Math.hypot(Y.clientX-Vt.x,Y.clientY-Vt.y)<=4)&&(Vt.moved=!0,it())},St=Y=>{const Mt=Vt&&!Vt.moved;if(Vt=null,Y.type!=="pointerup"||!Mt)return;const Ot=wt(Y);Ot&&ee?.(Ot)},q=[["pointerdown",Ct],["pointermove",dt],["pointerup",St],["pointercancel",St],["wheel",it],["keydown",Y=>{Y.key.startsWith("Arrow")&&it()}]];for(const[Y,Mt]of q)i.domElement.addEventListener(Y,Mt,{passive:!0});Xt.listenToKeyEvents(i.domElement);const Tt=Y=>{if(!mt)return!1;const Mt=Yn[xe[mt].spot];return Mt.room===Y.id&&!Mt.out},ut=Y=>Qt||B===Y.id||!!Y.near||Tt(Y);function Wt(Y,Mt){const Ot=Xt.target,se=Math.hypot(Y.r.x-Ot.x,Y.r.z-Ot.z),Le=Math.max(Y.r.w,Y.r.d)*.8+9;Y.near=Y.near?Mt<72&&se<Le+4:Mt<64&&se<Le}function et(Y,Mt,Ot){if(Ot.fading!==Mt){Ot.fading=Mt;for(const se of Y)se.transparent=Mt,se.needsUpdate=!0}}function Z(Y,Mt,Ot){const se=Mt?0:1;Y.s+=(se-Y.s)*Ot,Math.abs(Y.s-se)<.004&&(Y.s=se),Y.up.scale.y=Math.max(.001,Y.s),Y.up.visible=Y.s>.03}function ht(Y){const Mt=Dt.position.distanceTo(Xt.target),Ot=t?1:Math.min(1,Y*5),se=t?1:Math.min(1,Y*6);for(const Le of Object.values(O)){Wt(Le,Mt);const ve=ut(Le),be=ve&&!!Le.upper&&Le.view==="upper",Ft=ve?1:0;Le.lift+=(Ft-Le.lift)*Ot,Math.abs(Le.lift-Ft)<.002&&(Le.lift=Ft);const Ne=Le.roof;Ne.R.position.y=Ne.base+Le.lift*3.4,Ne.R.visible=Le.lift<.97;for(const Qe of Ne.mats)Qe.opacity=1-Le.lift;const Be=Dt.position.x-Le.r.x,We=Dt.position.z-Le.r.z,de=Math.hypot(Be,We)||1,qe=Math.cos(Le.r.ry||0),Ln=Math.sin(Le.r.ry||0),Dn=Qe=>{const Rn=((Qe.n[0]*qe+Qe.n[1]*Ln)*Be+(-Qe.n[0]*Ln+Qe.n[1]*qe)*We)/de;return Rn>.32?Qe.wish=!0:Rn<.06&&(Qe.wish=!1),!!Qe.wish};for(const Qe of Object.values(Le.sides))Z(Qe,ve&&!be&&Dn(Qe),se);if(Le.upper){const Qe=Le.upper,Rn=ve&&!be?1:0;Qe.lift+=(Rn-Qe.lift)*Ot,Math.abs(Qe.lift-Rn)<.002&&(Qe.lift=Rn),et(Qe.mats,Qe.lift>0,Qe),Qe.U.position.y=Qe.top+Qe.lift*3.4,Qe.U.visible=Qe.lift<.97;for(const Qi of Qe.mats)Qi.opacity=1-Qe.lift;for(const Qi of Object.values(Qe.sides))Z(Qi,be&&Dn(Qi),se)}}}function Lt(Y,Mt,Ot,se,Le,ve){const be=new fn;be.setAttribute("position",new Vn(new Float32Array(Y*3),3));const Ft=new eo(be,new ho({color:Mt,size:Ot,map:se,transparent:!0,opacity:Le,depthWrite:!1,blending:se?xr:Ri}));return Ft.frustumCulled=!1,Ft.userData.seed=Float32Array.from({length:Y},()=>Math.random()),Ft.userData.h=Float32Array.from({length:Y},()=>Math.random()*ve),Ft.userData.top=ve,Ft.visible=!t,r.add(Ft),Ft}const x=[{at:Q,p:Lt(30,"#d8cfc6",2.2,v.soft,.5,9),heat:!0}];for(const Y of Object.values(O)){if(!Y.roof.smokeAt)continue;Y.g.updateMatrixWorld(!0);const Mt=Y.roof.R.localToWorld(new V(...Y.roof.smokeAt));x.push({at:Mt,p:Lt(14,"#d8cfc6",1.4,v.soft,.45,5),house:Y})}const H=Lt(60,"#ffb04a",.11,null,.9,4),J=[];for(let Y=0;Y<4;Y++){const Mt=new Wi(new gs({map:v.spark,color:Y%2?"#ffd27a":"#ffffff",transparent:!0,opacity:0,depthWrite:!1,blending:Ri}));Mt.scale.setScalar(.25),K.g.add(Mt),J.push(Mt)}const U=Y=>{const Mt=new Wi(new gs({map:v.spark,color:Y%2?"#ffd27a":"#ffffff",transparent:!0,opacity:0,depthWrite:!1,blending:Ri}));return Mt.scale.setScalar(.22),Mt.raycast=()=>{},Mt},at=["yard-1","yard-2"].map((Y,Mt)=>{const Ot=Yn[Y],se=new At;se.position.set(Ot.x+Math.sin(Ot.ry)*1.1,1.2,Ot.z+Math.cos(Ot.ry)*1.1);const Le=[0,1,2].map(U);return se.add(...Le),r.add(se),{spot:Y,sprites:Le,ph:Mt*1.7}}),ct={};for(const Y of["frontend","backend"]){const Mt=ne.actors[Y].root.getObjectByName("mixamorigRightHand");if(!Mt)continue;const Ot=new At,se=new ze(new te(.055,.05,.13,10),g(m.woodL)),Le=new ze(new te(.057,.057,.025,10),g("#f3ead2"));Le.position.y=.075,Ot.add(se,Le),Ot.position.set(0,.09,.05),Mt.add(Ot),ne.actors[Y].root.updateMatrixWorld(!0),Ot.scale.setScalar(1/Mt.getWorldScale(new V).x),Ot.visible=!1,ct[Y]=Ot}const Jt=[];{const Y=new Set;for(const Ot of Object.values(O)){Y.add(Ot.roof.R);for(const se of Object.values(Ot.sides))Y.add(se.up);if(Ot.upper){Y.add(Ot.upper.U);for(const se of Object.values(Ot.upper.sides))Y.add(se.up)}}r.updateMatrixWorld(!0);const Mt=[];r.traverse(Ot=>{Ot instanceof Vi&&Mt.push(Ot)});for(const Ot of Mt){const se=[];let Le=!1;for(let ve=Ot.parent,be=0;ve&&be<40;ve=ve.parent,be++)Y.has(ve)&&se.push(ve),ve.userData.agentId&&(Le=!0);Le||(r.attach(Ot),se.length&&Jt.push({l:Ot,anc:se,base:Ot.intensity}))}}function Se(){for(const Y of Jt)Y.anc.every(Ot=>Ot.visible)?Y.l.intensity===0&&(Y.l.intensity=Y.base):Y.l.intensity=0}const he=1;r.updateMatrixWorld(!0);const Ee=[];for(const{f:Y,s:Mt}of R){if(Mt<1.3)continue;let Ot=Y,se=!1;for(let Le=0;Ot&&Le<40;Le++)Ot.userData.movesWithWall===!0&&(se=!0),Ot=Ot.parent;se||Ee.push(Y.getWorldPosition(new V))}function le(Y){const Mt=new fn;Mt.setAttribute("position",new Vn(new Float32Array(Y*3),3)),Mt.setAttribute("color",new Vn(new Float32Array(Y*3),3));const Ot=new eo(Mt,new ho({size:.09,map:v.soft,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ri,toneMapped:!1}));return Ot.frustumCulled=!1,Ot.visible=!t,r.add(Ot),Ot}const He=le(Math.max(1,Ee.length*7)),me=He.geometry.attributes.position.count,jt={src:Float32Array.from({length:me},(Y,Mt)=>Mt%Math.max(1,Ee.length)),life:Float32Array.from({length:me},()=>Math.random()),sd:Float32Array.from({length:me},()=>Math.random())},we=240,_n=new eo(new fn,new ho({size:.07,map:v.soft,color:"#ffe2b0",transparent:!0,opacity:.75,depthWrite:!1,blending:Ri}));_n.geometry.setAttribute("position",new Vn(new Float32Array(we*3),3));const wn=Float32Array.from({length:we*3},()=>Math.random());_n.frustumCulled=!1,_n.visible=!t,r.add(_n);const Wn=80,ei=new cn(.16,.1),E=new To(ei,g("#ffffff",{side:Sn}),Wn),D=[];for(let Y=0;Y<Wn;Y++)E.setColorAt(Y,L.set(S([m.autumn1,m.autumn2,m.autumn3,"#c9a03a"]))),D.push({x:T(-30,30),y:T(0,12),z:T(-30,30),r:T(0,6),v:T(.5,.9),w:T(1,3)});E.instanceColor&&(E.instanceColor.needsUpdate=!0),E.frustumCulled=!1,E.visible=!t,r.add(E);const X=new Ue,j=new bn,ft=new Yi,N=new V,A=new V(1,1,1);function xt(Y,Mt){const Ot=He.geometry.attributes.position,se=He.geometry.attributes.color;for(let be=0;be<Ot.count;be++){const Ft=Ee[jt.src[be]];if(!Ft)break;jt.life[be]=jt.life[be]+Mt*(.35+jt.sd[be]*.4),jt.life[be]>1&&(jt.life[be]=jt.life[be]-1);const Ne=jt.life[be],Be=jt.sd[be];Ot.setXYZ(be,Ft.x+Math.sin(Y*(1+Be)+Be*20)*.25*Ne,Ft.y+.2+Ne*2.2,Ft.z+Math.cos(Y*(.8+Be)+Be*9)*.25*Ne);const We=(1-Ne)*(.75+.25*Math.sin(Y*4+Be*30))*2.2;se.setXYZ(be,We,We*.48,We*.16)}Ot.needsUpdate=!0,se.needsUpdate=!0;const Le=_n.geometry.attributes.position,ve=Xt.target;for(let be=0;be<we;be++){const Ft=wn[be*3],Ne=wn[be*3+1],Be=wn[be*3+2],We=((Ft*44+Y*.25*(Ne-.5)-ve.x)%44+66)%44-22,de=((Ne*44+Y*.18*(Ft-.3)-ve.z)%44+66)%44-22;Le.setXYZ(be,ve.x+We,.6+Be*9+Math.sin(Y*.5+Ft*20)*.4,ve.z+de)}Le.needsUpdate=!0;for(let be=0;be<Wn;be++){const Ft=D[be];Ft.y-=Mt*Ft.v,Ft.y<.05&&(Ft.y=T(8,13),Ft.x=ve.x+T(-28,28),Ft.z=ve.z+T(-28,28)),N.set(Ft.x+Math.sin(Y*.9+Ft.r)*.9,Ft.y,Ft.z+Math.cos(Y*.7+Ft.r)*.6),ft.set(Y*Ft.w+Ft.r,Y*.6+Ft.r,Math.sin(Y*2+Ft.r)*1.2),X.compose(N,j.setFromEuler(ft),A),E.setMatrixAt(be,X)}E.instanceMatrix.needsUpdate=!0}r.traverse(Y=>{const Mt=Y.material;(Y instanceof eo||Y instanceof Wi||Y.userData.noLine||Mt&&!Array.isArray(Mt)&&(Mt.blending===Ri||Mt.depthWrite===!1))&&Y.layers.set(he)});for(const Y of[$t,E,Ht])Y.traverse(Mt=>Mt.layers.set(he));Dt.layers.enable(he);const _=new zm({side:Sn}),P=new ti(1,1,{type:Qn});P.depthTexture=new ks(1,1),P.depthTexture.type=Di;const G=new Me(.5,.5,1),$=new Me;function F(){r.overrideMaterial=_,Dt.layers.disable(he);const Y=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,i.getClearColor($);const Mt=i.getClearAlpha();i.setClearColor(G,1),i.setRenderTarget(P),i.clear(),i.render(r,Dt),i.setRenderTarget(null),i.setClearColor($,Mt),i.shadowMap.autoUpdate=Y,Dt.layers.enable(he),r.overrideMaterial=null}const lt=new Fy(i,new ti(1,1,{type:Qn,samples:4}));lt.setPixelRatio(i.getPixelRatio()),lt.addPass(new ky(r,Dt));const Pt="varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Et=new Zc({uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},texel:{value:new Nt},width:{value:1},near:{value:.5},far:{value:900}},vertexShader:Pt,fragmentShader:`#include <packing>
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
    }`});lt.addPass(Et);const Bt=new Cr(new Nt(e,n),.42,.55,.88);p1(Bt),lt.addPass(Bt),lt.addPass(new By);const Yt=new Zc({uniforms:{tDiffuse:{value:null},tDepth:{value:null},texel:{value:new Nt},near:{value:.5},far:{value:900},focus:{value:100},dof:{value:3},ca:{value:0}},vertexShader:Pt,fragmentShader:`#include <packing>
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
    }`});lt.addPass(Yt);const ae=Et.uniforms,ge=Yt.uniforms,zt=(Y,Mt)=>Y[Mt];zt(ae,"tDepth").value=P.depthTexture,zt(ge,"tDepth").value=P.depthTexture;const Ie=i.getPixelRatio();let Ke=!1;const Pe=d.sun.shadow.mapSize.x,Re=[];r.traverse(Y=>{if(!(!(Y instanceof Vi)||Y===ot||Y===tt)){for(let Mt=Y;Mt;Mt=Mt.parent)if(Mt.userData.agentId)return;Re.push(Y)}});function an(Y){if(Y===Ke)return;Ke=Y,_i=-1,Et.enabled=Bt.enabled=Yt.enabled=!Y;for(const se of Re)se.visible=!Y;_n.visible=E.visible=He.visible=!Y&&!t;const{shadow:Mt}=d.sun;Mt.mapSize.setScalar(Y?dr.shadowMap:Pe),Mt.map?.dispose(),Mt.map=null;const Ot=Y?Math.min(Ie,1)*dr.scale:Ie;i.setPixelRatio(Ot),lt.setPixelRatio(Ot);for(const se of[lt.renderTarget1,lt.renderTarget2])se.samples=Y?dr.samples:4,se.dispose();i.shadowMap.autoUpdate=!Y,i.shadowMap.needsUpdate=!0,ce(e,n)}function ce(Y,Mt){const Ot=i.getPixelRatio();i.setSize(Y,Mt),lt.setSize(Y,Mt),Bt.setSize(Y,Mt),P.setSize(Math.floor(Y*Ot),Math.floor(Mt*Ot)),zt(ae,"texel").value.set(1/(Y*Ot),1/(Mt*Ot)),zt(ge,"texel").value.copy(zt(ae,"texel").value),zt(ae,"width").value=Math.max(1,Ot*.85),Dt.aspect=Y/Mt,ni()}let vn=null,Ze=!1,An=Nd,un=null;const hi=()=>Vy(e,n,vn)??Nd;function Hn(Y){An=Y,Y.x===0&&Y.y===0?Dt.clearViewOffset():Dt.setViewOffset(e,n,Y.x,Y.y,e,n)}function ni(){un=null,Hn(hi())}for(const Y of[ae,ge])zt(Y,"near").value=Dt.near,zt(Y,"far").value=Dt.far;ce(e,n);let Je=0,Ge=new Set,rn="evening",Ve=0,je="",ln=-1,Mn=0,Xn=0,Ji=!1,gi=null,_i=-1,$i=0,ji=0;function Fr(Y){_i<0&&(_i=Y+1e3,$i=0,ji=0),!(Y<_i)&&($i++,!(Y-_i<tb)&&(ji=$i*1e3/(Y-_i)<QS?ji+1:0,_i=Y,$i=0,!(ji<2)&&(ji=0,gi?.())))}const Hs=new V,xs=new V,Gs={};let Vs={},Zh=Number.NEGATIVE_INFINITY;const yp=24301,Jh=new Set(["idle","done"]),$h={};let Ws=null,Xs=null,rl="";function Sp(){if(!Xs)return;const Y={};for(const Ot of Oe){const se=xe[Ot.id];Y[Ot.id]=Yn[se.next??se.walk?.to??se.spot].room}const Mt=Oe.map(Ot=>Y[Ot.id]).join();Mt!==rl&&(rl=Mt,Xs(Y))}const Ys=new V;function bp(){if(!Ws)return;const Y={};for(const Mt of Oe){Mt.root.getWorldPosition(Ys),Ys.y+=Us[Mt.id].H*($h[Mt.id]?.74:1)+.25,Ys.project(Dt);const Ot=!!Gs[Mt.id],se=Ot?null:Yn[xe[Mt.id].spot].room;Y[Mt.id]={x:Ys.x,y:Ys.y,z:Ys.z,walking:Ot,room:se}}Ws(Y)}function wp(Y){ln<0&&(ln=Y);const Mt=(Y-ln)/1e3,Ot=Math.min(.05,Mt-Mn);Mn=Mt;for(const Ft of Oe){const Ne=Us[Ft.id].speed;let Be=Yl(xe[Ft.id],Y,Ne,t);if(Te&&Rt&&!Be.walk&&Be.spot===Ap[Ft.id]&&al(Ft.id,Te,Rt,Kt)===Be.spot){for(const Qi of Te.tasks)Qi.owner===Ft.id&&Kt.add(Qi.id);const Rn=al(Ft.id,Te,Rt,Kt);Rn&&(Be=Xl(Be,Rn,Y,Ne,t,oo[Ft.id]))}xe[Ft.id]=Be;const We=Qc(Be,Y);if(Ft.root.position.x=We.x,Ft.root.position.z=We.z,We.walking){const Rn=We.heading-Ft.root.rotation.y;Ft.root.rotation.y+=Math.atan2(Math.sin(Rn),Math.cos(Rn))*Math.min(1,Ot*10)}else Ft.root.rotation.y=We.heading;const de=qt(Ft.root.position.x,Ft.root.position.z);Ft.root.position.y+=(de-Ft.root.position.y)*Math.min(1,Ot*12);const qe=ql(Be,Y),Ln=Yn[Be.spot].pose,Dn=Ky({walking:We.walking,pose:Ln,held:qe,needsYou:Te?.agents[Ft.id].state==="needs-you",hasRaise:!!Ft.model.acts.raise_hand});Zt[Ft.id]=Jy(Ft.id,{spot:Be.spot,walking:We.walking,held:qe,state:Te?.agents[Ft.id].state??null}),Gs[Ft.id]=We.walking,$h[Ft.id]=!We.walking&&(Dn==="sit"||Hh.has(Ln)),ne.lanternFor(Ft,Dn,Mt),ne.drive(Ft,Dn,Ot,We.walking?null:Be.spot,Be.walk?Be.walk.speed/Ne:1);const Qe=ct[Ft.id];if(Qe){const Rn=Vs[Ft.id];Qe.visible=!!Rn&&Rn.act.prop==="mug"&&!We.walking&&Be.spot===Rn.act.spot}}if(ne.driveApprentices(Ge,Ot),rn==="clock"&&Y-Ve>=3e4&&(Ve=Y,d.setNight(eu(rn,new Date))),Te&&Y-Zh>=250){Zh=Y;const Ft=new Set(zi.filter(We=>Jh.has(Te?.agents[We].state??"idle"))),Ne={};for(const We of zi){const de=xe[We];Ne[We]={spot:de.spot,to:de.walk?.to??null,walking:!!Gs[We]}}const Be=i1(Vs,Ft,Ne,Y,{seed:yp,reducedMotion:t});Vs=Be.runs;for(const[We,de]of Object.entries(Be.to))xe[We]=Xl(xe[We],de,Y,Us[We].speed,t,oo[We])}const se=!!Zt.frontend&&Te?.agents.frontend.state==="writing",Le=Xy(Je),ve=Le.heat,be=Yy(Mt,t);Le.mouth!==je&&(je=Le.mouth,I.emissive.set(Le.mouth)),I.emissiveIntensity=.9+ve*1.4+be,st.emissiveIntensity=1.2+ve*1.8+be,ot.intensity=8+ve*16+be*20;for(const[Ft,Ne]of[[K,"frontend"],[nt,"backend"]]){const Be=!!Zt[Ne],We=Ft.screen?.material;We&&(We.opacity+=((Be?1:.3)-We.opacity)*Math.min(1,Ot*4)),Ft.light&&(Ft.light.intensity=Be?3.5:0)}if(ht(Ot),!t){for(const{f:de,ph:qe}of R){const Ln=1+Math.sin(Mt*3.4+qe)*.1+Math.sin(Mt*6.1+qe*2)*.05;de.scale.set(1/Math.sqrt(Ln),Ln,1/Math.sqrt(Ln))}for(const de of z)de.l.intensity=de.base*(1+Math.sin(Mt*2.6+de.ph)*.07+Math.sin(Mt*5.3+de.ph)*.04);tt.intensity=11+Math.sin(Mt*2.9)*.9;for(const de of M)de.o.rotation[de.axis]+=Ot*de.v,de.bob&&(de.o.position.y=(de.y0??0)+Math.sin(Mt*1.6)*.06);const Ft=Math.abs(Math.sin(Mt*5.2+ue.frontend));J.forEach((de,qe)=>{const Ln=se&&Ft<.25;de.material.opacity=Ln?1-Ft*4:0,de.position.set(-.4+qe*.19,.95+qe%2*.12+(Ln?(.25-Ft)*.8:0),qe%2*.08-.29),de.material.rotation=Mt*3+qe});for(const de of at){const qe=["frontend","backend"].some(Dn=>{const Qe=Vs[Dn];return Qe?.act.prop==="sparks"&&Qe.act.spot===de.spot&&xe[Dn].spot===de.spot&&!Gs[Dn]}),Ln=Math.abs(Math.sin(Mt*.9+de.ph));de.sprites.forEach((Dn,Qe)=>{const Rn=qe&&Ln>.97;Dn.material.opacity=Rn?(Ln-.97)*33:0,Dn.position.set((Qe-1)*.16,Qe%2*.1+(Rn?(1-Ln)*6:0),0),Dn.material.rotation=Mt*3+Qe})}K.kb&&(K.kb.position.y=K.kb.userData.y0+(se&&Ft<.2?.03:0));const Ne=H.geometry.attributes.position,Be=H.userData.h,We=H.userData.seed;for(let de=0;de<Ne.count;de++){const qe=We[de];Be[de]=Be[de]+Ot*(.5+qe*.7)*(.5+ve),Be[de]>H.userData.top&&(Be[de]=0),Ne.setXYZ(de,vt.x+Math.sin(Mt*(.6+qe)+qe*10)*.8*qe,vt.y+Be[de],vt.z+Math.cos(Mt*.7+qe*7)*.5*qe)}Ne.needsUpdate=!0,H.material.opacity=Math.min(.95,.2+ve*.5);for(const de of x){const qe=de.p,Ln=qe.geometry.attributes.position,Dn=qe.userData.h,Qe=qe.userData.seed,Rn=de.house?de.house.lift:0;qe.visible=Rn<.5;const Qi=de.heat?.6+ve:.7;for(let ts=0;ts<Ln.count;ts++){const ol=Qe[ts];Dn[ts]=Dn[ts]+Ot*(.5+ol*.4)*Qi,Dn[ts]>qe.userData.top&&(Dn[ts]=0);const qs=Dn[ts];Ln.setXYZ(ts,de.at.x+Math.sin(qs*.8+ol*6)*qs*.16+qs*.3,de.at.y+qs,de.at.z+Math.cos(qs*.6+ol*4)*qs*.14)}Ln.needsUpdate=!0}W.offset.y=(W.offset.y+Ot*1.6)%1,rt.offset.x=(rt.offset.x+Ot*.12)%1,$t.rotation.y+=Ot*.004,_t.forEach((de,qe)=>{de.material.opacity=.42+Math.sin(Mt*.8+qe)*.1});for(const de of bt){const qe=de.userData;qe.a+=Ot*qe.s,de.position.set(Math.cos(qe.a)*qe.r,qe.y+Math.sin(qe.a*3)*.8,Math.sin(qe.a)*qe.r),de.rotation.y=-qe.a,de.children[3].rotation.z=Math.sin(Mt*10+qe.r)*.6,de.children[4].rotation.z=-Math.sin(Mt*10+qe.r)*.6}b.forEach((de,qe)=>{de.rotation.y=Math.sin(Mt*2+qe)*.3}),kt.position.y=-.4+Math.sin(Mt*.9)*.2,kt.rotation.x=Math.sin(Mt*.7)*.03;{const de=oe.userData;de.a+=Ot*.022,oe.position.set(Math.cos(de.a)*de.r,de.y+Math.sin(Mt*.5)*.8,Math.sin(de.a)*de.r),oe.rotation.y=Math.atan2(-Math.cos(de.a),-Math.sin(de.a))}}if(ye&&(ne.actors[ye].root.getWorldPosition(xs),xs.y+=.8),re){ye&&(re.tp.add(xs).sub(re.tt),re.tt.copy(xs));const Ft=Math.min(1,(performance.now()-re.t0)/re.dur),Ne=Ft<.5?4*Ft*Ft*Ft:1-Math.pow(-2*Ft+2,3)/2;Xt.target.lerpVectors(re.ft,re.tt,Ne),Dt.position.lerpVectors(re.fp,re.tp,Ne),Ft>=1&&(re=null)}else if(ye)if(!Gs[ye])ye=null;else{const Ft=xs.sub(Xt.target).multiplyScalar(Math.min(1,Ot*4));Xt.target.add(Ft),Dt.position.add(Ft)}else if(mt){ne.actors[mt].root.getWorldPosition(Hs),Hs.y+=.8;const Ft=Hs.sub(Xt.target).multiplyScalar(t?1:Math.min(1,Ot*4));Xt.target.add(Ft),Dt.position.add(Ft)}if(un){const Ft=performance.now()-un.t0;Hn(Ud(un.from,un.to,Ft,t)),(t||Ft>=Jc)&&(un=null)}if(Se(),Xt.update(),Fe(),bp(),Sp(),!t&&!Ke&&xt(Mt,Ot),Ht.position.copy(Dt.position),zt(ge,"focus").value=Dt.position.distanceTo(Xt.target),Ke){const Ft=Oe.some(Ne=>Gs[Ne.id]);Xn%(Ft?dr.shadowMoving:dr.shadowStill)===0&&(i.shadowMap.needsUpdate=!0)}else F();lt.render(),Xn++}return{renderer:i,scene:r,camera:Dt,controls:Xt,housePicks:ie,houses:O,agentPhase:ue,cast:ne,groundY:qt,place(Y,Mt){const Ot=Yn[Mt];ne.actors[Y].root.position.y=qt(Ot.x,Ot.z),xe[Y]=Xi(Mt,performance.now())},update(Y,Mt){Te=Y,Rt=Mt,Je=Ep(Y),Ge=new Set(Qy(Y));const Ot=performance.now();for(const se of zi){const Le=Jh.has(Y.agents[se].state)?Vs[se]:void 0,ve=Le?Le.act.spot:al(se,Y,Rt,Kt);ve&&(xe[se]=Xl(xe[se],ve,Ot,Us[se].speed,t,oo[se]))}},land(){const Y=performance.now();for(const Mt of zi)xe[Mt]=up(xe[Mt],Y)},restart(){xe=pe(),Kt.clear(),Vs={}},whereIs(Y){const Mt=performance.now(),Ot=Yl(xe[Y],Mt,Us[Y].speed,t),se=Qc(Ot,Mt).walking,Le=se?Ot.walk:null;return{spot:Ot.spot,to:Le?.to??null,path:Le?.path??null,walking:se,held:ql(Ot,Mt)}},get frames(){return Xn},start(){Ji=!1,_i=-1;let Y=0;i.setAnimationLoop(Mt=>{Ji||Ke&&Mt-Y<1e3/dr.fps-5||(Y=Mt,wp(Mt),Fr(Mt))})},stop(){Ji=!0,i.setAnimationLoop(null)},resize(Y,Mt){e=Y,n=Mt,ce(Y,Mt)},flyToRoom:gt,onHandMove(Y){return yt=Y,()=>{yt===Y&&(yt=null)}},onFrame(Y){return Ws=Y,()=>{Ws===Y&&(Ws=null)}},onRooms(Y){return Xs=Y,rl="",()=>{Xs===Y&&(Xs=null)}},onPick(Y){return ee=Y,()=>{ee===Y&&(ee=null)}},flyToAgent(Y){mt=null;const Mt=performance.now(),Ot=Yl(xe[Y],Mt,Us[Y].speed,t),se=l1(Ot,Mt,t),Le=Yn[se.spot];B=O[Le.room]&&!Le.out?Le.room:null,ye=se.track?Y:null;const be=!t||!Ot.walk&&!ql(Ot,Mt)?ne.actors[Y].root.getWorldPosition(new V):new V(se.x,qt(se.x,se.z),se.z);be.y+=.8;const Ft=Dt.position.clone().sub(Xt.target);Ft.lengthSq()<1e-6&&Ft.set(.45,.85,.9),Ft.normalize(),Ft.y=Math.max(Ft.y,.6),Ft.normalize(),Gt(be,be.clone().addScaledVector(Ft,14))},follow(Y){mt=Y,ye=null,Y&&(re=null,B=null)},setLight(Y){rn=Y,Ve=performance.now(),d.setNight(eu(Y,new Date))},onSlow(Y){return gi=Y,()=>{gi===Y&&(gi=null)}},setLow:an,setNight:d.setNight,setOpenHouses(Y){Qt=Y},setFreeArea(Y){vn=Y;const Mt=hi(),Ot=!Ze;Ze=!0;const se=un?un.to:An;Mt.x===se.x&&Mt.y===se.y||(un={from:Ot?Mt:An,to:Mt,t0:performance.now()},Hn(Ud(un.from,Mt,0,t)))},setTasks(Y){f.drawBoard(Y)},dispose(){i.setAnimationLoop(null);for(const[Y,Mt]of q)i.domElement.removeEventListener(Y,Mt);yt=null,ee=null,Ws=null,Xs=null,gi=null,Xt.dispose(),lt.dispose(),P.dispose(),i.dispose()}}}export{nb as createWorld};
