import{R as Mi,W as ho,S as Kn,t as dd,a as ws,A as hh,r as Ta,f as pd,B as Ua,D as mu,F as Ht,b as Fs,c as Oa,d as yo,i as io,N as ji,E as Qi,e as Vp,C as fh,g as dh,l as ph,w as Wp,p as _l,h as Xp}from"./index-D4TPoxw1.js";const gu="187",xr={ROTATE:0,DOLLY:1,PAN:2},mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yp=0,mh=1,qp=2,fo=1,Kp=2,so=3,Es=0,Qn=1,wn=2,Bs=0,vr=1,Ri=2,gh=3,_h=4,Zp=5,pr=100,Jp=101,$p=102,jp=103,Qp=104,e0=200,t0=201,n0=202,i0=203,md=204,gd=205,s0=206,r0=207,o0=208,a0=209,l0=210,c0=211,u0=212,h0=213,f0=214,pc=0,mc=1,gc=2,So=3,_c=4,xc=5,vc=6,Mc=7,_d=0,d0=1,p0=2,hs=0,_u=1,xu=2,vu=3,il=4,Mu=5,yu=6,Su=7,xh="attached",m0="detached",xd=300,br=301,bo=302,xl=303,vl=304,bi=1e3,ri=1001,Fa=1002,Bn=1003,vd=1004,ro=1005,Vn=1006,Ea=1007,Wi=1008,di=1009,Md=1010,yd=1011,wo=1012,bu=1013,Ii=1014,Si=1015,ei=1016,wu=1017,Tu=1018,wr=1020,Sd=35902,bd=35899,wd=1021,Td=1022,Pi=1023,As=1026,Ts=1027,sl=1028,Eu=1029,zs=1030,Au=1031,Ru=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,yc=35840,Sc=35841,bc=35842,wc=35843,Tc=36196,Ec=37492,Ac=37496,Rc=37488,Cc=37489,Ba=37490,Pc=37491,Lc=37808,Dc=37809,Ic=37810,Nc=37811,Uc=37812,Oc=37813,Fc=37814,Bc=37815,zc=37816,kc=37817,Gc=37818,Hc=37819,Vc=37820,Wc=37821,Xc=36492,Yc=36494,qc=36495,Kc=36283,Zc=36284,za=36285,Jc=36286,g0=2200,_0=2201,x0=2202,To=2300,Eo=2301,Ml=2302,vh=2303,gr=2400,_r=2401,ka=2402,Cu=2500,v0=2501,M0=0,Ed=1,$c=2,y0=3200,Ao=0,S0=1,ls="",Nn="srgb",mi="srgb-linear",Ga="linear",dn="srgb",yl=7680,b0=519,w0=512,T0=513,E0=514,Ad=515,A0=516,R0=517,Rd=518,Cd=519,Pd=35044,Mh="300 es",Li=2e3,Ro=2001;function C0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function P0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Co(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function L0(){const s=Co("canvas");return s.style.display="block",s}const yh={};function Ha(...s){const e="THREE."+s.shift();console.log(e,...s)}function Ld(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Pt(...s){s=Ld(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ft(...s){s=Ld(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Mr(...s){const e=s.join(" ");e in yh||(yh[e]=!0,Pt(...s))}function D0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const I0={[pc]:pc,[gc]:vc,[_c]:_c,[So]:xc,[mc]:mc,[vc]:gc,[Mc]:Mc,[xc]:So};class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sh=1234567;const po=Math.PI/180,Tr=180/Math.PI;function Ni(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[s&255]+Jn[s>>8&255]+Jn[s>>16&255]+Jn[s>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function Zt(s,e,t){return Math.max(e,Math.min(t,s))}function Pu(s,e){return(s%e+e)%e}function N0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function U0(s,e,t){return s!==e?(t-s)/(e-s):0}function mo(s,e,t){return(1-t)*s+t*e}function O0(s,e,t,n){return mo(s,e,1-Math.exp(-t*n))}function F0(s,e=1){return e-Math.abs(Pu(s,e*2)-e)}function B0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function z0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function k0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function G0(s,e){return s+Math.random()*(e-s)}function H0(s){return s*(.5-Math.random())}function V0(s){s!==void 0&&(Sh=s);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function W0(s){return s*po}function X0(s){return s*Tr}function Y0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function q0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Dd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function K0(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),h=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*f,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*f,a*c);break;case"ZXZ":s.set(l*f,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*h,a*c);break;case"YXY":s.set(l*h,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*h,a*u,a*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(s,e){if(e.constructor===Float32Array)return s;const t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Du(s,e){if(e.constructor===Float32Array)return s;const t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Er={DEG2RAD:po,RAD2DEG:Tr,generateUUID:Ni,clamp:Zt,euclideanModulo:Pu,mapLinear:N0,inverseLerp:U0,lerp:mo,damp:O0,pingpong:F0,smoothstep:B0,smootherstep:z0,randInt:k0,randFloat:G0,randFloatSpread:H0,seededRandom:V0,degToRad:W0,radToDeg:X0,isPowerOfTwo:Y0,ceilPowerOfTwo:q0,floorPowerOfTwo:Dd,setQuaternionFromProperEuler:K0,normalize:Du,denormalize:Lu},sh=class sh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Zt(this.x,e.x,t.x),this.y=Zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Zt(this.x,e,t),this.y=Zt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sh.prototype.isVector2=!0;let Ne=sh;class Mn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],d=r[o+0],h=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==d||c!==h||u!==p){let m=l*d+c*h+u*p+f*v;m<0&&(d=-d,h=-h,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,a=Math.sin(a*y)/T,l=l*g+d*a,c=c*g+h*a,u=u*g+p*a,f=f*g+v*a}else{l=l*g+d*a,c=c*g+h*a,u=u*g+p*a,f=f*g+v*a;const y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[o],d=r[o+1],h=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*h-c*d,e[t+1]=l*p+u*d+c*f-a*h,e[t+2]=c*p+u*h+a*d-l*f,e[t+3]=u*p-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(r/2),d=l(n/2),h=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-i)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(r+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(r-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(o-i)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const rh=class rh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=i+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Zt(this.x,e.x,t.x),this.y=Zt(this.y,e.y,t.y),this.z=Zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Zt(this.x,e,t),this.y=Zt(this.y,e,t),this.z=Zt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rh.prototype.isVector3=!0;let G=rh;const Sl=new G,bh=new Mn,oh=class oh{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],v=i[0],m=i[3],g=i[6],y=i[1],T=i[4],S=i[7],P=i[2],C=i[5],M=i[8];return r[0]=o*v+a*y+l*P,r[3]=o*m+a*T+l*C,r[6]=o*g+a*S+l*M,r[1]=c*v+u*y+f*P,r[4]=c*m+u*T+f*C,r[7]=c*g+u*S+f*M,r[2]=d*v+h*y+p*P,r[5]=d*m+h*T+p*C,r[8]=d*g+h*S+p*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*r,h=c*r-o*l,p=t*f+n*d+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=f*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(e,t)),this}rotate(e){return Mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return Mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};oh.prototype.isMatrix3=!0;let Wt=oh;const bl=new Wt,wh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){const s={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dn&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dn&&(i.r=yr(i.r),i.g=yr(i.g),i.b=yr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ls?Ga:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[mi]:{primaries:e,whitePoint:n,transfer:Ga,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:dn,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),s}const sn=Z0();function fs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Js;class J0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Js===void 0&&(Js=Co("canvas")),Js.width=e.width,Js.height=e.height;const i=Js.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Co("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $0=0;class Iu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(wl(i[o].image)):r.push(wl(i[o]))}else r=wl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function wl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?J0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}let j0=0;const Tl=new G;class zn extends ms{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,n=ri,i=ri,r=Vn,o=Wi,a=Pi,l=di,c=zn.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ni(),this.name="",this.source=new Iu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Pt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=xd;zn.DEFAULT_ANISOTROPY=1;const ah=class ah{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,S=(h+1)/2,P=(g+1)/2,C=(u+d)/4,M=(f+v)/4,w=(p+m)/4;return T>S&&T>P?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=C/n,r=M/n):S>P?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=C/i,r=w/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=M/r,i=w/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Zt(this.x,e.x,t.x),this.y=Zt(this.y,e.y,t.y),this.z=Zt(this.z,e.z,t.z),this.w=Zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Zt(this.x,e,t),this.y=Zt(this.y,e,t),this.z=Zt(this.z,e,t),this.w=Zt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ah.prototype.isVector4=!0;let gn=ah;class Q0 extends ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new zn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Iu(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Q0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Id extends zn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class em extends zn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const nl=class nl{constructor(e,t,n,i,r,o,a,l,c,u,f,d,h,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,f,d,h,p,v,m)}set(e,t,n,i,r,o,a,l,c,u,f,d,h,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=o*u,h=o*f,p=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,p=c*u,v=c*f;t[0]=d+v*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,p=c*u,v=c*f;t[0]=d-v*a,t[4]=-o*f,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,h=o*f,p=a*u,v=a*f;t[0]=l*u,t[4]=p*c-h,t[8]=d*c+v,t[1]=l*f,t[5]=v*c+d,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-d*f,t[8]=p*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+p,t[10]=d-v*f}else if(e.order==="XZY"){const d=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+v,t[5]=o*u,t[9]=h*f-p,t[2]=p*f-h,t[6]=a*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tm,e,nm)}lookAt(e,t,n){const i=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),_s.crossVectors(n,hi),_s.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),_s.crossVectors(n,hi)),_s.normalize(),Go.crossVectors(hi,_s),i[0]=_s.x,i[4]=Go.x,i[8]=hi.x,i[1]=_s.y,i[5]=Go.y,i[9]=hi.y,i[2]=_s.z,i[6]=Go.z,i[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],T=n[7],S=n[11],P=n[15],C=i[0],M=i[4],w=i[8],k=i[12],F=i[1],K=i[5],ne=i[9],ee=i[13],I=i[2],se=i[6],oe=i[10],Q=i[14],Me=i[3],re=i[7],X=i[11],ve=i[15];return r[0]=o*C+a*F+l*I+c*Me,r[4]=o*M+a*K+l*se+c*re,r[8]=o*w+a*ne+l*oe+c*X,r[12]=o*k+a*ee+l*Q+c*ve,r[1]=u*C+f*F+d*I+h*Me,r[5]=u*M+f*K+d*se+h*re,r[9]=u*w+f*ne+d*oe+h*X,r[13]=u*k+f*ee+d*Q+h*ve,r[2]=p*C+v*F+m*I+g*Me,r[6]=p*M+v*K+m*se+g*re,r[10]=p*w+v*ne+m*oe+g*X,r[14]=p*k+v*ee+m*Q+g*ve,r[3]=y*C+T*F+S*I+P*Me,r[7]=y*M+T*K+S*se+P*re,r[11]=y*w+T*ne+S*oe+P*X,r[15]=y*k+T*ee+S*Q+P*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],p=e[3],v=e[7],m=e[11],g=e[15],y=l*h-c*d,T=a*h-c*f,S=a*d-l*f,P=o*h-c*u,C=o*d-l*u,M=o*f-a*u;return t*(v*y-m*T+g*S)-n*(p*y-m*P+g*C)+i*(p*T-v*P+g*M)-r*(p*S-v*C+m*M)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=t*a-n*o,T=t*l-i*o,S=t*c-r*o,P=n*l-i*a,C=n*c-r*a,M=i*c-r*l,w=u*v-f*p,k=u*m-d*p,F=u*g-h*p,K=f*m-d*v,ne=f*g-h*v,ee=d*g-h*m,I=y*ee-T*ne+S*K+P*F-C*k+M*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const se=1/I;return e[0]=(a*ee-l*ne+c*K)*se,e[1]=(i*ne-n*ee-r*K)*se,e[2]=(v*M-m*C+g*P)*se,e[3]=(d*C-f*M-h*P)*se,e[4]=(l*F-o*ee-c*k)*se,e[5]=(t*ee-i*F+r*k)*se,e[6]=(m*S-p*M-g*T)*se,e[7]=(u*M-d*S+h*T)*se,e[8]=(o*ne-a*F+c*w)*se,e[9]=(n*F-t*ne-r*w)*se,e[10]=(p*C-v*S+g*y)*se,e[11]=(f*S-u*C-h*y)*se,e[12]=(a*k-o*K-l*w)*se,e[13]=(t*K-n*k+i*w)*se,e[14]=(v*T-p*P-m*y)*se,e[15]=(u*P-f*T+d*y)*se,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,d=r*c,h=r*u,p=r*f,v=o*u,m=o*f,g=a*f,y=l*c,T=l*u,S=l*f,P=n.x,C=n.y,M=n.z;return i[0]=(1-(v+g))*P,i[1]=(h+S)*P,i[2]=(p-T)*P,i[3]=0,i[4]=(h-S)*C,i[5]=(1-(d+g))*C,i[6]=(m+y)*C,i[7]=0,i[8]=(p+T)*M,i[9]=(m-y)*M,i[10]=(1-(d+v))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=$s.set(i[0],i[1],i[2]).length();const a=$s.set(i[4],i[5],i[6]).length(),l=$s.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ti.copy(this);const c=1/o,u=1/a,f=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=f,Ti.elements[9]*=f,Ti.elements[10]*=f,t.setFromRotationMatrix(Ti),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Li,l=!1){const c=this.elements,u=2*r/(t-e),f=2*r/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Li)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ro)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Li,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Li)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ro)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};nl.prototype.isMatrix4=!0;let Dt=nl;const $s=new G,Ti=new Dt,tm=new G(0,0,0),nm=new G(1,1,1),_s=new G,Go=new G,hi=new G,Eh=new Dt,Ah=new Mn;class qi{constructor(e=0,t=0,n=0,i=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class Nu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let im=0;const Rh=new G,js=new Mn,es=new Dt,Ho=new G,Hr=new G,sm=new G,rm=new Mn,Ch=new G(1,0,0),Ph=new G(0,1,0),Lh=new G(0,0,1),Dh={type:"added"},om={type:"removed"},Qs={type:"childadded",child:null},El={type:"childremoved",child:null};class yn extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new G,t=new qi,n=new Mn,i=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Wt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ho.copy(e):Ho.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Hr,Ho,this.up):es.lookAt(Ho,Hr,this.up),this.quaternion.setFromRotationMatrix(es),i&&(es.extractRotation(i.matrixWorld),js.setFromRotationMatrix(es),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(om),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new G(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Re extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const am={type:"move"};class Al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(am)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function Rl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class vt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=sn.workingColorSpace){if(e=Pu(e,1),t=Zt(t,0,1),n=Zt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rl(o,r,e+1/3),this.g=Rl(o,r,e),this.b=Rl(o,r,e-1/3)}return sn.colorSpaceToWorking(this,i),this}setStyle(e,t=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){const n=Nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return sn.workingToColorSpace($n.copy(this),e),Math.round(Zt($n.r*255,0,255))*65536+Math.round(Zt($n.g*255,0,255))*256+Math.round(Zt($n.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.workingToColorSpace($n.copy(this),t);const n=$n.r,i=$n.g,r=$n.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=sn.workingColorSpace){return sn.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Nn){sn.workingToColorSpace($n.copy(this),e);const t=$n.r,n=$n.g,i=$n.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(Vo);const n=mo(xs.h,Vo.h,t),i=mo(xs.s,Vo.s,t),r=mo(xs.l,Vo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $n=new vt;vt.NAMES=Nd;class Uu{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(e),this.near=t,this.far=n}clone(){return new Uu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class lm extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ei=new G,ts=new G,Cl=new G,ns=new G,er=new G,tr=new G,Ih=new G,Pl=new G,Ll=new G,Dl=new G,Il=new gn,Nl=new gn,Ul=new gn;class yi{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ei.subVectors(e,t),i.cross(Ei);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ei.subVectors(i,t),ts.subVectors(n,t),Cl.subVectors(e,t);const o=Ei.dot(Ei),a=Ei.dot(ts),l=Ei.dot(Cl),c=ts.dot(ts),u=ts.dot(Cl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(o,ns.y),l.addScaledVector(a,ns.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Il.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Il.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Ul.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Il,r.x),o.addScaledVector(Nl,r.y),o.addScaledVector(Ul,r.z),o}static isFrontFacing(e,t,n,i){return Ei.subVectors(n,t),ts.subVectors(e,t),Ei.cross(ts).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ei.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return yi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;er.subVectors(i,n),tr.subVectors(r,n),Pl.subVectors(e,n);const l=er.dot(Pl),c=tr.dot(Pl);if(l<=0&&c<=0)return t.copy(n);Ll.subVectors(e,i);const u=er.dot(Ll),f=tr.dot(Ll);if(u>=0&&f<=u)return t.copy(i);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(er,o);Dl.subVectors(e,r);const h=er.dot(Dl),p=tr.dot(Dl);if(p>=0&&h<=p)return t.copy(r);const v=h*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(tr,a);const m=u*p-h*f;if(m<=0&&f-u>=0&&h-p>=0)return Ih.subVectors(r,i),a=(f-u)/(f-u+(h-p)),t.copy(i).addScaledVector(Ih,a);const g=1/(m+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(er,o).addScaledVector(tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ki{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Xo.subVectors(this.max,Vr),nr.subVectors(e.a,Vr),ir.subVectors(e.b,Vr),sr.subVectors(e.c,Vr),vs.subVectors(ir,nr),Ms.subVectors(sr,ir),Ls.subVectors(nr,sr);let t=[0,-vs.z,vs.y,0,-Ms.z,Ms.y,0,-Ls.z,Ls.y,vs.z,0,-vs.x,Ms.z,0,-Ms.x,Ls.z,0,-Ls.x,-vs.y,vs.x,0,-Ms.y,Ms.x,0,-Ls.y,Ls.x,0];return!Ol(t,nr,ir,sr,Xo)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,nr,ir,sr,Xo))?!1:(Yo.crossVectors(vs,Ms),t=[Yo.x,Yo.y,Yo.z],Ol(t,nr,ir,sr,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const is=[new G,new G,new G,new G,new G,new G,new G,new G],Ai=new G,Wo=new Ki,nr=new G,ir=new G,sr=new G,vs=new G,Ms=new G,Ls=new G,Vr=new G,Xo=new G,Yo=new G,Ds=new G;function Ol(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ds.fromArray(s,r);const a=i.x*Math.abs(Ds.x)+i.y*Math.abs(Ds.y)+i.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),u=n.dot(Ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const In=new G,qo=new Ne;let cm=0;class Un extends ms{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pd,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.array)}}class Ud extends Un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Od extends Un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class It extends Un{constructor(e,t,n){super(new Float32Array(e),t,n)}}const um=new Ki,Wr=new G,Fl=new G;class Zi{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):um.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);const t=Wr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(Fl)),this.expandByPoint(Wr.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let hm=0;const _i=new Dt,Bl=new yn,rr=new G,fi=new Ki,Xr=new Ki,Hn=new G;class fn extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C0(e)?Od:Ud)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(fi.min,Xr.min),fi.expandByPoint(Hn),Hn.addVectors(fi.max,Xr.max),fi.expandByPoint(Hn)):(fi.expandByPoint(Xr.min),fi.expandByPoint(Xr.max))}fi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Hn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Hn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Hn.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(e,c),Hn.add(rr)),i=Math.max(i,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)a[k]=new G,l[k]=new G;const u=new G,f=new G,d=new G,h=new Ne,p=new Ne,v=new Ne,m=new G,g=new G;function y(k,F,K){c[k]=c[F]=c[K]=1,u.fromBufferAttribute(n,k),f.fromBufferAttribute(n,F),d.fromBufferAttribute(n,K),h.fromBufferAttribute(r,k),p.fromBufferAttribute(r,F),v.fromBufferAttribute(r,K),f.sub(u),d.sub(u),p.sub(h),v.sub(h);const ne=1/(p.x*v.y-v.x*p.y);isFinite(ne)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(ne),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(ne),a[k].add(m),a[F].add(m),a[K].add(m),l[k].add(g),l[F].add(g),l[K].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let k=0,F=T.length;k<F;++k){const K=T[k],ne=K.start,ee=K.count;for(let I=ne,se=ne+ee;I<se;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new G,P=new G,C=new G,M=new G;function w(k){C.fromBufferAttribute(i,k),M.copy(C);const F=a[k];S.copy(F),S.sub(C.multiplyScalar(C.dot(F))).normalize(),P.crossVectors(M,F);const ne=P.dot(l[k])<0?-1:1;o.setXYZW(k,S.x,S.y,S.z,ne)}for(let k=0,F=n.count;k<F;++k)c[k]&&w(k);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const i=new G,r=new G,o=new G,a=new G,l=new G,c=new G,u=new G,f=new G;if(e)for(let d=0,h=e.count;d<h;d+=3){const p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let g=0;g<u;g++)d[p++]=c[h++]}return new Un(d,u,f)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pd,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Nh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ni()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const ni=new G;class Po{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?rl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Po(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.data.array)}}const zl=new G,fm=new G,dm=new Wt;class as{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=zl.subVectors(n,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(zl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dm.getNormalMatrix(e),i=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let pm=0;class pi extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=vr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yl,this.stencilZFail=yl,this.stencilZPass=yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Pt(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new as().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ds extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let or;const Yr=new G,ar=new G,lr=new G,cr=new Ne,qr=new Ne,Bd=new Dt,Ko=new G,Kr=new G,Zo=new G,Uh=new Ne,kl=new Ne,Oh=new Ne;class Di extends yn{constructor(e=new ds){if(super(),this.isSprite=!0,this.type="Sprite",or===void 0){or=new fn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fd(t,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new Po(n,3,0,!1)),or.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=or,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),Bd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-lr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Jo(Ko.set(-.5,-.5,0),lr,o,ar,i,r),Jo(Kr.set(.5,-.5,0),lr,o,ar,i,r),Jo(Zo.set(.5,.5,0),lr,o,ar,i,r),Uh.set(0,0),kl.set(1,0),Oh.set(1,1);let a=e.ray.intersectTriangle(Ko,Kr,Zo,!1,Yr);if(a===null&&(Jo(Kr.set(-.5,.5,0),lr,o,ar,i,r),kl.set(0,1),a=e.ray.intersectTriangle(Ko,Zo,Kr,!1,Yr),a===null))return;const l=e.ray.origin.distanceTo(Yr);l<e.near||l>e.far||t.push({distance:l,point:Yr.clone(),uv:yi.getInterpolation(Yr,Ko,Kr,Zo,Uh,kl,Oh,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Jo(s,e,t,n,i,r){cr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(qr.x=r*cr.x-i*cr.y,qr.y=i*cr.x+r*cr.y):qr.copy(cr),s.copy(e),s.x+=qr.x,s.y+=qr.y,s.applyMatrix4(Bd)}const ss=new G,Gl=new G,$o=new G,jo=new G;class Lr{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gl.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),jo.copy(this.origin).sub(Gl);const r=e.distanceTo(t)*.5,o=-this.direction.dot($o),a=jo.dot(this.direction),l=-jo.dot($o),c=jo.lengthSq(),u=Math.abs(1-o*o);let f,d,h,p;if(u>0)if(f=o*l-a,d=o*a-l,p=r*u,f>=0)if(d>=-p)if(d<=p){const v=1/u;f*=v,d*=v,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Gl).addScaledVector($o,d),h}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);const n=ss.dot(this.direction),i=ss.dot(ss)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,i,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,d=e.y-o.y,h=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,T=n.z-o.z,S=Math.abs(l),P=Math.abs(c),C=Math.abs(u);let M,w,k,F,K,ne,ee,I,se,oe,Q,Me;if(S>=P&&S>=C?(k=l,ne=f,se=p,Me=g,l>=0?(M=c,w=u,F=d,K=h,ee=v,I=m,oe=y,Q=T):(M=u,w=c,F=h,K=d,ee=m,I=v,oe=T,Q=y)):P>=C?(k=c,ne=d,se=v,Me=y,c>=0?(M=u,w=l,F=h,K=f,ee=m,I=p,oe=T,Q=g):(M=l,w=u,F=f,K=h,ee=p,I=m,oe=g,Q=T)):(k=u,ne=h,se=m,Me=T,u>=0?(M=l,w=c,F=f,K=d,ee=p,I=v,oe=g,Q=y):(M=c,w=l,F=d,K=f,ee=v,I=p,oe=y,Q=g)),k===0)return null;const re=M/k,X=w/k,ve=1/k,ze=F-re*ne,lt=K-X*ne,ye=ee-re*se,He=I-X*se,je=oe-re*Me,ht=Q-X*Me,qe=je*He-ht*ye,nt=ze*ht-lt*je,zt=ye*lt-He*ze;if(i){if(qe<0||nt<0||zt<0)return null}else if((qe<0||nt<0||zt<0)&&(qe>0||nt>0||zt>0))return null;const mt=qe+nt+zt;if(mt===0)return null;const Mt=ve*(qe*ne+nt*se+zt*Me);return(mt>0?Mt<0:Mt>0)?null:this.at(Mt/mt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wn extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=_d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Fh=new Dt,Is=new Lr,Qo=new Zi,Bh=new G,ea=new G,ta=new G,na=new G,Hl=new G,ia=new G,zh=new G,sa=new G;class Bt extends yn{constructor(e=new fn,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&(Hl.fromBufferAttribute(f,e),o?ia.addScaledVector(Hl,u):ia.addScaledVector(Hl.sub(t),u))}t.add(ia)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Qo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Qo,Bh)===null||Is.origin.distanceToSquared(Bh)>(e.far-e.near)**2))&&(Fh.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Fh),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=o[m.materialIndex],y=Math.max(m.start,h.start),T=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let S=y,P=T;S<P;S+=3){const C=a.getX(S),M=a.getX(S+1),w=a.getX(S+2);i=ra(this,g,e,n,c,u,f,C,M,w),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const y=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);i=ra(this,o,e,n,c,u,f,y,T,S),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=o[m.materialIndex],y=Math.max(m.start,h.start),T=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let S=y,P=T;S<P;S+=3){const C=S,M=S+1,w=S+2;i=ra(this,g,e,n,c,u,f,C,M,w),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const y=m,T=m+1,S=m+2;i=ra(this,o,e,n,c,u,f,y,T,S),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function mm(s,e,t,n,i,r,o,a){let l;if(e.side===Qn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Es,a),l===null)return null;sa.copy(a),sa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(sa);return c<t.near||c>t.far?null:{distance:c,point:sa.clone(),object:s}}function ra(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ea),s.getVertexPosition(l,ta),s.getVertexPosition(c,na);const u=mm(s,e,t,n,ea,ta,na,zh);if(u){const f=new G;yi.getBarycoord(zh,ea,ta,na,f),i&&(u.uv=yi.getInterpolatedAttribute(i,a,l,c,f,new Ne)),r&&(u.uv1=yi.getInterpolatedAttribute(r,a,l,c,f,new Ne)),o&&(u.normal=yi.getInterpolatedAttribute(o,a,l,c,f,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new G,materialIndex:0};yi.getNormal(ea,ta,na,d.normal),u.face=d,u.barycoord=f}return u}const Zr=new gn,kh=new gn,Gh=new gn,gm=new gn,Hh=new Dt,oa=new G,Vl=new Zi,Vh=new Dt,Wl=new Lr;class zd extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xh,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ki),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oa),this.boundingBox.expandByPoint(oa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oa),this.boundingSphere.expandByPoint(oa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vl.copy(this.boundingSphere),Vl.applyMatrix4(i),e.ray.intersectsSphere(Vl)!==!1&&(Vh.copy(i).invert(),Wl.copy(e.ray).applyMatrix4(Vh),!(this.boundingBox!==null&&Wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new gn,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===m0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;kh.fromBufferAttribute(i.attributes.skinIndex,e),Gh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Zr.copy(t),t.set(0,0,0,0)):(Zr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Gh.getComponent(r);if(o!==0){const a=kh.getComponent(r);Hh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(gm.copy(Zr).applyMatrix4(Hh),o)}}return t.isVector4&&(t.w=Zr.w),t.applyMatrix4(this.bindMatrixInverse)}}class kd extends yn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ol extends zn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Bn,u=Bn,f,d){super(null,o,a,l,c,u,i,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wh=new Dt,_m=new Dt;class Ou{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:_m;Wh.multiplyMatrices(a,t[r]),Wh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ou(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ol(t,e,e,Pi,Si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(Pt("Skeleton: No bone found with UUID:",r),o=new kd),this.bones.push(o),this.boneInverses.push(new Dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Va extends Un{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ur=new Dt,Xh=new Dt,aa=[],Yh=new Ki,xm=new Dt,Jr=new Bt,$r=new Zi;class ps extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Yh.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Yh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),$r.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ur),Xh.multiplyMatrices(n,ur),Jr.matrixWorld=Xh,Jr.raycast(e,aa);for(let o=0,a=aa.length;o<a;o++){const l=aa[o];l.instanceId=r,l.object=this,t.push(l)}aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(i*this.count),i,this.count,sl,Si));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ns=new Zi,vm=new Ne(.5,.5),la=new G;class Lo{constructor(e=new as,t=new as,n=new as,i=new as,r=new as,o=new as){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Li,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],T=r[13],S=r[14],P=r[15];if(i[0].setComponents(c-o,h-u,g-p,P-y).normalize(),i[1].setComponents(c+o,h+u,g+p,P+y).normalize(),i[2].setComponents(c+a,h+f,g+v,P+T).normalize(),i[3].setComponents(c-a,h-f,g-v,P-T).normalize(),n)i[4].setComponents(l,d,m,S).normalize(),i[5].setComponents(c-l,h-d,g-m,P-S).normalize();else if(i[4].setComponents(c-l,h-d,g-m,P-S).normalize(),t===Li)i[5].setComponents(c+l,h+d,g+m,P+S).normalize();else if(t===Ro)i[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);const t=vm.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(la.x=i.normal.x>0?e.max.x:e.min.x,la.y=i.normal.y>0?e.max.y:e.min.y,la.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const qh=new Dt;class Fu{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Lo),n[i].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Lo),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Fu().copy(this)}}class Gd extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wa=new G,Xa=new G,Kh=new Dt,jr=new Lr,ca=new Zi,Xl=new G,Zh=new G;class Bu extends yn{constructor(e=new fn,t=new Gd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Wa.fromBufferAttribute(t,i-1),Xa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wa.distanceTo(Xa);e.setAttribute("lineDistance",new It(n,1))}else Pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(i),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;Kh.copy(i).invert(),jr.copy(e.ray).applyMatrix4(Kh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=h,m=p-1;v<m;v+=c){const g=u.getX(v),y=u.getX(v+1),T=ua(this,e,jr,l,g,y,v);T&&t.push(T)}if(this.isLineLoop){const v=u.getX(p-1),m=u.getX(h),g=ua(this,e,jr,l,v,m,p-1);g&&t.push(g)}}else{const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=h,m=p-1;v<m;v+=c){const g=ua(this,e,jr,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=ua(this,e,jr,l,p-1,h,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ua(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Wa.fromBufferAttribute(a,i),Xa.fromBufferAttribute(a,r),t.distanceSqToSegment(Wa,Xa,Xl,Zh)>n)return;Xl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Xl);if(!(c<e.near||c>e.far))return{distance:c,point:Zh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Jh=new G,$h=new G;class Mm extends Bu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Jh.fromBufferAttribute(t,i),$h.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Jh.distanceTo($h);e.setAttribute("lineDistance",new It(n,1))}else Pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ym extends Bu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class go extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jh=new Dt,jc=new Lr,ha=new Zi,fa=new G;class oo extends yn{constructor(e=new fn,t=new go){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(i),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;jh.copy(i).invert(),jc.copy(e.ray).applyMatrix4(jh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let p=d,v=h;p<v;p++){const m=c.getX(p);fa.fromBufferAttribute(f,m),Qh(fa,m,l,i,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let p=d,v=h;p<v;p++)fa.fromBufferAttribute(f,p),Qh(fa,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qh(s,e,t,n,i,r,o){const a=jc.distanceSqToPoint(s);if(a<t){const l=new G;jc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Hd extends zn{constructor(e=[],t=br,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qc extends zn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ks extends zn{constructor(e,t,n=Ii,i,r,o,a=Bn,l=Bn,c,u=As,f=1){if(u!==As&&u!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Iu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Vd extends ks{constructor(e,t=Ii,n=br,i,r,o=Bn,a=Bn,l,c=As){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wd extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class De extends fn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(f,2));function p(v,m,g,y,T,S,P,C,M,w,k){const F=S/M,K=P/w,ne=S/2,ee=P/2,I=C/2,se=M+1,oe=w+1;let Q=0,Me=0;const re=new G;for(let X=0;X<oe;X++){const ve=X*K-ee;for(let ze=0;ze<se;ze++){const lt=ze*F-ne;re[v]=lt*y,re[m]=ve*T,re[g]=I,c.push(re.x,re.y,re.z),re[v]=0,re[m]=0,re[g]=C>0?1:-1,u.push(re.x,re.y,re.z),f.push(ze/M),f.push(1-X/w),Q+=1}}for(let X=0;X<w;X++)for(let ve=0;ve<M;ve++){const ze=d+ve+se*X,lt=d+ve+se*(X+1),ye=d+(ve+1)+se*(X+1),He=d+(ve+1)+se*X;l.push(ze,lt,He),l.push(lt,ye,He),Me+=6}a.addGroup(h,Me,k),h+=Me,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new De(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ya extends fn{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,d=t,h=2*f+d,p=n*2+r,v=i+1,m=new G,g=new G;for(let y=0;y<=p;y++){let T=0,S=0,P=0,C=0;if(y<=n){const k=y/n,F=k*Math.PI/2;S=-u-e*Math.cos(F),P=e*Math.sin(F),C=-e*Math.cos(F),T=k*f}else if(y<=n+r){const k=(y-n)/r;S=-u+k*t,P=e,C=0,T=f+k*d}else{const k=(y-n-r)/n,F=k*Math.PI/2;S=u+e*Math.sin(F),P=e*Math.cos(F),C=e*Math.sin(F),T=f+d+k*f}const M=Math.max(0,Math.min(1,T/h));let w=0;y===0?w=.5/i:y===p&&(w=-.5/i);for(let k=0;k<=i;k++){const F=k/i,K=F*Math.PI*2,ne=Math.sin(K),ee=Math.cos(K);g.x=-P*ee,g.y=S,g.z=P*ne,a.push(g.x,g.y,g.z),m.set(-P*ee,C,P*ne),m.normalize(),l.push(m.x,m.y,m.z),c.push(F+w,M)}if(y>0){const k=(y-1)*v;for(let F=0;F<i;F++){const K=k+F,ne=k+F+1,ee=y*v+F,I=y*v+F+1;o.push(K,ne,ee),o.push(ne,I,ee)}}}this.setIndex(o),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ci extends fn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new G,u=new Ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=n+f/t*i;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(a,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class tt extends fn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],d=[],h=[];let p=0;const v=[],m=n/2;let g=0;y(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new It(f,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(h,2));function y(){const S=new G,P=new G;let C=0;const M=(t-e)/n;for(let w=0;w<=r;w++){const k=[],F=w/r,K=F*(t-e)+e;for(let ne=0;ne<=i;ne++){const ee=ne/i,I=ee*l+a,se=Math.sin(I),oe=Math.cos(I);P.x=K*se,P.y=-F*n+m,P.z=K*oe,f.push(P.x,P.y,P.z),S.set(se,M,oe).normalize(),d.push(S.x,S.y,S.z),h.push(ee,1-F),k.push(p++)}v.push(k)}for(let w=0;w<i;w++)for(let k=0;k<r;k++){const F=v[k][w],K=v[k+1][w],ne=v[k+1][w+1],ee=v[k][w+1];(e>0||k!==0)&&(u.push(F,K,ee),C+=3),(t>0||k!==r-1)&&(u.push(K,ne,ee),C+=3)}c.addGroup(g,C,0),g+=C}function T(S){const P=p,C=new Ne,M=new G;let w=0;const k=S===!0?e:t,F=S===!0?1:-1;for(let ne=1;ne<=i;ne++)f.push(0,m*F,0),d.push(0,F,0),h.push(.5,.5),p++;const K=p;for(let ne=0;ne<=i;ne++){const I=ne/i*l+a,se=Math.cos(I),oe=Math.sin(I);M.x=k*oe,M.y=m*F,M.z=k*se,f.push(M.x,M.y,M.z),d.push(0,F,0),C.x=se*.5+.5,C.y=oe*.5*F+.5,h.push(C.x,C.y),p++}for(let ne=0;ne<i;ne++){const ee=P+ne,I=K+ne;S===!0?u.push(I,I+1,ee):u.push(I+1,I,ee),w+=3}c.addGroup(g,w,S===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rn extends tt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Rn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class al extends fn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(r.slice(),3)),this.setAttribute("uv",new It(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const T=new G,S=new G,P=new G;for(let C=0;C<t.length;C+=3)h(t[C+0],T),h(t[C+1],S),h(t[C+2],P),l(T,S,P,y)}function l(y,T,S,P){const C=P+1,M=[];for(let w=0;w<=C;w++){M[w]=[];const k=y.clone().lerp(S,w/C),F=T.clone().lerp(S,w/C),K=C-w;for(let ne=0;ne<=K;ne++)ne===0&&w===C?M[w][ne]=k:M[w][ne]=k.clone().lerp(F,ne/K)}for(let w=0;w<C;w++)for(let k=0;k<2*(C-w)-1;k++){const F=Math.floor(k/2);k%2===0?(d(M[w][F+1]),d(M[w+1][F]),d(M[w][F])):(d(M[w][F+1]),d(M[w+1][F+1]),d(M[w+1][F]))}}function c(y){const T=new G;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(y),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function u(){const y=new G;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];const S=m(y)/2/Math.PI+.5,P=g(y)/Math.PI+.5;o.push(S,1-P)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){const T=o[y+0],S=o[y+2],P=o[y+4],C=Math.max(T,S,P),M=Math.min(T,S,P);C>.9&&M<.1&&(T<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function h(y,T){const S=y*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function p(){const y=new G,T=new G,S=new G,P=new G,C=new Ne,M=new Ne,w=new Ne;for(let k=0,F=0;k<r.length;k+=9,F+=6){y.set(r[k+0],r[k+1],r[k+2]),T.set(r[k+3],r[k+4],r[k+5]),S.set(r[k+6],r[k+7],r[k+8]),C.set(o[F+0],o[F+1]),M.set(o[F+2],o[F+3]),w.set(o[F+4],o[F+5]),P.copy(y).add(T).add(S).divideScalar(3);const K=m(P);v(C,F+0,y,K),v(M,F+2,T,K),v(w,F+4,S,K)}}function v(y,T,S,P){P<0&&y.x===1&&(o[T]=y.x-1),S.x===0&&S.z===0&&(o[T]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.vertices,e.indices,e.radius,e.detail)}}class Vi extends al{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vi(e.radius,e.detail)}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,h=(o-u)/d;return(i+h)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Ne:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new G,i=[],r=[],o=[],a=new G,l=new Dt;for(let h=0;h<=e;h++){const p=h/e;i[h]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Zt(i[h-1].dot(i[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(i[h],r[h])}if(t===!0){let h=Math.acos(Zt(r[0].dot(r[e]),-1,1));h/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],h*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class zu extends Ji{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sm extends zu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ku(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,i(o,a,d,h)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const ef=new G,tf=new G,Yl=new ku,ql=new ku,Kl=new ku;class Xd extends Ji{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new G){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(tf.subVectors(i[0],i[1]).add(i[0]),c=tf);const f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ef.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ef),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Yl.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,v,m),ql.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,v,m),Kl.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),ql.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Kl.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Yl.calc(l),ql.calc(l),Kl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new G().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function nf(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function bm(s,e){const t=1-s;return t*t*e}function wm(s,e){return 2*(1-s)*s*e}function Tm(s,e){return s*s*e}function _o(s,e,t,n){return bm(s,e)+wm(s,t)+Tm(s,n)}function Em(s,e){const t=1-s;return t*t*t*e}function Am(s,e){const t=1-s;return 3*t*t*s*e}function Rm(s,e){return 3*(1-s)*s*s*e}function Cm(s,e){return s*s*s*e}function xo(s,e,t,n,i){return Em(s,e)+Am(s,t)+Rm(s,n)+Cm(s,i)}class Yd extends Ji{constructor(e=new Ne,t=new Ne,n=new Ne,i=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ne){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(e,i.x,r.x,o.x,a.x),xo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Pm extends Ji{constructor(e=new G,t=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new G){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(e,i.x,r.x,o.x,a.x),xo(e,i.y,r.y,o.y,a.y),xo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qd extends Ji{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lm extends Ji{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kd extends Ji{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(_o(e,i.x,r.x,o.x),_o(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zd extends Ji{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(_o(e,i.x,r.x,o.x),_o(e,i.y,r.y,o.y),_o(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jd extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(nf(a,l.x,c.x,u.x,f.x),nf(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ne().fromArray(i))}return this}}var qa=Object.freeze({__proto__:null,ArcCurve:Sm,CatmullRomCurve3:Xd,CubicBezierCurve:Yd,CubicBezierCurve3:Pm,EllipseCurve:zu,LineCurve:qd,LineCurve3:Lm,QuadraticBezierCurve:Kd,QuadraticBezierCurve3:Zd,SplineCurve:Jd});class Dm extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new qa[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class sf extends Dm{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new qd(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Kd(this.currentPoint.clone(),new Ne(e,t),new Ne(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Yd(this.currentPoint.clone(),new Ne(e,t),new Ne(n,i),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Jd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new zu(e,t,n,i,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Do extends sf{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new sf().fromJSON(i))}return this}}function Im(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=$d(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Bm(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,f=l;for(let d=t;d<i;d+=t){const h=s[d],p=s[d+1];h<a&&(a=h),p<l&&(l=p),h>u&&(u=h),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Io(r,o,t,a,l,c,0),o}function $d(s,e,t,n,i){let r;if(i===Zm(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=rf(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=rf(o/n|0,s[o],s[o+1],r);return r&&Ar(r,r.next)&&(Uo(r),r=r.next),r}function Gs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||Tn(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Io(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Vm(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Um(s,n,i,r):Nm(s)){e.push(l.i,s.i,c.i),Uo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Om(Gs(s),e),Io(s,e,t,n,i,r,2)):o===2&&Fm(s,e,t,n,i,r):Io(Gs(s),e,t,n,i,r,1);break}}}function Nm(s){const e=s.prev,t=s,n=s.next;if(Tn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),f=Math.min(a,l,c),d=Math.max(i,r,o),h=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&ao(i,a,r,l,o,c,p.x,p.y)&&Tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Um(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Tn(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,u=i.y,f=r.y,d=o.y,h=Math.min(a,l,c),p=Math.min(u,f,d),v=Math.max(a,l,c),m=Math.max(u,f,d),g=eu(h,p,e,t,n),y=eu(v,m,e,t,n);let T=s.prevZ,S=s.nextZ;for(;T&&T.z>=g&&S&&S.z<=y;){if(T.x>=h&&T.x<=v&&T.y>=p&&T.y<=m&&T!==i&&T!==o&&ao(a,u,l,f,c,d,T.x,T.y)&&Tn(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=h&&S.x<=v&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&ao(a,u,l,f,c,d,S.x,S.y)&&Tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=h&&T.x<=v&&T.y>=p&&T.y<=m&&T!==i&&T!==o&&ao(a,u,l,f,c,d,T.x,T.y)&&Tn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=y;){if(S.x>=h&&S.x<=v&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&ao(a,u,l,f,c,d,S.x,S.y)&&Tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Om(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Ar(n,i)&&Qd(n,t,t.next,i)&&No(n,i)&&No(i,n)&&(e.push(n.i,t.i,i.i),Uo(t),Uo(t.next),t=s=i),t=t.next}while(t!==s);return Gs(t)}function Fm(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ym(o,a)){let l=ep(o,a);o=Gs(o,o.next),l=Gs(l,l.next),Io(o,e,t,n,i,r,0),Io(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Bm(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=$d(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Xm(c))}i.sort(zm);for(let r=0;r<i.length;r++)t=km(i[r],t);return t}function zm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function km(s,e){const t=Gm(s,e);if(!t)return e;const n=ep(t,s);return Gs(n,n.next),Gs(t,t.next)}function Gm(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(Ar(s,t))return t;do{if(Ar(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&jd(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){const f=Math.abs(i-t.y)/(n-t.x);No(t,s)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Hm(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Hm(s,e){return Tn(s.prev,s,e.prev)<0&&Tn(e.next,s,s.next)<0}function Vm(s,e,t,n){let i=s;do i.z===0&&(i.z=eu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Wm(i)}function Wm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function eu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Xm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function jd(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function ao(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&jd(s,e,t,n,i,r,o,a)}function Ym(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!qm(s,e)&&(No(s,e)&&No(e,s)&&Km(s,e)&&(Tn(s.prev,s,e.prev)||Tn(s,e.prev,e))||Ar(s,e)&&Tn(s.prev,s,s.next)>0&&Tn(e.prev,e,e.next)>0)}function Tn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ar(s,e){return s.x===e.x&&s.y===e.y}function Qd(s,e,t,n){const i=pa(Tn(s,e,t)),r=pa(Tn(s,e,n)),o=pa(Tn(t,n,s)),a=pa(Tn(t,n,e));return!!(i!==r&&o!==a||i===0&&da(s,t,e)||r===0&&da(s,n,e)||o===0&&da(t,s,n)||a===0&&da(t,e,n))}function da(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function pa(s){return s>0?1:s<0?-1:0}function qm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Qd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function No(s,e){return Tn(s.prev,s,s.next)<0?Tn(s,e,s.next)>=0&&Tn(s,s.prev,e)>=0:Tn(s,e,s.prev)<0||Tn(s,s.next,e)<0}function Km(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function ep(s,e){const t=tu(s.i,s.x,s.y),n=tu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rf(s,e,t,n){const i=tu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Uo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Jm{static triangulate(e,t,n=2){return Im(e,t,n)}}class cs{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return cs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];of(e),af(n,e);let o=e.length;t.forEach(of);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,af(n,t[l]);const a=Jm.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function of(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function af(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ka extends fn{constructor(e=new Do([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new It(i,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:$m;let T,S=!1,P,C,M,w;if(g){T=g.getSpacedPoints(u),S=!0,d=!1;const Ce=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(u,Ce),C=new G,M=new G,w=new G}d||(m=0,h=0,p=0,v=0);const k=a.extractPoints(c);let F=k.shape;const K=k.holes;if(!cs.isClockWise(F)){F=F.reverse();for(let Ce=0,Ke=K.length;Ce<Ke;Ce++){const Ze=K[Ce];cs.isClockWise(Ze)&&(K[Ce]=Ze.reverse())}}function ee(Ce){const Ze=10000000000000001e-36;let rt=Ce[0];for(let Be=1;Be<=Ce.length;Be++){const Ct=Be%Ce.length,ke=Ce[Ct],Ot=ke.x-rt.x,et=ke.y-rt.y,Et=Ot*Ot+et*et,O=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(rt.x),Math.abs(rt.y)),Je=Ze*O*O;if(Et<=Je){Ce.splice(Ct,1),Be--;continue}rt=ke}}ee(F),K.forEach(ee);const I=K.length,se=F;for(let Ce=0;Ce<I;Ce++){const Ke=K[Ce];F=F.concat(Ke)}function oe(Ce,Ke,Ze){return Ke||Ft("ExtrudeGeometry: vec does not exist"),Ce.clone().addScaledVector(Ke,Ze)}const Q=F.length;function Me(Ce,Ke,Ze){let rt,Be,Ct;const ke=Ce.x-Ke.x,Ot=Ce.y-Ke.y,et=Ze.x-Ce.x,Et=Ze.y-Ce.y,O=ke*ke+Ot*Ot,Je=ke*Et-Ot*et;if(Math.abs(Je)>Number.EPSILON){const Ge=Math.sqrt(O),ge=Math.sqrt(et*et+Et*Et),be=Ke.x-Ot/Ge,st=Ke.y+ke/Ge,_e=Ze.x-Et/ge,Ye=Ze.y+et/ge,R=((_e-be)*Et-(Ye-st)*et)/(ke*Et-Ot*et);rt=be+ke*R-Ce.x,Be=st+Ot*R-Ce.y;const b=rt*rt+Be*Be;if(b<=2)return new Ne(rt,Be);Ct=Math.sqrt(b/2)}else{let Ge=!1;ke>Number.EPSILON?et>Number.EPSILON&&(Ge=!0):ke<-Number.EPSILON?et<-Number.EPSILON&&(Ge=!0):Math.sign(Ot)===Math.sign(Et)&&(Ge=!0),Ge?(rt=-Ot,Be=ke,Ct=Math.sqrt(O)):(rt=ke,Be=Ot,Ct=Math.sqrt(O/2))}return new Ne(rt/Ct,Be/Ct)}const re=[];for(let Ce=0,Ke=se.length,Ze=Ke-1,rt=Ce+1;Ce<Ke;Ce++,Ze++,rt++)Ze===Ke&&(Ze=0),rt===Ke&&(rt=0),re[Ce]=Me(se[Ce],se[Ze],se[rt]);const X=[];let ve,ze=re.concat();for(let Ce=0,Ke=I;Ce<Ke;Ce++){const Ze=K[Ce];ve=[];for(let rt=0,Be=Ze.length,Ct=Be-1,ke=rt+1;rt<Be;rt++,Ct++,ke++)Ct===Be&&(Ct=0),ke===Be&&(ke=0),ve[rt]=Me(Ze[rt],Ze[Ct],Ze[ke]);X.push(ve),ze=ze.concat(ve)}let lt;if(m===0)lt=cs.triangulateShape(se,K);else{const Ce=[],Ke=[];for(let Ze=0;Ze<m;Ze++){const rt=Ze/m,Be=h*Math.cos(rt*Math.PI/2),Ct=p*Math.sin(rt*Math.PI/2)+v;for(let ke=0,Ot=se.length;ke<Ot;ke++){const et=oe(se[ke],re[ke],Ct);nt(et.x,et.y,-Be),rt===0&&Ce.push(et)}for(let ke=0,Ot=I;ke<Ot;ke++){const et=K[ke];ve=X[ke];const Et=[];for(let O=0,Je=et.length;O<Je;O++){const Ge=oe(et[O],ve[O],Ct);nt(Ge.x,Ge.y,-Be),rt===0&&Et.push(Ge)}rt===0&&Ke.push(Et)}}lt=cs.triangulateShape(Ce,Ke)}const ye=lt.length,He=p+v;for(let Ce=0;Ce<Q;Ce++){const Ke=d?oe(F[Ce],ze[Ce],He):F[Ce];S?(M.copy(P.normals[0]).multiplyScalar(Ke.x),C.copy(P.binormals[0]).multiplyScalar(Ke.y),w.copy(T[0]).add(M).add(C),nt(w.x,w.y,w.z)):nt(Ke.x,Ke.y,0)}for(let Ce=1;Ce<=u;Ce++)for(let Ke=0;Ke<Q;Ke++){const Ze=d?oe(F[Ke],ze[Ke],He):F[Ke];S?(M.copy(P.normals[Ce]).multiplyScalar(Ze.x),C.copy(P.binormals[Ce]).multiplyScalar(Ze.y),w.copy(T[Ce]).add(M).add(C),nt(w.x,w.y,w.z)):nt(Ze.x,Ze.y,f/u*Ce)}for(let Ce=m-1;Ce>=0;Ce--){const Ke=Ce/m,Ze=h*Math.cos(Ke*Math.PI/2),rt=p*Math.sin(Ke*Math.PI/2)+v;for(let Be=0,Ct=se.length;Be<Ct;Be++){const ke=oe(se[Be],re[Be],rt);nt(ke.x,ke.y,f+Ze)}for(let Be=0,Ct=K.length;Be<Ct;Be++){const ke=K[Be];ve=X[Be];for(let Ot=0,et=ke.length;Ot<et;Ot++){const Et=oe(ke[Ot],ve[Ot],rt);S?nt(Et.x,Et.y+T[u-1].y,T[u-1].x+Ze):nt(Et.x,Et.y,f+Ze)}}}je(),ht();function je(){const Ce=i.length/3;if(d){let Ke=0,Ze=Q*Ke;for(let rt=0;rt<ye;rt++){const Be=lt[rt];zt(Be[2]+Ze,Be[1]+Ze,Be[0]+Ze)}Ke=u+m*2,Ze=Q*Ke;for(let rt=0;rt<ye;rt++){const Be=lt[rt];zt(Be[0]+Ze,Be[1]+Ze,Be[2]+Ze)}}else{for(let Ke=0;Ke<ye;Ke++){const Ze=lt[Ke];zt(Ze[2],Ze[1],Ze[0])}for(let Ke=0;Ke<ye;Ke++){const Ze=lt[Ke];zt(Ze[0]+Q*u,Ze[1]+Q*u,Ze[2]+Q*u)}}n.addGroup(Ce,i.length/3-Ce,0)}function ht(){const Ce=i.length/3;let Ke=0;qe(se,Ke),Ke+=se.length;for(let Ze=0,rt=K.length;Ze<rt;Ze++){const Be=K[Ze];qe(Be,Ke),Ke+=Be.length}n.addGroup(Ce,i.length/3-Ce,1)}function qe(Ce,Ke){let Ze=Ce.length;for(;--Ze>=0;){const rt=Ze;let Be=Ze-1;Be<0&&(Be=Ce.length-1);for(let Ct=0,ke=u+m*2;Ct<ke;Ct++){const Ot=Q*Ct,et=Q*(Ct+1),Et=Ke+rt+Ot,O=Ke+Be+Ot,Je=Ke+Be+et,Ge=Ke+rt+et;mt(Et,O,Je,Ge)}}}function nt(Ce,Ke,Ze){l.push(Ce),l.push(Ke),l.push(Ze)}function zt(Ce,Ke,Ze){Mt(Ce),Mt(Ke),Mt(Ze);const rt=i.length/3,Be=y.generateTopUV(n,i,rt-3,rt-2,rt-1);wt(Be[0]),wt(Be[1]),wt(Be[2])}function mt(Ce,Ke,Ze,rt){Mt(Ce),Mt(Ke),Mt(rt),Mt(Ke),Mt(Ze),Mt(rt);const Be=i.length/3,Ct=y.generateSideWallUV(n,i,Be-6,Be-3,Be-2,Be-1);wt(Ct[0]),wt(Ct[1]),wt(Ct[3]),wt(Ct[1]),wt(Ct[2]),wt(Ct[3])}function Mt(Ce){i.push(l[Ce*3+0]),i.push(l[Ce*3+1]),i.push(l[Ce*3+2])}function wt(Ce){r.push(Ce.x),r.push(Ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new qa[i.type]().fromJSON(i)),new Ka(n,e.options)}}const $m={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Ne(r,o),new Ne(a,l),new Ne(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[i*3],h=e[i*3+1],p=e[i*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ne(o,1-l),new Ne(c,1-f),new Ne(d,1-p),new Ne(v,1-g)]:[new Ne(a,1-l),new Ne(u,1-f),new Ne(h,1-p),new Ne(m,1-g)]}};function jm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Gu extends fn{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Zt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,f=new G,d=new Ne,h=new G,p=new G,v=new G;let m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(p)}for(let y=0;y<=t;y++){const T=n+y*u*i,S=Math.sin(T),P=Math.cos(T);for(let C=0;C<=e.length-1;C++){f.x=e[C].x*S,f.y=e[C].y,f.z=e[C].x*P,o.push(f.x,f.y,f.z),d.x=y/t,d.y=C/(e.length-1),a.push(d.x,d.y);const M=l[3*C+0]*S,w=l[3*C+1],k=l[3*C+0]*P;c.push(M,w,k)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){const S=T+y*e.length,P=S,C=S+e.length,M=S+e.length+1,w=S+1;r.push(P,C,w),r.push(M,w,C)}this.setIndex(r),this.setAttribute("position",new It(o,3)),this.setAttribute("uv",new It(a,2)),this.setAttribute("normal",new It(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gu(e.points,e.segments,e.phiStart,e.phiLength)}}class Hu extends al{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hu(e.radius,e.detail)}}class ln extends fn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=e/a,d=t/l,h=[],p=[],v=[],m=[];for(let g=0;g<u;g++){const y=g*d-o;for(let T=0;T<c;T++){const S=T*f-r;p.push(S,-y,0),v.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){const T=y+c*g,S=y+c*(g+1),P=y+1+c*(g+1),C=y+1+c*g;h.push(T,S,C),h.push(S,P,C)}this.setIndex(h),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vu extends fn{constructor(e=new Do([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new It(i,3)),this.setAttribute("normal",new It(r,3)),this.setAttribute("uv",new It(o,2));function c(u){const f=i.length/3,d=u.extractPoints(t);let h=d.shape;const p=d.holes;cs.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,g=p.length;m<g;m++){const y=p[m];cs.isClockWise(y)===!0&&(p[m]=y.reverse())}const v=cs.triangulateShape(h,p);for(let m=0,g=p.length;m<g;m++){const y=p[m];h=h.concat(y)}for(let m=0,g=h.length;m<g;m++){const y=h[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){const y=v[m],T=y[0]+f,S=y[1]+f,P=y[2]+f;n.push(T,S,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Qm(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new Vu(n,e.curveSegments)}}function Qm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class on extends fn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new G,d=new G,h=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const y=[],T=g/n,S=o+T*a,P=e*Math.cos(S),C=Math.sqrt(e*e-P*P);let M=0;g===0&&o===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){const k=w/t,F=i+k*r;f.x=-C*Math.cos(F),f.y=P,f.z=C*Math.sin(F),p.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(k+M,1-T),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){const T=u[g][y+1],S=u[g][y],P=u[g+1][y],C=u[g+1][y+1];(g!==0||o>0)&&h.push(T,S,C),(g!==n-1||l<Math.PI)&&h.push(S,P,C)}this.setIndex(h),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class An extends fn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],u=[],f=[],d=new G,h=new G,p=new G;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let g=0;g<=i;g++){const y=g/i*r;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(g/i),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const g=(i+1)*v+m-1,y=(i+1)*(v-1)+m-1,T=(i+1)*(v-1)+m,S=(i+1)*v+m;l.push(g,y,S),l.push(y,T,S)}this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Wu extends fn{constructor(e=new Zd(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new G,l=new G,c=new Ne;let u=new G;const f=[],d=[],h=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new It(f,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(h,2));function v(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),y(),g()}function m(T){u=e.getPointAt(T/t,u);const S=o.normals[T],P=o.binormals[T];for(let C=0;C<=i;C++){const M=C/i*Math.PI*2,w=Math.sin(M),k=-Math.cos(M);l.x=k*S.x+w*P.x,l.y=k*S.y+w*P.y,l.z=k*S.z+w*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let S=1;S<=i;S++){const P=(i+1)*(T-1)+(S-1),C=(i+1)*T+(S-1),M=(i+1)*T+S,w=(i+1)*(T-1)+S;p.push(P,C,w),p.push(C,M,w)}}function y(){for(let T=0;T<=t;T++)for(let S=0;S<=i;S++)c.x=T/t,c.y=S/i,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Wu(new qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Rr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(lf(i))i.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(lf(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function si(s){const e={};for(let t=0;t<s.length;t++){const n=Rr(s[t]);for(const i in n)e[i]=n[i]}return e}function lf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function eg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function tp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:sn.workingColorSpace}const Oo={clone:Rr,merge:si};var tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new gn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class np extends oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cr extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ui extends Cr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class vo extends pi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new vt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class ig extends pi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class sg extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rg extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function bs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function lo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function og(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function cf(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function ag(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Dr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class lg extends Dr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gr,endingEnd:gr}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case _r:r=e,a=2*t-n;break;case ka:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _r:o=e,l=2*n-t;break;case ka:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,T=(-1-h)*m+(1.5+h)*v+.5*p,S=h*m-h*v;for(let P=0;P!==a;++P)r[P]=g*o[u+P]+y*o[c+P]+T*o[l+P]+S*o[f+P];return r}}class ip extends Dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*u;return r}}class cg extends Dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ug extends Dr{interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){const p=(n-t)/(i-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}const d=a*2,h=e-1;for(let p=0;p!==a;++p){const v=o[c+p],m=o[l+p],g=h*d+p*2,y=f[g],T=f[g+1],S=e*d+p*2,P=u[S],C=u[S+1],M=fg(n,t,y,P,i);r[p]=sp(M,v,T,C,m)}return r}}function sp(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function hg(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function fg(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){const a=sp(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;const l=hg(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Oi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),lo(e.settings)&&(n.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new ug(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case To:t=this.InterpolantFactoryMethodDiscrete;break;case Eo:t=this.InterpolantFactoryMethodLinear;break;case Ml:t=this.InterpolantFactoryMethodSmooth;break;case vh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;lo(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;lo(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ft("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&P0(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ml,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{const f=a*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){const v=t[f+p];if(v!==t[d+p]||v!==t[h+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const f=a*n,d=o*n;for(let h=0;h!==n;++h)t[d+h]=t[f+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,lo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function uf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function hf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Eo;class Ir extends Oi{constructor(e,t,n){super(e,t,n)}}Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=To;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;class rp extends Oi{constructor(e,t,n,i){super(e,t,n,i)}}rp.prototype.ValueTypeName="color";class Fo extends Oi{constructor(e,t,n,i){super(e,t,n,i)}}Fo.prototype.ValueTypeName="number";class dg extends Dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let u=c+a;c!==u;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Bo extends Oi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new dg(this.times,this.values,this.getValueSize(),e)}}Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;class Nr extends Oi{constructor(e,t,n){super(e,t,n)}}Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=To;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Za extends Oi{constructor(e,t,n,i){super(e,t,n,i)}}Za.prototype.ValueTypeName="vector";class nu{constructor(e="",t=-1,n=[],i=Cu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(mg(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Oi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=og(l);l=cf(l,1,u),c=cf(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Fo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const f=u[1];let d=i[f];d||(i[f]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function pg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fo;case"vector":case"vector2":case"vector3":case"vector4":return Za;case"color":return rp;case"quaternion":return Bo;case"bool":case"boolean":return Ir;case"string":return Nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function mg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=pg(s.type);if(s.times===void 0){const n=[],i=[];ag(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),lo(s.settings)&&(t.settings={inTangents:bs(s.settings.inTangents,Float32Array),outTangents:bs(s.settings.outTangents,Float32Array)}),t}const us={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ff(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ff(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ff(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class op{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){const h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const gg=new op;class Ur{constructor(e){this.manager=e!==void 0?e:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs={};class _g extends Error{constructor(e,t){super(e),this.response=t}}class ap extends Ur{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=us.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(rs[e]!==void 0){rs[e].push({onLoad:t,onProgress:n,onError:i});return}rs[e]=[],rs[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=rs[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=d?parseInt(d):0,p=h!==0;let v=0;const m=new ReadableStream({start(g){y();function y(){f.read().then(({done:T,value:S})=>{if(T)g.close();else{v+=S.byteLength;const P=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:h});for(let C=0,M=u.length;C<M;C++){const w=u[C];w.onProgress&&w.onProgress(P)}g.enqueue(S),y()}},T=>{g.error(T)})}}});return new Response(m)}else throw new _g(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,h=new TextDecoder(d);return c.arrayBuffer().then(p=>h.decode(p))}}}).then(c=>{us.add(`file:${e}`,c);const u=rs[e];delete rs[e];for(let f=0,d=u.length;f<d;f++){const h=u[f];h.onLoad&&h.onLoad(c)}}).catch(c=>{const u=rs[e];if(u===void 0)throw this.manager.itemError(e),c;delete rs[e];for(let f=0,d=u.length;f<d;f++){const h=u[f];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const hr=new WeakMap;class xg extends Ur{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=us.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=hr.get(o);f===void 0&&(f=[],hr.set(o,f)),f.push({onLoad:t,onError:i})}return o}const a=Co("img");function l(){u(),t&&t(this);const f=hr.get(this)||[];for(let d=0;d<f.length;d++){const h=f[d];h.onLoad&&h.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function c(f){u(),i&&i(f),us.remove(`image:${e}`);const d=hr.get(this)||[];for(let h=0;h<d.length;h++){const p=d[h];p.onError&&p.onError(f)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),us.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class vg extends Ur{constructor(e){super(e)}load(e,t,n,i){const r=new zn,o=new xg(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ll extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Mg extends ll{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Zl=new Dt,df=new G,pf=new G;class Xu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lo,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ro||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ma=new G,ga=new Mn,Bi=new G;class lp extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ma,ga,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ma,ga,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ys=new G,mf=new Ne,gf=new Ne;class ci extends lp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,mf,gf),t.subVectors(gf,mf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class yg extends Xu{constructor(){super(new ci(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Sg extends ll{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class bg extends Xu{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}}class Xi extends ll{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class cl extends lp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class wg extends Xu{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cp extends ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new wg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Mo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Jl=new WeakMap;class Tg extends Ur{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=us.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Jl.has(o)===!0?(i&&i(Jl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return us.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Jl.set(l,c),us.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});us.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const fr=-90,dr=1;class iu extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ci(fr,dr,e,t);i.layers=this.layers,this.add(i);const r=new ci(fr,dr,e,t);r.layers=this.layers,this.add(r);const o=new ci(fr,dr,e,t);o.layers=this.layers,this.add(o);const a=new ci(fr,dr,e,t);a.layers=this.layers,this.add(a);const l=new ci(fr,dr,e,t);l.layers=this.layers,this.add(l);const c=new ci(fr,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Eg extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Ag{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Rg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Rg(){this._document.hidden===!1&&this.reset()}class Cg{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Mn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;Mn.multiplyQuaternionsFlat(e,o,e,t,e,n),Mn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Yu="\\[\\]\\.:\\/",Pg=new RegExp("["+Yu+"]","g"),qu="[^"+Yu+"]",Lg="[^"+Yu.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",qu),Ig=/(WCOD+)?/.source.replace("WCOD",Lg),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),Og=new RegExp("^"+Dg+Ig+Ng+Ug+"$"),Fg=["material","materials","bones","map"];class Bg{constructor(e,t,n){const i=n||pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pn{constructor(e,t,n){this.path=t,this.parsedPath=n||pn.parseTrackName(t),this.node=pn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pn.Composite(e,t,n):new pn(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(e){const t=Og.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=pn.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pn.Composite=Bg;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class zg{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:gr,endingEnd:gr};for(let c=0;c!==o;++c){const u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=_0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case v0:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Cu:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===x0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===g0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=_r,i.endingEnd=_r):(e?i.endingStart=this.zeroSlopeAtStart?_r:gr:i.endingStart=ka,t?i.endingEnd=this.zeroSlopeAtEnd?_r:gr:i.endingEnd=ka)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const kg=new Float32Array(1);class _f extends ms{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let f=0;f!==r;++f){const d=i[f],h=d.name;let p=u[h];if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,h));continue}const v=t&&t._propertyBindings[f].binding.parsedPath;p=new Cg(pn.create(n,h,v),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,h),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const f=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete f[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new ip(new Float32Array(2),new Float32Array(2),1,kg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?nu.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Cu),l!==void 0){const f=l.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const u=new zg(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?nu.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const u=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const xf=new Dt;class up{constructor(e,t,n=0,i=1/0){this.ray=new Lr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Nu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xf),this}intersectObject(e,t=!0,n=[]){return su(e,this,n,t),n.sort(vf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)su(e[i],this,n,t);return n.sort(vf),n}}function vf(s,e){return s.distance-e.distance}function su(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)su(r[o],e,t,!0)}}class Mf{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Zt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gg extends ms{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function yf(s,e,t,n){const i=Hg(n);switch(t){case wd:return s*e;case sl:return s*e/i.components*i.byteLength;case Eu:return s*e/i.components*i.byteLength;case zs:return s*e*2/i.components*i.byteLength;case Au:return s*e*2/i.components*i.byteLength;case Td:return s*e*3/i.components*i.byteLength;case Pi:return s*e*4/i.components*i.byteLength;case Ru:return s*e*4/i.components*i.byteLength;case Aa:case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sc:case wc:return Math.max(s,16)*Math.max(e,8)/4;case yc:case bc:return Math.max(s,8)*Math.max(e,8)/2;case Tc:case Ec:case Rc:case Cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Ba:case Pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case zc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Xc:case Yc:case qc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Kc:case Zc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case za:case Jc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hg(s){switch(s){case di:case Md:return{byteLength:1,components:1};case wo:case yd:case ei:return{byteLength:2,components:1};case wu:case Tu:return{byteLength:2,components:4};case Ii:case bu:case Si:return{byteLength:4,components:1};case Sd:case bd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gu}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gu);function hp(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Vg(s){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=s.SHORT;else if(c instanceof Uint32Array)h=s.UNSIGNED_INT;else if(c instanceof Int32Array)h=s.INT;else if(c instanceof Int8Array)h=s.BYTE;else if(c instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,u);else{f.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<f.length;h++){const p=f[d],v=f[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,p=f.length;h<p;h++){const v=f[h];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xg=`#ifdef USE_ALPHAHASH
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
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jg=`#ifdef USE_BATCHING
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
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i_=`#ifdef USE_IRIDESCENCE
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
#endif`,s_=`#ifdef USE_BUMPMAP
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
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,d_=`#define PI 3.141592653589793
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
} // validated`,p_=`vec3 transformedNormal = objectNormal;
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
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,__=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v_="gl_FragColor = linearToOutputTexel( gl_FragColor );",M_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,b_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,U_=`#ifdef USE_ENVMAP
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
#endif`,O_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k_=`PhysicalMaterial material;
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
#endif`,G_=`uniform sampler2D dfgLUT;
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
}`,H_=`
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
#endif`,V_=`#if defined( RE_IndirectDiffuse )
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q_=`#if defined( USE_POINTS_UV )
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
#endif`,ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ix=`#if defined( USE_MORPHCOLORS )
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
#endif`,sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fx=`#ifdef USE_NORMALMAP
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
#endif`,dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rx=`float getShadowMask() {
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
}`,Cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wx=`uniform sampler2D t2D;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform float backgroundBlurriness;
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`#include <common>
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
}`,Jx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,jx=`#define DISTANCE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`uniform float scale;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,av=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,cv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,hv=`#define PHONG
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
}`,fv=`#define PHONG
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
}`,dv=`#define STANDARD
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
}`,pv=`#define STANDARD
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
}`,mv=`#define TOON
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
}`,gv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,yv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Wg,alphahash_pars_fragment:Xg,alphamap_fragment:Yg,alphamap_pars_fragment:qg,alphatest_fragment:Kg,alphatest_pars_fragment:Zg,aomap_fragment:Jg,aomap_pars_fragment:$g,batching_pars_vertex:jg,batching_vertex:Qg,begin_vertex:e_,beginnormal_vertex:t_,bsdfs:n_,iridescence_fragment:i_,bumpmap_pars_fragment:s_,clipping_planes_fragment:r_,clipping_planes_pars_fragment:o_,clipping_planes_pars_vertex:a_,clipping_planes_vertex:l_,color_fragment:c_,color_pars_fragment:u_,color_pars_vertex:h_,color_vertex:f_,common:d_,defaultnormal_vertex:p_,displacementmap_pars_vertex:m_,displacementmap_vertex:g_,emissivemap_fragment:__,emissivemap_pars_fragment:x_,colorspace_fragment:v_,colorspace_pars_fragment:M_,envmap_fragment:y_,envmap_common_pars_fragment:S_,envmap_pars_fragment:b_,envmap_pars_vertex:w_,envmap_physical_pars_fragment:U_,envmap_vertex:T_,fog_vertex:E_,fog_pars_vertex:A_,fog_fragment:R_,fog_pars_fragment:C_,gradientmap_pars_fragment:P_,lightmap_pars_fragment:L_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:I_,lights_pars_begin:N_,lights_toon_fragment:O_,lights_toon_pars_fragment:F_,lights_phong_fragment:B_,lights_phong_pars_fragment:z_,lights_physical_fragment:k_,lights_physical_pars_fragment:G_,lights_fragment_begin:H_,lights_fragment_maps:V_,lights_fragment_end:W_,lightprobes_pars_fragment:X_,logdepthbuf_fragment:Y_,logdepthbuf_pars_fragment:q_,logdepthbuf_pars_vertex:K_,logdepthbuf_vertex:Z_,map_fragment:J_,map_pars_fragment:$_,map_particle_fragment:j_,map_particle_pars_fragment:Q_,metalnessmap_fragment:ex,metalnessmap_pars_fragment:tx,morphinstance_vertex:nx,morphcolor_vertex:ix,morphnormal_vertex:sx,morphtarget_pars_vertex:rx,morphtarget_vertex:ox,normal_fragment_begin:ax,normal_fragment_maps:lx,normal_pars_fragment:cx,normal_pars_vertex:ux,normal_vertex:hx,normalmap_pars_fragment:fx,clearcoat_normal_fragment_begin:dx,clearcoat_normal_fragment_maps:px,clearcoat_pars_fragment:mx,iridescence_pars_fragment:gx,opaque_fragment:_x,packing:xx,premultiplied_alpha_fragment:vx,project_vertex:Mx,dithering_fragment:yx,dithering_pars_fragment:Sx,roughnessmap_fragment:bx,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:Tx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Ax,shadowmask_pars_fragment:Rx,skinbase_vertex:Cx,skinning_pars_vertex:Px,skinning_vertex:Lx,skinnormal_vertex:Dx,specularmap_fragment:Ix,specularmap_pars_fragment:Nx,tonemapping_fragment:Ux,tonemapping_pars_fragment:Ox,transmission_fragment:Fx,transmission_pars_fragment:Bx,uv_pars_fragment:zx,uv_pars_vertex:kx,uv_vertex:Gx,worldpos_vertex:Hx,background_vert:Vx,background_frag:Wx,backgroundCube_vert:Xx,backgroundCube_frag:Yx,cube_vert:qx,cube_frag:Kx,depth_vert:Zx,depth_frag:Jx,distance_vert:$x,distance_frag:jx,equirect_vert:Qx,equirect_frag:ev,linedashed_vert:tv,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:sv,meshlambert_vert:rv,meshlambert_frag:ov,meshmatcap_vert:av,meshmatcap_frag:lv,meshnormal_vert:cv,meshnormal_frag:uv,meshphong_vert:hv,meshphong_frag:fv,meshphysical_vert:dv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:_v,points_frag:xv,shadow_vert:vv,shadow_frag:Mv,sprite_vert:yv,sprite_frag:Sv},pt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Gi={basic:{uniforms:si([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:si([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:si([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:si([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:si([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:si([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:si([pt.points,pt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:si([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:si([pt.common,pt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:si([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:si([pt.sprite,pt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:si([pt.common,pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:si([pt.lights,pt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Gi.physical={uniforms:si([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const _a={r:0,b:0,g:0},bv=new Dt,fp=new Wt;fp.set(-1,0,0,0,1,0,0,0,1);function wv(s,e,t,n,i,r){const o=new vt(0);let a=i===!0?0:1,l,c,u=null,f=0,d=null;function h(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){const S=y.backgroundBlurriness>0;T=e.get(T,S)}return T}function p(y){let T=!1;const S=h(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),T=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,T){const S=h(T);S&&S.isCubeTexture?(c===void 0&&(c=new Bt(new De(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Rr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,C,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fp),c.material.toneMapped=sn.getTransfer(S.colorSpace)!==dn,(u!==S||f!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Bt(new ln(2,2),new oi({name:"BackgroundMaterial",uniforms:Rr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=sn.getTransfer(S.colorSpace)!==dn,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(_a,tp(s)),t.buffers.color.setClear(_a.r,_a.g,_a.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:v,dispose:g}}function Tv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(K,ne,ee,I,se){let oe=!1;const Q=f(K,I,ee,ne);r!==Q&&(r=Q,c(r.object)),oe=h(K,I,ee,se),oe&&p(K,I,ee,se),se!==null&&e.update(se,s.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,S(K,ne,ee,I),se!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function l(){return s.createVertexArray()}function c(K){return s.bindVertexArray(K)}function u(K){return s.deleteVertexArray(K)}function f(K,ne,ee,I){const se=I.wireframe===!0;let oe=n[ne.id];oe===void 0&&(oe={},n[ne.id]=oe);const Q=K.isInstancedMesh===!0?K.id:0;let Me=oe[Q];Me===void 0&&(Me={},oe[Q]=Me);let re=Me[ee.id];re===void 0&&(re={},Me[ee.id]=re);let X=re[se];return X===void 0&&(X=d(l()),re[se]=X),X}function d(K){const ne=[],ee=[],I=[];for(let se=0;se<t;se++)ne[se]=0,ee[se]=0,I[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:ee,attributeDivisors:I,object:K,attributes:{},index:null}}function h(K,ne,ee,I){const se=r.attributes,oe=ne.attributes;let Q=0;const Me=ee.getAttributes();for(const re in Me)if(Me[re].location>=0){const ve=se[re];let ze=oe[re];if(ze===void 0&&(re==="instanceMatrix"&&K.instanceMatrix&&(ze=K.instanceMatrix),re==="instanceColor"&&K.instanceColor&&(ze=K.instanceColor)),ve===void 0||ve.attribute!==ze||ze&&ve.data!==ze.data)return!0;Q++}return r.attributesNum!==Q||r.index!==I}function p(K,ne,ee,I){const se={},oe=ne.attributes;let Q=0;const Me=ee.getAttributes();for(const re in Me)if(Me[re].location>=0){let ve=oe[re];ve===void 0&&(re==="instanceMatrix"&&K.instanceMatrix&&(ve=K.instanceMatrix),re==="instanceColor"&&K.instanceColor&&(ve=K.instanceColor));const ze={};ze.attribute=ve,ve&&ve.data&&(ze.data=ve.data),se[re]=ze,Q++}r.attributes=se,r.attributesNum=Q,r.index=I}function v(){const K=r.newAttributes;for(let ne=0,ee=K.length;ne<ee;ne++)K[ne]=0}function m(K){g(K,0)}function g(K,ne){const ee=r.newAttributes,I=r.enabledAttributes,se=r.attributeDivisors;ee[K]=1,I[K]===0&&(s.enableVertexAttribArray(K),I[K]=1),se[K]!==ne&&(s.vertexAttribDivisor(K,ne),se[K]=ne)}function y(){const K=r.newAttributes,ne=r.enabledAttributes;for(let ee=0,I=ne.length;ee<I;ee++)ne[ee]!==K[ee]&&(s.disableVertexAttribArray(ee),ne[ee]=0)}function T(K,ne,ee,I,se,oe,Q){Q===!0?s.vertexAttribIPointer(K,ne,ee,se,oe):s.vertexAttribPointer(K,ne,ee,I,se,oe)}function S(K,ne,ee,I){v();const se=I.attributes,oe=ee.getAttributes(),Q=ne.defaultAttributeValues;for(const Me in oe){const re=oe[Me];if(re.location>=0){let X=se[Me];if(X===void 0&&(Me==="instanceMatrix"&&K.instanceMatrix&&(X=K.instanceMatrix),Me==="instanceColor"&&K.instanceColor&&(X=K.instanceColor)),X!==void 0){const ve=X.normalized,ze=X.itemSize,lt=e.get(X);if(lt===void 0)continue;const ye=lt.buffer,He=lt.type,je=lt.bytesPerElement,ht=He===s.INT||He===s.UNSIGNED_INT||X.gpuType===bu;if(X.isInterleavedBufferAttribute){const qe=X.data,nt=qe.isInterleavedBuffer===!0?qe.stride:qe.itemSize,zt=X.offset;if(qe.isInstancedInterleavedBuffer||qe.isInstancedBufferAttribute){for(let mt=0;mt<re.locationSize;mt++)g(re.location+mt,qe.meshPerAttribute);K.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=qe.meshPerAttribute*qe.count)}else for(let mt=0;mt<re.locationSize;mt++)m(re.location+mt);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let mt=0;mt<re.locationSize;mt++)T(re.location+mt,ze/re.locationSize,He,ve,nt*je,(zt+ze/re.locationSize*mt)*je,ht)}else{if(X.isInstancedBufferAttribute){for(let qe=0;qe<re.locationSize;qe++)g(re.location+qe,X.meshPerAttribute);K.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let qe=0;qe<re.locationSize;qe++)m(re.location+qe);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let qe=0;qe<re.locationSize;qe++)T(re.location+qe,ze/re.locationSize,He,ve,ze*je,ze/re.locationSize*qe*je,ht)}}else if(Q!==void 0){const ve=Q[Me];if(ve!==void 0)switch(ve.length){case 2:s.vertexAttrib2fv(re.location,ve);break;case 3:s.vertexAttrib3fv(re.location,ve);break;case 4:s.vertexAttrib4fv(re.location,ve);break;default:s.vertexAttrib1fv(re.location,ve)}}}}y()}function P(){k();for(const K in n){const ne=n[K];for(const ee in ne){const I=ne[ee];for(const se in I){const oe=I[se];for(const Q in oe)u(oe[Q].object),delete oe[Q];delete I[se]}}delete n[K]}}function C(K){if(n[K.id]===void 0)return;const ne=n[K.id];for(const ee in ne){const I=ne[ee];for(const se in I){const oe=I[se];for(const Q in oe)u(oe[Q].object),delete oe[Q];delete I[se]}}delete n[K.id]}function M(K){for(const ne in n){const ee=n[ne];for(const I in ee){const se=ee[I];if(se[K.id]===void 0)continue;const oe=se[K.id];for(const Q in oe)u(oe[Q].object),delete oe[Q];delete se[K.id]}}}function w(K){for(const ne in n){const ee=n[ne],I=K.isInstancedMesh===!0?K.id:0,se=ee[I];if(se!==void 0){for(const oe in se){const Q=se[oe];for(const Me in Q)u(Q[Me].object),delete Q[Me];delete se[oe]}delete ee[I],Object.keys(ee).length===0&&delete n[ne]}}}function k(){F(),o=!0,r!==i&&(r=i,c(r.object))}function F(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:k,resetDefaultState:F,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Ev(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Av(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==Pi&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const w=M===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==di&&M!==Si&&!w&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Pt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:P,samples:C}}function Rv(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new as,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,T=y*4;let S=g.clippingState||null;l.value=S,S=u(p,d,T,h);for(let P=0;P!==T;++P)S[P]=t[P];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,p){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=h+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=h;T!==v;++T,S+=4)o.copy(f[T]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Ku extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Hd(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new De(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qn,blending:Bs});r.uniforms.tEquirect.value=t;const o=new Bt(i,r),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Vn),new iu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Sf=256,Cv=3,Pv=20,dp=256,pp=16,Lv=3,Dv=new G,Iv=new vt;class Ja{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new iu(1,10,null),this._boxMesh=new Bt(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Dv}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Iv));const m=new iu(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sf,Dd(e))}_fromTexture(e,t){e.mapping===br||e.mapping===bo?this._setSize(e.image.length===0?Sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=bf(e,!1,!1),n=Math.log2(e)-Cv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===br||e.mapping===bo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nv(),this._integrationMaterial=Uv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pp);for(let o=0;o<=n;o++){const a=Ja.lodToRoughness(o,n);if(o>n-Lv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(dp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ov());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function bf(s,e,t){return new Ku(s,{minFilter:Wi,generateMipmaps:e,type:ei,colorSpace:mi,depthBuffer:t})}function zo(s,e,t){return new oi({name:s,uniforms:e,vertexShader:Qt.cube_vert,fragmentShader:t,side:Qn,blending:Bs,depthTest:!1,depthWrite:!1})}function Nv(){return zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function Uv(){return zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pp}},`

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
	`)}function Ov(){return zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pv}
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
	`)}function wf(){return zo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tf(){return zo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,h=!1){return d==null?null:h?o(d):r(d)}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===xl||h===vl)if(e.has(d)){const p=e.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new Ku(p.height);return v.fromEquirectangularTexture(s,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,p=h===xl||h===vl,v=h===br||h===bo;if(p||v){let m=t.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ja(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const y=d.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Ja(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,h){return h===xl?d.mapping=br:h===vl&&(d.mapping=bo),d}function l(d){let h=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&h++;return h===p}function c(d){const h=d.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(d){const h=d.target;h.removeEventListener("dispose",u);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Bv(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Mr("WebGLRenderer: "+n+" extension not supported."),i}}}function zv(s,e,t,n){const i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){const v=p.attributes;for(const m in v)e.update(v[m],s.ARRAY_BUFFER)}function f(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=v!==null?v.array.length:m.array.length/3-1,T=m.count>=65535?Od:Ud,S=new T(Math.ceil(y/3)*6,1),P=S.array;if(v!==null){const M=v.array;g=v.version;for(let w=0,k=0;w<y;w+=3){const F=M[w+0],K=M[w+1],ne=M[w+2];P[k++]=F,P[k++]=K,P[k++]=K,P[k++]=ne,P[k++]=ne,P[k++]=F}}else{g=m.version;for(let M=0,w=0;M<y;M+=3){const k=M+0,F=M+1,K=M+2;P[w++]=k,P[w++]=F,P[w++]=F,P[w++]=K,P[w++]=K,P[w++]=k}}S.version=g;const C=r.get(p);C&&e.remove(C),r.set(p,S)}function d(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function h(){for(const p in i){const v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function kv(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,h){h!==0&&(s.drawElementsInstanced(n,d,r,f*o,h),t.update(d,n,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,h);let v=0;for(let m=0;m<h;m++)v+=d[m];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Gv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Hv(s,e,t){const n=new WeakMap,i=new gn;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let k=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let T=0;h===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let S=a.attributes.position.count*T,P=1;S>e.maxTextureSize&&(P=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const C=new Float32Array(S*P*4*f),M=new Id(C,S,P,f);M.type=Si,M.needsUpdate=!0;const w=T*4;for(let F=0;F<f;F++){const K=m[F],ne=g[F],ee=y[F],I=S*P*4*F;for(let se=0;se<K.count;se++){const oe=se*w;h===!0&&(i.fromBufferAttribute(K,se),C[I+oe+0]=i.x,C[I+oe+1]=i.y,C[I+oe+2]=i.z,C[I+oe+3]=0),p===!0&&(i.fromBufferAttribute(ne,se),C[I+oe+4]=i.x,C[I+oe+5]=i.y,C[I+oe+6]=i.z,C[I+oe+7]=0),v===!0&&(i.fromBufferAttribute(ee,se),C[I+oe+8]=i.x,C[I+oe+9]=i.y,C[I+oe+10]=i.z,C[I+oe+11]=ee.itemSize===4?i.w:1)}}d={count:f,texture:M,size:new Ne(S,P)},n.set(a,d),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Vv(s,e,t,n,i){let r=new WeakMap;function o(c){const u=i.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Wv={[_u]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[il]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};function Xv(s,e,t,n,i,r){const o=new ti(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new fn;u.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new It([0,2,0,0,2,0],2));const f=new np({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(u,f),h=new cl(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,y=null,T=[],S=!1;this.setSize=function(P,C){o.setSize(P,C),a!==null&&a.setSize(P,C),l!==null&&l.setSize(P,C);for(let M=0;M<T.length;M++){const w=T[M];w.setSize&&w.setSize(P,C)}},this.setEffects=function(P){T=P,S=T.length>0&&T[0].isRenderPass===!0;const C=o.width,M=o.height;T.length>0&&a===null&&(a=new ti(C,M,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new ti(C,M,{type:ei,depthBuffer:!1,stencilBuffer:!1}));const w=i===!0&&T.some(k=>k.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new ks(C,M),r===!0&&(c.format=Ts,c.type=wr)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let k=0;k<T.length;k++){const F=T[k];F.setSize&&F.setSize(C,M),w&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(P,C){if(m||P.toneMapping===hs&&T.length===0)return!1;if(y=C,C!==null){const M=C.width,w=C.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return S===!1&&P.setRenderTarget(o),g=P.toneMapping,P.toneMapping=hs,!0},this.hasRenderPass=function(){return S},this.end=function(P,C){P.toneMapping=g,m=!0;let M=o,w=a;for(let k=0;k<T.length;k++){const F=T[k];F.enabled!==!1&&(F.render(P,w,M,C),F.needsSwap!==!1&&(M=w,w=w===a?l:a))}if(p!==P.outputColorSpace||v!==P.toneMapping){p=P.outputColorSpace,v=P.toneMapping,f.defines={},sn.getTransfer(p)===dn&&(f.defines.SRGB_TRANSFER="");const k=Wv[v];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,P.setRenderTarget(y),P.render(d,h),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const mp=new zn,gp=new ks(1,1),_p=new Vd(1),xp=new Id,vp=new em,Mp=new Hd,Ef=[],Af=[],Rf=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function Or(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ef[i];if(r===void 0&&(r=new Float32Array(i),Ef[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function kn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ul(s,e){let t=Af[e];t===void 0&&(t=new Int32Array(e),Af[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Yv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function qv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;s.uniform2fv(this.addr,e),Gn(t,e)}}function Kv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kn(t,e))return;s.uniform3fv(this.addr,e),Gn(t,e)}}function Zv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;s.uniform4fv(this.addr,e),Gn(t,e)}}function Jv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gn(t,e)}else{if(kn(t,n))return;Pf.set(n),s.uniformMatrix2fv(this.addr,!1,Pf),Gn(t,n)}}function $v(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gn(t,e)}else{if(kn(t,n))return;Cf.set(n),s.uniformMatrix3fv(this.addr,!1,Cf),Gn(t,n)}}function jv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gn(t,e)}else{if(kn(t,n))return;Rf.set(n),s.uniformMatrix4fv(this.addr,!1,Rf),Gn(t,n)}}function Qv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function eM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;s.uniform2iv(this.addr,e),Gn(t,e)}}function tM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;s.uniform3iv(this.addr,e),Gn(t,e)}}function nM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;s.uniform4iv(this.addr,e),Gn(t,e)}}function iM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function sM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;s.uniform2uiv(this.addr,e),Gn(t,e)}}function rM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;s.uniform3uiv(this.addr,e),Gn(t,e)}}function oM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;s.uniform4uiv(this.addr,e),Gn(t,e)}}function hl(s){return s.version===0&&(s.compareFunction=Cd,s.needsUpdate=!0),s}function aM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=hl(gp):r=mp,t.setTexture2D(e||r,i)}function lM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||vp,i)}function cM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=hl(_p):r=Mp,t.setTextureCube(e||r,i)}function uM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||xp,i)}function hM(s){switch(s){case 5126:return Yv;case 35664:return qv;case 35665:return Kv;case 35666:return Zv;case 35674:return Jv;case 35675:return $v;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return uM}}function fM(s,e){s.uniform1fv(this.addr,e)}function dM(s,e){const t=Or(e,this.size,2);s.uniform2fv(this.addr,t)}function pM(s,e){const t=Or(e,this.size,3);s.uniform3fv(this.addr,t)}function mM(s,e){const t=Or(e,this.size,4);s.uniform4fv(this.addr,t)}function gM(s,e){const t=Or(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function _M(s,e){const t=Or(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function xM(s,e){const t=Or(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function vM(s,e){s.uniform1iv(this.addr,e)}function MM(s,e){s.uniform2iv(this.addr,e)}function yM(s,e){s.uniform3iv(this.addr,e)}function SM(s,e){s.uniform4iv(this.addr,e)}function bM(s,e){s.uniform1uiv(this.addr,e)}function wM(s,e){s.uniform2uiv(this.addr,e)}function TM(s,e){s.uniform3uiv(this.addr,e)}function EM(s,e){s.uniform4uiv(this.addr,e)}function AM(s,e,t){const n=this.cache,i=e.length,r=ul(t,i);kn(n,r)||(s.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=hl(gp):o=mp;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function RM(s,e,t){const n=this.cache,i=e.length,r=ul(t,i);kn(n,r)||(s.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||vp,r[o])}function CM(s,e,t){const n=this.cache,i=e.length,r=ul(t,i);kn(n,r)||(s.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=hl(_p):o=Mp;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function PM(s,e,t){const n=this.cache,i=e.length,r=ul(t,i);kn(n,r)||(s.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||xp,r[o])}function LM(s){switch(s){case 5126:return fM;case 35664:return dM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return _M;case 35676:return xM;case 5124:case 35670:return vM;case 35667:case 35671:return MM;case 35668:case 35672:return yM;case 35669:case 35673:return SM;case 5125:return bM;case 36294:return wM;case 36295:return TM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return PM}}class DM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hM(t.type)}}class IM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LM(t.type)}}class NM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const $l=/(\w+)(\])?(\[|\.)?/g;function Lf(s,e){s.seq.push(e),s.map[e.id]=e}function UM(s,e,t){const n=s.name,i=n.length;for($l.lastIndex=0;;){const r=$l.exec(n),o=$l.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Lf(t,c===void 0?new DM(a,s,e):new IM(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new NM(a),Lf(t,f)),t=f}}}class La{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);UM(a,l,this)}const i=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Df(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const OM=37297;let FM=0;function BM(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const If=new Wt;function zM(s){sn._getMatrix(If,sn.workingColorSpace,s);const e=`mat3( ${If.elements.map(t=>t.toFixed(4))} )`;switch(sn.getTransfer(s)){case Ga:return[e,"LinearTransferOETF"];case dn:return[e,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Nf(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+BM(s.getShaderSource(e),a)}else return r}function kM(s,e){const t=zM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const GM={[_u]:"Linear",[xu]:"Reinhard",[vu]:"Cineon",[il]:"ACESFilmic",[yu]:"AgX",[Su]:"Neutral",[Mu]:"Custom"};function HM(s,e){const t=GM[e];return t===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xa=new G;function VM(){sn.getLuminanceCoefficients(xa);const s=xa.x.toFixed(4),e=xa.y.toFixed(4),t=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function XM(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function YM(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function co(s){return s!==""}function Uf(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Of(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(s){return s.replace(qM,KM)}function KM(s,e){const t=Qt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ru(t)}const ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(s){return s.replace(ZM,JM)}function JM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const $M={[fo]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function jM(s){return $M[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const QM={[bo]:"ENVMAP_MODE_REFRACTION"};function ey(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":QM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ty={[_d]:"ENVMAP_BLENDING_MULTIPLY",[d0]:"ENVMAP_BLENDING_MIX",[p0]:"ENVMAP_BLENDING_ADD"};function ny(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ty[s.combine]||"ENVMAP_BLENDING_NONE"}function iy(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=jM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ey(t),f=ny(t),d=WM(t),h=XM(r),p=i.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(co).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(co).join(`
`),m.length>0&&(m+=`
`)):(v=[Bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[Bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?Qt.tonemapping_pars_fragment:"",t.toneMapping!==hs?HM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,kM("linearToOutputTexel",t.outputColorSpace),VM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),o=ru(o),o=Uf(o,t),o=Of(o,t),a=ru(a),a=Uf(a,t),a=Of(a,t),o=Ff(o),a=Ff(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+v+o,T=g+m+a,S=Df(i,i.VERTEX_SHADER,y),P=Df(i,i.FRAGMENT_SHADER,T);i.attachShader(p,S),i.attachShader(p,P),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function C(F){if(s.debug.checkShaderErrors){const K=i.getProgramInfoLog(p)||"",ne=i.getShaderInfoLog(S)||"",ee=i.getShaderInfoLog(P)||"",I=K.trim(),se=ne.trim(),oe=ee.trim();let Q=!0,Me=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,P);else{const re=Nf(i,S,"vertex"),X=Nf(i,P,"fragment");Ft("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+I+`
`+re+`
`+X)}else I!==""?Pt("WebGLProgram: Program Info Log:",I):(se===""||oe==="")&&(Me=!1);Me&&(F.diagnostics={runnable:Q,programLog:I,vertexShader:{log:se,prefix:v},fragmentShader:{log:oe,prefix:m}})}i.deleteShader(S),i.deleteShader(P),M=new La(i,p),w=YM(i,p)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(p,OM)),k},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=FM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=P,this}let sy=0;class ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new oy(e),t.set(e,n)),n}}class oy{constructor(e){this.id=sy++,this.code=e,this.usedTimes=0}}function ay(s){return s===zs||s===Ba||s===za}function ly(s,e,t,n,i,r){const o=new Nu,a=new ry,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,w,k,F,K,ne){const ee=F.fog,I=K.geometry,se=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Q=e.get(M.envMap||se,oe),Me=d[M.type];let re=n.precision;M.precision!==null&&(re=n.getMaxPrecision(M.precision),re!==M.precision&&Pt("WebGLProgram.getParameters:",M.precision,"not supported, using",re,"instead."));const X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ve=X!==void 0?X.length:0;let ze=0;I.morphAttributes.position!==void 0&&(ze=1),I.morphAttributes.normal!==void 0&&(ze=2),I.morphAttributes.color!==void 0&&(ze=3);let lt,ye,He,je;if(Me){const U=Gi[Me];lt=U.vertexShader,ye=U.fragmentShader}else{lt=M.vertexShader,ye=M.fragmentShader;const U=a.getVertexShaderStage(M),ae=a.getFragmentShaderStage(M);a.update(M,U,ae),He=U.id,je=ae.id}const ht=s.getRenderTarget(),qe=s.state.buffers.depth.getReversed(),nt=K.isInstancedMesh===!0,zt=K.isBatchedMesh===!0,mt=!!M.map,Mt=!!M.matcap,wt=!!Q,Ce=wt&&Q.isPMREMTexture===!0,Ke=!!M.aoMap,Ze=!!M.lightMap,rt=!!M.bumpMap&&M.wireframe===!1,Be=!!M.normalMap,Ct=!!M.displacementMap,ke=!!M.emissiveMap,Ot=!!M.metalnessMap,et=!!M.roughnessMap,Et=M.anisotropy>0,O=M.clearcoat>0,Je=M.diffuseRoughness>0,Ge=M.dispersion>0,ge=M.retroreflectivity>0,be=M.iridescence>0,st=M.sheen>0,_e=M.transmission>0,Ye=Et&&!!M.anisotropyMap,R=O&&!!M.clearcoatMap,b=O&&!!M.clearcoatNormalMap,z=O&&!!M.clearcoatRoughnessMap,we=Je&&!!M.diffuseRoughnessMap,ie=be&&!!M.iridescenceMap,me=be&&!!M.iridescenceThicknessMap,Ae=st&&!!M.sheenColorMap,fe=st&&!!M.sheenRoughnessMap,Se=!!M.specularMap,Fe=!!M.specularColorMap,q=!!M.specularIntensityMap,Te=_e&&!!M.transmissionMap,ce=_e&&!!M.thicknessMap,Ve=!!M.gradientMap,te=!!M.alphaMap,J=M.alphaTest>0,ue=!!M.alphaHash,Le=!!M.extensions;let x=hs;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(x=s.toneMapping);const H=Ce?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,$={shaderID:Me,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:ye,defines:M.defines,customVertexShaderID:He,customFragmentShaderID:je,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:re,batching:zt,batchingColor:zt&&K._colorsTexture!==null,instancing:nt,instancingColor:nt&&K.instanceColor!==null,instancingMorph:nt&&K.morphTexture!==null,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:sn.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:mt,matcap:Mt,envMap:wt,envMapMode:wt&&Q.mapping,envMapPMREM:Ce,envMapMaxLod:Ce?H.length-1:null,envMapSize:Ce?H[0].width:null,aoMap:Ke,lightMap:Ze,bumpMap:rt,normalMap:Be,displacementMap:Ct,emissiveMap:ke,normalMapObjectSpace:Be&&M.normalMapType===S0,normalMapTangentSpace:Be&&M.normalMapType===Ao,packedNormalMap:Be&&M.normalMapType===Ao&&ay(M.normalMap.format),metalnessMap:Ot,roughnessMap:et,anisotropy:Et,anisotropyMap:Ye,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:Je,diffuseRoughnessMap:we,dispersion:Ge,retroreflection:ge,iridescence:be,iridescenceMap:ie,iridescenceThicknessMap:me,sheen:st,sheenColorMap:Ae,sheenRoughnessMap:fe,specularMap:Se,specularColorMap:Fe,specularIntensityMap:q,transmission:_e,transmissionMap:Te,thicknessMap:ce,gradientMap:Ve,opaque:M.transparent===!1&&M.blending===vr&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:J,alphaHash:ue,combine:M.combine,mapUv:mt&&h(M.map.channel),aoMapUv:Ke&&h(M.aoMap.channel),lightMapUv:Ze&&h(M.lightMap.channel),bumpMapUv:rt&&h(M.bumpMap.channel),normalMapUv:Be&&h(M.normalMap.channel),displacementMapUv:Ct&&h(M.displacementMap.channel),emissiveMapUv:ke&&h(M.emissiveMap.channel),metalnessMapUv:Ot&&h(M.metalnessMap.channel),roughnessMapUv:et&&h(M.roughnessMap.channel),anisotropyMapUv:Ye&&h(M.anisotropyMap.channel),clearcoatMapUv:R&&h(M.clearcoatMap.channel),clearcoatNormalMapUv:b&&h(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&h(M.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&h(M.iridescenceMap.channel),iridescenceThicknessMapUv:me&&h(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&h(M.sheenColorMap.channel),sheenRoughnessMapUv:fe&&h(M.sheenRoughnessMap.channel),specularMapUv:Se&&h(M.specularMap.channel),specularColorMapUv:Fe&&h(M.specularColorMap.channel),specularIntensityMapUv:q&&h(M.specularIntensityMap.channel),transmissionMapUv:Te&&h(M.transmissionMap.channel),thicknessMapUv:ce&&h(M.thicknessMap.channel),alphaMapUv:te&&h(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Be||Et),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!I.attributes.uv&&(mt||te),fog:!!ee,useFog:M.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&Be===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:qe,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:ze,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:ne.filter(U=>U.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:x,decodeVideoTexture:mt&&M.map.isVideoTexture===!0&&sn.getTransfer(M.map.colorSpace)===dn,decodeVideoTextureEmissive:ke&&M.emissiveMap.isVideoTexture===!0&&sn.getTransfer(M.emissiveMap.colorSpace)===dn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wn,flipSided:M.side===Qn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return $.vertexUv1s=l.has(1),$.vertexUv2s=l.has(2),$.vertexUv3s=l.has(3),l.clear(),$}function v(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const k in M.defines)w.push(k),w.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(m(w,M),g(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function g(M,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){const w=d[M.type];let k;if(w){const F=Gi[w];k=Oo.clone(F.uniforms)}else k=M.uniforms;return k}function T(M,w){let k=u.get(w);return k!==void 0?++k.usedTimes:(k=new iy(s,w,M,i),c.push(k),u.set(w,k)),k}function S(M){if(--M.usedTimes===0){const w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function P(M){a.remove(M)}function C(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:C}}function cy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function uy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function zf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function kf(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,p,v,m,g){let y=s[e];return y===void 0?(y={id:d.id,object:d,geometry:h,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},s[e]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=p,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function l(d,h,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);const T=a(d,h,p,v,m,g);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):t.push(T)}function c(d,h,p,v,m,g){const y=a(d,h,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function u(d,h){t.length>1&&t.sort(d||uy),n.length>1&&n.sort(h||zf),i.length>1&&i.sort(h||zf)}function f(){for(let d=e,h=s.length;d<h;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function hy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new kf,s.set(n,[o])):i>=r.length?(o=new kf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function fy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new vt};break;case"SpotLight":t={position:new G,direction:new G,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function dy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let py=0;function my(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function gy(s){const e=new fy,t=dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const i=new G,r=new Dt,o=new Dt;function a(c){let u=0,f=0,d=0;for(let ne=0;ne<9;ne++)n.probe[ne].set(0,0,0);let h=0,p=0,v=0,m=0,g=0,y=0,T=0,S=0,P=0,C=0,M=0,w=0,k=0,F=0;c.sort(my);for(let ne=0,ee=c.length;ne<ee;ne++){const I=c[ne],se=I.color,oe=I.intensity,Q=I.distance;let Me=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===zs?Me=I.shadow.map.texture:Me=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=se.r*oe,f+=se.g*oe,d+=se.b*oe;else if(I.isLightProbe){for(let re=0;re<9;re++)n.probe[re].addScaledVector(I.sh.coefficients[re],oe);F++}else if(I.isSunLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,ve=t.get(I);ve.shadowIntensity=X.intensity,ve.shadowBias=X.bias,ve.shadowNormalBias=X.normalBias,ve.shadowRadius=X.radius,ve.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=ve,n.sunShadowMap[p]=Me;const ze=X.getViewportCount();for(let lt=0;lt<ze;lt++)n.sunShadowMatrix[v+lt]=X.getMatrix(lt),n.sunShadowCascade[v+lt]=X._cascadeData[lt];v+=ze,p++}n.sun[h]=re,h++}else if(I.isDirectionalLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,ve=t.get(I);ve.shadowIntensity=X.intensity,ve.shadowBias=X.bias,ve.shadowNormalBias=X.normalBias,ve.shadowRadius=X.radius,ve.shadowMapSize=X.mapSize,n.directionalShadow[m]=ve,n.directionalShadowMap[m]=Me,n.directionalShadowMatrix[m]=I.shadow.matrix,P++}n.directional[m]=re,m++}else if(I.isSpotLight){const re=e.get(I);re.position.setFromMatrixPosition(I.matrixWorld),re.color.copy(se).multiplyScalar(oe),re.distance=Q,re.coneCos=Math.cos(I.angle),re.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),re.decay=I.decay,n.spot[y]=re;const X=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,X.updateMatrices(I),I.castShadow&&k++),n.spotLightMatrix[y]=X.matrix,I.castShadow){const ve=t.get(I);ve.shadowIntensity=X.intensity,ve.shadowBias=X.bias,ve.shadowNormalBias=X.normalBias,ve.shadowRadius=X.radius,ve.shadowMapSize=X.mapSize,n.spotShadow[y]=ve,n.spotShadowMap[y]=Me,M++}y++}else if(I.isRectAreaLight){const re=e.get(I);re.color.copy(se).multiplyScalar(oe),re.halfWidth.set(I.width*.5,0,0),re.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=re,T++}else if(I.isPointLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),re.distance=I.distance,re.decay=I.decay,I.castShadow){const X=I.shadow,ve=t.get(I);ve.shadowIntensity=X.intensity,ve.shadowBias=X.bias,ve.shadowNormalBias=X.normalBias,ve.shadowRadius=X.radius,ve.shadowMapSize=X.mapSize,ve.shadowCameraNear=X.camera.near,ve.shadowCameraFar=X.camera.far,n.pointShadow[g]=ve,n.pointShadowMap[g]=Me,n.pointShadowMatrix[g]=I.shadow.matrix,C++}n.point[g]=re,g++}else if(I.isHemisphereLight){const re=e.get(I);re.skyColor.copy(I.color).multiplyScalar(oe),re.groundColor.copy(I.groundColor).multiplyScalar(oe),n.hemi[S]=re,S++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const K=n.hash;(K.sunLength!==h||K.directionalLength!==m||K.pointLength!==g||K.spotLength!==y||K.rectAreaLength!==T||K.hemiLength!==S||K.numSunShadows!==p||K.numDirectionalShadows!==P||K.numPointShadows!==C||K.numSpotShadows!==M||K.numSpotMaps!==w||K.numLightProbes!==F)&&(n.sun.length=h,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+w-k,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=F,K.sunLength=h,K.directionalLength=m,K.pointLength=g,K.spotLength=y,K.rectAreaLength=T,K.hemiLength=S,K.numSunShadows=p,K.numDirectionalShadows=P,K.numPointShadows=C,K.numSpotShadows=M,K.numSpotMaps=w,K.numLightProbes=F,n.version=py++)}function l(c,u){let f=0,d=0,h=0,p=0,v=0,m=0;const g=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){const S=c[y];if(S.isSunLight){const P=n.sun[f];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(g),f++}else if(S.isDirectionalLight){const P=n.directional[d];P.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(g),d++}else if(S.isSpotLight){const P=n.spot[p];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const P=n.rectArea[v];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const P=n.point[h];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const P=n.hemi[m];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Gf(s){const e=new gy(s),t=[],n=[],i=[];function r(f){u.camera=f,t.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _y(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Gf(s),e.set(i,[a])):r>=o.length?(a=new Gf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,My=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],yy=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Hf=new Dt,Qr=new G,jl=new G;function Sy(s,e,t){let n=new Lo;const i=new Ne,r=new Ne,o=new gn,a=new sg,l=new rg,c={},u=t.maxTextureSize,f={[Es]:Qn,[Qn]:Es,[wn]:wn},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:xy,fragmentShader:vy}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const p=new fn;p.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Bt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let g=this.type;this.render=function(C,M,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Kp&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);const k=s.getRenderTarget(),F=s.getActiveCubeFace(),K=s.getActiveMipmapLevel(),ne=s.state;ne.setBlending(Bs),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const ee=g!==this.type;ee&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(se=>se.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,se=C.length;I<se;I++){const oe=C[I],Q=oe.shadow;if(Q===void 0){Pt("WebGLShadowMap:",oe,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);const Me=Q.getFrameExtents();i.multiply(Me),r.copy(Q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Me.x),i.x=r.x*Me.x,Q.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Me.y),i.y=r.y*Me.y,Q.mapSize.y=r.y));const re=s.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=re,Q.map===null||ee===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===so){if(oe.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new ti(i.x,i.y,{format:zs,type:ei,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),Q.map.texture.name=oe.name+".shadowMap",Q.map.depthTexture=new ks(i.x,i.y,Si),Q.map.depthTexture.name=oe.name+".shadowMapDepth",Q.map.depthTexture.format=As,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Bn,Q.map.depthTexture.magFilter=Bn}else oe.isPointLight?(Q.map=new Ku(i.x),Q.map.depthTexture=new Vd(i.x,Ii)):(Q.map=new ti(i.x,i.y),Q.map.depthTexture=new ks(i.x,i.y,Ii)),Q.map.depthTexture.name=oe.name+".shadowMap",Q.map.depthTexture.format=As,this.type===fo?(Q.map.depthTexture.compareFunction=re?Rd:Ad,Q.map.depthTexture.minFilter=Vn,Q.map.depthTexture.magFilter=Vn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Bn,Q.map.depthTexture.magFilter=Bn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==i.x||Q.map.height!==i.y)&&Q.map.setSize(i.x,i.y);const X=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();oe.isPointLight!==!0&&Q.updateMatrices(oe,w);const ve=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:w.layers;for(let ze=0;ze<X;ze++){const lt=Q.getCamera(ze);if(oe.isPointLight){const ye=Q.camera,He=Q.matrix,je=oe.distance||ye.far;je!==ye.far&&(ye.far=je,ye.updateProjectionMatrix()),Qr.setFromMatrixPosition(oe.matrixWorld),ye.position.copy(Qr),jl.copy(ye.position),jl.add(My[ze]),ye.up.copy(yy[ze]),ye.lookAt(jl),ye.updateMatrixWorld(),He.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Hf.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Hf,ye.coordinateSystem,ye.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)s.setRenderTarget(Q.map,ze),s.clear();else{ze===0&&(s.setRenderTarget(Q.map),s.clear());const ye=Q.getViewport(ze);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),ne.viewport(o)}n=Q.getFrustum(ze),S(M,w,lt,oe,ve,this.type)}Q.isPointLightShadow!==!0&&this.type===so&&y(Q,w),Q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(k,F,K)};function y(C,M){const w=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null?C.mapPass=new ti(i.x,i.y,{format:zs,type:ei}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(M,null,w,d,v,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(M,null,w,h,v,null)}function T(C,M,w,k){let F=null;const K=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(K!==void 0)F=K;else if(F=w.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const ne=F.uuid,ee=M.uuid;let I=c[ne];I===void 0&&(I={},c[ne]=I);let se=I[ee];se===void 0&&(se=F.clone(),I[ee]=se,M.addEventListener("dispose",P)),F=se}if(F.visible=M.visible,F.wireframe=M.wireframe,k===so?F.side=M.shadowSide!==null?M.shadowSide:M.side:F.side=M.shadowSide!==null?M.shadowSide:f[M.side],F.alphaMap=M.alphaMap,F.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,F.map=M.map,F.clipShadows=M.clipShadows,F.clippingPlanes=M.clippingPlanes,F.clipIntersection=M.clipIntersection,F.displacementMap=M.displacementMap,F.displacementScale=M.displacementScale,F.displacementBias=M.displacementBias,F.wireframeLinewidth=M.wireframeLinewidth,F.linewidth=M.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const ne=s.properties.get(F);ne.light=w}return F}function S(C,M,w,k,F,K){if(C.visible===!1)return;if(C.layers.test(F)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&K===so)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);const I=e.update(C),se=C.material;if(Array.isArray(se)){const oe=I.groups;for(let Q=0,Me=oe.length;Q<Me;Q++){const re=oe[Q],X=se[re.materialIndex];if(X&&X.visible){const ve=T(C,X,k,K);C.onBeforeShadow(s,C,M,w,I,ve,re),s.renderBufferDirect(w,null,I,ve,C,re),C.onAfterShadow(s,C,M,w,I,ve,re)}}}else if(se.visible){const oe=T(C,se,k,K);C.onBeforeShadow(s,C,M,w,I,oe,null),s.renderBufferDirect(w,null,I,oe,C,null),C.onAfterShadow(s,C,M,w,I,oe,null)}}const ee=C.children;for(let I=0,se=ee.length;I<se;I++)S(ee[I],M,w,k,F,K)}function P(C){C.target.removeEventListener("dispose",P);for(const w in c){const k=c[w],F=C.target.uuid;F in k&&(k[F].dispose(),delete k[F])}}}function by(s,e){function t(){let q=!1;const Te=new gn;let ce=null;const Ve=new gn(0,0,0,0);return{setMask:function(te){ce!==te&&!q&&(s.colorMask(te,te,te,te),ce=te)},setLocked:function(te){q=te},setClear:function(te,J,ue,Le,x){x===!0&&(te*=Le,J*=Le,ue*=Le),Te.set(te,J,ue,Le),Ve.equals(Te)===!1&&(s.clearColor(te,J,ue,Le),Ve.copy(Te))},reset:function(){q=!1,ce=null,Ve.set(-1,0,0,0)}}}function n(){let q=!1,Te=!1,ce=null,Ve=null,te=null;return{setReversed:function(J){if(Te!==J){const ue=e.get("EXT_clip_control");J?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),Te=J;const Le=te;te=null,this.setClear(Le)}},getReversed:function(){return Te},setTest:function(J){J?qe(s.DEPTH_TEST):nt(s.DEPTH_TEST)},setMask:function(J){ce!==J&&!q&&(s.depthMask(J),ce=J)},setFunc:function(J){if(Te&&(J=I0[J]),Ve!==J){switch(J){case pc:s.depthFunc(s.NEVER);break;case mc:s.depthFunc(s.ALWAYS);break;case gc:s.depthFunc(s.LESS);break;case So:s.depthFunc(s.LEQUAL);break;case _c:s.depthFunc(s.EQUAL);break;case xc:s.depthFunc(s.GEQUAL);break;case vc:s.depthFunc(s.GREATER);break;case Mc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ve=J}},setLocked:function(J){q=J},setClear:function(J){te!==J&&(te=J,Te&&(J=1-J),s.clearDepth(J))},reset:function(){q=!1,ce=null,Ve=null,te=null,Te=!1}}}function i(){let q=!1,Te=null,ce=null,Ve=null,te=null,J=null,ue=null,Le=null,x=null;return{setTest:function(H){q||(H?qe(s.STENCIL_TEST):nt(s.STENCIL_TEST))},setMask:function(H){Te!==H&&!q&&(s.stencilMask(H),Te=H)},setFunc:function(H,$,U){(ce!==H||Ve!==$||te!==U)&&(s.stencilFunc(H,$,U),ce=H,Ve=$,te=U)},setOp:function(H,$,U){(J!==H||ue!==$||Le!==U)&&(s.stencilOp(H,$,U),J=H,ue=$,Le=U)},setLocked:function(H){q=H},setClear:function(H){x!==H&&(s.clearStencil(H),x=H)},reset:function(){q=!1,Te=null,ce=null,Ve=null,te=null,J=null,ue=null,Le=null,x=null}}}const r=new t,o=new n,a=new i;let l={};const c=new WeakMap;let u={},f={},d={},h=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,S=null,P=null,C=null,M=null,w=new vt(0,0,0),k=0,F=!1,K=null,ne=null,ee=null,I=null,se=null;const oe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,Me=0;const re=s.getParameter(s.VERSION);re.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(re)[1]),Q=Me>=1):re.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),Q=Me>=2);let X=null,ve={};const ze=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),ye=new gn().fromArray(ze),He=new gn().fromArray(lt);function je(q,Te,ce,Ve){const te=new Uint8Array(4),J=s.createTexture();s.bindTexture(q,J),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ue=0;ue<ce;ue++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Te,0,s.RGBA,1,1,Ve,0,s.RGBA,s.UNSIGNED_BYTE,te):s.texImage2D(Te+ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,te);return J}const ht={};ht[s.TEXTURE_2D]=je(s.TEXTURE_2D,s.TEXTURE_2D,1),ht[s.TEXTURE_CUBE_MAP]=je(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[s.TEXTURE_2D_ARRAY]=je(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ht[s.TEXTURE_3D]=je(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),qe(s.DEPTH_TEST),o.setFunc(So),rt(!1),Be(mh),qe(s.CULL_FACE),Ke(Bs);function qe(q){u[q]!==!0&&(s.enable(q),u[q]=!0)}function nt(q){u[q]!==!1&&(s.disable(q),u[q]=!1)}function zt(q,Te){return d[q]!==Te?(s.bindFramebuffer(q,Te),d[q]=Te,q===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Te),q===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Te),!0):!1}function mt(q,Te){let ce=p,Ve=!1;if(q){ce=h.get(Te),ce===void 0&&(ce=[],h.set(Te,ce));const te=q.textures;if(ce.length!==te.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let J=0,ue=te.length;J<ue;J++)ce[J]=s.COLOR_ATTACHMENT0+J;ce.length=te.length,Ve=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,Ve=!0);Ve&&s.drawBuffers(ce)}function Mt(q){return v!==q?(s.useProgram(q),v=q,!0):!1}const wt={[pr]:s.FUNC_ADD,[Jp]:s.FUNC_SUBTRACT,[$p]:s.FUNC_REVERSE_SUBTRACT};wt[jp]=s.MIN,wt[Qp]=s.MAX;const Ce={[e0]:s.ZERO,[t0]:s.ONE,[n0]:s.SRC_COLOR,[md]:s.SRC_ALPHA,[l0]:s.SRC_ALPHA_SATURATE,[o0]:s.DST_COLOR,[s0]:s.DST_ALPHA,[i0]:s.ONE_MINUS_SRC_COLOR,[gd]:s.ONE_MINUS_SRC_ALPHA,[a0]:s.ONE_MINUS_DST_COLOR,[r0]:s.ONE_MINUS_DST_ALPHA,[c0]:s.CONSTANT_COLOR,[u0]:s.ONE_MINUS_CONSTANT_COLOR,[h0]:s.CONSTANT_ALPHA,[f0]:s.ONE_MINUS_CONSTANT_ALPHA};function Ke(q,Te,ce,Ve,te,J,ue,Le,x,H){if(q===Bs){m===!0&&(nt(s.BLEND),m=!1);return}if(m===!1&&(qe(s.BLEND),m=!0),q!==Zp){if(q!==g||H!==F){if((y!==pr||P!==pr)&&(s.blendEquation(s.FUNC_ADD),y=pr,P=pr),H)switch(q){case vr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFunc(s.ONE,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _h:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ft("WebGLState: Invalid blending: ",q);break}else switch(q){case vr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gh:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",q);break}T=null,S=null,C=null,M=null,w.set(0,0,0),k=0,g=q,F=H}return}te=te||Te,J=J||ce,ue=ue||Ve,(Te!==y||te!==P)&&(s.blendEquationSeparate(wt[Te],wt[te]),y=Te,P=te),(ce!==T||Ve!==S||J!==C||ue!==M)&&(s.blendFuncSeparate(Ce[ce],Ce[Ve],Ce[J],Ce[ue]),T=ce,S=Ve,C=J,M=ue),(Le.equals(w)===!1||x!==k)&&(s.blendColor(Le.r,Le.g,Le.b,x),w.copy(Le),k=x),g=q,F=!1}function Ze(q,Te){q.side===wn?nt(s.CULL_FACE):qe(s.CULL_FACE);let ce=q.side===Qn;Te&&(ce=!ce),rt(ce),q.blending===vr&&q.transparent===!1?Ke(Bs):Ke(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);const Ve=q.stencilWrite;a.setTest(Ve),Ve&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ke(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?qe(s.SAMPLE_ALPHA_TO_COVERAGE):nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function rt(q){K!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),K=q)}function Be(q){q!==Yp?(qe(s.CULL_FACE),q!==ne&&(q===mh?s.cullFace(s.BACK):q===qp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):nt(s.CULL_FACE),ne=q}function Ct(q){q!==ee&&(Q&&s.lineWidth(q),ee=q)}function ke(q,Te,ce){q?(qe(s.POLYGON_OFFSET_FILL),(I!==Te||se!==ce)&&(I=Te,se=ce,o.getReversed()&&(Te=-Te,ce=-ce),s.polygonOffset(Te,ce))):nt(s.POLYGON_OFFSET_FILL)}function Ot(q){q?qe(s.SCISSOR_TEST):nt(s.SCISSOR_TEST)}function et(q){q===void 0&&(q=s.TEXTURE0+oe-1),X!==q&&(s.activeTexture(q),X=q)}function Et(q,Te,ce){ce===void 0&&(X===null?ce=s.TEXTURE0+oe-1:ce=X);let Ve=ve[ce];Ve===void 0&&(Ve={type:void 0,texture:void 0},ve[ce]=Ve),(Ve.type!==q||Ve.texture!==Te)&&(X!==ce&&(s.activeTexture(ce),X=ce),s.bindTexture(q,Te||ht[q]),Ve.type=q,Ve.texture=Te)}function O(){const q=ve[X];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Je(){try{s.compressedTexImage2D(...arguments)}catch(q){Ft("WebGLState:",q)}}function Ge(){try{s.compressedTexImage3D(...arguments)}catch(q){Ft("WebGLState:",q)}}function ge(){try{s.texSubImage2D(...arguments)}catch(q){Ft("WebGLState:",q)}}function be(){try{s.texSubImage3D(...arguments)}catch(q){Ft("WebGLState:",q)}}function st(){try{s.compressedTexSubImage2D(...arguments)}catch(q){Ft("WebGLState:",q)}}function _e(){try{s.compressedTexSubImage3D(...arguments)}catch(q){Ft("WebGLState:",q)}}function Ye(){try{s.texStorage2D(...arguments)}catch(q){Ft("WebGLState:",q)}}function R(){try{s.texStorage3D(...arguments)}catch(q){Ft("WebGLState:",q)}}function b(){try{s.texImage2D(...arguments)}catch(q){Ft("WebGLState:",q)}}function z(){try{s.texImage3D(...arguments)}catch(q){Ft("WebGLState:",q)}}function we(q){return f[q]!==void 0?f[q]:s.getParameter(q)}function ie(q,Te){f[q]!==Te&&(s.pixelStorei(q,Te),f[q]=Te)}function me(q){ye.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),ye.copy(q))}function Ae(q){He.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),He.copy(q))}function fe(q,Te){let ce=c.get(Te);ce===void 0&&(ce=new WeakMap,c.set(Te,ce));let Ve=ce.get(q);Ve===void 0&&(Ve=s.getUniformBlockIndex(Te,q.name),s.uniformBlockBinding(Te,Ve,Ve),ce.set(q,Ve))}function Se(q,Te,ce){const te=c.get(Te).get(q);l[te]!==ce&&(s.bindBufferBase(s.UNIFORM_BUFFER,te,ce),l[te]=ce)}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,ve={},d={},l={},h=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,S=null,P=null,C=null,M=null,w=new vt(0,0,0),k=0,F=!1,K=null,ne=null,ee=null,I=null,se=null,ye.set(0,0,s.canvas.width,s.canvas.height),He.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:qe,disable:nt,bindFramebuffer:zt,drawBuffers:mt,useProgram:Mt,setBlending:Ke,setMaterial:Ze,setFlipSided:rt,setCullFace:Be,setLineWidth:Ct,setPolygonOffset:ke,setScissorTest:Ot,activeTexture:et,bindTexture:Et,unbindTexture:O,compressedTexImage2D:Je,compressedTexImage3D:Ge,texImage2D:b,texImage3D:z,pixelStorei:ie,getParameter:we,updateUBOMapping:fe,uniformBlockBinding:Se,texStorage2D:Ye,texStorage3D:R,texSubImage2D:ge,texSubImage3D:be,compressedTexSubImage2D:st,compressedTexSubImage3D:_e,scissor:me,viewport:Ae,reset:Fe}}function wy(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,f=new Set;let d;const h=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return m?new OffscreenCanvas(R,b):Co("canvas")}function y(R,b,z){let we=1;const ie=Ye(R);if((ie.width>z||ie.height>z)&&(we=z/Math.max(ie.width,ie.height)),we<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const me=Math.floor(we*ie.width),Ae=Math.floor(we*ie.height);d===void 0&&(d=g(me,Ae));const fe=b?g(me,Ae):d;return fe.width=me,fe.height=Ae,fe.getContext("2d").drawImage(R,0,0,me,Ae),Pt("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+me+"x"+Ae+")."),fe}else return"data"in R&&Pt("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function T(R){return R.generateMipmaps}function S(R){s.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(R,b,z,we,ie,me=!1){if(R!==null){if(s[R]!==void 0)return s[R];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ae;we&&(Ae=e.get("EXT_texture_norm16"),Ae||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=b;if(b===s.RED&&(z===s.FLOAT&&(fe=s.R32F),z===s.HALF_FLOAT&&(fe=s.R16F),z===s.UNSIGNED_BYTE&&(fe=s.R8),z===s.UNSIGNED_SHORT&&Ae&&(fe=Ae.R16_EXT),z===s.SHORT&&Ae&&(fe=Ae.R16_SNORM_EXT)),b===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(fe=s.R8UI),z===s.UNSIGNED_SHORT&&(fe=s.R16UI),z===s.UNSIGNED_INT&&(fe=s.R32UI),z===s.BYTE&&(fe=s.R8I),z===s.SHORT&&(fe=s.R16I),z===s.INT&&(fe=s.R32I)),b===s.RG&&(z===s.FLOAT&&(fe=s.RG32F),z===s.HALF_FLOAT&&(fe=s.RG16F),z===s.UNSIGNED_BYTE&&(fe=s.RG8),z===s.UNSIGNED_SHORT&&Ae&&(fe=Ae.RG16_EXT),z===s.SHORT&&Ae&&(fe=Ae.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(fe=s.RG8UI),z===s.UNSIGNED_SHORT&&(fe=s.RG16UI),z===s.UNSIGNED_INT&&(fe=s.RG32UI),z===s.BYTE&&(fe=s.RG8I),z===s.SHORT&&(fe=s.RG16I),z===s.INT&&(fe=s.RG32I)),b===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),z===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),z===s.UNSIGNED_INT&&(fe=s.RGB32UI),z===s.BYTE&&(fe=s.RGB8I),z===s.SHORT&&(fe=s.RGB16I),z===s.INT&&(fe=s.RGB32I)),b===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),z===s.UNSIGNED_INT&&(fe=s.RGBA32UI),z===s.BYTE&&(fe=s.RGBA8I),z===s.SHORT&&(fe=s.RGBA16I),z===s.INT&&(fe=s.RGBA32I)),b===s.RGB&&(z===s.UNSIGNED_SHORT&&Ae&&(fe=Ae.RGB16_EXT),z===s.SHORT&&Ae&&(fe=Ae.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(fe=s.R11F_G11F_B10F)),b===s.RGBA){const Se=me?Ga:sn.getTransfer(ie);z===s.FLOAT&&(fe=s.RGBA32F),z===s.HALF_FLOAT&&(fe=s.RGBA16F),z===s.UNSIGNED_BYTE&&(fe=Se===dn?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&Ae&&(fe=Ae.RGBA16_EXT),z===s.SHORT&&Ae&&(fe=Ae.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function M(R,b){let z;return R?b===null||b===Ii||b===wr?z=s.DEPTH24_STENCIL8:b===Si?z=s.DEPTH32F_STENCIL8:b===wo&&(z=s.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ii||b===wr?z=s.DEPTH_COMPONENT24:b===Si?z=s.DEPTH_COMPONENT32F:b===wo&&(z=s.DEPTH_COMPONENT16),z}function w(R,b){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bn&&R.minFilter!==Vn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function k(R){const b=new WeakRef(R);n.get(R).__ref=b,p.add(b),v.register(R,b,b)}function F(R){const b=n.get(R).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function K(R){ee(R.target)}function ne(R){I(R.target)}function ee(R){R.removeEventListener("dispose",K),F(R),oe(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function I(R){R.removeEventListener("dispose",ne),F(R),Me(R)}function se(){for(const R of p){const b=R.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):ee(b))}p.clear(),f.clear()}function oe(R){const b=n.get(R);if(b.__webglInit===void 0)return;const z=R.source,we=h.get(z);if(we){const ie=we[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&Q(R),Object.keys(we).length===0&&h.delete(z)}n.remove(R)}function Q(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const z=R.source,we=h.get(z);delete we[b.__cacheKey],o.memory.textures--}function Me(R){const b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&ee(z),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let me=0;me<b.__webglFramebuffer[ie].length;me++)s.deleteFramebuffer(b.__webglFramebuffer[ie][me]);else s.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)s.deleteFramebuffer(b.__webglFramebuffer[ie]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const we=R.textures;for(let ie=0,me=we.length;ie<me;ie++){const Ae=n.get(we[ie]);Ae.__webglTexture&&(s.deleteTexture(Ae.__webglTexture),o.memory.textures--),n.remove(we[ie])}n.remove(R)}let re=0;function X(){re=0}function ve(){return re}function ze(R){re=R}function lt(){const R=re;return R>=i.maxTextures&&Pt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),re+=1,R}function ye(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function He(R,b){const z=n.get(R);if(R.isVideoTexture&&st(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const we=R.image;if(we===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+b)}function je(R,b){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ze(z,R,b);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+b)}function ht(R,b){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ze(z,R,b);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+b)}function qe(R,b){const z=n.get(R);if(R.version>0&&z.__version!==R.version){rt(z,R,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+b)}const nt={[bi]:s.REPEAT,[ri]:s.CLAMP_TO_EDGE,[Fa]:s.MIRRORED_REPEAT},zt={[Bn]:s.NEAREST,[vd]:s.NEAREST_MIPMAP_NEAREST,[ro]:s.NEAREST_MIPMAP_LINEAR,[Vn]:s.LINEAR,[Ea]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},mt={[w0]:s.NEVER,[Cd]:s.ALWAYS,[T0]:s.LESS,[Ad]:s.LEQUAL,[E0]:s.EQUAL,[Rd]:s.GEQUAL,[A0]:s.GREATER,[R0]:s.NOTEQUAL};function Mt(R,b){if(b.type===Si&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Vn||b.magFilter===Ea||b.magFilter===ro||b.magFilter===Wi||b.minFilter===Vn||b.minFilter===Ea||b.minFilter===ro||b.minFilter===Wi)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,nt[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,nt[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,nt[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,zt[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,zt[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,mt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Bn||b.minFilter!==ro&&b.minFilter!==Wi||b.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function wt(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",K),k(b));const we=b.source;let ie=h.get(we);ie===void 0&&(ie={},h.set(we,ie));const me=ye(b);if(me!==R.__cacheKey){ie[me]===void 0&&(ie[me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ie[me].usedTimes++;const Ae=ie[R.__cacheKey];Ae!==void 0&&(ie[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&Q(b)),R.__cacheKey=me,R.__webglTexture=ie[me].texture}return z}function Ce(R,b,z){return Math.floor(Math.floor(R/z)/b)}function Ke(R,b,z,we){const me=R.updateRanges;if(me.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,z,we,b.data);else{me.sort((q,Te)=>q.start-Te.start);let Ae=0;for(let q=1;q<me.length;q++){const Te=me[Ae],ce=me[q],Ve=Te.start+Te.count,te=Ce(ce.start,b.width,4),J=Ce(Te.start,b.width,4);ce.start<=Ve+1&&te===J&&Ce(ce.start+ce.count-1,b.width,4)===te?Te.count=Math.max(Te.count,ce.start+ce.count-Te.start):(++Ae,me[Ae]=ce)}me.length=Ae+1;const fe=t.getParameter(s.UNPACK_ROW_LENGTH),Se=t.getParameter(s.UNPACK_SKIP_PIXELS),Fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let q=0,Te=me.length;q<Te;q++){const ce=me[q],Ve=Math.floor(ce.start/4),te=Math.ceil(ce.count/4),J=Ve%b.width,ue=Math.floor(Ve/b.width),Le=te,x=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,J),t.pixelStorei(s.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(s.TEXTURE_2D,0,J,ue,Le,x,z,we,b.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,fe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(s.UNPACK_SKIP_ROWS,Fe)}}function Ze(R,b,z){let we=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(we=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(we=s.TEXTURE_3D);const ie=wt(R,b),me=b.source;t.bindTexture(we,R.__webglTexture,s.TEXTURE0+z);const Ae=n.get(me);if(me.version!==Ae.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const x=sn.getPrimaries(sn.workingColorSpace),H=b.colorSpace===ls?null:sn.getPrimaries(b.colorSpace),$=b.colorSpace===ls||x===H?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let Se=y(b.image,!1,i.maxTextureSize);Se=_e(b,Se);const Fe=r.convert(b.format,b.colorSpace),q=r.convert(b.type);let Te=C(b.internalFormat,Fe,q,b.normalized,b.colorSpace,b.isVideoTexture);Mt(we,b);let ce;const Ve=b.mipmaps,te=b.isVideoTexture!==!0,J=Ae.__version===void 0||ie===!0,ue=me.dataReady,Le=w(b,Se);if(b.isDepthTexture)Te=M(b.format===Ts,b.type),J&&(te?t.texStorage2D(s.TEXTURE_2D,1,Te,Se.width,Se.height):t.texImage2D(s.TEXTURE_2D,0,Te,Se.width,Se.height,0,Fe,q,null));else if(b.isDataTexture)if(Ve.length>0){te&&J&&t.texStorage2D(s.TEXTURE_2D,Le,Te,Ve[0].width,Ve[0].height);for(let x=0,H=Ve.length;x<H;x++)ce=Ve[x],te?ue&&t.texSubImage2D(s.TEXTURE_2D,x,0,0,ce.width,ce.height,Fe,q,ce.data):t.texImage2D(s.TEXTURE_2D,x,Te,ce.width,ce.height,0,Fe,q,ce.data);b.generateMipmaps=!1}else te?(J&&t.texStorage2D(s.TEXTURE_2D,Le,Te,Se.width,Se.height),ue&&Ke(b,Se,Fe,q)):t.texImage2D(s.TEXTURE_2D,0,Te,Se.width,Se.height,0,Fe,q,Se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){te&&J&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,Te,Ve[0].width,Ve[0].height,Se.depth);for(let x=0,H=Ve.length;x<H;x++)if(ce=Ve[x],b.format!==Pi)if(Fe!==null)if(te){if(ue)if(b.layerUpdates.size>0){const $=yf(ce.width,ce.height,b.format,b.type);for(const U of b.layerUpdates){const ae=ce.data.subarray(U*$/ce.data.BYTES_PER_ELEMENT,(U+1)*$/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,x,0,0,U,ce.width,ce.height,1,Fe,ae)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,x,0,0,0,ce.width,ce.height,Se.depth,Fe,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,x,Te,ce.width,ce.height,Se.depth,0,ce.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,x,0,0,0,ce.width,ce.height,Se.depth,Fe,q,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,x,Te,ce.width,ce.height,Se.depth,0,Fe,q,ce.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{te&&J&&t.texStorage2D(s.TEXTURE_2D,Le,Te,Ve[0].width,Ve[0].height);for(let x=0,H=Ve.length;x<H;x++)ce=Ve[x],b.format!==Pi?Fe!==null?te?ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,x,0,0,ce.width,ce.height,Fe,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,x,Te,ce.width,ce.height,0,ce.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?ue&&t.texSubImage2D(s.TEXTURE_2D,x,0,0,ce.width,ce.height,Fe,q,ce.data):t.texImage2D(s.TEXTURE_2D,x,Te,ce.width,ce.height,0,Fe,q,ce.data)}else if(b.isDataArrayTexture)if(te){if(J&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,Te,Se.width,Se.height,Se.depth),ue)if(b.layerUpdates.size>0){const x=yf(Se.width,Se.height,b.format,b.type);for(const H of b.layerUpdates){const $=Se.data.subarray(H*x/Se.data.BYTES_PER_ELEMENT,(H+1)*x/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,H,Se.width,Se.height,1,Fe,q,$)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Fe,q,Se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Te,Se.width,Se.height,Se.depth,0,Fe,q,Se.data);else if(b.isData3DTexture)te?(J&&t.texStorage3D(s.TEXTURE_3D,Le,Te,Se.width,Se.height,Se.depth),ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Fe,q,Se.data)):t.texImage3D(s.TEXTURE_3D,0,Te,Se.width,Se.height,Se.depth,0,Fe,q,Se.data);else if(b.isFramebufferTexture){if(J)if(te)t.texStorage2D(s.TEXTURE_2D,Le,Te,Se.width,Se.height);else{let x=Se.width,H=Se.height;for(let $=0;$<Le;$++)t.texImage2D(s.TEXTURE_2D,$,Te,x,H,0,Fe,q,null),x>>=1,H>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const x=s.canvas;if(x.hasAttribute("layoutsubtree")||x.setAttribute("layoutsubtree","true"),Se.parentNode!==x){x.appendChild(Se),f.add(b),x.onpaint=H=>{const $=H.changedElements;for(const U of f)$.includes(U.image)&&(U.needsUpdate=!0)},x.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Se);else{const $=s.RGBA,U=s.RGBA,ae=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,$,U,ae,Se)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ve.length>0){if(te&&J){const x=Ye(Ve[0]);t.texStorage2D(s.TEXTURE_2D,Le,Te,x.width,x.height)}for(let x=0,H=Ve.length;x<H;x++)ce=Ve[x],te?ue&&t.texSubImage2D(s.TEXTURE_2D,x,0,0,Fe,q,ce):t.texImage2D(s.TEXTURE_2D,x,Te,Fe,q,ce);b.generateMipmaps=!1}else if(te){if(J){const x=Ye(Se);t.texStorage2D(s.TEXTURE_2D,Le,Te,x.width,x.height)}ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Fe,q,Se)}else t.texImage2D(s.TEXTURE_2D,0,Te,Fe,q,Se);T(b)&&b.mipmapsAutoUpdate===!0&&S(we),Ae.__version=me.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function rt(R,b,z){if(b.image.length!==6)return;const we=wt(R,b),ie=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const me=n.get(ie);if(ie.version!==me.__version||we===!0){t.activeTexture(s.TEXTURE0+z);const Ae=sn.getPrimaries(sn.workingColorSpace),fe=b.colorSpace===ls?null:sn.getPrimaries(b.colorSpace),Se=b.colorSpace===ls||Ae===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Fe=b.isCompressedTexture||b.image[0].isCompressedTexture,q=b.image[0]&&b.image[0].isDataTexture,Te=[];for(let U=0;U<6;U++)!Fe&&!q?Te[U]=y(b.image[U],!0,i.maxCubemapSize):Te[U]=q?b.image[U].image:b.image[U],Te[U]=_e(b,Te[U]);const ce=Te[0],Ve=r.convert(b.format,b.colorSpace),te=r.convert(b.type);let J=C(b.internalFormat,Ve,te,b.normalized,b.colorSpace);const ue=b.isVideoTexture!==!0,Le=me.__version===void 0||we===!0,x=ie.dataReady;let H=w(b,ce);Mt(s.TEXTURE_CUBE_MAP,b);let $;if(b.isDepthTexture){if(J=M(b.format===Ts,b.type),Le)if(ue)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,J,ce.width,ce.height);else for(let U=0;U<6;U++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,J,ce.width,ce.height,0,Ve,te,null)}else if(Fe){ue&&Le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,H,J,ce.width,ce.height);for(let U=0;U<6;U++){$=Te[U].mipmaps;for(let ae=0;ae<$.length;ae++){const le=$[ae];b.format!==Pi?Ve!==null?ue?x&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae,0,0,le.width,le.height,Ve,le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae,J,le.width,le.height,0,le.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?x&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae,0,0,le.width,le.height,Ve,te,le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae,J,le.width,le.height,0,Ve,te,le.data)}}}else{if($=b.mipmaps,ue&&Le){$.length>0&&H++;const U=Ye(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,H,J,U.width,U.height)}for(let U=0;U<6;U++)if(q){ue?x&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Te[U].width,Te[U].height,Ve,te,Te[U].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,J,Te[U].width,Te[U].height,0,Ve,te,Te[U].data);for(let ae=0;ae<$.length;ae++){const $e=$[ae].image[U].image;ue?x&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae+1,0,0,$e.width,$e.height,Ve,te,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae+1,J,$e.width,$e.height,0,Ve,te,$e.data)}}else{ue?x&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Ve,te,Te[U]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,J,Ve,te,Te[U]);for(let ae=0;ae<$.length;ae++){const le=$[ae];ue?x&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae+1,0,0,Ve,te,le.image[U]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,ae+1,J,Ve,te,le.image[U])}}}T(b)&&b.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),me.__version=ie.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Be(R,b,z,we,ie,me){const Ae=r.convert(z.format,z.colorSpace),fe=r.convert(z.type),Se=C(z.internalFormat,Ae,fe,z.normalized,z.colorSpace),Fe=n.get(b),q=n.get(z);if(q.__renderTarget=b,!Fe.__hasExternalTextures){const Te=Math.max(1,b.width>>me),ce=Math.max(1,b.height>>me);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,me,Se,Te,ce,b.depth,0,Ae,fe,null):t.texImage2D(ie,me,Se,Te,ce,0,Ae,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),be(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,ie,q.__webglTexture,0,ge(b)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,we,ie,q.__webglTexture,me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(R,b,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const we=b.depthTexture,ie=we&&we.isDepthTexture?we.type:null,me=M(b.stencilBuffer,ie),Ae=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(b),me,b.width,b.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(b),me,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,me,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,R)}else{const we=b.textures;for(let ie=0;ie<we.length;ie++){const me=we[ie],Ae=r.convert(me.format,me.colorSpace),fe=r.convert(me.type),Se=C(me.internalFormat,Ae,fe,me.normalized,me.colorSpace);be(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(b),Se,b.width,b.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(b),Se,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Se,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(R,b,z){const we=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(b.depthTexture);ie.__renderTarget=b;const me=we?b.depthTexture.image[0]:b.depthTexture.image;(!ie.__webglTexture||me.width!==b.width||me.height!==b.height)&&(me.width=b.width,me.height=b.height,b.depthTexture.needsUpdate=!0),we?qe(b.depthTexture,0):He(b.depthTexture,0);const Ae=ie.__webglTexture,fe=ge(b),Se=we?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,Fe=b.depthTexture.format===Ts?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===As)be(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Fe,Se,Ae,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Fe,Se,Ae,0);else if(b.depthTexture.format===Ts)be(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Fe,Se,Ae,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Fe,Se,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(R){const b=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const we=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),we){const ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,we.removeEventListener("dispose",ie)};we.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=we}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let we=0;we<6;we++)ke(b.__webglFramebuffer[we],R,we);else R.texture.mipmaps.length>0?ke(b.__webglFramebuffer[0],R,0):ke(b.__webglFramebuffer,R,0);else if(z){b.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[we]),b.__webglDepthbuffer[we]===void 0)b.__webglDepthbuffer[we]=s.createRenderbuffer(),Ct(b.__webglDepthbuffer[we],R,!1);else{const ie=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer[we];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ct(b.__webglDepthbuffer,R,!1);else{const ie=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function et(R,b,z){const we=n.get(R);b!==void 0&&Be(we.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Ot(R)}function Et(R){const b=R.texture,z=n.get(R),we=n.get(b);R.addEventListener("dispose",ne),k(R);const ie=R.textures,me=R.isWebGLCubeRenderTarget===!0,Ae=ie.length>1;if(Ae||(we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture()),we.__version=b.version,o.memory.textures++),me){z.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(b.mipmaps.length>0){z.__webglFramebuffer[fe]=[];for(let Se=0;Se<b.mipmaps.length;Se++)z.__webglFramebuffer[fe][Se]=s.createFramebuffer()}else z.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let fe=0;fe<b.mipmaps.length;fe++)z.__webglFramebuffer[fe]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let fe=0,Se=ie.length;fe<Se;fe++){const Fe=n.get(ie[fe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&be(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const Se=ie[fe];z.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[fe]);const Fe=r.convert(Se.format,Se.colorSpace),q=r.convert(Se.type),Te=C(Se.internalFormat,Fe,q,Se.normalized,Se.colorSpace,R.isXRRenderTarget===!0),ce=ge(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,Te,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,z.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ct(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){t.bindTexture(s.TEXTURE_CUBE_MAP,we.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,b);for(let fe=0;fe<6;fe++)if(b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)Be(z.__webglFramebuffer[fe][Se],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se);else Be(z.__webglFramebuffer[fe],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);T(b)?S(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let fe=0,Se=ie.length;fe<Se;fe++){const Fe=ie[fe],q=n.get(Fe);let Te=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Te=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,q.__webglTexture),Mt(Te,Fe),Be(z.__webglFramebuffer,R,Fe,s.COLOR_ATTACHMENT0+fe,Te,0),T(Fe)&&S(Te)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,we.__webglTexture),Mt(fe,b),b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)Be(z.__webglFramebuffer[Se],R,b,s.COLOR_ATTACHMENT0,fe,Se);else Be(z.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,fe,0);T(b)?S(fe):b.mipmaps.length>0&&s.texParameteri(fe,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ot(R)}function O(R){const b=R.textures;for(let z=0,we=b.length;z<we;z++){const ie=b[z];if(T(ie)&&ie.mipmapsAutoUpdate===!0){const me=P(R),Ae=n.get(ie).__webglTexture;t.bindTexture(me,Ae),S(me),t.unbindTexture()}}}const Je=[];function Ge(R){if(R.samples>0){if(be(R)===!1){const b=R.textures,z=R.width,we=R.height;let ie=s.COLOR_BUFFER_BIT;const me=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=n.get(R),fe=b.length>1;if(fe)for(let Fe=0;Fe<b.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Fe=0;Fe<b.length;Fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Fe]);const q=n.get(b[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,q,0)}s.blitFramebuffer(0,0,z,we,0,0,z,we,ie,s.NEAREST),l===!0&&(Je.length=0,Je.push(s.COLOR_ATTACHMENT0+Fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Je.push(me),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Fe=0;Fe<b.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Fe]);const q=n.get(b[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,q,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ge(R){return Math.min(i.maxSamples,R.samples)}function be(R){const b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function st(R){const b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function _e(R,b){const z=R.colorSpace,we=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==mi&&z!==ls&&(sn.getTransfer(z)===dn?(we!==Pi||ie!==di)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",z)),b}function Ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=X,this.getTextureUnits=ve,this.setTextureUnits=ze,this.setTexture2D=He,this.setTexture2DArray=je,this.setTexture3D=ht,this.setTextureCube=qe,this.rebindTextures=et,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=be,this.dispose=se}function Ty(s,e){function t(n,i=ls){let r;const o=sn.getTransfer(i);if(n===di)return s.UNSIGNED_BYTE;if(n===wu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Sd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===bd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Md)return s.BYTE;if(n===yd)return s.SHORT;if(n===wo)return s.UNSIGNED_SHORT;if(n===bu)return s.INT;if(n===Ii)return s.UNSIGNED_INT;if(n===Si)return s.FLOAT;if(n===ei)return s.HALF_FLOAT;if(n===wd)return s.ALPHA;if(n===Td)return s.RGB;if(n===Pi)return s.RGBA;if(n===As)return s.DEPTH_COMPONENT;if(n===Ts)return s.DEPTH_STENCIL;if(n===sl)return s.RED;if(n===Eu)return s.RED_INTEGER;if(n===zs)return s.RG;if(n===Au)return s.RG_INTEGER;if(n===Ru)return s.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(o===dn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===Sc||n===bc||n===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Ba||n===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===Ec)return o===dn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rc)return r.COMPRESSED_R11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lc||n===Dc||n===Ic||n===Nc||n===Uc||n===Oc||n===Fc||n===Bc||n===zc||n===kc||n===Gc||n===Hc||n===Vc||n===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===Yc||n===qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xc)return o===dn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===Zc||n===za||n===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`;class Ry{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Wd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new oi({vertexShader:Ey,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cy extends ms{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null;const v=typeof XRWebGLBinding<"u",m=new Ry,g={},y=t.getContextAttributes();let T=null,S=null;const P=[],C=[],M=new Ne;let w=null,k=null;const F=new ci;F.viewport=new gn;const K=new ci;K.viewport=new gn;const ne=[F,K],ee=new Eg;let I=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ye){let He=P[ye];return He===void 0&&(He=new Al,P[ye]=He),He.getTargetRaySpace()},this.getControllerGrip=function(ye){let He=P[ye];return He===void 0&&(He=new Al,P[ye]=He),He.getGripSpace()},this.getHand=function(ye){let He=P[ye];return He===void 0&&(He=new Al,P[ye]=He),He.getHandSpace()};function oe(ye){const He=C.indexOf(ye.inputSource);if(He===-1)return;const je=P[He];je!==void 0&&(je.update(ye.inputSource,ye.frame,c||o),je.dispatchEvent({type:ye.type,data:ye.inputSource}))}function Q(){i.removeEventListener("select",oe),i.removeEventListener("selectstart",oe),i.removeEventListener("selectend",oe),i.removeEventListener("squeeze",oe),i.removeEventListener("squeezestart",oe),i.removeEventListener("squeezeend",oe),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",Me);for(let ye=0;ye<P.length;ye++){const He=C[ye];He!==null&&(C[ye]=null,P[ye].disconnect(He))}I=null,se=null,m.reset();for(const ye in g)delete g[ye];if(e.setRenderTarget(T),h=null,d=null,f=null,i=null,S=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),k!==null){const ye=k.camera;ye.fov=k.fov,ye.zoom=k.zoom,ye.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ye){r=ye,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ye){a=ye,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ye){c=ye},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ye){if(i=ye,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",oe),i.addEventListener("selectstart",oe),i.addEventListener("selectend",oe),i.addEventListener("squeeze",oe),i.addEventListener("squeezestart",oe),i.addEventListener("squeezeend",oe),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",Me),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let je=null,ht=null,qe=null;y.depth&&(qe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,je=y.stencil?Ts:As,ht=y.stencil?wr:Ii);const nt={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(nt),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new ti(d.textureWidth,d.textureHeight,{format:Pi,type:di,depthTexture:new ks(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,je),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const je={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,je),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new ti(h.framebufferWidth,h.framebufferHeight,{format:Pi,type:di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Me(ye){for(let He=0;He<ye.removed.length;He++){const je=ye.removed[He],ht=C.indexOf(je);ht>=0&&(C[ht]=null,P[ht].disconnect(je))}for(let He=0;He<ye.added.length;He++){const je=ye.added[He];let ht=C.indexOf(je);if(ht===-1){for(let nt=0;nt<P.length;nt++)if(nt>=C.length){C.push(je),ht=nt;break}else if(C[nt]===null){C[nt]=je,ht=nt;break}if(ht===-1)break}const qe=P[ht];qe&&qe.connect(je)}}function re(ye,He){He===null?ye.matrixWorld.copy(ye.matrix):ye.matrixWorld.multiplyMatrices(He.matrixWorld,ye.matrix),ye.matrixWorldInverse.copy(ye.matrixWorld).invert()}this.updateCamera=function(ye){if(i===null)return;let He=ye.near,je=ye.far;m.texture!==null&&(m.depthNear>0&&(He=m.depthNear),m.depthFar>0&&(je=m.depthFar)),ee.near=K.near=F.near=He,ee.far=K.far=F.far=je,(I!==ee.near||se!==ee.far)&&(i.updateRenderState({depthNear:ee.near,depthFar:ee.far}),I=ee.near,se=ee.far),ee.layers.mask=ye.layers.mask|6,F.layers.mask=ee.layers.mask&-5,K.layers.mask=ee.layers.mask&-3;const ht=ye.parent,qe=ee.cameras;re(ee,ht);for(let nt=0;nt<qe.length;nt++)re(qe[nt],ht);ee.projectionMatrix.copy(F.projectionMatrix),ee.projectionMatrixInverse.copy(F.projectionMatrixInverse),k===null&&ye.isPerspectiveCamera&&(k={camera:ye,fov:ye.fov,zoom:ye.zoom}),X(ye,ee,ht)};function X(ye,He,je){je===null?ye.matrix.copy(He.matrixWorld):(ye.matrix.copy(je.matrixWorld),ye.matrix.invert(),ye.matrix.multiply(He.matrixWorld)),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.updateMatrixWorld(!0),ye.projectionMatrix.copy(He.projectionMatrix),ye.projectionMatrixInverse.copy(He.projectionMatrixInverse),ye.isPerspectiveCamera&&(ye.fov=Tr*2*Math.atan(1/ye.projectionMatrix.elements[5]),ye.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(ye){l=ye,d!==null&&(d.fixedFoveation=ye),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ye)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ee)},this.getCameraTexture=function(ye){return g[ye]};let ve=null;function ze(ye,He){if(u=He.getViewerPose(c||o),p=He,u!==null){const je=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let ht=!1;je.length!==ee.cameras.length&&(ee.cameras.length=0,ht=!0);for(let mt=0;mt<je.length;mt++){const Mt=je[mt];let wt=null;if(h!==null)wt=h.getViewport(Mt);else{const Ke=f.getViewSubImage(d,Mt);wt=Ke.viewport,mt===0&&(e.setRenderTargetTextures(S,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(S))}let Ce=ne[mt];Ce===void 0&&(Ce=new ci,Ce.layers.enable(mt),Ce.viewport=new gn,ne[mt]=Ce),Ce.matrix.fromArray(Mt.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Mt.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(wt.x,wt.y,wt.width,wt.height),mt===0&&(ee.matrix.copy(Ce.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),ht===!0&&ee.cameras.push(Ce)}const qe=i.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const mt=f.getDepthInformation(je[0]);mt&&mt.isValid&&mt.texture&&m.init(mt,i.renderState)}if(qe&&qe.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let mt=0;mt<je.length;mt++){const Mt=je[mt].camera;if(Mt){let wt=g[Mt];wt||(wt=new Wd,g[Mt]=wt);const Ce=f.getCameraImage(Mt);wt.sourceTexture=Ce}}}}for(let je=0;je<P.length;je++){const ht=C[je],qe=P[je];ht!==null&&qe!==void 0&&qe.update(ht,He,c||o)}ve&&ve(ye,He),He.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:He}),p=null}const lt=new hp;lt.setAnimationLoop(ze),this.setAnimationLoop=function(ye){ve=ye},this.dispose=function(){}}}const Py=new Dt,yp=new Wt;yp.set(-1,0,0,0,1,0,0,0,1);function Ly(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,tp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&h(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),T=y.envMap,S=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Dy(s,e,t,n){let i={},r={};function o(y,T){const S=T.program;n.uniformBlockBinding(y,S,i[y.id])}function a(y,T){let S=i[y.id];S===void 0&&(p(y),S=l(y),i[y.id]=S,y.addEventListener("dispose",m));const P=T.program;n.updateUBOMapping(y,P);const C=e.render.frame;r[y.id]!==C&&(c(y),r[y.id]=C)}function l(y){const T=s.createBuffer(),S=y.__size,P=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,S,P),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(y){const T=i[y.id],S=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let C=0,M=S.length;C<M;C++){const w=S[C];if(Array.isArray(w))for(let k=0,F=w.length;k<F;k++)u(w[k],C,k,P);else u(w,C,0,P)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,T,S,P){if(d(y,T,S,P)===!0){const C=y.__offset,M=y.value;if(Array.isArray(M)){let w=0;for(let k=0;k<M.length;k++){const F=M[k],K=v(F,!0);f(F,y.__data,w),w+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,y.__data)}}function f(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function d(y,T,S,P){const C=y.value,M=T+"_"+S;if(Array.isArray(C)){P[M]===void 0&&(P[M]=[]);const w=P[M];let k=!1;for(let F=0;F<C.length;F++)h(C[F],w,F)===!0&&(k=!0);return k}return h(C,P,M)}function h(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{const P=T[S];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function p(y){const T=y.uniforms;let S=0;const P=16;for(let M=0,w=T.length;M<w;M++){const k=Array.isArray(T[M])?T[M]:[T[M]];for(let F=0,K=k.length;F<K;F++){const ne=k[F],ee=Array.isArray(ne.value)?ne.value:[ne.value],I=Array.isArray(T[M])||Array.isArray(ne.value);let se=S;for(let Q=0,Me=ee.length;Q<Me;Q++){const re=ee[Q],X=v(re,I),ve=S%P,ze=ve%X.boundary,lt=ve+ze;S+=ze,lt!==0&&P-lt<X.storage&&(S+=P-lt),Q===0&&(se=S),S+=X.storage}const oe=ne.type==="int"?Int32Array:ne.type==="uint"?Uint32Array:Float32Array;ne.__data=new oe((S-se)/Float32Array.BYTES_PER_ELEMENT),ne.__offset=se}}const C=S%P;return C>0&&(S+=P-C),y.__size=S,y.__cache={},this}function v(y,T){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){const T=y.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function g(){for(const y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}const Iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function Ny(){return zi===null&&(zi=new ol(Iy,16,16,zs,ei),zi.name="DFG_LUT",zi.minFilter=Vn,zi.magFilter=Vn,zi.wrapS=ri,zi.wrapT=ri,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class Uy{constructor(e={}){const{canvas:t=L0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=di}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=h,m=new Set([Ru,Au,Eu]),g=new Set([di,Ii,wo,wr,wu,Tu]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let P=null,C=null;const M=[],w=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let K=!1,ne=null,ee=null,I=null,se=null;this._outputColorSpace=Nn;let oe=0,Q=0,Me=null,re=-1,X=null;const ve=new gn,ze=new gn;let lt=null;const ye=new vt(0);let He=0,je=t.width,ht=t.height,qe=1,nt=null,zt=null;const mt=new gn(0,0,je,ht),Mt=new gn(0,0,je,ht);let wt=!1;const Ce=new Lo,Ke=new Fu;let Ze=!1,rt=!1;const Be=new Dt,Ct=new G,ke=new gn,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function Et(){return Me===null?qe:1}let O=n;function Je(_,L){return t.getContext(_,L)}let Ge,ge,be,st,_e,Ye,R,b,z,we,ie,me,Ae,fe,Se,Fe,q,Te,ce,Ve,te,J,ue;try{const _={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gu}`),t.addEventListener("webglcontextlost",H,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",U,!1),O===null){const L="webgl2";if(O=Je(L,_),O===null)throw Je(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(_){throw t.removeEventListener("webglcontextlost",H,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",U,!1),Ft("WebGLRenderer: "+_.message),_}function Le(){Ge=new Bv(O),Ge.init(),te=new Ty(O,Ge),ge=new Av(O,Ge,e,te),be=new by(O,Ge),ge.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),ee=O.createFramebuffer(),I=O.createFramebuffer(),se=O.createFramebuffer(),st=new Gv(O),_e=new cy,Ye=new wy(O,Ge,be,_e,ge,te,st),R=new Fv(F),b=new Vg(O),J=new Tv(O,b),z=new zv(O,b,st,J),we=new Vv(O,z,b,J,st),Te=new Hv(O,ge,Ye),Se=new Rv(_e),ie=new ly(F,R,Ge,ge,J,Se),me=new Ly(F,_e),Ae=new hy,fe=new _y(Ge),q=new wv(F,R,be,we,p,l),Fe=new Sy(F,we,ge),ue=new Dy(O,st,ge,be),ce=new Ev(O,Ge,st),Ve=new kv(O,Ge,st),st.programs=ie.programs,F.capabilities=ge,F.extensions=Ge,F.properties=_e,F.renderLists=Ae,F.shadowMap=Fe,F.state=be,F.info=st}v!==di&&(k=new Xv(v,t.width,t.height,a,i,r));const x=new Cy(F,O);this.xr=x,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const _=Ge.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Ge.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return qe},this.setPixelRatio=function(_){_!==void 0&&(qe=_,this.setSize(je,ht,!1))},this.getSize=function(_){return _.set(je,ht)},this.setSize=function(_,L,V=!0){if(x.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}je=_,ht=L,t.width=Math.floor(_*qe),t.height=Math.floor(L*qe),V===!0&&(t.style.width=_+"px",t.style.height=L+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(je*qe,ht*qe).floor()},this.setDrawingBufferSize=function(_,L,V){je=_,ht=L,qe=V,t.width=Math.floor(_*V),t.height=Math.floor(L*V),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(v===di){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ve)},this.getViewport=function(_){return _.copy(mt)},this.setViewport=function(_,L,V,j){_.isVector4?mt.set(_.x,_.y,_.z,_.w):mt.set(_,L,V,j),be.viewport(ve.copy(mt).multiplyScalar(Et()).round())},this.getScissor=function(_){return _.copy(Mt)},this.setScissor=function(_,L,V,j){_.isVector4?Mt.set(_.x,_.y,_.z,_.w):Mt.set(_,L,V,j),be.scissor(ze.copy(Mt).multiplyScalar(Et()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(_){be.setScissorTest(wt=_)},this.setOpaqueSort=function(_){nt=_},this.setTransparentSort=function(_){zt=_},this.getClearColor=function(_){return _.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,V=!0){let j=0;if(_){let B=!1;if(Me!==null){const he=Me.texture.format;B=m.has(he)}if(B){const he=Me.texture.type,Pe=g.has(he),Ee=q.getClearColor(),Oe=q.getClearAlpha(),We=Ee.r,ut=Ee.g,_t=Ee.b;Pe?(y[0]=We,y[1]=ut,y[2]=_t,y[3]=Oe,O.clearBufferuiv(O.COLOR,0,y)):(T[0]=We,T[1]=ut,T[2]=_t,T[3]=Oe,O.clearBufferiv(O.COLOR,0,T))}else j|=O.COLOR_BUFFER_BIT}L&&(j|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),ne=_},this.dispose=function(){t.removeEventListener("webglcontextlost",H,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",U,!1),q.dispose(),Ae.dispose(),fe.dispose(),Ye.dispose(),_e.dispose(),R.dispose(),we.dispose(),z.dispose(),J.dispose(),ue.dispose(),ie.dispose(),x.dispose(),x.removeEventListener("sessionstart",at),x.removeEventListener("sessionend",Gt),dt.stop()};function H(_){_.preventDefault(),Ha("WebGLRenderer: Context Lost."),K=!0}function $(){Ha("WebGLRenderer: Context Restored."),K=!1;const _=st.autoReset,L=Fe.enabled,V=Fe.autoUpdate,j=Fe.needsUpdate,B=Fe.type;Le(),st.autoReset=_,Fe.enabled=L,Fe.autoUpdate=V,Fe.needsUpdate=j,Fe.type=B}function U(_){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ae(_){const L=_.target;L.removeEventListener("dispose",ae),le(L)}function le(_){$e(_),_e.remove(_)}function $e(_){const L=_e.get(_).programs;L!==void 0&&(L.forEach(function(V){ie.releaseProgram(V)}),_.isShaderMaterial&&ie.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,V,j,B,he){L===null&&(L=Ot);const Pe=B.isMesh&&B.matrixWorld.determinantAffine()<0,Ee=de(_,L,V,j,B);be.setMaterial(j,Pe);let Oe=V.index,We=1;if(j.wireframe===!0){if(Oe=z.getWireframeAttribute(V),Oe===void 0)return;We=2}const ut=V.drawRange,_t=V.attributes.position;let Xe=ut.start*We,Lt=(ut.start+ut.count)*We;he!==null&&(Xe=Math.max(Xe,he.start*We),Lt=Math.min(Lt,(he.start+he.count)*We)),Oe!==null?(Xe=Math.max(Xe,0),Lt=Math.min(Lt,Oe.count)):_t!=null&&(Xe=Math.max(Xe,0),Lt=Math.min(Lt,_t.count));const Yt=Lt-Xe;if(Yt<0||Yt===1/0)return;J.setup(B,j,Ee,V,Oe);let bt,Rt=ce;if(Oe!==null&&(bt=b.get(Oe),Rt=Ve,Rt.setIndex(bt)),B.isMesh)j.wireframe===!0?(be.setLineWidth(j.wireframeLinewidth*Et()),Rt.setMode(O.LINES)):Rt.setMode(O.TRIANGLES);else if(B.isLine){let Jt=j.linewidth;Jt===void 0&&(Jt=1),be.setLineWidth(Jt*Et()),B.isLineSegments?Rt.setMode(O.LINES):B.isLineLoop?Rt.setMode(O.LINE_LOOP):Rt.setMode(O.LINE_STRIP)}else B.isPoints?Rt.setMode(O.POINTS):B.isSprite&&Rt.setMode(O.TRIANGLES);if(B.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))Rt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Jt=B._multiDrawStarts,ct=B._multiDrawCounts,xn=B._multiDrawCount,qt=Oe?b.get(Oe).bytesPerElement:1,Pn=_e.get(j).currentProgram.getUniforms();for(let bn=0;bn<xn;bn++)Pn.setValue(O,"_gl_DrawID",bn),Rt.render(Jt[bn]/qt,ct[bn])}else if(B.isInstancedMesh)Rt.renderInstances(Xe,Yt,B.count);else if(V.isInstancedBufferGeometry){const Jt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ct=Math.min(V.instanceCount,Jt);Rt.renderInstances(Xe,Yt,ct)}else Rt.render(Xe,Yt)};function yt(_,L,V,j){ne!==null&&_.isNodeMaterial&&ne.setObject(j,_),Ze===!0&&Se.setState(_,V,!1),_.transparent===!0&&_.side===wn&&_.forceSinglePass===!1?(_.side=Qn,_.needsUpdate=!0,E(_,L,j),_.side=Es,_.needsUpdate=!0,E(_,L,j),_.side=wn):E(_,L,j)}this.compile=function(_,L,V=null){V===null&&(V=_),ne!==null&&ne.renderStart(_,L,V),C=fe.get(V),C.init(L),w.push(C),V.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(C.pushLight(B),B.castShadow&&C.pushShadow(B))}),_!==V&&_.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(C.pushLight(B),B.castShadow&&C.pushShadow(B))}),C.setupLights(),ne!==null&&ne.updateLights(C.state.lightsArray),rt=this.localClippingEnabled,Ze=Se.init(this.clippingPlanes,rt),Ze===!0&&Se.setGlobalState(this.clippingPlanes,L),ne!==null&&Fe.render(C.state.shadowsArray,V,L);const j=new Set;return _.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const he=B.material;if(he)if(Array.isArray(he))for(let Pe=0;Pe<he.length;Pe++){const Ee=he[Pe];yt(Ee,V,L,B),j.add(Ee)}else yt(he,V,L,B),j.add(he)}),C=w.pop(),ne!==null&&ne.renderEnd(),j},this.compileAsync=function(_,L,V=null){const j=this.compile(_,L,V);return new Promise(B=>{function he(){if(j.forEach(function(Pe){const Oe=_e.get(Pe).currentProgram;(Oe===void 0||Oe.isReady())&&j.delete(Pe)}),j.size===0){B(_);return}setTimeout(he,10)}Ge.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let gt=null;function At(_){gt&&gt(_)}function at(){dt.stop()}function Gt(){dt.start()}const dt=new hp;dt.setAnimationLoop(At),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(_){gt=_,x.setAnimationLoop(_),_===null?dt.stop():dt.start()},x.addEventListener("sessionstart",at),x.addEventListener("sessionend",Gt),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;ne!==null&&ne.renderStart(_,L);const V=x.enabled===!0&&x.isPresenting===!0,j=k!==null&&(Me===null||V)&&k.begin(F,Me);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),x.enabled===!0&&x.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(x.cameraAutoUpdate===!0&&x.updateCamera(L),L=x.getCamera()),_.isScene===!0&&_.onBeforeRender(F,_,L,Me),C=fe.get(_,w.length),C.init(L),C.state.textureUnits=Ye.getTextureUnits(),w.push(C),Be.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ke.setFromArrayCamera(L):Ce.setFromProjectionMatrix(Be,Li,L.reversedDepth),rt=this.localClippingEnabled,Ze=Se.init(this.clippingPlanes,rt),P=Ae.get(_,M.length),P.init(),M.push(P),this.info.render.frame++,x.enabled===!0&&x.isPresenting===!0){const Pe=F.xr.getDepthSensingMesh();Pe!==null&&it(Pe,L,-1/0,F.sortObjects)}it(_,L,0,F.sortObjects),P.finish(),ne!==null&&ne.updateLights(C.state.lightsArray),F.sortObjects===!0&&P.sort(nt,zt),et=x.enabled===!1||x.isPresenting===!1||x.hasDepthSensing()===!1,et&&q.addToRenderList(P,_),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&Se.beginShadows();const B=C.state.shadowsArray;if(Fe.render(B,_,L),Ze===!0&&Se.endShadows(),(j&&k.hasRenderPass())===!1){const Pe=P.opaque,Ee=P.transmissive;if(C.setupLights(),L.isArrayCamera){const Oe=L.cameras;if(Ee.length>0)for(let We=0,ut=Oe.length;We<ut;We++){const _t=Oe[We];Sn(Pe,Ee,_,_t)}et&&q.render(_);for(let We=0,ut=Oe.length;We<ut;We++){const _t=Oe[We];St(P,_,_t,_t.viewport)}}else Ee.length>0&&Sn(Pe,Ee,_,L),et&&q.render(_),St(P,_,L)}Me!==null&&Q===0&&(Ye.updateMultisampleRenderTarget(Me),Ye.updateRenderTargetMipmap(Me)),j&&k.end(F),_.isScene===!0&&_.onAfterRender(F,_,L),J.resetDefaultState(),re=-1,X=null,w.pop(),w.length>0?(C=w[w.length-1],Ye.setTextureUnits(C.state.textureUnits),Ze===!0&&Se.setGlobalState(F.clippingPlanes,C.state.camera)):C=null,M.pop(),M.length>0?P=M[M.length-1]:P=null,ne!==null&&ne.renderEnd()};function it(_,L,V,j){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)V=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)C.pushLight(_),_.castShadow&&C.pushShadow(_);else if(_.isSprite){const Pe=L.isArrayCamera?Ke:Ce;if(!_.frustumCulled||_.intersectsFrustum(Pe)){j&&ke.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Be);const Ee=we.update(_),Oe=_.material;Oe.visible&&P.push(_,Ee,Oe,V,ke.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){const Pe=L.isArrayCamera?Ke:Ce;if(!_.frustumCulled||_.intersectsFrustum(Pe)){const Ee=we.update(_),Oe=_.material;if(j&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ke.copy(_.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ke.copy(Ee.boundingSphere.center)),ke.applyMatrix4(_.matrixWorld).applyMatrix4(Be)),Array.isArray(Oe)){const We=Ee.groups;for(let ut=0,_t=We.length;ut<_t;ut++){const Xe=We[ut],Lt=Oe[Xe.materialIndex];Lt&&Lt.visible&&P.push(_,Ee,Lt,V,ke.z,Xe,L)}}else Oe.visible&&P.push(_,Ee,Oe,V,ke.z,null,L)}}}const he=_.children;for(let Pe=0,Ee=he.length;Pe<Ee;Pe++)it(he[Pe],L,V,j)}function St(_,L,V,j){const{opaque:B,transmissive:he,transparent:Pe}=_;C.setupLightsView(V),Ze===!0&&Se.setGlobalState(F.clippingPlanes,V),j&&be.viewport(ve.copy(j)),B.length>0&&mn(B,L,V),he.length>0&&mn(he,L,V),Pe.length>0&&mn(Pe,L,V),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Sn(_,L,V,j){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[j.id]===void 0){const Xe=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[j.id]=new ti(1,1,{generateMipmaps:!0,type:Xe?ei:di,minFilter:Wi,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sn.workingColorSpace})}const he=C.state.transmissionRenderTarget[j.id],Pe=j.viewport||ve;he.setSize(Pe.z*F.transmissionResolutionScale,Pe.w*F.transmissionResolutionScale);const Ee=F.getRenderTarget(),Oe=F.getActiveCubeFace(),We=F.getActiveMipmapLevel();F.setRenderTarget(he),F.getClearColor(ye),He=F.getClearAlpha(),He<1&&F.setClearColor(16777215,.5),F.clear(),et&&q.render(V);const ut=F.toneMapping;F.toneMapping=hs;const _t=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),C.setupLightsView(j),Ze===!0&&Se.setGlobalState(F.clippingPlanes,j),mn(_,V,j),Ye.updateMultisampleRenderTarget(he),Ye.updateRenderTargetMipmap(he),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Lt=0,Yt=L.length;Lt<Yt;Lt++){const bt=L[Lt],{object:Rt,geometry:Jt,material:ct,group:xn}=bt;if(ct.side===wn&&Rt.layers.test(j.layers)){const qt=ct.side;ct.side=Qn,ct.needsUpdate=!0,Xn(Rt,V,j,Jt,ct,xn),ct.side=qt,ct.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ye.updateMultisampleRenderTarget(he),Ye.updateRenderTargetMipmap(he))}F.setRenderTarget(Ee,Oe,We),F.setClearColor(ye,He),_t!==void 0&&(j.viewport=_t),F.toneMapping=ut}function mn(_,L,V){const j=L.isScene===!0?L.overrideMaterial:null;for(let B=0,he=_.length;B<he;B++){const Pe=_[B],{object:Ee,geometry:Oe,group:We}=Pe;let ut=Pe.material;ut.allowOverride===!0&&j!==null&&(ut=j),Ee.layers.test(V.layers)&&Xn(Ee,L,V,Oe,ut,We)}}function Xn(_,L,V,j,B,he){ne!==null&&B.isNodeMaterial&&ne.setObject(_,B),_.onBeforeRender(F,L,V,j,B,he),_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),B.onBeforeRender(F,L,V,j,_,he),B.transparent===!0&&B.side===wn&&B.forceSinglePass===!1?(B.side=Qn,B.needsUpdate=!0,F.renderBufferDirect(V,L,j,B,_,he),B.side=Es,B.needsUpdate=!0,F.renderBufferDirect(V,L,j,B,_,he),B.side=wn):F.renderBufferDirect(V,L,j,B,_,he),_.onAfterRender(F,L,V,j,B,he)}function Cn(_){let L=0;for(const V of _)V.texture!==null&&L++;return L}function E(_,L,V){L.isScene!==!0&&(L=Ot);const j=_e.get(_),B=C.state.lights,he=C.state.shadowsArray,Pe=B.state.version,Ee=ie.getParameters(_,B.state,he,L,V,C.state.lightProbeGridArray),Oe=ie.getProgramCacheKey(Ee);let We=j.programs;j.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,j.fog=L.fog;const ut=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;j.envMap=R.get(_.envMap||j.environment,ut),j.envMapRotation=j.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,We===void 0&&(_.addEventListener("dispose",ae),We=new Map,j.programs=We,j.programVariants=new Map);let _t=We.get(Oe);if(_t!==void 0){if(j.currentProgram===_t&&j.lightsStateVersion===Pe)return Z(_,Ee),_t}else Ee.uniforms=ie.getUniforms(_),ne!==null&&_.isNodeMaterial&&ne.build(_,V,Ee),_.onBeforeCompile(Ee,F),_t=ie.acquireProgram(Ee,Oe),We.set(Oe,_t),j.uniforms=Ee.uniforms;const Xe=j.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Xe.clippingPlanes=Se.uniform),Z(_,Ee),j.needsLights=A(_),j.lightsStateVersion=Pe,j.needsLights&&(Xe.ambientLightColor.value=B.state.ambient,Xe.lightProbe.value=B.state.probe,Xe.sunLights.value=B.state.sun,Xe.sunLightShadows.value=B.state.sunShadow,Xe.directionalLights.value=B.state.directional,Xe.directionalLightShadows.value=B.state.directionalShadow,Xe.spotLights.value=B.state.spot,Xe.spotLightShadows.value=B.state.spotShadow,Xe.rectAreaLights.value=B.state.rectArea,Xe.ltc_1.value=B.state.rectAreaLTC1,Xe.ltc_2.value=B.state.rectAreaLTC2,Xe.pointLights.value=B.state.point,Xe.pointLightShadows.value=B.state.pointShadow,Xe.hemisphereLights.value=B.state.hemi,Xe.sunShadowMatrix.value=B.state.sunShadowMatrix,Xe.sunShadowCascade.value=B.state.sunShadowCascade,Xe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Xe.spotLightMatrix.value=B.state.spotLightMatrix,Xe.spotLightMap.value=B.state.spotLightMap,Xe.pointShadowMatrix.value=B.state.pointShadowMatrix),j.numLightProbeGrids=Cn(C.state.lightProbeGridArray),j.currentProgram=_t,j.uniformsList=null,_t}function D(_,L,V,j,B){const he=_e.get(_),Pe=he.currentProgram.id+","+j+","+B;let Ee=he.programVariants.get(Pe);return Ee===void 0?(Ee=E(_,L,V),he.programVariants.set(Pe,Ee)):(he.currentProgram=Ee,he.uniformsList=null,he.outputColorSpace=j,he.toneMapping=B),Ee}function Y(_){if(_.uniformsList===null){const L=_.currentProgram.getUniforms();_.uniformsList=La.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Z(_,L){const V=_e.get(_);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function de(_,L,V,j,B){L.isScene!==!0&&(L=Ot),Ye.resetTextureUnits();const he=L.fog,Pe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?L.environment:null,Ee=Me===null?F.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:sn.workingColorSpace,Oe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,We=R.get(j.envMap||Pe,Oe),ut=j.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,_t=!!V.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Xe=!!V.morphAttributes.position,Lt=!!V.morphAttributes.normal,Yt=!!V.morphAttributes.color;let bt=hs;j.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(bt=F.toneMapping);const Rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Jt=Rt!==void 0?Rt.length:0,ct=_e.get(j),xn=C.state.lights;if(Ze===!0&&(rt===!0||_!==X)){const Ut=_===X&&j.id===re;Se.setState(j,_,Ut)}let qt=!1,Pn=!1;j.version===ct.__version?ct.needsLights&&ct.lightsStateVersion!==xn.state.version||B.isBatchedMesh&&ct.batching===!1||!B.isBatchedMesh&&ct.batching===!0||B.isBatchedMesh&&ct.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&ct.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&ct.instancing===!1||!B.isInstancedMesh&&ct.instancing===!0||B.isSkinnedMesh&&ct.skinning===!1||!B.isSkinnedMesh&&ct.skinning===!0||B.isInstancedMesh&&ct.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ct.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ct.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ct.instancingMorph===!1&&B.morphTexture!==null||ct.envMap!==We||j.fog===!0&&ct.fog!==he||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==Se.numPlanes||ct.numIntersection!==Se.numIntersection)||ct.vertexAlphas!==ut||ct.vertexTangents!==_t||ct.morphTargets!==Xe||ct.morphNormals!==Lt||ct.morphColors!==Yt||ct.morphTargetsCount!==Jt||ct.numLightProbeGrids!==Cn(C.state.lightProbeGridArray)?qt=!0:(ct.outputColorSpace!==Ee||ct.toneMapping!==bt)&&(Pn=!0):(qt=!0,ct.__version=j.version);let bn=ct.currentProgram;(qt===!0||Pn===!0)&&(bn=Pn===!0?D(j,L,B,Ee,bt):E(j,L,B),ne&&j.isNodeMaterial&&ne.onUpdateProgram(j,bn,ct));let gi=!1,Yn=!1,qn=!1;const Kt=bn.getUniforms(),kt=ct.uniforms;if(be.useProgram(bn.program)&&(gi=!0,Yn=!0,qn=!0),j.id!==re&&(re=j.id,Yn=!0),gi||X!==_){be.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Kt.setValue(O,"projectionMatrix",_.projectionMatrix),Kt.setValue(O,"viewMatrix",_.matrixWorldInverse);const jt=Kt.map.cameraPosition;jt!==void 0&&jt.setValue(O,Ct.setFromMatrixPosition(_.matrixWorld)),ge.logarithmicDepthBuffer&&Kt.setValue(O,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Kt.setValue(O,"isOrthographic",_.isOrthographicCamera===!0),X!==_&&(X=_,Yn=!0,qn=!0)}if(ct.needsLights&&(xn.state.sunShadowMap.length>0&&Kt.setValue(O,"sunShadowMap",xn.state.sunShadowMap,Ye),xn.state.directionalShadowMap.length>0&&Kt.setValue(O,"directionalShadowMap",xn.state.directionalShadowMap,Ye),xn.state.spotShadowMap.length>0&&Kt.setValue(O,"spotShadowMap",xn.state.spotShadowMap,Ye),xn.state.pointShadowMap.length>0&&Kt.setValue(O,"pointShadowMap",xn.state.pointShadowMap,Ye)),B.isSkinnedMesh){Kt.setOptional(O,B,"bindMatrix"),Kt.setOptional(O,B,"bindMatrixInverse");const Ut=B.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),Kt.setValue(O,"boneTexture",Ut.boneTexture,Ye))}B.isBatchedMesh&&(Kt.setOptional(O,B,"batchingTexture"),Kt.setValue(O,"batchingTexture",B._matricesTexture,Ye),Kt.setOptional(O,B,"batchingIdTexture"),Kt.setValue(O,"batchingIdTexture",B._indirectTexture,Ye),Kt.setOptional(O,B,"batchingColorTexture"),B._colorsTexture!==null&&Kt.setValue(O,"batchingColorTexture",B._colorsTexture,Ye));const rn=V.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Te.update(B,V,bn),(Yn||ct.receiveShadow!==B.receiveShadow)&&(ct.receiveShadow=B.receiveShadow,Kt.setValue(O,"receiveShadow",B.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&L.environment!==null&&(kt.envMapIntensity.value=L.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Ny()),Yn){if(Kt.setValue(O,"toneMappingExposure",F.toneMappingExposure),ct.needsLights&&N(kt,qn),he&&j.fog===!0&&me.refreshFogUniforms(kt,he),me.refreshMaterialUniforms(kt,j,qe,ht,C.state.transmissionRenderTarget[_.id]),ct.needsLights&&ct.numLightProbeGrids>0){const Ut=S;let jt=0;for(const an of C.state.lightProbeGridArray)an.texture!==null&&(Ut.textures[jt]=an.texture,Ut.min[jt]=an.boundingBox.min,Ut.max[jt]=an.boundingBox.max,Ut.resolution[jt]=an.resolution,jt++);for(const an in Ut)Ut[an].length=jt;kt.probesSH.value=Ut.textures,kt.probesMin.value=Ut.min,kt.probesMax.value=Ut.max,kt.probesResolution.value=Ut.resolution}La.upload(O,Y(ct),kt,Ye)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(La.upload(O,Y(ct),kt,Ye),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Kt.setValue(O,"center",B.center),Kt.setValue(O,"modelViewMatrix",B.modelViewMatrix),Kt.setValue(O,"normalMatrix",B.normalMatrix),Kt.setValue(O,"modelMatrix",B.matrixWorld),j.uniformsGroups!==void 0){const Ut=j.uniformsGroups;for(let jt=0,an=Ut.length;jt<an;jt++){const vn=Ut[jt];ue.update(vn,bn),ue.bind(vn,bn)}}return bn}function N(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function A(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return Me},this.setRenderTargetTextures=function(_,L,V){const j=_e.get(_);j.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),_e.get(_.texture).__webglTexture=L,_e.get(_.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:V,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){const V=_e.get(_);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,V=0){Me=_,oe=L,Q=V;let j=null,B=!1,he=!1;if(_){const Ee=_e.get(_);if(Ee.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(O.FRAMEBUFFER,Ee.__webglFramebuffer),ve.copy(_.viewport),ze.copy(_.scissor),lt=_.scissorTest,be.viewport(ve),be.scissor(ze),be.setScissorTest(lt),re=-1;return}else if(Ee.__webglFramebuffer===void 0)Ye.setupRenderTarget(_);else if(Ee.__hasExternalTextures)Ye.rebindTextures(_,_e.get(_.texture).__webglTexture,_e.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const ut=_.depthTexture;if(Ee.__boundDepthTexture!==ut){if(ut!==null&&_e.has(ut)&&(_.width!==ut.image.width||_.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(_)}}const Oe=_.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(he=!0);const We=_e.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(We[L])?j=We[L][V]:j=We[L],B=!0):_.samples>0&&Ye.useMultisampledRTT(_)===!1?j=_e.get(_).__webglMultisampledFramebuffer:Array.isArray(We)?j=We[V]:j=We,ve.copy(_.viewport),ze.copy(_.scissor),lt=_.scissorTest}else ve.copy(mt).multiplyScalar(qe).floor(),ze.copy(Mt).multiplyScalar(qe).floor(),lt=wt;if(V!==0&&(j=ee),be.bindFramebuffer(O.FRAMEBUFFER,j)&&be.drawBuffers(_,j),be.viewport(ve),be.scissor(ze),be.setScissorTest(lt),B){const Ee=_e.get(_.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ee.__webglTexture,V)}else if(he){const Ee=L;for(let Oe=0;Oe<_.textures.length;Oe++){const We=_e.get(_.textures[Oe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Oe,We.__webglTexture,V,Ee)}}else if(_!==null&&V!==0){const Ee=_e.get(_.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ee.__webglTexture,V)}re=-1};function xe(_){const L=_e.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=ge.textureFormatReadable(_.format),L.__typeReadable=ge.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,V,j,B,he,Pe,Ee=0){if(!(_&&_.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=_e.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){be.bindFramebuffer(O.FRAMEBUFFER,Oe);try{const We=_.textures[Ee],ut=We.format,_t=We.type;_.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee);const Xe=xe(We);if(Xe.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-j&&V>=0&&V<=_.height-B&&O.readPixels(L,V,j,B,te.convert(ut),te.convert(_t),he)}finally{const We=Me!==null?_e.get(Me).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(_,L,V,j,B,he,Pe,Ee=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=_e.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(L>=0&&L<=_.width-j&&V>=0&&V<=_.height-B){be.bindFramebuffer(O.FRAMEBUFFER,Oe);const We=_.textures[Ee],ut=We.format,_t=We.type;_.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee);const Xe=xe(We);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Lt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Lt),O.bufferData(O.PIXEL_PACK_BUFFER,he.byteLength,O.STREAM_READ),O.readPixels(L,V,j,B,te.convert(ut),te.convert(_t),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Yt=Me!==null?_e.get(Me).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,Yt);const bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await D0(O,bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Lt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,he),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Lt),O.deleteSync(bt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,V=0){const j=Math.pow(2,-V),B=Math.floor(_.image.width*j),he=Math.floor(_.image.height*j),Pe=L!==null?L.x:0,Ee=L!==null?L.y:0;Ye.setTexture2D(_,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,Pe,Ee,B,he),be.unbindTexture()},this.copyTextureToTexture=function(_,L,V=null,j=null,B=0,he=0){let Pe,Ee,Oe,We,ut,_t,Xe,Lt,Yt;const bt=_.isCompressedTexture?_.mipmaps[he]:_.image;if(V!==null)Pe=V.max.x-V.min.x,Ee=V.max.y-V.min.y,Oe=V.isBox3?V.max.z-V.min.z:1,We=V.min.x,ut=V.min.y,_t=V.isBox3?V.min.z:0;else{const Kt=Math.pow(2,-B);Pe=Math.floor(bt.width*Kt),Ee=Math.floor(bt.height*Kt),_.isDataArrayTexture?Oe=bt.depth:_.isData3DTexture?Oe=Math.floor(bt.depth*Kt):Oe=1,We=0,ut=0,_t=0}j!==null?(Xe=j.x,Lt=j.y,Yt=j.z):(Xe=0,Lt=0,Yt=0);const Rt=te.convert(L.format),Jt=te.convert(L.type);let ct;L.isData3DTexture?(Ye.setTexture3D(L,0),ct=O.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ye.setTexture2DArray(L,0),ct=O.TEXTURE_2D_ARRAY):(Ye.setTexture2D(L,0),ct=O.TEXTURE_2D),be.activeTexture(O.TEXTURE0),be.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,L.flipY),be.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),be.pixelStorei(O.UNPACK_ALIGNMENT,L.unpackAlignment);const xn=be.getParameter(O.UNPACK_ROW_LENGTH),qt=be.getParameter(O.UNPACK_IMAGE_HEIGHT),Pn=be.getParameter(O.UNPACK_SKIP_PIXELS),bn=be.getParameter(O.UNPACK_SKIP_ROWS),gi=be.getParameter(O.UNPACK_SKIP_IMAGES);be.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),be.pixelStorei(O.UNPACK_SKIP_PIXELS,We),be.pixelStorei(O.UNPACK_SKIP_ROWS,ut),be.pixelStorei(O.UNPACK_SKIP_IMAGES,_t);const Yn=_.isDataArrayTexture||_.isData3DTexture,qn=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){const Kt=_e.get(_),kt=_e.get(L),rn=_e.get(Kt.__renderTarget),Ut=_e.get(kt.__renderTarget);be.bindFramebuffer(O.READ_FRAMEBUFFER,rn.__webglFramebuffer),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let jt=0;jt<Oe;jt++)Yn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.get(_).__webglTexture,B,_t+jt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.get(L).__webglTexture,he,Yt+jt)),O.blitFramebuffer(We,ut,We+Pe,ut+Ee,Xe,Lt,Xe+Pe,Lt+Ee,O.DEPTH_BUFFER_BIT,O.NEAREST);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(B!==0||_.isRenderTargetTexture||_e.has(_)){const Kt=_e.get(_),kt=_e.get(L);be.bindFramebuffer(O.READ_FRAMEBUFFER,I),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,se);for(let rn=0;rn<Oe;rn++)Yn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,B,_t+rn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,B),qn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.__webglTexture,he,Yt+rn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,kt.__webglTexture,he),B!==0?O.blitFramebuffer(We,ut,We+Pe,ut+Ee,Xe,Lt,Xe+Pe,Lt+Ee,O.COLOR_BUFFER_BIT,O.NEAREST):qn?O.copyTexSubImage3D(ct,he,Xe,Lt,Yt+rn,We,ut,Pe,Ee):O.copyTexSubImage2D(ct,he,Xe,Lt,We,ut,Pe,Ee);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else qn?_.isDataTexture||_.isData3DTexture?O.texSubImage3D(ct,he,Xe,Lt,Yt,Pe,Ee,Oe,Rt,Jt,bt.data):L.isCompressedArrayTexture?O.compressedTexSubImage3D(ct,he,Xe,Lt,Yt,Pe,Ee,Oe,Rt,bt.data):O.texSubImage3D(ct,he,Xe,Lt,Yt,Pe,Ee,Oe,Rt,Jt,bt):_.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,he,Xe,Lt,Pe,Ee,Rt,Jt,bt.data):_.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,he,Xe,Lt,bt.width,bt.height,Rt,bt.data):O.texSubImage2D(O.TEXTURE_2D,he,Xe,Lt,Pe,Ee,Rt,Jt,bt);be.pixelStorei(O.UNPACK_ROW_LENGTH,xn),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,qt),be.pixelStorei(O.UNPACK_SKIP_PIXELS,Pn),be.pixelStorei(O.UNPACK_SKIP_ROWS,bn),be.pixelStorei(O.UNPACK_SKIP_IMAGES,gi),he===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&O.generateMipmap(ct),be.unbindTexture()},this.initRenderTarget=function(_){_e.get(_).__webglFramebuffer===void 0&&Ye.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ye.setTextureCube(_,0):_.isData3DTexture?Ye.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ye.setTexture2DArray(_,0):Ye.setTexture2D(_,0),be.unbindTexture()},this.resetState=function(){oe=0,Q=0,Me=null,be.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}}const Vf={type:"change"},Zu={type:"start"},Sp={type:"end"},va=new Lr,Wf=new as,Oy=Math.cos(70*Er.DEG2RAD),On=new G,li=2*Math.PI,hn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ql=1e-6;class Fy extends Gg{constructor(e,t=null){super(e,t),this.state=hn.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xr.ROTATE,MIDDLE:xr.DOLLY,RIGHT:xr.PAN},this.touches={ONE:mr.ROTATE,TWO:mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Mn,this._lastTargetPosition=new G,this._quat=new Mn().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mf,this._sphericalDelta=new Mf,this._scale=1,this._panOffset=new G,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new G,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zy.bind(this),this._onPointerDown=By.bind(this),this._onPointerUp=ky.bind(this),this._onContextMenu=qy.bind(this),this._onMouseWheel=Vy.bind(this),this._onKeyDown=Wy.bind(this),this._onTouchStart=Xy.bind(this),this._onTouchMove=Yy.bind(this),this._onMouseDown=Gy.bind(this),this._onMouseMove=Hy.bind(this),this._interceptControlDown=Ky.bind(this),this._interceptControlUp=Zy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=hn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vf),this.update(),this.state=hn.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;On.copy(t).sub(this.target),On.applyQuaternion(this._quat),this._spherical.setFromVector3(On),this.autoRotate&&this.state===hn.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=li:n>Math.PI&&(n-=li),i<-Math.PI?i+=li:i>Math.PI&&(i-=li),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(On.setFromSpherical(this._spherical),On.applyQuaternion(this._quatInverse),t.copy(this.target).add(On),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=On.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new G(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=On.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(va.origin.copy(this.object.position),va.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(va.direction))<Oy?this.object.lookAt(this.target):(Wf.setFromNormalAndCoplanarPoint(this.object.up,this.target),va.intersectPlane(Wf,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ql||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ql||this._lastTargetPosition.distanceToSquared(this.target)>Ql?(this.dispatchEvent(Vf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?li/60*this.autoRotateSpeed*e:li/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){On.setFromMatrixColumn(t,0),On.multiplyScalar(-e),this._panOffset.add(On)}_panUp(e,t){this.screenSpacePanning===!0?On.setFromMatrixColumn(t,1):(On.setFromMatrixColumn(t,0),On.crossVectors(this.object.up,On)),On.multiplyScalar(e),this._panOffset.add(On)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;On.copy(i).sub(this.target);let r=On.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(li*this._rotateDelta.x/t.clientHeight),this._rotateUp(li*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(li*this._rotateDelta.x/t.clientHeight),this._rotateUp(li*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function By(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zy(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function ky(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sp),this.state=hn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Gy(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=hn.DOLLY;break;case xr.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=hn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=hn.ROTATE}break;case xr.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=hn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=hn.PAN}break;default:this.state=hn.NONE}this.state!==hn.NONE&&this.dispatchEvent(Zu)}function Hy(s){switch(this.state){case hn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case hn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Vy(s){this.enabled===!1||this.enableZoom===!1||this.state!==hn.NONE||(s.preventDefault(),this.dispatchEvent(Zu),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Sp))}function Wy(s){this.enabled!==!1&&this._handleKeyDown(s)}function Xy(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case mr.ROTATE:if(this.enableRotate===!1){this.state=hn.NONE;break}this._handleTouchStartRotate(s),this.state=hn.TOUCH_ROTATE;break;case mr.PAN:if(this.enablePan===!1){this.state=hn.NONE;break}this._handleTouchStartPan(s),this.state=hn.TOUCH_PAN;break;default:this.state=hn.NONE}break;case 2:switch(this.touches.TWO){case mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=hn.TOUCH_DOLLY_PAN;break;case mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=hn.TOUCH_DOLLY_ROTATE;break;default:this.state=hn.NONE}break;default:this.state=hn.NONE}this.state!==hn.NONE&&this.dispatchEvent(Zu)}function Yy(s){switch(this._trackPointer(s),this.state){case hn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case hn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case hn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case hn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=hn.NONE}}function qy(s){this.enabled!==!1&&s.preventDefault()}function Ky(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zy(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Da={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Fr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Jy=new cl(-1,1,1,-1,0,1);class $y extends fn{constructor(){super(),this.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new It([0,2,0,0,2,0],2))}}const jy=new $y;class Ju{constructor(e){this._mesh=new Bt(jy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Jy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $a extends Fr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof oi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Oo.clone(e.uniforms),this.material=new oi({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ju(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Xf extends Fr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Qy extends Fr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class e1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ne);this._width=n.width,this._height=n.height,t=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $a(Da),this.copyPass.material.blending=Bs,this.timer=new Ag}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xf!==void 0&&(o instanceof Xf?n=!0:o instanceof Qy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const t1={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ne(1/1024,1/512)}},vertexShader:`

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

		}`};class n1 extends $a{constructor(){super(t1)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}}const Ma={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class i1 extends Fr{constructor(){super(),this.isOutputPass=!0,this.uniforms=Oo.clone(Ma.uniforms),this.material=new np({name:Ma.name,uniforms:this.uniforms,vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader}),this._fsQuad=new Ju(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},sn.getTransfer(this._outputColorSpace)===dn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_u?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===il?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Su?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class s1 extends Fr{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new vt}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const r1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Pr extends Fr{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(r,o,{type:ei,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new ti(r,o,{type:ei,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new ti(r,o,{type:ei,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=r1;this.highPassUniforms=Oo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new oi({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ne(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Oo.clone(Da.uniforms),this.blendMaterial=new oi({uniforms:this.copyUniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader,premultipliedAlpha:!0,blending:Ri,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new vt,this._oldClearAlpha=1,this._basic=new Wn,this._fsQuad=new Ju(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ne(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);const i=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new oi({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new oi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Pr.BlurDirectionX=new Ne(1,0);Pr.BlurDirectionY=new Ne(0,1);const jn={fov:34,near:.5,far:900,home:{target:[0,0,2],position:[46,70,96]},minDistance:6,maxDistance:150,minPolarAngle:.12,maxPolarAngle:1.3,targetRadius:52,targetMinY:0,targetMaxY:4,minHeight:1.2},o1={library:[-.38,.92],court:[1,0]};function a1(s,e){const t=Mi[s],n=t.kind==="house"?Math.max(t.w,t.d)*1.15+8:t.r*1.6+7,i=o1[s]??e,r=Math.hypot(i[0],i[1]),[o,a]=r>0?[i[0]/r,i[1]/r]:[.45,.9];return{target:[t.x,1,t.z],position:[t.x+o*n,n*.85,t.z+a*n]}}function l1(s,e,t){if(!t||s<=0||e<=0)return null;const{left:n,right:i,top:r,bottom:o}=t;if(n+i>=s||r+o>=e)return null;const a=(i-n)/2,l=(o-r)/2;return a===0&&l===0?null:{x:a,y:l}}const Yf={x:0,y:0},ou=250;function qf(s,e,t,n){if(n||t>=ou)return e;const r=1-(1-Math.max(0,t)/ou)**3;return{x:s.x+(e.x-s.x)*r,y:s.y+(e.y-s.y)*r}}const ec={cold:"#5a2a10",one:"#f08a3c",busy:"#ffb15a"},c1=4;function u1(s){const e=Math.max(0,Math.min(s,c1));return{mouth:e===0?ec.cold:e===1?ec.one:ec.busy,heat:.25+e*.35}}const h1=(s,e)=>e?0:Math.sin(s*9)*.08+Math.sin(s*23)*.05,bp={walk:"walk",type:"play_mobile_game",smash:"play_mobile_game",sit:"sit",readsit:"sit",drink:"sit",raise:"raise_hand"},$u=new Set(["type","smash","readsit","sit","drink"]),f1=s=>bp[s]??"idle";function d1(s){return s.walking?"walk":s.needsYou&&s.hasRaise?"raise":s.needsYou||s.held?$u.has(s.pose)?"sit":"idle":s.pose}const p1=new Set(["thinking","reading","writing","waiting"]);function m1(s,e){return!e.walking&&!e.held&&e.spot===ho[s]&&e.state!==null&&p1.has(e.state)}const g1=.55,_1={designer:[-1.6,-.5],frontend:[-2.1,-.5],backend:[1.1,-.5],reviewer:[2.4,-.5]},ya=s=>{const e=Kn[ho[s]],[t,n]=dd(Mi[e.room],..._1[s]);return{x:t,z:n,ry:Math.atan2(e.x-t,e.z-n)}},au={designer:ya("designer"),frontend:ya("frontend"),backend:ya("backend"),reviewer:ya("reviewer")},x1=s=>Object.keys(au).filter(e=>s.specialists[e].length>0),lu={lead:["garden-pond","court-well","yard-2"],designer:["garden-easel","garden-pond"],frontend:["yard-1","tavern-1"],backend:["tavern-2","yard-2"],reviewer:["court-bench","tavern-1"]},v1={lead:[8e3,15e3],others:[45e3,9e4]},M1=new Set(["frontend","backend"]);function ja(s,e,t){const{room:n,pose:i}=Kn[e],r=M1.has(s)?n==="yard"?"sparks":i==="drink"?"mug":null:null;return{spot:e,clip:f1(i),prop:r,ms:t}}function y1(s,e,t){let n=(s^Math.imul(t+1,2654435761))>>>0;for(const i of e)n=Math.imul(n^i.charCodeAt(0),2246822507)>>>0;return()=>{n=n+1831565813>>>0;let i=n;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function Kf(s,e,{seed:t,from:n=null,taken:i=new Set,reducedMotion:r=!1}){if(r)return ja(s,ws[s],Number.POSITIVE_INFINITY);const o=y1(t,s,e),a=lu[s],l=Math.floor(o()*a.length),c=p=>!i.has(p),u=a.map((p,v)=>a[(l+v)%a.length]),f=u.find(p=>c(p)&&p!==n)??u.find(c)??ws[s],[d,h]=v1[s==="lead"?"lead":"others"];return ja(s,f,Math.round(d+o()*(h-d)))}function S1(s,e,t,n,{seed:i,reducedMotion:r}){const o={},a={},l=c=>new Set(hh.filter(u=>u!==c).map(u=>o[u]?.act.spot??s[u]?.act.spot??t[u].to??t[u].spot));for(const c of hh){if(!e.has(c))continue;const u=t[c],f=s[c];if(!f){const v=Kf(c,0,{seed:i,reducedMotion:r}).ms,m=l(c);if(!u.walking&&lu[c].includes(u.spot)&&!m.has(u.spot)){o[c]={n:0,act:ja(c,u.spot,v),since:n};continue}const g=m.has(ws[c])?lu[c].find(y=>!m.has(y))??ws[c]:ws[c];o[c]={n:0,act:ja(c,g,v),since:null},g!==ws[c]&&(a[c]=g);continue}const d=!u.walking&&u.spot===f.act.spot,h=f.since??(d?n:null);if(h===null||n-h<f.act.ms){o[c]=h===f.since?f:{...f,since:h};continue}const p=Kf(c,f.n+1,{seed:i,from:f.act.spot,taken:l(c),reducedMotion:r});o[c]={n:f.n+1,act:p,since:null},p.spot!==u.spot&&(a[c]=p.spot)}return{runs:o,to:a}}const b1=2.5,Zf=3e3,Yi=(s,e=Number.NEGATIVE_INFINITY)=>({spot:s,since:e,walk:null,holdUntil:null,next:null}),ju=s=>({x:Kn[s].x,z:Kn[s].z});function w1(s,e){const t=Kn[s],n=t.viaW?[{x:t.viaW[0],z:t.viaW[1],leave:t.anchor}]:[];return[ju(s),...n,...Ta(t.anchor,e)]}const T1=s=>s.slice(1).reduce((e,t,n)=>e+Math.hypot(t.x-s[n].x,t.z-s[n].z),0);function Qu(s,e){let t=Math.max(0,e)/1e3*s.speed;const n=s.path;for(let r=1;r<n.length;r++){const o=n[r-1],a=n[r],l=Math.hypot(a.x-o.x,a.z-o.z);if(t<l-1e-9){const c=t/l;return{x:o.x+(a.x-o.x)*c,z:o.z+(a.z-o.z)*c,next:r,arrived:!1,heading:Math.atan2(a.x-o.x,a.z-o.z)}}t-=l}const i=n[n.length-1];return{x:i.x,z:i.z,next:n.length,arrived:!0,heading:Kn[s.to].ry}}function E1(s,e,t){const n=Qu(s,t-s.startedAt),i={x:n.x,z:n.z},r=s.path[n.next];return r?.node?[i,...Ta(r.node,e)]:r?.leave?[i,r,...Ta(r.leave,e)]:[i,...Ta(Kn[s.to].anchor,e)]}function wp(s,e){return!s.walk||!Qu(s.walk,e-s.walk.startedAt).arrived?s:Yi(s.walk.to,s.walk.startedAt+T1(s.walk.path)/s.walk.speed*1e3)}const Tp=(s,e,t,n)=>({...Yi(s,t),walk:{path:w1(s,e),to:e,startedAt:t,speed:n}});function tc(s,e,t,n,i,r){const o=wp(s,t);return o.walk?o.walk.to===e?o:i?Yi(e,t):{...o,walk:{path:E1(o.walk,e,t),to:e,startedAt:t,speed:n*b1}}:o.holdUntil!==null?e===o.spot?Yi(o.spot,o.since):{...o,next:e}:r&&o.spot===r&&e!==r&&t-o.since<Zf?{...o,next:e,holdUntil:o.since+Zf}:o.spot===e?o:i?Yi(e,t):Tp(o.spot,e,t,n)}function nc(s,e,t,n){return s.walk?wp(s,e):s.holdUntil===null||e<s.holdUntil?s:s.next?n?Yi(s.next,e):Tp(s.spot,s.next,e,t):{...s,holdUntil:null}}function Ep(s,e){return s.walk?Yi(s.walk.to,e):s.holdUntil!==null?Yi(s.next??s.spot,e):s}function A1(s,e,t){if(t){const i=Ep(s,e).spot;return{...ju(i),spot:i,track:!1}}const n=cu(s,e);return{x:n.x,z:n.z,spot:s.walk?s.walk.to:s.spot,track:n.walking}}const ic=(s,e)=>s.holdUntil!==null&&e<s.holdUntil;function cu(s,e){if(!s.walk)return{...ju(s.spot),heading:Kn[s.spot].ry,walking:!1};const{x:t,z:n,heading:i,arrived:r}=Qu(s.walk,e-s.walk.startedAt);return{x:t,z:n,heading:i,walking:!r}}const{PI:tn}=Math,Jf=s=>{const e=Math.max(0,Math.min(1,s));return e*e*(3-2*e)};function R1(s,e,t,n,i){const{scene:r,M:o,COL:a,TEX:l,UP:c,toon:u,glow:f,mesh:d,at:h,rot:p,put:v,rr:m,pick:g,tiled:y,instanced:T}=s,{FLAGS:S,SPINNERS:P,skull:C,horns:M,flame:w,anvil:k,weaponRack:F,brazier:K,poleBanner:ne,skullPole:ee,barrel:I,well:se,bench:oe,stall:Q,lampPost:Me,crate:re,sack:X,torch:ve,dummy:ze,target:lt,hay:ye,easel:He,candle:je,plantFlora:ht,bunk:qe,chest:nt,hangingBanner:zt,table:mt,partition:Mt,wolf:wt,spikes:Ce,cart:Ke,fence:Ze,skullCandle:rt,tent:Be,signPost:Ct}=e,{patch:ke}=t,{buildHouse:Ot,inH:et,outH:Et,onWall:O}=n,Je=new Cr({color:0,emissive:"#ff7a24",emissiveIntensity:1.4,roughness:1}),Ge=new Cr({color:0,emissive:"#ffd890",emissiveIntensity:2,roughness:1}),{fireLight:ge,chimneyTop:be,emberBase:st}=(()=>{const te=Mi.forge,J=new Re;J.position.set(te.x,0,te.z),r.add(J),r.add(i.forge);const ue=-.6,Le=new Re;Le.position.set(0,.16,ue),J.add(Le),Le.add(h(d(new Ci(1,24,0,tn),Je,!1),0,1.05,1.705)),Le.add(h(d(new ln(2,1.05),Je,!1),0,.53,1.705)),Le.add(h(d(new ln(1.4,.45),Ge,!1),0,.32,1.71));{const ae=new Re;for(let le=0;le<4;le++)ae.add(h(d(new De(.9-le*.08,.14,1.2-le*.1),le%2?o.redD:u("#5a3a2a")),0,.5+le*.16,0));ae.add(h(d(new De(1,.08,1.3),o.wood),0,.45,0)),ae.add(p(h(d(new tt(.06,.1,1.2,8),o.iron),.7,.8,0),0,0,tn/2)),Le.add(h(ae,-2.9,0,.2))}const x=new Xi("#ff8a3a",14,16,2);x.position.set(0,1.4,2.8),Le.add(x),Le.updateMatrixWorld(!0);const H=Le.localToWorld(new G(0,10.9,-.5)),$=Le.localToWorld(new G(0,1,2));v(J,k(),-2.9,2.9,pd(-2.9,2.9,-3.9,3.9)+tn/2,.16);{const ae=new Re;ae.add(h(d(new De(1.5,.55,.7),o.wood),0,.27,0)),ae.add(p(h(d(new ln(1.35,.55),u("#3f6f8a",{emissive:"#28485a",emissiveIntensity:.4}),!1),0,.52,0),-tn/2,0,0)),v(J,ae,3.5,3,-.5,.16)}const U=[];for(let ae=0;ae<40;ae++)U.push({x:3.9+m(-.8,.8),y:.16+m(.05,.4),z:-2.4+m(-.7,.7),sx:m(.14,.22),sy:m(.1,.18),sz:m(.14,.22),ry:m(0,3),c:g(["#2e2a2c","#3a3538","#262224"])});T(new Vi(1,0),U,{});for(let ae=0;ae<6;ae++)J.add(h(d(new on(.05,6,4),f("#ff6a20",2.4),!1),3.9+m(-.5,.5),.3+m(0,.25),-2.4+m(-.4,.4)));v(J,F(4),-5.3,-2,Math.atan2(5.3,2),.16),v(J,F(4),5.7,.9,-tn/2,.16);{const ae=new Re;ae.add(h(d(new De(.9,.5,.5),o.wood),0,.25,0));const le=h(p(d(new tt(.45,.45,.16,18),u("#8a8078")),0,0,tn/2),0,.8,0);ae.add(le),v(J,ae,-4.8,.2,.4,.16)}for(const ae of[.4,2,3.9,5.2])v(J,K(0),Math.cos(ae)*6.9,Math.sin(ae)*6.9,0,.16);return v(J,ne(4),-1.9,-3.8,0,.16),v(J,ne(4),1.9,-3.8,0,.16),v(J,ee(2.6),6,-3.6,0,.16),v(J,I(),-6,2,0,.16),{fireLight:x,chimneyTop:H,emberBase:$}})();{const te=Mi.court,J=new Re;J.position.set(te.x,0,te.z),r.add(J),v(J,se(),-5.8,2),v(J,oe(1.9,!0),-5.2,-4,0),v(J,Q(),6.2,1.2,-tn/2);{const ue=new Re;for(const Le of[-1,1])ue.add(h(d(new De(.12,2.2,.12),o.woodD),Le*.8,1.1,0));ue.add(h(d(new De(1.8,1.1,.08),o.wood),0,1.55,0));for(let Le=0;Le<6;Le++)ue.add(h(p(d(new ln(.34,.42),u(g(["#e6d9bc","#d8c8a0","#efe4cc"])),!1),0,0,m(-.15,.15)),-.6+Le%3*.6,1.8-Math.floor(Le/3)*.5,.05));ue.add(p(h(d(new De(2.1,.08,.4),o.red),0,2.2,.08),.4,0,0)),v(J,ue,5.6,-5.4,-tn/2)}v(J,Me(6),-5.8,-1),v(J,I(),8,-.6),v(J,re(.55),3.8,3.4,.3),v(J,X(),4.4,3),v(J,ee(2.4),-7.8,6);{const ue=new Re;ue.add(h(d(new De(1.6,.5,.6),o.wood),0,.25,0)),ue.add(p(h(d(new ln(1.45,.45),u("#3f6f8a"),!1),0,.47,0),-tn/2,0,0)),v(J,ue,-7.6,3.6,tn/2)}ke("dirt",te.x-4,te.z+.5,4.4,5.6,0,.013)}{const te=Mi.yard;if(te.kind==="house")throw new Error("the yard is an open area");const J=te.gate??0,ue=new Re;ue.position.set(te.x,0,te.z),r.add(ue),ke("sand",te.x,te.z,te.r+.6,te.r+.6,0,.014,5),ue.add(i.yard);{const Le=new Re,x=Math.cos(J),H=Math.sin(J);Le.position.set(x*te.r,0,H*te.r),Le.rotation.y=Math.atan2(x,H);for(const $ of[-1,1])Le.add(h(ve(),$*1.55,2,.24));ue.add(Le),v(ue,ee(2.6),x*(te.r+1.6)-H*2.2,H*(te.r+1.6)+x*2.2),v(ue,ee(2.2),x*(te.r+1.6)+H*2.2,H*(te.r+1.6)-x*2.2)}v(ue,ze(),-3.2,2.1,tn),v(ue,ze(),1.6,3.2,tn),v(ue,lt(),4.4,3.6,Math.atan2(-4.4,-3.6)),v(ue,F(4),-5.4,-2.6,Math.atan2(5.4,2.6)),v(ue,ye(),-5.6,3.8,.4),v(ue,ye(),-4.8,4.7,1.2),v(ue,p(ye(.36),0,0,0),-5.1,4.2,.8).position.y=.72;for(const Le of[2,3.4,4.6])v(ue,ne(3.4),Math.cos(Le)*(te.r-.7),Math.sin(Le)*(te.r-.7),Math.atan2(-Math.cos(Le),-Math.sin(Le)));v(ue,oe(1.8,!1),3,-4.6,Math.atan2(-3,4.6)),v(ue,I(),-.6,-5.8),v(ue,K(0,.9),Math.cos(J)*(te.r-1.2)-Math.sin(J)*1.8,Math.sin(J)*(te.r-1.2)+Math.cos(J)*1.8)}const _e={x:-30,z:-20,r:2.6,mouthA:0},Ye=l.ripple;Ye.wrapS=Ye.wrapT=bi;const R=new vt("#1f5f8c"),b=new vt("#6fb6d2"),z=new vt("#a6d8e6"),we="#bdb3c4",ie=te=>new Wn({map:Ye,color:we,vertexColors:!0,side:wn,polygonOffset:!0,polygonOffsetFactor:-1-te,polygonOffsetUnits:-4-te*4}),me=new vt;function Ae(te,J,ue){const Le=Math.hypot(te-_e.x,J-_e.z),x=Jf(1-Le/_e.r);return me.copy(b).lerp(R,x*.95),ue&&me.lerp(z,ue*Jf((Le-_e.r)/1.2)*.45),[me.r*1.27,me.g*1.27,me.b*1.27]}const fe=2.2;{const Le=[],x=[],H=[],$=[],U=(N,A)=>{Le.push(N,.045,A),x.push(...Ae(N,A,0)),H.push(N/fe,A/fe)};U(_e.x,_e.z);for(let N=1;N<=5;N++)for(let A=0;A<72;A++){const xe=A/72*2*tn,_=_e.r*N/5;U(_e.x+Math.cos(xe)*_,_e.z+Math.sin(xe)*_)}for(let N=0;N<72;N++)$.push(0,1+(N+1)%72,1+N);for(let N=1;N<5;N++)for(let A=0;A<72;A++){const xe=1+(N-1)*72+A,_=1+(N-1)*72+(A+1)%72,L=xe+72,V=_+72;$.push(xe,_,L,_,V,L)}const ae=new fn;ae.setAttribute("position",new It(Le,3)),ae.setAttribute("color",new It(x,3)),ae.setAttribute("uv",new It(H,2)),ae.setIndex($),r.add(d(ae,ie(0),!1));const le=Ua,$e=le[0],yt=Math.hypot($e[0]-_e.x,$e[1]-_e.z),gt=($e[0]-_e.x)/yt,At=($e[1]-_e.z)/yt;_e.mouthA=Math.atan2(At,gt);const at=[];for(let N=_e.r-1.2;N<yt-.2;N+=.3)at.push([_e.x+gt*N,_e.z+At*N]);at.push(...le);const Gt=.7,dt=_e.r*_e.r,it=Math.sqrt(dt-1.5*1.5),St=_e.r+.8,Sn=-(it/1.5)*(St-it),mn=N=>{const A=at[N],xe=Math.hypot(A[0]-_e.x,A[1]-_e.z);if(xe<=it)return Math.sqrt(Math.max(0,dt-xe*xe))-.02;if(xe>=St)return Gt;const _=(xe-it)/(St-it),L=_*_,V=L*_;return(2*V-3*L+1)*1.48+(V-2*L+_)*Sn+(-2*V+3*L)*Gt},Xn=[],Cn=[],E=[],D=[],Y=[-1,-.5,0,.5,1];for(let N=0;N<at.length;N++){const A=at[Math.max(0,N-1)],xe=at[Math.min(at.length-1,N+1)],_=at[N],L=Math.hypot(xe[0]-A[0],xe[1]-A[1])||1,V=-(xe[1]-A[1])/L,j=(xe[0]-A[0])/L,B=mn(N);for(const he of Y){const Pe=_[0]+V*he*B,Ee=_[1]+j*he*B;Xn.push(Pe,.05,Ee),Cn.push(...Ae(Pe,Ee,Math.abs(he))),E.push(Pe/fe,Ee/fe)}if(N>0)for(let he=0;he<4;he++){const Pe=(N-1)*5+he,Ee=Pe+1,Oe=N*5+he,We=Oe+1;D.push(Pe,Oe,Ee,Ee,Oe,We)}}const Z=new fn;Z.setAttribute("position",new It(Xn,3)),Z.setAttribute("color",new It(Cn,3)),Z.setAttribute("uv",new It(E,2)),Z.setIndex(D),r.add(d(Z,ie(1),!1));const de=[];for(let N=1;N<at.length-1;N+=2){const A=at[N];if(Math.hypot(A[0]-_e.x,A[1]-_e.z)<_e.r+.9)continue;const xe=at[N-1],_=at[N+1],L=Math.hypot(_[0]-xe[0],_[1]-xe[1])||1,V=-(_[1]-xe[1])/L,j=(_[0]-xe[0])/L,B=mn(N)+.16;for(const he of[-1,1])de.push({x:A[0]+V*he*B,y:.06,z:A[1]+j*he*B,sx:m(.25,.42),sy:m(.15,.25),sz:m(.25,.4),ry:m(0,3),c:g(["#8d837a","#80766e","#968b81","#6e665f"])})}T(new Vi(1,0),de,{})}for(const te of t.crossings){const J=i.bridge.clone();J.position.set(te.x,0,te.z),J.rotation.y=te.ang,J.scale.x=(te.len+.6)/3.4,r.add(J)}{const te=Mi.garden;if(te.kind==="house")throw new Error("the garden is an open area");const J=new Re;J.position.set(te.x,0,te.z),r.add(J);const ue=Math.atan2(4.6,5.6);J.add(i.garden);{const U=Math.cos(ue)*te.r,ae=Math.sin(ue)*te.r,le=new Re;le.position.set(U,0,ae),le.rotation.y=Math.atan2(Math.cos(ue),Math.sin(ue)),le.add(h(Me(0).children[2].clone(),0,2.6,0)),J.add(le)}const Le=[],x=[];for(let U=0;U<26;U++){const ae=U/26*2*tn;let le=Math.abs(ae-_e.mouthA);le=Math.min(le,2*tn-le),!(le<.62)&&Le.push({x:_e.x+Math.cos(ae)*2.75,y:.08,z:_e.z+Math.sin(ae)*2.75,sx:m(.25,.4),sy:m(.15,.25),sz:m(.25,.35),ry:m(0,3),c:g(["#8d837a","#80766e","#968b81"])})}for(let U=0;U<7;U++)x.push({x:_e.x+m(-1.6,1.6),y:.065,z:_e.z+m(-1.4,1.4),sx:m(.8,1.2),sz:m(.8,1.2),c:g(["#5f8a4a","#6e9452"])});T(new Vi(1,0),Le,{}),T(new tt(.22,.22,.02,12),x,{}),v(J,He(),2.2,-4.3,Math.atan2(3-2.2,-3.4- -4.3)),v(J,oe(1.6,!0),-4.4,4.4,Math.atan2(3.4,-4.4));for(const[U,ae]of[[-5.6,-2.2],[4.9,-.6]]){const le=new Re;le.add(h(d(new tt(.22,.28,.9,6),o.stone),0,.45,0)),le.add(h(d(new De(.5,.36,.5),o.stone),0,1.08,0)),le.add(h(d(new De(.3,.2,.52),f("#ffc070",1.6),!1),0,1.08,0)),le.add(h(d(new Rn(.48,.36,4),o.redD),0,1.44,0)),v(J,le,U,ae,tn/4)}{const U=new Re;U.add(h(d(new De(.9,.6,.6),o.stone),0,.3,0)),U.add(h(C(.26),0,.75,0));for(const ae of[-1,1])U.add(h(je(.18),ae*.3,.6,.12));v(J,U,-4.4,-5.4,Math.atan2(4.4,5.4))}ht("tree_willow",1,te.x-6.2,te.z-2.8),ht("tree_cherry",.95,te.x+5.3,te.z-4.9),ht("tree_fruit",.85,te.x-3,te.z+6.2);const H=[];let $=0;for(;H.length<90&&$<4e3;){$++;const U=m(0,2*tn),ae=m(5.3,6.7),le=Math.cos(U)*ae,$e=Math.sin(U)*ae;Math.min(Math.abs(U-ue),2*tn-Math.abs(U-ue))<.35||Math.hypot(le-3,$e+3.4)<1.3||Math.hypot(le-2.2,$e+4.3)<1||H.push({x:te.x+le,y:.18,z:te.z+$e,sx:.9,sy:.9,sz:.9,c:g([a.red,a.bone,"#d98a3a",a.redL,"#e8c860"])})}T(new on(.11,8,6),H,{})}const Se=y(l.water,1,6),Fe=[];{const te=Ua,[J,ue]=te[te.length-1],[Le,x]=te[te.length-3],H=Math.hypot(J-Le,ue-x),$=(J-Le)/H,U=(ue-x)/H,ae=new Bt(new ln(1.4,40),new Wn({map:Se,color:"#acb5c8",transparent:!0,opacity:.85,side:wn,depthWrite:!1}));ae.position.set(J+$*.9,-20+.05,ue+U*.9),ae.rotation.y=Math.atan2($,U),r.add(ae);const le=new ds({map:l.soft,color:"#ffffff",transparent:!0,opacity:.5,depthWrite:!1});for(let $e=0;$e<9;$e++){const yt=new Di(le);yt.position.set(J+$*m(1,2.4),m(-38,-30),ue+U*m(1,2.4)+m(-1,1)),yt.scale.setScalar(m(3,5.5)),r.add(yt),Fe.push(yt)}for(let $e=0;$e<4;$e++){const yt=new Di(le);yt.position.set(J+$*1,m(-.6,.3),ue+U*1+m(-.5,.5)),yt.scale.setScalar(m(1,1.6)),r.add(yt),Fe.push(yt)}}for(const te of mu)if(te.kind==="hut"){const J=Ot({...te,wallH:2.5},{id:te.id,pitch:.66,chimney:te.id==="barracks"?[1.4,-.6]:null});if(te.id==="barracks"&&(et(J,qe(),-1.6,-.9),et(J,qe(),.4,-.9),et(J,nt(),2.2,-1.6,-tn/2),et(J,K(0,.7),2.3,1.2),O(J,"W",F(3),0,Ht,.3),O(J,"S",zt(.8,1.3),1.6,Ht+2.3,.04)),te.id==="store"){et(J,mt(1.6,.6,.9,o.wood),-1.2,-1.3);for(let ue=0;ue<4;ue++)et(J,re(.45),-1.8+ue*.4,-1.3).position.y=Ht+.95;et(J,I(),1.6,-1.2),et(J,I(.9),1.9,-.4),et(J,X(),.6,-1.3),et(J,X(),1,.6),et(J,re(.6),-1.8,.8,.3)}if(te.id==="stable"){const ue=d(new ln(te.w-.6,te.d-.6),o.straw,!1);ue.rotation.x=-tn/2,et(J,ue,0,0).position.y=Ht+.01;for(const Le of[-1,1.2])et(J,Mt(2.2,1.1),Le,-.6);et(J,wt(),-2.2,-.3,.4),et(J,wt(),.1,-.5,-.5).scale.setScalar(.9),et(J,ye(),2.4,-1,.2);{const Le=new Re;Le.add(h(d(new De(1.2,.4,.45),o.wood),0,.2,0)),Le.add(p(h(d(new ln(1.1,.36),u("#3f6f8a"),!1),0,.38,0),-tn/2,0,0)),et(J,Le,2.2,1)}}if(te.id==="granary"){for(let ue=0;ue<6;ue++)et(J,X(),-1.4+ue%3*.5,-1.2+Math.floor(ue/3)*.55);et(J,I(),1.5,-1.1);{const ue=d(new De(1.2,.8,.8),o.wood);ue.position.y=.4;const Le=new Re;Le.add(ue),Le.add(h(d(new De(1.1,.05,.7),o.straw),0,.78,0)),et(J,Le,1.2,.7)}}te.id==="barracks"&&(Et(J,F(4),-1.4,3.3),Et(J,Ce(2.6),3.8,3,.6),Et(J,ne(3),3.6,.6),Et(J,ee(2.4),-3.8,2.4)),te.id==="store"&&(Et(J,re(.7),-1.6,2.8,.2),Et(J,re(.5),-.9,3.1,.7),Et(J,X(),.6,2.9),Et(J,X(),1.1,3.2),Et(J,I(),2.3,2.9)),te.id==="stable"&&(Et(J,ye(),-2.8,2.6,.3),Et(J,ye(),-2,3,1.1),Et(J,Ke(),2,3.4,-.3),Ze(J.g,[[-3.2,4.4],[3.2,4.4]],.9)),te.id==="granary"&&(Et(J,X(),-1.2,2.6),Et(J,X(),-.6,2.9),Et(J,X(),-1,3.3),Et(J,I(.9),1.6,2.7))}else if(te.kind==="windmill"){const J=new Re;J.position.set(te.x,0,te.z),J.add(h(d(new tt(1.7,2.4,6.6,18),u("#ffffff",{map:y(l.castleWall,3,2.2)})),0,3.3,0)),J.add(h(d(new Rn(2.3,2.8,18),u("#ffffff",{map:y(l.roof,4,1.5)})),0,7.9,0)),J.add(h(d(new De(1,1.7,.2),o.woodD),0,.85,2.25));for(const[Le,x]of[[.6,3.6],[-.9,4.8]])J.add(h(p(d(new De(.5,.6,.1),o.pane,!1),0,Le,0),Math.sin(Le)*2,x,Math.cos(Le)*2));const ue=h(new Re,0,6.2,2);ue.add(p(d(new tt(.22,.22,.5,10),o.woodD),tn/2,0,0));for(let Le=0;Le<4;Le++){const x=new Re;x.rotation.z=Le*tn/2,x.add(h(d(new De(.12,4.4,.08),o.woodD),0,2.3,.2)),x.add(h(d(new De(.9,3.4,.04),u("#e3d5b6",{side:wn})),.5,2.6,.24)),x.add(h(d(new De(.06,3.4,.06),o.wood),.95,2.6,.26)),ue.add(x)}J.add(ue),P.push({o:ue,axis:"z",v:.5}),J.add(h(X(),-1.6,0,2.6)),J.add(h(X(),-2.2,0,2.2)),r.add(J)}else if(te.kind==="watch"){const J=new Re;J.position.set(te.x,0,te.z),J.add(i.watch),J.add(h(K(0,.7),.6,6.5,-.6)),r.add(J)}else if(te.kind==="shrine"){const J=new Re;J.position.set(te.x,0,te.z),J.add(i.altar);for(const ue of[.9,2.5,4.1,5.6])J.add(h(rt(),Math.cos(ue)*1.4,0,Math.sin(ue)*1.4));J.add(h(K(0,.8),1.6,0,1.4)),r.add(J),ke("dirt",te.x,te.z,3.4,3.4,0,.013)}else{const J=new Re;J.position.set(te.x,0,te.z),J.add(h(p(Be(1.8,2.5,"#7a5a40"),0,Math.atan2(2.2,-1.6),0),-2.2,0,1.6)),J.add(h(p(Be(1.6,2.3,"#6a2a22"),0,Math.atan2(-2,-2.2),0),2,0,2.2));for(let ue=0;ue<8;ue++){const Le=ue/8*2*tn;J.add(h(d(new Vi(.18,0),o.stone),Math.cos(Le)*.55,.1,Math.sin(Le)*.55))}for(let ue=0;ue<3;ue++)J.add(p(h(d(new tt(.07,.07,.8,6),o.woodD),0,.12,0),tn/2,ue*1.05,0));w(J,0,.12,0,1.8);for(const ue of[.6,2.4,4.4])J.add(h(p(d(new tt(.2,.2,1.4,8),o.wood),0,-ue,tn/2),Math.cos(ue)*1.6,.2,Math.sin(ue)*1.6));J.add(h(ee(2.4),-3.2,0,-1.2)),J.add(h(I(),3.1,0,-.8)),r.add(J),ke("dirt",te.x,te.z,4.2,4,0,.013)}function q(te,J,ue,Le=.018,x=o.dark){const H=new G(...J),$=new G(...ue),U=H.distanceTo($),ae=d(new tt(Le,Le,U,5),x,!1);return ae.position.copy(H).add($).multiplyScalar(.5),ae.quaternion.setFromUnitVectors(c,$.clone().sub(H).normalize()),te.add(ae),ae}function Te(){const te=new Re,J=d(new on(1,22,12,0,tn*2,tn/2,tn/2),u("#ffffff",{map:l.planks}));J.scale.set(2.7,1,1.15),te.add(J);const ue=d(new tt(1,1,.1,24),o.woodL);ue.scale.set(2.62,1,1.1),te.add(h(ue,0,.02,0));const Le=d(new An(1,.06,6,36),o.woodD);Le.rotation.x=tn/2,Le.scale.set(2.68,1.13,1),Le.position.y=.14,te.add(Le),te.add(p(h(d(new tt(.05,.08,1.6,8),o.woodD),3.2,.5,0),0,0,-1.2)),te.add(h(p(C(.32),0,tn/2,0),2.75,.32,0)),te.add(h(p(M(.8),0,tn/2,0),2.75,.42,0)),te.add(h(d(new tt(.07,.09,2.8,8),o.woodD),.3,1.4,0));const x=h(new Re,.3,2.85,0);x.add(h(d(new De(.9,.36,.02),o.red),.45,0,0)),te.add(x),S.push(x);const H=h(new Re,-1.5,.06,0);H.add(h(d(new De(1.1,.8,1.1),u("#ffffff",{map:l.planks})),0,.4,0)),H.add(h(p(d(new tt(.75,.75,1.3,3),u("#ffffff",{map:l.roof})),0,0,tn/2),0,1.05,0)),H.add(h(d(new De(.3,.3,.04),o.pane,!1),.56,.5,0)),te.add(H);const $=d(new on(1,24,16),u("#ffffff",{map:l.balloon}));$.scale.set(3.6,1.5,1.7),$.position.y=4.4,te.add($);const U=d(new An(1,.05,6,40),o.bone);U.rotation.x=tn/2,U.scale.set(3.62,1.72,1),U.position.y=4.1,te.add(U);for(const[le,$e,yt,gt]of[[2.6,1.15,2,.9],[2.6,-1.15,2,-.9],[-2.6,1.15,-2,.9],[-2.6,-1.15,-2,-.9],[0,1.7,0,1.12],[0,-1.7,0,-1.12]])q(te,[le,4.05,$e],[yt,.16,gt]);const ae=h(new Re,-2.95,.65,0);ae.add(p(d(new tt(.1,.1,.3,8),o.iron),0,0,tn/2));for(let le=0;le<3;le++){const $e=h(new Re,0,0,0);$e.rotation.x=le/3*tn*2,$e.add(h(p(d(new De(.04,.75,.16),o.wood),.2,0,0),-.05,.4,0)),ae.add($e)}te.add(ae),P.push({o:ae,axis:"x",v:7}),te.add(h(d(new De(.06,.9,.7),o.redD),-2.75,.1,0));for(const le of[2.4,-2.4])te.add(h(d(new on(.1,8,6),f("#ffc070",2.2),!1),le,.5,0));return te.add(h(re(.45),1.3,.07,.4)),te.add(h(I(.6),1.2,.07,-.45)),te}const ce=Te(),Ve=Te();{const te=Fs.find(gt=>gt.id==="dock");if(!te)throw new Error("no dock road");const J=te.line,[ue,Le]=J[J.length-1],[x,H]=J[J.length-4],$=Math.hypot(ue-x,Le-H),U=(ue-x)/$,ae=(Le-H)/$,le=new Re;le.position.set(ue,0,Le),le.rotation.y=Math.atan2(U,ae),r.add(le),le.add(i.dock),le.add(h(re(.55),2.8,1.17,6.8));for(const[gt,At]of[[-1.5,3.2],[1.5,7.7],[-1.5,7.7]])le.add(h(d(new on(.12,8,6),f("#ffc070",2.2),!1),gt,1.32,At));le.add(h(re(.6),-.85,.22,1.3)),le.add(h(re(.45),-.75,.22,2)),le.add(h(I(.85),.85,.22,1)),le.add(h(X(),.6,.22,3.6)),le.add(h(ne(3.4),-1.45,.22,.4)),ce.position.set(4.1,-.4,5.6),ce.rotation.y=-tn/2,le.add(ce);const $e=d(new De(1.6,.08,.7),o.woodL);$e.position.set(2.3,.05,5.6),$e.rotation.z=-.18,le.add($e);const yt=h(new Re,-4.6,0,-3.8);yt.add(h(ve(),-.2,1.6,1.3)),yt.add(h(re(.6),1.9,0,.8)),yt.add(h(I(),1.8,0,-.4)),le.add(yt),le.add(h(p(Ct("SKY DOCK"),0,tn/2,0),2.2,0,-2.4)),r.add(Ve),Ve.scale.setScalar(1.5),Ve.userData={a:1.2,r:96,y:15}}{const te=new Re;te.position.set(-44,0,26),r.add(te);for(const[J,ue,Le]of[[-2.4,-1.2,"#7a5a40"],[2.2,-2,"#6a2a22"],[.4,2.6,"#5a4a3a"]])te.add(h(p(Be(1.8,2.6,Le),0,Math.atan2(-J,-ue),0),J,0,ue));for(let J=0;J<8;J++){const ue=J/8*2*tn;te.add(h(d(new Vi(.18,0),o.stone),Math.cos(ue)*.55,.1,Math.sin(ue)*.55))}w(te,0,.1,0,1.8),te.add(h(ee(2.6),3.6,0,1.8)),te.add(h(ne(3),-3.6,0,1.6)),te.add(h(p(Ce(3),0,.6,0),4.6,0,-2.6)),ke("dirt",-44,26,5,4.6,.3,.013)}return ke("field",54,-8,6.5,4.2,.35,.013,3),ke("field",51,6,5.2,3.6,-.2,.013,3),ke("field",10,-44.5,6,3.6,.1,.013,3),v(r,ze(),55.5,-2.6,.4),v(r,ye(),48.6,-12.6,.4),v(r,ye(),49.4,-11.8,1.3),{mouthMat:Je,coreMat:Ge,fireLight:ge,chimneyTop:be,emberBase:st,waterTex:Ye,fallTex:Se,mists:Fe,skyBoat:ce,airship:Ve}}const Ap=s=>!s||s.visible&&Ap(s.parent);function C1(s){const e=new Map;for(const l of s)for(const c of l.children){if(!(c instanceof Di))continue;const u=e.get(c.material);u?u.push(c):e.set(c.material,[c]),c.visible=!1}const t=[];for(const[l,c]of e){const u=new ps(new ln(1,1),new Wn({map:l.map,color:l.color,transparent:!0,opacity:l.opacity,depthWrite:!1,toneMapped:l.toneMapped,blending:l.blending}),c.length);u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.raycast=()=>{},t.push({mesh:u,sprites:c})}const n=new G,i=new Mn,r=new G,o=new G,a=new Dt;return{sheets:t.map(l=>l.mesh),update(l){l.getWorldQuaternion(i);for(const{mesh:c,sprites:u}of t){let f=0;for(const d of u){if(!Ap(d.parent))continue;const h=d.matrixWorld.elements;r.set(Math.hypot(h[0],h[1],h[2]),Math.hypot(h[4],h[5],h[6]),1),o.set((.5-d.center.x)*r.x,(.5-d.center.y)*r.y,0).applyQuaternion(i),c.setMatrixAt(f++,a.compose(n.setFromMatrixPosition(d.matrixWorld).add(o),i,r))}c.count=f,c.instanceMatrix.needsUpdate=!0}}}}function fl(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new fn;l.morphTargetsRelative=a;let c=0;for(let u=0;u<s.length;++u){const f=s[u];let d=0,h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const f=[];for(let d=0;d<s.length;++d){const h=s[d].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+u);u+=s[d].attributes.position.count}l.setIndex(f)}for(const u in r){const f=$f(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){const h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][d]);const p=$f(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function $f(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new Un(o,t,n);let l=0;for(let c=0;c<s.length;++c){const u=s[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let d=0,h=u.count;d<h;d++)for(let p=0;p<t;p++){const v=u.getComponent(d,p);a.setComponent(d+f,p,v)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function jf(s,e){if(e===M0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===$c||e===Ed){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===$c)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const P1=["position","normal","uv"],L1=6e4,D1=s=>s.count*(s.geometry.index?.count??s.geometry.attributes.position?.count??0);function Qa(s,e=!1){return!(s instanceof vo)||s.transparent&&!e||s.emissive.getHex()!==0?!1:!(s.emissiveMap||s.normalMap||s.bumpMap||s.alphaMap||s.aoMap||s.lightMap||s.displacementMap)}const eh=s=>s.userData.tinted===!0;function sc(s){return Qa(s)?[s.color.getHexString(),th(s)].join("|"):s.uuid}function th(s){return[s.map?.uuid,s.gradientMap?.uuid,s.side,s.opacity,s.alphaTest,s.visible,s.fog,s.toneMapped,s.colorWrite,s.depthTest,s.depthWrite,s.polygonOffset,s.polygonOffsetFactor,s.polygonOffsetUnits,s.wireframe,s.shadowSide,s.customProgramCacheKey()].join("|")}function I1(s,e=new Set,t){if(!(s instanceof Bt)||s instanceof zd||s instanceof ps&&D1(s)>L1||!s.children.every(r=>t?.has(r))||Array.isArray(s.material)||!s.visible||s.renderOrder!==0||s.userData.noLine)return!1;const n=s.material,i=s.geometry;return n.transparent&&!e.has(n)||!n.depthWrite||(n.vertexColors||i.attributes.color)&&!eh(n)||s instanceof ps&&s.instanceColor&&!Qa(n,e.has(n))||n.isShaderMaterial?!1:!!i.attributes.normal&&(!!i.attributes.uv||!n.map)}function N1(s,e,t=!0){if(!(s instanceof ps))return Qf(s,e,t);const n=new Dt,i=new vt,r=s.material.color,o=Array.from({length:s.count},(l,c)=>{s.getMatrixAt(c,n);const u=Qf(s,n.premultiply(e),t);return s.instanceColor&&(s.getColorAt(c,i),Rp(u,i.multiply(r))),u}),a=fl(o,!1);if(!a)throw new Error("instances that do not merge");return a}function Qf(s,e,t){const n=s.geometry,i=n.index?n.toNonIndexed():n.clone(),r=eh(s.material);for(const o of Object.keys(i.attributes))!P1.includes(o)&&!(o==="color"&&r)&&i.deleteAttribute(o);if(!i.attributes.uv){const o=i.attributes.position.count;i.setAttribute("uv",new Un(new Float32Array(o*2),2))}if(i.morphAttributes={},i.clearGroups(),i.applyMatrix4(e),t&&e.determinant()<0)for(const o of Object.values(i.attributes)){const{array:a,itemSize:l}=o;for(let c=0;c<a.length;c+=l*3)for(let u=0;u<l;u++){const f=c+l+u,d=c+l*2+u;[a[f],a[d]]=[a[d],a[f]]}}return i}function U1(s,e){return s.attributes.color?s:Rp(s,e.color)}function Rp(s,e){const t=s.attributes.position.count,n=new Float32Array(t*3);for(let i=0;i<t;i++)e.toArray(n,i*3);return s.setAttribute("color",new Un(n,3)),s}const O1=s=>eh(s.material)||s instanceof ps&&s.instanceColor!==null;function F1(s,e){const t=th(s);let n=e.get(t);return n||(n=s.clone(),n.color.set("#ffffff"),n.vertexColors=!0,n.transparent=!1,n.userData={tinted:!0},n.onBeforeCompile=s.onBeforeCompile,n.customProgramCacheKey=s.customProgramCacheKey,e.set(t,n)),n}function uu(s,e,t){const n=new Set,i=r=>{if(!(r!==s&&e.has(r))){for(const o of r.children)i(o);I1(r,t,n)&&n.add(r)}};return i(s),[...n]}function nh(s,e,t,{fades:n=new Set,rest:i=!1,turn:r=()=>!0}={}){const o=new Map,a=c=>n.has(c)?i&&Qa(c,!0):Qa(c);for(const c of s){const u=c.material,f=[a(u)?th(u):sc(u),c.castShadow,c.receiveShadow].join(),d=o.get(f);d?d.push(c):o.set(f,[c])}const l=[];for(const c of o.values()){const u=c[0];if(!u||c.length<2&&!i)continue;const f=u.material,d=a(f)&&(n.has(f)||c.some(v=>O1(v)||sc(v.material)!==sc(f))),h=fl(c.map(v=>{const m=N1(v,new Dt().multiplyMatrices(e,v.matrixWorld),r(v));return d?U1(m,v.material):m}),!1);if(!h)continue;const p=new Bt(h,d?F1(f,t):f);p.castShadow=u.castShadow,p.receiveShadow=u.receiveShadow,l.push({mesh:p,from:c})}return l}function B1(s,e,t=new Set,n=new Map){s.updateWorldMatrix(!0,!0);const i=uu(s,e,t).filter(r=>r!==s);for(const{mesh:r,from:o}of nh(i,s.matrixWorld.clone().invert(),n,{fades:t})){s.add(r);for(const a of o)a.removeFromParent()}}function z1(s,e,t,n){const i=nh(s,new Dt,t,{fades:n,rest:!0});let r=!1;for(const{mesh:o}of i)o.visible=!1,o.matrixAutoUpdate=!1,e.add(o);return{meshes:i.map(o=>o.mesh),show(o){if(o!==r){r=o;for(const{mesh:a,from:l}of i){a.visible=o;for(const c of l)c.visible=!o}}}}}function Ia(s,e){for(const t of s.children)e.has(t)||(t.updateMatrix(),t.matrixAutoUpdate=!1,Ia(t,e))}const k1=[3,5,7,9,11];function G1(s){const e=[];for(let t=0;t<s;t++)e.push(.39894*Math.exp(-.5*t*t/(s*s))/s);return new oi({defines:{KERNEL_RADIUS:s},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}const H1=`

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

		}`,V1=`varying vec2 vUv;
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
				}`;function W1(s){s.separableBlurMaterials.forEach((e,t)=>{e.dispose(),s.separableBlurMaterials[t]=G1(k1[t]??3)}),s.materialHighPassFilter.fragmentShader=H1,s.materialHighPassFilter.needsUpdate=!0,s.compositeMaterial.fragmentShader=V1,s.compositeMaterial.needsUpdate=!0,s.blendMaterial.premultipliedAlpha=!1,s.blendMaterial.needsUpdate=!0}function Cp(s){const e=new Map,t=new Map,n=s.clone();return Pp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Pp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Pp(s.children[n],e.children[n],t)}class Lp extends Ur{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Z1(t)}),this.register(function(t){return new J1(t)}),this.register(function(t){return new $1(t)}),this.register(function(t){return new oS(t)}),this.register(function(t){return new aS(t)}),this.register(function(t){return new lS(t)}),this.register(function(t){return new Q1(t)}),this.register(function(t){return new eS(t)}),this.register(function(t){return new tS(t)}),this.register(function(t){return new nS(t)}),this.register(function(t){return new K1(t)}),this.register(function(t){return new iS(t)}),this.register(function(t){return new j1(t)}),this.register(function(t){return new rS(t)}),this.register(function(t){return new sS(t)}),this.register(function(t){return new Y1(t)}),this.register(function(t){return new ed(t,nn.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ed(t,nn.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new cS(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Mo.extractUrlBase(e);o=Mo.resolveURL(c,this.path)}else o=Mo.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ap(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Dp){try{o[nn.KHR_BINARY_GLTF]=new uS(e)}catch(f){i&&i(f);return}r=JSON.parse(o[nn.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new bS(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(f){case nn.KHR_MATERIALS_UNLIT:o[f]=new q1;break;case nn.KHR_DRACO_MESH_COMPRESSION:o[f]=new hS(r,this.dracoLoader);break;case nn.KHR_TEXTURE_TRANSFORM:o[f]=new fS;break;case nn.KHR_MESH_QUANTIZATION:o[f]=new dS;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function X1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function En(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const nn={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Y1{constructor(e){this.parser=e,this.name=nn.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new vt(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],mi);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new cp(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xi(u),c.distance=f;break;case"spot":c=new Sg(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class q1{constructor(){this.name=nn.KHR_MATERIALS_UNLIT}getMaterialType(){return Wn}extendParams(e,t,n){const i=[];e.color=new vt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],mi),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Nn))}return Promise.all(i)}}class K1{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Z1{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(r,r)}return Promise.all(i)}}class J1{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class $1{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_DISPERSION}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class j1{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class Q1{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_SHEEN}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new vt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],mi)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Nn)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class eS{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class tS{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_VOLUME}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new vt().setRGB(r[0],r[1],r[2],mi),Promise.all(i)}}class nS{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_IOR}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class iS{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_SPECULAR}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new vt().setRGB(r[0],r[1],r[2],mi),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Nn)),Promise.all(i)}}class sS{constructor(e){this.parser=e,this.name=nn.EXT_MATERIALS_BUMP}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class rS{constructor(e){this.parser=e,this.name=nn.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return En(this.parser,e,this.name)!==null?Ui:null}extendMaterialParams(e,t){const n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class oS{constructor(e){this.parser=e,this.name=nn.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class aS{constructor(e){this.parser=e,this.name=nn.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class lS{constructor(e){this.parser=e,this.name=nn.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class ed{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,u=i.count,f=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,d,i.mode,i.filter).then(function(h){return h.buffer}):o.ready.then(function(){const h=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(h),u,f,d,i.mode,i.filter),h})})}else return null}}class cS{constructor(e){this.name=nn.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==vi.TRIANGLES&&c.mode!==vi.TRIANGLE_STRIP&&c.mode!==vi.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),f=u.isGroup?u.children:[u],d=c[0].count,h=[];for(const p of f){const v=new Dt,m=new G,g=new Mn,y=new G(1,1,1),T=new ps(p.geometry,p.material,d);for(let P=0;P<d;P++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,P),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,P),l.SCALE&&y.fromBufferAttribute(l.SCALE,P),T.setMatrixAt(P,v.compose(m,g,y));let S=null;for(const P in l)if(P==="_COLOR_0"){const C=l[P];T.instanceColor=new Va(C.array,C.itemSize,C.normalized)}else if(P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"){if(S===null){const M=T.geometry;S=new fn,S.name=M.name;for(const w in M.attributes)S.setAttribute(w,M.attributes[w]);for(const w in M.morphAttributes)S.morphAttributes[w]=M.morphAttributes[w];M.index!==null&&S.setIndex(M.index),S.morphTargetsRelative=M.morphTargetsRelative;for(const w of M.groups)S.addGroup(w.start,w.count,w.materialIndex);M.boundingBox!==null&&(S.boundingBox=M.boundingBox.clone()),M.boundingSphere!==null&&(S.boundingSphere=M.boundingSphere.clone()),S.drawRange.start=M.drawRange.start,S.drawRange.count=M.drawRange.count,S.userData=Object.assign({},M.userData),T.geometry=S}const C=l[P];S.setAttribute(P,new Va(C.array,C.itemSize,C.normalized))}yn.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),h.push(T)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}}const Dp="glTF",eo=12,td={JSON:1313821514,BIN:5130562};class uS{constructor(e){this.name=nn.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,eo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-eo,r=new DataView(e,eo);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===td.JSON){const c=new Uint8Array(e,eo+o,a);this.content=n.decode(c)}else if(l===td.BIN){const c=eo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class hS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nn.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const f=hu[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=hu[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],h=Sr[d.componentType];c[f]=h.name,l[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,d){i.decodeDracoFile(u,function(h){for(const p in h.attributes){const v=h.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}f(h)},a,c,mi,d)})})}}class fS{constructor(){this.name=nn.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class dS{constructor(){this.name=nn.KHR_MESH_QUANTIZATION}}class Ip extends Dr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,f=(n-t)/u,d=f*f,h=d*f,p=e*c,v=p-c,m=-2*h+3*d,g=h-d,y=1-m,T=g-d+f;for(let S=0;S!==a;S++){const P=o[v+S+a],C=o[v+S+l]*u,M=o[p+S+a],w=o[p+S]*u;r[S]=y*P+T*C+m*M+g*w}return r}}const pS=new Mn;class mS extends Ip{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return pS.fromArray(r).normalize().toArray(r),r}}const vi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nd={9728:Bn,9729:Vn,9984:vd,9985:Ea,9986:ro,9987:Wi},id={33071:ri,33648:Fa,10497:bi},rc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gS={CUBICSPLINE:void 0,LINEAR:Eo,STEP:To},oc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _S(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Cr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Es})),s.DefaultMaterial}function Us(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const f=e[c];if(n){const d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(d)}if(i){const d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],f=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function vS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function MS(s){let e;const t=s.extensions&&s.extensions[nn.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ac(t.attributes):e=s.indices+":"+ac(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ac(s.targets[n]);return e}function ac(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function fu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const SS=new Dt;class bS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new X1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new vg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Tg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ap(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Us(r,a,i),ki(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nn.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Mo.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=rc[i.type],a=Sr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Un(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=rc[i.type],c=Sr[i.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,d=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(h&&h!==f){const g=Math.floor(d/h),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let T=t.cache.get(y);T||(v=new c(a,g*h,i.count*h/u),T=new Fd(v,h/u),t.cache.add(y,T)),m=new Po(T,l,d%h/u,p)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),m=new Un(v,l,p);if(i.sparse!==void 0){const g=rc.SCALAR,y=Sr[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,P=new y(o[1],T,i.sparse.count*g),C=new c(o[2],S,i.sparse.count*l);a!==null&&(m=new Un(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let M=0,w=P.length;M<w;M++){const k=P[M];if(m.setX(k,C[M*l]),l>=2&&m.setY(k,C[M*l+1]),l>=3&&m.setZ(k,C[M*l+2]),l>=4&&m.setW(k,C[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=nd[d.magFilter]||Vn,u.minFilter=nd[d.minFilter]||Wi,u.wrapS=id[d.wrapS]||bi,u.wrapT=id[d.wrapT]||bi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Bn&&u.minFilter!==Vn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(h,p){t.parse(d,h,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const h=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(h,p){let v=h;t.isImageBitmapLoader===!0&&(v=function(m){const g=new zn(m);g.needsUpdate=!0,h(g)}),t.load(Mo.resolveURL(d,r.path),v,void 0,p)})})}const f=u.then(function(d){return c===!0&&a.revokeObjectURL(l),ki(d,o),d.userData.mimeType=o.mimeType||yS(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nn.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[nn.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[nn.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new go,pi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Gd,pi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Cr}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[nn.KHR_MATERIALS_UNLIT]){const f=i[nn.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new vt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],mi),a.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Nn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wn);const u=r.alphaMode||oc.OPAQUE;if(u===oc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===oc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Wn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Wn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Wn){const f=r.emissiveFactor;a.emissive=new vt().setRGB(f[0],f[1],f[2],mi)}return r.emissiveTexture!==void 0&&o!==Wn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Nn)),Promise.all(c).then(function(){const f=new o(a);return r.name&&(f.name=r.name),ki(f,r),t.associations.set(f,{materials:e}),r.extensions&&Us(i,f,r),f})}createUniqueName(e){const t=pn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nn.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return sd(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=MS(c),f=i[u];if(f)o.push(f.promise);else{let d;c.extensions&&c.extensions[nn.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=sd(new fn,c,t),c.mode===vi.TRIANGLE_STRIP?d=d.then(h=>jf(h,Ed)):c.mode===vi.TRIANGLE_FAN&&(d=d.then(h=>jf(h,$c))),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?_S(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let h=0,p=u.length;h<p;h++){const v=u[h],m=o[h];let g;const y=c[h];if(m.mode===vi.TRIANGLES||m.mode===vi.TRIANGLE_STRIP||m.mode===vi.TRIANGLE_FAN||m.mode===void 0){const T=r.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");T&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&S?new zd(v,y):new Bt(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===vi.LINES)g=new Mm(v,y);else if(m.mode===vi.LINE_STRIP)g=new Bu(v,y);else if(m.mode===vi.LINE_LOOP)g=new ym(v,y);else if(m.mode===vi.POINTS)g=new oo(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&vS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ki(g,r),m.extensions&&Us(i,g,m),t.assignFinalMaterial(g),f.push(g)}for(let h=0,p=f.length;h<p;h++)t.associations.set(f[h],{meshes:e,primitives:h});if(f.length===1)return r.extensions&&Us(i,f[0],r),f[0];const d=new Re;r.extensions&&Us(i,d,r),t.associations.set(d,{meshes:e});for(let h=0,p=f.length;h<p;h++)d.add(f[h]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ci(Er.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new cl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const f=o[c];if(f){a.push(f);const d=new Dt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ou(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,d=i.channels.length;f<d;f++){const h=i.channels[f],p=i.samplers[h.sampler],v=h.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){const d=f[0],h=f[1],p=f[2],v=f[3],m=f[4],g=[];for(let T=0,S=d.length;T<S;T++){const P=d[T],C=h[T],M=p[T],w=v[T],k=m[T];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();const F=n._createAnimationTracks(P,C,M,w,k);if(F)for(let K=0;K<F.length;K++)g.push(F[K])}const y=new nu(r,void 0,g);return ki(y,i),y})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const u=c[0],f=c[1],d=c[2];d!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(d,SS)});for(let h=0,p=f.length;h<p;h++)u.add(f[h]);if(u.userData.pivot!==void 0&&f.length>0){const h=u.userData.pivot,p=f[0];u.pivot=new G().fromArray(h),u.position.x-=h[0],u.position.y-=h[1],u.position.z-=h[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new kd:c.length>1?u=new Re:c.length===1?u=c[0]:u=new yn,u!==c[0])for(let f=0,d=c.length;f<d;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),ki(u,r),r.extensions&&Us(n,u,r),r.matrix!==void 0){const f=new Dt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Re;n.name&&(r.name=i.createUniqueName(n.name)),ki(r,n),n.extensions&&Us(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){const d=l[u];d.parent!==null?r.add(Cp(d)):r.add(d)}const c=u=>{const f=new Map;for(const[d,h]of i.associations)(d instanceof pi||d instanceof zn)&&f.set(d,h);return u.traverse(d=>{const h=i.associations.get(d);h!=null&&f.set(d,h)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];function c(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}Ss[r.path]===Ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Ss[r.path]){case Ss.weights:u=Fo;break;case Ss.rotation:u=Bo;break;case Ss.translation:case Ss.scale:u=Za;break;default:n.itemSize===1?u=Fo:u=Za;break}const f=i.interpolation!==void 0?gS[i.interpolation]:Eo,d=this._getArrayFromAccessor(n);for(let h=0,p=l.length;h<p;h++){const v=new u(l[h]+"."+Ss[r.path],t.array,d,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=fu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Bo?mS:Ip;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function wS(s,e,t){const n=e.attributes,i=new Ki;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new G(l[0],l[1],l[2]),new G(c[0],c[1],c[2])),a.normalized){const u=fu(Sr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new G,l=new G;for(let c=0,u=r.length;c<u;c++){const f=r[c];if(f.POSITION!==void 0){const d=t.json.accessors[f.POSITION],h=d.min,p=d.max;if(h!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(h[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(h[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(h[2]),Math.abs(p[2]))),d.normalized){const v=fu(Sr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Zi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function sd(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=hu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return sn.workingColorSpace!==mi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${sn.workingColorSpace}" not supported.`),ki(s,e),wS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?xS(s,e.targets,t):s})}const TS="/assets/altar-BLnKV2Du.glb",ES="/assets/backend-0N1rHeCk.glb",AS="/assets/bridge-ETZK_L1i.glb",RS="/assets/designer-DbLc0S5w.glb",CS="/assets/dock-Dz4b5cxY.glb",PS="/assets/flora-7jxy9LaY.glb",LS="/assets/forge-DNia5kCh.glb",DS="/assets/frontend-BagVIkFr.glb",IS="/assets/garden-iFD0puy8.glb",NS="/assets/gate-CLzj2aEg.glb",US="/assets/house_library-a_INcIO_.glb",OS="/assets/house_studio-prPn7xt-.glb",FS="/assets/house_tavern-DhJciONJ.glb",BS="/assets/house_war-CErgsJUC.glb",zS="/assets/house_workshop-DizOAfBl.glb",kS="/assets/lead-B8dKTGTU.glb",GS="/assets/reviewer-CjFLqSzL.glb",HS="/assets/towers-DiePBDd1.glb",VS="/assets/underside-CtDt-w8A.glb",WS="/assets/walls-DL6hLM5P.glb",XS="/assets/watch-D_FLfKo1.glb",YS="/assets/yard-BCXHtimJ.glb",qS="/assets/backend-BO6EdEPd.jpg",KS="/assets/designer-3Dfjr5eY.jpg",ZS="/assets/frontend-ChC8gXK4.jpg",JS="/assets/lead-BVut_pmU.jpg",$S="/assets/reviewer-r8WJ7XTx.jpg",jS=Object.assign({"../models/altar.glb":TS,"../models/backend.glb":ES,"../models/bridge.glb":AS,"../models/designer.glb":RS,"../models/dock.glb":CS,"../models/flora.glb":PS,"../models/forge.glb":LS,"../models/frontend.glb":DS,"../models/garden.glb":IS,"../models/gate.glb":NS,"../models/house_library.glb":US,"../models/house_studio.glb":OS,"../models/house_tavern.glb":FS,"../models/house_war.glb":BS,"../models/house_workshop.glb":zS,"../models/lead.glb":kS,"../models/reviewer.glb":GS,"../models/towers.glb":HS,"../models/underside.glb":VS,"../models/walls.glb":WS,"../models/watch.glb":XS,"../models/yard.glb":YS}),du={underside:"static",walls:"static",towers:"static",gate:"static",forge:"static",house_war:"parts",house_workshop:"parts",house_tavern:"parts",house_library:"parts",house_studio:"parts",yard:"static",watch:"static",dock:"static",bridge:"static",altar:"static",garden:"static",flora:"parts"},Hi=["lead","designer","frontend","backend","reviewer"],QS=Object.assign({"../models/backend.jpg":qS,"../models/designer.jpg":KS,"../models/frontend.jpg":ZS,"../models/lead.jpg":JS,"../models/reviewer.jpg":$S});function ih(s){const e=jS[`../models/${s}.glb`];if(!e)throw new Error(`no model ${s} in the bundle`);return e}function eb(s){const e=QS[`../models/${s}`];if(!e)throw new Error(`no texture ${s} in the bundle`);return e}const lc=new Dt,tb=new Dt;function Np(s){const e=new Set;return s.scene.traverse(t=>{const n=t.userData.woa_q;if(n&&(lc.makeScale(n[3],n[3],n[3]).setPosition(n[0],n[1],n[2]),t.matrix.compose(t.position,t.quaternion,t.scale).multiply(tb.copy(lc).invert()),t.matrix.decompose(t.position,t.quaternion,t.scale)),!(t instanceof Bt)||e.has(t.geometry))return;const i=t.geometry;e.add(i);for(const[o,a]of Object.entries(i.attributes)){if(o==="skinIndex"||a.array instanceof Float32Array&&!("isInterleavedBufferAttribute"in a))continue;const l=a.itemSize,c=new Float32Array(a.count*l);for(let u=0;u<a.count;u++)c[u*l]=a.getX(u),l>1&&(c[u*l+1]=a.getY(u)),l>2&&(c[u*l+2]=a.getZ(u)),l>3&&(c[u*l+3]=a.getW(u));i.setAttribute(o,new Un(c,l))}const r=n||t.parent?.userData.woa_q;r&&i.applyMatrix4(lc.makeScale(r[3],r[3],r[3]).setPosition(r[0],r[1],r[2])),i.attributes.normal||i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}),s}function Up(s,e){const t=e,n=t.emissive;return n&&n.r+n.g+n.b>.01?s.glow("#"+n.getHexString(),Math.min(2.6,Math.round((t.emissiveIntensity||1)*40)/100)):s.toon("#"+t.color.getHexString())}const nb=s=>s.isMeshStandardMaterial===!0;function Op(s,e){const t=new Map;return e.traverse(n=>{if(!(n instanceof Bt))return;const i=Up(s,n.material),r=n.geometry,o=r.index?r.toNonIndexed():r.clone();for(const l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&o.deleteAttribute(l);o.applyMatrix4(n.matrixWorld);const a=t.get(i);a?a.push(o):t.set(i,[o])}),t}function ib(s,e){e.scene.updateMatrixWorld(!0);const t=new Re;for(const[n,i]of Op(s,e.scene)){const r=i.length===1?i[0]:fl(i,!1);if(!r)continue;const o=new Bt(r,n);o.castShadow=!nb(n),o.receiveShadow=!0,o.matrixAutoUpdate=!1,t.add(o)}return t}function Fp(s,e){let t=null;return s.scene.traverse(n=>{!t&&(n.userData.name===e||n.name===e)&&(t=n)}),t}async function sb(){const s=new Lp,e=Object.keys(du),t=await Promise.all(e.map(n=>s.loadAsync(ih(n)).then(Np)));return Object.fromEntries(e.map((n,i)=>[n,t[i]]))}function rb(s,e){const t={};for(const n of Object.keys(du)){const i=e[n];t[n]=du[n]==="static"?ib(s,i):i}return t}const Os={lead:{H:1.32,hipY:.6,speed:2.4},designer:{H:1.78,hipY:.9,speed:2.35},frontend:{H:1.92,hipY:.98,speed:2.3},backend:{H:2.18,hipY:1.06,speed:2.25},reviewer:{H:1.95,hipY:.98,speed:2.1}};function ob(s,e){const t=.075*s/1.8,n=(e-t)*.5;return Math.max(.5,n+t-.02)}const cc={intensity:2.5,distance:4},ab=.59;function lb(s){const e=ih(s),t=new op;return t.setURLModifier(n=>n===e?n:eb(n.slice(n.lastIndexOf("/")+1))),new Lp(t)}async function cb(){const s=await Promise.all(Hi.map(e=>lb(e).loadAsync(ih(e)).then(Np)));return s.forEach((e,t)=>{e.scene.traverse(n=>{if(n instanceof Bt&&!n.material.map)throw new Error(`the ${Hi[t]} model's texture did not load`)})}),Object.fromEntries(Hi.map((e,t)=>[e,s[t]]))}function ub(s){const e=Oa.filter(n=>n.kind==="house"),t=Mi.forge;return(n,i)=>{for(const r of e){const[o,a]=yo(r,n,i);if(Math.abs(o)<r.w/2+.1&&Math.abs(a)<r.d/2+.1)return Ht;if(r.deck&&o>r.deck[0]&&o<r.deck[1]&&a>r.deck[2]&&a<r.deck[3])return .2}if(Math.hypot(n-t.x,i-t.z)<7.8)return .16;for(const r of s){const o=n-r.x,a=i-r.z,l=(r.len+.6)/2,c=o*Math.cos(r.ang)-a*Math.sin(r.ang),u=o*Math.sin(r.ang)+a*Math.cos(r.ang);if(Math.abs(c)<l&&Math.abs(u)<.6)return .12+.32*(1-(c/l)**2)}return .02}}const hb=.055,el=new G,uo=new G,rd=new G,fb=new G,Na=new G,uc=new G,db=new G,od=new Mn,ad=new Mn,tl=new Mn,ld=new Mn,hc=new up;function cd(s,e,t){od.setFromUnitVectors(e,t),s.getWorldQuaternion(ad),s.parent.getWorldQuaternion(tl).invert(),s.quaternion.copy(tl.multiply(od).multiply(ad)),s.updateMatrixWorld(!0)}function pb(s,e,t,n){const i=s.up.getWorldPosition(uo),r=s.low.getWorldPosition(rd),o=s.foot.getWorldPosition(el);s.foot.getWorldQuaternion(ld);const a=i.distanceTo(r),l=r.distanceTo(o),c=Na.set(o.x,e+t,o.z).sub(i),u=Er.clamp(c.length(),Math.abs(a-l)+1e-4,a+l-1e-4);c.normalize();const f=uc.subVectors(r,i);if(f.addScaledVector(c,-f.dot(c)),f.lengthSq()<1e-10)return;f.normalize();const d=Er.clamp((a*a+u*u-l*l)/(2*a*u),-1,1),h=db.copy(i).addScaledVector(c,a*d).addScaledVector(f,a*Math.sqrt(1-d*d)),p=fb.copy(i).addScaledVector(c,u);cd(s.up,uc.subVectors(r,i).normalize(),Na.subVectors(h,i).normalize());const v=s.low.getWorldPosition(rd),m=s.foot.getWorldPosition(el);cd(s.low,uc.subVectors(m,v).normalize(),Na.subVectors(p,v).normalize()),s.foot.parent.getWorldQuaternion(tl).invert(),s.foot.quaternion.copy(tl.multiply(ld)),n<1&&(s.up.quaternion.slerpQuaternions(s.saved[0],s.up.quaternion,n),s.low.quaternion.slerpQuaternions(s.saved[1],s.low.quaternion,n),s.foot.quaternion.slerpQuaternions(s.saved[2],s.foot.quaternion,n)),s.up.updateMatrixWorld(!0)}function mb(s,e,t,n){const{toon:i}=s,r=n.reducedMotion,o={};for(const h of Hi){const p=new Re;p.userData.agentId=h,e.add(p);const v=Kn[n.start[h]];p.position.set(v.x,n.groundY(v.x,v.z),v.z),p.rotation.y=v.ry;const{H:m,hipY:g,speed:y}=Os[h],T=t[h],S=T.scene;S.updateMatrixWorld(!0);const P=new Ki().setFromObject(S),C=m/Math.max(.01,P.max.y-P.min.y);S.scale.setScalar(C);const M=-P.min.y*C;S.position.y=M;const w=new Map;S.traverse(X=>{if(!(X instanceof Bt))return;const ve=X.material;let ze=w.get(ve);ze||(ve.map&&(ve.map.colorSpace=Nn),ze=i("#ffffff",{map:ve.map??null}),w.set(ve,ze)),X.material=ze,X.castShadow=!0,X.receiveShadow=!0,X.frustumCulled=!1,X.raycast=()=>{}});let k=null,F=null;if(h==="reviewer"){k=new Xi("#6dffa0",cc.intensity,cc.distance,2),k.position.set(-.18,2.2,.35),p.add(k);const X=S.getObjectByName("mixamorigRightHand");if(!X)throw new Error("the reviewer model has no right hand");const ve=new Re,ze=new Re;ve.add(ze);const lt=new Di(new ds({map:n.flameTex,color:new vt(.6,2.4,1.2),transparent:!0,depthWrite:!1,toneMapped:!1}));lt.center.set(.5,.05),lt.scale.set(.16,.3,1),lt.position.y=.02;const ye=new Di(new ds({map:s.TEX.soft,color:"#5effa0",transparent:!0,opacity:.55,depthWrite:!1,blending:Ri}));ye.scale.setScalar(.25),ye.position.y=.08,lt.raycast=()=>{},ye.raycast=()=>{},ze.add(lt,ye),X.add(ve),S.updateMatrixWorld(!0),ve.scale.setScalar(1/X.getWorldScale(new G).x),F={group:ve,flicker:ze}}const K={};for(const X of T.animations){const ve=X.tracks.find(ze=>/Hips\.position$/.test(ze.name));ve&&(K[X.name]=ve.values[1]*C)}const ne=new _f(S),ee={};for(const X of T.animations){const ve=ne.clipAction(X);ve.enabled=!0,ve.setEffectiveTimeScale(1),ve.setEffectiveWeight(X.name==="idle"?1:0),ve.time=Math.random()*X.duration,ve.play(),ee[X.name]=ve}if(!ee.idle||!ee.walk||!ee.sit||!ee.play_mobile_game)throw new Error(`the ${h} model lacks one of its four clips`);const I=Math.min(2.6,Math.max(.8,y/(ab*m)));ee.walk.timeScale=I,ne.update(0);const se=X=>S.getObjectByName("mixamorig"+X),oe=["Left","Right"].map(X=>({up:se(X+"UpLeg"),low:se(X+"Leg"),foot:se(X+"Foot")}));S.updateMatrixWorld(!0);const Q=oe.every(X=>X.up&&X.low&&X.foot)?oe.map(X=>({up:X.up,low:X.low,foot:X.foot,saved:[new Mn,new Mn,new Mn]})):null,Me=Q?Math.min(...Q.map(X=>X.foot.getWorldPosition(el).y)):0,re=se("Hips");if(!re)throw new Error(`the ${h} model has no hips`);p.add(S),o[h]={id:h,root:p,H:m,seatY:ob(m,g),phase:n.phases[h],model:{obj:S,mixer:ne,acts:ee,cur:"idle",baseY:M,walkScale:I,seat:K,hips:re,legs:Q,ankleH:Me,bent:!1,ikW:0},lantern:k,lamp:F}}const a=Object.keys(au).map(h=>{const p=au[h],v=new Re;v.userData.agentId=`${h}-apprentice`;const m=Cp(o[h].model.obj);for(const S of m.getObjectsByProperty("isSprite",!0))S.removeFromParent();m.traverse(S=>{if(S.raycast=()=>{},S instanceof Bt){const{map:P}=S.material;S.material=i("#ffffff",{map:P,emissive:"#ffffff",emissiveMap:P,emissiveIntensity:.6})}}),v.add(m),v.scale.setScalar(g1),v.position.set(p.x,n.groundY(p.x,p.z),p.z),v.rotation.y=p.ry,v.visible=!1;const g=new _f(m),y=t[h].animations.find(S=>S.name==="idle"),T=g.clipAction(y);return T.play(),T.time=n.phases[h]/6*y.duration,g.update(0),{id:h,root:v,mixer:g}});function l(h,p){for(const v of a)v.root.visible=h.has(v.id),v.root.visible&&!r&&v.mixer.update(p)}const c=new Map;function u(h,p,v,m){const g=c.get(h);if(g!==void 0)return g;const y=[];for(const[S,P]of[[0,0],[.05,0],[-.05,0],[0,.05],[0,-.05]]){hc.set(el.set(p+S,m+1.2,v+P),Na.set(0,-1,0)),hc.far=1.3;for(const C of hc.intersectObjects(e.children,!0)){let M=!1,w=!0;for(let K=C.object;K;K=K.parent)K.userData.agentId&&(M=!0),K.visible||(w=!1);const k=C.point.y-m,F=C.object;if(!M&&w&&F.isMesh&&!F.material.transparent&&k>.25&&k<.66){y.push(k);break}}}const T=y.length?Math.max(...y):null;return c.set(h,T),T}function f(h,p,v,m,g=1){const y=h.model;if(y.bent&&y.legs)for(const ne of y.legs)ne.up.quaternion.copy(ne.saved[0]),ne.low.quaternion.copy(ne.saved[1]),ne.foot.quaternion.copy(ne.saved[2]);y.bent=!1;const T=bp[p],S=T&&y.acts[T]?T:"idle";if(S!==y.cur){const ne=y.acts[y.cur],ee=y.acts[S];ee.enabled=!0,ee.setEffectiveWeight(1),ee.time=0,r?ne.setEffectiveWeight(0):ne.crossFadeTo(ee,.3,!1),y.cur=S}S==="walk"&&(y.acts.walk.timeScale=Math.min(2.6,y.walkScale*g)),y.mixer.update(r?0:v);const P=S!=="walk"&&S!=="idle";let C=null;const M=n.groundY(h.root.position.x,h.root.position.z);if(P&&m&&y.legs&&y.acts[S].getEffectiveWeight()>.99){y.obj.updateWorldMatrix(!0,!0);const ne=y.hips.getWorldPosition(uo);C=u(m+"|"+h.id,ne.x,ne.z,M)}let w=y.baseY,k=0,F=0;if(C!==null){w=y.obj.position.y+(M+C+hb*h.H)-uo.y;const ne=h.root.rotation.y,ee=Math.cos(ne),I=Math.sin(ne),se=h.root.position.x-uo.x,oe=h.root.position.z-uo.z;k=y.obj.position.x+se*ee-oe*I,F=y.obj.position.z+se*I+oe*ee}else P&&y.seat[S]!==void 0&&(w=y.baseY+Math.max(-.22,Math.min(0,h.seatY-y.baseY-y.seat[S])));const K=r?1:Math.min(1,v*8);if(y.obj.position.x+=(k-y.obj.position.x)*K,y.obj.position.y+=(w-y.obj.position.y)*K,y.obj.position.z+=(F-y.obj.position.z)*K,y.ikW=C===null?0:Math.min(1,y.ikW+(r?1:v/.3)),C!==null&&y.legs){y.obj.updateWorldMatrix(!0,!0);for(const ne of y.legs)ne.saved[0].copy(ne.up.quaternion),ne.saved[1].copy(ne.low.quaternion),ne.saved[2].copy(ne.foot.quaternion),pb(ne,M,y.ankleH,y.ikW);y.bent=!0}}function d(h,p,v){if(!(!h.lantern||!h.lamp)){if(!r){const m=1+Math.sin(v*11+h.phase)*.14+Math.sin(v*27)*.07;h.lantern.intensity=!$u.has(p)&&p!=="read"?cc.intensity*m:0,h.lamp.flicker.scale.set(1/Math.sqrt(m),m,1)}h.lamp.group.visible=h.lantern.intensity>0}}return{actors:o,apprentices:a,drive:f,driveApprentices:l,lanternFor:d}}const to=new G;function xi(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;to.copy(e),to[n]=0,to.normalize();const c=.5*o/(o+a),u=1-to.angleTo(s)/l;return Math.sign(to[t])===1?u*c:a/(o+a)+c+c*(1-u)}class dl extends De{constructor(e=1,t=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new G,c=new G,u=new G(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=f.length/6,v=new G,m=.5/o;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*r,f[g+1]=u.y*Math.sign(l.y)+c.y*r,f[g+2]=u.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),h[y+0]=xi(v,c,"z","y",r,n),h[y+1]=1-xi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),h[y+0]=1-xi(v,c,"z","y",r,n),h[y+1]=1-xi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),h[y+0]=1-xi(v,c,"x","z",r,e),h[y+1]=xi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),h[y+0]=1-xi(v,c,"x","z",r,e),h[y+1]=1-xi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),h[y+0]=1-xi(v,c,"x","y",r,e),h[y+1]=1-xi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),h[y+0]=xi(v,c,"x","y",r,e),h[y+1]=1-xi(v,c,"y","x",r,t);break}}static fromJSON(e){return new dl(e.width,e.height,e.depth,e.segments,e.radius)}}const gb="/assets/m-plus-rounded-1c-latin-800-normal-941enk6N.woff2",{PI:os}=Math,pu='"M PLUS Rounded 1c", "Inter Variable", sans-serif';async function _b(){const s=new FontFace("M PLUS Rounded 1c",`url("${gb}")`,{weight:"800"});try{await s.load(),document.fonts.add(s)}catch{}}const ii={woodD:"#3f2820",wood:"#5c3b2a",woodL:"#7d5538",timber:"#3a2419",iron:"#3b3437",ironL:"#5a5254",rust:"#7a4128",bone:"#e3d5b6",boneD:"#b9a988",redD:"#5e1717",red:"#8a2420",redL:"#a63a2a",black:"#262022",gold:"#c79a45",stone:"#7b706a",stoneD:"#5d5550",straw:"#c9a75a",leaf:"#55804a",leafD:"#3f6a40",leafL:"#6e9452",autumn1:"#a5432c",autumn2:"#c0652f",autumn3:"#8a3426"};function xb(s,e,t,n){s.setPixelRatio(Math.min(n,2)),s.setSize(e,t),s.shadowMap.enabled=!0,s.shadowMap.type=fo,s.toneMapping=il,s.toneMappingExposure=.95}function ud(s){let e=s;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function vb(s,e){const t=new ol(new Uint8Array([70,150,255]),3,1,sl);t.minFilter=t.magFilter=Vn,t.generateMipmaps=!1,t.needsUpdate=!0;const n=new Wn({color:2824987,side:Qn}),i=0,r=1,o=new G(0,1,0),a={uRimColor:{value:new vt("#ffd2a6")},uRimAmt:{value:.45}};function l(x){return x.onBeforeCompile=H=>{H.uniforms.uRimColor=a.uRimColor,H.uniforms.uRimAmt=a.uRimAmt,H.fragmentShader=`uniform vec3 uRimColor;
uniform float uRimAmt;
`+H.fragmentShader.replace("#include <opaque_fragment>",`float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
outgoingLight += uRimColor * smoothstep(0.62, 0.9, rimF) * uRimAmt * (1.0 - 0.9 * smoothstep(22.0, 55.0, length(vViewPosition))) * (0.35 + 0.65 * diffuseColor.rgb);
#include <opaque_fragment>`)},x.customProgramCacheKey=()=>"rim2",x}const c=new Map;function u(x,H){if(!H){let $=c.get(x);return $||($=l(new vo({color:x,gradientMap:t})),c.set(x,$)),$}return l(new vo(Object.assign({color:x,gradientMap:t},H)))}const f=new Map;function d(x,H=2){const $=x+H;let U=f.get($);return U||(U=new Cr({color:0,emissive:x,emissiveIntensity:H,roughness:1}),f.set($,U)),U}function h(x,H,$=!0){H&&H.userData.autoUV&&x.attributes.uv&&!x.userData.planar&&(x.type==="BoxGeometry"||x.type==="RoundedBoxGeometry")&&(K(x,.9),x.userData.planar=!0);const U=new Bt(x,H);return U.castShadow=$,U.receiveShadow=!0,U}const p=(x,H,$,U=.03)=>new dl(x,H,$,2,Math.min(U,x/2.1,H/2.1,$/2.1));function v(x,H,$=i,U=!0){const ae=h(x,H,U);if($){const le=new Bt(x,n);le.scale.setScalar(1+$*r),le.raycast=()=>{},ae.add(le)}return ae}function m(x,H,$,U){return x.position.set(H,$,U),x}function g(x,H,$,U){return x.rotation.set(H,$,U),x}function y(x,H,$,U,ae=0,le=0){return H.position.set($,le,U),H.rotation.y=ae,x.add(H),H}function T(x,H,$,U,ae,le,$e=i*1.6,yt=7){const gt=$.clone().normalize(),At=v(new Rn(ae,U,yt),le,$e);return At.quaternion.setFromUnitVectors(o,gt),At.position.copy(H).addScaledVector(gt,U*.45),x.add(At),At}const S=ud(20261116),P=(x,H)=>x+(H-x)*S(),C=x=>x[Math.floor(S()*x.length)],M=ud(777),w=(x,H)=>x+(H-x)*M();function k(x,H,$,U){const ae=document.createElement("canvas");ae.width=x,ae.height=H;const le=ae.getContext("2d");le&&$(le,x,H);const $e=new Qc(ae);return $e.colorSpace=Nn,$e.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),$e.wrapS=$e.wrapT=bi,U&&$e.repeat.set(U[0],U[1]),$e}function F(x,H,$){const U=x.clone();return U.wrapS=U.wrapT=bi,U.repeat.set(H,$),U.needsUpdate=!0,U}function K(x,H=1,$=H){const U=x.attributes.position,ae=x.attributes.normal,le=x.attributes.uv;for(let $e=0;$e<U.count;$e++){const yt=Math.abs(ae.getX($e)),gt=Math.abs(ae.getY($e)),At=Math.abs(ae.getZ($e));let at,Gt;gt>=yt&&gt>=At?(at=U.getX($e),Gt=U.getZ($e)):yt>=At?(at=U.getZ($e),Gt=U.getY($e)):(at=U.getX($e),Gt=U.getY($e)),le.setXY($e,at/H,Gt/$)}return le.needsUpdate=!0,x}function ne(x,H,$,U=0,ae=H){const le=x.attributes.position,$e=x.attributes.normal,yt=x.attributes.uv;for(let gt=0;gt<le.count;gt++){const At=Math.abs($e.getX(gt)),at=Math.abs($e.getZ(gt)),Gt=(At>at?le.getZ(gt):le.getX(gt))/$;yt.setXY(gt,Gt,(le.getY(gt)+H/2+U)/ae)}return yt.needsUpdate=!0,x}const ee=new Dt,I=new Mn,se=new qi,oe=new G,Q=new G,Me=new vt;function re(x,H,$={}){if(!H.length)return null;const U=$.mat||l(new vo({color:16777215,gradientMap:t})),ae=new ps(x,U,H.length);return ae.castShadow=!!$.cast,ae.receiveShadow=$.receive!==!1,H.forEach((le,$e)=>{le.m?ee.copy(le.m):(se.set(le.rx||0,le.ry||0,le.rz||0),I.setFromEuler(se),oe.set(le.x??0,le.y??0,le.z??0),Q.set(le.sx??1,le.sy??1,le.sz??1),ee.compose(oe,I,Q)),ae.setMatrixAt($e,ee),(!$.mat||$.colors)&&ae.setColorAt($e,Me.set(le.c||"#ffffff"))}),ae.instanceMatrix.needsUpdate=!0,ae.instanceColor&&(ae.instanceColor.needsUpdate=!0),ae.computeBoundingSphere(),($.parent||e).add(ae),ae}const X=new De(1,1,1);function ve(x,H,$,U=!0){return $.length?re(X,$.map(([ae,le,$e,yt,gt,At,at=0,Gt=0,dt=0])=>({x:ae,y:le,z:$e,sx:yt,sy:gt,sz:At,rx:at,ry:Gt,rz:dt})),{mat:H,parent:x,cast:U}):null}function ze(x,H,$,U,ae,le,$e,yt){for(let gt=0;gt<ae;gt++){const At=w(0,H),at=w(0,$),Gt=w(le,$e);for(const[dt,it]of[[0,0],[H,0],[-H,0],[0,$],[0,-$]]){const St=x.createRadialGradient(At+dt,at+it,0,At+dt,at+it,Gt),Sn=U[Math.floor(M()*U.length)];St.addColorStop(0,Sn+yt),St.addColorStop(1,Sn+"00"),x.fillStyle=St,x.fillRect(At+dt-Gt,at+it-Gt,Gt*2,Gt*2)}}}function lt(x,H,$,U=.16){x.globalCompositeOperation="destination-in";const ae=x.createLinearGradient(0,0,H,0);ae.addColorStop(0,"rgba(0,0,0,0)"),ae.addColorStop(U,"rgba(0,0,0,1)"),ae.addColorStop(1-U,"rgba(0,0,0,1)"),ae.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=ae,x.fillRect(0,0,H,$),x.globalCompositeOperation="source-over"}function ye(x,H,$,U,ae,le,$e,yt,gt,At,at){for(let Gt=$;Gt<ae;Gt+=le){let dt=H-w(0,yt);for(;dt<U;){const it=w($e,yt);x.fillStyle=gt[Math.floor(M()*gt.length)],x.beginPath(),x.roundRect(dt+At,Gt+At,it-At*2,le-At*2,at),x.fill(),x.fillStyle="rgba(255, 240, 220, 0.10)",x.fillRect(dt+At*2,Gt+At*1.5,it-At*4,3),dt+=it}}}function He(x,H,$,U,ae,le,$e,yt,gt){const At=$/U;for(let at=0;at<U;at++){const Gt=at*At;let dt=w(0,le);const it=dt;for(;dt<it+H;){const St=Math.min(w(ae,le),it+H-dt);if(St<ae*.5)break;const Sn=$e[Math.floor(M()*$e.length)];for(const mn of[0,-H])x.fillStyle=Sn,x.beginPath(),x.roundRect(dt+mn+yt,Gt+yt,St-yt*2,At-yt*2,gt),x.fill(),x.fillStyle="rgba(255, 240, 220, 0.10)",x.fillRect(dt+mn+yt*2,Gt+yt*1.5,St-yt*4,3);dt+=St}}}function je(x,H,$,U){for(let ae=0;ae<8;ae++){let le=-w(0,200);for(;le<H;){const $e=w(160,340);x.fillStyle=U[Math.floor(M()*U.length)],x.fillRect(le,ae*64,$e,64),x.strokeStyle="rgba(255, 230, 200, 0.06)",x.lineWidth=2;for(let yt=0;yt<3;yt++){const gt=ae*64+w(10,54);x.beginPath(),x.moveTo(le+6,gt),x.bezierCurveTo(le+$e*.3,gt+w(-4,4),le+$e*.6,gt+w(-4,4),le+$e-6,gt),x.stroke()}x.fillStyle="rgba(20, 10, 6, 0.4)",x.fillRect(le,ae*64,3,64),x.fillStyle="rgba(20, 10, 6, 0.35)",x.beginPath(),x.arc(le+10,ae*64+14,2.5,0,os*2),x.arc(le+10,ae*64+50,2.5,0,os*2),x.fill(),le+=$e}x.fillStyle="rgba(20, 10, 6, 0.45)",x.fillRect(0,ae*64,H,3)}}const ht=(x,H,$)=>{const U=x.createRadialGradient(32,32,0,32,32,32);U.addColorStop(0,H),U.addColorStop(1,$),x.fillStyle=U,x.fillRect(0,0,64,64)},qe=k(512,512,(x,H,$)=>{x.fillStyle="#6f8b49",x.fillRect(0,0,H,$),ze(x,H,$,["#7b9752","#64803f","#86a05a","#6a8443"],90,30,90,"55");for(let U=0;U<900;U++){x.strokeStyle=M()<.5?"rgba(140, 170, 95, 0.35)":"rgba(80, 105, 55, 0.3)",x.lineWidth=2;const ae=w(0,H),le=w(0,$);x.beginPath(),x.moveTo(ae,le),x.lineTo(ae+w(-2,2),le-w(5,10)),x.stroke()}}),nt=k(256,256,(x,H,$)=>{x.fillStyle="#8b6a4b",x.fillRect(0,0,H,$),ze(x,H,$,["#977556","#7e5f43","#a07e5c"],40,15,50,"66");for(let U=0;U<120;U++)x.fillStyle=M()<.5?"rgba(70, 50, 35, 0.35)":"rgba(190, 160, 120, 0.35)",x.beginPath(),x.ellipse(w(0,H),w(0,$),w(1.5,4),w(1,3),w(0,3),0,os*2),x.fill()}),zt=k(256,256,(x,H,$)=>{x.fillStyle="#b0906a",x.fillRect(0,0,H,$),ze(x,H,$,["#bb9c76","#a5865f","#c0a27b"],40,20,60,"55");for(let U=0;U<160;U++)x.fillStyle="rgba(120, 90, 60, 0.25)",x.fillRect(w(0,H),w(0,$),2,2)}),mt=k(512,512,(x,H,$)=>{x.fillStyle="#5b524c",x.fillRect(0,0,H,$),He(x,H,$,16,26,46,["#8d837a","#80766e","#968b81","#7a7068","#887e75"],2.5,10)}),Mt=k(512,512,(x,H,$)=>{x.fillStyle="#6a6058",x.fillRect(0,0,H,$),He(x,H,$,8,60,130,["#9b9086","#a69b90","#8f857c","#b0a497"],3,6)}),wt=k(512,512,(x,H,$)=>{x.fillStyle="#8f6c4b",x.fillRect(0,0,H,$),ze(x,H,$,["#9a7756","#80603f","#a38160"],80,20,60,"55");for(let U=0;U<260;U++){const ae=w(6,H-6),le=w(6,$-6);x.fillStyle=M()<.5?"rgba(70, 50, 35, 0.4)":"rgba(200, 175, 140, 0.4)",x.beginPath(),x.ellipse(ae,le,w(1.5,4),w(1,3),0,0,os*2),x.fill()}}),Ce=k(256,512,(x,H,$)=>{const U=[["#4f6e3c",.05],["#5a4030",.08],["#7a5a42",.12],["#8a6a4e",.1],["#6e5040",.14],["#957258",.1],["#76584a",.16],["#5f4a40",.25]];let ae=0;for(const[le,$e]of U)x.fillStyle=le,x.fillRect(0,ae,H,$e*$+2),ae+=$e*$;ze(x,H,$,["#3e2c22","#a07e60","#5a4a44"],60,6,22,"40");for(let le=0;le<40;le++){x.strokeStyle="rgba(40, 26, 18, 0.35)",x.lineWidth=2;const $e=w(0,H),yt=w(.15*$,$);x.beginPath(),x.moveTo($e,yt),x.lineTo($e+w(-10,10),yt+w(10,40)),x.stroke()}x.fillStyle="#5a7a44";for(let le=0;le<H;le+=6)x.beginPath(),x.moveTo(le,0),x.lineTo(le+3,w(14,34)),x.lineTo(le+6,0),x.fill()}),Ke=k(256,128,(x,H,$)=>{x.fillStyle="#7a2420",x.fillRect(0,0,H,$);for(let U=0;U<8;U++)x.fillStyle=U%2?"#8a2a24":"#6a1e1a",x.fillRect(U*32,0,32,$);x.fillStyle="#e3d5b6",x.fillRect(0,$*.46,H,$*.08),x.fillStyle="#2a2224",x.fillRect(0,$*.43,H,3),x.fillRect(0,$*.57,H,3)}),Ze=k(256,256,(x,H,$)=>{for(let U=0;U<2;U++)x.fillStyle=["#a59a8c","#958a7d"][U],x.beginPath(),x.ellipse(H/2+w(-20,20),$*(.25+U*.5),H*.32,$*.17,w(-.3,.3),0,os*2),x.fill()}),rt=k(512,512,(x,H,$)=>{x.fillStyle="#5f5650",x.fillRect(0,0,H,$),ye(x,0,0,H,$,64,64,128,["#8a8076","#958a80","#7f756c","#9d9287"],3,8)}),Be=k(512,512,(x,H,$)=>je(x,H,$,["#5a3a2a","#4e3224","#62402e","#553728"])),Ct=k(512,512,(x,H,$)=>je(x,H,$,["#4a3226","#553a2b","#3f2a20","#4e3428"])),ke=k(512,512,(x,H,$)=>je(x,H,$,["#a17a55","#94704d","#ab845e","#9a7552"])),Ot=k(512,512,(x,H,$)=>je(x,H,$,["#7a5236","#6e4a31","#84593b","#734d33"])),et=k(512,512,(x,H,$)=>{x.fillStyle="#3f3a3a",x.fillRect(0,0,H,$);for(let U=0;U<4;U++)for(let ae=0;ae<4;ae++)x.fillStyle=["#5f5958","#575151","#676060","#5b5454"][(ae+U*3)%4],x.beginPath(),x.roundRect(ae*128+4,U*128+4,120,120,6),x.fill(),x.fillStyle="rgba(255,255,255,0.05)",x.fillRect(ae*128+10,U*128+10,108,6)}),Et=k(512,512,(x,H,$)=>{x.fillStyle="#4f4843",x.fillRect(0,0,H,$),ye(x,0,0,H,$,64,70,140,["#7b706a","#857a72","#72675f","#8a7f76","#6d635c"],3,9)}),O=k(512,512,(x,H,$)=>{x.fillStyle="#4a433f",x.fillRect(0,0,H,$),ye(x,0,0,H,$,85,110,200,["#746a63","#7e736b","#6a605a","#82766d"],4,10),ze(x,H,$,["#3e5a34","#4a3a30"],14,20,60,"30")}),Je=k(512,512,(x,H,$)=>{for(let U=0;U<8;U++)x.fillStyle=["#4f3124","#5a3829","#472c21","#553426"][U%4],x.fillRect(U*64,0,64,$),x.fillStyle="rgba(25, 14, 10, 0.45)",x.fillRect(U*64,0,3,$),x.fillStyle="rgba(255, 220, 190, 0.05)",x.fillRect(U*64+8,0,3,$);x.fillStyle="#7a2320",x.fillRect(0,34,H,70),x.strokeStyle="#d9c9a6",x.lineWidth=6,x.lineJoin="round",x.beginPath();for(let U=0;U<=H;U+=32)x.lineTo(U,U%64?52:86);x.stroke()}),Ge=k(256,256,(x,H,$)=>{x.fillStyle="#4e1612",x.fillRect(0,0,H,$);for(let U=0;U<8;U++){const ae=U%2?16:0;for(let le=-32;le<H+32;le+=32)x.fillStyle=["#7a2820","#842d22","#6f241d","#8c3226"][Math.floor(M()*4)],x.beginPath(),x.roundRect(le+ae+1,U*32+2,30,30,[2,2,12,12]),x.fill(),x.fillStyle="rgba(255, 200, 170, 0.12)",x.fillRect(le+ae+5,U*32+5,22,3);x.fillStyle="rgba(30, 6, 6, 0.35)",x.fillRect(0,U*32,H,3)}}),ge=k(256,256,(x,H,$)=>{for(let U=0;U<4;U++)x.fillStyle=["#5a2a1f","#652f22","#552719","#5f2d20"][U],x.fillRect(U*64,0,64,$),x.fillStyle="rgba(20, 8, 6, 0.45)",x.fillRect(U*64,0,3,$)}),be=k(256,512,(x,H,$)=>{x.fillStyle="#6e1a19",x.fillRect(0,0,H,$),x.fillStyle="#2a1e1f",x.fillRect(0,0,H,26),x.fillRect(0,0,14,$),x.fillRect(H-14,0,14,$),x.fillStyle="#b08a3e",x.fillRect(0,26,H,6),x.fillStyle="#e3d5b6",x.beginPath(),x.moveTo(52,300),x.lineTo(204,300),x.lineTo(188,332),x.lineTo(156,332),x.lineTo(164,368),x.lineTo(196,368),x.lineTo(196,396),x.lineTo(60,396),x.lineTo(60,368),x.lineTo(92,368),x.lineTo(100,332),x.lineTo(68,332),x.closePath(),x.fill(),x.beginPath(),x.moveTo(128,120),x.bezierCurveTo(168,164,176,192,164,216),x.bezierCurveTo(152,236,104,236,92,216),x.bezierCurveTo(80,192,100,176,112,152),x.bezierCurveTo(120,168,124,172,132,176),x.bezierCurveTo(132,160,128,140,128,120),x.fill(),x.fillStyle="#6e1a19",x.beginPath(),x.moveTo(0,$),x.lineTo(H/2,$-60),x.lineTo(H,$),x.fill()}),st=k(64,256,(x,H,$)=>{x.fillStyle="#6fa9c9",x.fillRect(0,0,H,$);for(let U=0;U<40;U++)x.fillStyle=U%3?"rgba(230, 245, 250, 0.4)":"rgba(40, 90, 120, 0.25)",x.fillRect(U*23%64,U*41%256,3+U%3*2,18+U%5*10)}),_e=k(128,128,(x,H,$)=>{x.fillStyle="#c4c4c4",x.fillRect(0,0,H,$);for(let U=0;U<70;U++){const ae=U*37%H,le=(U*59+U%7*11)%$,$e=4+U%4*3;x.fillStyle=U%4?"rgba(255, 255, 255, 0.55)":"rgba(90, 90, 90, 0.35)",x.beginPath(),x.ellipse(ae,le,$e,1.2+U%3*.5,U*.7%3.14,0,2*Math.PI),x.fill(),ae+$e>H&&(x.beginPath(),x.ellipse(ae-H,le,$e,1.4,U*.7%3.14,0,2*Math.PI),x.fill())}}),Ye=k(256,180,(x,H,$)=>{x.fillStyle="#efe4cc",x.fillRect(0,0,H,$),x.strokeStyle="#4f76b0",x.lineWidth=3,x.strokeRect(20,20,216,30),x.strokeRect(20,62,66,46),x.strokeRect(95,62,66,46),x.strokeRect(170,62,66,46),x.strokeRect(20,120,216,42),x.strokeStyle="#b8483e",x.beginPath(),x.moveTo(26,150),x.lineTo(80,132),x.lineTo(130,145),x.lineTo(226,126),x.stroke()}),R=k(256,200,(x,H,$)=>{const U=x.createLinearGradient(0,0,0,$);U.addColorStop(0,"#d98a62"),U.addColorStop(1,"#f2d2a8"),x.fillStyle=U,x.fillRect(0,0,H,$),x.fillStyle="#5c6f48",x.beginPath(),x.moveTo(0,150),x.quadraticCurveTo(80,100,150,140),x.quadraticCurveTo(210,120,256,135),x.lineTo(256,200),x.lineTo(0,200),x.fill(),x.fillStyle="#4a3a3c",x.fillRect(150,70,44,72),x.fillStyle="#7a2420",x.beginPath(),x.moveTo(144,72),x.lineTo(172,40),x.lineTo(200,72),x.fill(),x.fillStyle="#ffd27a",x.fillRect(165,92,14,18)}),b=k(256,200,x=>{x.fillStyle="#c8b18a",x.fillRect(0,0,256,200),["#ee8a45","#2b3a36","#efe4cc","#8a2420","#5f8a52","#3f5f8f"].forEach((H,$)=>{x.fillStyle=H,x.fillRect(16+$%3*78,16+Math.floor($/3)*60,66,48)}),x.fillStyle="#efe4cc",x.fillRect(16,140,224,44),x.fillStyle="#2b3a36",x.fillRect(28,152,120,8),x.fillRect(28,166,80,6)}),z=k(256,160,(x,H,$)=>{x.fillStyle="rgba(40, 200, 220, 0.18)",x.fillRect(0,0,H,$);const U=["#bff8ff","#7fe0ff","#ffd27a","#ff9ec7"];for(let ae=0;ae<9;ae++)x.fillStyle=U[ae%4],x.fillRect(18+ae%3*12,18+ae*14,40+ae*53%140,6)}),we=k(256,128,(x,H,$)=>{x.fillStyle="#3d6f99",x.fillRect(0,0,H,$),x.fillStyle="#8aa866";for(const[U,ae,le,$e]of[[50,50,30,20],[70,80,14,22],[140,40,36,18],[160,70,20,24],[210,90,22,12]])x.beginPath(),x.ellipse(U,ae,le,$e,.3,0,os*2),x.fill()}),ie=k(128,128,(x,H,$)=>{x.fillStyle="#c9a75a",x.fillRect(0,0,H,$);for(let U=0;U<160;U++){x.strokeStyle=U%2?"rgba(150, 115, 50, 0.5)":"rgba(240, 220, 160, 0.5)",x.lineWidth=2;const ae=w(0,H),le=w(0,$);x.beginPath(),x.moveTo(ae,le),x.lineTo(ae+6,le+2),x.stroke()}}),me=k(128,128,x=>{["#e8dcc0","#8a2420","#e8dcc0","#3a3436","#c79a45"].forEach((H,$)=>{x.fillStyle=H,x.beginPath(),x.arc(64,64,62-$*12,0,os*2),x.fill()})}),Ae=k(256,256,(x,H,$)=>{x.fillStyle="#7a5a3c",x.fillRect(0,0,H,$);for(let U=0;U<8;U++)x.fillStyle=U%2?"#8a9a48":"#a7a24e",x.fillRect(0,U*32+6,H,20)}),fe=k(64,64,x=>ht(x,"rgba(255,255,255,1)","rgba(255,255,255,0)")),Se=k(64,64,x=>ht(x,"rgba(30,20,20,0.4)","rgba(30,20,20,0)")),Fe=k(64,64,x=>{x.translate(32,32),x.fillStyle="#fff6c8",x.beginPath();for(let H=0;H<8;H++){const $=H%2?9:30,U=H*os/4;x.lineTo(Math.cos(U)*$,Math.sin(U)*$)}x.closePath(),x.fill()}),q=k(8,512,(x,H,$)=>{const U=x.createLinearGradient(0,0,0,$);U.addColorStop(0,"#4c6994"),U.addColorStop(.38,"#8ea6c4"),U.addColorStop(.62,"#d8c2a6"),U.addColorStop(.8,"#e2a682"),U.addColorStop(1,"#b8674f"),x.fillStyle=U,x.fillRect(0,0,H,$)});q.wrapS=q.wrapT=ri;const Te={grass:qe,dirt:nt,sand:zt,tCobble:mt,tFlag:Mt,tDirt:wt,strata:Ce,balloon:Ke,roadStones:Ze,plaza:rt,planksWar:Be,planksDark:Ct,planksLight:ke,planks:Ot,slate:et,stoneWall:Et,castleWall:O,plankWall:Je,roof:Ge,gable:ge,banner:be,water:st,ripple:_e,paper:Ye,painting:R,moodboard:b,code:z,globe:we,straw:ie,target:me,field:Ae,soft:fe,blob:Se,spark:Fe,sky:q,grain:void 0};function ce(x,H=2.2){const $=x.image,U=$.width,ae=$.height;if(!(U>0)||!(ae>0))return x;const le=$.getContext("2d");if(!le)return x;const $e=le.getImageData(0,0,U,ae).data,yt=new Float32Array(U*ae);for(let dt=0;dt<U*ae;dt++)yt[dt]=(($e[dt*4]??0)*.299+($e[dt*4+1]??0)*.587+($e[dt*4+2]??0)*.114)/255;const gt=document.createElement("canvas");gt.width=U,gt.height=ae;const At=gt.getContext("2d");if(!At)return x;const at=At.createImageData(U,ae);for(let dt=0;dt<ae;dt++)for(let it=0;it<U;it++){const St=yt[dt*U+(it-1+U)%U]??0,Sn=yt[dt*U+(it+1)%U]??0,mn=yt[(dt-1+ae)%ae*U+it]??0,Xn=yt[(dt+1)%ae*U+it]??0,Cn=(St-Sn)*H,E=(Xn-mn)*H,D=Math.hypot(Cn,E,1),Y=(dt*U+it)*4;at.data[Y]=(Cn/D*.5+.5)*255,at.data[Y+1]=(E/D*.5+.5)*255,at.data[Y+2]=(1/D*.5+.5)*255,at.data[Y+3]=255}At.putImageData(at,0,0);const Gt=new Qc(gt);return Gt.wrapS=Gt.wrapT=bi,Gt.colorSpace=ls,Gt.anisotropy=x.anisotropy,Gt.repeat.copy(x.repeat),Gt}const Ve={},te=(x,H)=>Ve[x]||=ce(Te[x],H);function J(x,H=1,$=1,U=2.2,ae={}){const le=H===1&&$===1?Te[x]:F(Te[x],H,$),$e=H===1&&$===1?te(x,U):F(te(x,U),H,$);return u("#ffffff",Object.assign({map:le,normalMap:$e,normalScale:new Ne(1,1)},ae))}Te.grain=k(256,256,(x,H,$)=>{x.fillStyle="#d6cbbf",x.fillRect(0,0,H,$);for(let U=0;U<70;U++){x.strokeStyle=M()<.5?"rgba(90, 60, 40, 0.18)":"rgba(255, 245, 230, 0.16)",x.lineWidth=w(1,3);const ae=w(0,H);x.beginPath(),x.moveTo(ae,0),x.bezierCurveTo(ae+w(-8,8),$*.3,ae+w(-8,8),$*.7,ae+w(-4,4),$),x.stroke()}for(let U=0;U<6;U++){const ae=w(10,H-10),le=w(10,$-10);x.strokeStyle="rgba(80, 50, 30, 0.3)",x.lineWidth=2,x.beginPath(),x.ellipse(ae,le,w(3,6),w(8,14),0,0,os*2),x.stroke()}});const ue=x=>{const H=u(x,{map:Te.grain,normalMap:te("grain",1.5)});return H.userData.autoUV=!0,H},Le={stone:J("stoneWall",1,1,2),castle:J("castleWall",1,1,2),plankWall:J("plankWall",1,1,1.4),timber:u(ii.timber),wood:ue(ii.wood),woodD:ue(ii.woodD),woodL:ue(ii.woodL),iron:u(ii.iron),ironL:u(ii.ironL),rust:u(ii.rust),bone:u(ii.bone),boneD:u(ii.boneD),red:u(ii.red),redD:u(ii.redD),redL:u(ii.redL),black:u(ii.black),gold:u(ii.gold),straw:u("#ffffff",{map:Te.straw}),pane:d("#ffbf73",.85),fire:d("#ff8a2a",2.6),fireCore:d("#ffd88a",3.2),dark:u("#2a1a1a")};return{scene:e,renderer:s,COL:ii,GRAD:t,INK:n,DEF_INK:i,INK_K:r,UP:o,rimify:l,toon:u,glow:d,mesh:h,rbox:p,part:v,at:m,rot:g,put:y,spike:T,rnd:S,rr:P,pick:C,trnd:M,tr:w,canvasTex:k,blobs:ze,edgeFade:lt,tiled:F,planarUV:K,wallUV:ne,instanced:re,boxes:ve,UNIT_BOX:X,TEX:Te,nrm:te,relief:J,woodMat:ue,M:Le,_c:Me}}const{PI:un}=Math,Fn=.32,Sa=s=>s.userData.up,Mb=s=>s.userData.cutY;function yb(s,e,t,n,i){const{scene:r,M:o,COL:a,TEX:l,GRAD:c,UP:u,toon:f,glow:d,mesh:h,at:p,rot:v,put:m,spike:g,rr:y,pick:T,tiled:S,planarUV:P,wallUV:C,boxes:M}=s,{SPINNERS:w,skull:k,hornedSkull:F,horns:K,torch:ne,flame:ee,table:I,skullCandle:se,throne:oe,rug:Q,trophy:Me,hangingBanner:re,weaponRack:X,shield:ve,brazier:ze,chest:lt,crate:ye,barrel:He,stool:je,drum:ht,poleBanner:qe,skullPole:nt,woodpile:zt,spikes:mt,bookshelf:Mt,desk:wt,candle:Ce,fence:Ke,plant:Ze,cauldron:rt,bench:Be,lampPost:Ct,scrollStack:ke,telescope:Ot,starGlobe:et,crystal:Et,wallMap:O,easel:Je,bottle:Ge,anvil:ge,sack:be,cart:st,roundTable:_e,mug:Ye,lanternString:R,signPost:b,bed:z,curtain:we,partition:ie,wardrobe:me}=e,{patch:Ae}=t,fe={},Se={war:[l.planksWar,2.6],dark:[l.planksDark,2.6],light:[l.planksLight,2.6],planks:[l.planks,2.6],tiles:[l.slate,3.6]};function Fe(N,A,xe,_,L,V,j={}){const B=j.T||Fn,he=j.base||0,Pe=j.stone!==!1,Ee=Pe?1.15:he,Oe=Pe?Ht:he,We=Pe?Ee:he+.9,ut=p(new Re,0,We,0);N.add(ut),N.userData.up=ut,ut.userData.movesWithWall=!0,N.userData.cutY=We;const _t={timber:[[],[]],panes:[[],[]],shutters:[[],[]]};function Xe(kt,rn){const[Ut,jt,an,vn,Zn,gs,Fi=0,Rs=0,Cs=0]=rn,Ps=jt-Zn/2,Hs=jt+Zn/2,[Vs,Ws]=_t[kt];Fi||Cs||Ps>=We-.01?Ws.push([Ut,jt-We,an,vn,Zn,gs,Fi,Rs,Cs]):Hs<=We+.01?Vs.push(rn):(Vs.push([Ut,(Ps+We)/2,an,vn,We-Ps,gs,Fi,Rs,Cs]),Ws.push([Ut,(We+Hs)/2-We,an,vn,Hs-We,gs,Fi,Rs,Cs]))}const Lt=_?_.x-_.w/2:0,Yt=_?_.x+_.w/2:0,bt=_?[[-A/2,Lt],[Yt,A/2]]:[[-A/2,A/2]],Rt=xe-Ee;for(const[kt,rn]of bt){const Ut=rn-kt;if(Ut<.05)continue;const jt=(kt+rn)/2;if(Pe)N.add(p(h(P(new De(Ut,Ee,B+.08),1.6),o.stone),jt,Ee/2,0)),ut.add(p(h(C(new De(Ut,Rt,B),Rt,1.3),o.plankWall),jt,Rt/2,0));else{const an=We-Ee,vn=xe-We;N.add(p(h(C(new De(Ut,an,B),an,1.3,0,Rt),o.plankWall),jt,Ee+an/2,0)),ut.add(p(h(C(new De(Ut,vn,B),vn,1.3,an,Rt),o.plankWall),jt,vn/2,0))}}if(_){const kt=Ht+2.3,rn=xe-kt;ut.add(p(h(C(new De(_.w,rn,B),rn,1.3),o.plankWall),_.x,kt+rn/2-We,0)),Xe("timber",[_.x-_.w/2-.1,(kt+.1)/2,0,.24,kt+.1,B+.16]),Xe("timber",[_.x+_.w/2+.1,(kt+.1)/2,0,.24,kt+.1,B+.16]),Xe("timber",[_.x,kt+.08,0,_.w+.8,.3,B+.2]);for(const Ut of[-1,1])for(let jt=0;jt<4;jt++)Xe("timber",[_.x+Ut*(_.w/2+.1),.35+jt*.55,B/2+.09,.07,.07,.04]);ut.add(p(F(.26),_.x,kt+.42-We,B/2+.17));for(const Ut of[-1,1])ut.add(p(ne(),_.x+Ut*(_.w/2+.55),Ht+1.7-We,B/2+.02))}Xe("timber",[0,Ee+(Pe?0:.09),0,A,.18,B+.12]),Xe("timber",[0,xe-.1,0,A,.22,B+.12]);const Jt=Math.max(1,Math.round(A/2.3)),ct=[];for(let kt=1;kt<Jt;kt++){const rn=-A/2+kt*A/Jt;if(!(_&&rn>Lt-.45&&rn<Yt+.45)){ct.push(rn),Xe("timber",[rn,Ee+Rt/2,0,.2,Rt,B+.1]);for(const Ut of[Ee+.09,xe-.1])Xe("timber",[rn,Ut,B/2+.08,.09,.09,.06])}}if(L)for(const kt of[-A/2+.2,A/2-.2])Xe("timber",[kt,(he+xe+.12)/2,0,.42,xe-he+.12,B+.18]);const xn=[-A/2+(L?.41:0),...ct,A/2-(L?.41:0)];_&&xn.push(Lt-.22,Yt+.22),xn.sort((kt,rn)=>kt-rn);let qt=0;for(let kt=0;kt<xn.length-1;kt++){const rn=xn[kt],Ut=xn[kt+1],jt=Ut-rn,an=(rn+Ut)/2;if(!(jt<.9)&&!(_&&an>Lt-.3&&an<Yt+.3)){if(qt++,V&&jt>1.5&&qt%2===1){const vn=Oe+(Pe?1.62:1.35);Xe("panes",[an,vn,0,.86,.78,j.paneT||B+.04]);for(const Zn of[[an,vn+.44,0,1.08,.1,B+.12],[an,vn-.44,0,1.12,.12,B+.16],[an-.48,vn,0,.1,.96,B+.12],[an+.48,vn,0,.1,.96,B+.12],[an,vn,0,.06,.78,B+.06],[an,vn,0,.86,.05,B+.06]])Xe("timber",Zn);for(const Zn of[-1,1])Xe("shutters",[an+Zn*.78,vn,B/2+.05,.42,.86,.05,0,Zn*.35,0]),Xe("timber",[an+Zn*.78+Zn*.012,vn,B/2+.09,.44,.08,.03,0,Zn*.35,0])}else if(jt>1){const vn=Rt-.3,Zn=Math.atan2(vn,jt-.2),gs=Math.hypot(vn,jt-.2);for(const Fi of[-1,1])Xe("timber",[an,Ee+Rt/2,B/2+.04,gs,.13,.06,0,0,Fi*Zn])}}}const[Pn,bn]=_t.timber,[gi,Yn]=_t.panes,[qn,Kt]=_t.shutters;M(N,o.timber,Pn),M(ut,o.timber,bn),M(N,o.pane,gi,!1),M(ut,o.pane,Yn,!1),M(N,o.red,qn),M(ut,o.red,Kt),te(N,We)}const q=new G,Te=new Dt,ce=new Dt,Ve=new Dt;function te(N,A){const xe=Sa(N),_=new Map;N.traverse(B=>{if(!(B instanceof Bt)||Array.isArray(B.material))return;for(let Ee=B;Ee&&Ee!==N;Ee=Ee.parent)if(Ee===xe)return;const he=B.material,Pe=_.get(he);Pe?Pe.push(B):_.set(he,[B])});const L=B=>{const he=B;return(he.color?he.color.r*.3+he.color.g*.59+he.color.b*.11:0)+(he.map?.5:0)},V=[..._.keys()].sort((B,he)=>L(B)-L(he));N.updateWorldMatrix(!0,!0),Ve.copy(N.matrixWorld).invert();const j=new Set;V.forEach((B,he)=>{if(he)for(const Pe of _.get(B)??[]){const Ee=Pe.geometry;if(j.has(Ee))continue;j.add(Ee),Te.multiplyMatrices(Ve,Pe.matrixWorld),ce.copy(Te).invert();const Oe=Ee.attributes.position;let We=!1;for(let ut=0;ut<Oe.count;ut++)q.fromBufferAttribute(Oe,ut).applyMatrix4(Te),!(Math.abs(q.y-A)>.002)&&(q.y-=.003*he,q.applyMatrix4(ce),Oe.setXYZ(ut,q.x,q.y,q.z),We=!0);We&&(Oe.needsUpdate=!0,Ee.computeBoundingBox(),Ee.computeBoundingSphere())}})}function J(N){const A=[],xe=new Map;return N.traverse(_=>{if(!(_ instanceof Bt))return;const L=_.material;let V=xe.get(L);V||(V=L.clone(),V.transparent=!0,xe.set(L,V),A.push(V)),_.material=V}),A}function ue(N,A,xe){const _=N.r,L=xe.pitch||.6,V=.6,j=_.d/2+V,B=new Re;B.position.y=A-V*Math.tan(L),N.g.add(B);const he=j*Math.tan(L),Pe=V*Math.tan(L),Ee=j/Math.cos(L),Oe=f("#ffffff",{map:l.roof});for(const bt of[-1,1]){const Rt=h(P(new De(_.w+V*2,.18,Ee),1.6),Oe);Rt.rotation.x=bt<0?-L:L,Rt.position.set(0,he/2,bt*j/2),B.add(Rt)}const We=new Do;We.moveTo(-_.d/2,Pe),We.lineTo(_.d/2,Pe),We.lineTo(0,he-.12),We.closePath();const ut=new Vu(We),_t=f("#ffffff",{map:l.gable,side:wn});for(const bt of[-1,1])B.add(p(v(h(ut,_t),0,un/2,0),bt*(_.w/2+.02),0,0)),B.add(p(v(k(.34),0,bt*un/2,0),bt*(_.w/2+.2),Pe+(he-Pe)*.42,0)),B.add(p(v(K(1.1),0,bt*un/2,0),bt*(_.w/2+V+.05),he+.12,0));B.add(p(h(new De(_.w+V*2+.2,.2,.26),o.iron),0,he+.04,0));const Xe=Math.floor((_.w+V)/1.5);for(let bt=0;bt<Xe;bt++)g(B,new G(-_.w/2+.5+bt*(_.w-1)/Math.max(1,Xe-1),he+.12,0),u,.34,.06,o.boneD,0,5);let Lt=null;if(xe.chimney){const[bt,Rt]=xe.chimney,Jt=he+1.4;B.add(p(h(P(new De(.85,Jt,.85),1.2),o.stone),bt,Jt/2,Rt)),B.add(p(h(new De(1.05,.16,1.05),o.iron),bt,Jt+.05,Rt)),Lt=[bt,Jt+.3,Rt]}const Yt=J(B);return{R:B,mats:Yt,base:B.position.y,hR:he,smokeAt:Lt}}function Le(N){return{S:{c:[0,N.d/2],n:[0,1],L:N.w+Fn},N:{c:[0,-N.d/2],n:[0,-1],L:N.w+Fn},E:{c:[N.w/2,0],n:[1,0],L:N.d-Fn},W:{c:[-N.w/2,0],n:[-1,0],L:N.d-Fn}}}function x(N,A){const xe=new Re;N.add(xe);const _=new Re;return _.position.set(A.c[0],0,A.c[1]),_.rotation.y=Math.atan2(A.n[0],A.n[1]),xe.add(_),{sg:xe,sf:_}}function H(N,A,xe){if(!A)return;A.updateWorldMatrix(!0,!0),N.g.updateMatrixWorld(!0);const _=[];A.traverse(L=>{L instanceof Bt&&_.push(L)});for(const L of _){const V=L.geometry;V.attributes.uv||V.setAttribute("uv",new It(new Float32Array(V.attributes.position.count*2),2));const j=Up(s,L.material),B=new Bt(V,j);B.castShadow=!j.isMeshStandardMaterial,B.receiveShadow=!0,L.matrixWorld.decompose(B.position,B.quaternion,B.scale),N.g.add(B),B.updateMatrixWorld(!0),xe.attach(B)}}function $(N,A,xe,_,L,V={}){const j=V.T||Fn,B=V.stone!==!1,he=V.base||0,Pe=B?1.15:he+.9,Ee=p(new Re,0,Pe,0);if(A.add(Ee),A.userData.up=Ee,Ee.userData.movesWithWall=!0,A.userData.cutY=Pe,H(N,xe,A),H(N,_,Ee),te(A,Pe),L)for(const Oe of[-1,1])Ee.add(p(ne(),L.x+Oe*(L.w/2+.55),Ht+1.7-Pe,j/2+.08))}function U(N,A,xe,_){const L=N.r,V=xe.pitch||.6,j=.6,B=L.d/2+j,he=new Re;he.position.y=A-j*Math.tan(V),N.g.add(he);const Pe=B*Math.tan(V);H(N,_,he);const Ee=J(he);let Oe=null;if(xe.chimney){const[We,ut]=xe.chimney;Oe=[We,Pe+1.4+.3,ut]}return{R:he,mats:Ee,base:he.position.y,hR:Pe,smokeAt:Oe}}const ae={war:n.house_war,workshop:n.house_workshop,tavern:n.house_tavern,library:n.house_library,studio:n.house_studio};function le(N,A={}){const xe=new Re;xe.position.set(N.x,0,N.z),xe.rotation.y=N.ry||0,r.add(xe);const _=N.id||A.id,L={id:_,r:N,g:xe,sides:{},lift:0,view:"ground",deco:!!A.deco,name:N.name,top:0},V=ae[_],j=_t=>V?Fp(V,_+"_"+_t):null;V?H(L,j("base"),xe):xe.add(p(h(P(new De(N.w+.6,Ht+.3,N.d+.6),1.4),o.stone),0,(Ht+.3)/2-.3,0));const[B,he]=Se[N.floor||"planks"];xe.add(v(p(h(new ln(N.w,N.d),f("#ffffff",{map:S(B,N.w/he,N.d/he)}),!1),0,Ht+.004,0),-un/2,0,0));const Pe=Ht+N.wallH,Ee=Le(N),Oe=N.doorLocal||[0,N.d/2],We=N.door?N.door.side:"S";for(const[_t,Xe]of Object.entries(Ee)){const{sg:Lt,sf:Yt}=x(xe,Xe),bt=Math.cos(Yt.rotation.y),Rt=-Math.sin(Yt.rotation.y),Jt=We===_t?{x:(Oe[0]-Xe.c[0])*bt+(Oe[1]-Xe.c[1])*Rt,w:N.door&&N.door.width||1.4}:null;V?$(L,Yt,j(_t+"_lo"),j(_t+"_hi"),Jt):Fe(Yt,Xe.L,Pe,Jt,_t==="N"||_t==="S",A.windows!==!1),L.sides[_t]={g:Lt,sf:Yt,up:Sa(Yt),n:Xe.n,s:1}}if(!V){const _t=N.doorN||[0,1],Xe=Math.abs(_t[0])>0?[.7,(N.door&&N.door.width||1.4)+.5]:[(N.door&&N.door.width||1.4)+.5,.7];xe.add(p(h(P(new De(Xe[0],.14,Xe[1]),1.2),o.stone),Oe[0]+_t[0]*.62,.07,Oe[1]+_t[1]*.62))}let ut=Pe;if(N.storeys===2){const _t=N.upperH||2.5,Xe=p(new Re,0,Pe,0);Xe.userData.movesWithWall=!0,xe.add(Xe);const Lt={U:Xe,sides:{},lift:0,mats:[],top:Pe};if(L.upper=Lt,V)H(L,j("Ufloor"),Xe);else{const bt=f("#ffffff",{map:B}),[Rt,Jt,ct,xn]=A.stairHole||[0,0,0,0],qt=N.w/2,Pn=N.d/2,bn=A.stairHole?[[-qt,Rt,-Pn,Pn],[Jt,qt,-Pn,Pn],[Rt,Jt,-Pn,ct],[Rt,Jt,xn,Pn]]:[[-qt,qt,-Pn,Pn]];for(const[gi,Yn,qn,Kt]of bn)Yn-gi<.05||Kt-qn<.05||Xe.add(p(h(P(new De(Yn-gi,.22,Kt-qn),he),bt),(gi+Yn)/2,.09,(qn+Kt)/2))}const Yt=[];for(const[bt,Rt]of Object.entries(Ee)){const{sg:Jt,sf:ct}=x(Xe,Rt);V?$(L,ct,j("U"+bt+"_lo"),j("U"+bt+"_hi"),null,{base:.2,stone:!1,T:Fn-.05}):(Fe(ct,Rt.L,.2+_t,null,bt==="N"||bt==="S",!0,{base:.2,stone:!1,T:Fn-.05,paneT:Fn-.03}),Yt.push([0,.05,.2,Rt.L+.2,.2,.18]),M(ct,o.timber,Yt.slice(-1))),Lt.sides[bt]={g:Jt,sf:ct,up:Sa(ct),n:Rt.n,s:1}}ut=Pe+.2+_t}return L.top=ut,L.roof=V?U(L,ut,A,j("roof")):ue(L,ut,A),fe[_]=L,L}function $e(N,A,xe,_,L){const V=N.upper,j=12,B=V.top+.2-Ht,he=(_-xe)/j,Pe=[];for(let _t=0;_t<j;_t++){const Xe=B*(_t+1)/j;Pe.push([A,Ht+Xe/2,xe+he*(_t+.5),L,Xe,Math.abs(he)+.01])}M(N.g,o.wood,Pe);const Ee=A>0?-1:1,Oe=A+Ee*(L/2+.04);for(let _t=0;_t<=4;_t++){const Xe=xe+(_-xe)*_t/4,Lt=Ht+B*_t/4;N.g.add(p(h(new De(.07,.95,.07),o.woodD),Oe,Lt+.5,Xe))}const We=Math.hypot(_-xe,B),ut=p(h(new De(.08,.08,We),o.woodL),Oe,Ht+B/2+.95,(xe+_)/2);ut.rotation.x=-Math.atan2(B,_-xe),N.g.add(ut)}function yt(N,A,xe,_,L){const V=Mb(N);_>V?(A.position.set(xe,_-V,L),Sa(N).add(A)):(A.position.set(xe,_,L),N.add(A))}const gt=(N,A)=>N==="S"?A:N==="N"||N==="E"?-A:A;function At(N,A,xe,_,L,V=.1){const j=N.upper.sides[A];return xe.rotation.y=un,yt(j.sf,xe,gt(A,_),L,-((Fn-.05)/2+V/2+.01)),xe}const at=(N,A,xe,_,L=0)=>m(N.upper.U,A,xe,_,L,.2);function Gt(N,A,xe=0,_=.9){for(let L=0;L<A.length-1;L++){const[V,j]=A[L],[B,he]=A[L+1],Pe=Math.hypot(B-V,he-j),Ee=p(h(new De(Pe,.07,.07),o.woodL),(V+B)/2,xe+_,(j+he)/2);Ee.rotation.y=-Math.atan2(he-j,B-V),N.add(Ee);const Oe=Math.max(1,Math.round(Pe/.5));for(let We=0;We<=Oe;We++)N.add(p(h(new De(.05,_,.05),o.woodD),V+(B-V)*We/Oe,xe+_/2,j+(he-j)*We/Oe))}}function dt(N,A,xe,_,L,V=.1,j=!0){const B=N.sides[A];return j&&(xe.rotation.y=un),yt(B.sf,xe,gt(A,_),L,j?-(Fn/2+V/2+.01):Fn/2+V/2+.01),xe}const it=(N,A,xe,_,L=0)=>m(N.g,A,xe,_,L,Ht),St=(N,A,xe,_,L=0)=>m(N.g,A,xe,_,L,0),Sn=(N,A,xe)=>dd(N,A,xe),mn=document.createElement("canvas");mn.width=512,mn.height=280;const Xn=new Qc(mn);Xn.colorSpace=Nn;let Cn=i;function E(N=Cn){Cn=N;const A=mn.getContext("2d");if(!A)return;const xe=512,_=N.filter(V=>V==="done").length;A.fillStyle="#2e2422",A.fillRect(0,0,xe,280),A.fillStyle="#e3d5b6",A.font=`800 40px ${pu}`,A.textAlign="left",A.fillText("TASKS",28,58),A.fillStyle="#ffd27a",A.textAlign="right",A.fillText(`${_} / 5`,xe-28,58);const L={done:"#6f9a52",work:"#d9762e",review:"#4f9a96",todo:"#6e6668"};["L","D","B","F","R"].forEach((V,j)=>{const B=28+j*94,he=90;A.fillStyle=L[N[j]??"todo"],A.beginPath(),A.roundRect(B,he,78,96,14),A.fill(),A.fillStyle="rgba(255, 255, 255, 0.22)",A.beginPath(),A.roundRect(B+6,he+6,66,18,8),A.fill(),A.fillStyle="#1e1a1c",A.font=`800 46px ${pu}`,A.textAlign="center",A.fillText(V,B+39,he+70)}),A.fillStyle="#1b1616",A.beginPath(),A.roundRect(28,220,xe-56,28,14),A.fill(),_&&(A.fillStyle="#d9762e",A.beginPath(),A.roundRect(28,220,(xe-56)*_/5,28,14),A.fill()),Xn.needsUpdate=!0}E(),document.fonts&&document.fonts.ready.then(()=>E());function D(){const N=new Re;return N.add(h(new De(2.7,1.65,.1),o.woodD)),N.add(p(new Bt(new ln(2.45,1.35),new Wn({map:Xn,toneMapped:!1})),0,0,.06)),N.add(p(h(new De(2.9,.14,.2),o.wood),0,.9,.02)),N.add(p(k(.18),0,1.08,.06)),N}{const N=Mi.war,A=le(N,{pitch:.62}),xe=Ht+N.wallH;it(A,I(3.4,2,.86),-2.5,-.6);{const _=new ln(3,1.7,26,16),L=_.attributes.position,V=[];for(let B=0;B<L.count;B++){const he=L.getX(B),Pe=L.getY(B),Ee=Math.max(0,Math.sin(he*2.1+1)*Math.cos(Pe*2.7)*.1+Math.sin(he*5+Pe*3)*.03);L.setZ(B,Ee),V.push(...Ee>.08?[.86,.82,.76]:Ee>.03?[.5,.38,.28]:Ee>.005?[.42,.55,.32]:[.32,.5,.62])}_.setAttribute("color",new It(V,3)),_.computeVertexNormals();const j=v(p(h(_,new vo({vertexColors:!0,gradientMap:c}),!1),-2.5,Ht+.91,-.6),-un/2,0,0);A.g.add(j);for(const[B,he,Pe]of[[-.9,-.3,a.red],[.4,.3,"#3f5f8f"],[1,-.4,a.gold],[-.2,-.5,a.red]])A.g.add(p(h(new tt(.012,.012,.24,4),o.dark,!1),-2.5+B,Ht+1.05,-.6+he)),A.g.add(p(h(new De(.12,.07,.01),f(Pe),!1),-2.5+B+.06,Ht+1.13,-.6+he));for(const[B,he]of[[-1.55,-.85],[1.55,.85]])it(A,se(),-2.5+B,-.6+he).position.y=Ht+.9}it(A,oe(),-6.1,-2.6,pd(-6.1,-2.6,-2.5,-.6)),it(A,Q(1.6,[a.redD,a.bone,a.red,a.black,a.redL,a.redD]),-4.6,.6),dt(A,"N",D(),3.8,Ht+1.95,.12),dt(A,"N",Me(),-2.5,Ht+2.2,.1),dt(A,"N",Me(),.9,Ht+2.1,.1),dt(A,"N",re(1,1.9),-5.4,xe-.3,.04),dt(A,"N",re(1,1.9),6.4,xe-.3,.04),dt(A,"W",X(4),.6,Ht,.3),dt(A,"E",ve(a.red),-2,Ht+1.9,.1),dt(A,"E",ve(a.black),1.2,Ht+1.9,.1),it(A,ze(7),6.3,-3.3),it(A,ze(0,.85),-6.7,3.5),it(A,lt(),6.3,1.6,-un/2),it(A,ye(.6),5.3,3.6,.3),it(A,ye(.45),5.9,3.7,.9),it(A,He(.9),-6.6,-.6),it(A,je(),-.9,-2.2),Ae("plaza",...Sn(N,0,7.4),5.8,3.6,-N.ry,.014),St(A,ht(),-4.4,6,.3),St(A,ht(),5.6,5.9,-.2),St(A,qe(3.4),-2.6,5),St(A,qe(3.4),2.6,5),St(A,nt(2.6),-7,6.2),St(A,nt(2.2),7.8,5.4),St(A,ze(0),-6.2,5),St(A,zt(2.4),-3,-6),St(A,He(),4.4,-5.6),St(A,He(.9),5,-6.1),St(A,He(1,!0),3.6,-6.2,.4),St(A,v(X(4),0,un,0),.8,-5.6),St(A,mt(3),-8.6,-1,un/2)}{const N=Mi.library,A=le(N,{pitch:.66,stairHole:[4,4.84,-2,0]}),xe=Ht+N.wallH;for(const V of[-3.6,-1.4])it(A,Mt(2),V,-N.d/2+Fn/2+.27);for(const V of[-2.1,.3])it(A,Mt(2),-N.w/2+Fn/2+.27,V,un/2);const _=wt("books");it(A,_.g,1.8,-1.2),it(A,Ce(.18,4),2.45,-.95).position.y=Ht+.79;{const V=new Re;V.add(p(h(new De(1,.45,.9),f("#5a1f2a")),0,.3,0)),V.add(p(h(new De(.86,.12,.74),f("#7a2a36")),0,.58,.04)),V.add(p(h(new De(1,.95,.22),f("#5a1f2a")),0,.8,-.38));for(const j of[-1,1])V.add(p(h(new De(.2,.6,.9),f("#4a1822")),j*.5,.52,0));it(A,V,-3.3,1.9,.9)}it(A,Q(1.5,["#3a1f3a",a.bone,"#5a2a4a",a.redD,"#e0cfa8","#3a1f3a"]),-1.2,.8);{const V=new Re;V.add(p(h(new tt(.08,.2,1,8),o.woodD),0,.5,0)),V.add(v(p(h(new De(.6,.06,.44),o.wood),0,1.06,0),.35,0,0)),V.add(v(p(h(new De(.5,.03,.36),f("#e6d9bc")),0,1.1,.01),.35,0,0)),it(A,V,2.3,2.5,-.5)}{const V=new Re;V.add(p(h(new tt(.05,.2,.9,10),o.woodD),0,.45,0));const j=p(new Re,0,1.25,0);j.rotation.z=.4;const B=h(new on(.34,24,16),f("#ffffff",{map:l.globe}));j.add(B),j.add(v(h(new An(.4,.02,6,28),o.gold),0,un/2,0)),V.add(j),it(A,V,.5,3),w.push({o:B,axis:"y",v:.25})}{const V=new Re;V.add(p(h(new tt(.16,.26,.9,8),o.woodD),0,.45,0)),V.add(p(h(new on(.22,16,12),d("#5fe0d0",1),!1),0,1.12,0));for(let j=0;j<3;j++){const B=j/3*un*2;g(V,new G(Math.cos(B)*.14,.92,Math.sin(B)*.14),new G(Math.cos(B),2,Math.sin(B)),.3,.03,o.bone,0,5)}it(A,V,3,-3.2)}const L=[];for(const[V,j,B]of[[.2,-3.4,5],[.75,-3.5,3],[-4.2,3.3,4]]){const[he,Pe]=Sn(N,V,j);let Ee=Ht;for(let Oe=0;Oe<B;Oe++){const We=y(.06,.1);L.push({x:he+y(-.03,.03),y:Ee+We/2,z:Pe+y(-.03,.03),sx:y(.32,.42),sy:We,sz:y(.24,.3),ry:N.ry+y(-.3,.3),c:T(e.BOOK_COLS)}),Ee+=We}}s.instanced(s.UNIT_BOX,L,{cast:!0}),it(A,se(),-4.3,3.4).position.y=Ht+.42,it(A,Ce(.5),-4.5,2.9),it(A,Ce(.34),-4.2,2.7),dt(A,"E",re(.9,1.6),-3,xe-.3,.04),dt(A,"S",Me(),1.6,Ht+2.1,.1);{const V=new Re;V.add(p(h(new tt(2.2,2.4,7.6,22),f("#ffffff",{map:S(l.castleWall,3.5,2.4)})),0,3.8,0)),V.add(p(h(new tt(2.6,2.4,.4,22),o.stone),0,7.7,0)),V.add(p(h(new Rn(2.9,3.6,22),f("#ffffff",{map:S(l.roof,5,2)})),0,9.7,0)),V.add(p(k(.45),0,11.8,0));for(const[j,B]of[[.5,2.6],[2,4.6],[3.6,3.4],[5.2,5.6]])V.add(p(v(h(new De(.4,.9,.12),o.pane,!1),0,-j+un/2,0),Math.cos(j)*2.32,B,Math.sin(j)*2.32));V.add(p(v(re(1,2.2),0,.6,0),Math.sin(.6)*2.42,6.8,Math.cos(.6)*2.42)),St(A,V,5.6,3.4)}Ke(A.g,[[-5.8,4.9],[-5.8,7.6],[-9,7.6],[-9,4.9]],.7);for(let V=0;V<10;V++)St(A,Ze(y(.6,.9)),y(-8.6,-6.2),y(5.3,7.1));St(A,rt(),1.2,6.2),St(A,Be(1.6,!0),3,6.7,un),St(A,nt(2.2),-.4,5.6),St(A,Ct(0),-4.6,4.6),St(A,ye(.55),6.2,-1.4,.3),St(A,ye(.4),6.3,-.8,.8),Ae("dirt",...Sn(N,.5,6.4),4.6,2.2,-N.ry,.013),$e(A,4.42,-3.4,-.2,.84),Gt(A.upper.U,[[4,0],[4,-2],[4.84,-2]],.2);for(const V of[-3.6,-1.4,1])at(A,Mt(2),V,-N.d/2+Fn/2+.27);for(const V of[-2.1,.3,2.5])at(A,Mt(2),-N.w/2+Fn/2+.27,V,un/2);at(A,I(2.2,1,.8,o.wood),.2,.7),at(A,ke(),-.4,.6).position.y=1.04,at(A,ke(),.9,.9).position.y=1.04,at(A,p(h(new De(.5,.03,.36),f("#e6d9bc")),0,0,0),.3,.5).position.y=1.03,at(A,Ce(.2),-.6,1).position.y=1,at(A,Ce(.14),.95,.4).position.y=1,at(A,je(),.2,1.6),at(A,je(),-.9,1.5),at(A,Ot(),2.4,2.9,un),at(A,et(),-2.6,2.6),at(A,Et(),2.9,-2.8),at(A,Q(1.3,["#3a1f3a",a.bone,"#5a2a4a",a.redD,"#e0cfa8","#3a1f3a"]),.2,.7),At(A,"S",O(),-.6,1.75,.06),At(A,"E",Me(),2.4,1.8,.1),at(A,lt(),-3.6,3.2,0)}{const N=Mi.studio,A=le(N,{pitch:.58}),xe=Ht+N.wallH,_=wt("paper");it(A,_.g,-2,-1.6);{const Pe=new Re;Pe.add(h(new De(1.6,1.25,.08),o.wood)),Pe.add(p(new Bt(new ln(1.45,1.1),new Wn({map:l.moodboard,toneMapped:!1})),0,0,.05)),dt(A,"N",Pe,1.6,Ht+1.75,.08)}it(A,I(1.2,.7,.74,o.woodL),2.6,-2,.1);for(const[Pe,Ee,Oe]of[[-.35,-.1,"#3f5f8f"],[0,.12,a.red],[.32,-.05,a.gold],[.12,-.2,"#5f8a52"]])it(A,p(h(new tt(.08,.09,.16,12),f(Oe)),0,.08,0),2.6+Pe,-2+Ee).position.y=Ht+.78;for(let Pe=0;Pe<3;Pe++){const Ee=p(h(new De(.8,.6,.04),f(T(["#efe4cc","#e2d4b6"]))),0,.3,0);Ee.rotation.x=-.22,it(A,Ee,3.7-Pe*.1,1.4+Pe*.12,-un/2)}it(A,Ze(1.1),3.8,2.8),it(A,Ze(.9),-3.8,2.9),it(A,Mt(1.6),-N.w/2+Fn/2+.27,.6,un/2),dt(A,"E",re(.9,1.5),.6,xe-.3,.04);const[L,V,j,B]=N.deck;A.g.add(p(h(P(new De(V-L,.2,B-j),2.6),f("#ffffff",{map:l.planks})),(L+V)/2,.1,(j+B)/2));const he=p(new Re,0,.2,0);A.g.add(he),Ke(he,[[L,j+.1],[L,B],[-2,B]],.85),Ke(he,[[3.4,B],[V,B],[V,j+.1]],.85),m(he,Je(),-1.5,5.3,Math.atan2(-2.4- -1.5,6.2-5.3)),m(he,Be(1.6,!0),3,4.4,0),m(he,Ze(1),-3.7,4),m(he,Ze(.8),3.8,7.1),m(he,Ct(0),-3.9,7.3),m(he,p(h(new tt(.16,.14,.3,10),o.wood),0,.15,0),-3,5),m(he,p(h(new tt(.14,.12,.26,10),o.red),0,.13,0),-2.7,4.6);for(let Pe=0;Pe<14;Pe++)St(A,p(h(new on(.14,8,6),f(T([a.red,a.bone,"#d98a3a",a.redL]))),0,.14,0),y(-3.5,3.5),y(-5.2,-4.2));St(A,nt(2),4.9,-4.6)}const Y=wt("screen"),Z=wt("screen");{const N=Mi.workshop,A=le(N,{pitch:.6,chimney:[-4,-1.6]}),xe=Ht+N.wallH;it(A,Y.g,-3,-1.4),it(A,Z.g,2,-1.4),it(A,Et(),-5,2.6);{const _=new Re;for(const L of[.9,1.5])_.add(p(h(new De(2.4,.06,.4),o.wood),0,L,0));for(const L of[-1,1])_.add(p(h(new De(.06,1.7,.4),o.woodD),L*1.2,.85,0));for(let L=0;L<7;L++)_.add(p(Ge(T(["#5fb8c8","#8fbf5a","#d98a3a","#9a7ac8","#5fe0d0"])),-1+L*.32,.93+L%2*.6,0));_.add(p(k(.14),.9,1.65,0)),it(A,_,-.5,-N.d/2+Fn/2+.25)}{const _=I(2,.8,.86,o.woodD);_.add(p(ge(),.4,.9,0)),_.add(v(p(h(new tt(.02,.02,.4,6),o.wood),-.5,.92,.1),un/2,0,.4)),it(A,_,3.9,-3.2)}{const _=new Re;_.add(p(h(new De(.9,.8,.8),o.iron),0,.4,0)),_.add(p(h(new ln(.4,.3),d("#ff7a2a",1.8),!1),0,.35,.41)),_.add(p(h(new tt(.1,.1,2.2,8),o.iron),0,1.9,-.2)),it(A,_,-5.2,.7,un/2)}for(const[_,L,V,j]of[[4.2,1.7,.4,a.gold],[3.5,1.35,.26,a.ironL]]){const B=new Re;B.add(v(h(new tt(V,V,.1,18),f(j)),un/2,0,0));for(let he=0;he<10;he++){const Pe=he/10*un*2;B.add(p(h(new De(.12,.12,.1),f(j)),Math.cos(Pe)*(V+.05),Math.sin(Pe)*(V+.05),0))}dt(A,"N",B,_,Ht+L,.1),w.push({o:B,axis:"z",v:j===a.gold?.6:-.9})}dt(A,"W",X(4),-1.2,Ht,.3),dt(A,"S",re(1,1.7),-2.4,xe-.3,.04),dt(A,"S",ve(a.red),2.6,Ht+1.8,.1),it(A,He(),-5.2,-3.2),it(A,ye(.6),-4.6,-3.4,.3),it(A,ye(.6),5,3.2,.2),it(A,be(),4.3,3.4),Ae("dirt",...Sn(N,0,6.2),6.6,2.8,-N.ry,.013),St(A,zt(2.6),-2.6,5.4),St(A,st(),2.6,6.2,.4);{const _=new Re;_.add(p(h(new tt(.4,.45,.6,12),o.woodL),0,.3,0)),_.add(v(p(h(new tt(.03,.03,.7,6),o.woodD),.1,.8,0),0,0,.5)),_.add(v(p(h(new De(.26,.18,.04),o.ironL),-.08,1.1,0),0,0,.5)),St(A,_,-5,5.6)}St(A,He(),5.2,5),St(A,He(.85),5.8,5.6),St(A,nt(2.4),-6.6,6.8),St(A,ze(0,.9),7.4,-1.4)}let de;{const N=Mi.tavern,A=le(N,{pitch:.6,chimney:[-1.5,-3.1],stairHole:[-5.34,-4.44,-2.8,-.5]}),xe=Ht+N.wallH;{const _=new Re;_.add(p(h(new De(.9,1.1,5),o.wood),0,.55,0)),_.add(p(h(new De(1.1,.08,5.2),o.woodL),0,1.14,0));for(let V=0;V<5;V++)_.add(p(h(new De(.02,.9,.9),o.woodD),-.46,.5,-2+V));for(let V=0;V<6;V++)_.add(p(Ge(T(["#4f7a4a","#8a2a24","#b08a3e","#3f5f8f"])),y(-.2,.2),1.18,-2.2+V*.8));_.add(p(k(.2),0,1.3,2.3)),it(A,_,4.1,-.6);const L=new Re;for(const V of[1.5,2])L.add(p(h(new De(.3,.05,4),o.wood),0,V,0));for(let V=0;V<10;V++)L.add(p(Ge(T(["#4f7a4a","#8a2a24","#b08a3e","#3f5f8f","#5fb8c8"])),0,V%2?2.03:1.53,-1.8+V*.4));it(A,L,5.12,-.6),it(A,He(.9,!0),4.85,2.6,un/2),it(A,He(.9,!0),4.85,3.4,un/2)}{const _=new Re;_.add(p(h(P(new De(2.6,2,.9),1.4),o.stone),0,1,0)),_.add(p(h(new De(2.9,.18,1.1),o.wood),0,2.05,.05)),_.add(p(h(new ln(1.2,.8),d("#ff7a2a",2),!1),0,.55,.46)),_.add(p(rt(),0,0,.85)),_.add(p(k(.22),0,2.32,.1)),de=new Xi("#ff9a4a",12,9,2),de.position.set(0,.9,1.2),_.add(de),ee(_,0,.3,.3,1.4),it(A,_,-1.5,-N.d/2+Fn/2+.46)}it(A,_e(),-2.2,.8),it(A,je(),-3.1,.8),it(A,je(),-1.3,.8),it(A,_e(.65),1,2.3),it(A,je(),.1,2.3),it(A,je(),1.9,2.3),it(A,je(),1,3.2);for(const[_,L]of[[-2.4,.6],[-1.9,1],[1.2,2.1],[.8,2.5]])it(A,Ye(),_,L).position.y=Ht+.8;it(A,je(),3.2,-2.4),dt(A,"N",Me(),2.6,Ht+2.1,.1),dt(A,"S",ve(a.black),-3,Ht+1.9,.1),dt(A,"S",re(.9,1.6),1.6,xe-.3,.04),dt(A,"W",Me(),-2.6,Ht+2.2,.1),Ae("dirt",...Sn(N,-.5,6.4),4.8,2.6,-N.ry,.013),St(A,I(3.6,.9,.8,o.woodL),.4,6.55),St(A,Be(3.6,!1),.4,5.75),St(A,Be(3.6,!1),.4,7.35,un);for(const[_,L]of[[-.6,6.4],[.8,6.7],[1.6,6.4]])St(A,Ye(),_,L).position.y=.84;Ke(A.g,[[-4.6,6.6],[-4.6,8.6],[3.6,8.6],[3.6,4.3]],.9);for(const[_,L]of[[-4.6,8.6],[3.6,8.6],[3.6,4.3]])St(A,p(h(new tt(.06,.08,2.6,6),o.woodD),0,1.3,0),_,L);R(A.g,[[-4.6,8.6],[3.6,8.6],[3.6,4.3]],2.5,.35),St(A,He(),3,5.2),St(A,He(.8,!0),2.6,7.9,.3),St(A,b("TAVERN"),-6.4,3.6,-un/2),St(A,nt(2.2),-8.4,5.6),$e(A,-4.89,-3.6,-.6,.9),Gt(A.upper.U,[[-4.44,-.5],[-4.44,-2.8],[-5.34,-2.8]],.2);for(const[_,L]of[[-2.6,a.red],[.8,"#3f5f8f"],[4,a.redD]])at(A,z(L),_,-2.75),at(A,lt(),_+.95,-3.4,un/2).scale.setScalar(.7),at(A,we(.8,1.6),_-.5,-1.35),at(A,Ce(.16),_-.62,-3.55);for(const _ of[-.9,2.4])at(A,ie(2.5),_,-2.6);{const _=h(new ln(8.6,1.1),f(a.redD),!1);_.rotation.x=-un/2,at(A,_,.4,.9).position.y=.212}at(A,me(),.8,3.45,un),at(A,Be(1.6,!0),2.8,3.4,un),at(A,I(.9,.7,.8,o.woodL),4.4,1.6),at(A,je(),4.4,2.4),at(A,Ce(.16,0),4.5,1.5).position.y=1;{const _=new Re;_.add(p(h(new tt(.06,.12,.8,8),o.woodD),0,.4,0)),_.add(p(h(new tt(.28,.2,.14,14),f("#b8b0a8")),0,.86,0)),_.add(v(p(h(new Ci(.24,14),f("#5f8fa8"),!1),0,.92,0),-un/2,0,0)),at(A,_,-2.2,3.3)}at(A,Ze(.9),-3.6,3.3),At(A,"S",ve(a.red),-1.2,1.7,.1),At(A,"E",re(.9,1.5),1.6,2.5,.04)}return{HOUSES:fe,buildHouse:le,inH:it,outH:St,onWall:dt,W2:Sn,deskF:Y,deskB:Z,hearthLight:de,drawBoard:E}}const{PI:_n}=Math;function ba(s,e,t){let n=1e9;for(let i=0;i<t.length-1;i++){const[r,o]=t[i],[a,l]=t[i+1],c=a-r,u=l-o,f=c*c+u*u||1,d=Math.max(0,Math.min(1,((s-r)*c+(e-o)*u)/f));n=Math.min(n,Math.hypot(s-r-c*d,e-o-u*d))}return n}function hd(s,e,t,n){const i=t?[...s,s[0]]:s,r=[],o=[],a=[];let l=0;for(let u=0;u<i.length;u++){const f=i[Math.max(0,u-1)],d=i[Math.min(i.length-1,u+1)];let h=d[0]-f[0],p=d[1]-f[1];if(t&&(u===0||u===i.length-1)){const T=s[s.length-1],S=s[1];h=S[0]-T[0],p=S[1]-T[1]}const v=Math.hypot(h,p)||1,m=-p/v,g=h/v,y=i[u];if(u>0){const T=i[u-1];l+=Math.hypot(y[0]-T[0],y[1]-T[1])}if(r.push(y[0]+m*e/2,n,y[1]+g*e/2,y[0]-m*e/2,n,y[1]-g*e/2),o.push(0,l,1,l),u>0){const T=u*2;a.push(T-2,T,T-1,T-1,T,T+1)}}const c=new fn;return c.setAttribute("position",new It(r,3)),c.setAttribute("uv",new It(o,2)),c.setIndex(a),c.computeVertexNormals(),c}async function Sb(s,e,t){const{scene:n,TEX:i,toon:r,mesh:o,at:a,rot:l,tiled:c,rnd:u,rr:f,pick:d,wallUV:h,nrm:p,M:v,instanced:m}=s,{SPINNERS:g,plantFlora:y,skullPole:T,totem:S,brazier:P,hay:C}=e,M=new G(-62,27,70).normalize(),w=new Bt(new on(600,32,16),new oi({side:Qn,depthWrite:!1,fog:!1,uniforms:{zen:{value:new vt("#2b3b78")},mid:{value:new vt("#7f8fc4")},hor:{value:new vt("#f2aa7c")},low:{value:new vt("#c98a72")},sunCol:{value:new vt("#ffa864")},sunDir:{value:M}},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 zen, mid, hor, low, sunCol, sunDir; varying vec3 vDir;
    void main() {
      vec3 d = normalize(vDir); float h = d.y;
      vec3 c = h > 0.0 ? mix(mix(hor, mid, smoothstep(0.0, 0.22, h)), zen, smoothstep(0.22, 0.85, h)) : mix(hor, low, smoothstep(0.0, -0.35, h));
      float s = max(dot(d, sunDir), 0.0);
      c += sunCol * (pow(s, 6.0) * 0.45 + pow(s, 90.0) * 0.8 + pow(s, 2000.0) * 6.0);
      gl_FragColor = vec4(c * 1.2, 1.0);
    }`}));w.renderOrder=-100,w.frustumCulled=!1,n.add(w);const k=new Uu("#d6a487",230,640);n.fog=k;const F=new Mg("#9aa8d8","#4a3428",1.05);n.add(F);const K=new cp("#ffb070",2.3);K.position.copy(M).multiplyScalar(110),K.castShadow=!0,K.shadow.mapSize.set(4096,4096),Object.assign(K.shadow.camera,{left:-70,right:70,top:66,bottom:-66,near:1,far:260}),K.shadow.camera.updateProjectionMatrix(),K.shadow.bias=-5e-4,K.shadow.normalBias=.05,n.add(K);const ne=new Do;for(let O=0;O<=160;O++){const Je=O/160*_n*2,Ge=io(Je),ge=Math.cos(Je)*Ge,be=-Math.sin(Je)*Ge;O===0?ne.moveTo(ge,be):ne.lineTo(ge,be)}const ee=new Ka(ne,{depth:2.4,bevelEnabled:!0,bevelThickness:.5,bevelSize:.7,bevelSegments:3,curveSegments:4});ee.rotateX(-_n/2);const I=c(i.grass,1/9,1/9);function se(O,Je){const Ge=i.strata.clone();return Ge.wrapS=bi,Ge.wrapT=ri,Ge.repeat.set(1/8,-1/(Je-O)),Ge.offset.set(0,Je/(Je-O)),Ge.needsUpdate=!0,r("#ffffff",{map:Ge})}const oe=new Bt(ee,[r("#ffffff",{map:I}),se(-1.9,1.5)]);oe.position.y=-2.9,oe.receiveShadow=!0,n.add(oe);const Q=rb(s,await t);n.add(Q.underside);for(const O of["walls","towers","gate"])n.add(Q[O]);const Me=r("#fff4ea",{emissive:"#e8c8b0",emissiveIntensity:.25}),re=new on(1,16,12),X=new Re;function ve(O){const Je=(ge,be,st)=>ge.set(be).lerp(new vt(st),O),Ge=w.material.uniforms;for(const ge of["zen","mid","hor","low","sunCol"])Je(Ge[ge].value,Qi[ge],ji[ge]);Je(k.color,Qi.fog,ji.fog),Je(F.color,Qi.sky,ji.sky),Je(F.groundColor,Qi.ground,ji.ground),F.intensity=Er.lerp(Qi.skyLight,ji.skyLight,O),Je(K.color,Qi.sun,ji.sun),K.intensity=Er.lerp(Qi.sunLight,ji.sunLight,O),Je(Me.color,Qi.cloudBody,ji.cloudBody),Je(Me.emissive,Qi.cloud,ji.cloud)}n.add(X);for(let O=0;O<22;O++){const Je=O/22*_n*2+f(-.12,.12),Ge=f(100,260),ge=f(1.6,3.2),be=new Re;for(let st=0;st<7;st++){const _e=new Bt(re,Me),Ye=f(1.6,2.8)*ge;_e.scale.set(Ye,Ye*.7,Ye),_e.position.set(f(-3.5,3.5)*ge,f(-.3,1.2)*ge,f(-1.8,1.8)*ge),be.add(_e)}be.position.set(Math.cos(Je)*Ge,f(-45,28),Math.sin(Je)*Ge),X.add(be)}{const O=[],Je=[],Ge=[];for(let ge=0;ge<420;ge++){const be=ge/420*_n*2+f(-.006,.006),st=io(be);if(u()<.55){const _e=f(.5,2.8),Ye=f(-.55,-1.8);O.push({x:Math.cos(be)*(st+.8),y:Ye-_e/2,z:Math.sin(be)*(st+.8),sx:f(.7,1.3),sy:_e,sz:f(.7,1.3),rx:_n+f(-.12,.12),rz:f(-.12,.12),c:d(["#4a3424","#3e2c20","#4f6a3a","#5a4a30"])})}ge%2===0&&Je.push({x:Math.cos(be)*(st+.3),y:-.06,z:Math.sin(be)*(st+.3),sx:f(.5,.8),sy:f(.18,.28),sz:f(.5,.8),c:d(["#5f7f42","#6a8a48","#55753c"])})}for(let ge=0;ge<7;ge++){const be=f(0,_n*2),st=io(be)+f(4,12);Ge.push({x:Math.cos(be)*st,y:f(-14,-4),z:Math.sin(be)*st,s:f(.8,2.2)})}m(new Rn(.06,1,4),O,{}),m(new on(1,10,6),Je,{});for(const ge of Ge){const be=new Re;be.add(a(o(new Vi(1.2*ge.s,0),r("#6e5240")),0,-.4*ge.s,0)),be.add(a(o(new tt(1*ge.s,1.1*ge.s,.3*ge.s,9),r("#6f8b49")),0,.5*ge.s,0)),u()<.6&&be.add(a(e.tree(d(["pine","autumn","dead"]),.5*ge.s),0,.6*ge.s,0)),be.position.set(ge.x,ge.y,ge.z),be.rotation.y=f(0,6),n.add(be)}}const ze=se(-.75,1.35),lt={ruin:{trees:["tree_pine","tree_spruce","tree_dead","tree_pine","tree_oak"],clear:[[-.25,-.1,.32],[.35,.3,.3],[.1,.5,.14]]},farm:{trees:["tree_oak","tree_fruit","tree_maple","tree_birch","tree_fruit"],clear:[[-.2,-.15,.32],[.3,.25,.46],[.35,-.45,.22],[.05,.55,.12]]},shrine:{trees:["tree_cherry","tree_maple","tree_cherry","tree_cypress"],clear:[[0,0,.45]]},falls:{trees:["tree_pine","tree_spruce","tree_birch","tree_willow","tree_spruce"],clear:[[.25,.3,.33],[.52,.52,.26]]}},ye=["bush_round","bush_round","bush_flower","bush_berry","bush_fern","bush_grass"];function He(O,Je,Ge,ge,be){y(Je,Ge,O.position.x+ge,O.position.z+be,O.position.y)}function je(O,Je,Ge,ge){const{trees:be,clear:st}=lt[Ge],_e=Je/10,Ye=[...st.map(([b,z,we])=>[b,z,we]),...ge.map(([b,z])=>[b,z,.16])],R=(b,z,we)=>{for(let ie=0;ie<60;ie++){const me=f(0,_n*2),Ae=f(b,z),fe=Math.cos(me)*Ae,Se=Math.sin(me)*Ae;if(Ye.every(([Fe,q,Te])=>Math.hypot(fe-Fe,Se-q)>Te+we))return Ye.push([fe,Se,we]),[fe*Je,Se*Je]}return null};for(let b=0;b<7;b++){const z=R(.3,.74,.12);z&&y(be[b%be.length],f(1,1.3)*_e,O.position.x+z[0],O.position.z+z[1],O.position.y)}for(let b=0;b<9;b++){const z=R(.15,.78,.05);z&&y(d(ye),f(.75,1.25)*_e,O.position.x+z[0],O.position.z+z[1],O.position.y)}}const ht=c(i.water,1,4);function qe(O,Je,Ge,ge,be,st){const _e=new Re;_e.position.set(O,Je,Ge),n.add(_e);const Ye=new Do;for(let we=0;we<=56;we++){const ie=we/56*_n*2,me=ge*(1+.12*Math.sin(3*ie+st)+.07*Math.sin(5*ie+2*st));we===0?Ye.moveTo(Math.cos(ie)*me,-Math.sin(ie)*me):Ye.lineTo(Math.cos(ie)*me,-Math.sin(ie)*me)}const R=new Ka(Ye,{depth:1.4,bevelEnabled:!0,bevelThickness:.35,bevelSize:.5,bevelSegments:2,curveSegments:3});R.rotateX(-_n/2),_e.add(a(new Bt(R,[r("#ffffff",{map:I}),ze]),0,-1.75,0));const b=o(new Rn(ge*.95,ge*2.3,12,3),r("#6e5240"),!1);b.rotation.x=_n,b.position.y=-2.1-ge*1.15,_e.add(b);for(let we=0;we<14;we++){const ie=f(0,_n*2),me=f(.2,.9);_e.add(a(l(o(new Vi(f(.8,2)*(ge/10),0),r(d(["#6e5240","#5f4636","#7a5c47"]))),f(0,3),f(0,3),0),Math.cos(ie)*ge*.95*me,-2.1-(1-me)*ge*2.3,Math.sin(ie)*ge*.95*me))}for(let we=0;we<26;we++){const ie=f(0,_n*2),me=f(.6,2.4);_e.add(a(l(o(new Rn(.07,me,4),r("#4a3424")),_n,0,0),Math.cos(ie)*ge*1.02,-.6-me/2,Math.sin(ie)*ge*1.02))}const z=ge/10;if(be==="ruin"){const we=a(new Re,-ge*.25,0,-ge*.1);we.add(a(o(new tt(1.7*z,1.9*z,5.5*z,14),r("#ffffff",{map:c(i.castleWall,2.5,1.6)})),0,2.75*z,0));for(let me=0;me<7;me++){const Ae=me/7*_n*2;we.add(a(o(new De(.7*z,f(.4,1.6)*z,.5*z),v.stone),Math.cos(Ae)*1.6*z,5.6*z,Math.sin(Ae)*1.6*z))}we.add(a(o(new De(.4*z,1*z,.1),v.pane,!1),0,2.6*z,1.85*z)),_e.add(we);for(const me of[-1,1])_e.add(a(o(new De(.7*z,3.2*z,.7*z),v.stone),ge*.35+me*1.3*z,1.6*z,ge*.3));_e.add(a(o(new De(3.3*z,.6*z,.7*z),v.stone),ge*.35,3.4*z,ge*.3)),_e.add(a(T(2.4),ge*.1,0,ge*.5));const ie=[[.5,-.5,"tree_pine"],[-.6,.5,"tree_maple"],[.2,.6,"tree_dead"]];for(const[me,Ae,fe]of ie)He(_e,fe,1.2*z,me*ge,Ae*ge);je(_e,ge,be,[[.5,-.5],[-.6,.5],[.2,.6]])}else if(be==="farm"){const we=a(new Re,-ge*.2,0,-ge*.15);we.add(a(o(h(new De(3.6*z,2.2*z,2.8*z),2.2*z,1.3),v.plankWall),0,1.1*z,0));const ie=new tt(2.1*z,2.1*z,4*z,3,1);we.add(a(l(o(ie,r("#ffffff",{map:i.roof})),0,0,_n/2),0,2.2*z+.9*z,0)),we.add(a(o(new De(.8*z,1.5*z,.1),v.woodD),0,.75*z,1.42*z)),we.add(a(o(new De(.6*z,.6*z,.1),v.pane,!1),1.1*z,1.3*z,1.42*z)),_e.add(we);const me=o(new ln(ge*.8,ge*.5),r("#ffffff",{map:i.field}),!1);me.rotation.x=-_n/2,me.position.set(ge*.3,.03,ge*.25),_e.add(me);const Ae=a(new Re,ge*.35,0,-ge*.45);Ae.add(a(o(new tt(.8*z,1.2*z,4*z,12),r("#e3d5b6")),0,2*z,0)),Ae.add(a(o(new Rn(1.2*z,1.4*z,12),r("#ffffff",{map:i.roof})),0,4.7*z,0));const fe=a(new Re,0,3.6*z,1*z);for(let Se=0;Se<4;Se++){const Fe=new Re;Fe.rotation.z=Se*_n/2,Fe.add(a(o(new De(.5*z,2.6*z,.04),r("#e3d5b6",{side:wn})),.3*z,1.5*z,0)),fe.add(Fe)}Ae.add(fe),g.push({o:fe,axis:"z",v:.4}),_e.add(Ae),He(_e,"tree_maple",1.1*z,-ge*.55,ge*.4),_e.add(a(C(.5*z),ge*.05,0,ge*.55)),je(_e,ge,be,[[-.55,.4]])}else if(be==="shrine"){for(let ie=0;ie<6;ie++){const me=ie/6*_n*2;_e.add(a(l(o(new De(.7*z,f(2,3)*z,.5*z),v.stone),0,-me,f(-.1,.1)),Math.cos(me)*3*z,1.2*z,Math.sin(me)*3*z))}_e.add(S(4*z));for(const ie of[.8,3.9])_e.add(a(P(0,1.2*z),Math.cos(ie)*1.8*z,0,Math.sin(ie)*1.8*z));const we=[[.6,.4],[-.5,-.5],[.4,-.6]];for(const[ie,me]of we)He(_e,"tree_maple",1.1*z,ie*ge,me*ge);je(_e,ge,be,we)}else{const we=[[-.5,-.3,"tree_pine"],[-.2,-.6,"tree_pine"],[.4,-.4,"tree_oak"],[-.6,.3,"tree_maple"]];for(const[Ae,fe,Se]of we)He(_e,Se,1.2*z,Ae*ge,fe*ge);je(_e,ge,be,we),_e.add(a(l(o(new Ci(ge*.28,24),r("#5c96b4",{emissive:"#2c5a72",emissiveIntensity:.35}),!1),-_n/2,0,0),ge*.25,.04,ge*.3));const ie=new Bt(new ln(1.8*z,ge*3.2),new Wn({map:ht,color:"#acb5c8",transparent:!0,opacity:.85,side:wn,depthWrite:!1}));ie.position.set(ge*.62,-ge*1.6,ge*.62),ie.rotation.y=_n/4,_e.add(ie);const me=o(new ln(1.2*z,ge*.55),r("#6fa9c9"),!1);me.rotation.set(-_n/2,0,-_n/4),me.position.set(ge*.45,.05,ge*.45),_e.add(me)}return _e}qe(-150,6,-105,11,"ruin",.4),qe(165,-4,-60,13,"farm",1.7),qe(115,20,135,9,"shrine",2.9),qe(-165,-14,85,12,"falls",4.1);const nt={};function zt(O){const Je=nt[O];if(Je)return Je;const Ge={dirt:i.dirt,sand:i.sand,plaza:i.plaza,field:i.field}[O],ge=s.canvasTex(256,256,(st,_e,Ye)=>{const R=st.createRadialGradient(_e/2,Ye/2,_e*.3,_e/2,Ye/2,_e/2);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(1,"rgba(255,255,255,0)"),st.fillStyle=R,st.fillRect(0,0,_e,Ye)});ge.wrapS=ge.wrapT=ri;const be={src:Ge,mask:ge};return nt[O]=be,be}let mt=0;function Mt(O,Je,Ge,ge,be,st=0,_e=.012,Ye=4){const R=zt(O),b=c(R.src,ge*2/Ye,be*2/Ye),z=new Bt(new ln(ge*2,be*2),r("#ffffff",{map:b,alphaMap:R.mask,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1-mt}));return z.rotation.set(-_n/2,0,st),z.position.set(Je,_e,Ge),z.receiveShadow=!0,z.renderOrder=-10+mt++*.01,n.add(z),z}const wt={cobble:[i.tCobble,4,.1,"tCobble"],flag:[i.tFlag,4,.1,"tFlag"],dirt:[i.tDirt,6,.45,"tDirt"]},Ce={},Ke=O=>{const Je=Math.max(0,Math.min(1,O));return Je*Je*(3-2*Je)},Ze=[],rt=O=>O==="cobble"||O==="flag",Be=O=>O.closed?[...O.line,O.line[0]]:O.line;function Ct(O,Je){let Ge=null,ge=1e9;for(const be of Fs){if(be===Je||be.kind==="stones")continue;const st=ba(O[0],O[1],Be(be))-be.w/2;st<ge&&(ge=st,Ge=be)}return ge<.6?Ge:null}function ke(O,Je,Ge){const ge=Be(Ge),be=Ge.w/2+.02,st=Je?[...O].reverse():[...O];let _e=0;for(;_e<st.length-2&&ba(st[_e][0],st[_e][1],ge)<be;)_e++;if(_e===0)return null;let Ye=st[_e-1],R=st[_e];for(let we=0;we<12;we++){const ie=[(Ye[0]+R[0])/2,(Ye[1]+R[1])/2];ba(ie[0],ie[1],ge)<be?Ye=ie:R=ie}const z=[[(Ye[0]+R[0])/2,(Ye[1]+R[1])/2],...st.slice(_e)];return Je?z.reverse():z}function Ot(O,Je){const Ge=O.kind;let ge=Be(O);const be=O.closed?[!1,!1]:[!O.refs[0],!O.refs[O.refs.length-1]];if(!O.closed&&rt(Ge))for(const ce of[0,1]){if(!be[ce])continue;const Ve=ce?ge[ge.length-1]:ge[0],te=Ct(Ve,O);if(!te||te.kind===Ge||!rt(te.kind))continue;const J=ke(ge,ce===1,te);if(!J)continue;ge=J,be[ce]=!1;const ue=ce?ge[ge.length-1]:ge[0],Le=ce?ge[ge.length-2]:ge[1],x=Math.hypot(ue[0]-Le[0],ue[1]-Le[1])||1;Ze.push({x:ue[0],z:ue[1],tx:(ue[0]-Le[0])/x,tz:(ue[1]-Le[1])/x,w:O.w,kind:Ge})}const st=ge.length,[_e,Ye,R,b]=wt[Ge],z=[0];for(let ce=1;ce<st;ce++){const Ve=ge[ce],te=ge[ce-1];z.push(z[ce-1]+Math.hypot(Ve[0]-te[0],Ve[1]-te[1]))}const we=z[st-1],ie=.02+Je*.0015,me=[],Ae=[],fe=[],Se=[];for(let ce=0;ce<st;ce++){const Ve=ge[Math.max(0,ce-1)],te=ge[Math.min(st-1,ce+1)];let J=te[0]-Ve[0],ue=te[1]-Ve[1];if(O.closed&&(ce===0||ce===st-1)){const gt=ge[st-2],At=ge[1];J=At[0]-gt[0],ue=At[1]-gt[1]}const Le=Math.hypot(J,ue)||1,x=-ue/Le,H=J/Le;let $=1,U=1;if(!O.closed)for(const gt of[0,1]){const At=gt?we-z[ce]:z[ce];be[gt]&&($=Math.max($,1+.5*(1-Ke(At/2.4))),U=Math.min(U,Ke(At/2.2)))}const ae=O.w/2*$,le=[-(ae+R),-(ae-R),ae-R,ae+R],$e=[0,U,U,0],yt=ge[ce];for(let gt=0;gt<4;gt++){const At=yt[0]+x*le[gt],at=yt[1]+H*le[gt];me.push(At,ie,at),Ae.push(At/Ye,at/Ye),fe.push(1,1,1,$e[gt])}if(ce>0)for(let gt=0;gt<3;gt++){const At=(ce-1)*4+gt,at=At+1,Gt=ce*4+gt,dt=Gt+1;Se.push(at,dt,At,At,dt,Gt)}}const Fe=new fn;Fe.setAttribute("position",new It(me,3)),Fe.setAttribute("uv",new It(Ae,2)),Fe.setAttribute("color",new It(fe,4)),Fe.setIndex(Se),Fe.computeVertexNormals();let q=Ce[Ge];q||(q=r("#ffffff",{map:_e,normalMap:p(b,Ge==="dirt"?1:1.8),vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),Ce[Ge]=q);const Te=new Bt(Fe,q);Te.receiveShadow=!0,Te.renderOrder=-5+Je*.01,n.add(Te)}const et=[];function Et(O){const Je=O.length,Ge=O.map(([_e,Ye])=>ba(_e,Ye,Ua)<1.35);if(!Ge.some(Boolean))return[{pts:[...O],closed:!0}];const ge=Ge.findIndex((_e,Ye)=>!_e&&Ge[(Ye-1+Je)%Je]),be=[];let st=[];for(let _e=0;_e<=Je;_e++){const Ye=(ge+_e)%Je;if(!Ge[Ye]&&_e<Je){st.push(O[Ye]);continue}if(st.length>1&&be.push({pts:st,closed:!1}),_e<Je&&Ge[Ye]&&st.length){let R=_e;for(;R<Je&&Ge[(ge+R)%Je];)R++;const b=st[st.length-1],z=O[(ge+R)%Je],we=z[0]-b[0],ie=z[1]-b[1],me=Math.hypot(we,ie);et.push({x:(b[0]+z[0])/2,z:(b[1]+z[1])/2,ang:Math.atan2(-ie,we),len:me})}st=[]}return be}Fs.forEach((O,Je)=>{if(O.kind!=="stones"){Ot(O,Je);return}const Ge=i.roadStones.clone();Ge.wrapS=ri,Ge.wrapT=bi,Ge.repeat.set(1,1/1.3),Ge.needsUpdate=!0;const ge=r("#ffffff",{map:Ge,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6});for(const be of Et(O.line)){const st=new Bt(hd(be.pts,O.w,be.closed,.03),ge);st.receiveShadow=!0,n.add(st)}});{const O=(R,b,z,we,ie,me)=>{const Ae=ie-z,fe=me-we,Se=Ae*Ae+fe*fe||1,Fe=Math.max(0,Math.min(1,((R-z)*Ae+(b-we)*fe)/Se));return Math.hypot(R-z-Ae*Fe,b-we-fe*Fe)},Je=(R,b,z,we)=>{for(const ie of Fs){if(ie===z)continue;const me=Be(ie),Ae=ie.w/2+we;for(let fe=0;fe<me.length-1;fe++){const Se=me[fe],Fe=me[fe+1];if(!(Math.abs(Se[0]-R)>Ae+1||Math.abs(Se[1]-b)>Ae+1)&&O(R,b,Se[0],Se[1],Fe[0],Fe[1])<Ae)return!0}}return!1},Ge=[1.5708,-1.6284,-.7646,.1159,-3.0065,2.36],ge=(R,b)=>{const z=Math.hypot(R,b),we=Math.atan2(b,R);if(z>7.4&&z<9&&Ge.some(ie=>{let me=Math.abs(we-ie)%(2*_n);return me=Math.min(me,2*_n-me),me*z<1.45}))return!0;for(const ie of Oa)if(ie.kind==="house"){const[me,Ae]=yo(ie,R,b);if(Math.abs(me)<ie.w/2+.9&&Math.abs(Ae)<ie.d/2+.9||ie.deck&&me>ie.deck[0]-.5&&me<ie.deck[1]+.5&&Ae>ie.deck[2]&&Ae<ie.deck[3]+.5)return!0}else if(Math.hypot(R-ie.x,b-ie.z)<ie.r+.6)return!0;for(const ie of mu)if(ie.kind==="hut"){const[me,Ae]=yo(ie,R,b);if(Math.abs(me)<ie.w/2+.9&&Math.abs(Ae)<ie.d/2+.9)return!0}else if(Math.hypot(R-ie.x,b-ie.z)<(ie.r||2)+.4)return!0;return Math.hypot(R,b)>io(Math.atan2(b,R))-1.2},be=[],st=[],_e=r("#5a4030",{transparent:!0,opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8});for(const R of Fs){if(R.kind==="stones")continue;const b=Be(R),z=R.kind!=="dirt",we=ie=>{const me=b[Math.max(0,ie-1)],Ae=b[Math.min(b.length-1,ie+1)],fe=Math.hypot(Ae[0]-me[0],Ae[1]-me[1])||1;return[-(Ae[1]-me[1])/fe,(Ae[0]-me[0])/fe]};for(let ie=0;ie<b.length;ie++){const[me,Ae]=we(ie),fe=Math.atan2(me,Ae)+_n/2,Se=b[ie];for(const Fe of[-1,1]){const q=R.w/2+.07,Te=Se[0]+me*Fe*q,ce=Se[1]+Ae*Fe*q;if(!(ge(Te,ce)||Je(Te,ce,R,.25))&&(z&&be.push({x:Te,y:.04,z:ce,sx:.2,sy:.13,sz:f(.4,.47),ry:fe+f(-.04,.04),c:R.kind==="flag"?d(["#8a7a70","#7e6f66","#94857a"]):d(["#9a8f86","#8a8078","#a39a90"])}),ie%3===0&&u()<.7)){const Ve=q+(z?.25:.1)+f(0,.35),te=Se[0]+me*Fe*Ve,J=Se[1]+Ae*Fe*Ve;if(!ge(te,J)&&!Je(te,J,R,.2)){const ue=d(["#5f7f42","#6a8a48","#55753c","#7a9450"]);for(let Le=0;Le<5;Le++)st.push({x:te+f(-.15,.15),y:.11,z:J+f(-.15,.15),rx:f(-.4,.4),rz:f(-.4,.4),sy:f(.7,1.3),c:ue})}}}}if(!z&&R.w>1.5)for(const ie of[-1,1]){const me=b.map((fe,Se)=>{const[Fe,q]=we(Se);return[fe[0]+Fe*ie*.45,fe[1]+q*ie*.45]}),Ae=new Bt(hd(me,.18,!1,.035),_e);Ae.receiveShadow=!0,Ae.renderOrder=-4,n.add(Ae)}}for(const R of Ze){const b=-R.tz,z=R.tx,we=Math.max(2,Math.round((R.w+.3)/.42));for(let ie=0;ie<we;ie++){const me=-((R.w+.3)/2)+(ie+.5)*(R.w+.3)/we;be.push({x:R.x+b*me-R.tx*.1,y:.045,z:R.z+z*me-R.tz*.1,sx:.4,sy:.12,sz:.24,ry:Math.atan2(b,z)+_n/2+f(-.04,.04),c:d(["#8a7a70","#7e6f66","#94857a"])})}}m(new dl(1,1,1,1,.2),be,{cast:!1});const Ye=m(new Rn(.06,.24,4),st,{});Ye&&(Ye.userData.noLine=!0)}return{models:Q,skyDome:w,setNight:ve,sun:K,island:oe,cloudRing:X,grassTex:I,strataMat:se,crossings:et,patch:Mt}}const fc={radius:.5,y:.14,scale:[1,.92,1.05]},bb=[[.18,.3,0],[.5,.4,.04],[.84,.52,.08],[1.14,.74,.08],[1.32,1.04,.05],[1.36,1.38,0],[1.28,1.66,-.05]],wb=.17,wa=24,dc=8,Tb=s=>1-.97*s**1.2;function Eb(){const s=new Xd(bb.map(([r,o,a])=>new G(r,o,a))),e=new Wu(s,wa,wb,dc,!1),t=e.attributes.position,n=new G,i=new G;for(let r=0;r<=wa;r++){s.getPointAt(r/wa,n);const o=Tb(r/wa);for(let a=0;a<=dc;a++){const l=r*(dc+1)+a;i.fromBufferAttribute(t,l).sub(n).multiplyScalar(o).add(n),t.setXYZ(l,i.x,i.y,i.z)}}return e}const{PI:xt}=Math;function Ab(s){const{M:e,COL:t,TEX:n,toon:i,glow:r,mesh:o,rbox:a,at:l,rot:c,put:u,spike:f,rnd:d,rr:h,pick:p,canvasTex:v,tiled:m,planarUV:g,wallUV:y}=s,T=s.scene,S=[],P=[],C=[],M=[],w=v(64,128,(E,D,Y)=>{const Z=()=>{E.beginPath(),E.moveTo(D/2,2),E.bezierCurveTo(D*.62,Y*.3,D*.98,Y*.55,D*.86,Y*.8),E.bezierCurveTo(D*.76,Y*.98,D*.24,Y*.98,D*.14,Y*.8),E.bezierCurveTo(D*.02,Y*.55,D*.38,Y*.3,D/2,2),E.closePath()},de=E.createLinearGradient(0,Y,0,0);de.addColorStop(0,"rgba(255, 246, 214, 1)"),de.addColorStop(.3,"rgba(255, 196, 92, 1)"),de.addColorStop(.65,"rgba(255, 110, 40, 0.95)"),de.addColorStop(1,"rgba(220, 40, 30, 0)"),Z(),E.fillStyle=de,E.fill(),E.save(),E.translate(D*.5,Y*.92),E.scale(.5,.55),E.translate(-D*.5,-Y*.92),Z(),E.fillStyle="rgba(255, 252, 235, 0.9)",E.fill(),E.restore()});w.wrapS=w.wrapT=ri;const k=new ds({map:w,color:new vt(1.6,1.25,1),transparent:!0,depthWrite:!1,toneMapped:!1}),F=new ds({map:w,color:new vt(2.2,2,1.6),transparent:!0,depthWrite:!1,toneMapped:!1}),K=new ds({map:n.soft,color:"#ff8a3a",transparent:!0,opacity:.4,depthWrite:!1,blending:Ri});function ne(E,D,Y,Z,de=1){const N=new Re,A=new Di(k);A.center.set(.5,.06),A.scale.set(.34*de,.68*de,1),N.add(A);const xe=new Di(F);xe.center.set(.5,.04),xe.scale.set(.18*de,.34*de,1),N.add(xe);const _=new Di(K);return _.scale.setScalar(1.5*de),_.position.y=.2*de,N.add(_),N.position.set(D,Y,Z),E.add(N),P.push({f:N,ph:h(0,6),s:de}),N}const ee=(()=>{const E=new Re,D=o(new on(fc.radius,16,12),e.bone);D.scale.set(...fc.scale),D.position.y=fc.y,E.add(D),E.add(l(o(new De(.62,.28,.5),e.bone),0,-.24,.16));for(const Y of[-1,1]){const Z=o(new on(.14,10,8),e.dark,!1);Z.scale.z=.5,Z.position.set(Y*.19,.08,.45),E.add(Z)}return E.add(c(l(o(new Rn(.06,.12,3),e.dark,!1),0,-.1,.5),xt,0,0)),E.add(l(o(new De(.42,.03,.02),e.dark,!1),0,-.25,.42)),E})();function I(E=.3){const D=ee.clone();return D.scale.setScalar(E),D}const se=Eb();function oe(E=.3){const D=ee.clone();for(const Y of[-1,1]){const Z=o(se,e.bone);Z.scale.x=Y,D.add(Z)}return D.scale.setScalar(E),D}function Q(E=1,D=e.bone){const Y=new Re;for(const Z of[-1,1]){const de=o(new An(.5*E,.09*E,6,12,xt*.6),D);de.rotation.set(0,Z>0?0:xt,.25),de.position.set(Z*.35*E,0,0),Y.add(de)}return Y}let Me=7;const re=(E,D)=>E+(D-E)*((Me=Me*16807%2147483647)/2147483647);function X(E,D,Y,Z,de,N,A,xe,_=0){const L=l(o(_?a(N,A,xe,_):new De(N,A,xe),D),Y,Z,de);return E.add(L),L}function ve(E,D,Y,Z=.75){const de=new De(E,D,Y),N=de.attributes.position;for(let A=0;A<N.count;A++)N.getY(A)<0&&(N.setX(A,N.getX(A)*Z),N.setZ(A,N.getZ(A)*Z));return de.computeVertexNormals(),de}function ze(E,D,Y,Z,de,N,A=Math.max(2,Math.round(Y/.2))){const xe=Y/A;for(let _=0;_<A;_++)X(E,N,0,Z+re(-.004,.004),-Y/2+xe*(_+.5),D+re(-.02,.02),de,xe-.012,.012)}function lt(E,D,Y,Z,de,N){X(E,e.iron,D-de*.055,Y,Z-N*.012,.13,.014,.028),X(E,e.iron,D-de*.012,Y,Z-N*.055,.028,.014,.13)}const ye=(()=>{const E=[];for(let D=0;D<=10;D++){const Y=D/10;E.push(new Ne(.3+Math.sin(Y*xt)*.06,(Y-.5)*.8))}return new Gu(E,20)})(),He=E=>.3+Math.sin((E/.8+.5)*xt)*.06;function je(E=1,D=!1){const Y=new Re,Z=o(ye,i("#ffffff",{map:n.planks}));for(const de of[-.33,-.17,.17,.33])Z.add(l(c(o(new An(He(de)+.006,.02,5,24),e.iron),xt/2,0,0),0,de,0));for(const de of[-.17,.17])for(let N=0;N<6;N++){const A=N/6*xt*2;Z.add(l(o(new on(.016,5,4),e.ironL),Math.cos(A)*(He(de)+.025),de,Math.sin(A)*(He(de)+.025)))}Z.add(l(c(o(new Ci(.3,20),e.woodD),-xt/2,0,0),0,.392,0)),Z.add(l(c(o(new An(.3,.018,4,24),e.woodD),xt/2,0,0),0,.4,0));for(const de of[-.1,0,.1])Z.add(l(o(new De(.004,.004,.5),e.dark,!1),de,.394,0));return Z.add(l(o(new tt(.035,.035,.03,8),e.woodL),.15,.4,.05)),Z.scale.setScalar(E),D?(Z.rotation.z=xt/2,Z.position.y=.36*E):Z.position.y=.4*E,Y.add(Z),Y}const ht=i("#ffffff",{map:v(128,128,(E,D,Y)=>{E.fillStyle="#7a5538",E.fillRect(0,0,D,Y);for(let Z=0;Z<4;Z++)E.fillStyle=Z%2?"#70502f":"#84603f",E.fillRect(0,Z*32,D,30),E.fillStyle="rgba(40, 24, 14, 0.6)",E.fillRect(0,Z*32+30,D,2)})});function qe(E=.6){const D=new Re;X(D,ht,0,E/2,0,E*.94,E*.94,E*.94);const Y=E*.09,Z=E/2-Y/2;for(const de of[-1,1])for(const N of[-1,1])X(D,e.woodD,de*Z,E/2,N*Z,Y,E,Y),X(D,e.woodD,0,E/2+de*Z,N*Z,E-Y*2,Y,Y),X(D,e.woodD,de*Z,E/2+N*Z,0,Y,Y,E-Y*2);for(const de of[-1,1]){const N=X(D,e.woodD,0,E/2,de*(E*.47+.006),E*1.1,Y*.8,Y*.4);N.rotation.z=de*xt/4}for(const de of[-1,1])for(const N of[-1,1])for(const A of[-1,1])X(D,e.iron,de*(Z+.006),E/2+N*(Z+.006),A*(Z+.006),Y*1.2,Y*1.2,Y*1.2);return D}function nt(){const E=new Re,D=o(new on(.28,12,10),i("#b8a07a"));return D.scale.set(1,1.15,.9),D.position.y=.3,E.add(D),E.add(l(o(new tt(.08,.14,.14,10),i("#a88f6a")),0,.66,0)),E}function zt(E,D,Y=.8,Z=e.wood){const de=new Re,N=.07;ze(de,E,D,Y-N/2,N,Z);for(const xe of[-1,1])X(de,e.woodD,0,Y-N-.06,xe*(D/2-.12),E-.34,.12,.04,.01),X(de,e.woodD,xe*(E/2-.12),Y-N-.06,0,.04,.12,D-.34,.01);const A=ve(.1,Y-N,.1,.72);for(const[xe,_]of[[-1,-1],[1,-1],[-1,1],[1,1]])de.add(l(o(A,e.woodD),xe*(E/2-.12),(Y-N)/2,_*(D/2-.12))),lt(de,xe*E/2,Y+.004,_*D/2,xe,_);X(de,e.woodD,0,.17,0,E-.3,.06,.05,.01);for(const xe of[-1,1])X(de,e.woodD,xe*(E/2-.12),.17,0,.05,.06,D-.3,.01);return de}function mt(E=.7){const D=new Re;D.add(l(o(new tt(E,E,.08,24),e.wood),0,.76,0)),D.add(l(c(o(new An(E,.022,5,32),e.iron),xt/2,0,0),0,.76,0));for(const Y of[-E*.5,0,E*.5])X(D,e.dark,Y,.801,0,.006,.004,Math.sqrt(E*E-Y*Y)*1.96);D.add(l(o(new tt(.08,.11,.7,10),e.woodD),0,.37,0)),D.add(l(o(new tt(.13,.13,.06,10),e.iron),0,.5,0));for(let Y=0;Y<4;Y++){const Z=Y*xt/2+xt/4,de=X(D,e.woodD,Math.sin(Z)*E*.25,.05,Math.cos(Z)*E*.25,.09,.08,E*.6,.015);de.rotation.y=Z}return D}function Mt(){const E=new Re;E.add(l(o(new tt(.24,.24,.07,16),e.wood),0,.45,0)),E.add(l(c(o(new An(.24,.012,4,20),e.iron),xt/2,0,0),0,.45,0));for(let D=0;D<3;D++){const Y=D/3*xt*2+.5,Z=o(new tt(.028,.034,.46,6),e.woodD);Z.position.set(Math.cos(Y)*.15,.22,Math.sin(Y)*.15),Z.rotation.set(-Math.sin(Y)*.2,0,Math.cos(Y)*.2),E.add(Z)}return E.add(l(c(o(new An(.16,.014,4,14),e.woodD),xt/2,0,0),0,.17,0)),E}function wt(E=1.8,D=!0){const Y=new Re;for(const Z of[-1,1])X(Y,e.woodL,re(-.01,.01),.45,Z*.11,E,.07,.2,.015);for(const Z of[-1,1]){const de=Z*(E/2-.2);for(const N of[-1,1]){const A=l(o(ve(.08,.44,.07,1),e.woodD),de,.21,N*.12);A.rotation.x=-N*.2,Y.add(A)}X(Y,e.woodD,de,.385,0,.09,.06,.44,.01),X(Y,e.iron,de,.487,.2,.1,.012,.03)}if(X(Y,e.woodD,0,.14,0,E-.4,.05,.05,.01),D){for(const Z of[-1,1])X(Y,e.woodD,Z*(E/2-.2),.74,-.21,.07,.56,.06,.012);for(const Z of[.64,.9])X(Y,e.woodL,re(-.01,.01),Z,-.225,E-.1,.11,.05,.015)}return Y}function Ce(E=.16,D=0){const Y=new Re;if(Y.add(l(o(new tt(.04,.045,E,10),i("#eadfc4")),0,E/2,0)),ne(Y,0,E,0,.35),D){const Z=new Xi("#ffb36a",D,5,2);Z.position.y=E+.15,Y.add(Z)}return Y}function Ke(){const E=new Re;return E.add(l(I(.22),0,.12,0)),E.add(l(Ce(.14),0,.24,0)),E}function Ze(E){const D=new Re,Y=i(E,{emissive:E,emissiveIntensity:.18});return D.add(l(o(new tt(.06,.07,.2,10),Y),0,.1,0)),D.add(l(o(new tt(.022,.03,.1,8),Y),0,.25,0)),D}function rt(){const E=new Re;return E.add(l(o(new tt(.07,.06,.15,12),e.woodL),0,.075,0)),E.add(l(c(o(new Ci(.062,12),i("#efe0b0")),-xt/2,0,0),0,.14,0)),E.add(l(o(new An(.045,.012,6,12),e.woodL),.08,.08,0)),E}function Be(E=1){const D=new Re;D.add(l(o(new tt(.22*E,.16*E,.34*E,12),i("#8a4a30")),0,.17*E,0));for(let Y=0;Y<6;Y++){const Z=Y/6*xt*2;f(D,new G(Math.cos(Z)*.06*E,.32*E,Math.sin(Z)*.06*E),new G(Math.cos(Z)*.5,1,Math.sin(Z)*.5),.5*E,.1*E,i(p([t.leaf,t.leafD,t.leafL])),0,5)}return D}const Ct=["#8a2a24","#3f5f8f","#b08a3e","#4f7a4a","#5a3f7a","#a85a2c","#2f4f45","#d8c8a0"],ke=s.UNIT_BOX;function Ot(E=2){const D=new Re,Y=2.4,Z=.5;X(D,i("#3a2519"),0,Y/2,-Z/2+.03,E-.1,Y-.1,.04);for(const N of[-1,1])X(D,e.woodD,N*(E/2-.04),Y/2,0,.08,Y,Z,.015);for(let N=0;N<4;N++){const A=N<3?.27+N*.72:Y-.03;X(D,e.wood,0,A,0,E-.14,.06,Z-.04),X(D,e.woodL,0,A+.01,Z/2-.02,E-.12,.08,.04,.01)}X(D,e.woodD,0,.1,.02,E,.2,Z,.02),X(D,e.wood,0,Y+.04,.02,E+.1,.08,Z+.08,.02),X(D,e.woodD,0,Y+.11,.03,E+.18,.07,Z+.14,.02);for(const N of[-1,1])X(D,e.iron,N*(E/2-.02),Y-.12,Z/2+.004,.06,.2,.012),X(D,e.iron,N*(E/2-.1),Y-.04,Z/2+.004,.2,.06,.012);D.add(l(I(.13),E/2-.25,2.62,.05));const de=[];for(let N=0;N<3;N++){let A=-E/2+.12;for(;A<E/2-.2;){if(d()<.12){A+=.18;continue}const xe=h(.07,.14),_=h(.34,.56),L=d()<.1?.18:0;de.push({x:A+xe/2,y:.33+N*.72+_/2,z:.08,sx:xe,sy:_,sz:h(.28,.36),rz:L,c:p(Ct)}),A+=xe+.012+L*.4}}return s.instanced(ke,de,{parent:D,cast:!0}),D}function et(E,D){const Y=v(512,512,(N,A)=>{D.forEach((xe,_)=>{N.fillStyle=xe,N.beginPath(),N.arc(A/2,A/2,A/2-_*34,0,xt*2),N.fill()}),N.fillStyle=D[1];for(let xe=0;xe<12;xe++){const _=xe/12*xt*2;N.beginPath(),N.arc(256+Math.cos(_)*196,256+Math.sin(_)*196,10,0,xt*2),N.fill()}}),Z=o(new Ci(E,48),i("#ffffff",{map:Y}),!1);Z.rotation.x=-xt/2,Z.position.y=.012;const de=new Re;return de.add(Z),de}function Et(E=n.painting){const D=new Re;for(const Y of[-1,1]){const Z=l(o(new De(.06,1.8,.06),e.wood),Y*.36,.9,0);Z.rotation.z=Y*-.12,D.add(Z)}return D.add(c(l(o(new De(.06,1.7,.06),e.wood),0,.84,-.3),.35,0,0)),D.add(l(o(new De(1.05,.82,.05),i("#efe4cc")),0,1.25,.05)),D.add(l(new Bt(new ln(.95,.72),new Wn({map:E,toneMapped:!1})),0,1.25,.079)),D.add(l(o(new De(1,.05,.14),e.wood),0,.82,.08)),D}function O(E){const D=new Re;ze(D,1.7,.84,.745,.08,e.woodL,4),X(D,e.woodD,0,.78,.43,1.74,.05,.03,.01),X(D,e.wood,.55,.36,0,.5,.66,.76,.02);for(let Z=0;Z<3;Z++)X(D,e.woodL,.55,.15+Z*.2,.385,.44,.17,.02,.01),X(D,e.iron,.55,.17+Z*.2,.402,.12,.025,.02);for(const Z of[-.34,.34])D.add(l(o(ve(.09,.7,.09,.7),e.woodD),-.76,.35,Z));X(D,e.woodD,-.76,.14,0,.05,.05,.62,.01);for(const Z of[-1,1])lt(D,Z*.85,.79,.42,Z,1);const Y={g:D,kb:null,screen:null,light:null};if(E==="screen"){const Z=l(new Re,-.12,.805,-.25);Z.userData.y0=.805,Z.add(o(new De(.62,.035,.2),e.iron));for(const[_,L]of[[-.06,.54],[0,.56],[.06,.5]])Z.add(l(o(new De(L,.012,.04),r("#ff5a3a",.55),!1),0,.022,_));D.add(Z),Y.kb=Z;const de=new Re;de.add(o(new De(1.04,.7,.05),e.woodD));const N=new Wn({map:n.code,transparent:!0,opacity:.4,toneMapped:!1}),A=c(l(new Bt(new ln(.92,.58),N),0,0,-.03),0,xt,0);de.add(A),Y.screen=A,de.add(l(new Bt(new ln(.92,.58),N),0,0,.03)),de.add(l(o(new De(.08,.13,.08),e.woodD),0,-.41,0)),de.add(l(o(new De(.34,.02,.2),e.woodD),0,-.455,0)),de.add(l(I(.09),.46,.4,0)),de.position.set(-.12,1.25,.17),D.add(de);const xe=new Xi("#7fe8ff",0,3.2,2);xe.position.set(-.12,1.25,-.35),D.add(xe),Y.light=xe,D.add(l(rt(),.6,.79,.15))}else E==="paper"?(D.add(c(l(new Bt(new ln(.9,.63),i("#ffffff",{map:n.paper})),-.15,.796,0),-xt/2,0,0)),D.add(c(l(o(new tt(.012,.012,.22,6),e.red),.35,.81,.1),0,0,xt/2)),D.add(l(Ce(.12),.65,.79,-.25))):E==="books"&&(D.add(l(o(new De(.42,.06,.3),e.red),-.35,.82,0)),D.add(l(o(new De(.36,.05,.28),i("#3f5f8f")),-.33,.875,.01)),D.add(l(o(new De(.5,.03,.34),i("#e6d9bc")),.1,.81,.05)),D.add(l(Ke(),.62,.79,-.22)));return D.add(l(o(new tt(.25,.21,.44,14),e.woodD),0,.22,-.78)),Y}function Je(){const E=new Re;return E.add(l(o(new tt(.3,.38,.5,10),e.woodD),0,.25,0)),E.add(l(o(new De(.34,.2,.22),e.iron),0,.6,0)),E.add(l(o(new De(.7,.14,.3),e.ironL),0,.77,0)),f(E,new G(.35,.77,0),new G(1,0,0),.32,.1,e.ironL,0,10),E.add(l(o(new De(.4,.02,.06),r("#ff7a2a",1.6),!1),.05,.85,-.05)),E}function Ge(){const E=new Re;return E.add(l(o(new tt(.06,.06,1.6,8),e.wood),0,.8,0)),E.add(l(o(new tt(.28,.32,.8,12),e.straw),0,1.15,0)),E.add(l(o(new on(.22,12,10),e.straw),0,1.75,0)),E.add(l(o(new De(.9,.08,.08),e.wood),0,1.35,0)),E.add(l(c(o(new An(.3,.03,6,16),e.red),xt/2,0,0),0,1.2,0)),E}function ge(){const E=new Re;E.add(c(l(o(new tt(.6,.6,.2,24),i("#ffffff",{map:n.target})),0,1,0),xt/2,0,0));for(const D of[-1,1])E.add(c(l(o(new De(.06,1.4,.06),e.wood),D*.35,.7,-.2),0,0,D*.2));return E}function be(E=.42){const D=new Re;return D.add(c(l(o(new tt(E,E,.7,16),e.straw),0,E,0),0,0,xt/2)),D}function st(E=0,D=1){const Y=new Re;for(let Z=0;Z<3;Z++){const de=Z/3*xt*2,N=o(new tt(.035,.045,1.1,6),e.iron);N.position.set(Math.cos(de)*.22,.5,Math.sin(de)*.22),N.rotation.set(Math.sin(de)*.3,0,-Math.cos(de)*.3),Y.add(N)}Y.add(l(o(new tt(.42,.24,.3,14,1,!0),e.iron),0,1.05,0)),Y.add(c(l(o(new Ci(.36,14),e.dark,!1),0,1.12,0),-xt/2,0,0)),Y.add(l(o(new on(.3,10,6,0,xt*2,0,xt/2),r("#ff6a20",1.4),!1),0,1.08,0));for(let Z=0;Z<4;Z++){const de=Z/4*xt*2;f(Y,new G(Math.cos(de)*.42,1.18,Math.sin(de)*.42),new G(Math.cos(de)*.4,1,Math.sin(de)*.4),.22,.04,e.iron,0,5)}if(ne(Y,0,1.12,0,1.6),E){const Z=new Xi("#ff9a4a",E,9,2);Z.position.y=1.7,Y.add(Z),M.push({l:Z,base:E,ph:h(0,6)})}return Y.scale.setScalar(D),Y}function _e(){const E=new Re;E.add(c(l(o(new De(.06,.06,.3),e.iron),0,0,.12),0,0,0));const D=l(o(new tt(.045,.06,.5,8),e.woodD),0,.12,.26);return D.rotation.x=.35,E.add(D),E.add(l(o(new tt(.08,.06,.12,8),e.iron),0,.36,.34)),ne(E,0,.4,.35,.9),E}function Ye(E=3.2,D=n.banner){const Y=new Re;Y.add(l(o(new tt(.05,.07,E+.6,8),e.woodD),0,(E+.6)/2,0)),Y.add(c(l(o(new tt(.03,.03,1,6),e.iron),0,E+.4,.05),0,0,xt/2)),Y.add(l(I(.16),0,E+.72,.02));const Z=new Bt(new ln(.9,1.9,1,8),i("#ffffff",{map:D,side:wn})),de=Z.geometry.attributes.position;for(let N=0;N<de.count;N++)de.setZ(N,Math.sin(de.getY(N)*2.6)*.05);return Z.geometry.computeVertexNormals(),Z.position.set(0,E-.55,.08),Z.castShadow=!0,Y.add(Z),Y}function R(E=1.2,D=2.6){const Y=new Re;Y.add(c(l(o(new tt(.04,.04,E+.3,6),e.iron),0,0,.04),0,0,xt/2));const Z=o(new ln(E,D),i("#ffffff",{map:n.banner,side:wn}),!1);return Z.position.set(0,-D/2,.05),Y.add(Z),Y}function b(E=2.4){const D=new Re;D.add(l(o(new tt(.05,.08,E,7),e.woodD),0,E/2,0)),D.add(l(oe(.24),0,E+.12,0));for(let Y=0;Y<3;Y++){const Z=o(new ln(.12,h(.5,.9)),i(p([t.red,t.redD,t.bone]),{side:wn}),!1);Z.position.set(Math.cos(Y*2.1)*.08,E-.5,Math.sin(Y*2.1)*.08),Z.rotation.y=Y*2.1,D.add(Z)}return D}function z(E=3){const D=new Re,Y=Math.max(2,Math.round(E/.9));D.add(c(l(o(new tt(.1,.1,E,8),e.wood),0,.45,0),0,0,xt/2));for(let Z=0;Z<Y;Z++){const de=-E/2+(Z+.5)*E/Y;for(const N of[-1,1]){const A=new Re;A.add(l(o(new tt(.07,.07,1.4,7),e.woodL),0,0,0)),A.add(l(o(new Rn(.07,.3,7),e.boneD),0,.85,0)),A.position.set(de,.45,0),A.rotation.x=N*.8,D.add(A)}}return D}function we(){const E=new Re;E.add(l(o(new tt(.55,.5,.9,18),e.redD),0,.75,0)),E.add(l(o(new tt(.57,.57,.06,18),i("#d8c4a0")),0,1.22,0));for(let D=0;D<3;D++){const Y=D/3*xt*2;E.add(c(l(o(new tt(.04,.05,.7,6),e.woodD),Math.cos(Y)*.42,.3,Math.sin(Y)*.42),Math.sin(Y)*.2,0,-Math.cos(Y)*.2))}return E.add(l(c(o(new An(.53,.03,6,20),e.bone),xt/2,0,0),0,1.05,0)),E}function ie(E=4){const D=new Re,Y=[t.red,t.woodL,t.redD,t.wood];for(let Z=0;Z<4;Z++){const de=o(new tt(.42,.46,E/4,10),i(Y[Z]));de.position.y=E/8+Z*E/4,D.add(de);for(const N of[-1,1])D.add(l(o(new De(.12,.08,.06),e.bone),N*.15,de.position.y+.05,.42));D.add(l(o(new De(.36,.06,.06),e.dark),0,de.position.y-.18,.43))}D.add(l(I(.45),0,E+.25,0)),D.add(l(Q(1.1),0,E+.35,0));for(const Z of[-1,1])D.add(c(l(o(new De(1,.12,.1),e.woodD),Z*.55,E*.72,0),0,0,Z*.2));return D}function me(E=1.9,D=2.6,Y="#8a6a4a"){const Z=new Re,de=o(new Rn(E,D,8,1,!0),i(Y,{side:wn}));de.position.y=D/2,Z.add(de);for(let N=0;N<3;N++){const A=N/3*xt*2+.4;Z.add(c(l(o(new tt(.04,.04,.9,6),e.woodD),Math.cos(A)*.12,D+.25,Math.sin(A)*.12),Math.sin(A)*.4,0,-Math.cos(A)*.4))}return Z.add(c(l(o(new ln(.9,1.3),e.dark,!1),0,.65,E*.82),-.6,0,0)),Z.add(c(l(o(new An(E*.62,.05,6,24),e.redD),0,D*.35,0),xt/2,0,0)),Z}function Ae(E=4){const D=new Re;D.add(l(o(new De(1.8,.1,.1),e.wood),0,1.25,0)),D.add(l(o(new De(1.8,.1,.1),e.wood),0,.3,.12));for(const Y of[-1,1])D.add(l(o(new De(.1,1.35,.1),e.woodD),Y*.85,.67,0));for(let Y=0;Y<E;Y++){const Z=-.6+Y*1.2/(E-1),de=new Re;Y%2?(de.add(l(o(new De(.07,1.2,.03),i("#c8ccd2")),0,.6,0)),de.add(l(o(new De(.22,.05,.06),e.gold),0,.2,0))):(de.add(l(o(new tt(.03,.03,1.4,6),e.woodD),0,.7,0)),de.add(l(o(new De(.34,.24,.04),i("#a8acb2")),.12,1.25,0))),de.position.set(Z,.05,.08),de.rotation.z=.08,D.add(de)}return D}function fe(E=2){const D=new Re,Y=[];for(let Z=0;Z<4;Z++)for(let de=0;de<Math.floor(E/.26)-Z;de++)Y.push([-E/2+.13+de*.26+Z*.13,.13+Z*.22,0]);for(const[Z,de]of Y)D.add(c(l(o(new tt(.12,.12,.9,8),i(p([t.woodL,"#8a6440","#6e4a30"]))),Z,de,0),xt/2,0,0));return D}function Se(){const E=new Re;E.add(l(o(new De(1.6,.12,1),e.wood),0,.62,0));for(const D of[-1,1])E.add(l(o(new De(1.6,.36,.06),e.woodL),0,.85,D*.47)),E.add(c(l(o(new tt(.42,.42,.08,14),e.woodD),0,.42,D*.58),xt/2,0,0));for(const D of[-1,1])E.add(c(l(o(new De(1.4,.07,.07),e.woodD),1.3,.55,D*.35),0,0,-.18));return E.add(l(nt(),-.3,.68,.1)),E.add(l(qe(.4),.35,.68,-.15)),E}function Fe(){const E=new Re;E.add(zt(2.2,.9,.9,e.woodL));for(const[Z,de]of[[-1.05,-.4],[1.05,-.4],[-1.05,.4],[1.05,.4]])E.add(l(o(new De(.08,2.2,.08),e.woodD),Z,1.1,de));const D=v(256,64,(Z,de,N)=>{for(let A=0;A<8;A++)Z.fillStyle=A%2?"#e3d5b6":"#8a2420",Z.fillRect(A*32,0,32,N)}),Y=o(new De(2.5,.05,1.4),i("#ffffff",{map:D}));Y.position.set(0,2.2,.15),Y.rotation.x=.22,E.add(Y);for(let Z=0;Z<9;Z++)E.add(l(o(new on(.09,8,6),i(p(["#c0392b","#e0a030","#7aa04a","#d06030"]))),h(-.9,.9),.95,h(-.3,.3)));return E.add(l(qe(.5),-1.4,0,.3)),E.add(l(je(.8),1.5,0,-.1)),E}function q(){const E=new Re;E.add(l(o(g(new tt(1,1.1,.9,22),1.2),e.stone),0,.45,0)),E.add(c(l(o(new Ci(.85,20),i("#3f6f8a",{emissive:"#28485a",emissiveIntensity:.3}),!1),0,.82,0),-xt/2,0,0));for(const Y of[-1,1])E.add(l(o(new De(.14,1.7,.14),e.woodD),Y*.95,1.5,0));const D=o(new Rn(1.45,.8,4),i("#ffffff",{map:m(n.roof,2,1)}));return D.position.y=2.65,D.rotation.y=xt/4,E.add(D),E.add(c(l(o(new tt(.06,.06,1.9,8),e.wood),0,2.05,0),0,0,xt/2)),E.add(l(o(new tt(.15,.13,.22,10),e.woodL),.2,1.55,0)),E.add(l(I(.18),0,3.15,0)),E}function Te(E=0){const D=new Re;D.add(l(o(new tt(.07,.1,2.8,8),e.iron),0,1.4,0)),D.add(l(o(new De(.55,.06,.06),e.iron),.22,2.7,0));const Y=new Re;if(Y.add(o(new tt(.14,.18,.32,8),e.iron)),Y.add(l(o(new on(.11,10,8),r("#ffc070",2.2),!1),0,-.02,0)),E){const Z=new Xi("#ffc477",E,9,2);Y.add(Z)}return Y.position.set(.44,2.44,0),D.add(Y),D}function ce(){const E=new Re;X(E,e.wood,0,.25,0,1,.5,.6,.02),E.add(c(l(o(new tt(.3,.3,1,16,1,!1,0,xt),e.woodL),0,.5,0),0,0,xt/2));for(const D of[-.38,.38])X(E,e.iron,D,.27,0,.07,.52,.62),E.add(l(c(o(new An(.31,.025,4,16,xt),e.iron),0,xt/2,0),D,.5,0));for(const D of[-1,1])for(const Y of[-1,1])X(E,e.iron,D*.49,.05,Y*.29,.06,.1,.06);X(E,e.gold,0,.44,.31,.16,.2,.025),X(E,e.dark,0,.42,.325,.03,.06,.01);for(const D of[-1,1])E.add(l(c(o(new An(.06,.012,4,12),e.iron),0,xt/2,0),D*.51,.3,0));return E.add(l(I(.1),0,.62,.22)),E}function Ve(){const E=new Re;X(E,e.woodD,0,.25,0,1.3,.5,1.1,.03),X(E,e.red,0,.58,.05,1.08,.16,.9,.06),X(E,e.woodD,0,1.2,-.48,1.3,1.9,.2,.03),X(E,e.red,0,1.25,-.36,.9,1.3,.06,.03);for(let D=0;D<4;D++)for(const Y of[-1,1])E.add(l(o(new on(.03,6,4),e.gold),Y*.4,.7+D*.36,-.32));for(const D of[-1,1])X(E,e.woodD,D*.62,.75,0,.18,.5,1,.03),X(E,e.iron,D*.62,1.01,.1,.22,.04,.8,.01),E.add(l(I(.12),D*.62,1.1,.45)),f(E,new G(D*.55,2.15,-.48),new G(D*.3,1,0),.5,.08,e.bone,0,6);return E.add(l(I(.32),0,2.25,-.4)),E.add(l(Q(1),0,2.3,-.4)),E}function te(E=t.red){const D=new Re;return D.add(c(o(new tt(.42,.42,.06,18),i(E)),xt/2,0,0)),D.add(c(l(o(new An(.42,.04,6,20),e.iron),0,0,.03),0,0,0)),D.add(l(I(.16),0,0,.08)),D}function J(){const E=new Re;return E.add(o(new De(.7,.8,.08),e.woodD)),E.add(l(oe(.32),0,.02,.18)),E}function ue(E=.7,D=6){const Y=new Re;Y.add(l(o(new tt(.012,.012,1,4),e.iron),0,.5,0)),Y.add(c(o(new An(E,.04,6,24),e.iron),xt/2,0,0));for(let Z=0;Z<D;Z++){const de=Z/D*xt*2;Y.add(l(Ce(.12),Math.cos(de)*E,.02,Math.sin(de)*E))}return Y}function Le(E,D,Y,Z){for(let de=0;de<D.length-1;de++){const[N,A]=D[de],[xe,_]=D[de+1],L=5;for(let B=1;B<L;B++){const he=B/L,Pe=N+(xe-N)*he,Ee=A+(_-A)*he,Oe=Y-Math.sin(he*xt)*Z;E.add(l(o(new on(.09,8,6),r(p(["#ffc070","#ff9a50","#ffe0a0"]),2),!1),Pe,Oe,Ee))}const V=Math.hypot(xe-N,_-A),j=o(new tt(.008,.008,V,3),e.dark,!1);j.position.set((N+xe)/2,Y-Z*.6,(A+_)/2),j.rotation.set(0,-Math.atan2(_-A,xe-N),xt/2),E.add(j)}}function x(E="round",D=1){const Y=new Re;if(Y.add(l(o(new tt(.18*D,.3*D,1.8*D,8),e.wood),0,.9*D,0)),E==="pine")for(let Z=0;Z<4;Z++)Y.add(l(o(new Rn((1.5-Z*.3)*D,1.4*D,9),i(p(["#3e6a46","#47744c","#355f40"]))),0,(1.6+Z*.8)*D,0));else if(E==="dead")for(let Z=0;Z<4;Z++){const de=o(new tt(.04*D,.1*D,1.2*D,6),e.woodD),N=Z*1.7;de.position.set(Math.cos(N)*.3*D,(1.6+Z*.25)*D,Math.sin(N)*.3*D),de.rotation.set(Math.sin(N)*.8,0,-Math.cos(N)*.8),Y.add(de)}else{const Z=E==="autumn"?[t.autumn1,t.autumn2,t.autumn3]:[t.leaf,t.leafD,t.leafL];for(const[de,N,A,xe]of[[0,2.2,0,1.1],[.7,1.9,.3,.8],[-.6,2,-.3,.85],[.1,2.9,-.1,.7],[-.2,2.4,.6,.7]])Y.add(l(o(new on(xe*D,14,10),i(p(Z))),de*D,N*D,A*D))}return Y.rotation.y=h(0,3),Y}const H=new Map;function $(E,D,Y,Z,de=0){const N=new Dt().compose(new G(Y,de,Z),new Mn().setFromAxisAngle(new G(0,1,0),h(0,2*xt)),new G(D*h(.92,1.08),D*h(.9,1.12),D*h(.92,1.08))),A=H.get(E);return A?A.push(N):H.set(E,[N]),!0}function U(E){E.flora.scene.updateMatrixWorld(!0);for(const[D,Y]of H){const Z=Fp(E.flora,D);if(!Z)throw new Error(`no flora model for ${D}`);for(const[de,N]of Op(s,Z)){const A=N.length===1?N[0]:fl(N,!1);if(!A)continue;const xe=new ps(A,de,Y.length);Y.forEach((_,L)=>xe.setMatrixAt(L,_)),xe.castShadow=!de.isMeshStandardMaterial,xe.receiveShadow=!0,xe.frustumCulled=!1,T.add(xe)}}}function ae(){const E=new Re;E.add(l(o(new tt(.3,.38,.6,8),e.stone),0,.3,0));const D=l(o(new Hu(.32,0),r("#5fe0d0",1.3),!1),0,1,0);return D.scale.y=1.7,E.add(D),C.push({o:D,axis:"y",v:.6,bob:!0,y0:1}),E}function le(){const E=new Re;E.add(l(o(new on(.5,16,10,0,xt*2,xt*.3,xt*.7),i("#2e2a2c",{side:wn})),0,.55,0)),E.add(c(l(o(new Ci(.44,16),r("#7a9a3a",.6),!1),0,.8,0),-xt/2,0,0));for(let D=0;D<3;D++){const Y=D/3*xt*2;E.add(l(o(new tt(.04,.04,.3,6),e.iron),Math.cos(Y)*.32,.12,Math.sin(Y)*.32))}return E}function $e(E,D,Y=.9,Z=-1){for(let de=0;de<D.length-1;de++){if(de===Z)continue;const[N,A]=D[de],[xe,_]=D[de+1],L=Math.hypot(xe-N,_-A),V=-Math.atan2(_-A,xe-N);for(const j of[Y*.45,Y*.85]){const B=o(new De(L,.07,.06),e.woodL);B.position.set((N+xe)/2,j,(A+_)/2),B.rotation.y=V,E.add(B)}for(const[j,B]of[[N,A],[xe,_]])E.add(l(o(new De(.12,Y+.15,.12),e.woodD),j,(Y+.15)/2,B))}}function yt(E){const D=new Re;D.add(l(o(new De(.1,2.2,.1),e.woodD),0,1.1,0));const Y=v(256,96,(Z,de,N)=>{Z.fillStyle="#6a4630",Z.fillRect(0,0,de,N),Z.strokeStyle="#3a2419",Z.lineWidth=8,Z.strokeRect(4,4,de-8,N-8),Z.fillStyle="#e3d5b6",Z.font=`800 40px ${pu}`,Z.textAlign="center",Z.textBaseline="middle",Z.fillText(E,de/2,N/2+2)});return D.add(l(o(new De(1.1,.42,.06),i("#ffffff",{map:Y})),.25,1.85,0)),D}function gt(E=t.red){const D=new Re;for(const Y of[-1,1])X(D,e.woodD,Y*.48,.24,0,.07,.18,1.96,.015);for(const[Y,Z,de]of[[-.48,-.98,1],[.48,-.98,1],[-.48,.98,.62],[.48,.98,.62]])X(D,e.woodD,Y,de/2,Z,.1,de,.1,.015),D.add(l(o(new on(.065,8,6),e.wood),Y,de+.04,Z));for(let Y=0;Y<5;Y++)X(D,e.wood,-.32+Y*.16,.66,-.98,.07,.5,.04,.01);return X(D,e.woodD,0,.92,-.98,.98,.09,.07,.015),X(D,e.woodD,0,.42,-.98,.98,.07,.07,.015),X(D,e.woodD,0,.5,.98,.98,.14,.06,.015),X(D,i("#e6d9bc"),0,.4,0,.9,.16,1.88,.05),X(D,i(E),0,.5,.25,.96,.07,1.36,.03),X(D,i(E),0,.535,-.38,.96,.05,.16,.025),X(D,i("#efe4cc"),0,.54,-.72,.6,.12,.32,.055),X(D,i("#8a7660"),0,.545,.72,.98,.04,.36,.02),D.add(l(I(.12),0,1.08,-.94)),D}function At(){const E=new Re;E.add(gt(t.redD));const D=gt("#4a3a30");D.position.y=1.15,E.add(D);for(const[Y,Z]of[[-.52,-1],[.52,-1],[-.52,1],[.52,1]])E.add(l(o(new De(.1,2.2,.1),e.wood),Y,1.1,Z));for(let Y=0;Y<5;Y++)E.add(l(o(new De(.06,.05,.06),e.woodL),.52,.4+Y*.3,.9));return E}function at(){const E=new Re;X(E,e.woodD,0,1.05,0,1.2,1.9,.6,.02);for(const D of[-1,1]){X(E,e.wood,D*.3,1.05,.31,.56,1.78,.03,.01);for(const Y of[.62,1.48])X(E,e.woodL,D*.3,Y,.33,.4,.66,.02,.008);for(const Y of[.4,1.7])X(E,e.iron,D*.52,Y,.33,.14,.05,.015);X(E,e.gold,D*.06,1.08,.34,.03,.14,.03)}X(E,e.wood,0,2.05,0,1.32,.1,.68,.02),X(E,e.woodD,0,2.13,.01,1.4,.06,.74,.02);for(const D of[-1,1])for(const Y of[-1,1])X(E,e.woodD,D*.54,.05,Y*.24,.12,.1,.12,.02);return E}function Gt(E,D=1.8){const Y=new Re;return Y.add(l(o(y(new De(.12,D,E),D,1.3),e.plankWall),0,D/2,0)),Y.add(l(o(new De(.18,.1,E+.04),e.timber),0,D,0)),Y}function dt(E=.8,D=1.6){const Y=new Bt(new ln(E,D,6,1),i(t.red,{side:wn})),Z=Y.geometry.attributes.position;for(let N=0;N<Z.count;N++)Z.setZ(N,Math.sin(Z.getX(N)*14)*.04);Y.geometry.computeVertexNormals(),Y.position.y=D/2+.1;const de=new Re;return de.add(Y),de.add(l(c(o(new tt(.02,.02,E+.2,6),e.iron),0,0,xt/2),0,D+.12,0)),de}function it(){const E=new Re;for(let D=0;D<5;D++)E.add(c(l(o(new tt(.045,.045,.42,8),i(p(["#e6d9bc","#d8c8a0","#efe4cc"]))),h(-.15,.15),.05+D%3*.08,h(-.1,.1)),0,h(-.4,.4),xt/2));return E}function St(){const E=new Re;for(let Y=0;Y<3;Y++){const Z=Y/3*xt*2;E.add(c(l(o(new tt(.025,.03,1.3,6),e.woodD),Math.cos(Z)*.22,.62,Math.sin(Z)*.22),Math.sin(Z)*.32,0,-Math.cos(Z)*.32))}const D=l(c(o(new tt(.07,.11,1.3,12),e.gold),.9,0,0),0,1.35,.15);return E.add(D),E}function Sn(){const E=new Re;E.add(l(o(new tt(.06,.22,.9,10),e.woodD),0,.45,0)),E.add(l(o(new on(.34,20,14),i("#2a3050")),0,1.25,0));for(let D=0;D<14;D++){const Y=h(0,2*xt),Z=h(-1.2,1.2);E.add(l(o(new on(.018,5,4),r("#ffd88a",1.6),!1),Math.cos(Y)*Math.cos(Z)*.345,1.25+Math.sin(Z)*.345,Math.sin(Y)*Math.cos(Z)*.345))}return E.add(l(c(o(new An(.4,.02,6,28),e.gold),0,xt/2,.3),0,1.25,0)),E}const mn=v(256,192,(E,D,Y)=>{E.fillStyle="#d8c8a0",E.fillRect(0,0,D,Y),E.strokeStyle="#6a4a30",E.lineWidth=3,E.beginPath(),E.moveTo(30,150),E.bezierCurveTo(60,60,140,40,220,90),E.bezierCurveTo(200,150,120,170,30,150),E.stroke(),E.fillStyle="#8a2420";for(const[Z,de]of[[90,100],[150,80],[180,120]])E.beginPath(),E.arc(Z,de,6,0,xt*2),E.fill();E.strokeStyle="rgba(106, 74, 48, 0.5)",E.setLineDash([6,6]),E.beginPath(),E.moveTo(90,100),E.lineTo(150,80),E.lineTo(180,120),E.stroke()});function Xn(){const E=new Re;return E.add(o(new De(1.4,1.05,.04),e.woodD)),E.add(l(new Bt(new ln(1.3,.95),new Wn({map:mn,toneMapped:!1})),0,0,.03)),E}function Cn(){const E=new Re,D=i("#6e6668"),Y=i("#4a4446"),Z=i("#b8b0a8"),de=o(new Ya(.32,.8,6,12),D);de.rotation.x=xt/2,de.position.set(0,.34,0),de.scale.set(1.05,1,.85),E.add(de),E.add(l(o(new on(.24,12,10),Z),0,.22,.25));const N=l(new Re,0,.5,.78);N.add(o(new on(.24,14,10),D)),N.add(c(l(o(new Rn(.12,.34,10),Y),0,-.05,.26),xt/2,0,0)),N.add(l(o(new on(.04,6,4),e.dark,!1),0,-.03,.43));for(const A of[-1,1])N.add(c(l(o(new Rn(.07,.2,6),Y),A*.13,.22,-.02),0,0,-A*.3)),N.add(l(o(new on(.03,6,4),r("#ffb84a",1.2),!1),A*.1,.05,.2));N.rotation.x=.25,E.add(N);for(const[A,xe]of[[-.2,.55],[.2,.55]])E.add(c(l(o(new Ya(.07,.36,4,8),D),A,.08,xe+.15),xt/2,0,0));return E.add(c(l(o(new Rn(.12,.7,8),Y),.25,.22,-.75),1.2,.6,0)),E.add(c(l(o(new An(.2,.03,6,16),e.red),0,.42,.62),xt/2.4,0,0)),E}return{FLAGS:S,FLAMES:P,SPINNERS:C,FIRE_LIGHTS:M,BOOK_COLS:Ct,flameTex:w,flame:ne,skull:I,hornedSkull:oe,horns:Q,fj:re,bx:X,taper:ve,boards:ze,cornerIron:lt,barrel:je,crate:qe,sack:nt,table:zt,roundTable:mt,stool:Mt,bench:wt,candle:Ce,skullCandle:Ke,bottle:Ze,mug:rt,plant:Be,bookshelf:Ot,rug:et,easel:Et,desk:O,anvil:Je,dummy:Ge,target:ge,hay:be,brazier:st,torch:_e,poleBanner:Ye,hangingBanner:R,skullPole:b,spikes:z,drum:we,totem:ie,tent:me,weaponRack:Ae,woodpile:fe,cart:Se,stall:Fe,well:q,lampPost:Te,chest:ce,throne:Ve,shield:te,trophy:J,chandelier:ue,lanternString:Le,tree:x,plantFlora:$,growFlora:U,crystal:ae,cauldron:le,fence:$e,signPost:yt,bed:gt,bunk:At,wardrobe:at,partition:Gt,curtain:dt,scrollStack:it,telescope:St,starGlobe:Sn,wallMap:Xn,wolf:Cn,put:u}}const{PI:fd}=Math;function Rb(s,e,t,n){const{scene:i,COL:r,toon:o,mesh:a,at:l,rot:c,put:u,rnd:f,rr:d,pick:h,instanced:p}=s,{plantFlora:v,growFlora:m,lampPost:g,skullPole:y}=e,T=fh.pts;function S(ee,I){let se=!1;for(let oe=0,Q=T.length-1;oe<T.length;Q=oe++){const[Me,re]=T[oe],[X,ve]=T[Q];re>I!=ve>I&&ee<(X-Me)*(I-re)/(ve-re)+Me&&(se=!se)}return se}function P(ee,I,se,oe,Q,Me){const re=Q-se,X=Me-oe,ve=re*re+X*X||1,ze=Math.max(0,Math.min(1,((ee-se)*re+(I-oe)*X)/ve));return Math.hypot(ee-se-re*ze,I-oe-X*ze)}const C=[...Fs.map(ee=>({w:ee.w*.65,pts:ee.closed?[...ee.line,ee.line[0]]:ee.line})),{w:1,pts:Ua}],M=[],w=Vp.map(ee=>Kn[ee]);function k(ee,I,se=.6){const oe=Math.atan2(I,ee);if(Math.hypot(ee,I)>io(oe)-1.6)return!1;for(const Q of C){const Me=Q.pts;for(let re=0;re<Me.length-1;re++){const X=Me[re],ve=Me[re+1];if(!(Math.abs(X[0]-ee)>Q.w+se+1.5||Math.abs(X[1]-I)>Q.w+se+1.5)&&P(ee,I,X[0],X[1],ve[0],ve[1])<Q.w+se)return!1}}for(const Q of Oa)if(Q.kind==="house"){const[Me,re]=yo(Q,ee,I),X=3.4+se;if(Math.abs(Me)<Q.w/2+X&&re>-Q.d/2-X&&re<Q.d/2+X+(Q.deck?4.5:0)+(Q.id==="tavern"?5:0))return!1}else if(Math.hypot(ee-Q.x,I-Q.z)<Q.r+(Q.kind==="open"?2.2:1.4)+se)return!1;for(const Q of mu)if(Q.kind==="hut"){const[Me,re]=yo(Q,ee,I);if(Math.abs(Me)<Q.w/2+2.6+se&&Math.abs(re)<Q.d/2+2.6+se)return!1}else if(Math.hypot(ee-Q.x,I-Q.z)<Q.r+1.8+se)return!1;for(let Q=0;Q<T.length;Q++){const[Me,re]=T[Q],[X,ve]=T[(Q+1)%T.length];if(P(ee,I,Me,re,X,ve)<fh.thick/2+.8+se||Math.hypot(ee-Me,I-re)<3.6+se)return!1}if(Math.hypot(ee+44,I-26)<6+se||Math.hypot(ee-dh[0],I-dh[1])<9+se)return!1;for(const Q of w)if(Math.hypot(ee-Q.x,I-Q.z)<1.2+se)return!1;for(const Q of M)if(Math.hypot(ee-Q.x,I-Q.z)<Q.r+se)return!1;return!0}function F(ee,I,se,oe){let Q=0;for(let Me=0;Me<I&&Q<ee;Me++){const re=d(0,2*fd),X=Math.sqrt(f())*58,ve=Math.cos(re)*X*1.04,ze=Math.sin(re)*X*.9;se(ve,ze)&&(oe(ve,ze),Q++)}}F(34,6e3,(ee,I)=>S(ee,I)&&k(ee,I,1.4),(ee,I)=>{v(h(["tree_maple","tree_maple","tree_oak","tree_cherry","tree_fruit","tree_birch","tree_cypress","tree_maple","tree_oak"]),d(.8,1.1),ee,I),M.push({x:ee,z:I,r:2.2})}),F(80,9e3,(ee,I)=>!S(ee,I)&&k(ee,I,1.6),(ee,I)=>{v(h(["tree_pine","tree_pine","tree_spruce","tree_spruce","tree_oak","tree_birch","tree_dead","tree_maple","tree_pine"]),d(.9,1.3),ee,I),M.push({x:ee,z:I,r:2.4})});{const ee=[],I=[],se=[];F(90,9e3,(oe,Q)=>k(oe,Q,.5),(oe,Q)=>{const Me=d(.55,1);v(h(["bush_round","bush_round","bush_flower","bush_berry","bush_fern","bush_grass","bush_flower"]),Me*1.25,oe,Q),M.push({x:oe,z:Q,r:Me})}),F(60,6e3,(oe,Q)=>k(oe,Q,.4),(oe,Q)=>{const Me=d(.25,.8);ee.push({x:oe,y:Me*.3,z:Q,sx:Me,sy:Me*d(.5,.85),sz:Me*d(.8,1.1),ry:d(0,3),c:h(["#8a8078","#7a706a","#968b81","#6e665f"])}),M.push({x:oe,z:Q,r:Me})}),F(1200,16e3,(oe,Q)=>k(oe,Q,.1),(oe,Q)=>{const Me=h(["#5f7f42","#6a8a48","#55753c","#7a9450"]);for(let re=0;re<4;re++)I.push({x:oe+d(-.12,.12),y:.11,z:Q+d(-.12,.12),rx:d(-.35,.35),rz:d(-.35,.35),sy:d(.7,1.2),c:Me})}),F(320,12e3,(oe,Q)=>k(oe,Q,.1),(oe,Q)=>{se.push({x:oe,y:.16,z:Q,c:h([r.red,r.bone,"#d98a3a",r.redL,"#e8c860"])})}),p(new Vi(1,0),ee,{cast:!0});for(const oe of[p(new Rn(.06,.24,4),I,{}),p(new on(.09,7,5),se,{})])oe&&(oe.userData.noLine=!0)}m(n);for(const[ee,I,se]of[["main",9,"lamp"],["ring",13,"skull"],["workshop",6,"skull"],["library",8,"skull"],["dock",6,"skull"]]){const oe=Fs.find(Me=>Me.id===ee);if(!oe)continue;const Q=oe.line;for(let Me=6;Me<Q.length-6;Me+=I*2){const[re,X]=Q[Me-1],[ve,ze]=Q[Me+1],lt=Q[Me],ye=Math.hypot(ve-re,ze-X)||1,He=-(ze-X)/ye,je=(ve-re)/ye,ht=Me/(I*2)%2?1:-1,qe=lt[0]+He*ht*(oe.w*.62+.5),nt=lt[1]+je*ht*(oe.w*.62+.5);if(ee==="ring"&&Math.hypot(qe,nt)<10)continue;let zt=!0;for(const mt of w)Math.hypot(qe-mt.x,nt-mt.z)<2&&(zt=!1);for(const mt of Oa)mt.kind!=="house"&&Math.hypot(qe-mt.x,nt-mt.z)<mt.r+.5&&mt.id!=="court"&&(zt=!1);zt&&u(i,se==="lamp"?g(0):y(d(2,2.6)),qe,nt,Math.atan2(-He*ht,-je*ht))}}const K=[];function ne(){const ee=new Re,I=o("#2a2426");ee.add(l(a(new on(.16,8,6),I),0,0,0)),ee.children[0].scale.set(1,.8,1.6),ee.add(l(a(new on(.1,8,6),I),0,.08,.2)),ee.add(c(l(a(new Rn(.03,.12,4),o("#c79a45")),0,.07,.33),fd/2,0,0));for(const se of[-1,1]){const oe=l(new Re,se*.1,.02,0);oe.add(l(a(new De(.55,.03,.22),I),se*.27,0,0)),ee.add(oe)}return ee}for(let ee=0;ee<6;ee++){const I=ne();I.userData={r:d(30,55),y:d(16,28),a:d(0,6.28),s:d(.08,.14)},I.scale.setScalar(1.8),i.add(I),K.push(I)}for(const ee of["war","library","tavern"]){const I=t.HOUSES[ee];if(!I)continue;const se=I.roof;for(let oe=0;oe<2;oe++){const Q=ne(),Me=Q.children[3],re=Q.children[4];Me.visible=re.visible=!0,Me.rotation.z=.9,re.rotation.z=-.9,Q.position.set(d(-I.r.w/3,I.r.w/3),se.hR+.3,0),Q.rotation.y=d(0,6),se.R.add(Q)}}return{CROWS:K}}const no={scales:[1,.8,.65],shadowMap:1024,shadowEvery:2,fps:30},Cb=24,Pb=3e3;async function Db(s){const e=s.reducedMotion;let t=s.width,n=s.height;const i=new Uy({canvas:s.canvas,antialias:!0,powerPreference:"high-performance"});xb(i,t,n,s.dpr);const r=new lm,o=vb(i,r),a=sb(),l=cb(),c=_b(),u=Ab(o),f=await Sb(o,u,a);await c;const d=yb(o,u,f,f.models,s.tasks??["todo","todo","todo","todo","todo"]),h=R1(o,u,f,d,f.models),p=Rb(o,u,d,f.models),{TEX:v,COL:m,toon:g,rnd:y,rr:T,pick:S,_c:P}=o,{FLAMES:C,SPINNERS:M,FLAGS:w,FIRE_LIGHTS:k}=u,{HOUSES:F,deskF:K,deskB:ne,hearthLight:ee}=d,{mouthMat:I,coreMat:se,fireLight:oe,chimneyTop:Q,emberBase:Me,waterTex:re,fallTex:X,mists:ve,skyBoat:ze,airship:lt}=h,{CROWS:ye}=p,{skyDome:He,cloudRing:je}=f,ht=Object.fromEntries(Hi.map(W=>[W,y()*6])),qe=ub(f.crossings),nt=mb(o,r,await l,{reducedMotion:e,phases:ht,start:ws,groundY:qe,flameTex:u.flameTex}),zt=Object.values(nt.actors),mt=()=>Object.fromEntries(Hi.map(W=>[W,Yi(ws[W])]));let Mt=mt(),wt=null,Ce=!1;const Ke=new Set,Ze={},rt=[],Be=new Set,Ct=new Map;{for(const Qe of Object.values(F)){for(const Ue of Object.values(Qe.sides))Be.add(Ue.up);if(Be.add(Qe.roof.R),Qe.upper){const Ue=Qe.upper;Be.add(Ue.U);const en=new Map;Ue.U.traverse(Nt=>{if(!(Nt instanceof Bt))return;const $t=Nt.material;let ft=en.get($t);ft||(ft=$t.clone(),en.set($t,ft),Ue.mats.push(ft)),Nt.material=ft})}}for(const Qe of zt)Be.add(Qe.root);for(const Qe of nt.apprentices)r.add(Qe.root),Be.add(Qe.root);for(const{f:Qe}of C)Be.add(Qe);for(const Qe of M)Be.add(Qe.o);for(const Qe of w)Be.add(Qe);for(const Qe of ye)Be.add(Qe);[K.g,ne.g,ze,lt,je,He].forEach(Qe=>Be.add(Qe));const W=new Set(Be),pe=new Map,Ie=[[ze],[lt],[je]];for(const Qe of Object.values(F)){Ie.push([Qe.roof.R,new Set(Qe.roof.mats)]);for(const Ue of[...Object.values(Qe.sides),...Object.values(Qe.upper?.sides??{})])W.add(Ue.up),Ie.push([Ue.up]);Qe.upper&&Ie.push([Qe.upper.U])}for(const Qe of M)Ie.push([Qe.o]);for(const Qe of[K,ne])Ie.push([Qe.g]),Qe.kb&&(W.add(Qe.kb),Ie.push([Qe.kb]));for(const[Qe,Ue]of Ie)Be.add(Qe),B1(Qe,W,Ue,pe);r.updateMatrixWorld(!0);const ot=uu(r,Be);for(const Qe of ot)Qe.receiveShadow=!0;const Tt=nh(ot,new Dt,pe,{rest:!0,turn:Qe=>!Qe.geometry.attributes.uv});for(const{mesh:Qe,from:Ue}of Tt){for(const en of Ue)en.removeFromParent();Qe.matrixAutoUpdate=!1,r.add(Qe)}for(const Qe of Object.values(F)){const Ue=new Set([...Qe.roof.mats,...Qe.upper?.mats??[]]),en=[Qe.roof.R,...Object.values(Qe.sides).map(Nt=>Nt.up)];Qe.upper&&en.push(Qe.upper.U,...Object.values(Qe.upper.sides).map(Nt=>Nt.up)),Ct.set(Qe,z1(en.flatMap(Nt=>uu(Nt,Be,Ue)),r,pe,Ue))}const cn=new Wn({visible:!1});for(const[Qe,Ue]of Object.entries(F)){const en=Ue.top+Ue.roof.hR,Nt=new Bt(new De(Ue.r.w+.6,en,Ue.r.d+.6),cn);Nt.position.set(Ue.r.x,en/2,Ue.r.z),Nt.rotation.y=Ue.r.ry||0,Nt.userData.houseId=Qe,r.add(Nt),Nt.updateMatrixWorld(!0),rt.push(Nt)}}const ke=new ci(jn.fov,t/n,jn.near,jn.far),Ot={t:new G(...jn.home.target),p:new G(...jn.home.position)};ke.position.copy(Ot.p);const et=new Fy(ke,i.domElement);et.target.copy(Ot.t),et.enableDamping=!0,et.dampingFactor=.08,et.minDistance=jn.minDistance,et.maxDistance=jn.maxDistance,et.maxPolarAngle=jn.maxPolarAngle,et.minPolarAngle=jn.minPolarAngle,et.screenSpacePanning=!1,et.zoomSpeed=.8,et.update();function Et(){const W=et.target,pe=Math.hypot(W.x,W.z),Ie=jn.targetRadius;if(pe>Ie){const ot=Ie/pe;ke.position.x-=W.x*(1-ot),ke.position.z-=W.z*(1-ot),W.x*=ot,W.z*=ot}if(W.y<jn.targetMinY||W.y>jn.targetMaxY){const ot=Math.max(jn.targetMinY,Math.min(jn.targetMaxY,W.y));ke.position.y+=ot-W.y,W.y=ot}ke.position.y<jn.minHeight&&(ke.position.y=jn.minHeight)}let O=null,Je=null,Ge=null,ge=!1;function be(W,pe){if(e){et.target.copy(W),ke.position.copy(pe),et.update();return}O={t0:performance.now(),dur:1100,ft:et.target.clone(),fp:ke.position.clone(),tt:W,tp:pe}}function st(W){if(Je=null,W==="overview"){Ge=null,be(Ot.t.clone(),Ot.p.clone());return}const pe=F[W];Ge=W,pe&&(pe.view="ground");const Ie=a1(W,[ke.position.x-et.target.x,ke.position.z-et.target.z]);be(new G(...Ie.target),new G(...Ie.position))}let _e=null,Ye=null,R=null,b=null;const z=new up,we=new Ne,ie=zt.map(W=>W.root);function me(W){const pe=i.domElement.getBoundingClientRect();if(pe.width===0||pe.height===0)return null;we.set((W.clientX-pe.left)/pe.width*2-1,-((W.clientY-pe.top)/pe.height)*2+1),z.setFromCamera(we,ke);for(let Ie=z.intersectObjects(ie,!0)[0]?.object??null;Ie;Ie=Ie.parent){const ot=Ie.userData.agentId;if(ot)return ot}return null}const Ae=()=>{O=null,Je=null,R=null,_e?.()};let fe=0;const Se=W=>{O=null,Je=null,b={x:W.clientX,y:W.clientY,moved:!1}},Fe=W=>{!b&&W.pointerType==="mouse"&&W.timeStamp-fe>90&&(fe=W.timeStamp,i.domElement.style.cursor=me(W)?"pointer":""),!(!b||b.moved||Math.hypot(W.clientX-b.x,W.clientY-b.y)<=4)&&(b.moved=!0,Ae())},q=W=>{const pe=b&&!b.moved;if(b=null,W.type!=="pointerup"||!pe)return;const Ie=me(W);Ie&&Ye?.(Ie)},ce=[["pointerdown",Se],["pointermove",Fe],["pointerup",q],["pointercancel",q],["wheel",Ae],["keydown",W=>{W.key.startsWith("Arrow")&&Ae()}]];for(const[W,pe]of ce)i.domElement.addEventListener(W,pe,{passive:!0});et.listenToKeyEvents(i.domElement);const Ve=W=>{if(!R)return!1;const pe=Kn[Mt[R].spot];return pe.room===W.id&&!pe.out},te=W=>ge||Ge===W.id||!!W.near||Ve(W);function J(W,pe){const Ie=et.target,ot=Math.hypot(W.r.x-Ie.x,W.r.z-Ie.z),Tt=Math.max(W.r.w,W.r.d)*.8+9;W.near=W.near?pe<72&&ot<Tt+4:pe<64&&ot<Tt}function ue(W,pe,Ie){if(Ie.fading!==pe){Ie.fading=pe;for(const ot of W)ot.transparent=pe,ot.needsUpdate=!0}}function Le(W,pe,Ie){const ot=pe?0:1;W.s+=(ot-W.s)*Ie,Math.abs(W.s-ot)<.004&&(W.s=ot),W.up.scale.y=Math.max(.001,W.s),W.up.visible=W.s>.03}function x(W){const pe=ke.position.distanceTo(et.target),Ie=e?1:Math.min(1,W*5),ot=e?1:Math.min(1,W*6);for(const Tt of Object.values(F)){J(Tt,pe);const cn=te(Tt),Qe=cn&&!!Tt.upper&&Tt.view==="upper",Ue=cn?1:0;Tt.lift+=(Ue-Tt.lift)*Ie,Math.abs(Tt.lift-Ue)<.002&&(Tt.lift=Ue);const en=Tt.roof;en.R.position.y=en.base+Tt.lift*3.4,en.R.visible=Tt.lift<.97;for(const Vt of en.mats)Vt.opacity=1-Tt.lift;const Nt=ke.position.x-Tt.r.x,$t=ke.position.z-Tt.r.z,ft=Math.hypot(Nt,$t)||1,Xt=Math.cos(Tt.r.ry||0),Ln=Math.sin(Tt.r.ry||0),Dn=Vt=>{const wi=((Vt.n[0]*Xt+Vt.n[1]*Ln)*Nt+(-Vt.n[0]*Ln+Vt.n[1]*Xt)*$t)/ft;return wi>.32?Vt.wish=!0:wi<.06&&(Vt.wish=!1),!!Vt.wish};for(const Vt of Object.values(Tt.sides))Le(Vt,cn&&!Qe&&Dn(Vt),ot);if(Tt.upper){const Vt=Tt.upper,wi=cn&&!Qe?1:0;Vt.lift+=(wi-Vt.lift)*Ie,Math.abs(Vt.lift-wi)<.002&&(Vt.lift=wi),ue(Vt.mats,Vt.lift>0,Vt),Vt.U.position.y=Vt.top+Vt.lift*3.4,Vt.U.visible=Vt.lift<.97;for(const ai of Vt.mats)ai.opacity=1-Vt.lift;for(const ai of Object.values(Vt.sides))Le(ai,Qe&&Dn(ai),ot)}const ui=[...Object.values(Tt.sides),...Object.values(Tt.upper?.sides??{})].every(Vt=>Vt.s===1);Ct.get(Tt)?.show(ui&&Tt.lift===0&&!Tt.upper?.lift)}}function H(W,pe,Ie,ot,Tt,cn){const Qe=new fn;Qe.setAttribute("position",new Un(new Float32Array(W*3),3));const Ue=new oo(Qe,new go({color:pe,size:Ie,map:ot,transparent:!0,opacity:Tt,depthWrite:!1,blending:ot?vr:Ri}));return Ue.frustumCulled=!1,Ue.userData.seed=Float32Array.from({length:W},()=>Math.random()),Ue.userData.h=Float32Array.from({length:W},()=>Math.random()*cn),Ue.userData.top=cn,Ue.visible=!e,r.add(Ue),Ue}const $=[{at:Q,p:H(30,"#d8cfc6",2.2,v.soft,.5,9),heat:!0}];for(const W of Object.values(F)){if(!W.roof.smokeAt)continue;W.g.updateMatrixWorld(!0);const pe=W.roof.R.localToWorld(new G(...W.roof.smokeAt));$.push({at:pe,p:H(14,"#d8cfc6",1.4,v.soft,.45,5),house:W})}const U=H(60,"#ffb04a",.11,null,.9,4),ae=[];for(let W=0;W<4;W++){const pe=new Di(new ds({map:v.spark,color:W%2?"#ffd27a":"#ffffff",transparent:!0,opacity:0,depthWrite:!1,blending:Ri}));pe.scale.setScalar(.25),K.g.add(pe),ae.push(pe)}const le=W=>{const pe=new Di(new ds({map:v.spark,color:W%2?"#ffd27a":"#ffffff",transparent:!0,opacity:0,depthWrite:!1,blending:Ri}));return pe.scale.setScalar(.22),pe.raycast=()=>{},pe},$e=["yard-1","yard-2"].map((W,pe)=>{const Ie=Kn[W],ot=new Re;ot.position.set(Ie.x+Math.sin(Ie.ry)*1.1,1.2,Ie.z+Math.cos(Ie.ry)*1.1);const Tt=[0,1,2].map(le);return ot.add(...Tt),r.add(ot),{spot:W,sprites:Tt,ph:pe*1.7}}),yt={};for(const W of["frontend","backend"]){const pe=nt.actors[W].root.getObjectByName("mixamorigRightHand");if(!pe)continue;const Ie=new Re,ot=new Bt(new tt(.055,.05,.13,10),g(m.woodL)),Tt=new Bt(new tt(.057,.057,.025,10),g("#f3ead2"));Tt.position.y=.075,Ie.add(ot,Tt),Ie.position.set(0,.09,.05),pe.add(Ie),nt.actors[W].root.updateMatrixWorld(!0),Ie.scale.setScalar(1/pe.getWorldScale(new G).x),Ie.visible=!1,yt[W]=Ie}const gt=[];{const W=new Set;for(const Ie of Object.values(F)){W.add(Ie.roof.R);for(const ot of Object.values(Ie.sides))W.add(ot.up);if(Ie.upper){W.add(Ie.upper.U);for(const ot of Object.values(Ie.upper.sides))W.add(ot.up)}}r.updateMatrixWorld(!0);const pe=[];r.traverse(Ie=>{Ie instanceof Xi&&pe.push(Ie)});for(const Ie of pe){const ot=[];let Tt=!1;for(let cn=Ie.parent,Qe=0;cn&&Qe<40;cn=cn.parent,Qe++)W.has(cn)&&ot.push(cn),cn.userData.agentId&&(Tt=!0);Tt||(r.attach(Ie),ot.length&&gt.push({l:Ie,anc:ot,base:Ie.intensity}))}}for(const{sprites:W}of $e)for(const pe of W)Be.add(pe);Ia(r,Be);for(const W of Object.values(F)){for(const pe of[W.roof.R,W.upper?.U,...Object.values(W.sides).map(Ie=>Ie.up)])pe&&Ia(pe,Be);for(const pe of Object.values(W.upper?.sides??{}))Ia(pe.up,Be)}r.matrixWorldAutoUpdate=!1;function At(){for(const W of gt)W.anc.every(Ie=>Ie.visible)?W.l.intensity===0&&(W.l.intensity=W.base):W.l.intensity=0}const at=1,Gt=C1(C.map(W=>W.f));for(const W of Gt.sheets)W.layers.set(at),r.add(W);r.updateMatrixWorld(!0);const dt=[];for(const{f:W,s:pe}of C){if(pe<1.3)continue;let Ie=W,ot=!1;for(let Tt=0;Ie&&Tt<40;Tt++)Ie.userData.movesWithWall===!0&&(ot=!0),Ie=Ie.parent;ot||dt.push(W.getWorldPosition(new G))}function it(W){const pe=new fn;pe.setAttribute("position",new Un(new Float32Array(W*3),3)),pe.setAttribute("color",new Un(new Float32Array(W*3),3));const Ie=new oo(pe,new go({size:.09,map:v.soft,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ri,toneMapped:!1}));return Ie.frustumCulled=!1,Ie.visible=!e,r.add(Ie),Ie}const St=it(Math.max(1,dt.length*7)),Sn=St.geometry.attributes.position.count,mn={src:Float32Array.from({length:Sn},(W,pe)=>pe%Math.max(1,dt.length)),life:Float32Array.from({length:Sn},()=>Math.random()),sd:Float32Array.from({length:Sn},()=>Math.random())},Xn=240,Cn=new oo(new fn,new go({size:.07,map:v.soft,color:"#ffe2b0",transparent:!0,opacity:.75,depthWrite:!1,blending:Ri}));Cn.geometry.setAttribute("position",new Un(new Float32Array(Xn*3),3));const E=Float32Array.from({length:Xn*3},()=>Math.random());Cn.frustumCulled=!1,Cn.visible=!e,r.add(Cn);const D=80,Y=new ln(.16,.1),Z=new ps(Y,g("#ffffff",{side:wn}),D),de=[];for(let W=0;W<D;W++)Z.setColorAt(W,P.set(S([m.autumn1,m.autumn2,m.autumn3,"#c9a03a"]))),de.push({x:T(-30,30),y:T(0,12),z:T(-30,30),r:T(0,6),v:T(.5,.9),w:T(1,3)});Z.instanceColor&&(Z.instanceColor.needsUpdate=!0),Z.frustumCulled=!1,Z.visible=!e,r.add(Z);const N=new Dt,A=new Mn,xe=new qi,_=new G,L=new G(1,1,1);function V(W,pe){const Ie=St.geometry.attributes.position,ot=St.geometry.attributes.color;for(let Qe=0;Qe<Ie.count;Qe++){const Ue=dt[mn.src[Qe]];if(!Ue)break;mn.life[Qe]=mn.life[Qe]+pe*(.35+mn.sd[Qe]*.4),mn.life[Qe]>1&&(mn.life[Qe]=mn.life[Qe]-1);const en=mn.life[Qe],Nt=mn.sd[Qe];Ie.setXYZ(Qe,Ue.x+Math.sin(W*(1+Nt)+Nt*20)*.25*en,Ue.y+.2+en*2.2,Ue.z+Math.cos(W*(.8+Nt)+Nt*9)*.25*en);const $t=(1-en)*(.75+.25*Math.sin(W*4+Nt*30))*2.2;ot.setXYZ(Qe,$t,$t*.48,$t*.16)}Ie.needsUpdate=!0,ot.needsUpdate=!0;const Tt=Cn.geometry.attributes.position,cn=et.target;for(let Qe=0;Qe<Xn;Qe++){const Ue=E[Qe*3],en=E[Qe*3+1],Nt=E[Qe*3+2],$t=((Ue*44+W*.25*(en-.5)-cn.x)%44+66)%44-22,ft=((en*44+W*.18*(Ue-.3)-cn.z)%44+66)%44-22;Tt.setXYZ(Qe,cn.x+$t,.6+Nt*9+Math.sin(W*.5+Ue*20)*.4,cn.z+ft)}Tt.needsUpdate=!0;for(let Qe=0;Qe<D;Qe++){const Ue=de[Qe];Ue.y-=pe*Ue.v,Ue.y<.05&&(Ue.y=T(8,13),Ue.x=cn.x+T(-28,28),Ue.z=cn.z+T(-28,28)),_.set(Ue.x+Math.sin(W*.9+Ue.r)*.9,Ue.y,Ue.z+Math.cos(W*.7+Ue.r)*.6),xe.set(W*Ue.w+Ue.r,W*.6+Ue.r,Math.sin(W*2+Ue.r)*1.2),N.compose(_,A.setFromEuler(xe),L),Z.setMatrixAt(Qe,N)}Z.instanceMatrix.needsUpdate=!0}r.traverse(W=>{const pe=W.material;(W instanceof oo||W instanceof Di||W.userData.noLine||pe&&!Array.isArray(pe)&&(pe.blending===Ri||pe.depthWrite===!1))&&W.layers.set(at)});for(const W of[je,Z,He])W.traverse(pe=>pe.layers.set(at));ke.layers.enable(at);const j=new ig({side:wn}),B=new ti(1,1,{type:ei});B.depthTexture=new ks(1,1),B.depthTexture.type=Ii;const he=new vt(.5,.5,1),Pe=new vt;function Ee(){r.overrideMaterial=j,ke.layers.disable(at);const W=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,i.getClearColor(Pe);const pe=i.getClearAlpha();i.setClearColor(he,1),i.setRenderTarget(B),i.clear(),i.render(r,ke),i.setRenderTarget(null),i.setClearColor(Pe,pe),i.shadowMap.autoUpdate=W,ke.layers.enable(at),r.overrideMaterial=null}const Oe=new e1(i,new ti(1,1,{type:ei,samples:4}));Oe.setPixelRatio(i.getPixelRatio()),Oe.addPass(new s1(r,ke));const We="varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",ut=new $a({uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},texel:{value:new Ne},width:{value:1},near:{value:.5},far:{value:900}},vertexShader:We,fragmentShader:`#include <packing>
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
    }`});Oe.addPass(ut);const _t=new Pr(new Ne(t,n),.42,.55,.88);W1(_t),Oe.addPass(_t),Oe.addPass(new i1);const Xe=new $a({uniforms:{tDiffuse:{value:null},tDepth:{value:null},texel:{value:new Ne},near:{value:.5},far:{value:900},focus:{value:100},dof:{value:3},ca:{value:0}},vertexShader:We,fragmentShader:`#include <packing>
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
    }`});Oe.addPass(Xe),Oe.addPass(new n1);const Lt=ut.uniforms,Yt=Xe.uniforms,bt=(W,pe)=>W[pe];bt(Lt,"tDepth").value=B.depthTexture,bt(Yt,"tDepth").value=B.depthTexture;const Rt=i.getPixelRatio();let Jt=!1,ct=0;const xn=f.sun.shadow.mapSize.x,qt=[];r.traverse(W=>{if(!(!(W instanceof Xi)||W===oe||W===ee)){for(let pe=W;pe;pe=pe.parent)if(pe.userData.agentId)return;qt.push(W)}});function Pn(W){if(W===Jt)return;Jt=W,ct=0,$i=-1,ut.enabled=_t.enabled=Xe.enabled=!W;for(const Ie of qt)Ie.visible=!W;Cn.visible=Z.visible=St.visible=!W&&!e;const{shadow:pe}=f.sun;pe.mapSize.setScalar(W?no.shadowMap:xn),pe.map?.dispose(),pe.map=null,i.shadowMap.autoUpdate=!W,i.shadowMap.needsUpdate=!0,Yn(),bn=!0}let bn=!0;function gi(){bn=!1;const W=i.getRenderTarget();i.setRenderTarget(Oe.renderTarget1);const pe=Object.values(F).flatMap(Ie=>(Ie.upper?.mats??[]).filter(ot=>!ot.transparent));for(const Ie of[!0,!1]){for(const ot of pe)ot.transparent=Ie,ot.needsUpdate=!0;i.compile(r,ke)}i.setRenderTarget(W)}function Yn(){const W=Jt?Math.min(Rt,1.5)*(no.scales[ct]??1):Rt;i.setPixelRatio(W),Oe.setPixelRatio(W),qn(t,n)}function qn(W,pe){const Ie=i.getPixelRatio();i.setSize(W,pe),Oe.setSize(W,pe),_t.setSize(W,pe),B.setSize(Math.floor(W*Ie),Math.floor(pe*Ie)),bt(Lt,"texel").value.set(1/(W*Ie),1/(pe*Ie)),bt(Yt,"texel").value.copy(bt(Lt,"texel").value),bt(Lt,"width").value=Math.max(1,Ie*.85),ke.aspect=W/pe,vn()}let Kt=null,kt=!1,rn=Yf,Ut=null;const jt=()=>l1(t,n,Kt)??Yf;function an(W){rn=W,W.x===0&&W.y===0?ke.clearViewOffset():ke.setViewOffset(t,n,W.x,W.y,t,n)}function vn(){Ut=null,an(jt())}for(const W of[Lt,Yt])bt(W,"near").value=ke.near,bt(W,"far").value=ke.far;qn(t,n);let Zn=0,gs=new Set,Fi="evening",Rs=0,Cs="",Ps=-1,Hs=0,Vs=0,Ws=!1,Br=null,$i=-1,ko=0,zr=0;function Bp(W){$i<0&&($i=W+1e3,ko=0,zr=0),!(W<$i)&&(ko++,!(W-$i<Pb)&&(zr=ko*1e3/(W-$i)<Cb?zr+1:0,$i=W,ko=0,!(zr<2)&&(zr=0,Jt&&ct<no.scales.length-1?(ct++,Yn(),$i=-1):Br?.())))}const pl=new G,kr=new G,Gr={};let Xs={},lh=Number.NEGATIVE_INFINITY;const zp=24301,ch=new Set(["idle","done"]),uh={};let Ys=null,qs=null,ml="";function kp(){if(!qs)return;const W={};for(const Ie of zt){const ot=Mt[Ie.id];W[Ie.id]=Kn[ot.next??ot.walk?.to??ot.spot].room}const pe=zt.map(Ie=>W[Ie.id]).join();pe!==ml&&(ml=pe,qs(W))}const Ks=new G;function Gp(){if(!Ys)return;const W={};for(const pe of zt){pe.root.getWorldPosition(Ks),Ks.y+=Os[pe.id].H*(uh[pe.id]?.74:1)+.25,Ks.project(ke);const Ie=!!Gr[pe.id],ot=Ie?null:Kn[Mt[pe.id].spot].room;W[pe.id]={x:Ks.x,y:Ks.y,z:Ks.z,walking:Ie,room:ot}}Ys(W)}function Hp(W){Ps<0&&(Ps=W);const pe=(W-Ps)/1e3,Ie=Math.min(.05,pe-Hs);Hs=pe;for(const Ue of zt){const en=Os[Ue.id].speed;let Nt=nc(Mt[Ue.id],W,en,e);if(wt&&Ce&&!Nt.walk&&Nt.spot===Xp[Ue.id]&&_l(Ue.id,wt,Ce,Ke)===Nt.spot){for(const wi of wt.tasks)wi.owner===Ue.id&&Ke.add(wi.id);const Vt=_l(Ue.id,wt,Ce,Ke);Vt&&(Nt=tc(Nt,Vt,W,en,e,ho[Ue.id]))}Mt[Ue.id]=Nt;const $t=cu(Nt,W);if(Ue.root.position.x=$t.x,Ue.root.position.z=$t.z,$t.walking){const Vt=$t.heading-Ue.root.rotation.y;Ue.root.rotation.y+=Math.atan2(Math.sin(Vt),Math.cos(Vt))*Math.min(1,Ie*10)}else Ue.root.rotation.y=$t.heading;const ft=qe(Ue.root.position.x,Ue.root.position.z);Ue.root.position.y+=(ft-Ue.root.position.y)*Math.min(1,Ie*12);const Xt=ic(Nt,W),Ln=Kn[Nt.spot].pose,Dn=d1({walking:$t.walking,pose:Ln,held:Xt,needsYou:wt?.agents[Ue.id].state==="needs-you",hasRaise:!!Ue.model.acts.raise_hand});Ze[Ue.id]=m1(Ue.id,{spot:Nt.spot,walking:$t.walking,held:Xt,state:wt?.agents[Ue.id].state??null}),Gr[Ue.id]=$t.walking,uh[Ue.id]=!$t.walking&&(Dn==="sit"||$u.has(Ln)),nt.lanternFor(Ue,Dn,pe),nt.drive(Ue,Dn,Ie,$t.walking?null:Nt.spot,Nt.walk?Nt.walk.speed/en:1);const ui=yt[Ue.id];if(ui){const Vt=Xs[Ue.id];ui.visible=!!Vt&&Vt.act.prop==="mug"&&!$t.walking&&Nt.spot===Vt.act.spot}}if(nt.driveApprentices(gs,Ie),Fi==="clock"&&W-Rs>=3e4&&(Rs=W,f.setNight(ph(Fi,new Date))),wt&&W-lh>=250){lh=W;const Ue=new Set(Hi.filter($t=>ch.has(wt?.agents[$t].state??"idle"))),en={};for(const $t of Hi){const ft=Mt[$t];en[$t]={spot:ft.spot,to:ft.walk?.to??null,walking:!!Gr[$t]}}const Nt=S1(Xs,Ue,en,W,{seed:zp,reducedMotion:e});Xs=Nt.runs;for(const[$t,ft]of Object.entries(Nt.to))Mt[$t]=tc(Mt[$t],ft,W,Os[$t].speed,e,ho[$t])}const ot=!!Ze.frontend&&wt?.agents.frontend.state==="writing",Tt=u1(Zn),cn=Tt.heat,Qe=h1(pe,e);Tt.mouth!==Cs&&(Cs=Tt.mouth,I.emissive.set(Tt.mouth)),I.emissiveIntensity=.9+cn*1.4+Qe,se.emissiveIntensity=1.2+cn*1.8+Qe,oe.intensity=8+cn*16+Qe*20;for(const[Ue,en]of[[K,"frontend"],[ne,"backend"]]){const Nt=!!Ze[en],$t=Ue.screen?.material;$t&&($t.opacity+=((Nt?1:.3)-$t.opacity)*Math.min(1,Ie*4)),Ue.light&&(Ue.light.intensity=Nt?3.5:0)}if(x(Ie),!e){for(const{f:ft,ph:Xt}of C){const Ln=1+Math.sin(pe*3.4+Xt)*.1+Math.sin(pe*6.1+Xt*2)*.05;ft.scale.set(1/Math.sqrt(Ln),Ln,1/Math.sqrt(Ln))}for(const ft of k)ft.l.intensity=ft.base*(1+Math.sin(pe*2.6+ft.ph)*.07+Math.sin(pe*5.3+ft.ph)*.04);ee.intensity=11+Math.sin(pe*2.9)*.9;for(const ft of M)ft.o.rotation[ft.axis]+=Ie*ft.v,ft.bob&&(ft.o.position.y=(ft.y0??0)+Math.sin(pe*1.6)*.06);const Ue=Math.abs(Math.sin(pe*5.2+ht.frontend));ae.forEach((ft,Xt)=>{const Ln=ot&&Ue<.25;ft.material.opacity=Ln?1-Ue*4:0,ft.position.set(-.4+Xt*.19,.95+Xt%2*.12+(Ln?(.25-Ue)*.8:0),Xt%2*.08-.29),ft.material.rotation=pe*3+Xt});for(const ft of $e){const Xt=["frontend","backend"].some(Dn=>{const ui=Xs[Dn];return ui?.act.prop==="sparks"&&ui.act.spot===ft.spot&&Mt[Dn].spot===ft.spot&&!Gr[Dn]}),Ln=Math.abs(Math.sin(pe*.9+ft.ph));ft.sprites.forEach((Dn,ui)=>{const Vt=Xt&&Ln>.97;Dn.material.opacity=Vt?(Ln-.97)*33:0,Dn.position.set((ui-1)*.16,ui%2*.1+(Vt?(1-Ln)*6:0),0),Dn.material.rotation=pe*3+ui})}K.kb&&(K.kb.position.y=K.kb.userData.y0+(ot&&Ue<.2?.03:0));const en=U.geometry.attributes.position,Nt=U.userData.h,$t=U.userData.seed;for(let ft=0;ft<en.count;ft++){const Xt=$t[ft];Nt[ft]=Nt[ft]+Ie*(.5+Xt*.7)*(.5+cn),Nt[ft]>U.userData.top&&(Nt[ft]=0),en.setXYZ(ft,Me.x+Math.sin(pe*(.6+Xt)+Xt*10)*.8*Xt,Me.y+Nt[ft],Me.z+Math.cos(pe*.7+Xt*7)*.5*Xt)}en.needsUpdate=!0,U.material.opacity=Math.min(.95,.2+cn*.5);for(const ft of $){const Xt=ft.p,Ln=Xt.geometry.attributes.position,Dn=Xt.userData.h,ui=Xt.userData.seed,Vt=ft.house?ft.house.lift:0;Xt.visible=Vt<.5;const wi=ft.heat?.6+cn:.7;for(let ai=0;ai<Ln.count;ai++){const gl=ui[ai];Dn[ai]=Dn[ai]+Ie*(.5+gl*.4)*wi,Dn[ai]>Xt.userData.top&&(Dn[ai]=0);const Zs=Dn[ai];Ln.setXYZ(ai,ft.at.x+Math.sin(Zs*.8+gl*6)*Zs*.16+Zs*.3,ft.at.y+Zs,ft.at.z+Math.cos(Zs*.6+gl*4)*Zs*.14)}Ln.needsUpdate=!0}X.offset.y=(X.offset.y+Ie*1.6)%1,re.offset.x=(re.offset.x+Ie*.12)%1,je.rotation.y+=Ie*.004,ve.forEach((ft,Xt)=>{ft.material.opacity=.42+Math.sin(pe*.8+Xt)*.1});for(const ft of ye){const Xt=ft.userData;Xt.a+=Ie*Xt.s,ft.position.set(Math.cos(Xt.a)*Xt.r,Xt.y+Math.sin(Xt.a*3)*.8,Math.sin(Xt.a)*Xt.r),ft.rotation.y=-Xt.a,ft.children[3].rotation.z=Math.sin(pe*10+Xt.r)*.6,ft.children[4].rotation.z=-Math.sin(pe*10+Xt.r)*.6}w.forEach((ft,Xt)=>{ft.rotation.y=Math.sin(pe*2+Xt)*.3}),ze.position.y=-.4+Math.sin(pe*.9)*.2,ze.rotation.x=Math.sin(pe*.7)*.03;{const ft=lt.userData;ft.a+=Ie*.022,lt.position.set(Math.cos(ft.a)*ft.r,ft.y+Math.sin(pe*.5)*.8,Math.sin(ft.a)*ft.r),lt.rotation.y=Math.atan2(-Math.cos(ft.a),-Math.sin(ft.a))}}if(Je&&(nt.actors[Je].root.getWorldPosition(kr),kr.y+=.8),O){Je&&(O.tp.add(kr).sub(O.tt),O.tt.copy(kr));const Ue=Math.min(1,(performance.now()-O.t0)/O.dur),en=Ue<.5?4*Ue*Ue*Ue:1-Math.pow(-2*Ue+2,3)/2;et.target.lerpVectors(O.ft,O.tt,en),ke.position.lerpVectors(O.fp,O.tp,en),Ue>=1&&(O=null)}else if(Je)if(!Gr[Je])Je=null;else{const Ue=kr.sub(et.target).multiplyScalar(Math.min(1,Ie*4));et.target.add(Ue),ke.position.add(Ue)}else if(R){nt.actors[R].root.getWorldPosition(pl),pl.y+=.8;const Ue=pl.sub(et.target).multiplyScalar(e?1:Math.min(1,Ie*4));et.target.add(Ue),ke.position.add(Ue)}if(Ut){const Ue=performance.now()-Ut.t0;an(qf(Ut.from,Ut.to,Ue,e)),(e||Ue>=ou)&&(Ut=null)}At(),et.update(),Et(),Gp(),kp(),!e&&!Jt&&V(pe,Ie),He.position.copy(ke.position),r.updateMatrixWorld(),Gt.update(ke),bn&&gi(),bt(Yt,"focus").value=ke.position.distanceTo(et.target),Jt?Vs%no.shadowEvery===0&&(i.shadowMap.needsUpdate=!0):Ee(),Oe.render(),Vs++}return{renderer:i,scene:r,camera:ke,controls:et,housePicks:rt,houses:F,agentPhase:ht,cast:nt,groundY:qe,place(W,pe){const Ie=Kn[pe];nt.actors[W].root.position.y=qe(Ie.x,Ie.z),Mt[W]=Yi(pe,performance.now())},update(W,pe){wt=W,Ce=pe,Zn=Wp(W),gs=new Set(x1(W));const Ie=performance.now();for(const ot of Hi){const Tt=ch.has(W.agents[ot].state)?Xs[ot]:void 0,cn=Tt?Tt.act.spot:_l(ot,W,Ce,Ke);cn&&(Mt[ot]=tc(Mt[ot],cn,Ie,Os[ot].speed,e,ho[ot]))}},land(){const W=performance.now();for(const pe of Hi)Mt[pe]=Ep(Mt[pe],W)},restart(){Mt=mt(),Ke.clear(),Xs={}},whereIs(W){const pe=performance.now(),Ie=nc(Mt[W],pe,Os[W].speed,e),ot=cu(Ie,pe).walking,Tt=ot?Ie.walk:null;return{spot:Ie.spot,to:Tt?.to??null,path:Tt?.path??null,walking:ot,held:ic(Ie,pe)}},get frames(){return Vs},start(){Ws=!1,$i=-1;let W=0;i.setAnimationLoop(pe=>{Ws||Jt&&pe-W<1e3/no.fps-5||(W=pe,Hp(pe),Bp(pe))})},stop(){Ws=!0,i.setAnimationLoop(null)},resize(W,pe){t=W,n=pe,qn(W,pe)},flyToRoom:st,onHandMove(W){return _e=W,()=>{_e===W&&(_e=null)}},onFrame(W){return Ys=W,()=>{Ys===W&&(Ys=null)}},onRooms(W){return qs=W,ml="",()=>{qs===W&&(qs=null)}},onPick(W){return Ye=W,()=>{Ye===W&&(Ye=null)}},flyToAgent(W){R=null;const pe=performance.now(),Ie=nc(Mt[W],pe,Os[W].speed,e),ot=A1(Ie,pe,e),Tt=Kn[ot.spot];Ge=F[Tt.room]&&!Tt.out?Tt.room:null,Je=ot.track?W:null;const Qe=!e||!Ie.walk&&!ic(Ie,pe)?nt.actors[W].root.getWorldPosition(new G):new G(ot.x,qe(ot.x,ot.z),ot.z);Qe.y+=.8;const Ue=ke.position.clone().sub(et.target);Ue.lengthSq()<1e-6&&Ue.set(.45,.85,.9),Ue.normalize(),Ue.y=Math.max(Ue.y,.6),Ue.normalize(),be(Qe,Qe.clone().addScaledVector(Ue,14))},follow(W){R=W,Je=null,W&&(O=null,Ge=null)},setLight(W){Fi=W,Rs=performance.now(),f.setNight(ph(W,new Date))},onSlow(W){return Br=W,()=>{Br===W&&(Br=null)}},setLow:Pn,setNight:f.setNight,setOpenHouses(W){ge=W},setFreeArea(W){Kt=W;const pe=jt(),Ie=!kt;kt=!0;const ot=Ut?Ut.to:rn;pe.x===ot.x&&pe.y===ot.y||(Ut={from:Ie?pe:rn,to:pe,t0:performance.now()},an(qf(Ut.from,pe,0,e)))},setTasks(W){d.drawBoard(W)},dispose(){i.setAnimationLoop(null);for(const[W,pe]of ce)i.domElement.removeEventListener(W,pe);_e=null,Ye=null,Ys=null,qs=null,Br=null,et.dispose(),Oe.dispose(),B.dispose(),i.dispose()}}}export{Db as createWorld};
