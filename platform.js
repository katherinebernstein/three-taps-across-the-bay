/*! The MIT License

Copyright © 2010-2026 three.js authors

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
THE SOFTWARE. */
var Platform=(()=>{var iu=Object.defineProperty;var Km=Object.getOwnPropertyDescriptor;var jm=Object.getOwnPropertyNames;var Qm=Object.prototype.hasOwnProperty;var d0=(n,t)=>{for(var e in t)iu(n,e,{get:t[e],enumerable:!0})},t2=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of jm(t))!Qm.call(n,s)&&s!==e&&iu(n,s,{get:()=>t[s],enumerable:!(i=Km(t,s))||i.enumerable});return n};var e2=n=>t2(iu({},"__esModule",{value:!0}),n);var wv={};d0(wv,{create:()=>Sv,interior:()=>Em,loadArt:()=>n0,loggia:()=>Lp,musician:()=>Yf,streets:()=>Hd,town:()=>xm,view:()=>qf});var q0=0,Hu=1,Z0=2;var zi=1,J0=2,ua=3,Li=0,ni=1,ye=2,Gs=0,rr=1,mi=2,Wu=3,Xu=4,$0=5;var Ur=100,K0=101,j0=102,Q0=103,t1=104,e1=200,n1=201,i1=202,s1=203,Xl=204,Yl=205,r1=206,o1=207,a1=208,c1=209,l1=210,h1=211,f1=212,u1=213,d1=214,ql=0,Zl=1,Jl=2,co=3,$l=4,Kl=5,jl=6,Ql=7,Ac=0,p1=1,m1=2,gs=0,Yu=1,qu=2,Zu=3,Ju=4,$u=5,Ku=6,ju=7;var Qu=300,kr=301,uo=302,Ah=303,Eh=304,Ec=306,wi=1e3,Us=1001,xn=1002,Kn=1003,g1=1004;var Cc=1005;var Wn=1006,Ch=1007;var Gr=1008;var Ai=1009,td=1010,ed=1011,da=1012,Rh=1013,xs=1014,Zi=1015,Vs=1016,Ph=1017,Ih=1018,pa=1020,nd=35902,id=35899,sd=1021,rd=1022,Ji=1023,Bs=1026,Vr=1027,Lh=1028,Dh=1029,Hr=1030,Uh=1031;var Nh=1033,Rc=33776,Pc=33777,Ic=33778,Lc=33779,Fh=35840,Bh=35841,Oh=35842,zh=35843,kh=36196,Gh=37492,Vh=37496,Hh=37488,Wh=37489,Dc=37490,Xh=37491,Yh=37808,qh=37809,Zh=37810,Jh=37811,$h=37812,Kh=37813,jh=37814,Qh=37815,tf=37816,ef=37817,nf=37818,sf=37819,rf=37820,of=37821,af=36492,cf=36494,lf=36495,hf=36283,ff=36284,Uc=36285,uf=36286;var Ka=2300,th=2301,Wl=2302,Pu=2303,Iu=2400,Lu=2401,Du=2402;var x1=3200;var ma=0,y1=1,hr="",tn="srgb",ja="srgb-linear",Qa="linear",Ke="srgb";var oo=7680;var Uu=519,_1=512,v1=513,M1=514,df=515,b1=516,S1=517,pf=518,w1=519,eh=35044;var od="300 es",us=2e3,Ko=2001;function n2(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function i2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function tc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function T1(){let n=tc("canvas");return n.style.display="block",n}var p0={},jo=null;function ec(...n){let t="THREE."+n.shift();jo?jo("log",t,...n):console.log(t,...n)}function A1(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ve(...n){n=A1(n);let t="THREE."+n.shift();if(jo)jo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function _e(...n){n=A1(n);let t="THREE."+n.shift();if(jo)jo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ao(...n){let t=n.join(" ");t in p0||(p0[t]=!0,ve(...n))}function E1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var C1={[ql]:Zl,[Jl]:jl,[$l]:Ql,[co]:Kl,[Zl]:ql,[jl]:Jl,[Ql]:$l,[Kl]:co},Os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],m0=1234567,qa=Math.PI/180,Qo=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function Fe(n,t,e){return Math.max(t,Math.min(e,n))}function ad(n,t){return(n%t+t)%t}function s2(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function r2(n,t,e){return n!==t?(e-n)/(t-n):0}function Za(n,t,e){return(1-e)*n+e*t}function o2(n,t,e,i){return Za(n,t,1-Math.exp(-e*i))}function a2(n,t=1){return t-Math.abs(ad(n,t*2)-t)}function c2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function l2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function h2(n,t){return n+Math.floor(Math.random()*(t-n+1))}function f2(n,t){return n+Math.random()*(t-n)}function u2(n){return n*(.5-Math.random())}function d2(n){n!==void 0&&(m0=n);let t=m0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function p2(n){return n*qa}function m2(n){return n*Qo}function g2(n){return(n&n-1)===0&&n!==0}function x2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function y2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _2(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+i)/2),f=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),l=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*f,c*u,c*d,a*h);break;case"YZY":n.set(c*d,a*f,c*u,a*h);break;case"ZXZ":n.set(c*u,c*d,a*f,a*h);break;case"XZX":n.set(a*f,c*p,c*l,a*h);break;case"YXY":n.set(c*l,a*f,c*p,a*h);break;case"ZYZ":n.set(c*p,c*l,a*f,a*h);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var An={DEG2RAD:qa,RAD2DEG:Qo,generateUUID:Fs,clamp:Fe,euclideanModulo:ad,mapLinear:s2,inverseLerp:r2,lerp:Za,damp:o2,pingpong:a2,smoothstep:c2,smootherstep:l2,randInt:h2,randFloat:f2,randFloatSpread:u2,seededRandom:d2,degToRad:p2,radToDeg:m2,isPowerOfTwo:g2,ceilPowerOfTwo:x2,floorPowerOfTwo:y2,setQuaternionFromProperEuler:_2,normalize:Qe,denormalize:fs},It=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],h=i[s+1],f=i[s+2],u=i[s+3],d=r[o+0],l=r[o+1],p=r[o+2],M=r[o+3];if(u!==M||c!==d||h!==l||f!==p){let m=c*d+h*l+f*p+u*M;m<0&&(d=-d,l=-l,p=-p,M=-M,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);x=Math.sin(x*y)/b,a=Math.sin(a*y)/b,c=c*x+d*a,h=h*x+l*a,f=f*x+p*a,u=u*x+M*a}else{c=c*x+d*a,h=h*x+l*a,f=f*x+p*a,u=u*x+M*a;let y=1/Math.sqrt(c*c+h*h+f*f+u*u);c*=y,h*=y,f*=y,u*=y}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o],d=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+f*u+c*l-h*d,t[e+1]=c*p+f*d+h*u-a*l,t[e+2]=h*p+f*l+a*d-c*u,t[e+3]=f*p-a*u-c*d-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(i/2),f=a(s/2),u=a(r/2),d=c(i/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*f*u+h*l*p,this._y=h*l*u-d*f*p,this._z=h*f*p+d*l*u,this._w=h*f*u-d*l*p;break;case"YXZ":this._x=d*f*u+h*l*p,this._y=h*l*u-d*f*p,this._z=h*f*p-d*l*u,this._w=h*f*u+d*l*p;break;case"ZXY":this._x=d*f*u-h*l*p,this._y=h*l*u+d*f*p,this._z=h*f*p+d*l*u,this._w=h*f*u-d*l*p;break;case"ZYX":this._x=d*f*u-h*l*p,this._y=h*l*u+d*f*p,this._z=h*f*p-d*l*u,this._w=h*f*u+d*l*p;break;case"YZX":this._x=d*f*u+h*l*p,this._y=h*l*u+d*f*p,this._z=h*f*p-d*l*u,this._w=h*f*u-d*l*p;break;case"XZY":this._x=d*f*u-h*l*p,this._y=h*l*u-d*f*p,this._z=h*f*p+d*l*u,this._w=h*f*u+d*l*p;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],f=e[6],u=e[10],d=i+a+u;if(d>0){let l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(f-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(i>a&&i>u){let l=2*Math.sqrt(1+i-a-u);this._w=(f-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>u){let l=2*Math.sqrt(1+a-i-u);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+f)/l}else{let l=2*Math.sqrt(1+u-i-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+f)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,f=e._w;return this._x=i*f+o*a+s*h-r*c,this._y=s*f+o*c+r*a-i*h,this._z=r*f+o*h+i*c-s*a,this._w=o*f-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let h=Math.acos(a),f=Math.sin(h);c=Math.sin(c*h)/f,e=Math.sin(e*h)/f,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(g0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(g0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*i),f=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*h+o*u-a*f,this.y=i+c*f+a*h-r*u,this.z=s+c*u+r*f-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new W,g0=new qi,Ae=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h)}set(t,e,i,s,r,o,a,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],f=i[4],u=i[7],d=i[2],l=i[5],p=i[8],M=s[0],m=s[3],x=s[6],y=s[1],b=s[4],v=s[7],S=s[2],_=s[5],w=s[8];return r[0]=o*M+a*y+c*S,r[3]=o*m+a*b+c*_,r[6]=o*x+a*v+c*w,r[1]=h*M+f*y+u*S,r[4]=h*m+f*b+u*_,r[7]=h*x+f*v+u*w,r[2]=d*M+l*y+p*S,r[5]=d*m+l*b+p*_,r[8]=d*x+l*v+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],f=t[8];return e*o*f-e*a*h-i*r*f+i*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],f=t[8],u=f*o-a*h,d=a*c-f*r,l=h*r-o*c,p=e*u+i*d+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return t[0]=u*M,t[1]=(s*h-f*i)*M,t[2]=(a*i-s*o)*M,t[3]=d*M,t[4]=(f*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=l*M,t[7]=(i*c-h*e)*M,t[8]=(o*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return ao("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(t,e)),this}rotate(t){return ao("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return ao("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new Ae,x0=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),y0=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v2(){let n={enabled:!0,workingColorSpace:ja,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ke&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ke&&(s.r=$o(s.r),s.g=$o(s.g),s.b=$o(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hr?Qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ao("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ao("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ja]:{primaries:t,whitePoint:i,transfer:Qa,toXYZ:x0,fromXYZ:y0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:i,transfer:Ke,toXYZ:x0,fromXYZ:y0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var ze=v2();function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $o(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Do,nh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Do===void 0&&(Do=tc("canvas")),Do.width=t.width,Do.height=t.height;let s=Do.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Do}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=sr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(sr(e[i]/255)*255):e[i]=sr(e[i]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},M2=0,ta=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ou(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}var b2=0,au=new W,Xn=class n extends Os{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Us,s=Us,r=Wn,o=Gr,a=Ji,c=Ai,h=n.DEFAULT_ANISOTROPY,f=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=Fs(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case Us:t.x=t.x<0?0:1;break;case xn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case Us:t.y=t.y<0?0:1;break;case xn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Qu;Xn.DEFAULT_ANISOTROPY=1;var rn=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],f=c[4],u=c[8],d=c[1],l=c[5],p=c[9],M=c[2],m=c[6],x=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-M)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+M)<.1&&Math.abs(p+m)<.1&&Math.abs(h+l+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,v=(l+1)/2,S=(x+1)/2,_=(f+d)/4,w=(u+M)/4,g=(p+m)/4;return b>v&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=_/i,r=w/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=_/s,r=g/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=w/r,s=g/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-M)*(u-M)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-M)/y,this.z=(d-f)/y,this.w=Math.acos((h+l+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this.w=Fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this.w=Fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ih=class extends Os{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Xn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ta(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends ih{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},nc=class extends Xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sh=class extends Xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ee=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,h,f,u,d,l,p,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h,f,u,d,l,p,M,m)}set(t,e,i,s,r,o,a,c,h,f,u,d,l,p,M,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=h,x[6]=f,x[10]=u,x[14]=d,x[3]=l,x[7]=p,x[11]=M,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Uo.setFromMatrixColumn(t,0).length(),r=1/Uo.setFromMatrixColumn(t,1).length(),o=1/Uo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*f,l=o*u,p=a*f,M=a*u;e[0]=c*f,e[4]=-c*u,e[8]=h,e[1]=l+p*h,e[5]=d-M*h,e[9]=-a*c,e[2]=M-d*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*f,l=c*u,p=h*f,M=h*u;e[0]=d+M*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=l*a-p,e[6]=M+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*f,l=c*u,p=h*f,M=h*u;e[0]=d-M*a,e[4]=-o*u,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*f,e[9]=M-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*f,l=o*u,p=a*f,M=a*u;e[0]=c*f,e[4]=p*h-l,e[8]=d*h+M,e[1]=c*u,e[5]=M*h+d,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,l=o*h,p=a*c,M=a*h;e[0]=c*f,e[4]=M-d*u,e[8]=p*u+l,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-h*f,e[6]=l*u+p,e[10]=d-M*u}else if(t.order==="XZY"){let d=o*c,l=o*h,p=a*c,M=a*h;e[0]=c*f,e[4]=-u,e[8]=h*f,e[1]=d*u+M,e[5]=o*f,e[9]=l*u-p,e[2]=p*u-l,e[6]=a*f,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S2,t,w2)}lookAt(t,e,i){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Cr.crossVectors(i,Pi),Cr.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Cr.crossVectors(i,Pi)),Cr.normalize(),yl.crossVectors(Pi,Cr),s[0]=Cr.x,s[4]=yl.x,s[8]=Pi.x,s[1]=Cr.y,s[5]=yl.y,s[9]=Pi.y,s[2]=Cr.z,s[6]=yl.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],f=i[1],u=i[5],d=i[9],l=i[13],p=i[2],M=i[6],m=i[10],x=i[14],y=i[3],b=i[7],v=i[11],S=i[15],_=s[0],w=s[4],g=s[8],T=s[12],A=s[1],E=s[5],R=s[9],F=s[13],B=s[2],N=s[6],z=s[10],O=s[14],V=s[3],nt=s[7],ut=s[11],lt=s[15];return r[0]=o*_+a*A+c*B+h*V,r[4]=o*w+a*E+c*N+h*nt,r[8]=o*g+a*R+c*z+h*ut,r[12]=o*T+a*F+c*O+h*lt,r[1]=f*_+u*A+d*B+l*V,r[5]=f*w+u*E+d*N+l*nt,r[9]=f*g+u*R+d*z+l*ut,r[13]=f*T+u*F+d*O+l*lt,r[2]=p*_+M*A+m*B+x*V,r[6]=p*w+M*E+m*N+x*nt,r[10]=p*g+M*R+m*z+x*ut,r[14]=p*T+M*F+m*O+x*lt,r[3]=y*_+b*A+v*B+S*V,r[7]=y*w+b*E+v*N+S*nt,r[11]=y*g+b*R+v*z+S*ut,r[15]=y*T+b*F+v*O+S*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],f=t[2],u=t[6],d=t[10],l=t[14],p=t[3],M=t[7],m=t[11],x=t[15],y=c*l-h*d,b=a*l-h*u,v=a*d-c*u,S=o*l-h*f,_=o*d-c*f,w=o*u-a*f;return e*(M*y-m*b+x*v)-i*(p*y-m*S+x*_)+s*(p*b-M*S+x*w)-r*(p*v-M*_+m*w)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],h=t[6],f=t[10];return e*(o*f-a*h)-i*(r*f-a*c)+s*(r*h-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],f=t[8],u=t[9],d=t[10],l=t[11],p=t[12],M=t[13],m=t[14],x=t[15],y=e*a-i*o,b=e*c-s*o,v=e*h-r*o,S=i*c-s*a,_=i*h-r*a,w=s*h-r*c,g=f*M-u*p,T=f*m-d*p,A=f*x-l*p,E=u*m-d*M,R=u*x-l*M,F=d*x-l*m,B=y*F-b*R+v*E+S*A-_*T+w*g;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/B;return t[0]=(a*F-c*R+h*E)*N,t[1]=(s*R-i*F-r*E)*N,t[2]=(M*w-m*_+x*S)*N,t[3]=(d*_-u*w-l*S)*N,t[4]=(c*A-o*F-h*T)*N,t[5]=(e*F-s*A+r*T)*N,t[6]=(m*v-p*w-x*b)*N,t[7]=(f*w-d*v+l*b)*N,t[8]=(o*R-a*A+h*g)*N,t[9]=(i*A-e*R-r*g)*N,t[10]=(p*_-M*v+x*y)*N,t[11]=(u*v-f*_-l*y)*N,t[12]=(a*T-o*E-c*g)*N,t[13]=(e*E-i*T+s*g)*N,t[14]=(M*b-p*S-m*y)*N,t[15]=(f*S-u*b+d*y)*N,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,h=r*o,f=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,f*a+i,f*c-s*o,0,h*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,f=o+o,u=a+a,d=r*h,l=r*f,p=r*u,M=o*f,m=o*u,x=a*u,y=c*h,b=c*f,v=c*u,S=i.x,_=i.y,w=i.z;return s[0]=(1-(M+x))*S,s[1]=(l+v)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(l-v)*_,s[5]=(1-(d+x))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(p+b)*w,s[9]=(m-y)*w,s[10]=(1-(d+M))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Uo.set(s[0],s[1],s[2]).length(),a=Uo.set(s[4],s[5],s[6]).length(),c=Uo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),cs.copy(this);let h=1/o,f=1/a,u=1/c;return cs.elements[0]*=h,cs.elements[1]*=h,cs.elements[2]*=h,cs.elements[4]*=f,cs.elements[5]*=f,cs.elements[6]*=f,cs.elements[8]*=u,cs.elements[9]*=u,cs.elements[10]*=u,e.setFromRotationMatrix(cs),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=us,c=!1){let h=this.elements,f=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),l=(i+s)/(i-s),p,M;if(c)p=r/(o-r),M=o*r/(o-r);else if(a===us)p=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Ko)p=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=l,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=us,c=!1){let h=this.elements,f=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),l=-(i+s)/(i-s),p,M;if(c)p=1/(o-r),M=o/(o-r);else if(a===us)p=-2/(o-r),M=-(o+r)/(o-r);else if(a===Ko)p=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=l,h[2]=0,h[6]=0,h[10]=p,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Uo=new W,cs=new Ee,S2=new W(0,0,0),w2=new W(1,1,1),Cr=new W,yl=new W,Pi=new W,_0=new Ee,v0=new qi,ds=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],f=s[9],u=s[2],d=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,l),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return v0.setFromEuler(this),this.setFromQuaternion(v0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ds.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},T2=0,M0=new W,No=new qi,js=new Ee,_l=new W,Ba=new W,A2=new W,E2=new qi,b0=new W(1,0,0),S0=new W(0,1,0),w0=new W(0,0,1),T0={type:"added"},C2={type:"removed"},Fo={type:"childadded",child:null},cu={type:"childremoved",child:null},Un=class n extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new ds,i=new qi,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ae}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return No.setFromAxisAngle(t,e),this.quaternion.multiply(No),this}rotateOnWorldAxis(t,e){return No.setFromAxisAngle(t,e),this.quaternion.premultiply(No),this}rotateX(t){return this.rotateOnAxis(b0,t)}rotateY(t){return this.rotateOnAxis(S0,t)}rotateZ(t){return this.rotateOnAxis(w0,t)}translateOnAxis(t,e){return M0.copy(t).applyQuaternion(this.quaternion),this.position.add(M0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(b0,t)}translateY(t){return this.translateOnAxis(S0,t)}translateZ(t){return this.translateOnAxis(w0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(js.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_l.copy(t):_l.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?js.lookAt(Ba,_l,this.up):js.lookAt(_l,Ba,this.up),this.quaternion.setFromRotationMatrix(js),s&&(js.extractRotation(s.matrixWorld),No.setFromRotationMatrix(js),this.quaternion.premultiply(No.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(T0),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(C2),cu.child=t,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),js.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),js.multiply(t.parent.matrixWorld)),t.applyMatrix4(js),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(T0),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,A2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,E2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),f=o(t.images),u=o(t.shapes),d=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),l.length>0&&(i.animations=l),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let h in a){let f=a[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Un.DEFAULT_UP=new W(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ye=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},R2={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,i),x=this._getHandJoint(h,M);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),l=.02,p=.005;h.inputState.pinching&&d>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},R1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},vl={h:0,s:0,l:0};function lu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var oe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,ze.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ze.workingColorSpace){if(t=ad(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=lu(o,r,t+1/3),this.g=lu(o,r,t),this.b=lu(o,r,t-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function i(r){r!==void 0&&parseFloat(r)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let i=R1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}copyLinearToSRGB(t){return this.r=$o(t.r),this.g=$o(t.g),this.b=$o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ze.workingToColorSpace(oi.copy(this),t),Math.round(Fe(oi.r*255,0,255))*65536+Math.round(Fe(oi.g*255,0,255))*256+Math.round(Fe(oi.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(oi.copy(this),e);let i=oi.r,s=oi.g,r=oi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,f=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=tn){ze.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,s=oi.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Rr),this.setHSL(Rr.h+t,Rr.s+e,Rr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rr),t.getHSL(vl);let i=Za(Rr.h,vl.h,e),s=Za(Rr.s,vl.s,e),r=Za(Rr.l,vl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new oe;oe.NAMES=R1;var ic=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},sc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new oe(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ui=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ds,this.environmentIntensity=1,this.environmentRotation=new ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ls=new W,Qs=new W,hu=new W,tr=new W,Bo=new W,Oo=new W,A0=new W,fu=new W,uu=new W,du=new W,pu=new rn,mu=new rn,gu=new rn,ir=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ls.subVectors(t,e),s.cross(ls);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ls.subVectors(s,e),Qs.subVectors(i,e),hu.subVectors(t,e);let o=ls.dot(ls),a=ls.dot(Qs),c=ls.dot(hu),h=Qs.dot(Qs),f=Qs.dot(hu),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,l=(h*c-a*f)*d,p=(o*f-a*c)*d;return r.set(1-l-p,p,l)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,tr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,tr.x),c.addScaledVector(o,tr.y),c.addScaledVector(a,tr.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(t,e),mu.fromBufferAttribute(t,i),gu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(t,e,i,s){return ls.subVectors(i,e),Qs.subVectors(t,e),ls.cross(Qs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ls.subVectors(this.c,this.b),Qs.subVectors(this.a,this.b),ls.cross(Qs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Bo.subVectors(s,i),Oo.subVectors(r,i),fu.subVectors(t,i);let c=Bo.dot(fu),h=Oo.dot(fu);if(c<=0&&h<=0)return e.copy(i);uu.subVectors(t,s);let f=Bo.dot(uu),u=Oo.dot(uu);if(f>=0&&u<=f)return e.copy(s);let d=c*u-f*h;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(Bo,o);du.subVectors(t,r);let l=Bo.dot(du),p=Oo.dot(du);if(p>=0&&l<=p)return e.copy(r);let M=l*h-c*p;if(M<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(Oo,a);let m=f*p-l*u;if(m<=0&&u-f>=0&&l-p>=0)return A0.subVectors(r,s),a=(u-f)/(u-f+(l-p)),e.copy(s).addScaledVector(A0,a);let x=1/(m+M+d);return o=M*x,a=d*x,e.copy(i).addScaledVector(Bo,o).addScaledVector(Oo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zs=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hs):hs.fromBufferAttribute(r,o),hs.applyMatrix4(t.matrixWorld),this.expandByPoint(hs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ml.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(t.matrixWorld),this.union(Ml)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hs),hs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oa),bl.subVectors(this.max,Oa),zo.subVectors(t.a,Oa),ko.subVectors(t.b,Oa),Go.subVectors(t.c,Oa),Pr.subVectors(ko,zo),Ir.subVectors(Go,ko),no.subVectors(zo,Go);let e=[0,-Pr.z,Pr.y,0,-Ir.z,Ir.y,0,-no.z,no.y,Pr.z,0,-Pr.x,Ir.z,0,-Ir.x,no.z,0,-no.x,-Pr.y,Pr.x,0,-Ir.y,Ir.x,0,-no.y,no.x,0];return!xu(e,zo,ko,Go,bl)||(e=[1,0,0,0,1,0,0,0,1],!xu(e,zo,ko,Go,bl))?!1:(Sl.crossVectors(Pr,Ir),e=[Sl.x,Sl.y,Sl.z],xu(e,zo,ko,Go,bl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(er),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},er=[new W,new W,new W,new W,new W,new W,new W,new W],hs=new W,Ml=new zs,zo=new W,ko=new W,Go=new W,Pr=new W,Ir=new W,no=new W,Oa=new W,bl=new W,Sl=new W,io=new W;function xu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){io.fromArray(n,r);let a=s.x*Math.abs(io.x)+s.y*Math.abs(io.y)+s.z*Math.abs(io.z),c=t.dot(io),h=e.dot(io),f=i.dot(io);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>a)return!1}return!0}var Bn=new W,wl=new It,P2=0,sn=class extends Os{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eh,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wl.fromBufferAttribute(this,e),wl.applyMatrix3(t),this.setXY(e,wl.x,wl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix3(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eh&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var rc=class extends sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oc=class extends sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var we=class extends sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},I2=new zs,za=new W,yu=new W,Nr=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):I2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;za.subVectors(t,this.center);let e=za.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(za.copy(t.center).add(yu)),this.expandByPoint(za.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},L2=0,Yi=new Ee,_u=new Un,Vo=new W,Ii=new zs,ka=new zs,$n=new W,an=class n extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n2(t)?oc:rc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yi.makeRotationFromQuaternion(t),this.applyMatrix4(Yi),this}rotateX(t){return Yi.makeRotationX(t),this.applyMatrix4(Yi),this}rotateY(t){return Yi.makeRotationY(t),this.applyMatrix4(Yi),this}rotateZ(t){return Yi.makeRotationZ(t),this.applyMatrix4(Yi),this}translate(t,e,i){return Yi.makeTranslation(t,e,i),this.applyMatrix4(Yi),this}scale(t,e,i){return Yi.makeScale(t,e,i),this.applyMatrix4(Yi),this}lookAt(t){return _u.lookAt(t),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vo).negate(),this.translate(Vo.x,Vo.y,Vo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?($n.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint($n),$n.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint($n)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ka.setFromBufferAttribute(a),this.morphTargetsRelative?($n.addVectors(Ii.min,ka.min),Ii.expandByPoint($n),$n.addVectors(Ii.max,ka.max),Ii.expandByPoint($n)):(Ii.expandByPoint(ka.min),Ii.expandByPoint(ka.max))}Ii.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)$n.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)$n.fromBufferAttribute(a,h),c&&(Vo.fromBufferAttribute(t,h),$n.add(Vo)),s=Math.max(s,i.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let g=0;g<i.count;g++)a[g]=new W,c[g]=new W;let h=new W,f=new W,u=new W,d=new It,l=new It,p=new It,M=new W,m=new W;function x(g,T,A){h.fromBufferAttribute(i,g),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,A),d.fromBufferAttribute(r,g),l.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),f.sub(h),u.sub(h),l.sub(d),p.sub(d);let E=1/(l.x*p.y-p.x*l.y);isFinite(E)&&(M.copy(f).multiplyScalar(p.y).addScaledVector(u,-l.y).multiplyScalar(E),m.copy(u).multiplyScalar(l.x).addScaledVector(f,-p.x).multiplyScalar(E),a[g].add(M),a[T].add(M),a[A].add(M),c[g].add(m),c[T].add(m),c[A].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let g=0,T=y.length;g<T;++g){let A=y[g],E=A.start,R=A.count;for(let F=E,B=E+R;F<B;F+=3)x(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new W,v=new W,S=new W,_=new W;function w(g){S.fromBufferAttribute(s,g),_.copy(S);let T=a[g];b.copy(T),b.sub(S.multiplyScalar(S.dot(T))).normalize(),v.crossVectors(_,T);let E=v.dot(c[g])<0?-1:1;o.setXYZW(g,b.x,b.y,b.z,E)}for(let g=0,T=y.length;g<T;++g){let A=y[g],E=A.start,R=A.count;for(let F=E,B=E+R;F<B;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,l=i.count;d<l;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,h=new W,f=new W,u=new W;if(t)for(let d=0,l=t.count;d<l;d+=3){let p=t.getX(d+0),M=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,M),h.fromBufferAttribute(i,m),a.add(f),c.add(f),h.add(f),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,l=e.count;d<l;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(a,c){let h=a.array,f=a.itemSize,u=a.normalized,d=new h.constructor(c.length*f),l=0,p=0;for(let M=0,m=c.length;M<m;M++){a.isInterleavedBufferAttribute?l=c[M]*a.data.stride+a.offset:l=c[M]*f;for(let x=0;x<f;x++)d[p++]=h[l++]}return new sn(d,f,u)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let f=0,u=h.length;f<u;f++){let d=h[f],l=t(d,i);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let u=0,d=h.length;u<d;u++){let l=h[u];f.push(l.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],u=r[h];for(let d=0,l=u.length;d<l;d++)f.push(u[d].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,f=o.length;h<f;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ac=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pi=new W,ia=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)pi.fromBufferAttribute(this,e),pi.applyMatrix4(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pi.fromBufferAttribute(this,e),pi.applyNormalMatrix(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pi.fromBufferAttribute(this,e),pi.transformDirection(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=fs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fs(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fs(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fs(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fs(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ec("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ec("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},D2=0,ps=class extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D2++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=rr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=Yl,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xl&&(i.blendSrc=this.blendSrc),this.blendDst!==Yl&&(i.blendDst=this.blendDst),this.blendEquation!==Ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==oo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==oo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new It().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},or=class extends ps{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ho,Ga=new W,Wo=new W,Xo=new W,Yo=new It,Va=new It,P1=new Ee,Tl=new W,Ha=new W,Al=new W,E0=new It,vu=new It,C0=new It,Fr=class extends Un{constructor(t=new or){if(super(),this.isSprite=!0,this.type="Sprite",Ho===void 0){Ho=new an;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ac(e,5);Ho.setIndex([0,1,2,0,2,3]),Ho.setAttribute("position",new ia(i,3,0,!1)),Ho.setAttribute("uv",new ia(i,2,3,!1))}this.geometry=Ho,this.material=t,this.center=new It(.5,.5),this.count=1}raycast(t,e){t.camera===null&&_e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wo.setFromMatrixScale(this.matrixWorld),P1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wo.multiplyScalar(-Xo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;El(Tl.set(-.5,-.5,0),Xo,o,Wo,s,r),El(Ha.set(.5,-.5,0),Xo,o,Wo,s,r),El(Al.set(.5,.5,0),Xo,o,Wo,s,r),E0.set(0,0),vu.set(1,0),C0.set(1,1);let a=t.ray.intersectTriangle(Tl,Ha,Al,!1,Ga);if(a===null&&(El(Ha.set(-.5,.5,0),Xo,o,Wo,s,r),vu.set(0,1),a=t.ray.intersectTriangle(Tl,Al,Ha,!1,Ga),a===null))return;let c=t.ray.origin.distanceTo(Ga);c<t.near||c>t.far||e.push({distance:c,point:Ga.clone(),uv:ir.getInterpolation(Ga,Tl,Ha,Al,E0,vu,C0,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function El(n,t,e,i,s,r){Yo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Va.x=r*Yo.x-s*Yo.y,Va.y=s*Yo.x+r*Yo.y):Va.copy(Yo),n.copy(t),n.x+=Va.x,n.y+=Va.y,n.applyMatrix4(P1)}var nr=new W,Mu=new W,Cl=new W,Lr=new W,bu=new W,Rl=new W,Su=new W,cc=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=nr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(nr.copy(this.origin).addScaledVector(this.direction,e),nr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mu.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),Lr.copy(this.origin).sub(Mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cl),a=Lr.dot(this.direction),c=-Lr.dot(Cl),h=Lr.lengthSq(),f=Math.abs(1-o*o),u,d,l,p;if(f>0)if(u=o*c-a,d=o*a-c,p=r*f,u>=0)if(d>=-p)if(d<=p){let M=1/f;u*=M,d*=M,l=u*(u+o*d+2*a)+d*(o*u+d+2*c)+h}else d=r,u=Math.max(0,-(o*d+a)),l=-u*u+d*(d+2*c)+h;else d=-r,u=Math.max(0,-(o*d+a)),l=-u*u+d*(d+2*c)+h;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),l=-u*u+d*(d+2*c)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),l=d*(d+2*c)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),l=-u*u+d*(d+2*c)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),l=-u*u+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mu).addScaledVector(Cl,d),l}intersectSphere(t,e){nr.subVectors(t.center,this.origin);let i=nr.dot(this.direction),s=nr.dot(nr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,nr)!==null}intersectTriangle(t,e,i,s,r){bu.subVectors(e,t),Rl.subVectors(i,t),Su.crossVectors(bu,Rl);let o=this.direction.dot(Su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Lr.subVectors(this.origin,t);let c=a*this.direction.dot(Rl.crossVectors(Lr,Rl));if(c<0)return null;let h=a*this.direction.dot(bu.cross(Lr));if(h<0||c+h>o)return null;let f=-a*Lr.dot(Su);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},R0=new Ee,so=new cc,Pl=new Nr,P0=new W,Il=new W,Ll=new W,Dl=new W,wu=new W,Ul=new W,I0=new W,Nl=new W,en=class extends Un{constructor(t=new an,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ul.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let f=a[c],u=r[c];f!==0&&(wu.fromBufferAttribute(u,t),o?Ul.addScaledVector(wu,f):Ul.addScaledVector(wu.sub(e),f))}e.add(Ul)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),so.copy(t.ray).recast(t.near),!(Pl.containsPoint(so.origin)===!1&&(so.intersectSphere(Pl,P0)===null||so.origin.distanceToSquared(P0)>(t.far-t.near)**2))&&(R0.copy(r).invert(),so.copy(t.ray).applyMatrix4(R0),!(i.boundingBox!==null&&so.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,so)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,M=d.length;p<M;p++){let m=d[p],x=o[m.materialIndex],y=Math.max(m.start,l.start),b=Math.min(a.count,Math.min(m.start+m.count,l.start+l.count));for(let v=y,S=b;v<S;v+=3){let _=a.getX(v),w=a.getX(v+1),g=a.getX(v+2);s=Fl(this,x,t,i,h,f,u,_,w,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),M=Math.min(a.count,l.start+l.count);for(let m=p,x=M;m<x;m+=3){let y=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=Fl(this,o,t,i,h,f,u,y,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,M=d.length;p<M;p++){let m=d[p],x=o[m.materialIndex],y=Math.max(m.start,l.start),b=Math.min(c.count,Math.min(m.start+m.count,l.start+l.count));for(let v=y,S=b;v<S;v+=3){let _=v,w=v+1,g=v+2;s=Fl(this,x,t,i,h,f,u,_,w,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),M=Math.min(c.count,l.start+l.count);for(let m=p,x=M;m<x;m+=3){let y=m,b=m+1,v=m+2;s=Fl(this,o,t,i,h,f,u,y,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function U2(n,t,e,i,s,r,o,a){let c;if(t.side===ni?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Li,a),c===null)return null;Nl.copy(a),Nl.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Nl);return h<e.near||h>e.far?null:{distance:h,point:Nl.clone(),object:n}}function Fl(n,t,e,i,s,r,o,a,c,h){n.getVertexPosition(a,Il),n.getVertexPosition(c,Ll),n.getVertexPosition(h,Dl);let f=U2(n,t,e,i,Il,Ll,Dl,I0);if(f){let u=new W;ir.getBarycoord(I0,Il,Ll,Dl,u),s&&(f.uv=ir.getInterpolatedAttribute(s,a,c,h,u,new It)),r&&(f.uv1=ir.getInterpolatedAttribute(r,a,c,h,u,new It)),o&&(f.normal=ir.getInterpolatedAttribute(o,a,c,h,u,new W),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new W,materialIndex:0};ir.getNormal(Il,Ll,Dl,d.normal),f.face=d,f.barycoord=u}return f}var lc=class extends Xn{constructor(t=null,e=1,i=1,s,r,o,a,c,h=Kn,f=Kn,u,d){super(null,o,a,c,h,f,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sa=class extends sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qo=new Ee,L0=new Ee,Bl=[],D0=new zs,N2=new Ee,Wa=new en,Xa=new Nr,ks=class extends en{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,N2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qo),D0.copy(t.boundingBox).applyMatrix4(qo),this.boundingBox.union(D0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qo),Xa.copy(t.boundingSphere).applyMatrix4(qo),this.boundingSphere.union(Xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(i),t.ray.intersectsSphere(Xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qo),L0.multiplyMatrices(i,qo),Wa.matrixWorld=L0,Wa.raycast(t,Bl);for(let o=0,a=Bl.length;o<a;o++){let c=Bl[o];c.instanceId=r,c.object=this,e.push(c)}Bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new lc(new Float32Array(s*this.count),s,this.count,Lh,Zi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tu=new W,F2=new W,B2=new Ae,Si=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tu.subVectors(i,e).cross(F2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||B2.getNormalMatrix(t),s=this.coplanarPoint(Tu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ro=new Nr,O2=new It(.5,.5),Ol=new W,ra=class{constructor(t=new Si,e=new Si,i=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=us,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],h=r[3],f=r[4],u=r[5],d=r[6],l=r[7],p=r[8],M=r[9],m=r[10],x=r[11],y=r[12],b=r[13],v=r[14],S=r[15];if(s[0].setComponents(h-o,l-f,x-p,S-y).normalize(),s[1].setComponents(h+o,l+f,x+p,S+y).normalize(),s[2].setComponents(h+a,l+u,x+M,S+b).normalize(),s[3].setComponents(h-a,l-u,x-M,S-b).normalize(),i)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(h-c,l-d,x-m,S-v).normalize();else if(s[4].setComponents(h-c,l-d,x-m,S-v).normalize(),e===us)s[5].setComponents(h+c,l+d,x+m,S+v).normalize();else if(e===Ko)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ro.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ro.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ro)}intersectsSprite(t){ro.center.set(0,0,0);let e=O2.distanceTo(t.center);return ro.radius=.7071067811865476+e,ro.applyMatrix4(t.matrixWorld),this.intersectsSphere(ro)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ol.x=s.normal.x>0?t.max.x:t.min.x,Ol.y=s.normal.y>0?t.max.y:t.min.y,Ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hc=class extends Xn{constructor(t=[],e=kr,i,s,r,o,a,c,h,f){super(t,e,i,s,r,o,a,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},On=class extends Xn{constructor(t,e,i,s,r,o,a,c,h){super(t,e,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ar=class extends Xn{constructor(t,e,i=xs,s,r,o,a=Kn,c=Kn,h,f=Bs,u=1){if(f!==Bs&&f!==Vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},rh=class extends ar{constructor(t,e=xs,i=kr,s,r,o=Kn,a=Kn,c,h=Bs){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,i,s,r,o,a,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fc=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ie=class n extends an{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],f=[],u=[],d=0,l=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(u,2));function p(M,m,x,y,b,v,S,_,w,g,T){let A=v/w,E=S/g,R=v/2,F=S/2,B=_/2,N=w+1,z=g+1,O=0,V=0,nt=new W;for(let ut=0;ut<z;ut++){let lt=ut*E-F;for(let Et=0;Et<N;Et++){let ot=Et*A-R;nt[M]=ot*y,nt[m]=lt*b,nt[x]=B,h.push(nt.x,nt.y,nt.z),nt[M]=0,nt[m]=0,nt[x]=_>0?1:-1,f.push(nt.x,nt.y,nt.z),u.push(Et/w),u.push(1-ut/g),O+=1}}for(let ut=0;ut<g;ut++)for(let lt=0;lt<w;lt++){let Et=d+lt+N*ut,ot=d+lt+N*(ut+1),pt=d+(lt+1)+N*(ut+1),j=d+(lt+1)+N*ut;c.push(Et,ot,j),c.push(ot,pt,j),V+=6}a.addGroup(l,V,T),l+=V,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},uc=class n extends an{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],h=[],f=e/2,u=Math.PI/2*t,d=e,l=2*u+d,p=i*2+r,M=s+1,m=new W,x=new W;for(let y=0;y<=p;y++){let b=0,v=0,S=0,_=0;if(y<=i){let T=y/i,A=T*Math.PI/2;v=-f-t*Math.cos(A),S=t*Math.sin(A),_=-t*Math.cos(A),b=T*u}else if(y<=i+r){let T=(y-i)/r;v=-f+T*e,S=t,_=0,b=u+T*d}else{let T=(y-i-r)/i,A=T*Math.PI/2;v=f+t*Math.sin(A),S=t*Math.cos(A),_=t*Math.sin(A),b=u+d+T*u}let w=Math.max(0,Math.min(1,b/l)),g=0;y===0?g=.5/s:y===p&&(g=-.5/s);for(let T=0;T<=s;T++){let A=T/s,E=A*Math.PI*2,R=Math.sin(E),F=Math.cos(E);x.x=-S*F,x.y=v,x.z=S*R,a.push(x.x,x.y,x.z),m.set(-S*F,_,S*R),m.normalize(),c.push(m.x,m.y,m.z),h.push(A+g,w)}if(y>0){let T=(y-1)*M;for(let A=0;A<s;A++){let E=T+A,R=T+A+1,F=y*M+A,B=y*M+A+1;o.push(E,R,F),o.push(R,B,F)}}}this.setIndex(o),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Tn=class n extends an{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new W,f=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let l=i+u/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,c.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},se=class n extends an{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],d=[],l=[],p=0,M=[],m=i/2,x=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(l,2));function y(){let v=new W,S=new W,_=0,w=(e-t)/i;for(let g=0;g<=r;g++){let T=[],A=g/r,E=A*(e-t)+t;for(let R=0;R<=s;R++){let F=R/s,B=F*c+a,N=Math.sin(B),z=Math.cos(B);S.x=E*N,S.y=-A*i+m,S.z=E*z,u.push(S.x,S.y,S.z),v.set(N,w,z).normalize(),d.push(v.x,v.y,v.z),l.push(F,1-A),T.push(p++)}M.push(T)}for(let g=0;g<s;g++)for(let T=0;T<r;T++){let A=M[T][g],E=M[T+1][g],R=M[T+1][g+1],F=M[T][g+1];(t>0||T!==0)&&(f.push(A,E,F),_+=3),(e>0||T!==r-1)&&(f.push(E,R,F),_+=3)}h.addGroup(x,_,0),x+=_}function b(v){let S=p,_=new It,w=new W,g=0,T=v===!0?t:e,A=v===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*A,0),d.push(0,A,0),l.push(.5,.5),p++;let E=p;for(let R=0;R<=s;R++){let B=R/s*c+a,N=Math.cos(B),z=Math.sin(B);w.x=T*z,w.y=m*A,w.z=T*N,u.push(w.x,w.y,w.z),d.push(0,A,0),_.x=N*.5+.5,_.y=z*.5*A+.5,l.push(_.x,_.y),p++}for(let R=0;R<s;R++){let F=S+R,B=E+R;v===!0?f.push(B,B+1,F):f.push(B+1,B,F),g+=3}h.addGroup(x,g,v===!0?1:2),x+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ai=class n extends se{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class n extends an{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),f(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new W,v=new W,S=new W;for(let _=0;_<e.length;_+=3)l(e[_+0],b),l(e[_+1],v),l(e[_+2],S),c(b,v,S,y)}function c(y,b,v,S){let _=S+1,w=[];for(let g=0;g<=_;g++){w[g]=[];let T=y.clone().lerp(v,g/_),A=b.clone().lerp(v,g/_),E=_-g;for(let R=0;R<=E;R++)R===0&&g===_?w[g][R]=T:w[g][R]=T.clone().lerp(A,R/E)}for(let g=0;g<_;g++)for(let T=0;T<2*(_-g)-1;T++){let A=Math.floor(T/2);T%2===0?(d(w[g][A+1]),d(w[g+1][A]),d(w[g][A])):(d(w[g][A+1]),d(w[g+1][A+1]),d(w[g+1][A]))}}function h(y){let b=new W;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function f(){let y=new W;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let v=m(y)/2/Math.PI+.5,S=x(y)/Math.PI+.5;o.push(v,1-S)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],v=o[y+2],S=o[y+4],_=Math.max(b,v,S),w=Math.min(b,v,S);_>.9&&w<.1&&(b<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function l(y,b){let v=y*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let y=new W,b=new W,v=new W,S=new W,_=new It,w=new It,g=new It;for(let T=0,A=0;T<r.length;T+=9,A+=6){y.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),_.set(o[A+0],o[A+1]),w.set(o[A+2],o[A+3]),g.set(o[A+4],o[A+5]),S.copy(y).add(b).add(v).divideScalar(3);let E=m(S);M(_,A+0,y,E),M(w,A+2,b,E),M(g,A+4,v,E)}}function M(y,b,v,S){S<0&&y.x===1&&(o[b]=y.x-1),v.x===0&&v.z===0&&(o[b]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},pc=class n extends dc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ve("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],d=i[s+1]-f,l=(o-f)/d;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],r=[],o=[],a=new W,c=new Ee;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=h&&(h=f,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Fe(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(Fe(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oa=class extends Ni{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,l=h-this.aY;c=d*f-l*u+this.aX,h=d*u+l*f+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oh=class extends oa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,f,u){let d=(o-r)/h-(a-r)/(h+f)+(a-o)/f,l=(a-o)/f-(c-o)/(f+u)+(c-a)/u;d*=f,l*=f,s(o,a,d,l)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var U0=new W,N0=new W,Au=new cd,Eu=new cd,Cu=new cd,ei=class extends Ni{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,f;this.closed||a>0?h=s[(a-1)%r]:(N0.subVectors(s[0],s[1]).add(s[0]),h=N0);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(U0.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=U0),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),l),M=Math.pow(u.distanceToSquared(d),l),m=Math.pow(d.distanceToSquared(f),l);M<1e-4&&(M=1),p<1e-4&&(p=M),m<1e-4&&(m=M),Au.initNonuniformCatmullRom(h.x,u.x,d.x,f.x,p,M,m),Eu.initNonuniformCatmullRom(h.y,u.y,d.y,f.y,p,M,m),Cu.initNonuniformCatmullRom(h.z,u.z,d.z,f.z,p,M,m)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(h.x,u.x,d.x,f.x,this.tension),Eu.initCatmullRom(h.y,u.y,d.y,f.y,this.tension),Cu.initCatmullRom(h.z,u.z,d.z,f.z,this.tension));return i.set(Au.calc(c),Eu.calc(c),Cu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function F0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function z2(n,t){let e=1-n;return e*e*t}function k2(n,t){return 2*(1-n)*n*t}function G2(n,t){return n*n*t}function Ja(n,t,e,i){return z2(n,t)+k2(n,e)+G2(n,i)}function V2(n,t){let e=1-n;return e*e*e*t}function H2(n,t){let e=1-n;return 3*e*e*n*t}function W2(n,t){return 3*(1-n)*n*n*t}function X2(n,t){return n*n*n*t}function $a(n,t,e,i,s){return V2(n,t)+H2(n,e)+W2(n,i)+X2(n,s)}var mc=class extends Ni{constructor(t=new It,e=new It,i=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new It){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($a(t,s.x,r.x,o.x,a.x),$a(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ah=class extends Ni{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($a(t,s.x,r.x,o.x,a.x),$a(t,s.y,r.y,o.y,a.y),$a(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gc=class extends Ni{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Ni{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xc=class extends Ni{constructor(t=new It,e=new It,i=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new It){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ja(t,s.x,r.x,o.x),Ja(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends Ni{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ja(t,s.x,r.x,o.x),Ja(t,s.y,r.y,o.y),Ja(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(F0(a,c.x,h.x,f.x,u.x),F0(a,c.y,h.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},ch=Object.freeze({__proto__:null,ArcCurve:oh,CatmullRomCurve3:ei,CubicBezierCurve:mc,CubicBezierCurve3:ah,EllipseCurve:oa,LineCurve:gc,LineCurve3:aa,QuadraticBezierCurve:xc,QuadraticBezierCurve3:yc,SplineCurve:_c}),lh=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let f=c[h];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ch[s.type]().fromJSON(s))}return this}},vc=class extends lh{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new gc(this.currentPoint.clone(),new It(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new xc(this.currentPoint.clone(),new It(t,e),new It(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new mc(this.currentPoint.clone(),new It(t,e),new It(i,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new _c(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let h=new oa(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yn=class extends vc{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new vc().fromJSON(s))}return this}};function Y2(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=I1(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h;if(i&&(r=K2(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let f=a,u=c;for(let d=e;d<s;d+=e){let l=n[d],p=n[d+1];l<a&&(a=l),p<c&&(c=p),l>f&&(f=l),p>u&&(u=p)}h=Math.max(f-a,u-c),h=h!==0?32767/h:0}return Mc(r,o,e,a,c,h,0),o}function I1(n,t,e,i,s){let r;if(s===cg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=B0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=B0(o/i|0,n[o],n[o+1],r);return r&&ca(r,r.next)&&(Sc(r),r=r.next),r}function lo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ca(e,e.next)||wn(e.prev,e,e.next)===0)){if(Sc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Mc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ng(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,h=n.next;if(r?Z2(n,i,s,r):q2(n)){t.push(c.i,n.i,h.i),Sc(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=J2(lo(n),t),Mc(n,t,e,i,s,r,2)):o===2&&$2(n,t,e,i,s,r):Mc(lo(n),t,e,i,s,r,1);break}}}function q2(n){let t=n.prev,e=n,i=n.next;if(wn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,h=i.y,f=Math.min(s,r,o),u=Math.min(a,c,h),d=Math.max(s,r,o),l=Math.max(a,c,h),p=i.next;for(;p!==t;){if(p.x>=f&&p.x<=d&&p.y>=u&&p.y<=l&&Ya(s,a,r,c,o,h,p.x,p.y)&&wn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Z2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(wn(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,f=s.y,u=r.y,d=o.y,l=Math.min(a,c,h),p=Math.min(f,u,d),M=Math.max(a,c,h),m=Math.max(f,u,d),x=Nu(l,p,t,e,i),y=Nu(M,m,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=x&&v&&v.z<=y;){if(b.x>=l&&b.x<=M&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Ya(a,f,c,u,h,d,b.x,b.y)&&wn(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=l&&v.x<=M&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Ya(a,f,c,u,h,d,v.x,v.y)&&wn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=x;){if(b.x>=l&&b.x<=M&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Ya(a,f,c,u,h,d,b.x,b.y)&&wn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=l&&v.x<=M&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Ya(a,f,c,u,h,d,v.x,v.y)&&wn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function J2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ca(i,s)&&D1(i,e,e.next,s)&&bc(i,s)&&bc(s,i)&&(t.push(i.i,e.i,s.i),Sc(e),Sc(e.next),e=n=s),e=e.next}while(e!==n);return lo(e)}function $2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rg(o,a)){let c=U1(o,a);o=lo(o,o.next),c=lo(c,c.next),Mc(o,t,e,i,s,r,0),Mc(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function K2(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,h=I1(n,a,c,i,!1);h===h.next&&(h.steiner=!0),s.push(sg(h))}s.sort(j2);for(let r=0;r<s.length;r++)e=Q2(s[r],e);return e}function j2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Q2(n,t){let e=tg(n,t);if(!e)return t;let i=U1(e,n);return lo(i,i.next),lo(e,e.next)}function tg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ca(n,e))return e;do{if(ca(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,h=o.y,f=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&L1(s<h?i:r,s,c,h,s<h?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);bc(e,n)&&(u<f||u===f&&(e.x>o.x||e.x===o.x&&eg(o,e)))&&(o=e,f=u)}e=e.next}while(e!==a);return o}function eg(n,t){return wn(n.prev,n,t.prev)<0&&wn(t.next,n,n.next)<0}function ng(n,t,e,i){let s=n;do s.z===0&&(s.z=Nu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ig(s)}function ig(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Nu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function sg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function L1(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ya(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&L1(n,t,e,i,s,r,o,a)}function rg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!og(n,t)&&(bc(n,t)&&bc(t,n)&&ag(n,t)&&(wn(n.prev,n,t.prev)||wn(n,t.prev,t))||ca(n,t)&&wn(n.prev,n,n.next)>0&&wn(t.prev,t,t.next)>0)}function wn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ca(n,t){return n.x===t.x&&n.y===t.y}function D1(n,t,e,i){let s=kl(wn(n,t,e)),r=kl(wn(n,t,i)),o=kl(wn(e,i,n)),a=kl(wn(e,i,t));return!!(s!==r&&o!==a||s===0&&zl(n,e,t)||r===0&&zl(n,i,t)||o===0&&zl(e,n,i)||a===0&&zl(e,t,i))}function zl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function kl(n){return n>0?1:n<0?-1:0}function og(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&D1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function bc(n,t){return wn(n.prev,n,n.next)<0?wn(n,t,n.next)>=0&&wn(n,n.prev,t)>=0:wn(n,t,n.prev)<0||wn(n,n.next,t)<0}function ag(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function U1(n,t){let e=Fu(n.i,n.x,n.y),i=Fu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function B0(n,t,e,i){let s=Fu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Sc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Bu=class{static triangulate(t,e,i=2){return Y2(t,e,i)}},Ns=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];O0(t),z0(i,t);let o=t.length;e.forEach(O0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,z0(i,e[c]);let a=Bu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function O0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function z0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var zn=class n extends an{constructor(t=new yn([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:lg,b,v=!1,S,_,w,g;if(x){b=x.getSpacedPoints(f),v=!0,d=!1;let xt=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(f,xt),_=new W,w=new W,g=new W}d||(m=0,l=0,p=0,M=0);let T=a.extractPoints(h),A=T.shape,E=T.holes;if(!Ns.isClockWise(A)){A=A.reverse();for(let xt=0,X=E.length;xt<X;xt++){let P=E[xt];Ns.isClockWise(P)&&(E[xt]=P.reverse())}}function F(xt){let P=10000000000000001e-36,J=xt[0];for(let tt=1;tt<=xt.length;tt++){let Mt=tt%xt.length,Q=xt[Mt],yt=Q.x-J.x,Lt=Q.y-J.y,G=yt*yt+Lt*Lt,Wt=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(J.x),Math.abs(J.y)),Nt=P*Wt*Wt;if(G<=Nt){xt.splice(Mt,1),tt--;continue}J=Q}}F(A),E.forEach(F);let B=E.length,N=A;for(let xt=0;xt<B;xt++){let X=E[xt];A=A.concat(X)}function z(xt,X,P){return X||_e("ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(X,P)}let O=A.length;function V(xt,X,P){let J,tt,Mt,Q=xt.x-X.x,yt=xt.y-X.y,Lt=P.x-xt.x,G=P.y-xt.y,Wt=Q*Q+yt*yt,Nt=Q*G-yt*Lt;if(Math.abs(Nt)>Number.EPSILON){let I=Math.sqrt(Wt),C=Math.sqrt(Lt*Lt+G*G),K=X.x-yt/I,rt=X.y+Q/I,dt=P.x-G/C,Yt=P.y+Lt/C,$t=((dt-K)*G-(Yt-rt)*Lt)/(Q*G-yt*Lt);J=K+Q*$t-xt.x,tt=rt+yt*$t-xt.y;let Tt=J*J+tt*tt;if(Tt<=2)return new It(J,tt);Mt=Math.sqrt(Tt/2)}else{let I=!1;Q>Number.EPSILON?Lt>Number.EPSILON&&(I=!0):Q<-Number.EPSILON?Lt<-Number.EPSILON&&(I=!0):Math.sign(yt)===Math.sign(G)&&(I=!0),I?(J=-yt,tt=Q,Mt=Math.sqrt(Wt)):(J=Q,tt=yt,Mt=Math.sqrt(Wt/2))}return new It(J/Mt,tt/Mt)}let nt=[];for(let xt=0,X=N.length,P=X-1,J=xt+1;xt<X;xt++,P++,J++)P===X&&(P=0),J===X&&(J=0),nt[xt]=V(N[xt],N[P],N[J]);let ut=[],lt,Et=nt.concat();for(let xt=0,X=B;xt<X;xt++){let P=E[xt];lt=[];for(let J=0,tt=P.length,Mt=tt-1,Q=J+1;J<tt;J++,Mt++,Q++)Mt===tt&&(Mt=0),Q===tt&&(Q=0),lt[J]=V(P[J],P[Mt],P[Q]);ut.push(lt),Et=Et.concat(lt)}let ot;if(m===0)ot=Ns.triangulateShape(N,E);else{let xt=[],X=[];for(let P=0;P<m;P++){let J=P/m,tt=l*Math.cos(J*Math.PI/2),Mt=p*Math.sin(J*Math.PI/2)+M;for(let Q=0,yt=N.length;Q<yt;Q++){let Lt=z(N[Q],nt[Q],Mt);_t(Lt.x,Lt.y,-tt),J===0&&xt.push(Lt)}for(let Q=0,yt=B;Q<yt;Q++){let Lt=E[Q];lt=ut[Q];let G=[];for(let Wt=0,Nt=Lt.length;Wt<Nt;Wt++){let I=z(Lt[Wt],lt[Wt],Mt);_t(I.x,I.y,-tt),J===0&&G.push(I)}J===0&&X.push(G)}}ot=Ns.triangulateShape(xt,X)}let pt=ot.length,j=p+M;for(let xt=0;xt<O;xt++){let X=d?z(A[xt],Et[xt],j):A[xt];v?(w.copy(S.normals[0]).multiplyScalar(X.x),_.copy(S.binormals[0]).multiplyScalar(X.y),g.copy(b[0]).add(w).add(_),_t(g.x,g.y,g.z)):_t(X.x,X.y,0)}for(let xt=1;xt<=f;xt++)for(let X=0;X<O;X++){let P=d?z(A[X],Et[X],j):A[X];v?(w.copy(S.normals[xt]).multiplyScalar(P.x),_.copy(S.binormals[xt]).multiplyScalar(P.y),g.copy(b[xt]).add(w).add(_),_t(g.x,g.y,g.z)):_t(P.x,P.y,u/f*xt)}for(let xt=m-1;xt>=0;xt--){let X=xt/m,P=l*Math.cos(X*Math.PI/2),J=p*Math.sin(X*Math.PI/2)+M;for(let tt=0,Mt=N.length;tt<Mt;tt++){let Q=z(N[tt],nt[tt],J);_t(Q.x,Q.y,u+P)}for(let tt=0,Mt=E.length;tt<Mt;tt++){let Q=E[tt];lt=ut[tt];for(let yt=0,Lt=Q.length;yt<Lt;yt++){let G=z(Q[yt],lt[yt],J);v?_t(G.x,G.y+b[f-1].y,b[f-1].x+P):_t(G.x,G.y,u+P)}}}Y(),ht();function Y(){let xt=s.length/3;if(d){let X=0,P=O*X;for(let J=0;J<pt;J++){let tt=ot[J];mt(tt[2]+P,tt[1]+P,tt[0]+P)}X=f+m*2,P=O*X;for(let J=0;J<pt;J++){let tt=ot[J];mt(tt[0]+P,tt[1]+P,tt[2]+P)}}else{for(let X=0;X<pt;X++){let P=ot[X];mt(P[2],P[1],P[0])}for(let X=0;X<pt;X++){let P=ot[X];mt(P[0]+O*f,P[1]+O*f,P[2]+O*f)}}i.addGroup(xt,s.length/3-xt,0)}function ht(){let xt=s.length/3,X=0;$(N,X),X+=N.length;for(let P=0,J=E.length;P<J;P++){let tt=E[P];$(tt,X),X+=tt.length}i.addGroup(xt,s.length/3-xt,1)}function $(xt,X){let P=xt.length;for(;--P>=0;){let J=P,tt=P-1;tt<0&&(tt=xt.length-1);for(let Mt=0,Q=f+m*2;Mt<Q;Mt++){let yt=O*Mt,Lt=O*(Mt+1),G=X+J+yt,Wt=X+tt+yt,Nt=X+tt+Lt,I=X+J+Lt;kt(G,Wt,Nt,I)}}}function _t(xt,X,P){c.push(xt),c.push(X),c.push(P)}function mt(xt,X,P){Jt(xt),Jt(X),Jt(P);let J=s.length/3,tt=y.generateTopUV(i,s,J-3,J-2,J-1);Ut(tt[0]),Ut(tt[1]),Ut(tt[2])}function kt(xt,X,P,J){Jt(xt),Jt(X),Jt(J),Jt(X),Jt(P),Jt(J);let tt=s.length/3,Mt=y.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);Ut(Mt[0]),Ut(Mt[1]),Ut(Mt[3]),Ut(Mt[1]),Ut(Mt[2]),Ut(Mt[3])}function Jt(xt){s.push(c[xt*3+0]),s.push(c[xt*3+1]),s.push(c[xt*3+2])}function Ut(xt){r.push(xt.x),r.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return hg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ch[s.type]().fromJSON(s)),new n(i,t.options)}},lg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],h=t[s*3],f=t[s*3+1];return[new It(r,o),new It(a,c),new It(h,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[i*3],f=t[i*3+1],u=t[i*3+2],d=t[s*3],l=t[s*3+1],p=t[s*3+2],M=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-f)<Math.abs(o-h)?[new It(o,1-c),new It(h,1-u),new It(d,1-p),new It(M,1-x)]:[new It(a,1-c),new It(f,1-u),new It(l,1-p),new It(m,1-x)]}};function hg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ho=class n extends dc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},In=class n extends an{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Fe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],f=1/e,u=new W,d=new It,l=new W,p=new W,M=new W,m=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,l.x=x*1,l.y=-m,l.z=x*0,M.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(M.x,M.y,M.z);break;default:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,l.x=x*1,l.y=-m,l.z=x*0,p.copy(l),l.x+=M.x,l.y+=M.y,l.z+=M.z,l.normalize(),c.push(l.x,l.y,l.z),M.copy(p)}for(let y=0;y<=e;y++){let b=i+y*f*s,v=Math.sin(b),S=Math.cos(b);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*v,u.y=t[_].y,u.z=t[_].x*S,o.push(u.x,u.y,u.z),d.x=y/e,d.y=_/(t.length-1),a.push(d.x,d.y);let w=c[3*_+0]*v,g=c[3*_+1],T=c[3*_+0]*S;h.push(w,g,T)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let v=b+y*t.length,S=v,_=v+t.length,w=v+t.length+1,g=v+1;r.push(S,_,g),r.push(w,g,_)}this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("uv",new we(a,2)),this.setAttribute("normal",new we(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Qt=class n extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),h=a+1,f=c+1,u=t/a,d=e/c,l=[],p=[],M=[],m=[];for(let x=0;x<f;x++){let y=x*d-o;for(let b=0;b<h;b++){let v=b*u-r;p.push(v,-y,0),M.push(0,0,1),m.push(b/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<a;y++){let b=y+h*x,v=y+h*(x+1),S=y+1+h*(x+1),_=y+1+h*x;l.push(b,v,_),l.push(v,S,_)}this.setIndex(l),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(M,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ms=class n extends an{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],h=[],f=[],u=t,d=(e-t)/s,l=new W,p=new It;for(let M=0;M<=s;M++){for(let m=0;m<=i;m++){let x=r+m/i*o;l.x=u*Math.cos(x),l.y=u*Math.sin(x),c.push(l.x,l.y,l.z),h.push(0,0,1),p.x=(l.x/e+1)/2,p.y=(l.y/e+1)/2,f.push(p.x,p.y)}u+=d}for(let M=0;M<s;M++){let m=M*(i+1);for(let x=0;x<i;x++){let y=x+m,b=y,v=y+i+1,S=y+i+2,_=y+1;a.push(b,v,_),a.push(v,S,_)}}this.setIndex(a),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},la=class n extends an{constructor(t=new yn([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(o,2));function h(f){let u=s.length/3,d=f.extractPoints(e),l=d.shape,p=d.holes;Ns.isClockWise(l)===!1&&(l=l.reverse());for(let m=0,x=p.length;m<x;m++){let y=p[m];Ns.isClockWise(y)===!0&&(p[m]=y.reverse())}let M=Ns.triangulateShape(l,p);for(let m=0,x=p.length;m<x;m++){let y=p[m];l=l.concat(y)}for(let m=0,x=l.length;m<x;m++){let y=l[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,x=M.length;m<x;m++){let y=M[m],b=y[0]+u,v=y[1]+u,S=y[2]+u;i.push(b,v,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return fg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function fg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ke=class n extends an{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,f=[],u=new W,d=new W,l=[],p=[],M=[],m=[];for(let x=0;x<=i;x++){let y=[],b=x/i,v=o+b*a,S=t*Math.cos(v),_=Math.sqrt(t*t-S*S),w=0;x===0&&o===0?w=.5/e:x===i&&c===Math.PI&&(w=-.5/e);for(let g=0;g<=e;g++){let T=g/e,A=s+T*r;u.x=-_*Math.cos(A),u.y=S,u.z=_*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),m.push(T+w,1-b),y.push(h++)}f.push(y)}for(let x=0;x<i;x++)for(let y=0;y<e;y++){let b=f[x][y+1],v=f[x][y],S=f[x+1][y],_=f[x+1][y+1];(x!==0||o>0)&&l.push(b,v,_),(x!==i-1||c<Math.PI)&&l.push(v,S,_)}this.setIndex(l),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(M,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ae=class n extends an{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],h=[],f=[],u=[],d=new W,l=new W,p=new W;for(let M=0;M<=i;M++){let m=o+M/i*a;for(let x=0;x<=s;x++){let y=x/s*r;l.x=(t+e*Math.cos(m))*Math.cos(y),l.y=(t+e*Math.cos(m))*Math.sin(y),l.z=e*Math.sin(m),h.push(l.x,l.y,l.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(l,d).normalize(),f.push(p.x,p.y,p.z),u.push(x/s),u.push(M/i)}}for(let M=1;M<=i;M++)for(let m=1;m<=s;m++){let x=(s+1)*M+m-1,y=(s+1)*(M-1)+m-1,b=(s+1)*(M-1)+m,v=(s+1)*M+m;c.push(x,y,v),c.push(y,b,v)}this.setIndex(c),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ci=class n extends an{constructor(t=new yc(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,c=new W,h=new It,f=new W,u=[],d=[],l=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(l,2));function M(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),y(),x()}function m(b){f=t.getPointAt(b/e,f);let v=o.normals[b],S=o.binormals[b];for(let _=0;_<=s;_++){let w=_/s*Math.PI*2,g=Math.sin(w),T=-Math.cos(w);c.x=T*v.x+g*S.x,c.y=T*v.y+g*S.y,c.z=T*v.z+g*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,u.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let S=(s+1)*(b-1)+(v-1),_=(s+1)*b+(v-1),w=(s+1)*b+v,g=(s+1)*(b-1)+v;p.push(S,_,g),p.push(_,w,g)}}function y(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)h.x=b/e,h.y=v/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ch[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function po(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(k0(s))s.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(k0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function li(n){let t={};for(let e=0;e<n.length;e++){let i=po(n[e]);for(let s in i)t[s]=i[s]}return t}function k0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ug(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ld(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var N1={clone:po,merge:li},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=po(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new It().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hh=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fo=class extends ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var jn=class extends ps{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new oe(16777215),this.specular=new oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=Ac,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fi=class extends ps{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=Ac,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fh=class extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uh=class extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}var Br=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dh=class extends Br{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lu:r=t,a=2*e-i;break;case Du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Lu:o=t,c=2*i-e;break;case Du:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let h=(i-e)*.5,f=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,l=this._weightNext,p=(i-e)/(s-e),M=p*p,m=M*p,x=-d*m+2*d*M-d*p,y=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*p+1,b=(-1-l)*m+(1.5+l)*M+.5*p,v=l*m-l*M;for(let S=0;S!==a;++S)r[S]=x*o[f+S]+y*o[h+S]+b*o[c+S]+v*o[u+S];return r}},ph=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,f=(i-e)/(s-e),u=1-f;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[c+d]*f;return r}},mh=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gh=class extends Br{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(i-e)/(s-e),M=1-p;for(let m=0;m!==a;++m)r[m]=o[h+m]*M+o[c+m]*p;return r}let d=a*2,l=t-1;for(let p=0;p!==a;++p){let M=o[h+p],m=o[c+p],x=l*d+p*2,y=u[x],b=u[x+1],v=t*d+p*2,S=f[v],_=f[v+1],w=(i-e)/(s-e),g,T,A,E,R;for(let F=0;F<8;F++){g=w*w,T=g*w,A=1-w,E=A*A,R=E*A;let N=R*e+3*E*w*y+3*A*g*S+T*s-i;if(Math.abs(N)<1e-10)break;let z=3*E*(y-e)+6*A*w*(S-y)+3*g*(s-S);if(Math.abs(z)<1e-10)break;w=w-N/z,w=Math.max(0,Math.min(1,w))}r[p]=R*M+3*E*w*b+3*A*g*_+T*m}return r}},Bi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gl(e,this.TimeBufferType),this.values=Gl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Gl(t.times,Array),values:Gl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ka:e=this.InterpolantFactoryMethodDiscrete;break;case th:e=this.InterpolantFactoryMethodLinear;break;case Wl:e=this.InterpolantFactoryMethodSmooth;break;case Pu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ve("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return th;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(_e("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(_e("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){_e("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){_e("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&i2(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){_e("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],f=t[a+1];if(h!==f&&(a!==1||h!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,l=u+i;for(let p=0;p!==i;++p){let M=e[u+p];if(M!==e[d+p]||M!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let l=0;l!==i;++l)e[d+l]=e[u+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bi.prototype.ValueTypeName="";Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=th;var Or=class extends Bi{constructor(t,e,i){super(t,e,i)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Ka;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}};xh.prototype.ValueTypeName="color";var yh=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}};yh.prototype.ValueTypeName="number";var _h=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),h=t*a;for(let f=h+a;h!==f;h+=4)qi.slerpFlat(r,0,o,h-a,o,h,c);return r}},wc=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _h(this.times,this.values,this.getValueSize(),t)}};wc.prototype.ValueTypeName="quaternion";wc.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends Bi{constructor(t,e,i){super(t,e,i)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Ka;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}};vh.prototype.ValueTypeName="vector";var Mh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let l=h[u],p=h[u+1];if(l.global&&(l.lastIndex=0),l.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},F1=new Mh,bh=class{constructor(t){this.manager=t!==void 0?t:F1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};bh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends Un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oi=class extends ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ru=new Ee,G0=new W,V0=new W,Sh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;G0.setFromMatrixPosition(t.matrixWorld),e.position.copy(G0),V0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(V0),e.updateMatrixWorld(),Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Ko||e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vl=new W,Hl=new qi,Ds=new W,Tc=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=us,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vl,Hl,Ds),Ds.x===1&&Ds.y===1&&Ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Hl,Ds.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Vl,Hl,Ds),Ds.x===1&&Ds.y===1&&Ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Hl,Ds.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Dr=new W,H0=new It,W0=new It,un=class extends Tc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dr.x,Dr.y).multiplyScalar(-t/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dr.x,Dr.y).multiplyScalar(-t/Dr.z)}getViewSize(t,e){return this.getViewBounds(t,H0,W0),e.subVectors(W0,H0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ou=class extends Sh{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},cr=class extends ha{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fa=class extends Tc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zu=class extends Sh{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ti=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new zu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zo=-90,Jo=1,wh=class extends Un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Zo,Jo,t,e);s.layers=this.layers,this.add(s);let r=new un(Zo,Jo,t,e);r.layers=this.layers,this.add(r);let o=new un(Zo,Jo,t,e);o.layers=this.layers,this.add(o);let a=new un(Zo,Jo,t,e);a.layers=this.layers,this.add(a);let c=new un(Zo,Jo,t,e);c.layers=this.layers,this.add(c);let h=new un(Zo,Jo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===us)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,d,l),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Th=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var hd="\\[\\]\\.:\\/",mg=new RegExp("["+hd+"]","g"),fd="[^"+hd+"]",gg="[^"+hd.replace("\\.","")+"]",xg=/((?:WC+[\/:])*)/.source.replace("WC",fd),yg=/(WCOD+)?/.source.replace("WCOD",gg),_g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),Mg=new RegExp("^"+xg+yg+_g+vg+"$"),bg=["material","materials","bones","map"],ku=class{constructor(t,e,i){let s=i||fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mg,"")}static parseTrackName(t){let e=Mg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){_e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){_e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;_e("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=ku;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Av=new Float32Array(1);var X0=new Ee,lr=class{constructor(t,e,i=0,s=1/0){this.ray=new cc(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):_e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return X0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(X0),this}intersectObject(t,e=!0,i=[]){return Gu(t,this,i,e),i.sort(Y0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Gu(t[s],this,i,e);return i.sort(Y0),i}};function Y0(n,t){return n.distance-t.distance}function Gu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Gu(r[o],t,e,!0)}}var Vu=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ud(n,t,e,i){let s=Sg(i);switch(e){case sd:return n*t;case Lh:return n*t/s.components*s.byteLength;case Dh:return n*t/s.components*s.byteLength;case Hr:return n*t*2/s.components*s.byteLength;case Uh:return n*t*2/s.components*s.byteLength;case rd:return n*t*3/s.components*s.byteLength;case Ji:return n*t*4/s.components*s.byteLength;case Nh:return n*t*4/s.components*s.byteLength;case Rc:case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ic:case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bh:case zh:return Math.max(n,16)*Math.max(t,8)/4;case Fh:case Oh:return Math.max(n,8)*Math.max(t,8)/2;case kh:case Gh:case Hh:case Wh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vh:case Dc:case Xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ef:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case of:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case af:case cf:case lf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hf:case ff:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Uc:case uf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sg(n){switch(n){case Ai:case td:return{byteLength:1,components:1};case da:case ed:case Vs:return{byteLength:2,components:1};case Ph:case Ih:return{byteLength:2,components:4};case xs:case Rh:case Zi:return{byteLength:4,components:1};case nd:case id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function rp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Cg(n){let t=new WeakMap;function e(a,c){let h=a.array,f=a.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),a.onUploadCallback();let l;if(h instanceof Float32Array)l=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)l=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=n.HALF_FLOAT:l=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=n.SHORT;else if(h instanceof Uint32Array)l=n.UNSIGNED_INT;else if(h instanceof Int32Array)l=n.INT;else if(h instanceof Int8Array)l=n.BYTE;else if(h instanceof Uint8Array)l=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,f);else{u.sort((l,p)=>l.start-p.start);let d=0;for(let l=1;l<u.length;l++){let p=u[d],M=u[l];M.start<=p.start+p.count+1?p.count=Math.max(p.count,M.start+M.count-p.start):(++d,u[d]=M)}u.length=d+1;for(let l=0,p=u.length;l<p;l++){let M=u[l];n.bufferSubData(h,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pg=`#ifdef USE_ALPHAHASH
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
#endif`,Ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ng=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bg=`#ifdef USE_BATCHING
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
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t3=`vec3 transformedNormal = objectNormal;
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
#endif`,e3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r3="gl_FragColor = linearToOutputTexel( gl_FragColor );",o3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a3=`#ifdef USE_ENVMAP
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
#endif`,c3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,l3=`#ifdef USE_ENVMAP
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
#endif`,h3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f3=`#ifdef USE_ENVMAP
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
#endif`,u3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g3=`#ifdef USE_GRADIENTMAP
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
}`,x3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,b3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,E3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,C3=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,R3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,P3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I3=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,L3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z3=`#if defined( USE_POINTS_UV )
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
#endif`,k3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X3=`#ifdef USE_MORPHTARGETS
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
#endif`,Y3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j3=`#ifdef USE_NORMALMAP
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
#endif`,Q3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,px=`float getShadowMask() {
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Fx=`#if DEPTH_PACKING == 3200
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
}`,Bx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`uniform float scale;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,Yx=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,qx=`#define MATCAP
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define NORMAL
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
}`,$x=`#define NORMAL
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
}`,jx=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Qx=`#define STANDARD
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
}`,t4=`#define STANDARD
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
}`,e4=`#define TOON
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
}`,n4=`#define TOON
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
}`,i4=`uniform float size;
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
}`,s4=`uniform vec3 diffuse;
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
}`,r4=`#include <common>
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
}`,o4=`uniform vec3 color;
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
}`,a4=`uniform float rotation;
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
}`,c4=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Rg,alphahash_pars_fragment:Pg,alphamap_fragment:Ig,alphamap_pars_fragment:Lg,alphatest_fragment:Dg,alphatest_pars_fragment:Ug,aomap_fragment:Ng,aomap_pars_fragment:Fg,batching_pars_vertex:Bg,batching_vertex:Og,begin_vertex:zg,beginnormal_vertex:kg,bsdfs:Gg,iridescence_fragment:Vg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:qg,color_fragment:Zg,color_pars_fragment:Jg,color_pars_vertex:$g,color_vertex:Kg,common:jg,cube_uv_reflection_fragment:Qg,defaultnormal_vertex:t3,displacementmap_pars_vertex:e3,displacementmap_vertex:n3,emissivemap_fragment:i3,emissivemap_pars_fragment:s3,colorspace_fragment:r3,colorspace_pars_fragment:o3,envmap_fragment:a3,envmap_common_pars_fragment:c3,envmap_pars_fragment:l3,envmap_pars_vertex:h3,envmap_physical_pars_fragment:M3,envmap_vertex:f3,fog_vertex:u3,fog_pars_vertex:d3,fog_fragment:p3,fog_pars_fragment:m3,gradientmap_pars_fragment:g3,lightmap_pars_fragment:x3,lights_lambert_fragment:y3,lights_lambert_pars_fragment:_3,lights_pars_begin:v3,lights_toon_fragment:b3,lights_toon_pars_fragment:S3,lights_phong_fragment:w3,lights_phong_pars_fragment:T3,lights_physical_fragment:A3,lights_physical_pars_fragment:E3,lights_fragment_begin:C3,lights_fragment_maps:R3,lights_fragment_end:P3,lightprobes_pars_fragment:I3,logdepthbuf_fragment:L3,logdepthbuf_pars_fragment:D3,logdepthbuf_pars_vertex:U3,logdepthbuf_vertex:N3,map_fragment:F3,map_pars_fragment:B3,map_particle_fragment:O3,map_particle_pars_fragment:z3,metalnessmap_fragment:k3,metalnessmap_pars_fragment:G3,morphinstance_vertex:V3,morphcolor_vertex:H3,morphnormal_vertex:W3,morphtarget_pars_vertex:X3,morphtarget_vertex:Y3,normal_fragment_begin:q3,normal_fragment_maps:Z3,normal_pars_fragment:J3,normal_pars_vertex:$3,normal_vertex:K3,normalmap_pars_fragment:j3,clearcoat_normal_fragment_begin:Q3,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:ex,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ox,dithering_fragment:ax,dithering_pars_fragment:cx,roughnessmap_fragment:lx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:ux,shadowmap_vertex:dx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:yx,specularmap_fragment:_x,specularmap_pars_fragment:vx,tonemapping_fragment:Mx,tonemapping_pars_fragment:bx,transmission_fragment:Sx,transmission_pars_fragment:wx,uv_pars_fragment:Tx,uv_pars_vertex:Ax,uv_vertex:Ex,worldpos_vertex:Cx,background_vert:Rx,background_frag:Px,backgroundCube_vert:Ix,backgroundCube_frag:Lx,cube_vert:Dx,cube_frag:Ux,depth_vert:Nx,depth_frag:Fx,distance_vert:Bx,distance_frag:Ox,equirect_vert:zx,equirect_frag:kx,linedashed_vert:Gx,linedashed_frag:Vx,meshbasic_vert:Hx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:Yx,meshmatcap_vert:qx,meshmatcap_frag:Zx,meshnormal_vert:Jx,meshnormal_frag:$x,meshphong_vert:Kx,meshphong_frag:jx,meshphysical_vert:Qx,meshphysical_frag:t4,meshtoon_vert:e4,meshtoon_frag:n4,points_vert:i4,points_frag:s4,shadow_vert:r4,shadow_frag:o4,sprite_vert:a4,sprite_frag:c4},fe={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Ws={basic:{uniforms:li([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:li([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:li([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:li([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:li([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new oe(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:li([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:li([fe.points,fe.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:li([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:li([fe.common,fe.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:li([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:li([fe.sprite,fe.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:li([fe.common,fe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:li([fe.lights,fe.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Ws.physical={uniforms:li([Ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var mf={r:0,b:0,g:0},l4=new Ee,op=new Ae;op.set(-1,0,0,0,1,0,0,0,1);function h4(n,t,e,i,s,r){let o=new oe(0),a=s===!0?0:1,c,h,f=null,u=0,d=null;function l(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=t.get(b,v)}return b}function p(y){let b=!1,v=l(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(y,b){let v=l(b);v&&(v.isCubeTexture||v.mapping===Ec)?(h===void 0&&(h=new en(new Ie(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:po(Ws.backgroundCube.uniforms),vertexShader:Ws.backgroundCube.vertexShader,fragmentShader:Ws.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,_,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(l4.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(op),h.material.toneMapped=ze.getTransfer(v.colorSpace)!==Ke,(f!==v||u!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new en(new Qt(2,2),new _n({name:"BackgroundMaterial",uniforms:po(Ws.background.uniforms),vertexShader:Ws.background.vertexShader,fragmentShader:Ws.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ze.getTransfer(v.colorSpace)!==Ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,b){y.getRGB(mf,ld(n)),e.buffers.color.setClear(mf.r,mf.g,mf.b,b,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:M,dispose:x}}function f4(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(E,R,F,B,N){let z=!1,O=u(E,B,F,R);r!==O&&(r=O,h(r.object)),z=l(E,B,F,N),z&&p(E,B,F,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(E,R,F,B),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function h(E){return n.bindVertexArray(E)}function f(E){return n.deleteVertexArray(E)}function u(E,R,F,B){let N=B.wireframe===!0,z=i[R.id];z===void 0&&(z={},i[R.id]=z);let O=E.isInstancedMesh===!0?E.id:0,V=z[O];V===void 0&&(V={},z[O]=V);let nt=V[F.id];nt===void 0&&(nt={},V[F.id]=nt);let ut=nt[N];return ut===void 0&&(ut=d(c()),nt[N]=ut),ut}function d(E){let R=[],F=[],B=[];for(let N=0;N<e;N++)R[N]=0,F[N]=0,B[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:B,object:E,attributes:{},index:null}}function l(E,R,F,B){let N=r.attributes,z=R.attributes,O=0,V=F.getAttributes();for(let nt in V)if(V[nt].location>=0){let lt=N[nt],Et=z[nt];if(Et===void 0&&(nt==="instanceMatrix"&&E.instanceMatrix&&(Et=E.instanceMatrix),nt==="instanceColor"&&E.instanceColor&&(Et=E.instanceColor)),lt===void 0||lt.attribute!==Et||Et&&lt.data!==Et.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function p(E,R,F,B){let N={},z=R.attributes,O=0,V=F.getAttributes();for(let nt in V)if(V[nt].location>=0){let lt=z[nt];lt===void 0&&(nt==="instanceMatrix"&&E.instanceMatrix&&(lt=E.instanceMatrix),nt==="instanceColor"&&E.instanceColor&&(lt=E.instanceColor));let Et={};Et.attribute=lt,lt&&lt.data&&(Et.data=lt.data),N[nt]=Et,O++}r.attributes=N,r.attributesNum=O,r.index=B}function M(){let E=r.newAttributes;for(let R=0,F=E.length;R<F;R++)E[R]=0}function m(E){x(E,0)}function x(E,R){let F=r.newAttributes,B=r.enabledAttributes,N=r.attributeDivisors;F[E]=1,B[E]===0&&(n.enableVertexAttribArray(E),B[E]=1),N[E]!==R&&(n.vertexAttribDivisor(E,R),N[E]=R)}function y(){let E=r.newAttributes,R=r.enabledAttributes;for(let F=0,B=R.length;F<B;F++)R[F]!==E[F]&&(n.disableVertexAttribArray(F),R[F]=0)}function b(E,R,F,B,N,z,O){O===!0?n.vertexAttribIPointer(E,R,F,N,z):n.vertexAttribPointer(E,R,F,B,N,z)}function v(E,R,F,B){M();let N=B.attributes,z=F.getAttributes(),O=R.defaultAttributeValues;for(let V in z){let nt=z[V];if(nt.location>=0){let ut=N[V];if(ut===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(ut=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(ut=E.instanceColor)),ut!==void 0){let lt=ut.normalized,Et=ut.itemSize,ot=t.get(ut);if(ot===void 0)continue;let pt=ot.buffer,j=ot.type,Y=ot.bytesPerElement,ht=j===n.INT||j===n.UNSIGNED_INT||ut.gpuType===Rh;if(ut.isInterleavedBufferAttribute){let $=ut.data,_t=$.stride,mt=ut.offset;if($.isInstancedInterleavedBuffer){for(let kt=0;kt<nt.locationSize;kt++)x(nt.location+kt,$.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let kt=0;kt<nt.locationSize;kt++)m(nt.location+kt);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let kt=0;kt<nt.locationSize;kt++)b(nt.location+kt,Et/nt.locationSize,j,lt,_t*Y,(mt+Et/nt.locationSize*kt)*Y,ht)}else{if(ut.isInstancedBufferAttribute){for(let $=0;$<nt.locationSize;$++)x(nt.location+$,ut.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let $=0;$<nt.locationSize;$++)m(nt.location+$);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let $=0;$<nt.locationSize;$++)b(nt.location+$,Et/nt.locationSize,j,lt,Et*Y,Et/nt.locationSize*$*Y,ht)}}else if(O!==void 0){let lt=O[V];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(nt.location,lt);break;case 3:n.vertexAttrib3fv(nt.location,lt);break;case 4:n.vertexAttrib4fv(nt.location,lt);break;default:n.vertexAttrib1fv(nt.location,lt)}}}}y()}function S(){T();for(let E in i){let R=i[E];for(let F in R){let B=R[F];for(let N in B){let z=B[N];for(let O in z)f(z[O].object),delete z[O];delete B[N]}}delete i[E]}}function _(E){if(i[E.id]===void 0)return;let R=i[E.id];for(let F in R){let B=R[F];for(let N in B){let z=B[N];for(let O in z)f(z[O].object),delete z[O];delete B[N]}}delete i[E.id]}function w(E){for(let R in i){let F=i[R];for(let B in F){let N=F[B];if(N[E.id]===void 0)continue;let z=N[E.id];for(let O in z)f(z[O].object),delete z[O];delete N[E.id]}}}function g(E){for(let R in i){let F=i[R],B=E.isInstancedMesh===!0?E.id:0,N=F[B];if(N!==void 0){for(let z in N){let O=N[z];for(let V in O)f(O[V].object),delete O[V];delete N[z]}delete F[B],Object.keys(F).length===0&&delete i[R]}}}function T(){A(),o=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:g,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function u4(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let l=0;l<f;l++)d+=h[l];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function d4(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Ji&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let g=w===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ai&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Zi&&!g)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(ve("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let l=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:l,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:S,samples:_}}function p4(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Si,a=new Ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let l=u.length!==0||d||i!==0||s;return s=d,i=u.length,l},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,l){let p=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,x=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?f(null):h();else{let y=r?0:i,b=y*4,v=x.clippingState||null;c.value=v,v=f(p,d,b,l);for(let S=0;S!==b;++S)v[S]=e[S];x.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,d,l,p){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=c.value,p!==!0||m===null){let x=l+M*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,v=l;b!==M;++b,v+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var Wr=4,B1=[.125,.215,.35,.446,.526,.582],mo=20,m4=256,Nc=new fa,O1=new oe,dd=null,pd=0,md=0,gd=!1,g4=new W,xf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=g4}=r;dd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=k1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(dd,pd,md),this._renderer.xr.enabled=gd,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===kr||t.mapping===uo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:Vs,format:Ji,colorSpace:ja,depthBuffer:!1},s=z1(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=z1(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=x4(r)),this._blurMaterial=_4(r,t,e),this._ggxMaterial=y4(r,t,e)}return s}_compileMaterial(t){let e=new en(new an,t);this._renderer.compile(e,Nc)}_sceneToCubeUV(t,e,i,s,r){let c=new un(90,1,e,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,l=u.toneMapping;u.getClearColor(O1),u.toneMapping=gs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new en(new Ie,new be({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,m=M.material,x=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,x=!0):(m.color.copy(O1),x=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(c.up.set(0,h[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[b],r.y,r.z)):v===1?(c.up.set(0,0,h[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[b],r.z)):(c.up.set(0,h[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[b]));let S=this._cubeSize;ga(s,v*S,b>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(M,c),u.render(t,c)}u.toneMapping=l,u.autoClear=d,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===kr||t.mapping===uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=G1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=k1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ga(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Nc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,h=i/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),u=Math.sqrt(h*h-f*f),d=0+h*1.25,l=u*d,{_lodMax:p}=this,M=this._sizeLods[i],m=3*M*(i>p-Wr?i-p+Wr:0),x=4*(this._cubeSize-M);c.envMap.value=t.texture,c.roughness.value=l,c.mipInt.value=p-e,ga(r,m,x,3*M,2*M),s.setRenderTarget(r),s.render(a,Nc),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-i,ga(t,m,x,3*M,2*M),s.setRenderTarget(t),s.render(a,Nc)}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&_e("blur direction must be either latitudinal or longitudinal!");let f=3,u=this._lodMeshes[s];u.material=h;let d=h.uniforms,l=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*mo-1),M=r/p,m=isFinite(r)?1+Math.floor(f*M):mo;m>mo&&ve(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mo}`);let x=[],y=0;for(let w=0;w<mo;++w){let g=w/M,T=Math.exp(-g*g/2);x.push(T),w===0?y+=T:w<m&&(y+=2*T)}for(let w=0;w<x.length;w++)x[w]=x[w]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=x,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-i;let v=this._sizeLods[s],S=3*v*(s>b-Wr?s-b+Wr:0),_=4*(this._cubeSize-v);ga(e,S,_,3*v,2*v),c.setRenderTarget(e),c.render(u,Nc)}};function x4(n){let t=[],e=[],i=[],s=n,r=n-Wr+1+B1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Wr?c=B1[o-n+Wr-1]:o===0&&(c=0),e.push(c);let h=1/(a-2),f=-h,u=1+h,d=[f,f,u,f,u,u,f,f,u,u,f,u],l=6,p=6,M=3,m=2,x=1,y=new Float32Array(M*p*l),b=new Float32Array(m*p*l),v=new Float32Array(x*p*l);for(let _=0;_<l;_++){let w=_%3*2/3-1,g=_>2?0:-1,T=[w,g,0,w+2/3,g,0,w+2/3,g+1,0,w,g,0,w+2/3,g+1,0,w,g+1,0];y.set(T,M*p*_),b.set(d,m*p*_);let A=[_,_,_,_,_,_];v.set(A,x*p*_)}let S=new an;S.setAttribute("position",new sn(y,M)),S.setAttribute("uv",new sn(b,m)),S.setAttribute("faceIndex",new sn(v,x)),i.push(new en(S,null)),s>Wr&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function z1(n,t,e){let i=new Di(n,t,e);return i.texture.mapping=Ec,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ga(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function y4(n,t,e){return new _n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:m4,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_f(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function _4(n,t,e){let i=new Float32Array(mo),s=new W(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:mo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function k1(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function G1(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function _f(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var yf=class extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new hc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:Gs});r.uniforms.tEquirect.value=e;let o=new en(s,r),a=e.minFilter;return e.minFilter===Gr&&(e.minFilter=Wn),new wh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function v4(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,l=!1){return d==null?null:l?o(d):r(d)}function r(d){if(d&&d.isTexture){let l=d.mapping;if(l===Ah||l===Eh)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let M=new yf(p.height);return M.fromEquirectangularTexture(n,d),t.set(d,M),d.addEventListener("dispose",h),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let l=d.mapping,p=l===Ah||l===Eh,M=l===kr||l===uo;if(p||M){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new xf(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||M&&y&&c(y)?(i===null&&(i=new xf(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function a(d,l){return l===Ah?d.mapping=kr:l===Eh&&(d.mapping=uo),d}function c(d){let l=0,p=6;for(let M=0;M<p;M++)d[M]!==void 0&&l++;return l===p}function h(d){let l=d.target;l.removeEventListener("dispose",h);let p=t.get(l);p!==void 0&&(t.delete(l),p.dispose())}function f(d){let l=d.target;l.removeEventListener("dispose",f);let p=e.get(l);p!==void 0&&(e.delete(l),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function M4(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ao("WebGLRenderer: "+i+" extension not supported."),s}}}function b4(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let l=r.get(d);l&&(t.remove(l),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let l in d)t.update(d[l],n.ARRAY_BUFFER)}function h(u){let d=[],l=u.index,p=u.attributes.position,M=0;if(p===void 0)return;if(l!==null){let y=l.array;M=l.version;for(let b=0,v=y.length;b<v;b+=3){let S=y[b+0],_=y[b+1],w=y[b+2];d.push(S,_,_,w,w,S)}}else{let y=p.array;M=p.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let S=b+0,_=b+1,w=b+2;d.push(S,_,_,w,w,S)}}let m=new(p.count>=65535?oc:rc)(d,1);m.version=M;let x=r.get(u);x&&t.remove(x),r.set(u,m)}function f(u){let d=r.get(u);if(d){let l=u.index;l!==null&&d.version<l.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function S4(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function h(u,d,l){l!==0&&(n.drawElementsInstanced(i,d,r,u*o,l),e.update(d,i,l))}function f(u,d,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,l);let M=0;for(let m=0;m<l;m++)M+=d[m];e.update(M,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function w4(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:_e("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function T4(n,t,e){let i=new WeakMap,s=new rn;function r(o,a,c){let h=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==u){let T=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;l===!0&&(b=1),p===!0&&(b=2),M===!0&&(b=3);let v=a.attributes.position.count*b,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let _=new Float32Array(v*S*4*u),w=new nc(_,v,S,u);w.type=Zi,w.needsUpdate=!0;let g=b*4;for(let A=0;A<u;A++){let E=m[A],R=x[A],F=y[A],B=v*S*4*A;for(let N=0;N<E.count;N++){let z=N*g;l===!0&&(s.fromBufferAttribute(E,N),_[B+z+0]=s.x,_[B+z+1]=s.y,_[B+z+2]=s.z,_[B+z+3]=0),p===!0&&(s.fromBufferAttribute(R,N),_[B+z+4]=s.x,_[B+z+5]=s.y,_[B+z+6]=s.z,_[B+z+7]=0),M===!0&&(s.fromBufferAttribute(F,N),_[B+z+8]=s.x,_[B+z+9]=s.y,_[B+z+10]=s.z,_[B+z+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new It(v,S)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let l=0;for(let M=0;M<h.length;M++)l+=h[M];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function A4(n,t,e,i,s){let r=new WeakMap;function o(h){let f=s.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==f&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let l=h.skeleton;r.get(l)!==f&&(l.update(),r.set(l,f))}return d}function a(){r=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var E4={[Yu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[Ju]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[$u]:"CUSTOM_TONE_MAPPING"};function C4(n,t,e,i,s,r){let o=new Di(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new ar(t,e):void 0}),a=new Di(t,e,{type:Vs,depthBuffer:!1,stencilBuffer:!1}),c=new an;c.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new we([0,2,0,0,2,0],2));let h=new hh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new en(c,h),u=new fa(-1,1,1,-1,0,1),d=null,l=null,p=!1,M,m=null,x=[],y=!1;this.setSize=function(b,v){o.setSize(b,v),a.setSize(b,v);for(let S=0;S<x.length;S++){let _=x[S];_.setSize&&_.setSize(b,v)}},this.setEffects=function(b){x=b,y=x.length>0&&x[0].isRenderPass===!0;let v=o.width,S=o.height;for(let _=0;_<x.length;_++){let w=x[_];w.setSize&&w.setSize(v,S)}},this.begin=function(b,v){if(p||b.toneMapping===gs&&x.length===0)return!1;if(m=v,v!==null){let S=v.width,_=v.height;(o.width!==S||o.height!==_)&&this.setSize(S,_)}return y===!1&&b.setRenderTarget(o),M=b.toneMapping,b.toneMapping=gs,!0},this.hasRenderPass=function(){return y},this.end=function(b,v){b.toneMapping=M,p=!0;let S=o,_=a;for(let w=0;w<x.length;w++){let g=x[w];if(g.enabled!==!1&&(g.render(b,_,S,v),g.needsSwap!==!1)){let T=S;S=_,_=T}}if(d!==b.outputColorSpace||l!==b.toneMapping){d=b.outputColorSpace,l=b.toneMapping,h.defines={},ze.getTransfer(d)===Ke&&(h.defines.SRGB_TRANSFER="");let w=E4[l];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,b.setRenderTarget(m),b.render(f,u),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),c.dispose(),h.dispose()}}var ap=new Xn,_d=new ar(1,1),cp=new nc,lp=new sh,hp=new hc,V1=[],H1=[],W1=new Float32Array(16),X1=new Float32Array(9),Y1=new Float32Array(4);function ya(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=V1[s];if(r===void 0&&(r=new Float32Array(s),V1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vf(n,t){let e=H1[t];e===void 0&&(e=new Int32Array(t),H1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function R4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function P4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;n.uniform2fv(this.addr,t),qn(e,t)}}function I4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Yn(e,t))return;n.uniform3fv(this.addr,t),qn(e,t)}}function L4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;n.uniform4fv(this.addr,t),qn(e,t)}}function D4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qn(e,t)}else{if(Yn(e,i))return;Y1.set(i),n.uniformMatrix2fv(this.addr,!1,Y1),qn(e,i)}}function U4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qn(e,t)}else{if(Yn(e,i))return;X1.set(i),n.uniformMatrix3fv(this.addr,!1,X1),qn(e,i)}}function N4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qn(e,t)}else{if(Yn(e,i))return;W1.set(i),n.uniformMatrix4fv(this.addr,!1,W1),qn(e,i)}}function F4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function B4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;n.uniform2iv(this.addr,t),qn(e,t)}}function O4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Yn(e,t))return;n.uniform3iv(this.addr,t),qn(e,t)}}function z4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;n.uniform4iv(this.addr,t),qn(e,t)}}function k4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function G4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;n.uniform2uiv(this.addr,t),qn(e,t)}}function V4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Yn(e,t))return;n.uniform3uiv(this.addr,t),qn(e,t)}}function H4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;n.uniform4uiv(this.addr,t),qn(e,t)}}function W4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_d.compareFunction=e.isReversedDepthBuffer()?pf:df,r=_d):r=ap,e.setTexture2D(t||r,s)}function X4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||lp,s)}function Y4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||hp,s)}function q4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cp,s)}function Z4(n){switch(n){case 5126:return R4;case 35664:return P4;case 35665:return I4;case 35666:return L4;case 35674:return D4;case 35675:return U4;case 35676:return N4;case 5124:case 35670:return F4;case 35667:case 35671:return B4;case 35668:case 35672:return O4;case 35669:case 35673:return z4;case 5125:return k4;case 36294:return G4;case 36295:return V4;case 36296:return H4;case 35678:case 36198:case 36298:case 36306:case 35682:return W4;case 35679:case 36299:case 36307:return X4;case 35680:case 36300:case 36308:case 36293:return Y4;case 36289:case 36303:case 36311:case 36292:return q4}}function J4(n,t){n.uniform1fv(this.addr,t)}function $4(n,t){let e=ya(t,this.size,2);n.uniform2fv(this.addr,e)}function K4(n,t){let e=ya(t,this.size,3);n.uniform3fv(this.addr,e)}function j4(n,t){let e=ya(t,this.size,4);n.uniform4fv(this.addr,e)}function Q4(n,t){let e=ya(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ty(n,t){let e=ya(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ey(n,t){let e=ya(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ny(n,t){n.uniform1iv(this.addr,t)}function iy(n,t){n.uniform2iv(this.addr,t)}function sy(n,t){n.uniform3iv(this.addr,t)}function ry(n,t){n.uniform4iv(this.addr,t)}function oy(n,t){n.uniform1uiv(this.addr,t)}function ay(n,t){n.uniform2uiv(this.addr,t)}function cy(n,t){n.uniform3uiv(this.addr,t)}function ly(n,t){n.uniform4uiv(this.addr,t)}function hy(n,t,e){let i=this.cache,s=t.length,r=vf(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),qn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=_d:o=ap;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function fy(n,t,e){let i=this.cache,s=t.length,r=vf(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),qn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||lp,r[o])}function uy(n,t,e){let i=this.cache,s=t.length,r=vf(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),qn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hp,r[o])}function dy(n,t,e){let i=this.cache,s=t.length,r=vf(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),qn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cp,r[o])}function py(n){switch(n){case 5126:return J4;case 35664:return $4;case 35665:return K4;case 35666:return j4;case 35674:return Q4;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return oy;case 36294:return ay;case 36295:return cy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}var vd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Z4(e.type)}},Md=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=py(e.type)}},bd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},xd=/(\w+)(\])?(\[|\.)?/g;function q1(n,t){n.seq.push(t),n.map[t.id]=t}function my(n,t,e){let i=n.name,s=i.length;for(xd.lastIndex=0;;){let r=xd.exec(i),o=xd.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){q1(e,h===void 0?new vd(a,n,t):new Md(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new bd(a),q1(e,u)),e=u}}}var xa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);my(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Z1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var gy=37297,xy=0;function yy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var J1=new Ae;function _y(n){ze._getMatrix(J1,ze.workingColorSpace,n);let t=`mat3( ${J1.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(n)){case Qa:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+yy(n.getShaderSource(t),a)}else return r}function vy(n,t){let e=_y(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var My={[Yu]:"Linear",[qu]:"Reinhard",[Zu]:"Cineon",[Ju]:"ACESFilmic",[Ku]:"AgX",[ju]:"Neutral",[$u]:"Custom"};function by(n,t){let e=My[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gf=new W;function Sy(){ze.getLuminanceCoefficients(gf);let n=gf.x.toFixed(4),t=gf.y.toFixed(4),e=gf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bc).join(`
`)}function Ty(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ay(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Bc(n){return n!==""}function K1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function j1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(n){return n.replace(Ey,Ry)}var Cy=new Map;function Ry(n,t){let e=Ue[t];if(e===void 0){let i=Cy.get(t);if(i!==void 0)e=Ue[i],ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Sd(e)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q1(n){return n.replace(Py,Iy)}function Iy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ly={[zi]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};function Dy(n){return Ly[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uy={[kr]:"ENVMAP_TYPE_CUBE",[uo]:"ENVMAP_TYPE_CUBE",[Ec]:"ENVMAP_TYPE_CUBE_UV"};function Ny(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Uy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Fy={[uo]:"ENVMAP_MODE_REFRACTION"};function By(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Fy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Oy={[Ac]:"ENVMAP_BLENDING_MULTIPLY",[p1]:"ENVMAP_BLENDING_MIX",[m1]:"ENVMAP_BLENDING_ADD"};function zy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Oy[n.combine]||"ENVMAP_BLENDING_NONE"}function ky(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Gy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Dy(e),h=Ny(e),f=By(e),u=zy(e),d=ky(e),l=wy(e),p=Ty(r),M=s.createProgram(),m,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bc).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bc).join(`
`),x.length>0&&(x+=`
`)):(m=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bc).join(`
`),x=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gs?"#define TONE_MAPPING":"",e.toneMapping!==gs?Ue.tonemapping_pars_fragment:"",e.toneMapping!==gs?by("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,vy("linearToOutputTexel",e.outputColorSpace),Sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bc).join(`
`)),o=Sd(o),o=K1(o,e),o=j1(o,e),a=Sd(a),a=K1(a,e),a=j1(a,e),o=Q1(o),a=Q1(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=y+m+o,v=y+x+a,S=Z1(s,s.VERTEX_SHADER,b),_=Z1(s,s.FRAGMENT_SHADER,v);s.attachShader(M,S),s.attachShader(M,_),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function w(E){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(M)||"",F=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(_)||"",N=R.trim(),z=F.trim(),O=B.trim(),V=!0,nt=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,S,_);else{let ut=$1(s,S,"vertex"),lt=$1(s,_,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+ut+`
`+lt)}else N!==""?ve("WebGLProgram: Program Info Log:",N):(z===""||O==="")&&(nt=!1);nt&&(E.diagnostics={runnable:V,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:O,prefix:x}})}s.deleteShader(S),s.deleteShader(_),g=new xa(s,M),T=Ay(s,M)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(M,gy)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=_,this}var Vy=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Td(t),e.set(t,i)),i}},Td=class{constructor(t){this.id=Vy++,this.code=t,this.usedTimes=0}};function Hy(n){return n===Hr||n===Dc||n===Uc}function Wy(n,t,e,i,s,r){let o=new ea,a=new wd,c=new Set,h=[],f=new Map,u=i.logarithmicDepthBuffer,d=i.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function M(g,T,A,E,R,F){let B=E.fog,N=R.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||z,O),nt=V&&V.mapping===Ec?V.image.height:null,ut=l[g.type];g.precision!==null&&(d=i.getMaxPrecision(g.precision),d!==g.precision&&ve("WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));let lt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Et=lt!==void 0?lt.length:0,ot=0;N.morphAttributes.position!==void 0&&(ot=1),N.morphAttributes.normal!==void 0&&(ot=2),N.morphAttributes.color!==void 0&&(ot=3);let pt,j,Y,ht;if(ut){let te=Ws[ut];pt=te.vertexShader,j=te.fragmentShader}else{pt=g.vertexShader,j=g.fragmentShader;let te=a.getVertexShaderStage(g),ge=a.getFragmentShaderStage(g);a.update(g,te,ge),Y=te.id,ht=ge.id}let $=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),mt=R.isInstancedMesh===!0,kt=R.isBatchedMesh===!0,Jt=!!g.map,Ut=!!g.matcap,xt=!!V,X=!!g.aoMap,P=!!g.lightMap,J=!!g.bumpMap&&g.wireframe===!1,tt=!!g.normalMap,Mt=!!g.displacementMap,Q=!!g.emissiveMap,yt=!!g.metalnessMap,Lt=!!g.roughnessMap,G=g.anisotropy>0,Wt=g.clearcoat>0,Nt=g.dispersion>0,I=g.iridescence>0,C=g.sheen>0,K=g.transmission>0,rt=G&&!!g.anisotropyMap,dt=Wt&&!!g.clearcoatMap,Yt=Wt&&!!g.clearcoatNormalMap,$t=Wt&&!!g.clearcoatRoughnessMap,Tt=I&&!!g.iridescenceMap,Rt=I&&!!g.iridescenceThicknessMap,Xt=C&&!!g.sheenColorMap,le=C&&!!g.sheenRoughnessMap,H=!!g.specularMap,st=!!g.specularColorMap,ft=!!g.specularIntensityMap,Pt=K&&!!g.transmissionMap,Zt=K&&!!g.thicknessMap,Z=!!g.gradientMap,Ot=!!g.alphaMap,vt=g.alphaTest>0,Dt=!!g.alphaHash,Ft=!!g.extensions,Ct=gs;g.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let Kt={shaderID:ut,shaderType:g.type,shaderName:g.name,vertexShader:pt,fragmentShader:j,defines:g.defines,customVertexShaderID:Y,customFragmentShaderID:ht,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:kt,batchingColor:kt&&R._colorsTexture!==null,instancing:mt,instancingColor:mt&&R.instanceColor!==null,instancingMorph:mt&&R.morphTexture!==null,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Jt,matcap:Ut,envMap:xt,envMapMode:xt&&V.mapping,envMapCubeUVHeight:nt,aoMap:X,lightMap:P,bumpMap:J,normalMap:tt,displacementMap:Mt,emissiveMap:Q,normalMapObjectSpace:tt&&g.normalMapType===y1,normalMapTangentSpace:tt&&g.normalMapType===ma,packedNormalMap:tt&&g.normalMapType===ma&&Hy(g.normalMap.format),metalnessMap:yt,roughnessMap:Lt,anisotropy:G,anisotropyMap:rt,clearcoat:Wt,clearcoatMap:dt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:$t,dispersion:Nt,iridescence:I,iridescenceMap:Tt,iridescenceThicknessMap:Rt,sheen:C,sheenColorMap:Xt,sheenRoughnessMap:le,specularMap:H,specularColorMap:st,specularIntensityMap:ft,transmission:K,transmissionMap:Pt,thicknessMap:Zt,gradientMap:Z,opaque:g.transparent===!1&&g.blending===rr&&g.alphaToCoverage===!1,alphaMap:Ot,alphaTest:vt,alphaHash:Dt,combine:g.combine,mapUv:Jt&&p(g.map.channel),aoMapUv:X&&p(g.aoMap.channel),lightMapUv:P&&p(g.lightMap.channel),bumpMapUv:J&&p(g.bumpMap.channel),normalMapUv:tt&&p(g.normalMap.channel),displacementMapUv:Mt&&p(g.displacementMap.channel),emissiveMapUv:Q&&p(g.emissiveMap.channel),metalnessMapUv:yt&&p(g.metalnessMap.channel),roughnessMapUv:Lt&&p(g.roughnessMap.channel),anisotropyMapUv:rt&&p(g.anisotropyMap.channel),clearcoatMapUv:dt&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&p(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:le&&p(g.sheenRoughnessMap.channel),specularMapUv:H&&p(g.specularMap.channel),specularColorMapUv:st&&p(g.specularColorMap.channel),specularIntensityMapUv:ft&&p(g.specularIntensityMap.channel),transmissionMapUv:Pt&&p(g.transmissionMap.channel),thicknessMapUv:Zt&&p(g.thicknessMap.channel),alphaMapUv:Ot&&p(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(tt||G),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Jt||Ot),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&tt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:ot,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Jt&&g.map.isVideoTexture===!0&&ze.getTransfer(g.map.colorSpace)===Ke,decodeVideoTextureEmissive:Q&&g.emissiveMap.isVideoTexture===!0&&ze.getTransfer(g.emissiveMap.colorSpace)===Ke,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ye,flipSided:g.side===ni,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ft&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&g.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function m(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)T.push(A),T.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(x(T,g),y(T,g),T.push(n.outputColorSpace)),T.push(g.customProgramCacheKey),T.join()}function x(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapCubeUVHeight),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.morphAttributeCount),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbes),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function y(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function b(g){let T=l[g.type],A;if(T){let E=Ws[T];A=N1.clone(E.uniforms)}else A=g.uniforms;return A}function v(g,T){let A=f.get(T);return A!==void 0?++A.usedTimes:(A=new Gy(n,T,g,s),h.push(A),f.set(T,A)),A}function S(g){if(--g.usedTimes===0){let T=h.indexOf(g);h[T]=h[h.length-1],h.pop(),f.delete(g.cacheKey),g.destroy()}}function _(g){a.remove(g)}function w(){a.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:b,acquireProgram:v,releaseProgram:S,releaseShaderCache:_,programs:h,dispose:w}}function Xy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Yy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ep(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function np(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let l=0;return d.isInstancedMesh&&(l+=2),d.isSkinnedMesh&&(l+=1),l}function a(d,l,p,M,m,x){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:l,material:p,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:x},n[t]=y):(y.id=d.id,y.object=d,y.geometry=l,y.material=p,y.materialVariant=o(d),y.groupOrder=M,y.renderOrder=d.renderOrder,y.z=m,y.group=x),t++,y}function c(d,l,p,M,m,x){let y=a(d,l,p,M,m,x);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function h(d,l,p,M,m,x){let y=a(d,l,p,M,m,x);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function f(d,l,p){e.length>1&&e.sort(d||Yy),i.length>1&&i.sort(l||ep),s.length>1&&s.sort(l||ep),p&&(e.reverse(),i.reverse(),s.reverse())}function u(){for(let d=t,l=n.length;d<l;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:u,sort:f}}function qy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new np,n.set(i,[o])):s>=r.length?(o=new np,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Zy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new oe};break;case"SpotLight":e={position:new W,direction:new W,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function Jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $y=0;function Ky(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function jy(n){let t=new Zy,e=Jy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new W);let s=new W,r=new Ee,o=new Ee;function a(h){let f=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let l=0,p=0,M=0,m=0,x=0,y=0,b=0,v=0,S=0,_=0,w=0;h.sort(Ky);for(let T=0,A=h.length;T<A;T++){let E=h[T],R=E.color,F=E.intensity,B=E.distance,N=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Hr?N=E.shadow.map.texture:N=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)f+=R.r*F,u+=R.g*F,d+=R.b*F;else if(E.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(E.sh.coefficients[z],F);w++}else if(E.isDirectionalLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,i.directionalShadow[l]=V,i.directionalShadowMap[l]=N,i.directionalShadowMatrix[l]=E.shadow.matrix,y++}i.directional[l]=z,l++}else if(E.isSpotLight){let z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(R).multiplyScalar(F),z.distance=B,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,i.spot[M]=z;let O=E.shadow;if(E.map&&(i.spotLightMap[S]=E.map,S++,O.updateMatrices(E),E.castShadow&&_++),i.spotLightMatrix[M]=O.matrix,E.castShadow){let V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,i.spotShadow[M]=V,i.spotShadowMap[M]=N,v++}M++}else if(E.isRectAreaLight){let z=t.get(E);z.color.copy(R).multiplyScalar(F),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=z,m++}else if(E.isPointLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let O=E.shadow,V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=N,i.pointShadowMatrix[p]=E.shadow.matrix,b++}i.point[p]=z,p++}else if(E.isHemisphereLight){let z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(F),z.groundColor.copy(E.groundColor).multiplyScalar(F),i.hemi[x]=z,x++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let g=i.hash;(g.directionalLength!==l||g.pointLength!==p||g.spotLength!==M||g.rectAreaLength!==m||g.hemiLength!==x||g.numDirectionalShadows!==y||g.numPointShadows!==b||g.numSpotShadows!==v||g.numSpotMaps!==S||g.numLightProbes!==w)&&(i.directional.length=l,i.spot.length=M,i.rectArea.length=m,i.point.length=p,i.hemi.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+S-_,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=w,g.directionalLength=l,g.pointLength=p,g.spotLength=M,g.rectAreaLength=m,g.hemiLength=x,g.numDirectionalShadows=y,g.numPointShadows=b,g.numSpotShadows=v,g.numSpotMaps=S,g.numLightProbes=w,i.version=$y++)}function c(h,f){let u=0,d=0,l=0,p=0,M=0,m=f.matrixWorldInverse;for(let x=0,y=h.length;x<y;x++){let b=h[x];if(b.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=i.spot[l];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),l++}else if(b.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=i.hemi[M];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),M++}}}return{setup:a,setupView:c,state:i}}function ip(n){let t=new jy(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function c(d){s.push(d)}function h(){t.setup(e)}function f(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function Qy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ip(n),t.set(s,[a])):r>=o.length?(a=new ip(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`,n_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],i_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],sp=new Ee,Fc=new W,yd=new W;function s_(n,t,e){let i=new ra,s=new It,r=new It,o=new rn,a=new fh,c=new uh,h={},f=e.maxTextureSize,u={[Li]:ni,[ni]:Li,[ye]:ye},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),l=d.clone();l.defines.HORIZONTAL_PASS=1;let p=new an;p.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new en(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zi;let x=this.type;this.render=function(_,w,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===J0&&(ve("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=zi);let T=n.getRenderTarget(),A=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Gs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let F=x!==this.type;F&&w.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(N=>N.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,N=_.length;B<N;B++){let z=_[B],O=z.shadow;if(O===void 0){ve("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));let nt=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=nt,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ua){if(z.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Di(s.x,s.y,{format:Hr,type:Vs,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new ar(s.x,s.y,Zi),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=Bs,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Kn,O.map.depthTexture.magFilter=Kn}else z.isPointLight?(O.map=new yf(s.x),O.map.depthTexture=new rh(s.x,xs)):(O.map=new Di(s.x,s.y),O.map.depthTexture=new ar(s.x,s.y,xs)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=Bs,this.type===zi?(O.map.depthTexture.compareFunction=nt?pf:df,O.map.depthTexture.minFilter=Wn,O.map.depthTexture.magFilter=Wn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Kn,O.map.depthTexture.magFilter=Kn);O.camera.updateProjectionMatrix()}let ut=O.map.isWebGLCubeRenderTarget?6:1;for(let lt=0;lt<ut;lt++){if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,lt),n.clear();else{lt===0&&(n.setRenderTarget(O.map),n.clear());let Et=O.getViewport(lt);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),R.viewport(o)}if(z.isPointLight){let Et=O.camera,ot=O.matrix,pt=z.distance||Et.far;pt!==Et.far&&(Et.far=pt,Et.updateProjectionMatrix()),Fc.setFromMatrixPosition(z.matrixWorld),Et.position.copy(Fc),yd.copy(Et.position),yd.add(n_[lt]),Et.up.copy(i_[lt]),Et.lookAt(yd),Et.updateMatrixWorld(),ot.makeTranslation(-Fc.x,-Fc.y,-Fc.z),sp.multiplyMatrices(Et.projectionMatrix,Et.matrixWorldInverse),O._frustum.setFromProjectionMatrix(sp,Et.coordinateSystem,Et.reversedDepth)}else O.updateMatrices(z);i=O.getFrustum(),v(w,g,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===ua&&y(O,g),O.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(T,A,E)};function y(_,w){let g=t.update(M);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,l.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Di(s.x,s.y,{format:Hr,type:Vs})),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(w,null,g,d,M,null),l.uniforms.shadow_pass.value=_.mapPass.texture,l.uniforms.resolution.value=_.mapSize,l.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(w,null,g,l,M,null)}function b(_,w,g,T){let A=null,E=g.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)A=E;else if(A=g.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=A.uuid,F=w.uuid,B=h[R];B===void 0&&(B={},h[R]=B);let N=B[F];N===void 0&&(N=A.clone(),B[F]=N,w.addEventListener("dispose",S)),A=N}if(A.visible=w.visible,A.wireframe=w.wireframe,T===ua?A.side=w.shadowSide!==null?w.shadowSide:w.side:A.side=w.shadowSide!==null?w.shadowSide:u[w.side],A.alphaMap=w.alphaMap,A.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,g.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=n.properties.get(A);R.light=g}return A}function v(_,w,g,T,A){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&A===ua)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,_.matrixWorld);let F=t.update(_),B=_.material;if(Array.isArray(B)){let N=F.groups;for(let z=0,O=N.length;z<O;z++){let V=N[z],nt=B[V.materialIndex];if(nt&&nt.visible){let ut=b(_,nt,T,A);_.onBeforeShadow(n,_,w,g,F,ut,V),n.renderBufferDirect(g,null,F,ut,_,V),_.onAfterShadow(n,_,w,g,F,ut,V)}}}else if(B.visible){let N=b(_,B,T,A);_.onBeforeShadow(n,_,w,g,F,N,null),n.renderBufferDirect(g,null,F,N,_,null),_.onAfterShadow(n,_,w,g,F,N,null)}}let R=_.children;for(let F=0,B=R.length;F<B;F++)v(R[F],w,g,T,A)}function S(_){_.target.removeEventListener("dispose",S);for(let g in h){let T=h[g],A=_.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function r_(n,t){function e(){let Z=!1,Ot=new rn,vt=null,Dt=new rn(0,0,0,0);return{setMask:function(Ft){vt!==Ft&&!Z&&(n.colorMask(Ft,Ft,Ft,Ft),vt=Ft)},setLocked:function(Ft){Z=Ft},setClear:function(Ft,Ct,Kt,te,ge){ge===!0&&(Ft*=te,Ct*=te,Kt*=te),Ot.set(Ft,Ct,Kt,te),Dt.equals(Ot)===!1&&(n.clearColor(Ft,Ct,Kt,te),Dt.copy(Ot))},reset:function(){Z=!1,vt=null,Dt.set(-1,0,0,0)}}}function i(){let Z=!1,Ot=!1,vt=null,Dt=null,Ft=null;return{setReversed:function(Ct){if(Ot!==Ct){let Kt=t.get("EXT_clip_control");Ct?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Ot=Ct;let te=Ft;Ft=null,this.setClear(te)}},getReversed:function(){return Ot},setTest:function(Ct){Ct?$(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(Ct){vt!==Ct&&!Z&&(n.depthMask(Ct),vt=Ct)},setFunc:function(Ct){if(Ot&&(Ct=C1[Ct]),Dt!==Ct){switch(Ct){case ql:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case Jl:n.depthFunc(n.LESS);break;case co:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=Ct}},setLocked:function(Ct){Z=Ct},setClear:function(Ct){Ft!==Ct&&(Ft=Ct,Ot&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){Z=!1,vt=null,Dt=null,Ft=null,Ot=!1}}}function s(){let Z=!1,Ot=null,vt=null,Dt=null,Ft=null,Ct=null,Kt=null,te=null,ge=null;return{setTest:function(Te){Z||(Te?$(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(Te){Ot!==Te&&!Z&&(n.stencilMask(Te),Ot=Te)},setFunc:function(Te,Mn,q){(vt!==Te||Dt!==Mn||Ft!==q)&&(n.stencilFunc(Te,Mn,q),vt=Te,Dt=Mn,Ft=q)},setOp:function(Te,Mn,q){(Ct!==Te||Kt!==Mn||te!==q)&&(n.stencilOp(Te,Mn,q),Ct=Te,Kt=Mn,te=q)},setLocked:function(Te){Z=Te},setClear:function(Te){ge!==Te&&(n.clearStencil(Te),ge=Te)},reset:function(){Z=!1,Ot=null,vt=null,Dt=null,Ft=null,Ct=null,Kt=null,te=null,ge=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,h=new WeakMap,f={},u={},d={},l=new WeakMap,p=[],M=null,m=!1,x=null,y=null,b=null,v=null,S=null,_=null,w=null,g=new oe(0,0,0),T=0,A=!1,E=null,R=null,F=null,B=null,N=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(nt)[1]),O=V>=1):nt.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),O=V>=2);let ut=null,lt={},Et=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),pt=new rn().fromArray(Et),j=new rn().fromArray(ot);function Y(Z,Ot,vt,Dt){let Ft=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(Z,Ct),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<vt;Kt++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Ot,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,Ft):n.texImage2D(Ot+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ft);return Ct}let ht={};ht[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(co),J(!1),tt(Hu),$(n.CULL_FACE),X(Gs);function $(Z){f[Z]!==!0&&(n.enable(Z),f[Z]=!0)}function _t(Z){f[Z]!==!1&&(n.disable(Z),f[Z]=!1)}function mt(Z,Ot){return d[Z]!==Ot?(n.bindFramebuffer(Z,Ot),d[Z]=Ot,Z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ot),Z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ot),!0):!1}function kt(Z,Ot){let vt=p,Dt=!1;if(Z){vt=l.get(Ot),vt===void 0&&(vt=[],l.set(Ot,vt));let Ft=Z.textures;if(vt.length!==Ft.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,Kt=Ft.length;Ct<Kt;Ct++)vt[Ct]=n.COLOR_ATTACHMENT0+Ct;vt.length=Ft.length,Dt=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(vt)}function Jt(Z){return M!==Z?(n.useProgram(Z),M=Z,!0):!1}let Ut={[Ur]:n.FUNC_ADD,[K0]:n.FUNC_SUBTRACT,[j0]:n.FUNC_REVERSE_SUBTRACT};Ut[Q0]=n.MIN,Ut[t1]=n.MAX;let xt={[e1]:n.ZERO,[n1]:n.ONE,[i1]:n.SRC_COLOR,[Xl]:n.SRC_ALPHA,[l1]:n.SRC_ALPHA_SATURATE,[a1]:n.DST_COLOR,[r1]:n.DST_ALPHA,[s1]:n.ONE_MINUS_SRC_COLOR,[Yl]:n.ONE_MINUS_SRC_ALPHA,[c1]:n.ONE_MINUS_DST_COLOR,[o1]:n.ONE_MINUS_DST_ALPHA,[h1]:n.CONSTANT_COLOR,[f1]:n.ONE_MINUS_CONSTANT_COLOR,[u1]:n.CONSTANT_ALPHA,[d1]:n.ONE_MINUS_CONSTANT_ALPHA};function X(Z,Ot,vt,Dt,Ft,Ct,Kt,te,ge,Te){if(Z===Gs){m===!0&&(_t(n.BLEND),m=!1);return}if(m===!1&&($(n.BLEND),m=!0),Z!==$0){if(Z!==x||Te!==A){if((y!==Ur||S!==Ur)&&(n.blendEquation(n.FUNC_ADD),y=Ur,S=Ur),Te)switch(Z){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mi:n.blendFunc(n.ONE,n.ONE);break;case Wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_e("WebGLState: Invalid blending: ",Z);break}else switch(Z){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wu:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",Z);break}b=null,v=null,_=null,w=null,g.set(0,0,0),T=0,x=Z,A=Te}return}Ft=Ft||Ot,Ct=Ct||vt,Kt=Kt||Dt,(Ot!==y||Ft!==S)&&(n.blendEquationSeparate(Ut[Ot],Ut[Ft]),y=Ot,S=Ft),(vt!==b||Dt!==v||Ct!==_||Kt!==w)&&(n.blendFuncSeparate(xt[vt],xt[Dt],xt[Ct],xt[Kt]),b=vt,v=Dt,_=Ct,w=Kt),(te.equals(g)===!1||ge!==T)&&(n.blendColor(te.r,te.g,te.b,ge),g.copy(te),T=ge),x=Z,A=!1}function P(Z,Ot){Z.side===ye?_t(n.CULL_FACE):$(n.CULL_FACE);let vt=Z.side===ni;Ot&&(vt=!vt),J(vt),Z.blending===rr&&Z.transparent===!1?X(Gs):X(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Dt=Z.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Q(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(Z){E!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),E=Z)}function tt(Z){Z!==q0?($(n.CULL_FACE),Z!==R&&(Z===Hu?n.cullFace(n.BACK):Z===Z0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),R=Z}function Mt(Z){Z!==F&&(O&&n.lineWidth(Z),F=Z)}function Q(Z,Ot,vt){Z?($(n.POLYGON_OFFSET_FILL),(B!==Ot||N!==vt)&&(B=Ot,N=vt,o.getReversed()&&(Ot=-Ot),n.polygonOffset(Ot,vt))):_t(n.POLYGON_OFFSET_FILL)}function yt(Z){Z?$(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function Lt(Z){Z===void 0&&(Z=n.TEXTURE0+z-1),ut!==Z&&(n.activeTexture(Z),ut=Z)}function G(Z,Ot,vt){vt===void 0&&(ut===null?vt=n.TEXTURE0+z-1:vt=ut);let Dt=lt[vt];Dt===void 0&&(Dt={type:void 0,texture:void 0},lt[vt]=Dt),(Dt.type!==Z||Dt.texture!==Ot)&&(ut!==vt&&(n.activeTexture(vt),ut=vt),n.bindTexture(Z,Ot||ht[Z]),Dt.type=Z,Dt.texture=Ot)}function Wt(){let Z=lt[ut];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function Nt(){try{n.compressedTexImage2D(...arguments)}catch(Z){_e("WebGLState:",Z)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(Z){_e("WebGLState:",Z)}}function C(){try{n.texSubImage2D(...arguments)}catch(Z){_e("WebGLState:",Z)}}function K(){try{n.texSubImage3D(...arguments)}catch(Z){_e("WebGLState:",Z)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){_e("WebGLState:",Z)}}function dt(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){_e("WebGLState:",Z)}}function Yt(){try{n.texStorage2D(...arguments)}catch(Z){_e("WebGLState:",Z)}}function $t(){try{n.texStorage3D(...arguments)}catch(Z){_e("WebGLState:",Z)}}function Tt(){try{n.texImage2D(...arguments)}catch(Z){_e("WebGLState:",Z)}}function Rt(){try{n.texImage3D(...arguments)}catch(Z){_e("WebGLState:",Z)}}function Xt(Z){return u[Z]!==void 0?u[Z]:n.getParameter(Z)}function le(Z,Ot){u[Z]!==Ot&&(n.pixelStorei(Z,Ot),u[Z]=Ot)}function H(Z){pt.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),pt.copy(Z))}function st(Z){j.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),j.copy(Z))}function ft(Z,Ot){let vt=h.get(Ot);vt===void 0&&(vt=new WeakMap,h.set(Ot,vt));let Dt=vt.get(Z);Dt===void 0&&(Dt=n.getUniformBlockIndex(Ot,Z.name),vt.set(Z,Dt))}function Pt(Z,Ot){let Dt=h.get(Ot).get(Z);c.get(Ot)!==Dt&&(n.uniformBlockBinding(Ot,Dt,Z.__bindingPointIndex),c.set(Ot,Dt))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},ut=null,lt={},d={},l=new WeakMap,p=[],M=null,m=!1,x=null,y=null,b=null,v=null,S=null,_=null,w=null,g=new oe(0,0,0),T=0,A=!1,E=null,R=null,F=null,B=null,N=null,pt.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:_t,bindFramebuffer:mt,drawBuffers:kt,useProgram:Jt,setBlending:X,setMaterial:P,setFlipSided:J,setCullFace:tt,setLineWidth:Mt,setPolygonOffset:Q,setScissorTest:yt,activeTexture:Lt,bindTexture:G,unbindTexture:Wt,compressedTexImage2D:Nt,compressedTexImage3D:I,texImage2D:Tt,texImage3D:Rt,pixelStorei:le,getParameter:Xt,updateUBOMapping:ft,uniformBlockBinding:Pt,texStorage2D:Yt,texStorage3D:$t,texSubImage2D:C,texSubImage3D:K,compressedTexSubImage2D:rt,compressedTexSubImage3D:dt,scissor:H,viewport:st,reset:Zt}}function o_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new It,f=new WeakMap,u=new Set,d,l=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,C){return p?new OffscreenCanvas(I,C):tc("canvas")}function m(I,C,K){let rt=1,dt=Nt(I);if((dt.width>K||dt.height>K)&&(rt=K/Math.max(dt.width,dt.height)),rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Yt=Math.floor(rt*dt.width),$t=Math.floor(rt*dt.height);d===void 0&&(d=M(Yt,$t));let Tt=C?M(Yt,$t):d;return Tt.width=Yt,Tt.height=$t,Tt.getContext("2d").drawImage(I,0,0,Yt,$t),ve("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Yt+"x"+$t+")."),Tt}else return"data"in I&&ve("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function x(I){return I.generateMipmaps}function y(I){n.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,C,K,rt,dt,Yt=!1){if(I!==null){if(n[I]!==void 0)return n[I];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $t;rt&&($t=t.get("EXT_texture_norm16"),$t||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Tt=C;if(C===n.RED&&(K===n.FLOAT&&(Tt=n.R32F),K===n.HALF_FLOAT&&(Tt=n.R16F),K===n.UNSIGNED_BYTE&&(Tt=n.R8),K===n.UNSIGNED_SHORT&&$t&&(Tt=$t.R16_EXT),K===n.SHORT&&$t&&(Tt=$t.R16_SNORM_EXT)),C===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(Tt=n.R8UI),K===n.UNSIGNED_SHORT&&(Tt=n.R16UI),K===n.UNSIGNED_INT&&(Tt=n.R32UI),K===n.BYTE&&(Tt=n.R8I),K===n.SHORT&&(Tt=n.R16I),K===n.INT&&(Tt=n.R32I)),C===n.RG&&(K===n.FLOAT&&(Tt=n.RG32F),K===n.HALF_FLOAT&&(Tt=n.RG16F),K===n.UNSIGNED_BYTE&&(Tt=n.RG8),K===n.UNSIGNED_SHORT&&$t&&(Tt=$t.RG16_EXT),K===n.SHORT&&$t&&(Tt=$t.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(Tt=n.RG8UI),K===n.UNSIGNED_SHORT&&(Tt=n.RG16UI),K===n.UNSIGNED_INT&&(Tt=n.RG32UI),K===n.BYTE&&(Tt=n.RG8I),K===n.SHORT&&(Tt=n.RG16I),K===n.INT&&(Tt=n.RG32I)),C===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(Tt=n.RGB8UI),K===n.UNSIGNED_SHORT&&(Tt=n.RGB16UI),K===n.UNSIGNED_INT&&(Tt=n.RGB32UI),K===n.BYTE&&(Tt=n.RGB8I),K===n.SHORT&&(Tt=n.RGB16I),K===n.INT&&(Tt=n.RGB32I)),C===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(Tt=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(Tt=n.RGBA16UI),K===n.UNSIGNED_INT&&(Tt=n.RGBA32UI),K===n.BYTE&&(Tt=n.RGBA8I),K===n.SHORT&&(Tt=n.RGBA16I),K===n.INT&&(Tt=n.RGBA32I)),C===n.RGB&&(K===n.UNSIGNED_SHORT&&$t&&(Tt=$t.RGB16_EXT),K===n.SHORT&&$t&&(Tt=$t.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(Tt=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(Tt=n.R11F_G11F_B10F)),C===n.RGBA){let Rt=Yt?Qa:ze.getTransfer(dt);K===n.FLOAT&&(Tt=n.RGBA32F),K===n.HALF_FLOAT&&(Tt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(Tt=Rt===Ke?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&$t&&(Tt=$t.RGBA16_EXT),K===n.SHORT&&$t&&(Tt=$t.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(Tt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(Tt=n.RGB5_A1)}return(Tt===n.R16F||Tt===n.R32F||Tt===n.RG16F||Tt===n.RG32F||Tt===n.RGBA16F||Tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Tt}function S(I,C){let K;return I?C===null||C===xs||C===pa?K=n.DEPTH24_STENCIL8:C===Zi?K=n.DEPTH32F_STENCIL8:C===da&&(K=n.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===xs||C===pa?K=n.DEPTH_COMPONENT24:C===Zi?K=n.DEPTH_COMPONENT32F:C===da&&(K=n.DEPTH_COMPONENT16),K}function _(I,C){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Kn&&I.minFilter!==Wn?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function w(I){let C=I.target;C.removeEventListener("dispose",w),T(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&u.delete(C)}function g(I){let C=I.target;C.removeEventListener("dispose",g),E(C)}function T(I){let C=i.get(I);if(C.__webglInit===void 0)return;let K=I.source,rt=l.get(K);if(rt){let dt=rt[C.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&A(I),Object.keys(rt).length===0&&l.delete(K)}i.remove(I)}function A(I){let C=i.get(I);n.deleteTexture(C.__webglTexture);let K=I.source,rt=l.get(K);delete rt[C.__cacheKey],o.memory.textures--}function E(I){let C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(C.__webglFramebuffer[rt]))for(let dt=0;dt<C.__webglFramebuffer[rt].length;dt++)n.deleteFramebuffer(C.__webglFramebuffer[rt][dt]);else n.deleteFramebuffer(C.__webglFramebuffer[rt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[rt])}else{if(Array.isArray(C.__webglFramebuffer))for(let rt=0;rt<C.__webglFramebuffer.length;rt++)n.deleteFramebuffer(C.__webglFramebuffer[rt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let rt=0;rt<C.__webglColorRenderbuffer.length;rt++)C.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[rt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let K=I.textures;for(let rt=0,dt=K.length;rt<dt;rt++){let Yt=i.get(K[rt]);Yt.__webglTexture&&(n.deleteTexture(Yt.__webglTexture),o.memory.textures--),i.remove(K[rt])}i.remove(I)}let R=0;function F(){R=0}function B(){return R}function N(I){R=I}function z(){let I=R;return I>=s.maxTextures&&ve("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function O(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function V(I,C){let K=i.get(I);if(I.isVideoTexture&&G(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let rt=I.image;if(rt===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(K,I,C);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+C)}function nt(I,C){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){_t(K,I,C);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+C)}function ut(I,C){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){_t(K,I,C);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+C)}function lt(I,C){let K=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&K.__version!==I.version){mt(K,I,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+C)}let Et={[wi]:n.REPEAT,[Us]:n.CLAMP_TO_EDGE,[xn]:n.MIRRORED_REPEAT},ot={[Kn]:n.NEAREST,[g1]:n.NEAREST_MIPMAP_NEAREST,[Cc]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[Ch]:n.LINEAR_MIPMAP_NEAREST,[Gr]:n.LINEAR_MIPMAP_LINEAR},pt={[_1]:n.NEVER,[w1]:n.ALWAYS,[v1]:n.LESS,[df]:n.LEQUAL,[M1]:n.EQUAL,[pf]:n.GEQUAL,[b1]:n.GREATER,[S1]:n.NOTEQUAL};function j(I,C){if(C.type===Zi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Wn||C.magFilter===Ch||C.magFilter===Cc||C.magFilter===Gr||C.minFilter===Wn||C.minFilter===Ch||C.minFilter===Cc||C.minFilter===Gr)&&ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Et[C.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Et[C.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Et[C.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ot[C.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ot[C.minFilter]),C.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,pt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Kn||C.minFilter!==Cc&&C.minFilter!==Gr||C.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Y(I,C){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",w));let rt=C.source,dt=l.get(rt);dt===void 0&&(dt={},l.set(rt,dt));let Yt=O(C);if(Yt!==I.__cacheKey){dt[Yt]===void 0&&(dt[Yt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),dt[Yt].usedTimes++;let $t=dt[I.__cacheKey];$t!==void 0&&(dt[I.__cacheKey].usedTimes--,$t.usedTimes===0&&A(C)),I.__cacheKey=Yt,I.__webglTexture=dt[Yt].texture}return K}function ht(I,C,K){return Math.floor(Math.floor(I/K)/C)}function $(I,C,K,rt){let Yt=I.updateRanges;if(Yt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,K,rt,C.data);else{Yt.sort((le,H)=>le.start-H.start);let $t=0;for(let le=1;le<Yt.length;le++){let H=Yt[$t],st=Yt[le],ft=H.start+H.count,Pt=ht(st.start,C.width,4),Zt=ht(H.start,C.width,4);st.start<=ft+1&&Pt===Zt&&ht(st.start+st.count-1,C.width,4)===Pt?H.count=Math.max(H.count,st.start+st.count-H.start):(++$t,Yt[$t]=st)}Yt.length=$t+1;let Tt=e.getParameter(n.UNPACK_ROW_LENGTH),Rt=e.getParameter(n.UNPACK_SKIP_PIXELS),Xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let le=0,H=Yt.length;le<H;le++){let st=Yt[le],ft=Math.floor(st.start/4),Pt=Math.ceil(st.count/4),Zt=ft%C.width,Z=Math.floor(ft/C.width),Ot=Pt,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(n.TEXTURE_2D,0,Zt,Z,Ot,vt,K,rt,C.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Xt)}}function _t(I,C,K){let rt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(rt=n.TEXTURE_3D);let dt=Y(I,C),Yt=C.source;e.bindTexture(rt,I.__webglTexture,n.TEXTURE0+K);let $t=i.get(Yt);if(Yt.version!==$t.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let vt=ze.getPrimaries(ze.workingColorSpace),Dt=C.colorSpace===hr?null:ze.getPrimaries(C.colorSpace),Ft=C.colorSpace===hr||vt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Rt=m(C.image,!1,s.maxTextureSize);Rt=Wt(C,Rt);let Xt=r.convert(C.format,C.colorSpace),le=r.convert(C.type),H=v(C.internalFormat,Xt,le,C.normalized,C.colorSpace,C.isVideoTexture);j(rt,C);let st,ft=C.mipmaps,Pt=C.isVideoTexture!==!0,Zt=$t.__version===void 0||dt===!0,Z=Yt.dataReady,Ot=_(C,Rt);if(C.isDepthTexture)H=S(C.format===Vr,C.type),Zt&&(Pt?e.texStorage2D(n.TEXTURE_2D,1,H,Rt.width,Rt.height):e.texImage2D(n.TEXTURE_2D,0,H,Rt.width,Rt.height,0,Xt,le,null));else if(C.isDataTexture)if(ft.length>0){Pt&&Zt&&e.texStorage2D(n.TEXTURE_2D,Ot,H,ft[0].width,ft[0].height);for(let vt=0,Dt=ft.length;vt<Dt;vt++)st=ft[vt],Pt?Z&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,st.width,st.height,Xt,le,st.data):e.texImage2D(n.TEXTURE_2D,vt,H,st.width,st.height,0,Xt,le,st.data);C.generateMipmaps=!1}else Pt?(Zt&&e.texStorage2D(n.TEXTURE_2D,Ot,H,Rt.width,Rt.height),Z&&$(C,Rt,Xt,le)):e.texImage2D(n.TEXTURE_2D,0,H,Rt.width,Rt.height,0,Xt,le,Rt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Pt&&Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,H,ft[0].width,ft[0].height,Rt.depth);for(let vt=0,Dt=ft.length;vt<Dt;vt++)if(st=ft[vt],C.format!==Ji)if(Xt!==null)if(Pt){if(Z)if(C.layerUpdates.size>0){let Ft=ud(st.width,st.height,C.format,C.type);for(let Ct of C.layerUpdates){let Kt=st.data.subarray(Ct*Ft/st.data.BYTES_PER_ELEMENT,(Ct+1)*Ft/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Ct,st.width,st.height,1,Xt,Kt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,st.width,st.height,Rt.depth,Xt,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,H,st.width,st.height,Rt.depth,0,st.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?Z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,st.width,st.height,Rt.depth,Xt,le,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,H,st.width,st.height,Rt.depth,0,Xt,le,st.data)}else{Pt&&Zt&&e.texStorage2D(n.TEXTURE_2D,Ot,H,ft[0].width,ft[0].height);for(let vt=0,Dt=ft.length;vt<Dt;vt++)st=ft[vt],C.format!==Ji?Xt!==null?Pt?Z&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,st.width,st.height,Xt,st.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,H,st.width,st.height,0,st.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?Z&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,st.width,st.height,Xt,le,st.data):e.texImage2D(n.TEXTURE_2D,vt,H,st.width,st.height,0,Xt,le,st.data)}else if(C.isDataArrayTexture)if(Pt){if(Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,H,Rt.width,Rt.height,Rt.depth),Z)if(C.layerUpdates.size>0){let vt=ud(Rt.width,Rt.height,C.format,C.type);for(let Dt of C.layerUpdates){let Ft=Rt.data.subarray(Dt*vt/Rt.data.BYTES_PER_ELEMENT,(Dt+1)*vt/Rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Dt,Rt.width,Rt.height,1,Xt,le,Ft)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Xt,le,Rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,H,Rt.width,Rt.height,Rt.depth,0,Xt,le,Rt.data);else if(C.isData3DTexture)Pt?(Zt&&e.texStorage3D(n.TEXTURE_3D,Ot,H,Rt.width,Rt.height,Rt.depth),Z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Xt,le,Rt.data)):e.texImage3D(n.TEXTURE_3D,0,H,Rt.width,Rt.height,Rt.depth,0,Xt,le,Rt.data);else if(C.isFramebufferTexture){if(Zt)if(Pt)e.texStorage2D(n.TEXTURE_2D,Ot,H,Rt.width,Rt.height);else{let vt=Rt.width,Dt=Rt.height;for(let Ft=0;Ft<Ot;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,H,vt,Dt,0,Xt,le,null),vt>>=1,Dt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){let vt=n.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),Rt.parentNode!==vt){vt.appendChild(Rt),u.add(C),vt.onpaint=Dt=>{let Ft=Dt.changedElements;for(let Ct of u)Ft.includes(Ct.image)&&(Ct.needsUpdate=!0)},vt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Rt);else{let Ft=n.RGBA,Ct=n.RGBA,Kt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ft,Ct,Kt,Rt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ft.length>0){if(Pt&&Zt){let vt=Nt(ft[0]);e.texStorage2D(n.TEXTURE_2D,Ot,H,vt.width,vt.height)}for(let vt=0,Dt=ft.length;vt<Dt;vt++)st=ft[vt],Pt?Z&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Xt,le,st):e.texImage2D(n.TEXTURE_2D,vt,H,Xt,le,st);C.generateMipmaps=!1}else if(Pt){if(Zt){let vt=Nt(Rt);e.texStorage2D(n.TEXTURE_2D,Ot,H,vt.width,vt.height)}Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Xt,le,Rt)}else e.texImage2D(n.TEXTURE_2D,0,H,Xt,le,Rt);x(C)&&y(rt),$t.__version=Yt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function mt(I,C,K){if(C.image.length!==6)return;let rt=Y(I,C),dt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let Yt=i.get(dt);if(dt.version!==Yt.__version||rt===!0){e.activeTexture(n.TEXTURE0+K);let $t=ze.getPrimaries(ze.workingColorSpace),Tt=C.colorSpace===hr?null:ze.getPrimaries(C.colorSpace),Rt=C.colorSpace===hr||$t===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Xt=C.isCompressedTexture||C.image[0].isCompressedTexture,le=C.image[0]&&C.image[0].isDataTexture,H=[];for(let Ct=0;Ct<6;Ct++)!Xt&&!le?H[Ct]=m(C.image[Ct],!0,s.maxCubemapSize):H[Ct]=le?C.image[Ct].image:C.image[Ct],H[Ct]=Wt(C,H[Ct]);let st=H[0],ft=r.convert(C.format,C.colorSpace),Pt=r.convert(C.type),Zt=v(C.internalFormat,ft,Pt,C.normalized,C.colorSpace),Z=C.isVideoTexture!==!0,Ot=Yt.__version===void 0||rt===!0,vt=dt.dataReady,Dt=_(C,st);j(n.TEXTURE_CUBE_MAP,C);let Ft;if(Xt){Z&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Zt,st.width,st.height);for(let Ct=0;Ct<6;Ct++){Ft=H[Ct].mipmaps;for(let Kt=0;Kt<Ft.length;Kt++){let te=Ft[Kt];C.format!==Ji?ft!==null?Z?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Kt,0,0,te.width,te.height,ft,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Kt,Zt,te.width,te.height,0,te.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Kt,0,0,te.width,te.height,ft,Pt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Kt,Zt,te.width,te.height,0,ft,Pt,te.data)}}}else{if(Ft=C.mipmaps,Z&&Ot){Ft.length>0&&Dt++;let Ct=Nt(H[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Zt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(le){Z?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,H[Ct].width,H[Ct].height,ft,Pt,H[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Zt,H[Ct].width,H[Ct].height,0,ft,Pt,H[Ct].data);for(let Kt=0;Kt<Ft.length;Kt++){let ge=Ft[Kt].image[Ct].image;Z?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Kt+1,0,0,ge.width,ge.height,ft,Pt,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Kt+1,Zt,ge.width,ge.height,0,ft,Pt,ge.data)}}else{Z?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ft,Pt,H[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Zt,ft,Pt,H[Ct]);for(let Kt=0;Kt<Ft.length;Kt++){let te=Ft[Kt];Z?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Kt+1,0,0,ft,Pt,te.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Kt+1,Zt,ft,Pt,te.image[Ct])}}}x(C)&&y(n.TEXTURE_CUBE_MAP),Yt.__version=dt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function kt(I,C,K,rt,dt,Yt){let $t=r.convert(K.format,K.colorSpace),Tt=r.convert(K.type),Rt=v(K.internalFormat,$t,Tt,K.normalized,K.colorSpace),Xt=i.get(C),le=i.get(K);if(le.__renderTarget=C,!Xt.__hasExternalTextures){let H=Math.max(1,C.width>>Yt),st=Math.max(1,C.height>>Yt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,Yt,Rt,H,st,C.depth,0,$t,Tt,null):e.texImage2D(dt,Yt,Rt,H,st,0,$t,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Lt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,dt,le.__webglTexture,0,yt(C)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,dt,le.__webglTexture,Yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(I,C,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),C.depthBuffer){let rt=C.depthTexture,dt=rt&&rt.isDepthTexture?rt.type:null,Yt=S(C.stencilBuffer,dt),$t=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Lt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(C),Yt,C.width,C.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(C),Yt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Yt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$t,n.RENDERBUFFER,I)}else{let rt=C.textures;for(let dt=0;dt<rt.length;dt++){let Yt=rt[dt],$t=r.convert(Yt.format,Yt.colorSpace),Tt=r.convert(Yt.type),Rt=v(Yt.internalFormat,$t,Tt,Yt.normalized,Yt.colorSpace);Lt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(C),Rt,C.width,C.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(C),Rt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(I,C,K){let rt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=i.get(C.depthTexture);if(dt.__renderTarget=C,(!dt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),rt){if(dt.__webglInit===void 0&&(dt.__webglInit=!0,C.depthTexture.addEventListener("dispose",w)),dt.__webglTexture===void 0){dt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),j(n.TEXTURE_CUBE_MAP,C.depthTexture);let Xt=r.convert(C.depthTexture.format),le=r.convert(C.depthTexture.type),H;C.depthTexture.format===Bs?H=n.DEPTH_COMPONENT24:C.depthTexture.format===Vr&&(H=n.DEPTH24_STENCIL8);for(let st=0;st<6;st++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,H,C.width,C.height,0,Xt,le,null)}}else V(C.depthTexture,0);let Yt=dt.__webglTexture,$t=yt(C),Tt=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Rt=C.depthTexture.format===Vr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Bs)Lt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,Tt,Yt,0,$t):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,Tt,Yt,0);else if(C.depthTexture.format===Vr)Lt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,Tt,Yt,0,$t):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,Tt,Yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(I){let C=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let rt=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),rt){let dt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,rt.removeEventListener("dispose",dt)};rt.addEventListener("dispose",dt),C.__depthDisposeCallback=dt}C.__boundDepthTexture=rt}if(I.depthTexture&&!C.__autoAllocateDepthBuffer)if(K)for(let rt=0;rt<6;rt++)Ut(C.__webglFramebuffer[rt],I,rt);else{let rt=I.texture.mipmaps;rt&&rt.length>0?Ut(C.__webglFramebuffer[0],I,0):Ut(C.__webglFramebuffer,I,0)}else if(K){C.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[rt]),C.__webglDepthbuffer[rt]===void 0)C.__webglDepthbuffer[rt]=n.createRenderbuffer(),Jt(C.__webglDepthbuffer[rt],I,!1);else{let dt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=C.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,Yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Yt)}}else{let rt=I.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Jt(C.__webglDepthbuffer,I,!1);else{let dt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Yt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function X(I,C,K){let rt=i.get(I);C!==void 0&&kt(rt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&xt(I)}function P(I){let C=I.texture,K=i.get(I),rt=i.get(C);I.addEventListener("dispose",g);let dt=I.textures,Yt=I.isWebGLCubeRenderTarget===!0,$t=dt.length>1;if($t||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=C.version,o.memory.textures++),Yt){K.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer[Tt]=[];for(let Rt=0;Rt<C.mipmaps.length;Rt++)K.__webglFramebuffer[Tt][Rt]=n.createFramebuffer()}else K.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer=[];for(let Tt=0;Tt<C.mipmaps.length;Tt++)K.__webglFramebuffer[Tt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if($t)for(let Tt=0,Rt=dt.length;Tt<Rt;Tt++){let Xt=i.get(dt[Tt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Lt(I)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Tt=0;Tt<dt.length;Tt++){let Rt=dt[Tt];K.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Tt]);let Xt=r.convert(Rt.format,Rt.colorSpace),le=r.convert(Rt.type),H=v(Rt.internalFormat,Xt,le,Rt.normalized,Rt.colorSpace,I.isXRRenderTarget===!0),st=yt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,H,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,K.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Yt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),j(n.TEXTURE_CUBE_MAP,C);for(let Tt=0;Tt<6;Tt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Rt=0;Rt<C.mipmaps.length;Rt++)kt(K.__webglFramebuffer[Tt][Rt],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Rt);else kt(K.__webglFramebuffer[Tt],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);x(C)&&y(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let Tt=0,Rt=dt.length;Tt<Rt;Tt++){let Xt=dt[Tt],le=i.get(Xt),H=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(H,le.__webglTexture),j(H,Xt),kt(K.__webglFramebuffer,I,Xt,n.COLOR_ATTACHMENT0+Tt,H,0),x(Xt)&&y(H)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Tt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,rt.__webglTexture),j(Tt,C),C.mipmaps&&C.mipmaps.length>0)for(let Rt=0;Rt<C.mipmaps.length;Rt++)kt(K.__webglFramebuffer[Rt],I,C,n.COLOR_ATTACHMENT0,Tt,Rt);else kt(K.__webglFramebuffer,I,C,n.COLOR_ATTACHMENT0,Tt,0);x(C)&&y(Tt),e.unbindTexture()}I.depthBuffer&&xt(I)}function J(I){let C=I.textures;for(let K=0,rt=C.length;K<rt;K++){let dt=C[K];if(x(dt)){let Yt=b(I),$t=i.get(dt).__webglTexture;e.bindTexture(Yt,$t),y(Yt),e.unbindTexture()}}}let tt=[],Mt=[];function Q(I){if(I.samples>0){if(Lt(I)===!1){let C=I.textures,K=I.width,rt=I.height,dt=n.COLOR_BUFFER_BIT,Yt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$t=i.get(I),Tt=C.length>1;if(Tt)for(let Xt=0;Xt<C.length;Xt++)e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer);let Rt=I.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Xt=0;Xt<C.length;Xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$t.__webglColorRenderbuffer[Xt]);let le=i.get(C[Xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,K,rt,0,0,K,rt,dt,n.NEAREST),c===!0&&(tt.length=0,Mt.length=0,tt.push(n.COLOR_ATTACHMENT0+Xt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(tt.push(Yt),Mt.push(Yt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Mt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Xt=0;Xt<C.length;Xt++){e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,$t.__webglColorRenderbuffer[Xt]);let le=i.get(C[Xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,le,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let C=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function yt(I){return Math.min(s.maxSamples,I.samples)}function Lt(I){let C=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function G(I){let C=o.render.frame;f.get(I)!==C&&(f.set(I,C),I.update())}function Wt(I,C){let K=I.colorSpace,rt=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==ja&&K!==hr&&(ze.getTransfer(K)===Ke?(rt!==Ji||dt!==Ai)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",K)),C}function Nt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.getTextureUnits=B,this.setTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=nt,this.setTexture3D=ut,this.setTextureCube=lt,this.rebindTextures=X,this.setupRenderTarget=P,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=Lt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function a_(n,t){function e(i,s=hr){let r,o=ze.getTransfer(s);if(i===Ai)return n.UNSIGNED_BYTE;if(i===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===id)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===td)return n.BYTE;if(i===ed)return n.SHORT;if(i===da)return n.UNSIGNED_SHORT;if(i===Rh)return n.INT;if(i===xs)return n.UNSIGNED_INT;if(i===Zi)return n.FLOAT;if(i===Vs)return n.HALF_FLOAT;if(i===sd)return n.ALPHA;if(i===rd)return n.RGB;if(i===Ji)return n.RGBA;if(i===Bs)return n.DEPTH_COMPONENT;if(i===Vr)return n.DEPTH_STENCIL;if(i===Lh)return n.RED;if(i===Dh)return n.RED_INTEGER;if(i===Hr)return n.RG;if(i===Uh)return n.RG_INTEGER;if(i===Nh)return n.RGBA_INTEGER;if(i===Rc||i===Pc||i===Ic||i===Lc)if(o===Ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fh||i===Bh||i===Oh||i===zh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kh||i===Gh||i===Vh||i===Hh||i===Wh||i===Dc||i===Xh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kh||i===Gh)return o===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vh)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hh)return r.COMPRESSED_R11_EAC;if(i===Wh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Dc)return r.COMPRESSED_RG11_EAC;if(i===Xh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yh||i===qh||i===Zh||i===Jh||i===$h||i===Kh||i===jh||i===Qh||i===tf||i===ef||i===nf||i===sf||i===rf||i===of)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yh)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qh)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zh)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jh)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$h)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kh)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jh)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qh)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ef)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===of)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===af||i===cf||i===lf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===af)return o===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hf||i===ff||i===Uc||i===uf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ff)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new fc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _n({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new en(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends Os{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,f=null,u=null,d=null,l=null,p=null,M=typeof XRWebGLBinding<"u",m=new Ad,x={},y=e.getContextAttributes(),b=null,v=null,S=[],_=[],w=new It,g=null,T=new un;T.viewport=new rn;let A=new un;A.viewport=new rn;let E=[T,A],R=new Th,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ht=S[Y];return ht===void 0&&(ht=new na,S[Y]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Y){let ht=S[Y];return ht===void 0&&(ht=new na,S[Y]=ht),ht.getGripSpace()},this.getHand=function(Y){let ht=S[Y];return ht===void 0&&(ht=new na,S[Y]=ht),ht.getHandSpace()};function N(Y){let ht=_.indexOf(Y.inputSource);if(ht===-1)return;let $=S[ht];$!==void 0&&($.update(Y.inputSource,Y.frame,h||o),$.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",O);for(let Y=0;Y<S.length;Y++){let ht=_[Y];ht!==null&&(_[Y]=null,S[Y].disconnect(ht))}F=null,B=null,m.reset();for(let Y in x)delete x[Y];t.setRenderTarget(b),l=null,d=null,u=null,s=null,v=null,j.stop(),i.isPresenting=!1,t.setPixelRatio(g),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,_t=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=y.stencil?Vr:Bs,_t=y.stencil?pa:xs);let kt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Di(d.textureWidth,d.textureHeight,{format:Ji,type:Ai,depthTexture:new ar(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new Di(l.framebufferWidth,l.framebufferHeight,{format:Ji,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(Y){for(let ht=0;ht<Y.removed.length;ht++){let $=Y.removed[ht],_t=_.indexOf($);_t>=0&&(_[_t]=null,S[_t].disconnect($))}for(let ht=0;ht<Y.added.length;ht++){let $=Y.added[ht],_t=_.indexOf($);if(_t===-1){for(let kt=0;kt<S.length;kt++)if(kt>=_.length){_.push($),_t=kt;break}else if(_[kt]===null){_[kt]=$,_t=kt;break}if(_t===-1)break}let mt=S[_t];mt&&mt.connect($)}}let V=new W,nt=new W;function ut(Y,ht,$){V.setFromMatrixPosition(ht.matrixWorld),nt.setFromMatrixPosition($.matrixWorld);let _t=V.distanceTo(nt),mt=ht.projectionMatrix.elements,kt=$.projectionMatrix.elements,Jt=mt[14]/(mt[10]-1),Ut=mt[14]/(mt[10]+1),xt=(mt[9]+1)/mt[5],X=(mt[9]-1)/mt[5],P=(mt[8]-1)/mt[0],J=(kt[8]+1)/kt[0],tt=Jt*P,Mt=Jt*J,Q=_t/(-P+J),yt=Q*-P;if(ht.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(yt),Y.translateZ(Q),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),mt[10]===-1)Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Lt=Jt+Q,G=Ut+Q,Wt=tt-yt,Nt=Mt+(_t-yt),I=xt*Ut/G*Lt,C=X*Ut/G*Lt;Y.projectionMatrix.makePerspective(Wt,Nt,I,C,Lt,G),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function lt(Y,ht){ht===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ht.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ht=Y.near,$=Y.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&($=m.depthFar)),R.near=A.near=T.near=ht,R.far=A.far=T.far=$,(F!==R.near||B!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,B=R.far),R.layers.mask=Y.layers.mask|6,T.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let _t=Y.parent,mt=R.cameras;lt(R,_t);for(let kt=0;kt<mt.length;kt++)lt(mt[kt],_t);mt.length===2?ut(R,T,A):R.projectionMatrix.copy(T.projectionMatrix),Et(Y,R,_t)};function Et(Y,ht,$){$===null?Y.matrix.copy(ht.matrixWorld):(Y.matrix.copy($.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ht.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&l===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(Y){return x[Y]};let ot=null;function pt(Y,ht){if(f=ht.getViewerPose(h||o),p=ht,f!==null){let $=f.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let _t=!1;$.length!==R.cameras.length&&(R.cameras.length=0,_t=!0);for(let Ut=0;Ut<$.length;Ut++){let xt=$[Ut],X=null;if(l!==null)X=l.getViewport(xt);else{let J=u.getViewSubImage(d,xt);X=J.viewport,Ut===0&&(t.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(v))}let P=E[Ut];P===void 0&&(P=new un,P.layers.enable(Ut),P.viewport=new rn,E[Ut]=P),P.matrix.fromArray(xt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(xt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(X.x,X.y,X.width,X.height),Ut===0&&(R.matrix.copy(P.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),_t===!0&&R.cameras.push(P)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=i.getBinding();let Ut=u.getDepthInformation($[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(mt&&mt.includes("camera-access")&&M){t.state.unbindTexture(),u=i.getBinding();for(let Ut=0;Ut<$.length;Ut++){let xt=$[Ut].camera;if(xt){let X=x[xt];X||(X=new fc,x[xt]=X);let P=u.getCameraImage(xt);X.sourceTexture=P}}}}for(let $=0;$<S.length;$++){let _t=_[$],mt=S[$];_t!==null&&mt!==void 0&&mt.update(_t,ht,h||o)}ot&&ot(Y,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),p=null}let j=new rp;j.setAnimationLoop(pt),this.setAnimationLoop=function(Y){ot=Y},this.dispose=function(){}}},h_=new Ee,fp=new Ae;fp.set(-1,0,0,0,1,0,0,0,1);function f_(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,ld(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,b,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),f(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&l(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),M(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,y,b):x.isSpriteMaterial?h(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===ni&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===ni&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,y,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=b*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function f(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function l(m,x,y){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ni&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function M(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let _=S.program;i.uniformBlockBinding(v,_)}function h(v,S){let _=s[v.id];_===void 0&&(m(v),_=f(v),s[v.id]=_,v.addEventListener("dispose",y));let w=S.program;i.updateUBOMapping(v,w);let g=t.render.frame;r[v.id]!==g&&(d(v),r[v.id]=g)}function f(v){let S=u();v.__bindingPointIndex=S;let _=n.createBuffer(),w=v.__size,g=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,g),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return _e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let S=s[v.id],_=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let g=0,T=_.length;g<T;g++){let A=_[g];if(Array.isArray(A))for(let E=0,R=A.length;E<R;E++)l(A[E],g,E,w);else l(A,g,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(v,S,_,w){if(M(v,S,_,w)===!0){let g=v.__offset,T=v.value;if(Array.isArray(T)){let A=0;for(let E=0;E<T.length;E++){let R=T[E],F=x(R);p(R,v.__data,A),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(A+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(T,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,g,v.__data)}}function p(v,S,_){typeof v=="number"||typeof v=="boolean"?S[0]=v:v.isMatrix3?(S[0]=v.elements[0],S[1]=v.elements[1],S[2]=v.elements[2],S[3]=0,S[4]=v.elements[3],S[5]=v.elements[4],S[6]=v.elements[5],S[7]=0,S[8]=v.elements[6],S[9]=v.elements[7],S[10]=v.elements[8],S[11]=0):ArrayBuffer.isView(v)?S.set(new v.constructor(v.buffer,v.byteOffset,S.length)):v.toArray(S,_)}function M(v,S,_,w){let g=v.value,T=S+"_"+_;if(w[T]===void 0)return typeof g=="number"||typeof g=="boolean"?w[T]=g:ArrayBuffer.isView(g)?w[T]=g.slice():w[T]=g.clone(),!0;{let A=w[T];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return w[T]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function m(v){let S=v.uniforms,_=0,w=16;for(let T=0,A=S.length;T<A;T++){let E=Array.isArray(S[T])?S[T]:[S[T]];for(let R=0,F=E.length;R<F;R++){let B=E[R],N=Array.isArray(B.value)?B.value:[B.value];for(let z=0,O=N.length;z<O;z++){let V=N[z],nt=x(V),ut=_%w,lt=ut%nt.boundary,Et=ut+lt;_+=lt,Et!==0&&w-Et<nt.storage&&(_+=w-Et),B.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=nt.storage}}}let g=_%w;return g>0&&(_+=w-g),v.__size=_,v.__cache={},this}function x(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",v),S}function y(v){let S=v.target;S.removeEventListener("dispose",y);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function b(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:h,dispose:b}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hs=null;function p_(){return Hs===null&&(Hs=new lc(d_,16,16,Hr,Vs),Hs.name="DFG_LUT",Hs.minFilter=Wn,Hs.magFilter=Wn,Hs.wrapS=Us,Hs.wrapT=Us,Hs.generateMipmaps=!1,Hs.needsUpdate=!0),Hs}var Xs=class{constructor(t={}){let{canvas:e=T1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:l=Ai}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let M=l,m=new Set([Nh,Uh,Dh]),x=new Set([Ai,xs,da,pa,Ph,Ih]),y=new Uint32Array(4),b=new Int32Array(4),v=new W,S=null,_=null,w=[],g=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,R=null,F=null,B=null,N=null;this._outputColorSpace=tn;let z=0,O=0,V=null,nt=-1,ut=null,lt=new rn,Et=new rn,ot=null,pt=new oe(0),j=0,Y=e.width,ht=e.height,$=1,_t=null,mt=null,kt=new rn(0,0,Y,ht),Jt=new rn(0,0,Y,ht),Ut=!1,xt=new ra,X=!1,P=!1,J=new Ee,tt=new W,Mt=new rn,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Lt(){return V===null?$:1}let G=i;function Wt(L,et){return e.getContext(L,et)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",Te,!1),e.addEventListener("webglcontextcreationerror",Mn,!1),G===null){let et="webgl2";if(G=Wt(et,L),G===null)throw Wt(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(L){throw _e("WebGLRenderer: "+L.message),L}let Nt,I,C,K,rt,dt,Yt,$t,Tt,Rt,Xt,le,H,st,ft,Pt,Zt,Z,Ot,vt,Dt,Ft,Ct;function Kt(){Nt=new M4(G),Nt.init(),Dt=new a_(G,Nt),I=new d4(G,Nt,t,Dt),C=new r_(G,Nt),I.reversedDepthBuffer&&d&&C.buffers.depth.setReversed(!0),F=G.createFramebuffer(),B=G.createFramebuffer(),N=G.createFramebuffer(),K=new w4(G),rt=new Xy,dt=new o_(G,Nt,C,rt,I,Dt,K),Yt=new v4(A),$t=new Cg(G),Ft=new f4(G,$t),Tt=new b4(G,$t,K,Ft),Rt=new A4(G,Tt,$t,Ft,K),Z=new T4(G,I,dt),ft=new p4(rt),Xt=new Wy(A,Yt,Nt,I,Ft,ft),le=new f_(A,rt),H=new qy,st=new Qy(Nt),Zt=new h4(A,Yt,C,Rt,p,c),Pt=new s_(A,Rt,I),Ct=new u_(G,K,I,C),Ot=new u4(G,Nt,K),vt=new S4(G,Nt,K),K.programs=Xt.programs,A.capabilities=I,A.extensions=Nt,A.properties=rt,A.renderLists=H,A.shadowMap=Pt,A.state=C,A.info=K}Kt(),M!==Ai&&(T=new C4(M,e.width,e.height,a,s,r));let te=new Ed(A,G);this.xr=te,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let L=Nt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Nt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(L){L!==void 0&&($=L,this.setSize(Y,ht,!1))},this.getSize=function(L){return L.set(Y,ht)},this.setSize=function(L,et,St=!0){if(te.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=L,ht=et,e.width=Math.floor(L*$),e.height=Math.floor(et*$),St===!0&&(e.style.width=L+"px",e.style.height=et+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,L,et)},this.getDrawingBufferSize=function(L){return L.set(Y*$,ht*$).floor()},this.setDrawingBufferSize=function(L,et,St){Y=L,ht=et,$=St,e.width=Math.floor(L*St),e.height=Math.floor(et*St),this.setViewport(0,0,L,et)},this.setEffects=function(L){if(M===Ai){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let et=0;et<L.length;et++)if(L[et].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(lt)},this.getViewport=function(L){return L.copy(kt)},this.setViewport=function(L,et,St,D){L.isVector4?kt.set(L.x,L.y,L.z,L.w):kt.set(L,et,St,D),C.viewport(lt.copy(kt).multiplyScalar($).round())},this.getScissor=function(L){return L.copy(Jt)},this.setScissor=function(L,et,St,D){L.isVector4?Jt.set(L.x,L.y,L.z,L.w):Jt.set(L,et,St,D),C.scissor(Et.copy(Jt).multiplyScalar($).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(L){C.setScissorTest(Ut=L)},this.setOpaqueSort=function(L){_t=L},this.setTransparentSort=function(L){mt=L},this.getClearColor=function(L){return L.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(L=!0,et=!0,St=!0){let D=0;if(L){let k=!1;if(V!==null){let at=V.texture.format;k=m.has(at)}if(k){let at=V.texture.type,gt=x.has(at),wt=Zt.getClearColor(),Gt=Zt.getClearAlpha(),zt=wt.r,re=wt.g,Vt=wt.b;gt?(y[0]=zt,y[1]=re,y[2]=Vt,y[3]=Gt,G.clearBufferuiv(G.COLOR,0,y)):(b[0]=zt,b[1]=re,b[2]=Vt,b[3]=Gt,G.clearBufferiv(G.COLOR,0,b))}else D|=G.COLOR_BUFFER_BIT}et&&(D|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),St&&(D|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&G.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Te,!1),e.removeEventListener("webglcontextcreationerror",Mn,!1),Zt.dispose(),H.dispose(),st.dispose(),rt.dispose(),Yt.dispose(),Rt.dispose(),Ft.dispose(),Ct.dispose(),Xt.dispose(),te.dispose(),te.removeEventListener("sessionstart",Me),te.removeEventListener("sessionend",Xe),$e.stop()};function ge(L){L.preventDefault(),ec("WebGLRenderer: Context Lost."),E=!0}function Te(){ec("WebGLRenderer: Context Restored."),E=!1;let L=K.autoReset,et=Pt.enabled,St=Pt.autoUpdate,D=Pt.needsUpdate,k=Pt.type;Kt(),K.autoReset=L,Pt.enabled=et,Pt.autoUpdate=St,Pt.needsUpdate=D,Pt.type=k}function Mn(L){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function q(L){let et=L.target;et.removeEventListener("dispose",q),bt(et)}function bt(L){Bt(L),rt.remove(L)}function Bt(L){let et=rt.get(L).programs;et!==void 0&&(et.forEach(function(St){Xt.releaseProgram(St)}),L.isShaderMaterial&&Xt.releaseShaderCache(L))}this.renderBufferDirect=function(L,et,St,D,k,at){et===null&&(et=Q);let gt=k.isMesh&&k.matrixWorld.determinantAffine()<0,wt=wr(L,et,St,D,k);C.setMaterial(D,gt);let Gt=St.index,zt=1;if(D.wireframe===!0){if(Gt=Tt.getWireframeAttribute(St),Gt===void 0)return;zt=2}let re=St.drawRange,Vt=St.attributes.position,Ht=re.start*zt,pe=(re.start+re.count)*zt;at!==null&&(Ht=Math.max(Ht,at.start*zt),pe=Math.min(pe,(at.start+at.count)*zt)),Gt!==null?(Ht=Math.max(Ht,0),pe=Math.min(pe,Gt.count)):Vt!=null&&(Ht=Math.max(Ht,0),pe=Math.min(pe,Vt.count));let De=pe-Ht;if(De<0||De===1/0)return;Ft.setup(k,D,wt,St,Gt);let Re,Ne=Ot;if(Gt!==null&&(Re=$t.get(Gt),Ne=vt,Ne.setIndex(Re)),k.isMesh)D.wireframe===!0?(C.setLineWidth(D.wireframeLinewidth*Lt()),Ne.setMode(G.LINES)):Ne.setMode(G.TRIANGLES);else if(k.isLine){let Oe=D.linewidth;Oe===void 0&&(Oe=1),C.setLineWidth(Oe*Lt()),k.isLineSegments?Ne.setMode(G.LINES):k.isLineLoop?Ne.setMode(G.LINE_LOOP):Ne.setMode(G.LINE_STRIP)}else k.isPoints?Ne.setMode(G.POINTS):k.isSprite&&Ne.setMode(G.TRIANGLES);if(k.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Oe=k._multiDrawStarts,he=k._multiDrawCounts,Jn=k._multiDrawCount,Le=Gt?$t.get(Gt).bytesPerElement:1,Gn=rt.get(D).currentProgram.getUniforms();for(let bi=0;bi<Jn;bi++)Gn.setValue(G,"_gl_DrawID",bi),Ne.render(Oe[bi]/Le,he[bi])}else if(k.isInstancedMesh)Ne.renderInstances(Ht,De,k.count);else if(St.isInstancedBufferGeometry){let Oe=St._maxInstanceCount!==void 0?St._maxInstanceCount:1/0,he=Math.min(St.instanceCount,Oe);Ne.renderInstances(Ht,De,he)}else Ne.render(Ht,De)};function ce(L,et,St){L.transparent===!0&&L.side===ye&&L.forceSinglePass===!1?(L.side=ni,L.needsUpdate=!0,Sr(L,et,St),L.side=Li,L.needsUpdate=!0,Sr(L,et,St),L.side=ye):Sr(L,et,St)}this.compile=function(L,et,St=null){St===null&&(St=L),_=st.get(St),_.init(et),g.push(_),St.traverseVisible(function(k){k.isLight&&k.layers.test(et.layers)&&(_.pushLight(k),k.castShadow&&_.pushShadow(k))}),L!==St&&L.traverseVisible(function(k){k.isLight&&k.layers.test(et.layers)&&(_.pushLight(k),k.castShadow&&_.pushShadow(k))}),_.setupLights();let D=new Set;return L.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let at=k.material;if(at)if(Array.isArray(at))for(let gt=0;gt<at.length;gt++){let wt=at[gt];ce(wt,St,k),D.add(wt)}else ce(at,St,k),D.add(at)}),_=g.pop(),D},this.compileAsync=function(L,et,St=null){let D=this.compile(L,et,St);return new Promise(k=>{function at(){if(D.forEach(function(gt){rt.get(gt).currentProgram.isReady()&&D.delete(gt)}),D.size===0){k(L);return}setTimeout(at,10)}Nt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Ce=null;function We(L){Ce&&Ce(L)}function Me(){$e.stop()}function Xe(){$e.start()}let $e=new rp;$e.setAnimationLoop(We),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(L){Ce=L,te.setAnimationLoop(L),L===null?$e.stop():$e.start()},te.addEventListener("sessionstart",Me),te.addEventListener("sessionend",Xe),this.render=function(L,et){if(et!==void 0&&et.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R!==null&&R.renderStart(L,et);let St=te.enabled===!0&&te.isPresenting===!0,D=T!==null&&(V===null||St)&&T.begin(A,V);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(et),et=te.getCamera()),L.isScene===!0&&L.onBeforeRender(A,L,et,V),_=st.get(L,g.length),_.init(et),_.state.textureUnits=dt.getTextureUnits(),g.push(_),J.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),xt.setFromProjectionMatrix(J,us,et.reversedDepth),P=this.localClippingEnabled,X=ft.init(this.clippingPlanes,P),S=H.get(L,w.length),S.init(),w.push(S),te.enabled===!0&&te.isPresenting===!0){let gt=A.xr.getDepthSensingMesh();gt!==null&&ti(gt,et,-1/0,A.sortObjects)}ti(L,et,0,A.sortObjects),S.finish(),A.sortObjects===!0&&S.sort(_t,mt,et.reversedDepth),yt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,yt&&Zt.addToRenderList(S,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),X===!0&&ft.beginShadows();let k=_.state.shadowsArray;if(Pt.render(k,L,et),X===!0&&ft.endShadows(),(D&&T.hasRenderPass())===!1){let gt=S.opaque,wt=S.transmissive;if(_.setupLights(),et.isArrayCamera){let Gt=et.cameras;if(wt.length>0)for(let zt=0,re=Gt.length;zt<re;zt++){let Vt=Gt[zt];ui(gt,wt,L,Vt)}yt&&Zt.render(L);for(let zt=0,re=Gt.length;zt<re;zt++){let Vt=Gt[zt];Rn(S,L,Vt,Vt.viewport)}}else wt.length>0&&ui(gt,wt,L,et),yt&&Zt.render(L),Rn(S,L,et)}V!==null&&O===0&&(dt.updateMultisampleRenderTarget(V),dt.updateRenderTargetMipmap(V)),D&&T.end(A),L.isScene===!0&&L.onAfterRender(A,L,et),Ft.resetDefaultState(),nt=-1,ut=null,g.pop(),g.length>0?(_=g[g.length-1],dt.setTextureUnits(_.state.textureUnits),X===!0&&ft.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,w.pop(),w.length>0?S=w[w.length-1]:S=null,R!==null&&R.renderEnd()};function ti(L,et,St,D){if(L.visible===!1)return;if(L.layers.test(et.layers)){if(L.isGroup)St=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(et);else if(L.isLightProbeGrid)_.pushLightProbeGrid(L);else if(L.isLight)_.pushLight(L),L.castShadow&&_.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||xt.intersectsSprite(L)){D&&Mt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(J);let gt=Rt.update(L),wt=L.material;wt.visible&&S.push(L,gt,wt,St,Mt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||xt.intersectsObject(L))){let gt=Rt.update(L),wt=L.material;if(D&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Mt.copy(L.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Mt.copy(gt.boundingSphere.center)),Mt.applyMatrix4(L.matrixWorld).applyMatrix4(J)),Array.isArray(wt)){let Gt=gt.groups;for(let zt=0,re=Gt.length;zt<re;zt++){let Vt=Gt[zt],Ht=wt[Vt.materialIndex];Ht&&Ht.visible&&S.push(L,gt,Ht,St,Mt.z,Vt)}}else wt.visible&&S.push(L,gt,wt,St,Mt.z,null)}}let at=L.children;for(let gt=0,wt=at.length;gt<wt;gt++)ti(at[gt],et,St,D)}function Rn(L,et,St,D){let{opaque:k,transmissive:at,transparent:gt}=L;_.setupLightsView(St),X===!0&&ft.setGlobalState(A.clippingPlanes,St),D&&C.viewport(lt.copy(D)),k.length>0&&Pn(k,et,St),at.length>0&&Pn(at,et,St),gt.length>0&&Pn(gt,et,St),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function ui(L,et,St,D){if((St.isScene===!0?St.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[D.id]===void 0){let Ht=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[D.id]=new Di(1,1,{generateMipmaps:!0,type:Ht?Vs:Ai,minFilter:Gr,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let at=_.state.transmissionRenderTarget[D.id],gt=D.viewport||lt;at.setSize(gt.z*A.transmissionResolutionScale,gt.w*A.transmissionResolutionScale);let wt=A.getRenderTarget(),Gt=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(at),A.getClearColor(pt),j=A.getClearAlpha(),j<1&&A.setClearColor(16777215,.5),A.clear(),yt&&Zt.render(St);let re=A.toneMapping;A.toneMapping=gs;let Vt=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),_.setupLightsView(D),X===!0&&ft.setGlobalState(A.clippingPlanes,D),Pn(L,St,D),dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let pe=0,De=et.length;pe<De;pe++){let Re=et[pe],{object:Ne,geometry:Oe,material:he,group:Jn}=Re;if(he.side===ye&&Ne.layers.test(D.layers)){let Le=he.side;he.side=ni,he.needsUpdate=!0,Co(Ne,St,D,Oe,he,Jn),he.side=Le,he.needsUpdate=!0,Ht=!0}}Ht===!0&&(dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at))}A.setRenderTarget(wt,Gt,zt),A.setClearColor(pt,j),Vt!==void 0&&(D.viewport=Vt),A.toneMapping=re}function Pn(L,et,St){let D=et.isScene===!0?et.overrideMaterial:null;for(let k=0,at=L.length;k<at;k++){let gt=L[k],{object:wt,geometry:Gt,group:zt}=gt,re=gt.material;re.allowOverride===!0&&D!==null&&(re=D),wt.layers.test(St.layers)&&Co(wt,et,St,Gt,re,zt)}}function Co(L,et,St,D,k,at){L.onBeforeRender(A,et,St,D,k,at),L.modelViewMatrix.multiplyMatrices(St.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),k.onBeforeRender(A,et,St,D,L,at),k.transparent===!0&&k.side===ye&&k.forceSinglePass===!1?(k.side=ni,k.needsUpdate=!0,A.renderBufferDirect(St,et,D,k,L,at),k.side=Li,k.needsUpdate=!0,A.renderBufferDirect(St,et,D,k,L,at),k.side=ye):A.renderBufferDirect(St,et,D,k,L,at),L.onAfterRender(A,et,St,D,k,at)}function Sr(L,et,St){et.isScene!==!0&&(et=Q);let D=rt.get(L),k=_.state.lights,at=_.state.shadowsArray,gt=k.state.version,wt=Xt.getParameters(L,k.state,at,et,St,_.state.lightProbeGridArray),Gt=Xt.getProgramCacheKey(wt),zt=D.programs;D.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?et.environment:null,D.fog=et.fog;let re=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;D.envMap=Yt.get(L.envMap||D.environment,re),D.envMapRotation=D.environment!==null&&L.envMap===null?et.environmentRotation:L.envMapRotation,zt===void 0&&(L.addEventListener("dispose",q),zt=new Map,D.programs=zt);let Vt=zt.get(Gt);if(Vt!==void 0){if(D.currentProgram===Vt&&D.lightsStateVersion===gt)return Xi(L,wt),Vt}else wt.uniforms=Xt.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,St,wt),L.onBeforeCompile(wt,A),Vt=Xt.acquireProgram(wt,Gt),zt.set(Gt,Vt),D.uniforms=wt.uniforms;let Ht=D.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ht.clippingPlanes=ft.uniform),Xi(L,wt),D.needsLights=Po(L),D.lightsStateVersion=gt,D.needsLights&&(Ht.ambientLightColor.value=k.state.ambient,Ht.lightProbe.value=k.state.probe,Ht.directionalLights.value=k.state.directional,Ht.directionalLightShadows.value=k.state.directionalShadow,Ht.spotLights.value=k.state.spot,Ht.spotLightShadows.value=k.state.spotShadow,Ht.rectAreaLights.value=k.state.rectArea,Ht.ltc_1.value=k.state.rectAreaLTC1,Ht.ltc_2.value=k.state.rectAreaLTC2,Ht.pointLights.value=k.state.point,Ht.pointLightShadows.value=k.state.pointShadow,Ht.hemisphereLights.value=k.state.hemi,Ht.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ht.spotLightMatrix.value=k.state.spotLightMatrix,Ht.spotLightMap.value=k.state.spotLightMap,Ht.pointShadowMatrix.value=k.state.pointShadowMatrix),D.lightProbeGrid=_.state.lightProbeGridArray.length>0,D.currentProgram=Vt,D.uniformsList=null,Vt}function Qr(L){if(L.uniformsList===null){let et=L.currentProgram.getUniforms();L.uniformsList=xa.seqWithValue(et.seq,L.uniforms)}return L.uniformsList}function Xi(L,et){let St=rt.get(L);St.outputColorSpace=et.outputColorSpace,St.batching=et.batching,St.batchingColor=et.batchingColor,St.instancing=et.instancing,St.instancingColor=et.instancingColor,St.instancingMorph=et.instancingMorph,St.skinning=et.skinning,St.morphTargets=et.morphTargets,St.morphNormals=et.morphNormals,St.morphColors=et.morphColors,St.morphTargetsCount=et.morphTargetsCount,St.numClippingPlanes=et.numClippingPlanes,St.numIntersection=et.numClipIntersection,St.vertexAlphas=et.vertexAlphas,St.vertexTangents=et.vertexTangents,St.toneMapping=et.toneMapping}function Ts(L,et){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;v.setFromMatrixPosition(et.matrixWorld);for(let St=0,D=L.length;St<D;St++){let k=L[St];if(k.texture!==null&&k.boundingBox.containsPoint(v))return k}return null}function wr(L,et,St,D,k){et.isScene!==!0&&(et=Q),dt.resetTextureUnits();let at=et.fog,gt=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?et.environment:null,wt=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ze.workingColorSpace,Gt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,zt=Yt.get(D.envMap||gt,Gt),re=D.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,Vt=!!St.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Ht=!!St.morphAttributes.position,pe=!!St.morphAttributes.normal,De=!!St.morphAttributes.color,Re=gs;D.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Re=A.toneMapping);let Ne=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,Oe=Ne!==void 0?Ne.length:0,he=rt.get(D),Jn=_.state.lights;if(X===!0&&(P===!0||L!==ut)){let Ze=L===ut&&D.id===nt;ft.setState(D,L,Ze)}let Le=!1;D.version===he.__version?(he.needsLights&&he.lightsStateVersion!==Jn.state.version||he.outputColorSpace!==wt||k.isBatchedMesh&&he.batching===!1||!k.isBatchedMesh&&he.batching===!0||k.isBatchedMesh&&he.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&he.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&he.instancing===!1||!k.isInstancedMesh&&he.instancing===!0||k.isSkinnedMesh&&he.skinning===!1||!k.isSkinnedMesh&&he.skinning===!0||k.isInstancedMesh&&he.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&he.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&he.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&he.instancingMorph===!1&&k.morphTexture!==null||he.envMap!==zt||D.fog===!0&&he.fog!==at||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==ft.numPlanes||he.numIntersection!==ft.numIntersection)||he.vertexAlphas!==re||he.vertexTangents!==Vt||he.morphTargets!==Ht||he.morphNormals!==pe||he.morphColors!==De||he.toneMapping!==Re||he.morphTargetsCount!==Oe||!!he.lightProbeGrid!=_.state.lightProbeGridArray.length>0)&&(Le=!0):(Le=!0,he.__version=D.version);let Gn=he.currentProgram;Le===!0&&(Gn=Sr(D,et,k),R&&D.isNodeMaterial&&R.onUpdateProgram(D,Gn,he));let bi=!1,As=!1,Tr=!1,je=Gn.getUniforms(),bn=he.uniforms;if(C.useProgram(Gn.program)&&(bi=!0,As=!0,Tr=!0),D.id!==nt&&(nt=D.id,As=!0),he.needsLights){let Ze=Ts(_.state.lightProbeGridArray,k);he.lightProbeGrid!==Ze&&(he.lightProbeGrid=Ze,As=!0)}if(bi||ut!==L){C.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),je.setValue(G,"projectionMatrix",L.projectionMatrix),je.setValue(G,"viewMatrix",L.matrixWorldInverse);let rs=je.map.cameraPosition;rs!==void 0&&rs.setValue(G,tt.setFromMatrixPosition(L.matrixWorld)),I.logarithmicDepthBuffer&&je.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&je.setValue(G,"isOrthographic",L.isOrthographicCamera===!0),ut!==L&&(ut=L,As=!0,Tr=!0)}if(he.needsLights&&(Jn.state.directionalShadowMap.length>0&&je.setValue(G,"directionalShadowMap",Jn.state.directionalShadowMap,dt),Jn.state.spotShadowMap.length>0&&je.setValue(G,"spotShadowMap",Jn.state.spotShadowMap,dt),Jn.state.pointShadowMap.length>0&&je.setValue(G,"pointShadowMap",Jn.state.pointShadowMap,dt)),k.isSkinnedMesh){je.setOptional(G,k,"bindMatrix"),je.setOptional(G,k,"bindMatrixInverse");let Ze=k.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),je.setValue(G,"boneTexture",Ze.boneTexture,dt))}k.isBatchedMesh&&(je.setOptional(G,k,"batchingTexture"),je.setValue(G,"batchingTexture",k._matricesTexture,dt),je.setOptional(G,k,"batchingIdTexture"),je.setValue(G,"batchingIdTexture",k._indirectTexture,dt),je.setOptional(G,k,"batchingColorTexture"),k._colorsTexture!==null&&je.setValue(G,"batchingColorTexture",k._colorsTexture,dt));let Es=St.morphAttributes;if((Es.position!==void 0||Es.normal!==void 0||Es.color!==void 0)&&Z.update(k,St,Gn),(As||he.receiveShadow!==k.receiveShadow)&&(he.receiveShadow=k.receiveShadow,je.setValue(G,"receiveShadow",k.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&et.environment!==null&&(bn.envMapIntensity.value=et.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=p_()),As){if(je.setValue(G,"toneMappingExposure",A.toneMappingExposure),he.needsLights&&Ro(bn,Tr),at&&D.fog===!0&&le.refreshFogUniforms(bn,at),le.refreshMaterialUniforms(bn,D,$,ht,_.state.transmissionRenderTarget[L.id]),he.needsLights&&he.lightProbeGrid){let Ze=he.lightProbeGrid;bn.probesSH.value=Ze.texture,bn.probesMin.value.copy(Ze.boundingBox.min),bn.probesMax.value.copy(Ze.boundingBox.max),bn.probesResolution.value.copy(Ze.resolution)}xa.upload(G,Qr(he),bn,dt)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(xa.upload(G,Qr(he),bn,dt),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&je.setValue(G,"center",k.center),je.setValue(G,"modelViewMatrix",k.modelViewMatrix),je.setValue(G,"normalMatrix",k.normalMatrix),je.setValue(G,"modelMatrix",k.matrixWorld),D.uniformsGroups!==void 0){let Ze=D.uniformsGroups;for(let rs=0,Vn=Ze.length;rs<Vn;rs++){let to=Ze[rs];Ct.update(to,Gn),Ct.bind(to,Gn)}}return Gn}function Ro(L,et){L.ambientLightColor.needsUpdate=et,L.lightProbe.needsUpdate=et,L.directionalLights.needsUpdate=et,L.directionalLightShadows.needsUpdate=et,L.pointLights.needsUpdate=et,L.pointLightShadows.needsUpdate=et,L.spotLights.needsUpdate=et,L.spotLightShadows.needsUpdate=et,L.rectAreaLights.needsUpdate=et,L.hemisphereLights.needsUpdate=et}function Po(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(L,et,St){let D=rt.get(L);D.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),rt.get(L.texture).__webglTexture=et,rt.get(L.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:St,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,et){let St=rt.get(L);St.__webglFramebuffer=et,St.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(L,et=0,St=0){V=L,z=et,O=St;let D=null,k=!1,at=!1;if(L){let wt=rt.get(L);if(wt.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(G.FRAMEBUFFER,wt.__webglFramebuffer),lt.copy(L.viewport),Et.copy(L.scissor),ot=L.scissorTest,C.viewport(lt),C.scissor(Et),C.setScissorTest(ot),nt=-1;return}else if(wt.__webglFramebuffer===void 0)dt.setupRenderTarget(L);else if(wt.__hasExternalTextures)dt.rebindTextures(L,rt.get(L.texture).__webglTexture,rt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let re=L.depthTexture;if(wt.__boundDepthTexture!==re){if(re!==null&&rt.has(re)&&(L.width!==re.image.width||L.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(L)}}let Gt=L.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(at=!0);let zt=rt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(zt[et])?D=zt[et][St]:D=zt[et],k=!0):L.samples>0&&dt.useMultisampledRTT(L)===!1?D=rt.get(L).__webglMultisampledFramebuffer:Array.isArray(zt)?D=zt[St]:D=zt,lt.copy(L.viewport),Et.copy(L.scissor),ot=L.scissorTest}else lt.copy(kt).multiplyScalar($).floor(),Et.copy(Jt).multiplyScalar($).floor(),ot=Ut;if(St!==0&&(D=F),C.bindFramebuffer(G.FRAMEBUFFER,D)&&C.drawBuffers(L,D),C.viewport(lt),C.scissor(Et),C.setScissorTest(ot),k){let wt=rt.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt.__webglTexture,St)}else if(at){let wt=et;for(let Gt=0;Gt<L.textures.length;Gt++){let zt=rt.get(L.textures[Gt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Gt,zt.__webglTexture,St,wt)}}else if(L!==null&&St!==0){let wt=rt.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,wt.__webglTexture,St)}nt=-1},this.readRenderTargetPixels=function(L,et,St,D,k,at,gt,wt=0){if(!(L&&L.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=rt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&gt!==void 0&&(Gt=Gt[gt]),Gt){C.bindFramebuffer(G.FRAMEBUFFER,Gt);try{let zt=L.textures[wt],re=zt.format,Vt=zt.type;if(L.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+wt),!I.textureFormatReadable(re)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I.textureTypeReadable(Vt)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=L.width-D&&St>=0&&St<=L.height-k&&G.readPixels(et,St,D,k,Dt.convert(re),Dt.convert(Vt),at)}finally{let zt=V!==null?rt.get(V).__webglFramebuffer:null;C.bindFramebuffer(G.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(L,et,St,D,k,at,gt,wt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=rt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&gt!==void 0&&(Gt=Gt[gt]),Gt)if(et>=0&&et<=L.width-D&&St>=0&&St<=L.height-k){C.bindFramebuffer(G.FRAMEBUFFER,Gt);let zt=L.textures[wt],re=zt.format,Vt=zt.type;if(L.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+wt),!I.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ht),G.bufferData(G.PIXEL_PACK_BUFFER,at.byteLength,G.STREAM_READ),G.readPixels(et,St,D,k,Dt.convert(re),Dt.convert(Vt),0);let pe=V!==null?rt.get(V).__webglFramebuffer:null;C.bindFramebuffer(G.FRAMEBUFFER,pe);let De=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await E1(G,De,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ht),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,at),G.deleteBuffer(Ht),G.deleteSync(De),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,et=null,St=0){let D=Math.pow(2,-St),k=Math.floor(L.image.width*D),at=Math.floor(L.image.height*D),gt=et!==null?et.x:0,wt=et!==null?et.y:0;dt.setTexture2D(L,0),G.copyTexSubImage2D(G.TEXTURE_2D,St,0,0,gt,wt,k,at),C.unbindTexture()},this.copyTextureToTexture=function(L,et,St=null,D=null,k=0,at=0){let gt,wt,Gt,zt,re,Vt,Ht,pe,De,Re=L.isCompressedTexture?L.mipmaps[at]:L.image;if(St!==null)gt=St.max.x-St.min.x,wt=St.max.y-St.min.y,Gt=St.isBox3?St.max.z-St.min.z:1,zt=St.min.x,re=St.min.y,Vt=St.isBox3?St.min.z:0;else{let bn=Math.pow(2,-k);gt=Math.floor(Re.width*bn),wt=Math.floor(Re.height*bn),L.isDataArrayTexture?Gt=Re.depth:L.isData3DTexture?Gt=Math.floor(Re.depth*bn):Gt=1,zt=0,re=0,Vt=0}D!==null?(Ht=D.x,pe=D.y,De=D.z):(Ht=0,pe=0,De=0);let Ne=Dt.convert(et.format),Oe=Dt.convert(et.type),he;et.isData3DTexture?(dt.setTexture3D(et,0),he=G.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(dt.setTexture2DArray(et,0),he=G.TEXTURE_2D_ARRAY):(dt.setTexture2D(et,0),he=G.TEXTURE_2D),C.activeTexture(G.TEXTURE0),C.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,et.flipY),C.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),C.pixelStorei(G.UNPACK_ALIGNMENT,et.unpackAlignment);let Jn=C.getParameter(G.UNPACK_ROW_LENGTH),Le=C.getParameter(G.UNPACK_IMAGE_HEIGHT),Gn=C.getParameter(G.UNPACK_SKIP_PIXELS),bi=C.getParameter(G.UNPACK_SKIP_ROWS),As=C.getParameter(G.UNPACK_SKIP_IMAGES);C.pixelStorei(G.UNPACK_ROW_LENGTH,Re.width),C.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re.height),C.pixelStorei(G.UNPACK_SKIP_PIXELS,zt),C.pixelStorei(G.UNPACK_SKIP_ROWS,re),C.pixelStorei(G.UNPACK_SKIP_IMAGES,Vt);let Tr=L.isDataArrayTexture||L.isData3DTexture,je=et.isDataArrayTexture||et.isData3DTexture;if(L.isDepthTexture){let bn=rt.get(L),Es=rt.get(et),Ze=rt.get(bn.__renderTarget),rs=rt.get(Es.__renderTarget);C.bindFramebuffer(G.READ_FRAMEBUFFER,Ze.__webglFramebuffer),C.bindFramebuffer(G.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let Vn=0;Vn<Gt;Vn++)Tr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,rt.get(L).__webglTexture,k,Vt+Vn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,rt.get(et).__webglTexture,at,De+Vn)),G.blitFramebuffer(zt,re,gt,wt,Ht,pe,gt,wt,G.DEPTH_BUFFER_BIT,G.NEAREST);C.bindFramebuffer(G.READ_FRAMEBUFFER,null),C.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(k!==0||L.isRenderTargetTexture||rt.has(L)){let bn=rt.get(L),Es=rt.get(et);C.bindFramebuffer(G.READ_FRAMEBUFFER,B),C.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let Ze=0;Ze<Gt;Ze++)Tr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bn.__webglTexture,k,Vt+Ze):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bn.__webglTexture,k),je?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Es.__webglTexture,at,De+Ze):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Es.__webglTexture,at),k!==0?G.blitFramebuffer(zt,re,gt,wt,Ht,pe,gt,wt,G.COLOR_BUFFER_BIT,G.NEAREST):je?G.copyTexSubImage3D(he,at,Ht,pe,De+Ze,zt,re,gt,wt):G.copyTexSubImage2D(he,at,Ht,pe,zt,re,gt,wt);C.bindFramebuffer(G.READ_FRAMEBUFFER,null),C.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else je?L.isDataTexture||L.isData3DTexture?G.texSubImage3D(he,at,Ht,pe,De,gt,wt,Gt,Ne,Oe,Re.data):et.isCompressedArrayTexture?G.compressedTexSubImage3D(he,at,Ht,pe,De,gt,wt,Gt,Ne,Re.data):G.texSubImage3D(he,at,Ht,pe,De,gt,wt,Gt,Ne,Oe,Re):L.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,at,Ht,pe,gt,wt,Ne,Oe,Re.data):L.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,at,Ht,pe,Re.width,Re.height,Ne,Re.data):G.texSubImage2D(G.TEXTURE_2D,at,Ht,pe,gt,wt,Ne,Oe,Re);C.pixelStorei(G.UNPACK_ROW_LENGTH,Jn),C.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Le),C.pixelStorei(G.UNPACK_SKIP_PIXELS,Gn),C.pixelStorei(G.UNPACK_SKIP_ROWS,bi),C.pixelStorei(G.UNPACK_SKIP_IMAGES,As),at===0&&et.generateMipmaps&&G.generateMipmap(he),C.unbindTexture()},this.initRenderTarget=function(L){rt.get(L).__webglFramebuffer===void 0&&dt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?dt.setTextureCube(L,0):L.isData3DTexture?dt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?dt.setTexture2DArray(L,0):dt.setTexture2D(L,0),C.unbindTexture()},this.resetState=function(){z=0,O=0,V=null,C.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};var Mf=(n,t,e)=>Math.min(e,Math.max(t,n)),vn={x:.92,z:1.84},Cd={x:-6.13,z:2.75},kn={x:2.58,z:.66},ys={x:.28,y:2.24,z:.2},dp=()=>({x:-1.23,z:2.26,yaw:-.074,heading:Math.PI/2}),Ys=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),Oc=n=>Ys(n,vn)<.013,dn=n=>Math.atan2(Math.sin(n),Math.cos(n)),bf=(n,t)=>({x:Mf(n,-6.13,4.69),z:Mf(t,.39,5.16)}),pp={front:-1.18,back:6.68,edge:6.91},mp=.202,gp=43;function xp(n,t,e,i){let s=Math.cos(n.yaw),r=Math.sin(n.yaw),o=i/Math.hypot(t,e),a=n.x+o*(t*s-e*r),c=n.z-o*(t*r+e*s),h=bf(a,c);return a!==h.x&&Math.abs(c-n.z)<i*.35&&(h.z=n.z),c!==h.z&&Math.abs(a-n.x)<i*.35&&(h.x=n.x),h}var go=(n,t)=>Math.atan2(t.x-n.x,n.z-t.z);function yp(n){let t=Math.round(dn(n.heading+n.yaw)/(Math.PI/4));return{direction:Math.abs(t),side:t<0&&t>-4?-1:1}}function Rd({x:n,z:t,yaw:e}){let i=Math.sin(e),s=Math.cos(e),r=.48*n+.24,o=.48*(t-vn.z)+.06,a=Mf(5.48-r*i-o*s,4.97,5.63),c=Mf(r*s-o*i,-1.52,1.52);return{x:n+a*i-c*s,y:2.47,z:t+a*s+c*i}}var Sf=1.62,fr=.55,up=Rd({...vn,yaw:fr}),Pd=Object.fromEntries(Object.keys(ys).map(n=>[n,up[n]+(ys[n]-up[n])*Sf]));function _p(n,t,e){let i=dn(n.yaw+t);if(e||!Oc(n))return{yaw:i,rang:!1};let s=dn(fr-n.yaw)*Math.sign(t),o=(s<0?s+2*Math.PI:s)<=Math.abs(t)||Math.abs(dn(fr-i))<.046;return{yaw:o?fr:i,rang:o}}function Id(n){return n.found&&!n.read?"print":Ys(n,kn)<1.12?"kitty":Ys(n,Cd)<1.71?"door":n.won&&!n.found?"kitty":n.centered||Ys(n,ys)<1?"sun":n.found?"print":"tile"}function Ld(n){let t=Math.sin(n)<-.45?-1:1,e=kn.x-t*.59*Math.cos(n),i=kn.z+t*.59*Math.sin(n);return{x:e,z:i,side:t}}function vp(n,t,e){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s);return r<=e?{...t,arrived:!0}:{x:n.x+e*i/r,z:n.z+e*s/r,arrived:!1}}function xo(n){let t=n.domElement,e=Math.round(Math.min(3456,Math.max(1672,t.clientWidth*window.devicePixelRatio)));t.width!==e&&n.setSize(e,Math.round(e*941/1672),!1)}function Mp({width:n,height:t}){let e=n/(Math.PI/2+.19);return{x:e/n,y:e/t}}var bp={day:"marina",night:"indigo",town:"campanile",lamps:"campanilenight",port:"porto",boats:"portonight",grove:"limonaia",villa:"limonaianight",cape:"headland",trees:"cypress"},wf=Object.values(bp);function Tf(n,t,e=!1){let i={late:{value:0},dusk:{value:0},time:{value:0}};for(let[r,o]of Object.entries(bp))i[r]={value:t(o)};i.scale={value:Mp(i.day.value.image)};let s=n(new Qt(2,2),new _n({uniforms:i,depthWrite:!1,defines:e?{LOGGIA:1}:{},vertexShader:`
      varying vec2 sight;
      void main(){
        float yaw=atan(viewMatrix[0].z,-viewMatrix[2].z);
        #ifdef LOGGIA
          yaw+=3.141592654;
        #endif
        float pitch=asin(clamp(viewMatrix[1].z,-1.,1.));
        float halfHeight=atan(1./projectionMatrix[1][1]);
        float aspect=projectionMatrix[1][1]/projectionMatrix[0][0];
        sight=vec2(yaw,.159-pitch)+position.xy*vec2(aspect,1.)*halfHeight;
        gl_Position=vec4(position.xy,1.,1.);
      }`,fragmentShader:m_}),0,0,0);return s.frustumCulled=!1,s.renderOrder=-5,s}var m_=`
  uniform sampler2D day,night,town,lamps,port,boats,grove,villa,cape,trees;
  uniform float late,dusk,time;
  uniform vec2 scale;
  varying vec2 sight;

  vec3 brush(sampler2D pigment, vec2 uv){
    vec2 du=1./vec2(textureSize(pigment,0));
    vec3 center=texture2D(pigment,uv).rgb;
    vec3 neighbors=texture2D(pigment,uv+du).rgb+texture2D(pigment,uv-du).rgb
      +texture2D(pigment,uv+vec2(du.x,-du.y)).rgb+texture2D(pigment,uv+vec2(-du.x,du.y)).rgb;
    return max(vec3(0.),center+clamp((center-.25*neighbors)*.23,-.045,.068));
  }

  // Leave the buildings and boats at full scale when the camera tilts down.
  float margin(float v){
    if(v<.19)return .19/(1.+(.19-v)/.19);
    return v;
  }

  vec3 landscape(sampler2D sun,sampler2D moon,vec2 uv){
    vec3 paint=vec3(0.);
    if(dusk<1.)paint=brush(sun,uv)*(1.-dusk);
    if(dusk>0.)paint+=brush(moon,uv)*dusk;
    vec3 zenith=mix(vec3(.003,.185,.76),vec3(.0007,.0015,.025),dusk);
    zenith*=1.-.52*smoothstep(.92,1.6,uv.y);
    return mix(paint,zenith,smoothstep(.866,.998,uv.y));
  }

  // Stagger the rows so each texture coordinate wraps only while the other row is opaque.
  vec3 waves(sampler2D sun,sampler2D moon,vec2 uv){
    const float overlap=.068,span=.131;
    if(uv.y>=overlap)return landscape(sun,moon,uv);
    float depth=(overlap-uv.y)*.73/span;
    vec2 rows=2.*floor((depth+vec2(1.25,.25))*.5)+vec2(0.,1.);
    vec2 v=overlap+(rows-depth)*span;
    vec2 u=.11+.71*uv.x+.087*sin(rows*2.1);
    if(rows.x==0.)u.x=uv.x;
    float blend=smoothstep(.032,.096,abs(v.x-.099));
    return mix(landscape(sun,moon,vec2(u.x,v.x)),landscape(sun,moon,vec2(u.y,v.y)),blend);
  }

  vec3 water(vec2 uv){
    float surface=1.-smoothstep(.28,.41,uv.y);
    float ripple=sin(uv.x*33.+time*1.65+sin(228.*uv.y+time))*.54+sin(544.*uv.y-time*1.3)*.46;
    uv.x+=ripple*.00045*surface;
    float wave=sin(uv.x*481.+time*.94+sin(uv.y*63.))*sin(uv.y*711.-time*1.1);
    return waves(day,night,uv)+vec3(1.,.85,.52)*smoothstep(.89,1.,wave)*surface*(.84-.57*dusk);
  }

  vec3 hillside(vec3 paint,float height){
    float horizon=exp(-abs(height-.03)*9.);
    return mix(paint,paint*vec3(1.,.51,.72)+vec3(.39,.075,.036)*horizon,late*(1.-dusk));
  }

  void main(){
    const float quarter=1.570796327;
    float bearing=mod(sight.x+2.*quarter,4.*quarter)-2.*quarter;
    float angle=quarter-abs(abs(bearing)-quarter);
    float height=sight.y;
    float turn=angle-quarter*.5;
    bool sea=abs(bearing)<quarter;
    float hand=sea?-sign(bearing):sign(bearing);
    bool channel=hand<0.&&sea;
    bool chapel=hand>0.&&sea;
    // Keep the overlap off the chapel spire and follow the ridge behind the island.
    float edge=mix(.012,.09,smoothstep(.27,.365,height));
    float join=chapel?.055*(1.-smoothstep(.275,.34,height)):0.;
    if(channel){
      float clouds=smoothstep(.077,.145,height);
      float surface=1.-smoothstep(-.017,0.,height);
      edge=.002+.084*clouds+.014*surface;
      join=(1.-clouds)*clamp(.004+1.02*height+.002*sin(height*376.),.004,.082);
    }
    float blend=smoothstep(-edge,edge,turn-join);
    vec3 sky=vec3(0.);
    if(blend<1.){
      float u=.5-hand*angle*scale.x;
      if(sea)sky=water(vec2(u,.449+height*scale.y));
      else sky=hillside(landscape(town,lamps,vec2(u,margin(.586+height*scale.y))),height);
    }
    if(blend>0.){
      float u=.5+hand*(quarter-angle)*scale.x;
      vec3 side;
      if(bearing>0.){
        float level=height;
        if(channel){
          // Align the two painted reflections of the sun independently of the shore above them.
          float shift=height<-.002?1.:smoothstep(.093,.229,u);
          u+=.055*(1.-smoothstep(.139,.50,u))*shift;
          level+=.027*smoothstep(0.,.06,height)*(1.-smoothstep(.038,.28,turn))*(1.-smoothstep(.092,.255,height));
        }
        side=waves(port,boats,vec2(u,.452+level*scale.y));
      }else side=hillside(landscape(grove,villa,vec2(u,margin(.556+height*scale.y))),height);
      sky=mix(sky,side,blend);
    }

    // Stagger the headlands so the two sides of the bay have different skylines.
    bool orchard=hand<0.&&!sea;
    float width=orchard?.32:chapel?.396:.47;
    float top=orchard?.286:chapel?.31:.326;
    vec2 uv=vec2(.5+(turn-(chapel?.064:0.))*(sea?1.:-1.)/width,1.-(top-height)/(2.*width));
    if(!channel&&uv.x>0.&&uv.x<1.&&uv.y<1.){
      if(orchard)uv.x=1.-uv.x;
      uv.y=margin(uv.y);
      vec4 ridge=orchard||chapel?texture2D(trees,uv):texture2D(cape,uv);
      float border=min(uv.x,1.-uv.x);
      float coverage=ridge.a*smoothstep(0.,.085,border)*smoothstep(0.,.014,1.-uv.y);
      vec3 land=mix(ridge.rgb,vec3(.29,.54,.85),.023);
      land=mix(land,land*vec3(1.,.58,.64)+vec3(.1,.024,.009),late);
      land=mix(land,land*vec3(.073,.145,.46)+vec3(.004,.009,.048),dusk);
      sky=mix(sky,land,coverage);
    }
    gl_FragColor=vec4(sky,1.);
    #include <colorspace_fragment>
  }`;var Af=["nina","leftward","leftwalk","stroll","amble","skip","stride","marching","backswing","descent"];function _a(n){let t=(p,M,m,x,y,b,v,S)=>({sheet:p,x:M,y:m,w:x,h:y,px:b,py:v,size:1.48/S}),e=[[314,483],[769,484],[1218,484],[324,998],[778,997],[1192,996]].map(([p,M],m)=>{let x=m%3*512,y=m<3?0:512;return t("nina",x,y,512,512,p-x,M-y,m<3?468:479)}),i=[t("leftward",0,0,580,887,350,854,832),t("leftward",580,0,590,887,279,850,830),t("leftward",1170,0,604,887,266,853,833)],s=[[220,551,915,1261],[212,547,901,1254],[209,553,907,1257]].map((p,M)=>p.map((m,x)=>t("leftwalk",362*x,362*M,362,362,m-362*x,[351,346,347][M],340))),r=(p,M,m,x,y)=>x.map((b,v)=>{let S=Math.floor(v*443.5);return t(p,S,M,443,443,b-S,y[v]-M,m)}),o=[r("stroll",0,395,[260,683,1104,1529],[411,410,410,410]),r("amble",0,409,[238,673,1113,1559],[433,428,429,427]),r("skip",0,414,[246,691,1125,1582],[430,430,429,429]),r("amble",444,404,[247,682,1128,1551],[861,865,857,865]),r("stroll",444,402,[257,678,1099,1524],[861,861,861,861])],[a,,c,h]=r("skip",444,415,[261,668,1061,1507],[868,868,831,833]),f=r("stride",0,394,[237,686,1124,1580],[427,402,421,394]),u=r("stride",444,394,[216,684,1131,1572],[856,854,854,868]),d=(p,M,m)=>{let x=p%3*512,y=p<3?0:512;return t("backswing",x,y,512,512,M-x,m-y,483)},l=(p,M)=>{let m=Math.floor(p*443.5);return t("marching",m,0,443,887,M-m,830,791)};o[0][2]=l(2,1148),o[0][3]=l(3,1587),o[4][2]=l(0,262),o[4][3]=l(1,712),o[1][2]=d(2,1270,506),o[2][2]=d(0,276,498),o[2][3]=d(3,283,1009),o[3][2]=d(5,1254,1008),f[2]=d(1,767,506),u[2]=t("descent",0,0,887,887,365,861,884),u[3]=t("descent",887,0,887,887,346,881,884);for(let p of[...e,...i,...s.flat(),...o.flat(),a,c,h,...f,...u])p.map=n(p.sheet,[p.x,p.y,p.w,p.h]);return(p,M,m,x,y=!1)=>{let{direction:b,side:v}=yp({...M,yaw:x}),S=M.slope&&b===2?M.slope>0?f:u:o[b],_=M.walking?S[Math.floor(M.distance/.238)%4]:e[b],w=_;M.tentative?w=e[5]:(M.lookingUp||M.centered&&b===2&&!M.walking)&&(w=a),y&&(w=M.stroke===0?c:h);let g=M.walking&&b===2&&_===w&&!M.slope&&(w===S[0]||w===S[2]),T=v<0&&w===_&&!M.slope;T&&(w=M.walking?s[b-1][S.indexOf(w)]:i[b-1]);let A=y?M.petSide:T?1:v,E=(w.w/2-w.px)*A*w.size;return p.material.map=w.map,p.scale.set(w.w*w.size*A,w.h*w.size,1),p.position.set(M.x+E*Math.cos(x),m+(w.py-w.h/2)*w.size+.009,M.z-E*Math.sin(x)),p.rotation.y=x,g}}function gi(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new an,h=0;for(let f=0;f<n.length;++f){let u=n[f],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in u.attributes){if(!i.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(u.attributes[l]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in u.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(u.morphAttributes[l])}if(t){let l;if(e)l=u.index.count;else if(u.attributes.position!==void 0)l=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,f),h+=l}}if(e){let f=0,u=[];for(let d=0;d<n.length;++d){let l=n[d].index;for(let p=0;p<l.count;++p)u.push(l.getX(p)+f);f+=n[d].attributes.position.count}c.setIndex(u)}for(let f in r){let u=Sp(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){let l=[];for(let M=0;M<o[f].length;++M)l.push(o[f][M][d]);let p=Sp(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}}return c}function Sp(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let f=n[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new sn(o,e,i),c=0;for(let h=0;h<n.length;++h){let f=n[h];if(f.isInterleavedBufferAttribute){let u=c/e;for(let d=0,l=f.count;d<l;d++)for(let p=0;p<e;p++){let M=f.getComponent(d,p);a.setComponent(d+u,p,M)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}function wp(n){let t=new Qt(8.21,4.95,180,120),e=t.attributes.position,i=t.attributes.uv;for(let s=0;s<e.count;s++){let r=Math.abs(i.getX(s)*720-360),o=(1-i.getY(s))*480,a=0;if(n){let c=Math.hypot(r,Math.min(o-172,0));c<110&&(a=-.09),c>=110&&c<145&&(a=.14),r>=102&&r<=152&&(o>=162&&o<=178||o>=429)&&(a=.19),r>238&&r<337&&o>=253&&o<=267&&(a=.15),r>175&&r<225&&o>121&&o<180&&(a=.2);let h=Math.abs(r-192)/40;h<1&&o>368&&(a=.37*Math.sqrt(1-h*h))}else for(let c of[0,230]){let h=Math.abs(r-c);h<65&&o>357&&o<375&&(a=.22),o>175&&o<357&&((c&&r>176&&r<288||!c&&h<55)&&(a=-.07),(c&&r>243&&r<288||!c&&h>55&&h<90)&&(a=.14))}e.setZ(s,a)}return t.computeVertexNormals(),t}function Tp(n){let t=n===1,e=t?[[.117,0],[.138,.02],[.131,.037],[.19,.115],[.202,.205],[.185,.265],[.146,.29],[.159,.329],[.124,.332],[.117,.29],[0,.28]]:[[.143,0],[.172,.026],[.17,.056],[.253,.166],[.26,.277],[.183,.376],[.202,.405],[.145,.411],[.133,.337],[0,.327]],i=new In(e.map(p=>new It(...p)),28),s=i.attributes.position,r=i.attributes.uv,o=t?.329:.405;for(let p=0;p<s.count;p++)r.setY(p,Math.min(1,s.getY(p)/o));let a=[];for(let[p,M,m,x]of[[o,t?.154:.194,.012,n===2?2443128:14055491],[o-.025,t?.15:.188,.005,16036704],[.025,t?.137:.17,.009,n===2?2312077:12082226]])a.push(_s(new ae(M,m,6,28).rotateX(Math.PI/2).translate(0,p,0),x));let c=new se(t?.115:.14,.11,.016,24).translate(0,o-.036,0);a.push(_s(c,4796204));let h=[];for(let p=0;p<4;p++){let M=new Qt(t?.78:.89,t?.526:.53,8,5),m=M.attributes.position;for(let x=0;x<m.count;x++){let y=m.getX(x),b=m.getY(x);m.setZ(x,.27-y*y*.94-b*b*1.41)}M.rotateY(p*Math.PI/2+.21).translate(0,t?.738:.608,0),h.push(M)}h.push(new Qt(.68,.57).rotateX(-Math.PI/2).translate(0,t?.79:.666,0));let f=gi(a),u=f.attributes.uv;for(let p=0;p<u.count;p++)u.setXY(p,(1272+u.getX(p)*21)/1536,1-(300+u.getY(p)*13)/1024);let d=[f],l;if(t){let p=new ci(new ei([[0,.267,0],[.007,.37,-.009],[-.025,.443,-.006],[-.016,.527,.004],[0,.58,.009]].map(y=>new W(...y))),14,.029,10),M=new se(.014,.027,.24,9).rotateZ(-.68).translate(.071,.481,0),m=new se(.01,.021,.205,8).rotateZ(.82).translate(-.094,.505,.01);for(let y of[p,M,m]){let b=y.attributes.uv;for(let v=0;v<b.count;v++){let S=b.getX(v),_=b.getY(v),w=y===p?_:S,g=y===p?S:_;b.setXY(v,(752+w*14)/1536,1-(277+g*42)/1024)}d.push(_s(y,16774351))}let x=[];for(let y=0;y<5;y++){let b=new Qt(.168,.151).rotateX(-.42);b.translate(0,.339,.147).rotateY(y*1.256),x.push(b)}l=gi(x)}return{pot:i,trim:gi(d),crown:gi(h),sprouts:l}}function Ap(n,t){let e=document.createElement("canvas"),i=e.width=160,s=e.height=320,r=e.getContext("2d");r.drawImage(n,0,0,i,s);let o=r.getImageData(0,0,i,s).data,a=(d,l)=>d<i&&l<s&&o[(d+l*i)*4+3]>110,c=[],h=.66/i;function f(d,l,p,M){c.push(d,l,0,p,M,0,p,M,-t,d,l,0,p,M,-t,d,l,-t)}for(let d=0;d<=s;d++)for(let l=0;l<=i;l++){let p=l*h-.33,M=.66-d*h,m=a(l,d);m!==(l>0&&a(l-1,d))&&f(p,M,p,M-h),m!==(d>0&&a(l,d-1))&&f(p,M,p+h,M)}let u=new an;return u.setAttribute("position",new we(c,3)),u.computeVertexNormals(),u}function va(n,t=0){let{position:e,normal:i,uv:s}=n.attributes;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),c=e.getZ(r),h=Math.abs(i.getZ(r))>.72;s.setXY(r,(h?o:c)/1.17+t,(h?a:a*i.getX(r)-o*i.getY(r))/1.17+.35*t)}return n}function _s(n,t){let{position:e}=n.attributes,i=new Float32Array(e.count*3),s=new oe(t);for(let r=0;r<e.count;r++)s.toArray(i,r*3);return n.setAttribute("color",new sn(i,3)),n}function Ep(){let n=[];function i(h,f,u,d,l,p=6){let M=new se(h,f,u,p).translate(0,d,0);n.push(_s(M,l))}i(.042,.165,.087,.213,2437697),i(.162,.164,.022,.16,16168540),i(.158,.145,.017,.14,2437697),i(.112,.132,.016,-.137,16168540),i(.132,.082,.052,-.17,2437697),i(.065,.041,.038,-.21,16168540);for(let[h,f,u]of[[.262,.033,16168540],[.288,.022,2437697],[-.239,.031,2437697],[-.266,.015,16168540]])n.push(_s(new ke(f,12,8).translate(0,h,0),u));for(let h=0;h<6;h++){let f=h*Math.PI/3,u=new se(.012,.009,.28,7).rotateX(.14).translate(0,0,.126).rotateY(f);n.push(_s(u,2437697)),n.push(_s(new ke(.016,8,5).translate(0,.16,.167).rotateY(f),16168540))}for(let h of[[[0,.284],[.024,.36],[.134,.37],[.296,.24],[.312,.21]],[[.312,-.285],[.312,.32]],[[.315,.19],[.241,.035],[.187,.019],[.16,.072],[.193,.097],[.202,.076]],[[.31,.13],[.298,-.123],[.197,-.25],[.09,-.233],[.078,-.181],[.106,-.175]]]){let f=new ei(h.map(([u,d])=>new W(0,d,-u)));n.push(_s(new ci(f,22,.012,6,!1),2437697))}let s=new se(.143,.104,.27,6,1,!0),r=s.attributes.uv;for(let h=0;h<r.count;h++)r.setX(h,6*r.getX(h));let o=document.createElement("canvas");o.width=64,o.height=128;let a=o.getContext("2d"),c=a.createRadialGradient(31,72,3,31,67,75);for(let[h,f]of[[0,"#fffde6"],[.17,"#fff0b3"],[.43,"#ffd679"],[.72,"#ee933b"],[1,"#853c20"]])c.addColorStop(h,f);return a.fillStyle=c,a.fillRect(0,0,64,128),a.fillStyle="#fffbea88",a.fillRect(6,11,4,89),a.fillRect(11,14,17,3),a.fillStyle="#84401366",a.fillRect(55,0,9,128),{frame:gi(n),glass:s,panel:o}}function Dd(n){let t=[],e=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296;function i(h,f,u,d,l,p=16777215){let M=h.attributes.uv;for(let m=0;m<M.count;m++)M.setXY(m,(f+M.getX(m)*d)/1254,1-(u+(1-M.getY(m))*l)/1254);return _s(h,p)}let s=new ei([[0,0,0],[.38,-.065,.1],[.83,-.17,.035],[1.29,-.135,.15],[1.73,-.33,.23],[2.02,-.49,.21]].map(h=>new W(...h)));t.push(i(new ci(s,28,.021,7),1025,747,28,22,8409131));let r=new Qt(1,1,2,6),o=r.attributes.position;for(let h=0;h<o.count;h++){let f=o.getX(h),u=o.getY(h)+.5,d=Math.sin(u*Math.PI);o.setXYZ(h,.43*f*d+.06*u*u,-.31*u*u-Math.abs(f)*d*.15,u)}r.computeVertexNormals();let a=new In([[0,-.107],[.018,-.1],[.024,-.085],[.052,-.065],[.07,-.024],[.069,.018],[.055,.049],[.023,.074],[0,.081]].map(h=>new It(...h)),14),c=[16771218,16773070,10078390,16772260,16771682,12049021];for(let h=0;h<24;h++){let f=s.getPoint((h+.4)/24),u=h*2.4,d=new W(.083+.064*e(),.11*Math.cos(u)-.084,.21*Math.sin(u)).add(f),l=new aa(f,d);t.push(i(new ci(l,1,.007,5),1025,747,28,22,9468198));for(let p=0;p<5;p++){let M=.15+e()*.16,m=r.clone().scale(M,M,M);m.rotateZ(e()-.5).rotateX(e()-.54).rotateY(u+1.27*p),m.translate(d.x,d.y,d.z);let x=i(m,109,222,29,76,c[Math.floor(e()*c.length)]),y=x.attributes.color;for(let b=1;b<y.count;b+=3)y.setXYZ(b,y.getX(b)*1.36,y.getY(b)*1.2,y.getZ(b)*1.09);t.push(x)}if(h%6===2)t.push(i(a.clone().rotateZ(e()*.8-.4).translate(d.x,d.y-.069,d.z),319,442,49,65));else if(h%4===0){for(let p=0;p<5;p++){let M=new ke(1,6,4).scale(.016,.034,.009);M.translate(0,.027,0).rotateZ(1.257*p).rotateX(-.67).translate(d.x,d.y,d.z),t.push(i(M,905,701,15,12))}t.push(i(new ke(.014,8,5).translate(d.x,d.y-.009,d.z+.007),330,442,32,34))}}return gi(t)}function Cp(){let n=[];for(let t=0;t<4;t++){let e=t*Math.PI/2;n.push(_s(new Ie(1,.006,.008).translate(0,.018,.511).rotateY(e),16763239));for(let i=-3;i<=4;i++){let s=new ke(i===4?.024:.011,10,6);s.scale(1,.4,1).translate(i*.125,.019,.497).rotateY(e),n.push(_s(s,i===4?16765299:16431441))}}return gi(n)}var qs=Math.PI;async function Rp(n){let t={},e=["lemon","bloom","stone","pavers",...wf,"meridian","vespers","props","shutters","doorway",...Af];return await Promise.all(e.map(async i=>{t[i]=await n(i)})),t}function Pp(n,t,e){let i=new Xs({canvas:n,antialias:!0,alpha:!1});xo(i),i.shadowMap.enabled=!0,i.shadowMap.type=zi;let s=new Ui,r=new un(gp,1672/941,1,100),o=new Ti(16773083,2.5);o.position.set(7,8.5,-5.9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-9,right:9,top:8,bottom:-8,far:38}),o.shadow.bias=-16e-5,o.shadow.radius=1.45,o.shadow.normalBias=.012;let a=new Oi(12504063,16163207,1.59),c=new Ti(16770472,.53);c.position.set(-3,.3,5),s.add(c),s.add(o,a,o.target);let h=new Set,f=D=>(h.add(D),D);function u(D,k){let at=t[D];if(k){let[wt,Gt,zt,re]=k,Vt=document.createElement("canvas");Vt.width=zt,Vt.height=re;let Ht=Vt.getContext("2d");D==="meridian"?(Ht.translate(627-wt,627),Ht.rotate(Math.PI/12),Ht.drawImage(at,-627,-627)):Ht.drawImage(at,wt,Gt,zt,re,0,0,zt,re),at=Vt}let gt=f(new Xn(at));return gt.colorSpace=tn,gt.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),gt.needsUpdate=!0,gt}function d(D,k,at,gt,wt,Gt=s){let zt=new en(f(D),f(k));return zt.position.set(at,gt,wt),Gt.add(zt),zt}function l(D,k={}){return f(new be({map:D,...k}))}function p(D,k=16777215){return f(new Fi({map:D,color:k}))}let M=new Map;function m(D){return M.has(D)||M.set(D,p(null,D)),M.get(D)}let x=Tf(d,u,!0),y=p(u("stone",[631,4,619,618]));y.color.setRGB(1.45,1.83,2.22),y.map.wrapS=y.map.wrapT=xn;let b=p(u("stone",[4,632,618,618]));b.map.wrapS=b.map.wrapT=xn;let{front:v,back:S,edge:_}=pp,w=u("pavers"),g=3.84;w.wrapS=w.wrapT=wi;let T=d(new Qt(1,1),p(w,16775930),0,0,0);T.rotation.x=-qs/2,T.receiveShadow=!0;function A(){let at=X.visible?v:-18,gt=xt.visible?S:22;T.position.set(0/2,0,(at+gt)/2),T.scale.set(36,gt-at,1),w.repeat.set(36/g,(gt-at)/g),w.offset.set(.5+-18/g,(3.3-gt)/g)}let E=u("stone",[629,629,623,623]),R=d(new Qt(.962,.962),p(E),vn.x,.009,vn.z);R.rotation.x=-qs/2,R.receiveShadow=!0,R.material.emissiveMap=E;let F=new Ie,B=new Map;function N(D,k,at,gt,wt,Gt,zt){if(D===y||D===b){let Vt=[wt,Gt,zt,Math.floor(5*Math.abs(Math.sin(k+at)))].join("/");B.has(Vt)||B.set(Vt,va(new Ie(wt,Gt,zt),k+at));let Ht=d(B.get(Vt),D,k,at,gt);return Ht.receiveShadow=Ht.castShadow=!0,Ht}let re=d(F,typeof D=="number"?m(D):D,k,at,gt);return re.scale.set(wt,Gt,zt),re.receiveShadow=re.castShadow=!0,re}let z=11035944,O=16760651,V=p(E);V.emissive.setRGB(.055,.025,.008);for(let D of[-1,1])N(z,vn.x+D*.5,.009,vn.z,.04,.018,1.04),N(z,vn.x,.009,vn.z+D*.5,.99,.018,.04);let nt=new jn({vertexColors:!0,shininess:23,specular:11769711}),ut=d(Cp(),nt,vn.x,0,vn.z);ut.receiveShadow=!0;let lt=3.32,Et=s.children.length;function ot(D){let k=(zt,re,Vt)=>[D+re*Math.cos(zt),2.65+Vt*Math.sin(zt)],at=new yn;at.moveTo(D-3.32,2.62);for(let zt=48;zt>=0;zt--)at.lineTo(...k(zt*qs/48,3.1,1.36));at.lineTo(D+3.32,2.62),at.lineTo(D+3.32,6.8),at.lineTo(D-3.32,6.8);let gt=d(va(new zn(at,{depth:.4,bevelEnabled:!1})),b,0,0,v-.2);gt.receiveShadow=!0;let wt=[];for(let zt=0;zt<23;zt++){let re=qs*(zt+.025)/23,Vt=qs*(zt+.975)/23,Ht=new yn;Ht.moveTo(...k(re,3.09,1.34)),Ht.lineTo(...k(Vt,3.09,1.34));let pe=zt===11?1.75:1.64;Ht.lineTo(...k(Vt,3.32,pe)),Ht.lineTo(...k(re,3.32,pe));let De=new zn(Ht,{depth:.53,bevelThickness:.006,bevelSize:.005,bevelSegments:1});wt.push(va(De,.271*zt))}let Gt=d(gi(wt),y,0,0,v-.26);Gt.receiveShadow=!0}for(let D of[-6.64,0,6.64])ot(D);for(let D of[-1,1])N(b,D*14,3.4,v,8.16,6.8,.4),N(y,D*9.91,1.38,v,.46,2.76,.48);let pt=new In([[.085,.027],[.085,.054],[.068,.056],[.059,.077],[.052,.11],[.064,.142],[.094,.19],[.105,.225],[.104,.249],[.095,.278],[.058,.339],[.039,.382],[.037,.413],[.046,.438],[.062,.447],[.062,.466]].map(([D,k])=>new It(D,k)),12),j=gi([pt,va(new Ie(.17,.034,.17).translate(0,.017,0)),va(new Ie(.14,.039,.14).translate(0,.48,0))]),Y=f(new ks(f(j),y,51)),ht=0;for(let D of[-6.64,0,6.64]){N(b,D,.11,v,6.64,.22,.36),N(y,D,.23,v,6.64,.1,.43),N(y,D,.851,v,6.64,.078,.405),N(y,D,.795,v,6.64,.041,.339);for(let k=-8;k<=8;k++)Y.setMatrixAt(ht++,new Ee().makeTranslation(D+k*.359,.275,v))}s.add(Y),Y.castShadow=Y.receiveShadow=!0;let $=[],_t=Ep(),mt=f(new On(_t.panel));mt.colorSpace=tn,mt.wrapS=wi;let kt=l(mt);function Jt(D,k,at){let gt=d(_t.frame,nt,D,k,at);gt.castShadow=gt.receiveShadow=!0,$.push({glass:d(_t.glass,kt,D,k,at)})}function Ut(D,k){let{x:at,y:gt,z:wt}=D.position,Gt=new cr(16751932,0,4.7,1.42);Gt.position.set(at,gt,k?S+v-wt-.25:wt+.25),s.add(Gt);let zt=G(1.23,k?xt:X);return zt.position.set(at,gt,wt+.168),{halo:zt,warmth:Gt}}for(let D of[-1,1]){let k=D*lt;for(let gt=0;gt<8;gt++)N(y,k,.18+gt*.335,v,.512,.332,.53);for(let[gt,wt,Gt]of[[.22,.72,.44],[.49,.79,.095],[.59,.62,.11],[2.43,.59,.12],[2.56,.69,.16],[2.68,.82,.09]])N(y,k,gt,v,wt,Gt,wt);Jt(k,1.895,v+.571);let at=d(new Qt(.36,.36),V,k,1.16,v+.268);at.rotation.z=qs/4,at.receiveShadow=!0}for(let D of[y,b]){let k=s.children.slice(Et).filter(wt=>wt.material===D&&wt.castShadow&&!wt.isInstancedMesh),at=k.map(wt=>wt.geometry.clone().translate(wt.position.x,wt.position.y,wt.position.z));s.remove(...k);let gt=d(gi(at),D,0,0,0);gt.castShadow=gt.receiveShadow=!0}let xt=new Ye,X=new Ye;xt.position.z=S+v,xt.rotation.y=qs;for(let D of s.children.slice(Et)){if(D.isLight)continue;let k=D.clone();k.isInstancedMesh&&f(k),xt.add(k),X.add(D)}s.add(xt,X);let P=[],J=u("stone",[4,632,618,618]);J.wrapT=J.wrapS=wi,J.repeat.y=1.24;for(let D of[-1,1]){let k=D*_,at=d(wp(D<0),l(u(D<0?"doorway":"shutters")),k,2.475,(v+S)/2),gt=new Ye;s.add(gt),gt.position.set(k,0,(v+S)/2),gt.rotation.y=at.rotation.y=-D*qs/2,at.userData.trim=gt,d(new Qt(8.21,6.84),p(J),0,3.42,-.112,gt);let wt=[];at.userData.wings=wt;for(let Gt of[-1,1]){let zt=new Ye;gt.add(zt),d(new Qt(16,6.84),p(J),Gt*12.1,3.42,-.112,zt);for(let[re,Vt,Ht,pe]of[[2.57,.41,5.2,.38],[.165,.56,.33,.47],[.41,.49,.16,.44],[2.59,.46,.084,.41]])zt.add(N(y,Gt*4.13,re,-.038,Vt,Ht,pe));zt.add(N(y,Gt*12.1,.11,-.01,16,.22,.21)),wt.push({wing:zt,arcade:Gt===D?xt:X})}P.push(at),at.userData.sill=D>0?N(y,k-.03,.11,2.75,.16,.22,8):N(y,k+.19,.05,2.75,.4,.1,2.93)}let tt=f(new Qt),Mt=[];function Q(D,k,at,gt,wt,Gt,zt=!1){let re=zt?p(D):l(D);re.alphaTest=.43,re.side=ye;let Vt=d(tt,re,k,at,gt);return Vt.scale.set(wt,Gt,1),Vt.castShadow=!0,Vt.receiveShadow=zt,zt||Mt.push(re),Vt}function yt(){let D=document.createElement("canvas");D.width=D.height=128;let k=D.getContext("2d"),at=k.createRadialGradient(64,64,0,64,64,64);return at.addColorStop(0,"#fff"),at.addColorStop(.36,"#ffffff99"),at.addColorStop(1,"#ffffff00"),k.fillStyle=at,k.fillRect(0,0,128,128),f(new On(D))}let Lt=yt();function G(D,k=s){let at=new Fr(f(new or({map:Lt,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:mi})));return at.scale.set(D,D,1),k.add(at),at}function Wt(D,k,at,gt){let wt=d(tt,l(Lt,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),D,.027,k);return wt.rotation.x=-qs/2,wt.scale.set(at,gt,1),wt}let Nt=$.flatMap(({glass:D})=>[Ut(D,!1),Ut(D,!0)]),I=[[0,70,618,500],[625,0,629,617],[625,628,629,626]].map(D=>u("bloom",D)),C=f(new Qt(1,1,9,6)),K=C.attributes.position;for(let D=0;D<K.count;D++)K.setZ(D,.16-.43*K.getX(D)**2-.14*K.getY(D));C.computeVertexNormals();let rt=[],dt=[0,1,2].map(Tp),Yt=[[258,344,106,111],[734,380,104,92],[1217,293,133,154]].map(D=>{let k=u("lemon",D);return k.wrapS=xn,k.repeat.x=4,k}),$t=[u("bloom",[0,630,619,624]),u("lemon",[516,2,503,266]),u("lemon",[1043,16,477,249])],Tt=u("lemon"),Rt=u("lemon",[627,304,119,100]);function Xt(D,k,at,gt){let{pot:wt,crown:Gt,trim:zt,sprouts:re}=dt[D],Vt=d(wt,p(Yt[D]),k,.008,at),Ht=d(zt,new Fi({vertexColors:!0,map:Tt}),k,.008,at),pe=d(Gt,l($t[D],{alphaTest:.37,side:ye}),k,0,at);Mt.push(pe.material),pe.rotation.y=k*1.7+at;let De=[Vt,pe,Ht];if(re){let Re=d(re,l(Rt,{alphaTest:.4,side:ye}),k,.008,at);Mt.push(Re.material),De.push(Re)}for(let Re of De)Re.scale.setScalar(gt),Re.material.transparent=!0,Re.castShadow=!0;Vt.material.color.setRGB(1.34,1.25,1.18),Vt.rotation.y=k*.83+at,Vt.receiveShadow=Ht.receiveShadow=!0,rt.push({body:Vt,pieces:De,w:gt,base:Wt(k,at,gt*1.12,gt*1.05)})}let le=new Ye;s.add(le);let H=(D,k)=>(k<0?X:le).add(D);function st(D){let k=l(D.material.map,{alphaTest:.43,side:ye,colorWrite:!1,depthWrite:!1}),at=d(tt,k,0,0,0);return at.scale.copy(D.scale),at.position.copy(D.position),at.rotation.y=Math.atan2(o.position.x,-o.position.z)*-1,at.castShadow=!0,D.castShadow=!1,at}function ft(D,k,at,gt,wt,Gt=0,zt=!1){let re=I[D-3],Vt=wt*re.image.height/re.image.width,Ht=Q(re,k,at+Vt/2,gt,wt,Vt);return Ht.geometry=C,Ht.scale.z=wt,Ht.rotation.y=Gt,zt&&(Ht.scale.x=-wt),(gt<v+.79||gt>S-.79)&&H(Ht,gt),Ht}let Pt=p(Yt[0],16435608);function Zt(D,k){H(N(Pt,D,.956,k,.717,.146,.312),k),H(N(14513480,D,1.03,k,.76,.04,.358),k),H(N(9782060,D,.898,k,.729,.028,.32),k);let at=k===S?Math.PI:0,gt=d(dt[0].crown,l($t[0],{alphaTest:.4,side:ye}),D,.812,k);H(gt,k),gt.scale.set(.767,.468,.47),gt.rotation.y=at,Mt.push(gt.material)}for(let D of[-1,1]){Xt(1,D*4.35,-.51,2.22-.125*D),Xt(D===1?0:2,D*3.41,-.27,.97),Xt(D===1?2:0,D*5.11,-.21,.76),ft(4,D*3.32,2.26+.025*D,v+.47,1.86+.14*D,D*.08,D<0),ft(5,D*4.52,2.6,v+.1,1.57,D*.14),ft(4,D*4.6,.44,v+.04,1.21),ft(3,D*4.68,2.46,1.25,3.3,-D*.54,D>0),Xt(1,D*4.31,6.03,1.85+.21*D),Xt(0,D*3.5,5.91,.9),Xt(2,D*5.73,5.87,1.21),ft(5,D*3.32,2.09,S-.42,2.21,0,D===1),ft(4,D*4.96,2.25,S-.61,2.77,0,D===-1),ft(3,D*2.38,2.79,5.39,2.81,D*.13,D===1);let k=D*2.18;Zt(k,S),ft(D===1?4:5,k,.31,S-.07,1.13,Math.PI)}Xt(1,6.11,3.87,2.11),Xt(0,5.72,3.53,.81),Xt(2,6.23,2.51,1.08),ft(3,-2.46,2.74,.78,2.93,.13),ft(4,2.8,2.55,.58,2.33,-.4),ft(5,1.63,3.12,-.44,1.4);for(let D of[-1.84,1.96])Zt(D,v);ft(4,-1.84,.29,v+.18,1.12,.23),ft(5,1.96,.28,v+.22,1.14,-.15),Xt(0,-2.7,-.23,.63),Xt(2,-5.88,-.23,1.12),Xt(0,5.65,1.35,1.24);let Z=p(u("bloom"));Z.vertexColors=!0,Z.side=ye,Z.color.setRGB(1.72,1.65,1.55);let Ot=[Dd(718),Dd(2003)];for(let[D,k,at,gt,wt,Gt,zt]of[[-4.56,3.42,-.7,.88,-.26,-.06,0],[4.54,3.58,-.56,.84,3.29,.12,1],[5.26,3.94,1.92,1.13,2.49,.03,0],[3.46,4.39,.78,1.06,-.28,-.025,1],[-3.2,3.78,5.92,.97,.13,.01,1],[3.84,3.91,5.73,.87,3.04,-.09,0],[6.35,4.11,2.32,.97,-1.45,.04,0],[-5.74,3.88,1.45,.87,.68,-.19,1]]){let re=d(Ot[zt],Z,D,k,at);re.rotation.set(0,wt,Gt,"YXZ"),re.scale.setScalar(gt),re.castShadow=re.receiveShadow=!0}let vt=[];function Dt(D,k,at){let gt=new Ye;s.add(gt),gt.position.set(D.x,D.y,D.z),gt.scale.setScalar(at),gt.rotation.y=.095;let wt=Q(u("meridian",[k?0:626,0,628,1254]),0,0,0,.66,1.32);gt.add(wt),wt.position.x=k?-.329:.329;let Gt=.049,zt=wt.clone();zt.position.z=-Gt,gt.add(zt);let re=f(new jn({color:14061616,shininess:34,specular:16765049,side:ye}));d(Ap(wt.material.map.image,Gt),re,wt.position.x,0,0,gt);let Vt=k?-.185:.185,Ht=p(null,z),pe=f(new jn({color:O,specular:16769679,shininess:23}));d(new se(.008,.008,3.6,8),Ht,Vt,2.13,-.015,gt);let De=[];for(let Oe=0;Oe<7;Oe++){let he=new ae(.018,.005,6,12);De.push(he.scale(1,1.65,1).translate(Vt,.616+Oe*.063,-.015))}for(let Oe=0;Oe<4;Oe++)De.push(new ke(.021,12,8).translate(Vt,.58+Oe*.126,-.015));d(gi(De),pe,0,0,0,gt);let Re=[Ht,pe,re,wt.material];for(let Oe of Re)Oe.transparent=!0;let Ne=G(1.3,gt);Ne.position.set(Vt,0,.016),vt.push({group:gt,face:wt,halo:Ne,finishes:Re})}Dt(ys,!1,1),Dt(Pd,!0,Sf);let Ft=G(.68);Ft.position.set(ys.x,ys.y,ys.z+.024);let Ct=u("props",[1200,510,270,328]),Kt=Q(Ct,kn.x,.244,kn.z,.448,.54);Wt(kn.x,kn.z,.49,.27);let te=d(tt,l(u("vespers")),kn.x-.11,.023,kn.z+.077);te.scale.set(.33,.22,1),te.rotation.set(-qs/2,0,.33);let ge=_a(u),Te=Q(Ct,0,0,0,1,1),Mn=st(Te),q=Wt(0,0,.64,.32),bt=G(.42),Bt=f(new ks(f(new ho(1,0)),m(16777215),61)),ce=new Un;ce.scale.set(.037,.009,.019),s.add(Bt);let Ce=Array.from({length:61},(D,k)=>{let at=Math.sin(k*76.43)*5,gt=1.92+2.12*Math.cos(k*11.2);return Bt.setColorAt(k,new oe([14291274,16735867,16772044,15612010][k%4])),ce.position.set(at,.017,gt),ce.rotation.y=k,ce.updateMatrix(),Bt.setMatrixAt(k,ce.matrix),{x:at,z:gt}}).slice(0,17),We=Array.from({length:44},(D,k)=>{let at=G(.12+.09*Math.sin(k));return at.position.set(5.54*Math.sin(k*89),1.83+1.65*Math.sin(k*.56),-4.9),at}),Me=new oe(10135515),Xe=new oe(16777215),$e=new oe(12504063),ti=new oe(7900408),Rn=new oe(15971214),ui=new oe(8741804),Pn=new oe(16769716),Co=new oe(10796799),Sr=new oe(16775930),Qr=new oe(13032703),Xi=new oe,Ts=new W,wr=new lr,Ro=new Si(new W(0,1,0),0);function Po(D,k){wr.setFromCamera({x:D,y:k},r);let at=wr.intersectObjects([Kt,...vt.map(Gt=>Gt.face)],!1).find(Gt=>Gt.object.visible&&Gt.object.parent.visible);if(at)return at.object===Kt?"cat":"sun";let gt=wr.intersectObject(P[0],!1)[0]?.point;if(P[0].visible&&gt&&Math.abs(gt.z-2.75)<1.4&&gt.y<3.75&&gt.project(r).z>=-1)return"door";let wt=wr.ray.intersectPlane(Ro,Ts);return!wt||wt.z<-1.45||wt.z>S||Math.abs(wt.x)>7?null:Math.hypot(wt.x-kn.x,wt.z-kn.z)<.51?"cat":Math.abs(wt.x-vn.x)<.61&&Math.abs(wt.z-vn.z)<.61?"tile":{x:wt.x,z:wt.z}}function L(D,k,at){return Ts.set(D,k,at).project(r),{x:(Ts.x+1)*50,y:(1-Ts.y)*50,visible:Ts.z>=-1&&Ts.z<=1}}function et(D){xo(i);let k=e?0:D.time,at=D.dusk,gt=Rd(D);X.visible=gt.z>v+.4,le.visible=xt.visible=gt.z<S-.4,A();for(let Vt of P){Vt.visible=Vt.userData.sill.visible=Vt.userData.trim.visible=Math.sign(Vt.position.x)*gt.x<_-.22;for(let{wing:Ht,arcade:pe}of Vt.userData.wings)Ht.visible=!pe.visible}r.position.set(gt.x,gt.y,gt.z),r.rotation.set(-mp,D.yaw,0,"YXZ"),r.updateMatrixWorld(),x.material.uniforms.time.value=k,x.material.uniforms.dusk.value=at,a.color.lerpColors($e,ti,at),a.intensity=1.58-.42*at,a.groundColor.lerpColors(Rn,ui,at),c.intensity=.48*(1-at),o.color.lerpColors(Pn,Co,at),o.intensity=3.21-2.47*at,T.material.color.lerpColors(Sr,Qr,at),Xi.lerpColors(Xe,Me,at);for(let Vt of Mt)Vt.color.copy(Xi);Te.material.color.setRGB(1-.34*at,1-.43*at,1-.29*at),kt.color.setRGB(.83+.24*at,.68+.39*at,.55+.42*at);for(let Vt of P)Vt.material.color.copy(Xi);let wt=Math.hypot(gt.x-D.x,gt.z-D.z),Gt=(gt.x-D.x)/wt,zt=(gt.z-D.z)/wt;for(let{body:Vt,pieces:Ht,w:pe,base:De}of rt){let Re=Vt.position.x-D.x,Ne=Vt.position.z-D.z,Oe=-(Re*Gt+Ne*zt),he=Math.abs(Re*zt-Ne*Gt),Jn=An.smoothstep(he,pe*.21+.08,pe*.39+.21),Le=An.smoothstep(-Oe*gt.y/wt,pe*.76,pe),Gn=Math.max(An.smoothstep(Oe,-.36,.08),Jn,Le);for(let bi of Ht)bi.material.opacity=Gn;De.material.opacity=.48*Gn}let re=vt[1].group;re.position.copy(D.won?ys:Pd),re.scale.setScalar(D.won?1:Sf);for(let{group:Vt,face:Ht,halo:pe,finishes:De}of vt){let Re=Vt.position.x-D.x,Ne=Vt.position.z-D.z,Oe=Re*Gt+Ne*zt,he=Math.abs(Re*zt-Ne*Gt),Le=Math.max(1-An.smoothstep(Oe,.28,1.49),An.smoothstep(he,.6,1.35))*An.smoothstep(wt-Oe,1.8,3.25);Vt.visible=Le>0;for(let Gn of De)Gn.opacity=Le;Ht.material.alphaTest=.43*Le,Ht.material.color.setRGB(1,.97,.91),pe.material.opacity=(D.flare*.48+.1*at)*Le}Ft.visible=vt[0].group.visible,Ft.material.opacity=D.flare,R.material.emissive.setRGB(.49,.42,.32).multiplyScalar(D.centered?.78:.58+.15*Math.sin(k*2.6));for(let Vt of Nt)Vt.warmth.intensity=.22+at*2.87,Vt.halo.material.opacity=.07+at*.44;Ce.forEach(({x:Vt,z:Ht},pe)=>{let De=(k*.113+pe*.37)%1;ce.position.set(Vt-De+.28*Math.sin(pe+k*2),3.92*(1-De),Ht+.3*Math.sin(pe+k*1.1)),ce.rotation.set(k*2+pe,pe+k*1.6,k*2),ce.updateMatrix(),Bt.setMatrixAt(pe,ce.matrix)}),Bt.instanceMatrix.needsUpdate=!0,We.forEach((Vt,Ht)=>{Vt.material.opacity=at*Math.max(0,Math.sin(k*1.5+Ht*33))*.77}),D.stroke=Math.round(1+Math.sin(k*7.2)),ge(Te,D,0,D.yaw,D.pet),ge(Mn,D,0,Mn.rotation.y,D.pet),q.position.set(D.x,.03,D.z),Kt.rotation.y=D.yaw,Kt.scale.x=(D.x-kn.x)*Math.cos(D.yaw)-(D.z-kn.z)*Math.sin(D.yaw)>0?-.448:.448,te.visible=D.won&&!D.found,bt.position.set(kn.x-.135,.101+.031*Math.sin(2.2*k),kn.z+.092),bt.material.opacity=D.won&&!D.found?at*(.7+.25*Math.sin(4*k)):0,i.render(s,r)}function St(){for(let D of h)D.dispose();o.dispose(),i.dispose(),i.forceContextLoss()}return{pick:Po,project:L,draw:et,dispose:St}}var g_=["arrowleft","arrowright","arrowup","arrowdown","w","a","s","d","q","e"],Ip=matchMedia("(prefers-reduced-motion: reduce)").matches,Ud;function Lp({image:n,picture:t,sound:e,panel:i,button:s,exit:r,keys:o,story:a=!1,foundCard:c,resume:h,save:f}){let u,d,l,p,M,m,x,y=!1,b=!1,v=!1,S=Q=>document.getElementById(Q);function _(){u={...dp(),time:0,distance:0,walking:!1,centered:!1,pet:!1,dusk:0,flare:0,sky:0,won:!1,found:!1,read:!1},l=p=m=null,x="",M=0,v=!1,o.clear()}if(_(),h){let{x:Q,z:yt,heading:Lt,yaw:G,won:Wt,found:Nt}=h;Object.assign(u,bf(Q,yt),{yaw:dn(G),heading:dn(Lt),won:Wt,found:Nt,sky:+Wt,dusk:+Wt}),u.centered=Oc(u)}function w(){let{x:Q,z:yt,yaw:Lt,heading:G,won:Wt,found:Nt}=u;return{x:Q,z:yt,yaw:Lt,heading:G,won:Wt,found:Nt,inside:!b}}function g(){y||(y=!0,e.start(!1),e.coast(.9),e.water(0),e.song(u.sky?"nocturne":"terrace",.63,.25))}function T(Q,yt=4){x=Q,M=u.time+yt}function A(Q,yt){u.pet=!1,l=Q,m=yt,o.clear()}function E(){if(g(),u.centered){V();return}A(vn,"tile")}function R(){g(),A(Ld(u.yaw),"cat")}function F(){g(),A(Cd,"door")}function B(){u.heading=-Math.PI/2;for(let Q=0;Q<3;Q++)e.note(0,Q*.24,.42);for(let Q=0;Q<3;Q++)e.note(3,1.42+Q*.24,.24);T("Three little knocks. Three more from inside.",3.8)}function N(Q){u.pet=!0,u.petSide=Q,u.heading=go(u,kn),u.petUntil=u.time+1.7,e.purr(),u.won&&!u.found?(u.found=!0,f?.(),M=0,e.note(4,.5,.41),e.note(2,.91,.38)):T(u.won?"She purrs in time with the waves.":"She\u2019s watching those two pieces of brass.",3.2)}function z(){u.won=!0,u.sky=1,u.flare=1,f?.(),o.clear(),p=null,e.fade(.55),[0,1,2].forEach((Q,yt)=>e.note(Q,yt*.34,.6)),e.song("nocturne",.69,1.43),T("The lighthouse is lit. Something glitters by the cat\u2019s paw.",5)}function O(Q){if(!Q)return;m==="cat"&&(l=Ld(dn(u.yaw+Q))),u.pet=!1;let yt=_p(u,Q,u.won);u.yaw=yt.yaw,yt.rang?z():u.centered&&!u.won&&(M=0)}function V(){if(g(),u.found){ut();return}if(u.won){R();return}if(!u.centered&&S("onLemon").hidden){E();return}if(!u.centered){T("Look for the yellow lemon on a blue tile. Click it to walk there.",6);return}T("Stay on the tile. Turn "+(dn(fr-u.yaw)>0?"left":"right")+" until the two halves touch.",6)}function nt(){if(u.won&&!u.found){R();return}if(u.found){u.sky=1-u.sky,e.note(u.sky?2:0,0,.65),e.song(u.sky?"nocturne":"terrace",.62,.8),M=0;return}if(!u.centered){T("Two halves of a sun. The lemon tile marks the spot to stand.",5);return}V()}function ut(){u.read||c?.(),v=!0,u.read=!0,p=null,e.page(),o.clear(),S("arcadePage").hidden=!1,S("arcadeView").inert=!0,S("foldCard").focus({preventScroll:!0})}function lt(){if(v=!1,M=0,a){ot();return}S("arcadePage").hidden=!0,S("arcadeView").inert=!1,Mt.focus({preventScroll:!0})}function Et(){if(v){lt();return}g(),Jt[Id(u)]()}function ot(){if(v){lt();return}b=!0,f?.(),d?.dispose(),o.clear(),y&&e.fade(.66),r()}function pt(Q){return Q==="escape"?(ot(),!0):!d&&!v?!0:Q==="f"||Q===" "||Q==="enter"?(Et(),!0):v?!0:g_.includes(Q)?(g(),document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),o.add(Q),Q==="q"||Q==="e"?O((Q==="q"?1:-1)*.07):(l=m=null,u.pet=!1,M=0),!0):!1}function j(Q){let yt=Mt.getBoundingClientRect();return d.pick((Q.clientX-yt.left)/yt.width*2-1,1-(Q.clientY-yt.top)/yt.height*2)}function Y(Q){Q==="tile"?E():Q==="cat"?R():Q==="sun"?nt():Q==="door"?F():Q?A(bf(Q.x,Q.z)):V()}function ht(Q){let yt=(I,C)=>+o.has(I)-o.has(C),Lt=yt("d","a")+yt("arrowright","arrowleft"),G=yt("w","s")+yt("arrowup","arrowdown"),Wt=Q*2.57,Nt;if(Lt||G){u.heading=Math.atan2(Lt,G)-u.yaw;let I=xp(u,Lt,G,Wt);!u.won&&!u.centered&&Ys(vn,I)<.205&&Ys(vn,I)<Ys(vn,u)?(o.clear(),l=vn):Nt=I}if(l&&(Nt=vp(u,l,Wt)),u.walking=Nt&&Ys(u,Nt)>1e-5,u.walking){let I=Math.floor(u.distance/.476);u.distance+=Ys(u,Nt),Math.floor(u.distance/.476)!==I&&e.step(!1),u.heading=go(u,Nt),u.x=Nt.x,u.z=Nt.z}Nt?.arrived&&(l=null,u.walking=!1,m==="cat"&&N(Nt.side),m==="door"&&B(),m=null),!u.walking&&!u.centered&&Oc(u)&&!u.won&&(u.x=vn.x,u.z=vn.z,e.note(0,0,.47),M=0,u.heading=go(u,ys),Math.abs(dn(u.yaw-fr))<.046&&(u.yaw=fr,z())),u.centered=!u.walking&&Oc(u),O(Q*yt("q","e")*1.68),u.pet&&u.time>=u.petUntil&&(u.pet=!1)}function $(Q,yt){let Lt=S(Q);Lt.style.left=yt.x+"%",Lt.style.top=yt.y+"%",Lt.hidden=!yt.visible||yt.x<3||yt.x>97||yt.y<7||yt.y>92}function _t(Q,yt){S(Q).textContent!==yt&&(S(Q).textContent=yt)}function mt(){d.draw(u);let Q=u.won&&!u.found;S("onKitten").setAttribute("aria-label",Q?"Check her paw":"Pet the cat");let yt=u.found?"The cat\u2019s postcard":Q?"Look under the cat\u2019s paw":u.centered?"Make the sun whole":"Stand on the lemon tile";_t("arcadeGoal",yt);let Lt=Id(u),G={print:"Read the postcard",sun:u.found?u.sky?"Bring back daylight":"Bring back moonlight":"Study the sun",kitty:Q?"Check her paw":"Pet the cat",tile:"Walk to the tile",door:"Knock on the door"},Wt="WASD or arrows to walk  \xB7  Q/E or drag to turn";u.found&&!u.read?Wt="A postcard under her paw!":u.centered&&!u.won&&(Wt=Math.abs(dn(fr-u.yaw))>1.35?"Turn back toward Mirella Bay":"Turn until the halves meet"),_t("arcadeHint",u.time<M?x:Wt),_t("arcadeVerb",G[Lt]),S("tinyPrint").hidden=Lt!=="print",S("arcadeUse").classList.toggle("discovery",u.found&&!u.read);let Nt=d.project(vn.x,.11,vn.z);!u.centered&&!u.won?$("onLemon",Nt):S("onLemon").hidden=!0;let I=d.project(kn.x,.69,kn.z),C=d.project(u.x,1.51,u.z),K=Math.abs(I.x-C.x)<4.4&&I.y>=C.y,rt=!S("onLemon").hidden&&Math.hypot(I.x-Nt.x,I.y-Nt.y)<4.2;!u.pet&&!u.found&&!rt&&!K?$("onKitten",I):S("onKitten").hidden=!0,S("onKitten").classList.toggle("beckon",Q),S("swapSky").hidden=!u.found,_t("swapSky",u.sky?"Daylight":"Moonlight")}function kt(Q){!d||v||(u.time+=Q,ht(Q),u.dusk+=Math.sign(u.sky-u.dusk)*Math.min(Math.abs(u.sky-u.dusk),Q*(Ip?3:.54)),u.flare=Math.max(0,u.flare-Q*.86),mt())}let Jt={tick:kt,key:pt,checkpoint:a?w:null,close:ot,help:V,use:Et,sun:nt,door:F,tile:E,kitty:R,print:ut,fold:lt,sky:nt,left:()=>{g(),O(.196)},right:()=>{g(),O(-.196)},reset:()=>{g(),_(),f?.(),S("arcade").focus({preventScroll:!0}),e.song("terrace",.63),mt()}},Ut=S("turnL").querySelector("svg").outerHTML,xt=s("reset","\u21BB","round",'aria-label="Reset scene" title="Reset scene"')+s("close","\xD7","round",'aria-label="Leave the loggia" title="Leave the loggia"'),X=s("help",S("journal").querySelector("svg").outerHTML+'<span id="arcadeGoal">The Lemon Loggia</span>',"arcadeRibbon",'title="A clue"'),P=s("use",'<img id="tinyPrint" src="'+n("vespers")+'" alt="" hidden><kbd>F</kbd><span id="arcadeVerb"></span>',"arcadeUse",'id="arcadeUse"'),J=s("left",Ut+"<b>Q</b>","arcadeTurn",'id="lookLeft" aria-label="Turn left"')+'<span role="status" id="arcadeHint"></span>'+P+s("right","<b>E</b>"+Ut,"arcadeTurn",'id="lookRight" aria-label="Turn right"'),tt='<div id="arcadePage" class="veil" hidden><article class="paper postcard"><img alt="A black cat beneath the golden sun" src="'+n("vespers")+'"><div><div class="tag">The Lemon Loggia</div><h2>Wish you were here</h2><p>On the back, in Lina\u2019s handwriting</p><p><i>\u201CRosa! I left a parcel on the blue awning in the piazza. Ride the red car\u2019s shadow to the lemon tile. Hold our ticket to the sun. I\u2019ll lend you my moon.\u201D</i></p><div class="actions">'+s("fold",a?"Take it back to the terrace":"Put away","pill",'id="foldCard"')+"</div></div></article></div>";i("loggia",'<div id="arcadeView"><canvas id="arcade" tabindex="-1" aria-label="The Lemon Loggia overlooking Mirella Bay"></canvas><div id="arcadeLoad">Opening the shutters\u2026</div><div id="arcadeUI" hidden>'+X+'<div class="arcadeTools">'+s("sky","Daylight","sunTime",'id="swapSky" hidden')+xt+"</div>"+s("tile","","arcadePoint beckon",'id="onLemon" aria-label="Walk to the lemon tile"')+s("kitty","","arcadePoint",'id="onKitten" aria-label="Pet the cat"')+'<div class="arcadeControls">'+J+"</div></div></div>"+tt,Jt);let Mt=S("arcade");f?.(),h&&g(),Ud||(Ud=Rp(t)),Ud.then(Q=>{b||(d=Pp(Mt,Q,Ip),S("arcadeLoad").hidden=!0,S("arcadeUI").hidden=!1,Mt.onpointerdown=yt=>{yt.isPrimary&&(g(),Mt.setPointerCapture(yt.pointerId),p={x:yt.clientX,y:yt.clientY,moved:!1})},Mt.onpointermove=yt=>{if(!p){let G=j(yt);Mt.style.cursor=typeof G=="string"?"pointer":"grab";return}if(!yt.isPrimary||!p.moved&&Math.hypot(yt.clientX-p.x,yt.clientY-p.y)<5)return;p.moved=!0;let Lt=yt.clientX-p.x;p.x=yt.clientX,O(Lt*3.85/Mt.clientWidth)},Mt.onpointerup=yt=>{p&&!p.moved&&Y(j(yt)),p=null},Mt.onlostpointercapture=()=>{p=null},mt())}).catch(Q=>{if(!b){if(console.error(Q),a){ut();return}S("arcadeLoad").innerHTML='<article class="paper">This view needs WebGL 2 and the village paintings. Try opening the full game in another browser.<div class="actions">'+s("close","Go back")+"</div></article>"}})}var Hd={};d0(Hd,{altitude:()=>qr,area:()=>Ma,awningOffset:()=>Pf,awnings:()=>ur,bounds:()=>Up,boxX:()=>dr,bridge:()=>Ge,bridged:()=>$i,canvasDepth:()=>zc,carriage:()=>Wc,clamp:()=>xe,climbAt:()=>fi,connected:()=>x_,edge:()=>If,floor:()=>ba,followCamera:()=>Vc,gap:()=>yo,height:()=>hi,hemLength:()=>Cf,ledge:()=>Sa,limits:()=>Od,moonlight:()=>pr,moveCar:()=>Xc,onShadow:()=>kc,orbit:()=>Gc,overGap:()=>Ms,position:()=>kd,project:()=>Rf,rail:()=>ie,rampX:()=>Xr,rise:()=>ki,roof:()=>Ln,rooms:()=>Fp,safe:()=>Yc,seam:()=>Nn,shadeStart:()=>Hc,shadeY:()=>Dp,slope:()=>Ef,span:()=>wa,spawn:()=>qc,stepOff:()=>Vd,stepOn:()=>Gd,streetZ:()=>Np,sun:()=>En,switchLight:()=>Bd,tileX:()=>vs,tip:()=>xi,upperShade:()=>Yr,walk:()=>_o,walkInput:()=>zd});var xe=(n,t,e)=>Math.max(t,Math.min(e,n)),x_=n=>["home","wall","piazza","band","garden","shop","station","night"].includes(n),$i=n=>n.concert||n.trio&&n.levels.every(t=>t===0),Ma=n=>n.room||(n.x<8?"home":n.x<22?"wall":n.x<44?"piazza":"band"),Ms=n=>!n.room&&n.x>Ge[0]&&n.x<Ge[1],kc=n=>!!n.path||Ms(n);function Gc(n,t){let e=n.path==="car"?.54:.99;return kc(n)?xe(t,-e,e):dn(t)}function Vc(n,t,e,i,s,r,o,a,c=""){let h=Math.sin(i),f=Math.cos(i),u=a?h*Math.max(0,r*xe(.36-.65*f,0,.69)-e):0;if(a&&h<-.4){let b=n+r*h,v=xe(Math.min(49-n,n-40,46-b)/2.8,0,1),S=xe((2.78-e-r*f-u*h)/-h,0,1.55);u-=v*S*xe((-h-.4)*3,0,1)}let d=r*h-u*f,l=r*f+u*h,p=1;function M(b,v){v>b&&(p=Math.min(p,Math.max(0,b/v)))}if(a){M(e-.2,-l),M(n+4.9-.77*xe((n+4.25)/1.88,0,1),-d);let b=Math.hypot(d,l);if(n+b>32&&n-b<45&&Math.min(e,e+l)<3.6){let v=Math.ceil(b/.075);for(let S=0;S<v&&S/v<p;S++){let _=S/v,w=n+_*d,g=Math.max(33.46-w,w-43.29,e+_*l-1.99);p=Math.min(p,_+Math.max(0,g)/(.34+1.24*_))}}}else(c==="shop"||c==="station"||c==="night")&&(M(e-.2,-l),c==="shop"&&(M(n-.2,-d),M(13.8-n,d),M(6.8-e,l)));let m=n+d*p,x=e+l*p,y=r*p;if(p<1&&(o=1.29+(o-1.29)*p+.39*xe((2.55-y)/1.25,0,1)*xe((y-.38)/.94,0,1),s+=Math.min(.191,.278*(1-p))),a){let v=xe(Math.min(m-13,20-m,4-x,x+2)/1.5,0,1)*Math.max(0,t+o-2.48);o-=v,s-=Math.atan2(v,y);let S=n>12,_=S?19.65:-2.49,w=S?1.42:5.51,g=(_-n)*h+(w-e)*f,T=Math.abs((_-n)*f-(w-e)*h),A=xe((1.18-T)/.84,0,1)*xe((g-.25)/.7,0,1)*xe((3.33-g)/1.75,0,1);if(A>0){let E=A*A*(3-2*A)*Math.max(0,1.24+y*.84-o);s+=Math.atan2(o+E-.85,y)-Math.atan2(o-.85,y),o+=E}}return{x:m,y:t+o,z:x,yaw:i,pitch:s}}var ba=n=>xe((n-10)*.4,-1.6,0)+xe((n-42)*.4,0,1.6),Ge=[49,56.2],Ln=5.31,En={x:2.5,y:1.6,z:1},ie={foot:30,length:3.6,rise:.32,travel:5,depth:1.65},Sa=ie.foot+ie.travel+ie.length,hi=n=>(n-ie.foot)*ie.rise,vs=Sa-ie.length/2,dr=32.9,Xr=18.1,xi=Xr-7.5,Ef=(En.y+.17)/En.x,ki=n=>(n-xi)*Ef,Nn=15.83,Cf=.28,zc=n=>(Nn-xi)/En.x-(8-n)*.15-Math.min(1,8-n)*.18,Rf=(n,t,e,i=!1)=>({x:n+(i?1:-1)*e*En.x,y:t-e*En.y}),Hc=n=>Rf(Nn,ki(Nn)-zc(n)*.17,zc(n));function Yr([n,t]){let e=Xr+n*.55,i=(Xr-Nn)/En.x+t*.182,s=Rf(e,Ln-i*.17,i);return{x:e,depth:i,end:s,joined:Math.hypot(s.x-Nn,s.y-ki(Nn))<.01}}var Nd=[vs,vs-2.24,vs,dr],ur=["silk","gold","moon"].map((n,t)=>{let e=Nd[t+1],i=Nd[t],s=t!==1,r=Math.abs(e-i)/En.x,o=hi(vs)+t*(vs-Nd[1])*Ef;return{path:n,from:i,x:e,night:s,depth:r,bottom:o,y:o+r*(En.y+.17)}}),fi=n=>ur.find(t=>t.path===n.path),pr=n=>!!n.preview||!!fi(n)?.night,Pf=n=>n*.96,If=(n,t,e=0)=>Rf(n.x+e,n.y+e*ie.rise-n.depth*.17,n.depth,t);function yo(n){let t=ur.at(-1),e=If(t,!0,Pf(n.runner??0));return Math.hypot(e.x-t.from,e.y-t.bottom)<.01?0:e.x-t.from}var Dp=(n,t)=>n.bottom+Math.abs(t-n.from)*Ef;function Wc(n){let t=ie.foot+ie.travel*n;return{x:t+En.x*ie.depth,y:hi(t)+En.y*ie.depth,z:ie.depth}}function wa(n){if(n.path==="linen")return[xi,n.joined?Xr:Nn];let t=fi(n);if(t)return[Math.min(t.x,t.from),Math.max(t.x,t.from)];if(n.path==="car"){let e=ie.foot+ie.travel*n.lift;return[e,e+ie.length]}}var qr=n=>n.room==="garden"?Ln:n.room?0:n.path==="linen"?ki(n.x):n.path==="car"?hi(n.x):n.path?Dp(fi(n),n.x):ba(n.x);function Bd(n,t){if(!t.loggia||n.lift!==1)return!1;let e=fi(n);if(!e&&n.path!=="car")return!1;let i=e?ur.indexOf(e):-1,s=!e||Math.abs(n.x-e.x)<.27;if(s&&e?.path==="gold"&&yo(t))return!1;let r=s?e?.x??vs:e.from;return Math.abs(n.x-r)>=.27||s&&i===ur.length-1?!1:(n.path=ur[i+(s?1:-1)]?.path??"car",n.x=r,!0)}function Xc(n,t){let e=xe(n.lift+t,0,1);n.path==="car"&&(n.x+=ie.travel*(e-n.lift)),n.lift=e}var Fd={street:[[-4.25,-3.84,null,5.94],[-3.1,.59,null,4.94],[-2.49,-2.24,null,4.22],[3.02,3.89,1.69,null],[3.17,4.62,null,6.18],[10.31,11.95,null,6.07],[19.25,20.04,2.68,null],[20.1,21.83,1.32,null],[22.04,25.28,null,5.01],[23.56,25.49,1.12,null],[28.29,29.02,1.02,null],[29.54,30.39,null,6.05],[33.44,43.31,2.63,null],[35.21,36.45,null,6.01],[41.32,42.07,null,6.06],[45.42,46.21,null,6.09],[47.99,48.82,null,6.09],[56.2,57,null,6.09],[61.14,62.23,null,6.09],[57.93,60.69,2.49,null]],shop:[[3.15,4.46,1.29,null],[5.54,8.45,1.86,null],[9.36,12.79,1.72,null]],garden:[[10.65,11.84,-3.95,null],[12.5,14.3,-4.21,null],[16.4,17.22,-5.39,null],[17.69,18.93,-4.6,null],[19.19,21.45,-4.86,null],[21.01,21.45,null,-1.86]],station:[[5.91,8.09,1.6,null]]};Fd.night=[...Fd.station,[10.29,11.09,2.78,null]];function Up(n,t){if(!t&&n>6&&n<10)return[1.4,6.65];let[,,e,i]=Od({room:t}),s=!t&&n<6?1:e,r=!t&&n<6?6.75:i;for(let[o,a,c,h]of Fd[t||"street"]){let f=Math.max(0,o-n,n-a);c!==null&&(s=Math.max(s,c-f)),h!==null&&(r=Math.min(r,h+f))}return[s,r]}var Np=3.92,Fp=["shop","station","night","garden"];function Od(n,t){return n.room==="garden"?[10.65,21.45,-6.14,-.92]:n.room?[.7,13.3,.91,6.25]:[-4.25,t?61.3:Ge[0]-.23,.82,7.1]}function Yc(n,t,e,i){let[s,r]=Od(n,i);if(t=xe(t,s,r),!n.room&&t>Ge[0]&&t<Ge[1])e=.33;else{if(!n.room&&e>3.68){let o=xe(e-3.68,0,.59);t<=Ge[0]&&(t=Math.min(t,Ge[0]-o)),t>=Ge[1]&&(t=Math.max(t,Ge[1]+o))}e=xe(e,...Up(t,n.room))}return{x:t,z:e}}function _o(n,t,e,i){if(n.path){let[s,r]=wa(n);n.x=xe(t,s,r),n.z=.28;return}!n.room&&i&&n.z>1.02&&(n.x<=Ge[0]&&t>Ge[0]&&(t=Ge[0]),n.x>=Ge[1]&&t<Ge[1]&&(t=Ge[1])),Object.assign(n,Yc(n,t,e,i))}function zd(n,t,e,i,s){let r=Ms(n);if(r&&n.crossing&&n.crossing.dx===-t&&n.crossing.df===-e&&(n.crossing={dx:t,df:e,dir:-n.crossing.dir}),n.crossing&&(n.crossing.dx!==t||n.crossing.df!==e)&&(n.crossing=null),!t&&!e)return;let o=Math.cos(n.yaw),a=Math.sin(n.yaw),c=t*o-e*a,h=-e*o-t*a;if(n.crossing)c=n.crossing.dir,h=0;else if(n.path||r){if(e&&!t){let d=fi(n);c=e*(d?Math.sign(d.x-d.from):r&&a>.4?-1:1)}h=0}let f=Math.hypot(c,h);if(!f)return;let u=n.x;_o(n,u+c*i/f,n.z+h*i/f,s),(r||Ms(n))&&!n.crossing&&n.x!==u&&(n.crossing={dx:t,df:e,dir:Math.sign(n.x-u)})}function qc(n){let t=Fp.includes(n.area)?n.area:"",e={shop:2,station:n.x>1200?11.61:3.8,night:2.33,garden:n.x>1400?20:n.x<200?17.9:14,band:n.concert?59.36:46.7}[n.area]??(n.area==="home"?.7:n.area==="wall"?n.high?n.cloth?17.37:Nn:n.x>1300?21:11.2:n.x<350?23.2:n.x>1400?42:n.x>=1e3?n.x===1078?27.45:31.3:25.2),i={room:t,x:e,joined:n.cloth||Yr(n.line||[2,-2]).joined,z:t==="garden"?-2.21:n.high?.28:Np,yaw:n.area==="home"?Math.PI:0,heading:n.area==="home"?-Math.PI/2:0,lift:1,path:n.high?"linen":"",distance:0,walking:!1},s=n.position;if(!s||![s.x,s.z,s.yaw,s.heading].every(Number.isFinite)||Ma(s)!==n.area||s.room!==t)return i;let r=s.path,o=s.lift===0?0:1;if(!(r==="linen"?n.high&&n.crank===8:r==="car"?n.area==="piazza"&&n.mirrors===4:fi(s)?n.area==="piazza"&&n.loggia&&o===1:r===""&&!n.high)||r==="moon"&&yo(n))return i;let c={...i,lift:o,path:r,yaw:dn(s.yaw),heading:dn(s.heading)};return r?_o(c,s.x,s.z,$i(n)):Object.assign(c,Yc(c,s.x,s.z,$i(n))),c.yaw=Gc(c,c.yaw),c}function kd(n,t){let e={room:n.room,x:n.x,z:n.z,yaw:n.yaw,heading:n.heading,path:n.path,lift:n.lift};return t!=null&&Xc(e,t-n.lift),e}function Gd(n,t,e){if(n.path)return!1;let i=e==="linen",s=i?xi:ie.foot;return Math.hypot(n.x-s,n.z-.82)>.4||(i?t.crank!==8:t.mirrors!==4||n.lift!==0)?!1:(n.path=e,n.x=s,n.z=.28,!0)}function Vd(n){return!n.path||fi(n)||n.path==="car"&&n.lift!==0||n.x>wa(n)[0]+.16?!1:(n.path="",n.z=.88,!0)}function Bp(n,t,e,i,s){let r=qc({area:"station",x:400});Object.assign(r,{x:5.72,z:4.45,yaw:.284,dusk:0});let o={...s,supper:!1,area:"station"},a=document.getElementById("lookHint"),c=a.textContent,h,f,u=!1,d=0;return t.onpointerdown=l=>{t.setPointerCapture(l.pointerId),f=l.clientX},t.onlostpointercapture=()=>{f=null},t.onpointermove=l=>{f!=null&&(r.yaw=dn(r.yaw+(l.clientX-f)*4.22/t.clientWidth),f=l.clientX)},{key:l=>["q","e","w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(l),get riding(){return!!h},ride(){h=n.ride(t,!0,e),h.ride()},update(l,p){if(h)return h.update(l,p);d+=l;let M=(T,A)=>Number(p.has(T))-Number(p.has(A));r.yaw=dn(r.yaw+l*1.85*M("q","e"));let m=M("d","a")+M("arrowright","arrowleft"),x=M("w","s")+M("arrowup","arrowdown"),{x:y,z:b}=r,v=Math.sin(r.yaw),S=Math.cos(r.yaw),_=l*3.65/Math.max(1,Math.hypot(m,x));_o(r,y+_*(S*m-v*x),b-_*(v*m+S*x));let w=Math.hypot(r.x-y,r.z-b);r.walking=w>1e-4,r.walking&&(r.heading=Math.atan2(m,x)-r.yaw,Math.floor((r.distance+w)/.476)!==Math.floor(r.distance/.476)&&i.step(!1),r.distance+=w);let g=Math.hypot(r.x-4.54,r.z-.171)<1.6;u!==g&&(u=g,u&&i.note(4,0,.44),a.textContent=u?"The bell carries all the way across Mirella Bay.":c),r.camera=Vc(r.x,0,r.z,r.yaw,.218,5.72,2.87,!1,r.room),n.draw(r,o,{},d,"platform")},stop(){h?.stop()}}}function Op(n,t,e,i,s){let r=new rn,o=new W,a=new It,c=2.82,h=3.89,f=new Set,u=[],d=new Set(i);n.traverse(x=>{x.userData.solid&&d.add(x)});function l(x){x.uniforms.focusWindow={value:r},this.defines?.CLUSTER&&(x.uniforms.halfScreen={value:a},x.vertexShader=`attribute vec3 cluster;uniform vec2 halfScreen;varying vec3 projectedCluster;
`+x.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          vec4 center=projectionMatrix*modelViewMatrix*vec4(cluster,1.);
          float depth=max(.01,center.w);
          projectedCluster=vec3((center.xy/depth+1.)*halfScreen,depth);`),x.fragmentShader=`varying vec3 projectedCluster;
`+x.fragmentShader),x.fragmentShader=`uniform vec4 focusWindow;
`+x.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        float coverage=1.;
        #ifdef CLUSTER
          float viewZ=projectedCluster.z;
          vec2 pixel=projectedCluster.xy;
        #else
          float viewZ=1./gl_FragCoord.w;
          vec2 pixel=gl_FragCoord.xy;
        #endif
        if(viewZ < focusWindow.w){
          vec2 d=(pixel-focusWindow.xy)/focusWindow.z;
          float cone=1.+2.9*pow(1.-viewZ/focusWindow.w,2.);
          float edge=length(d*vec2(1.29,.79))/cone;
          #ifdef CANOPY
            #ifdef CLUSTER
              coverage=smoothstep(1.13,2.01,edge);
            #else
              // Narrow the fade above Nina's head so it doesn't split the limb over the tire.
              coverage=smoothstep(.82,1.64,edge+1.5*max(0.,d.y-.8));
            #endif
            coverage*=smoothstep(${c},${h},viewZ);
            if(coverage<.016)discard;
          #else
            float keep=smoothstep(.91,1.22,edge)*smoothstep(.79,1.31,viewZ);
            float grain=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));
            if(keep <= grain)discard;
          #endif
        }
        #ifdef CANOPY
          #ifdef FADING
            if(coverage>=1.)discard;
          #else
            if(coverage<1.)discard;
          #endif
        #endif`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
        #ifdef FADING
          diffuseColor.a*=coverage;
        #endif`)}n.traverse(x=>{if(x.userData.whole){u.push(x.userData.whole);return}let y=x.material;!x.isMesh||x.userData.figure||d.has(x)||!y.colorWrite||f.has(y)||y.isShaderMaterial&&!y.fragmentShader.includes("#include <clipping_planes_fragment>")||(f.add(y),y.onBeforeCompile=l)});let p=new Map;for(let x of d){let y=x.material;f.has(y)&&(p.has(y)||p.set(y,s(y.clone())),x.material=p.get(y))}function M(x,y,b,v){for(let{parts:_,cx:w,cy:g,cz:T,radius:A,shade:E}of u){if(!_[0].parent.visible)continue;let R=e.position.x-x,F=e.position.z-b,B=((w-x)*R+(T-b)*F)/Math.max(.01,R*R+F*F),N=Math.hypot(w-x-B*R,T-b-B*F)-A,z=y+.75+(e.position.y-y-.75)*B-g,O=Math.max(N,z-.46,.48-B*Math.hypot(R,F)),V=v&&B<1.2?An.smoothstep(O,-.15,.33):1;v&&_[0].userData.id==="swing"&&(o.set(w,g,T).applyMatrix4(e.matrixWorldInverse),V*=An.smoothstep(-o.z,c,h));for(let nt of _)nt.visible=V>.028,nt.material.opacity=V,nt.material.alphaTest=V*nt.userData.cut,nt.material.transparent!==V<1&&(nt.material.transparent=V<1,nt.material.needsUpdate=!0);E&&(E.material.opacity=.48*V)}if(!v){r.w=0;return}o.set(x,y+.759,b).applyMatrix4(e.matrixWorldInverse);let S=-o.z;o.applyMatrix4(e.projectionMatrix),a.set(t.width/2,t.height/2),r.set((1+o.x)*a.x,(1+o.y)*a.y,a.y*e.projectionMatrix.elements[5]/Math.max(.1,S),S-.115)}function m(x,y,b){if(!r.w||(o.copy(x.point).applyMatrix4(e.matrixWorldInverse),-o.z>=r.w))return!1;let v=((y+1)*t.width/2-r.x)*1.29,S=((b+1)*t.height/2-r.y)*.79;return-o.z<1.05||Math.hypot(v,S)<r.z*(1+2.9*(1+o.z/r.w)**2)}return{frame:M,cleared:m}}var zp=10556434,kp=15158564,Zr=16769959,Ki=13928239,Df=7615259,vo=1517619,Mo=16765543,Lf=16774341,y_=4333859,Zc=Math.PI,mr=Math.atan(ie.rise),Wd=Math.hypot(1,ie.rise),Xd=new WeakMap;function yi(n){if(Xd.has(n))return Xd.get(n);let{own:t,map:e}=n;function i(a,c,h){let f=document.createElement("canvas");f.width=a,f.height=c,h(f.getContext("2d"),a,c);let u=t(new On(f));return u.colorSpace=tn,u.anisotropy=4,u}let s={};for(let[a,c]of Object.entries({lacquer:["#6d0e13","#dd321a","#b51413","#a60f12","#841117","#7b0d12"],chestnut:["#6d321a","#d88438","#954617","#853414","#b15b1e","#5e2616"],mahogany:["#39151a","#934421","#662118","#823722","#531c16","#301620"],bronze:["#815020","#ffdb76","#fff4c3","#e1922d","#9e5224","#edb646"],steel:["#171a27","#688187","#313d48","#18232e","#263441","#151924"]})){let h=a==="chestnut"||a==="mahogany",f=i(512,192,(u,d,l)=>{let p=u.createLinearGradient(0,0,0,l);c.forEach((x,y)=>p.addColorStop(y/(c.length-1),x)),u.fillStyle=p,u.fillRect(0,0,d,l);let M=837,m=()=>(M=M*16807%2147483647)/2147483647;for(let x=0;x<(h?1060:3500);x++){let y=m()*d,b=m()*l;u.strokeStyle=m()>.48?"#ffe0a8":"#321214",u.globalAlpha=(.032+m()*.112)*(h?1:.68),u.lineWidth=m()*2+.38;let v=h?m()*254:m()*20;u.beginPath(),u.moveTo(y-v,b),u.bezierCurveTo(y-v*.32,b+Math.sin(b*.19+y*.008)*8,y,b+1,y+v,b+m()*3),u.stroke()}u.globalAlpha=1});s[a]=t(new jn({map:f,specular:h?3216904:6108448,shininess:h?28:62}))}let r=i(192,192,a=>{let c=a.createRadialGradient(96,96,0,96,96,96);for(let[h,f]of[[0,"#fffac9"],[.086,"#ffcf7bc0"],[.28,"#ff983942"],[.62,"#ff812014"],[1,"#ff6d0000"]])c.addColorStop(h,f);a.fillStyle=c,a.fillRect(0,0,192,192)});s.halo=t(new be({map:r,transparent:!0,depthWrite:!1,blending:mi,side:ye})),s.bulb=t(new be({color:16773033}));let o=new Map;return s.glass=(a=!1,c=!1)=>{let h=a?"night":c?"inside":"outside";if(o.has(h))return o.get(h);let f=t(new _n({side:ye,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{water:{value:e(a?"indigo":"marina")},inside:{value:+c},dusk:{value:+a}},vertexShader:`
        varying vec3 eye;
        varying vec3 normalW;
        varying vec2 pane;
        void main(){
          vec4 p=modelMatrix*vec4(position,1.);
          eye=p.xyz-cameraPosition;
          normalW=normalize(mat3(modelMatrix)*normal);
          pane=uv;
          gl_Position=projectionMatrix*viewMatrix*p;
        }`,fragmentShader:`
        uniform sampler2D water;
        uniform float inside,dusk;
        varying vec3 eye;
        varying vec3 normalW;
        varying vec2 pane;
        void main(){
          #include <clipping_planes_fragment>
          vec3 n=normalize(normalW);
          vec3 v=normalize(eye);
          vec3 r=reflect(v,n);
          vec2 sampleAt=vec2(.51+.43*r.x+.075*r.z,.39+.53*r.y);
          sampleAt+=.012*vec2(sin(pane.y*8.),cos(pane.x*12.));
          vec3 sky=texture2D(water,clamp(sampleAt,.012,.988)).rgb;
          float edge=min(min(pane.x,1.-pane.x),min(pane.y,1.-pane.y));
          float glint=abs(pane.x-.32*pane.y+.54*r.x-.24);
          float gloss=.27*(1.-smoothstep(.018,.112,glint))+.45*(1.-smoothstep(0.,.009,abs(glint-.134)));
          float grazing=pow(1.-abs(dot(n,v)),2.);
          float rim=1.-smoothstep(.0,.016,edge);
          vec3 color=sky*1.04+vec3(.006,.011,.023);
          color+=mix(vec3(.83,.94,1.),vec3(1.,.65,.29),dusk)*(gloss+rim*.21);
          color+=dusk*vec3(.36,.109,.019)*(.25+pane.y);
          float a=mix(.344,.046,inside)+gloss*.21+grazing*.18+rim*.14;
          gl_FragColor=vec4(color,clamp(a,.0,.89));
          #include <colorspace_fragment>
        }`}));return o.set(h,f),f},Xd.set(n,s),s}function Gi(n){return(t,e,i,s,r,o=r,a=r)=>{let c=Math.max(r,o,a)<.075;n(t,new ke(1,c?6:12,c?4:8).scale(r,o,a),e,i,s)}}function Gp(n){let t=Wc(0),{chestnut:e,mahogany:i,steel:s,bronze:r}=yi(n);n.model(t.x,t.y,ie.depth-.65,"",({box:o,add:a})=>{let c=Gi(a);for(let h of[-.45,.45])for(let[f,u,d,l]of[[-2.32,s,.16,.105],[-2.38,vo,.038,.192],[-2.215,r,.055,.17],[-2.188,16768912,.01,.161]])o(u,4.3,f+4.3*ie.rise,h,9.16*Wd,d,l,mr);o(i,4.3,4.3*ie.rise-2.505,.513,9.126*Wd,.173,.127,mr),o(vo,4.3,4.3*ie.rise-2.255,0,9.05*Wd,.038,.034,mr);for(let h=0;h<13;h++){let f=.1+.7*h,u=f*ie.rise-2.46;o(e,f,u,-.04,.147,.14,1.4,mr),o(r,f,u,.677,.157,.145,.041,mr),a(vo,new se(.034,.034,.028,6).rotateX(Zc/2),f,u,.708),o(Mo,f,u+.047,.705,.044,.011,.019,mr);for(let d of[-.45,.45])o(vo,f,u+.088,d,.178,.04,.245,mr);if(!(h%2)){o(s,f,u-.13,-.18,.125,.13,1.61,mr),o(s,f,u-.49,-.23,.095,.1,1.56,0,-.47),o(i,f,u-.43,-.93,.22,1.12,.14);for(let d of[.02,-.85]){o(r,f,u+d,-.834,.199,.161,.044);for(let l of[-.063,.063])c(Mo,f+l,u+d,-.806,.024)}}}},!1)}function __(n,t,e,i,s){let r=new yn;r.moveTo(-.322,-.52),r.bezierCurveTo(-.319,-.193,.319,-.193,.322,-.52),r.lineTo(.322,-.185),r.lineTo(-.322,-.185),r.closePath();let o=new zn(r,{depth:.048,bevelEnabled:!1,curveSegments:11});o.applyMatrix4(new Ee().makeShear(ie.rise,0,0,0,0,0)),n.add(Zr,o,t,e,i-.024);let a=[[-.318,-.527],[-.277,-.396],[-.163,-.319],[0,-.29],[.163,-.319],[.277,-.396],[.318,-.527]];for(let[c,h,f]of[[Df,.025,0],[Mo,.01,.014]])n.curve(c,h,a.map(([u,d])=>[t+u,e+d+u*ie.rise+f,i+s*(f?.053:.032)]),14)}function Uf(n,t,e,i,s,r=1){let{steel:o,bronze:a,lacquer:c,chestnut:h,mahogany:f,glass:u,bulb:d,halo:l}=yi(n),p=u(t==="nightcar"),M=n.model(e,i,s,t,m=>{let{add:x,box:y,curve:b,panel:v}=m,S=Gi(x);function _(w,g,T,A,E,R,F){let B=new Ie(E,R,F);return B.applyMatrix4(new Ee().makeShear(ie.rise,0,0,0,0,0)),x(w,B,g,T+g*ie.rise,A)}_(o,0,-2.01,0,3.55,.135,1.28),_(f,0,-1.91,0,3.55,.105,1.28);for(let w of[-1,1]){let g=w*.626;_(c,0,-1.541,g,3.57,.69,.062),_(Df,0,-1.218,g,3.61,.045,.085),_(Zr,0,-1.164,g,3.6,.089,.092),_(Mo,0,-1.112,g,3.6,.015,.101),_(y_,0,-1.875,g,3.62,.079,.081),_(kp,0,-1.887,g,3.62,.043,.09),_(Zr,0,-.18,g,3.54,.143,.083),_(a,0,-.574,g,3.54,.034,.052),_(f,0,-.605,g,3.54,.031,.051);for(let E=-2;E<=2;E++){let R=E*.7,F=R*ie.rise;__(m,R,F,g,w);let B=new Qt(.645,.873);B.applyMatrix4(new Ee().makeShear(ie.rise,0,0,0,0,0)),x(p,B,R,F-.687,g);for(let N of[-1,1]){y(Ki,R+N*.28,F-1.534+N*.28*ie.rise,g*1.062,.013,.483,.019),_(Ki,R,-1.534+N*.241,g*1.062,.567,.015,.016),y(Df,R+N*.306,F-.823+N*.306*ie.rise,g,.021,.583,.049);for(let z of[-1,1]){let O=R+N*.276;x(Mo,new se(.023,.023,.021,8).rotateX(Zc/2),O,O*ie.rise-1.534+z*.232,g*1.079)}}E!==0&&(S(Ki,R,F-1.54,w*.673,.054,.055,.029),S(Lf,R-.011,F-1.519,w*.699,.019,.015,.009)),y(vo,R,F-2.036,w*.601,.155,.213,.075,mr),S(Ki,R,F-2.095,w*.641,.022),w===1&&E%2===0&&(y(Ki,R,F-.377,0,.016,.562,.016),x(a,new ai(.102,.088,12),R,F-.628,0),S(d,R,F-.684,0,.069,.054,.069),v(l,R,F-.68,.008,.59,.59))}for(let E=0;E<=5;E++){let R=-1.75+E*.7,F=R*ie.rise;y(Zr,R,F-1.02,g,.076,1.8,.1),y(Ki,R,F-1.534,g*1.078,.019,.634,.017),y(Lf,R-.013,F-.641,g*1.082,.015,.907,.012);for(let B of[-1.87,-1.169,-.561,-.189])y(Zr,R,F+B,g,.092,.041,.112),S(Ki,R,F+B,w*.686,.014)}S(15435792,0,-1.56,w*.678,.113,.152,.041),S(16759305,-.012,-1.541,w*.704,.094,.126,.038),S(Lf,-.043,-1.487,w*.739,.017,.033,.008);for(let E of[-1,1])S(3893546,E*.093,-1.384,w*.68,.078,.041,.023),b(10598465,.007,[[0,-1.424,w*.704],[E*.089,-1.38,w*.704],[E*.152,-1.398,w*.7]],5);for(let E of[-1.14,1.14]){let R=E*ie.rise-2.047;x(vo,new se(.142,.142,.118,24).rotateX(Zc/2),E,R,w*.45),x(Mo,new ae(.126,.015,5,20),E,R,w*.514);for(let F=0;F<4;F++)y(8672820,E,R,w*.518,.231,.021,.016,F*Zc/4);S(Ki,E,R,w*.527,.06,.06,.025),S(Mo,E,R,w*.55,.027,.027,.025)}let T=w*1.76,A=T*ie.rise;y(c,T,A-1.53,0,.067,.72,1.23),v(p,T,A-.67,0,1.18,.89,w*Zc/2);for(let E of[-.205,.205])y(Zr,T,A-.65,E,.076,1.05,.048);for(let E of[-1.87,-1.16,-.22])y(Zr,T,A+E,0,.079,.084,1.31);y(a,T+w*.035,A-.794,0,.045,.047,1.27);for(let E of[-.43,.43])S(Ki,T+w*.044,A-1.51,E,.055,.092,.092),S(Lf,T+w*.089,A-1.473,E-.019,.014,.033,.032);S(vo,w*1.85,A-1.976,0,.1,.097,.196),_(Zr,0,-.093,w*.64,3.72,.133,.125),_(a,0,-.049,w*.698,3.709,.025,.032)}for(let w=0;w<5;w++){let g=(w-2)*.68,T=g*ie.rise;y(f,g,T-1.82,0,.68,.24,1.16),y(h,g,T-1.51,0,.35,.105,1.09);for(let A=0;A<5;A++)y(A%2?f:h,g+.184+A*.009,T-1.43+A*.117,0,.064,.109,1.08,-.07);y(a,g+.227,T-.895,0,.076,.036,1.11);for(let A of[-.51,.51])b(Ki,.016,[[g-.144,T-1.5,A],[g-.113,T-1.3,A],[g+.19,T-1.29,A]],6)}_(c,0,-.027,0,3.74,.089,1.367),_(zp,0,.026,0,3.49,.058,1.056),_(kp,0,.053,0,3.23,.052,.92);for(let w of[-.36,-.18,0,.18,.36])_(zp,0,.089,w,3.08,.038,.042);y(Df,0,.115,0,.29,.078,.26),y(d,0,.251,0,.172,.223,.172);for(let w of[-.087,.087])for(let g of[-.087,.087])y(Ki,w,.258,g,.015,.231,.015);x(a,new ai(.176,.13,8),0,.411,0),S(Ki,0,.48,0,.041),v(l,0,.253,.099,.54,.54)},!1);for(let m of M)m.scale.x=r;return(m,x)=>{for(let y of M)y.position.x=m,y.position.y=x}}var Kc=Math.PI*2;function bs(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,Kc),n.fillStyle=s,n.fill()}function Jc(n,t,e,i,s,r,o,a){n.beginPath(),n.arc(t,e,i,s,r),n.lineWidth=a,n.strokeStyle=o,n.stroke()}function $c(n,t,e){n.save();for(let i=0;i<t;i++)e(i),n.rotate(Kc/t);n.restore()}function Vp(n,t){n.translate(256,256);let e=n.createLinearGradient(-175,-215,185,205);for(let[o,a]of[[0,"#9c4719"],[.13,"#ffd464"],[.23,"#fff8c4"],[.39,"#cf7619"],[.6,"#ffe99b"],[.81,"#bb5c1e"],[1,"#ffe591"]])e.addColorStop(o,a);let i=n.createRadialGradient(-20,80,50,0,0,210);i.addColorStop(0,"#fff9da"),i.addColorStop(.77,"#ffedbb"),i.addColorStop(1,"#c48236");let s=n.createRadialGradient(0,66,0,0,0,212);s.addColorStop(0,"#216387"),s.addColorStop(1,"#0a2145");let r=t==="clock";if(bs(n,0,0,256,"#673016"),bs(n,0,0,250,e),bs(n,0,0,233,"#773714"),bs(n,0,0,225,e),bs(n,0,0,211,r?i:s),$c(n,48,()=>bs(n,0,-241,3.6,"#fff1bb")),Jc(n,0,0,206,0,Kc,"#773714",5),r){let o="#1f3842";n.textAlign="center",n.textBaseline="middle",n.font="bold 43px Georgia,serif",Jc(n,0,0,117,0,Kc,"#bf752b",2),Jc(n,0,0,109,0,Kc,"#dcaa5b",3),$c(n,60,a=>{n.fillStyle=o,a%5===0?n.fillRect(-4,-198,8,19):n.fillRect(-1.8,-197,3.6,10)}),$c(n,12,a=>{n.fillStyle=o,n.fillText(["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"][a],0,-148),n.beginPath(),n.moveTo(0,-95),n.lineTo(14,-18),n.lineTo(-14,-18),n.fillStyle="#e6b968",n.fill()}),bs(n,0,0,32,e)}else if(t==="sun")$c(n,16,o=>{n.beginPath(),n.moveTo(-24,-77),n.quadraticCurveTo(17,-122,0,o%2?-154:-188),n.quadraticCurveTo(21,-137,21,-78),n.fillStyle=e,n.fill()}),bs(n,0,0,96,"#97431d"),bs(n,0,0,88,e),bs(n,0,0,66,"#ffbb31"),bs(n,0,0,55,i);else{n.beginPath(),n.moveTo(-4,-162),n.bezierCurveTo(-226,-126,-171,195,37,155),n.quadraticCurveTo(118,142,153,68),n.bezierCurveTo(42,140,-95,-38,-4,-162),n.fillStyle=e,n.fill();for(let[o,a,c]of[[79,-60,58],[133,18,20],[11,3,16],[0,-95,13]])n.save(),n.translate(o,a),$c(n,4,()=>{n.beginPath(),n.moveTo(-c*.21,0),n.lineTo(0,c),n.lineTo(c*.21,0),n.fillStyle="#ffedac",n.fill()}),n.restore()}Jc(n,0,0,245,3.7,5.2,"#fff7ca",3),Jc(n,0,0,235,.4,1.8,"#9b4913",4)}var Be=Math.PI,Ve=15048764,Fn=16766836,ln=1788234,Ss=7551263,Zs=16769699;function Yd(n,t,e,i,s,r=""){let{model:o}=n,{bronze:a}=yi(n);o(t,e,i,r,({box:c,bead:h,curve:f,turn:u,add:d})=>{let l=-s*.455;c(ln,l,.172,0,.07,.58,.137),c(Ve,l/2,.413,0,.587,.057,.088),f(Ve,.03,[[l,-.034,0],[l*.77,.167,0],[0,.401,0],[0,.26,0]]),d(Ve,new ae(.112,.018,6,24),l*.671,.275,0),h(Fn,0,.252,0,.062);for(let p of[-.049,.389])c(a,l,p,0,.109,.078,.141),h(Fn,l,p,.072,.021);for(let p of[-1,1])f(Ve,.013,[[l,.188,p*.035],[l*.85,.212,p*.035],[l*.85,.281,p*.035],[l,.316,p*.035]]),f(16772249,.007,[[.062*p,.175,.062*p],[.073*p,.061,.108*p],[.098*p,-.072,.13*p]],7);u(a,[[.199,-.169],[.218,-.18],[.221,-.14],[.177,-.1],[.13,.096],[.111,.163],[.047,.213],[0,.222]],0,0,0);for(let[p,M]of[[.207,-.133],[.147,.049],[.126,.137]])d(Fn,new ae(p,.012,6,24).rotateX(Be/2),0,M,0);h(Ss,0,-.142,0,.198,.029,.198),h(Ve,0,-.19,0,.058),c(Zs,0,-.383,0,.024,.36,.024),h(Ve,0,-.555,0,.043),u(Fn,[[0,-.718],[.059,-.716],[.031,-.602],[0,-.57]],0,0,0)})}function v_(n){let{model:t,map:e,paint:i,contact:s}=n,{mahogany:r,bronze:o,steel:a}=yi(n);s(7,.71,2.9,1.56,0),t(7,0,.71,"chart",({add:c,box:h,panel:f,turn:u,curve:d})=>{let l=Gi(c);for(let y of[-.91,.91])for(let b of[-.383,.383]){u(o,[[.108,0],[.108,.053],[.069,.084],[.077,.128],[.054,.165],[.081,.212],[.05,.266],[.06,.506],[.091,.54],[.091,.607]],y,0,b);for(let v of[.042,.213,.552])l(Fn,y,v,b,.101,.022,.101)}h(r,0,.429,0,1.991,.306,.746),h(Ve,0,.294,0,1.998,.021,.756),h(r,0,.438,.407,1.442,.284,.087),f(i(e("porters",[195,818,383,82])),0,.438,.452,1.427,.271);for(let y of[-.46,.46])l(Fn,y,.44,.466,.043);c(Ve,new ae(.116,.015,6,32),0,.43,.476),h(r,0,.608,0,2.21,.095,1.082),h(o,0,.653,0,2.244,.052,1.115);let p=new Qt(2.16,1.04),M=p.attributes.uv;for(let y=0;y<M.count;y++){let b=M.getY(y)*.099;M.setX(y,b+M.getX(y)*(1-2*b))}c(i(e("porters",[115,704,548,88])),p.rotateX(-Be/2),0,.681,0);for(let y of[-.822,.822])u(Ve,[[.112,.678],[.112,.717],[.067,.734],[.033,.81],[.043,.892],[.02,.935],[0,.94]],y,0,-.27);for(let y of[-1,1]){for(let b of[-.461,.461])c(o,new se(.089,.096,.058,8),y,.697,b),l(Fn,y,.732,b,.042,.023,.042);for(let b of[-1,1])d(Ve,.018,[[y*.755,.599,b*.382],[y*.751,.397,b*.382],[y*.656,.329,b*.382],[y*.568,.389,b*.382]]);for(let b=0;b<5;b++)l(Ve,y*(.225+b*.09),.592,.447,.014)}for(let y of[-.51,.51])h(Ve,0,.687,y,2.114,.022,.023);for(let y of[-1.057,1.057])h(Ve,y,.687,0,.023,.022,1.036);c(o,new ae(.132,.012,5,24),0,.434,.473);for(let y=0;y<8;y++){let b=y*Be/4;h(Fn,.091*Math.sin(b),.434+.091*Math.cos(b),.483,.021,.081,.024,-b)}let m=-.822,x=Be/2-.31;c(Ve,new se(.062,.031,.44,16).rotateZ(x),m,.95,-.27);for(let y of[-.217,-.11,.139,.213]){let b=y>0?.074:.048;c(Fn,new se(b,b,.023,16).rotateZ(x),m-y*Math.sin(x),.95+y*Math.cos(x),-.27)}l(ln,-1.033,1.017,-.27,.029,.056,.056);for(let[y,b]of[[0,0],[0,Be/2],[Be/2,.34],[-.417,.825]])c(Ve,new ae(.164,.014,6,26).rotateY(b).rotateX(y),.822,1.067,-.27);l(a,.822,1.067,-.27,.103),c(Fn,new ae(.104,.01,5,26).rotateX(Be/2-.264),.822,1.067,-.27),l(Fn,.822,1.24,-.27,.027),h(Ve,0,.71,-.146,.426,.058,.19),h(Ss,0,.785,-.146,.158,.119,.098);for(let[y,b,v,S]of[[12397850,.867,.307,.096],[Zs,.901,.334,.062],[ln,.939,.351,.031]])l(y,0,b,-.146,v,S,.114);h(Ss,.026,1.227,-.146,.021,.594,.021),l(Ve,.026,1.53,-.146,.021),h(13775900,.097,1.486,-.146,.135,.062,.008);for(let y of[-1,1]){let b=y*.32;d(Ss,.006,[[b,.945,-.146],[b*.55,1.19,-.146],[.026,1.484,-.146]]);let v=new yn;v.moveTo(.026+y*.019,.979),v.quadraticCurveTo(b*.63,.944,b*.862,.986),v.quadraticCurveTo(b*.37,1.188,.026+y*.019,1.406),v.closePath(),c(Zs,new zn(v,{depth:.013,bevelEnabled:!1}),0,0,-.151)}})}function M_(n,t){let{model:e}=n,{bronze:i}=yi(n),s=e(7,.009,3.619,"",({box:r,add:o})=>{for(let[h,f,u]of[[1.535,3691608,.028],[1.482,11358515,.067],[1.419,i,.024],[.966,11358515,.016],[.294,i,.042]])o(f,new ms(h,h+u,80).rotateX(-Be/2));for(let h=0;h<16;h++){let f=h*Be/8,u=h%2?.968:1.364;for(let l of[-1,1]){let p=new yn;p.moveTo(0,.336),p.lineTo(.121*l,.536),p.lineTo(0,u),p.closePath(),o(l>0?Zs:3691608,new la(p).rotateX(-Be/2).rotateY(f),0,.001,0)}let d=h*Be/8+Be/16;r(11358515,1.319*Math.sin(d),.001,1.319*Math.cos(d),.066,.006,.066)}o(n.paint(n.map("stone",[629,629,623,623])),new Tn(.294,48).rotateX(-Be/2));for(let h of[-1,1])for(let[f,u,d]of[[0,11358515,.104],[.112,3691608,.037]])r(u,0,0,h*2.911-.1+h*f,12.614,.009,d),r(u,h*(6.26+f),0,-.1,d,.009,5.936)},!1);for(let r of s)r.material=n.own(r.material.clone()),r.userData.figure=!0;e(7,0,3.5,"",({box:r,add:o})=>{r(t,0,-.235,0,14.27,.46,7.34),r(11952963,0,-.485,0,14.18,.082,7.28),r(t,0,-.55,0,14.13,.101,7.24),r(13600344,0,-6.57,0,13.92,12,6.98);for(let c of[-6.78,-3.4,0,3.4,6.78])r(t,c,-6.57,0,.326,12,7.184);function a(c,h,f,u,d=!1){let l=(p,M,m,x,y)=>r(t,c+(d?0:p),M,h+(d?p:0),d?y:m,x,d?m:y);l(0,.115,f,.23,.31),l(0,.81,f,.135,.344),l(0,.755,f,.037,.368),l(0,.901,f,.042,.377);for(let p of[-f/2,0,f/2])l(p,.463,.375,.924,.375),l(p,.922,.451,.094,.451),l(p,.991,.383,.067,.383);for(let p=1;p<u;p++){if(p===u/2)continue;let M=f*(p/u-.5),m=[[.095,.221],[.093,.281],[.055,.332],[.095,.458],[.08,.521],[.039,.61],[.04,.682],[.07,.712],[.07,.75]];o(t,new In(m.map(([x,y])=>new It(x,y)),10),c+(d?0:M),0,h+(d?M:0))}}a(0,3.482,13.91,36),a(0,-3.418,5.832,16);for(let c of[-6.953,6.953])a(c,-.146,6.89,18,!0)})}function b_(n,t,e,i){let{model:s}=n,{bronze:r,chestnut:o,steel:a}=yi(n),c=Math.atan(ie.rise)*e,h=Math.hypot(1,ie.rise);s(t,0,-.98,"",({box:f,add:u})=>{let d=Gi(u),l=2.351,p=-16.5,M=(p+l)/2,m=(l-p)*h,x=2.765-2.188,y=x+M*ie.rise,b=ie.rise*e;f(11364672,e*(l-1.98)/2,-4.609,0,l+1.98,8.86,1.98).applyMatrix4(new Ee().makeShear(b,0,0,0,0,0)).translate(0,x,0);for(let g=0;g<4;g++){let T=e*(-3.711-g*3.5),A=x+T*b,E=new yn;E.moveTo(-1.766,-.272-1.766*b),E.lineTo(1.766,-.272+1.766*b),E.lineTo(1.766,-2.417),E.lineTo(1.486,-2.417),E.absarc(0,-2.417,1.486,0,Be),E.lineTo(-1.766,-2.417),E.closePath(),u(13994580,new zn(E,{depth:1.862,bevelEnabled:!1}),T,A,-.931);for(let B of[-1,1])u(Zs,new ms(1.455,1.642,32,1,0,Be).rotateY(B>0?0:Be),T,A-2.417,B*.937);let R=T-e*1.747,F=x+R*b;f(13005900,R,F-6.569,0,.637,12.47,1.875),f(i,R,F-2.417,0,.786,.21,2.007)}let S=e*(p+1.651),_=x+S*b;f(13068613,S,_-6.688,0,5.64,12.126,3.99),f(i,S,_-.608,0,5.827,.248,4.12);for(let g of[-2.178,2.178]){for(let T of[-1.551,1.551])f(i,S+g,_+1.176,T,.342,3.491,.331),f(Zs,S+g,_+2.653,T,.511,.196,.521);f(ln,S+g,_+2.807,0,.288,.197,4.034)}f(Ss,S,_+2.922,0,5.513,.148,4.24);for(let g of[-1,1]){f(14047794,S,_+3.184,g*1.075,5.711,.166,2.238,0,g*.209);for(let T of[-2.521,-.879,.879,2.521])f(i,S+T,_-6.657,g*1.958,.343,12,.282);f(ln,S,_+.333,g*1.901,5.604,.034,.064);for(let T=-8;T<=8;T++)f(ln,S+T*.335,_-.075,g*1.901,.037,.837,.037)}f(i,e*M,y-.3,0,m,.173,1.977,c);for(let g=-16.25;g<l;g+=.48)f(Ss,g*e,x+g*ie.rise-.193,0,.124,.124,1.619,c);for(let g of[-.45,.45])f(a,e*M,y-.085,g,m,.114,.134,c),f(r,e*M,y-.024,g,m,.044,.162,c),f(ln,e*2.117,x+.874,g,.16,.52,.14),f(Ss,e*2.036,x+1.115,g,.166,.203,.39),d(Ve,e*2.119,x+1.237,g,.075);f(ln,e*2.093,x+1.115,0,.11,.17,1.434);let w=e*(l+.026);f(i,w,.882,0,.134,.196,2.093);for(let g of[-.821,.821])f(i,w,-3.461,g,.167,8.676,.206);for(let g of[-1.238,1.238]){for(let A of[-1,1]){let E=g+A*1.265*.5;f(ln,E,.477,1.224,.075,.954,.075),d(Ve,E,.976,1.224,.057)}for(let A of[.16,.837])f(ln,g,A,1.224,1.265,.048,.052);for(let A=-2;A<=2;A++){let E=g+A*.211;f(ln,E,.477,1.224,.027,.69,.031),d(Ve,E,.731,1.224,.041,.057,.041),A<2&&u(ln,new ae(.097,.012,5,13),E+.106,.301,1.224)}f(Fn,g,.872,1.224,1.265,.022,.046),f(Ve,g,.114,1.224,1.265,.021,.047)}for(let g=0;g<4;g++){let T=(g+1)*.213,A=1.333-g*.156;f(o,0,T/2,A,1.086,T,.168),f(a,0,T-.055,A+.083,1.113,.036,.019);for(let E of[-.456,.456])d(Fn,E,T-.055,A+.099,.013);f(Ve,0,T,A+.065,1.113,.024,.055)}})}function S_(n,t,e,i,s,r){let{model:o,map:a,paint:c}=n,{bronze:h,steel:f,mahogany:u,halo:d}=yi(n);n.contact(t,.236,4.41,1.21,0),b_(n,t,e,i),Uf(n,e<0?"nightcar":"car",t,2.765,-.98,e),o(t,0,-.88,"",({box:l,curve:p,add:M,panel:m})=>{let x=Gi(M);for(let y of[-2.04,2.04]){for(let b of[-1.023,.973]){let v=b>0?0:-.093+y*e*ie.rise;l(i,y,(3.36+v)/2,b,.278,3.36-v,.278);for(let[w,g,T]of[[v+.116,.378,.239],[2.976,.376,.106],[3.068,.453,.111]])l(i,y,w,b,g,T,g);l(f,y,3.357,b,.198,.555,.201);for(let w of[v+.269,2.889,3.117])l(h,y,w,b,.326,.031,.327);for(let w of[-.101,.101])l(Zs,y+w,(2.54+v)/2,b,.026,2.026-v,.306);let S=-Math.sign(y);p(ln,.044,[[y,3.041,b],[y+S*.19,3.394,b],[y+S*.861,3.614,b]]),M(Ve,new ae(.098,.023,6,20),y+S*.169,3.488,b),x(Ve,y,3.078,b,.075),p(ln,.026,[[y,2.891,b],[y+S*.081,3.109,b],[y+S*.306,3.292,b],[y+S*.888,3.586,b]]);let _=b+Math.sign(b)*.084;for(let w=0;w<6;w++){let g=w*Be/3,T=y+S*.169+.064*Math.cos(g),A=3.488+.064*Math.sin(g);l(Fn,T,A,_,.082,.015,.025,g)}x(Fn,y+S*.169,3.488,_,.034),l(ln,y,2.744,b+Math.sign(b)*.129,.266,.266,.019),m(c(a("stone",[629,629,623,623])),y,2.74,b+Math.sign(b)*.141,.229,.229,b>0?0:Be)}l(ln,y,3.64,0,.201,.162,2.457)}for(let y of[-1.031,.989]){l(f,0,3.661,y,4.667,.176,.186);let b=Math.sign(y);for(let v=-8;v<=8;v++){let S=.242*v,_=y+b*.106;l(Ve,S,3.672,_,.056,.056,.013,Be/4),x(Zs,S,3.672,_+b*.01,.013)}l(Ve,0,3.744,y,4.695,.024,.204),l(Ve,0,3.592,y,4.683,.038,.199);for(let v of[-1.29,1.29]){l(ln,v,3.47,y,.032,.295,.033),M(s,new se(.116,.076,.244,8),v,3.285,y),M(h,new ai(.152,.087,8),v,3.435,y);for(let S of[-1,1])l(ln,v+S*.079,3.286,y+b*.049,.016,.253,.017,-S*.118);e<0&&m(d,v,3.279,y+b*.115,.978,.978),x(Fn,v,3.123,y,.044),x(Ve,v,3.423,y,.121,.041,.121),x(Ve,v,3.152,y,.069,.026,.069)}}l(u,0,3.83,.018,4.819,.221,2.55);for(let y=-8;y<=8;y++)l(Ss,y*.265,3.719,.018,.091,.131,2.763);for(let y of[-1,1]){l(11681832,0,4.036,.018+y*.678,4.96,.129,1.442,0,.216*y);for(let b=-11;b<=11;b++){let v=new se(.112,.112,1.477,10).rotateX(Be/2+y*.216);M([13193519,14576951,12140834,15367236,13325616][(b+11)%5],v,b*.215,4.1,.018+y*.685);let S=new Tn(.079,10,0,Be).rotateY(y>0?0:Be).rotateX(y*.216);M(7746081,S,b*.215,3.941,.018+y*1.409);let _=new ms(.08,.104,10,1,0,Be).rotateY(y>0?0:Be).rotateX(y*.216);M(14778952,_,b*.215,3.941,.018+y*1.412)}for(let b of[-1,1]){let v=b===-e,S=v?1.764:1.283,_=new Qt(S,S*.844,10,4),{position:w}=_.attributes;for(let g=0;g<w.count;g++){let T=w.getX(g),A=w.getY(g),E=Math.max(0,b*T-.193);w.setXYZ(g,T-b*E*.57,A,y*(.077*Math.cos(T*5)+.041*Math.sin(A*6)-E*.967))}_.computeVertexNormals(),M(c(r[v?4:3],16777215,!0),_,2.03*b,4.117-S*.422,1.421*y)}}M(13984817,new se(.136,.136,5.037,12).rotateZ(Be/2),0,4.239,0);for(let y of[-1,1]){x(15104057,y*2.51,4.239,0,.051,.125,.125),p(6443306,.031,[[y*2.07,.306,1.092],[y*2.158,1.943,1.103],[y*2.041,3.378,1.127],[y*1.781,3.924,1.312],[y*1.588,4.023,1.021]]);for(let b=0;b<4;b++){let v=2.49+b*.382,S=y*(2.116+.088*Math.cos(b*4)),_=new Qt(.664,.87).rotateY(y*(b%2?.569:-.284)).rotateZ(.094*b);M(c(r[y===e?3:4],16777215,!0),_,S,v,1.219)}}})}function w_({kit:n,plaster:t,bushes:e,block:i},s,r,o,a){let{model:c,map:h,paint:f}=n,u=f(h("stone",[4,632,618,618]),16776690),{bronze:d,mahogany:l,halo:p}=yi(n);n.contact(s,.093,3.914,1.607,0);let M=f(h("bottega",[645,209,378,726])),m=f(h("shutters",[140,358,259,432])),x=3.814;c(s,0,-.947,"",({box:b,add:v,panel:S})=>{b(13467731,0,-4.091,0,3.97,8.18,1.931),b(u,0,2.486,0,3.97,4.972,1.931);for(let _ of[-1.931,1.931]){b(t,_,2.434,0,.169,4.875,2.019);for(let g of[-.761,.761])b(t,_,-4.88,g,.169,9.761,.36);let w=Math.sign(_);S(f(h("stone",[629,629,623,623])),_*1.045,3.721,0,.677,.677,w*Be/2),b(Ss,w*2.024,1.995,0,.115,1.527,.887),S(m,w*2.085,1.995,0,.824,1.409,w*Be/2);for(let g of[1.211,2.779])b(t,w*2.045,g,0,.264,.126,1.12)}for(let[_,w,g]of[[4.738,4.074,2.13],[4.844,4.213,2.24],[4.943,4.356,2.362]])b(t,0,_,0,w,.128,g);for(let _ of[-1,1]){b(Ss,_*1.071,5.235,0,2.332,.194,2.449,-_*.265);for(let w=-5;w<=5;w++){let g=new se(.122,.122,2.342,12).rotateZ(Be/2-_*.265);v([14310192,13517862,15170618][(w+5)%3],g,_*1.083,5.349,w*.223)}}v(11549734,new se(.144,.144,2.543,14).rotateX(Be/2),0,5.662,0)});let y=[];for(let b of[-1,1]){let _=function(g,T){return new se(g,g,T,48).rotateX(Be/2)},w=function({add:g},T,A,E){g(Ss,_(E,.179),0,A,.074*b),g(Ve,_(E*.993,.066),0,A,.163*b),g(T,new Tn(E*.979,64).rotateY(S),0,A,.199*b),g(Fn,new ae(E*.966,E*.029,7,54),0,A,.193*b)},v=-.947+b*.974,S=b>0?0:Be;c(s,0,v,"passage",g=>{let{box:T,curve:A,add:E,panel:R}=g,F=Gi(E),B=new yn;B.moveTo(-.949,0),B.lineTo(.949,0),B.lineTo(.949,1.977),B.absellipse(0,1.977,.949,.748,0,Be),B.closePath();let N=new la(B,24),{position:z,uv:O}=N.attributes;for(let V=0;V<O.count;V++)O.setXY(V,z.getX(V)/1.898+.5,z.getY(V)/2.725);E(M,N.rotateY(S)),T(ln,0,1.357,b*.018,.027,2.71,.037),T(6570785,0,1.897,b*.019,1.849,.06,.04),T(d,0,1.922,b*.052,1.849,.016,.024);for(let V=1;V<10;V++){let nt=V*Be/10,ut=.888*Math.cos(nt),lt=.719*Math.sin(nt),Et=Math.hypot(ut,lt);T(Ve,ut/2,1.95+lt/2,b*.035,Et,.018,.028,Math.atan2(lt,ut))}for(let V of[-1,1]){let nt=1.077*V;T(t,nt,.992,b*.055,.316,1.989,.206),T(t,nt,1.995,b*.069,.415,.106,.255);for(let ot of[.047,.482,.972,1.453,1.937])T(Zs,nt,ot,b*.063,.325,.026,.227);let ut=V*.093,lt=2446154;for(let ot of[.043,.818])T(lt,ot*V,.936,b*.036,.059,1.826,.058);for(let ot of[.139,.767,1.777])T(lt,V*.439,ot,b*.035,.773,.058,.058);for(let ot of[.172,.724])for(let[pt,j]of[[.454,.482],[1.295,.804]])T(lt,V*ot,pt,b*.022,.043,j,.036),T(7636566,V*ot,pt,b*.046,.011,j,.011);T(l,ut,1.09,b*.052,.099,.438,.031);for(let ot of[.304,1.541])T(ln,V*.764,ot,b*.062,.204,.044,.031),F(Fn,V*.718,ot,b*.079,.019);A(Ve,.023,[[ut,.932,0],[ut,.975,b*.101],[ut,1.2,b*.101],[ut,1.237,0]]);for(let ot of[.926,1.247])F(Fn,ut,ot,.035*b,.043);let Et=1.509*V;A(ln,.024,[[Et,2.382,0],[Et,2.637,.15*b],[Et,2.603,.302*b],[Et,2.497,.303*b]]),E(ln,new ai(.158,.143,6),Et,2.436,.303*b),E(o,new se(.112,.072,.216,6),Et,2.263,.303*b),F(Ve,Et,2.149,.303*b,.091,.055,.091),F(ln,Et,2.084,.303*b,.036);for(let ot of[-.078,.078])T(ln,Et+ot,2.275,b*.345,.019,.251,.019);r&&(R(p,Et,2.263,b*.426,1.411,1.411,S),R(p,Et,2.259,b*.029,2.789,3.88,S))}for(let V=0;V<13;V++){let nt=new yn,ut=V*Be/13,lt=(V+1)*Be/13;nt.absellipse(0,1.977,1.243,1.02,ut,lt),nt.absellipse(0,1.977,.915,.716,lt,ut,!0),nt.closePath();let Et=V===6?.242:.186,ot=new zn(nt,{depth:Et,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:24}),{position:pt,uv:j}=ot.attributes;for(let Y=0;Y<j.count;Y++){let ht=(pt.getX(Y)+1.32)/2.661,$=(pt.getY(Y)-1.88)/1.206;j.setXY(Y,ht,$)}E(V===6?Zs:t,ot.rotateY(S),0,0,-b*.018)}w(g,a[r?"sun":"moon"],2.134,.361)}),c(s,x,v,"stationClock",g=>{let{add:T,box:A}=g,E=Gi(T);w(g,a.clock,0,.758),T(d,new ae(.764,.036,6,54),0,0,b*.125);for(let R=0;R<2;R++){let F=R*Be+.613;T(16774853,new ae(.713,.008,4,16,.615).rotateZ(F),0,0,b*.234)}for(let R of[-.532,.532]){T(ln,_(.101,.088),R,-.792,.064*b),A(Ve,R,-.792,.178*b,.047,.05,.23);for(let F of[-.062,.062])T(Fn,new ae(.058,.023,7,18),R+F,-.792,.302*b)}for(let R=0;R<12;R++){let F=R*Be/6;E(Ve,.76*Math.sin(F),.76*Math.cos(F),b*.08,.057)}E(Ve,0,0,.259*b,.059),E(Fn,0,0,.307*b,.025)});for(let[g,T]of[.323,.515].entries()){let A=i(ln,s,x,v+(.226+g*.021)*b,.053-g*.018,T,.014,!1);y.push({hand:A,s:b,i:g,len:T})}c(s,0,v,"",({panel:g,curve:T,add:A})=>{for(let E of[-1,1]){let R=f(e[E>0?3:5],16777215,!0),F=new Qt(1.46,1.934,10,5),B=F.attributes.position;for(let N=0;N<B.count;N++){let z=B.getX(N),O=B.getY(N);B.setZ(N,b*(.061*Math.sin(11*z+O)-Math.max(0,E*z-.433)*.627))}F.computeVertexNormals(),A(R,F,1.453*E,3.977,b*.223),T(6373922,.023,[[E*1.817,.4,b*.173],[E*1.815,2.459,b*.159],[E*1.234,3.156,b*.26],[E*.992,4.607,b*.126]]);for(let N=0;N<3;N++){let z=E*(1.825-.188*N),O=2.934+N*.205;A(R,new Qt(.722,.942).rotateY(E*.41).rotateZ(E*.35),z,O,b*.302)}g(f(h("stone",[629,629,623,623])),1.077*E,1.712,b*.173,.219,.219,S)}})}return b=>{let v=240+b.clocks[r?1:0]*5;for(let{hand:S,s:_,i:w,len:g}of y){let T=v*Be/(w?30:360)*_;S.position.x=s+Math.sin(T)*g/2,S.position.y=x+Math.cos(T)*g/2,S.rotation.z=-T}}}function Hp(n){let{kit:t,zone:e,ground:i,pietra:s,plaster:r,flat:o,silhouette:a,sprite:c,girl:h,bushes:f,pot:u}=n;e("station"),i(-.135,14.135,-.17,7.17,0,s),M_(t,r),v_(t);for(let p of[.047,13.953])u(p,6.982,.969,0,.891);u(4.946,.359,0,2,.783),u(8.862,.377,0,0,.845);let d={};for(let p of["clock","sun","moon"]){let M=a(512,512,m=>Vp(m,p));M.colorSpace=tn,d[p]=o(M)}let l=[];for(let p of[!0,!1]){e(p?"night":"day");let M=p?2:12,m=14-M,x=p?-1:1,y=o(null,{color:p?16772767:16769698});if(p){let b=t.own(yi(t).halo.clone());b.opacity=.23,t.model(0,0,0,"",({add:v})=>{for(let[S,_,w,g]of[[M,1.388,6.612,4.895],[m,1.39,6.322,4.887],[7,.734,4.936,3.87]])v(b,new Qt(w,g).rotateX(-Be/2),S,.013,_)},!1)}l.push(w_(n,M,p,y,d)),S_(t,m,x,r,y,f),Yd(t,m+x*2.54,1.907,.171,x,"bell");for(let b of[-1,1])u(M+b*1.588,.413,0,1,1.264);p&&c(h,10.67,0,2.11,1.48,"lina")}return l}var qe=Math.PI,ii=13074734,_i=16763491,ji=1591363,Jr=2651498,T_=8865315;function Wp({kit:n,ground:t,plaster:e,mural:i,tile:s,roof:r}){let{map:o,model:a,paint:c,contact:h}=n,f=o("corte");for(let[m,x,y]of[[10,19.45,-7],[19.45,21.65,-5.4],[21.65,22,-7]]){let b=t(m,x,y,0,r,f);b.material.map.offset.x=(m-10)/3}let u=i(s,18,r+.019,-.46,.81,.81);u.rotation.x=-qe/2,u.position.y=r+.019,A_(n,r),E_(n,e,r),L_(n,r),h(13.3,-4.91,2.55,1.05,r);for(let m of[12.51,14.14])for(let x of[-4.64,-5.16])h(m,x,.342,.226,r);let d=c(o("orchard",[1030,311,268,11]));for(let m of a(13.3,r,-4.91,"bench",x=>R_(x,d)))m.rotation.y=.114;h(18.34,-5.28,1.64,1.57,r);for(let[m,x]of[[18.46,-4.74],[18.75,-5.65],[17.81,-5.44]])h(m,x,.344,.222,r);let l=c(o("orchard",[1206,539,7,38]));a(18.34,r,-5.28,"lens",m=>P_(m,l)),h(11.15,-4.99,2.61,2.03,r),a(11.15,r,-4.99,"rooflight",m=>I_(m,c(o("orchard",[170,640,550,240])),d));let p=c(o("lemon",[701,367,133,117])),M=c(o("lemon",[1191,308,185,150]));for(let[m,x,y,b,v,S]of[[10,-.12,.98,.94,p,2],[22,-.12,.98,.94,p,2],[16.71,-6.18,0,1.36,M,3],[17.22,-6.02,0,.76,p,2],[10.53,-6.35,0,1.13,M,2],[21.44,-1.05,0,1.04,M,3]]){h(m,x,y?.48:1.34,y?.48:1.21,r+y);let _=c(n.sprigs[S],16777215,!0);for(let w of a(m,r+y,x,"",g=>C_(g,v,_)))w.scale.setScalar(b)}}function A_({own:n,part:t,model:e},i){let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d"),o=421,a=()=>(o=o*16807%2147483647)/2147483647;function c(u,d,l,p,M,m){r.globalAlpha=m,r.beginPath(),r.ellipse(u,d,l,p,M,0,2*qe),r.fill()}r.fillStyle="white";for(let[u,d,l,p]of[[130,240,195,230],[283,334,216,183],[422,264,226,166],[616,207,135,174],[641,392,127,131],[354,572,128,95],[126,492,115,101]])for(let M=0;M<47;M++){let m=a()*2*qe,x=Math.sqrt(a()),y=u+l*x*Math.cos(m),b=d+p*x*Math.sin(m);for(let v=0;v<28;v++){let S=a()*2*qe,_=a()*75;c(y+_*Math.cos(S),b+_*Math.sin(S),7+a()*13,3+a()*6,S,.25+a()*.64)}}r.globalCompositeOperation="destination-out";for(let u=0;u<224;u++){let d=a()*750,l=a()*670;for(let p=0;p<7;p++)c(d+a()*44,l+a()*36,8+a()*12,4+a()*8,a()*qe,.66)}r.globalCompositeOperation="destination-in",r.globalAlpha=1;for(let[u,d]of[[1024,0],[0,768]]){let l=r.createLinearGradient(0,0,u,d);for(let[p,M]of[[0,0],[.055,1],[.845,1],[1,0]])l.addColorStop(p,"rgba(255,255,255,"+M+")");r.fillStyle=l,r.fillRect(0,0,1024,768)}let h=n(new be({map:n(new On(s)),color:2563134,transparent:!0,opacity:.492,depthWrite:!1})),f=t(new Qt(8.93,6.7).rotateX(-qe/2),h,14.55,i+.012,-3.5,1,1);f.userData.figure=!0,e(0,i+.018,0,"",({add:u})=>{for(let[d,l,p]of[[11.88,-4.186,7],[14.112,-3.419,6],[15.213,-5.18,9],[16.536,-5.62,6],[12.39,-1.217,4],[18.974,-4.81,12],[21.681,-3.46,7],[10.764,-1.792,7]])for(let M=0;M<p*3;M++){let m=a()*2*qe,x=.14+a()*1.12,y=d+Math.cos(m)*x,b=l+Math.sin(m)*x;if(y<10.36||y>21.64||b>-.38)continue;let v=new ke(1,5,3).scale(.033,.009,.057).rotateX(.131).rotateY(m);u(d>18||a()<.46?14420568:a()>.39?15181593:9605924,v,y,.002*a(),b)}},!1)}function E_({model:n,map:t,paint:e,sprigs:i},s,r){let o=e(i[1],16777215,!0),a=e(t("stone",[650,52,581,124]));n(0,r,0,"",({add:c,box:h,bead:f})=>{let u=[[.082,0],[.08,.05],[.05,.09],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]],d=new In(u.map(p=>new It(...p)),8);function l(p,M,m,x){let y=m-p,b=x-M,v=Math.abs(y||b),S=Math.floor(v/.38),_=Math.ceil(v/1.4);for(let w=0;w<_;w++){let g=(w+.5)/_;for(let[T,A,E]of[[.12,.24,.31],[.81,.14,.36]])c(a,new Ie(v/_,A,E).rotateY(y?0:qe/2),p+g*y,T,M+g*b)}for(let w=1;w<S;w++)c(s,d.clone(),p+y*w/S,.24,M+b*w/S)}for(let[p,M]of[[10,17],[19,22]])l(p,-.12,M,-.12);l(10,-6.95,19.45,-6.95);for(let p of[10,22])l(p,-6.95,p,-.12);for(let[p,M]of[[10,-.12],[13.52,-.12],[17,-.12],[19,-.12],[22,-.12],[10,-6.95],[16.61,-6.95],[19.45,-6.95],[22,-6.95]])h(s,p,.45,M,.38,.9,.38),h(s,p,.92,M,.47,.12,.47);for(let p of[10,13.52,17,19,22])c(o,gr(1.04,.99,0,.16),p,.54,.114),c(o,gr(.86,.74,qe,.18),p,.62,-.34);for(let p of[-1,1]){let M=20.55+p*1.156,m=20.55+p*.89;h(s,M,-.845,-6.21,.242,2,1.62),h(s,M,-1.364,-7.866,.242,1.054,1.793),h(s,M,-.476,-7.866,.242,.951,2.192,0,-Math.atan(.5)),h(ji,m,-.197,-7.636,.073,.071,2.69,0,-Math.atan(.5));for(let x=0;x<=4;x++){let y=.391-.291*x,b=-6.46-.582*x;h(ji,m,y-.427,b,.045,.871,.045),f(ii,m,y,b,.057)}}h(s,20.55,-1.74,-9.41,2.47,.41,1.34),h(s,19.394,-1.36,-9.41,.242,1.16,1.34),h(s,20.55,-1.604,-10.08,2.47,.661,.25),h(ii,20.55,-.655,-10.08,2.47,.073,.093);for(let p=-5;p<=5;p++)h(ji,20.55+p*.23,-.967,-10.08,.041,.662,.041);for(let p=0;p<10;p++){let M=-.17*p,m=-5.57-.34*p;h(12413511,20.55,M-.21,m,2.11,.42,.34),h(a,20.55,M-.025,m,2.11,.058,.337),h(16569496,20.55,M-.022,m-.155,2.01,.047,.048)}})}function gr(n,t,e,i,s=0){let r=new Qt(n,t,6,4),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)*2/n,h=o.getY(a)*2/t;o.setZ(a,i*(1-c*c-h*h*.64))}return r.computeVertexNormals(),r.rotateX(s).rotateY(e)}function C_({turn:n,add:t,curve:e},i,s){for(let[c,h]of[[.046,.187],[.356,.276],[.461,.22]])t(ii,new ae(h,.012,6,24).rotateX(qe/2),0,c,0);let r=n(i,[[.155,0],[.19,.025],[.19,.067],[.273,.18],[.292,.29],[.268,.385],[.214,.43],[.216,.49],[.186,.49],[.181,.43]],0,0,0);n(5386531,[[.185,.456],[.102,.471],[0,.47]],0,0,0);let{position:o,uv:a}=r.attributes;for(let c=0;c<a.count;c++)a.setXY(c,.5+.473*o.getX(c)/.292,o.getY(c)/.49);for(let c=0;c<4;c++){let h=qe*c/2+.21,f=Math.sin(h),u=Math.cos(h);e(4350237,.017,[[.043*f,.452,.043*u],[.089*f,.582,.089*u],[.267*f,.69,.267*u]],5),t(s,gr(.87,.668,h,.174,-.26),.146*f,.661+.056*(c%2),.146*u),t(s,gr(.436,.457,h,.066,-.63),.069*f,.623,.069*u)}t(s,gr(.81,.65,.24,.12).rotateX(-1.28),0,.819,0)}function R_({box:n,curve:t,bead:e,turn:i},s){for(let r of[-1,1]){let o=.82*r;for(let a of[-.24,.24])i(ji,[[.068,0],[.064,.044],[.04,.07],[.028,.29],[.051,.4],[.045,.48]],o,0,a),i(ii,[[.066,.027],[.066,.055],[.046,.075]],o,0,a),e(_i,o,.468,1.29*a,.027);n(ji,o,.45,0,.103,.1,.61),t(Jr,.033,[[o,.48,.239],[o,.72,.218],[o,.732,-.14],[o,.92,-.26],[o,.77,-.27],[o,.48,-.25]]),t(ji,.033,[[o,.49,-.25],[o,.959,-.27],[o*.67,1.056,-.27],[o*.31,1.226,-.27],[0,1.29,-.27]]);for(let[a,c]of[[0,1],[1,.76],[2,.57]]){let h=r*(.234+a*.235),f=.919-.053*a;t(Jr,.022,Array.from({length:24},(u,d)=>{let l=.276*(1-d/30)*c,p=d*.32-qe/2;return[h+Math.cos(p)*l*r,f+Math.sin(p)*l,-.27]}),24),e(ii,h,f,-.27,.035)}e(_i,o,.731,.213,.044),t(Jr,.017,[[o,.413,-.174],[o,.217,.032],[o,.293,.143],[o,.407,.078]]),t(Jr,.014,[[0,.861,-.27],[r*.074,.943,-.27],[r*.071,.885,-.27]]);for(let a of[-.243,.243])i(Jr,[[.03,.136],[.052,.162],[.045,.185],[.03,.204]],o,0,a),i(_i,[[.052,.16],[.052,.174]],o,0,a);t(ji,.017,[[o,.492,.021],[o,.644,.086],[o,.69,.178],[o,.633,.198],[o,.628,.17]]),t(Jr,.021,[[o,.112,.239],[o*.871,.271,.239],[o*.67,.394,.239],[o*.618,.311,.239],[o*.722,.301,.239]]),t(Jr,.019,[[0,.741,-.27],[r*.13,.952,-.27],[r*.104,1.115,-.27],[0,1.172,-.27]]),t(ii,.012,[[o,.961,-.269],[o*.654,1.08,-.269],[o*.3,1.249,-.269],[0,1.312,-.269]])}n(s,0,.423,0,1.78,.074,.55);for(let r=-2;r<=2;r++)n(s,0,.497,.115*r,1.78,.07,.098);n(ii,0,.493,.282,1.78,.023,.016),n(ji,0,.666,-.26,1.69,.052,.052),n(ji,0,.94,-.27,.035,.66,.04),e(_i,0,1.287,-.27,.044),e(ii,0,1.131,-.267,.041,.075,.051),n(14987628,.27,.632,.018,.43,.252,.031,0,-.786),n(16774356,.27,.643,.029,.43,.252,.022,0,-.786);for(let r of[-1,1])t(10966555,.007,[[.27+.21*r,.739,-.049],[.27,.632,.057]],2),t(13866590,.004,[[.27+.21*r,.565,.127],[.27+.074*r,.665,.023]],2);e(11215120,.27,.633,.062,.037,.032,.028),e(15697197,.27,.649,.082,.015,.012,.01)}function P_({add:n,turn:t,curve:e,bead:i},s){let r=[];for(let a=0;a<3;a++){let c=2*qe*a/3+.22,h=.553*Math.sin(c),f=.553*Math.cos(c),u=p=>new W(h*(1-.86*p),.016+1.252*p,f*(1-.86*p)),d=u(1).sub(u(0)),l=new qi().setFromUnitVectors(new W(0,1,0),d.clone().normalize());for(let[p,M,m,x]of[[T_,0,1,.037],[ii,0,.071,.044],[_i,.32,.386,.052],[ii,.9,1,.049]])n(p,new se(x,x*.91,(m-M)*d.length(),10).applyQuaternion(l),...u((M+m)*.5));i(ii,h,.025,f,.06,.025,.06);for(let[p,M,m]of[[.092,.04,.019],[.338,.055,.013],[.87,.046,.039],[.94,.054,.019]])n(p<.14?_i:9194005,new se(M,M,m,12).applyQuaternion(l),...u(p));r.push([...u(.35)])}for(let a=0;a<3;a++)e(ii,.015,[r[a],r[(a+1)%3]],2),e(ii,.012,[r[a],[0,.482,0]],2);t(ji,[[.041,.407],[.056,.445],[.056,.48],[.026,.5],[.025,1.237]],0,0,0);for(let a of[-1,1])e(ii,.022,[[0,1.274,0],[0,1.345,a*.147],[0,1.556,a*.145]]),i(_i,0,1.553,a*.151,.045);t(ii,[[.124,1.209],[.124,1.287],[.074,1.308],[.074,1.44],[.107,1.45],[.107,1.49]],0,0,0);for(let a of[-.092,.092])i(_i,0,1.375,a,.058);function o(a,c,h,f){let u=new se(f,f,h-c,28),d=u.attributes.uv;if(a===s)for(let l=0;l<d.count;l++){let p=.49-.43*Math.sin(d.getX(l)*2*qe);d.setXY(l,d.getY(l),p)}n(a,u.translate(0,(c+h)/2,0).rotateZ(-1.27).rotateY(-.61),0,1.565,0)}o(s,-.68,.66,.091),o(s,-.32,.649,.122),o(_i,-.603,-.59,.101),o(_i,.56,.576,.132),o(ji,-.759,-.64,.063);for(let[a,c]of[[-.676,.105],[-.338,.137],[-.119,.139],[.217,.138],[.624,.156]])o(8208660,a-.026,a+.027,c),o(_i,a-.018,a+.013,c+.009);o(ii,.65,.713,.157),o(1256770,.712,.717,.132),o(3700370,.718,.722,.104),i(16772557,.541,1.823,.411,.021),o(_i,-.784,-.746,.078),o(1126728,-.789,-.781,.059)}function I_({add:n,box:t,bead:e},i,s){let r=Math.atan2(.56,.64),o=Math.hypot(.56,.64);t(10306598,0,.111,0,1.665,.222,1.472);for(let a of[-1,1])for(let c=-3;c<=3;c++)t(c%2?10505264:12804153,c*.238,.118,a*.74,.234,.208,.032);for(let a=-5;a<=5;a++){let c=a*.151;n(14574373,new se(.075,.075,1.49,9,1,!0,qe/2,qe).rotateX(qe/2),c,.221,0);for(let h of[-1,1]){let f=new ms(.056,.075,9,1,0,qe);n(16750929,f.rotateY(h<0?qe:0),c,.221,.747*h),n(6563608,new Tn(.056,9,0,qe).rotateY(h<0?qe:0),c,.221,.748*h)}}t(s,0,.308,0,1.55,.072,1.28),t(s,0,.865,0,1.6,.08,.096);for(let a of[-1,1]){for(let f=0;f<4;f++){let u=new Qt(.366,o),d=u.attributes.uv;for(let l=0;l<4;l++){let p=(f+.085+.83*d.getX(l))/4,M=d.getY(l);d.setXY(l,M?.052+.588*p:.387+.545*p,M?.819+.115*p:.049+.19*p)}n(i,u.rotateX(r-qe/2).rotateY(a<0?qe:0),a*(f-1.5)*.374,.594,.32*a)}for(let f=-2;f<=2;f++){let u=f*.374;t(ji,u,.596,.32*a,.053,.09,o+.04,0,r*a),t(_i,u,.632,.354*a,.017,.027,o+.01,0,r*a)}t(Jr,0,.613,.342*a,1.543,.041,.047,0,r*a),t(_i,0,.338,.641*a,1.536,.017,.012);for(let f of[-.64,0,.64]){let u=f?.394:.971;t(ii,a*.751,u-.07,f,.086,.113,.086),e(_i,a*.751,u,f,.063)}let c=new Tn(1,3,qe/2).scale(.74,.373,1),h=c.attributes.uv;for(let f=0;f<h.count;f++)h.setXY(f,.435+.085*h.getX(f),.273+.25*h.getY(f));n(i,c.rotateY(a*qe/2),a*.74,.494,0)}}function L_({model:n,contact:t,map:e,paint:i,intact:s,sprigs:r,own:o},a){let c=e("orchard",[297,348,61,93]);c.wrapS=c.wrapT=xn;let h=i(c),f=i(r[0],16777215,!0),u=i(r[0],10204316,!0),d=i(r[3],16777215,!0),l=i(e("bloom",[435,345,77,88])),p=i(e("bloom",[74,260,53,67]));t(13.36,-5.96,2.82,1.84,a),t(15.02,-5.69,1.16,.54,a);let M=[-1.45,2.596,.11],m=o(h.clone());function x(S,[_,w,g],T=!1){let A=new sn(new Float32Array(S.attributes.position.count*3),3),E=S.attributes.position;for(let R=0;R<A.count;R++)T&&E.getX(R)>_?A.copyAt(R,E,R):A.setXYZ(R,_,w,g);S.setAttribute("cluster",A)}let y=n(13.36,a,-5.97,"",({add:S,curve:_,turn:w})=>{w(12015928,[[.75,0],[.78,.113],[.8,.123],[.8,.17],[.695,.17],[.69,.1]],-.227,0,0),w(6633766,[[.699,.099],[0,.099]],-.227,0,0);function g(T,A,E,R){let F=new ei(E.map(ut=>new W(...ut))),B=E.length*4,N=16,z=F.getLength(),O=new ci(F,B,1,N),V=O.attributes.position,nt=new W;for(let ut=0;ut<=B;ut++){let lt=ut/B,Et=F.getPointAt(lt);for(let ot=0;ot<=N;ot++){let pt=ut*(N+1)+ot,j=(T+(A-T)*lt)*(1+.11*Math.sin(ot/N*qe*8+5*lt));nt.fromBufferAttribute(V,pt).sub(Et).multiplyScalar(j).add(Et),O.attributes.uv.setXY(pt,Math.max(2,Math.round(T*6)*2)*ot/N,z*lt*1.45),V.setXYZ(pt,nt.x,nt.y,nt.z)}}O.computeVertexNormals(),R?x(S(m,O),R,!0):S(h,O)}for(let T=0;T<8;T++){let A=Math.cos(T*.785),E=Math.sin(T*.785)*.72;g(.166,.022,[[A*.25-.176,.68,E*.25],[A*.373-.259,.217,E*.38],[A*.73-.227,-.023,E*.8]])}g(.443,.119,[[-.302,0,0],[-.192,.741,.004],[.33,1.602,.054],[.865,2.294,.121],[1.317,3.594,.196]]),g(.118,.031,[[-.417,.217,.231],[-.442,.613,.161],[-.174,1.14,.199],[.017,1.45,.173]]),g(.118,.051,[[-.081,.261,.373],[.038,.621,.211],[.105,.939,.194],[.371,1.381,.108]]),g(.106,.017,[[.813,2.18,.347],[1.114,2.259,.347],[1.348,2.21,.328]]),g(.236,.049,[[.19,1.56,0],[-.293,2.177,.025],M,[-2.104,2.83,.095]],M),g(.17,.06,[[-.27,2.187,.02],[-.66,2.747,.51],[-.633,3.14,.89]],M),g(.21,.047,[[.52,1.872,.13],[1.24,2.164,.26],[1.77,2.202,.28],[2.58,2.623,.346],[2.855,3.339,.41]]),g(.103,.021,[[2.55,2.631,.342],[3.12,2.814,.146],[3.614,3.221,.133]]),g(.119,.042,[[1.937,2.288,.28],[2.01,2.82,-.46],[2.38,3.097,-.67]]),g(.164,.044,[[.72,2.142,.12],[.45,2.816,-.62],[.183,3.316,-1.01]]),g(.114,.027,[[.954,2.724,.131],[1.593,3.031,.287],[2.137,3.606,.519]]),g(.118,.023,[[-.91,2.417,.097],[-1.14,2.984,-.26],[-1.779,3.273,-.61]]),g(.097,.021,[M,[-1.672,2.481,.461],[-2.159,2.566,.936]],M),g(.096,.035,[[-.788,2.394,.013],[-.562,2.958,-.368],[-.724,3.511,-.388]]);for(let T of[[[.06,1.391,.328],[.095,1.489,.305],[.135,1.561,.295],[.2,1.561,.33],[.217,1.521,.357],[.167,1.485,.345],[.101,1.485,.309]],[[.136,1.485,.329],[.166,1.391,.386]],[[.239,1.476,.388],[.274,1.476,.382],[.309,1.476,.365]],[[.292,1.515,.384],[.258,1.438,.376]],[[.482,1.561,.31],[.448,1.464,.291],[.407,1.391,.278],[.32,1.391,.328]]])_(6434839,.019,T,T.length*2),_(16765065,.013,T.map(([A,E,R])=>[A,E,R+.012]),T.length*2)}),b=n(13.36,a,-5.97,"swing",D_);s(b,15.02,a+2.21,-5.69,1.13);for(let S of b)S.renderOrder=3;let v=n(13.36,a,-5.97,"",({add:S})=>{for(let g=0;g<8;g++){let T=g*qe/4;S(d,gr(.684,.461,T,.12,-.294),-.227+.608*Math.sin(T),.243,.615*Math.cos(T))}let _=[[-2.114,2.673,.53,.781,.649,.795,M],[-1.856,3.016,-.368,.992,.684,.781],[-1.119,3.28,-.617,.987,.733,.92],[-.687,3.165,.769,.87,.719,.78],[-.209,3.583,-.326,1.226,.827,1.116],[.472,3.247,-1.03,1.077,.641,.966],[.751,3.663,.731,1.078,.795,1.021],[1.525,3.781,-.347,.994,.934,.938],[2.078,3.259,-.95,.864,.788,.927],[2.413,3.996,.517,.947,.858,.956],[3.087,3.763,-.26,1.06,.889,1.04],[3.558,3.031,.407,.841,.649,.864]];function w(g,...T){x(S(...T),g[6]||g)}for(let g of _){let[T,A,E,R,F,B]=g,N=Math.atan2(T-.47,E*2);for(let z=0;z<5;z++){let O=N+z*2*qe/5,V=.153*Math.sin(6*T+4*z);w(g,z===3?u:f,gr(1.469*R,1.886*F,O,.288,-.248+V),T+.46*R*Math.sin(O),A+V,E+.464*B*Math.cos(O))}w(g,u,gr(1.627*R,1.492*B,N,.26,.859),T,A-.346*F,E),w(g,f,gr(1.626*R,1.477*B,N,.33,-1.139),T,A+.422*F,E)}for(let[g,T,A,E]of[[-2.567,2.382,.861,.103],[-2.143,2.571,1.135,.138],[-1.59,2.422,.688,.12],[-1.452,3.181,.517,.114],[-1.014,2.782,1.174,.129],[-.737,2.969,1.363,.111],[-.352,2.683,1.131,.119],[-.217,3.537,.744,.135],[.419,3.199,1.303,.129],[.752,3.272,1.592,.097],[1.092,3.393,1.528,.124],[1.621,3.154,.947,.118],[2.166,3.485,1.069,.124],[2.399,3.624,1.186,.106],[2.978,2.991,.763,.117],[3.276,2.786,.943,.128],[3.51,2.723,1.076,.111],[3.92,2.836,.813,.119],[-1.61,2.641,-.933,.132],[-.736,2.91,-1.351,.111],[.648,2.834,-1.702,.128],[1.609,2.945,-1.357,.117],[2.47,2.863,-1.476,.11],[3.245,2.881,-.903,.137]]){let R=.48*Math.sin(29*g),F=new ke(1,10,8),B=F.attributes.position;for(let O=0;O<B.count;O++){let V=B.getY(O);F.attributes.uv.setXY(O,.502+.438*B.getX(O),.536+.444*V),B.setY(O,1.234*V+.191*V**11)}F.computeVertexNormals();let N=([O,V,nt])=>(O-g)**2+(V-T)**2+(nt-A)**2,z=_.reduce((O,V)=>N(O)<N(V)?O:V);w(z,l,F.scale(.93*E,.93*E,.93*E).rotateZ(R),g,T,A);for(let O of[-1,1]){let V=new ke(1,6,4).scale(1.17*E,.462*E,.169*E).rotateZ(O*.36).rotateX(.533*O);w(z,p,V,g+E*(O-Math.sin(R)),T+E*1.619,A)}}});for(let S of[...y,...v]){let _=S.material=o(S.material.clone());_.defines={..._.defines,CANOPY:1},S.geometry.hasAttribute("cluster")&&(_.defines.CLUSTER=1);let w=S.clone();w.material=o(_.clone()),w.material.transparent=!0,w.material.forceSinglePass=!0,w.material.defines={..._.defines,FADING:1},w.castShadow=!1,w.renderOrder=2,S.parent.add(w)}}function D_({add:n,curve:t}){t(13142599,.028,[[1.66,2.16,.28],[1.66,1.081,.28]]),t(16762467,.012,Array.from({length:61},(r,o)=>[1.66+.025*Math.cos(o),1.242+o*.013,.28+.025*Math.sin(o)]),60);for(let r=-1;r<=1;r++)n(r?13142599:16762467,new ae(.152,.027,6,16).rotateY(qe/2),1.66+r*.054,2.201,.28),n(13142599,new ae(.046,.016,6,12).rotateX(qe/2),1.66,1.2+r*.041,.28);n(2564135,new ae(.356,.108,10,32).rotateY(.43),1.66,.667,.28);for(let r of[-1,1])n(5128513,new ae(.327,.009,6,30).translate(0,0,.105*r).rotateY(.43),1.66,.667,.28);for(let r=0;r<34;r++){let o=r*qe/17;for(let a of[-1,1])n(4470581,new Ie(.06,.024,.069).rotateY(a*.233).translate(0,.456,a*.034).rotateZ(o).rotateY(.43),1.66,.667,.28)}n(13142599,new ae(.128,.031,6,20).rotateY(qe/2+.43),1.66,1.025,.28)}var Dn=Math.PI,Aa=25,Cn=1522492,Vi=13667121,xr=16763497,Ta=7812639,bo=16769703;function U_(n){let{model:t}=n,{mahogany:e,chestnut:i,bronze:s,steel:r,glass:o,halo:a,bulb:c}=yi(n),h=o(!1,!0),f=new Ye,u=t(0,0,0,"",({box:d,add:l,panel:p,curve:M,turn:m})=>{let x=Gi(l);d(Ta,0,-.08,0,4.65,.14,2.54),d(Ta,0,2.47,0,4.65,.14,2.54);for(let y=-6;y<=6;y++)d(y%2?i:e,0,-.009,y*.187,4.61,.028,.179),d(i,0,2.405,y*.187,4.61,.042,.185);for(let y of[-1,1]){let b=y*1.21;for(let[_,w,g]of[[.724,.018,1.327],[.79,.031,1.367],[.857,.013,1.402],[2.092,.014,1.316]])d(s,0,_,b,4.61,w,2*(g-1.21));d(i,0,.423,b,4.61,.853,.12),d(e,0,.82,b,4.61,.065,.317),d(Ta,0,.766,b,4.61,.041,.163),d(i,0,2.31,b,4.61,.26,.17),d(s,0,2.17,b,4.61,.044,.188),d(e,0,2.087,b,4.61,.133,.152);for(let _ of[-2.21,-.866,.866,2.21]){d(e,_,1.531,b,.116,1.43,.14),d(i,_,1.53,b,.083,1.34,.16);for(let w of[-1,1])d(s,_+w*.033,1.526,b,.012,1.35,.171),d(Ta,_+w*.063,1.54,b,.015,1.297,.125);for(let w of[.908,2.035]){d(s,_,w,b,.154,.063,.184),d(e,_,w+.044,b,.139,.028,.176);for(let g of[-1,1])x(xr,_+g*.047,w,y*1.112,.011),x(bo,_+g*.044,w+.004,y*1.102,.004)}d(e,_,.882,b,.142,.046,.235),d(s,_,.879,b,.162,.019,.245),d(Cn,_,1.197,y*1.122,.052,.192,.018);for(let w of[1.128,1.269])x(Vi,_,w,y*1.108,.011);M(s,.01,[[_,1.137,y*1.11],[_,1.157,y*1.057],[_,1.227,y*1.057],[_,1.26,y*1.11]],10)}for(let _=-2;_<=2;_++){let w=_*.856;d(e,w,.391,y*1.146,.786,.539,.033),d(i,w,.391,y*1.119,.739,.49,.021);for(let g of[-1,1]){d(Vi,w+g*.365,.392,y*1.104,.012,.496,.016),d(s,w,.392+g*.243,y*1.104,.729,.012,.017);for(let T of[-1,1])M(Vi,.008,[[.181,.239],[.236,.201],[.242,.145],[.294,.157],[.362,.114]].map(([E,R])=>[w+g*E,.391+T*R,y*1.096]),6)}l(s,new ae(.097,.009,5,18),w,.391,y*1.092);for(let g=0;g<8;g++){let T=g*Dn/4;d(xr,w+.051*Math.cos(T),.391+.051*Math.sin(T),y*1.09,.074,.011,.014,T)}}for(let _ of[-1.534,0,1.534]){let w=_===0?.853:.651;p(h,_,1.447,b,2*w,1.183,y===1?Dn:0);let g=new yn;g.moveTo(-w,1.712),g.bezierCurveTo(-.946*w,2.094,.946*w,2.094,w,1.712),g.lineTo(w,2.106),g.lineTo(-w,2.106),g.closePath(),l(e,new zn(g,{depth:.091,bevelEnabled:!1,curveSegments:18}),_,0,b-.046);for(let[T,A,E]of[[i,.041,0],[s,.011,-.028],[xr,.005,-.017]])M(T,A,[[-1,1.701],[-.966,1.78],[-.788,1.89],[-.475,1.956],[0,1.981],[.475,1.956],[.788,1.89],[.966,1.78],[1,1.701]].map(([F,B])=>[_+F*w,B+E,b-y*(.041-E)]),28);for(let T of[-1,1]){let A=_+T*(w-.094);l(s,new ae(.046,.007,5,18),A,1.953,y*1.148),x(xr,A,1.953,y*1.144,.027,.027,.016)}}let v=y*2.23;d(i,v,.42,0,.13,.84,2.42),d(e,v,2.31,0,.14,.28,2.44);for(let _ of[-.896,0,.896])p(h,v,1.53,_,_===0?1.199:.55,1.285,Dn/2);for(let _ of[-.61,.61]){d(e,v,1.53,_,.13,1.41,.113),d(s,v,1.53,_,.15,1.43,.019);for(let w of[.941,2.099])d(s,v,w,_,.158,.062,.156),x(xr,v-y*.083,w,_,.014);for(let w of[-1,1])M(s,.016,[[v,1.944,_],[v,2.061,_+.048*w],[v,2.139,_+.206*w]])}d(e,v,.863,0,.229,.098,2.38),d(s,v,.912,0,.239,.019,2.391),d(s,v-y*.367,.387,0,.571,.022,2.24),d(Vi,v,2.17,0,.18,.052,2.43);for(let _=0;_<5;_++){let w=_%2?i:e,g=v-y*(.181-_*.01);l(w,new Ie(2.228,.072,.084).rotateY(Dn/2),g,.517+_*.08,0),l(i,new Ie(2.221,.05,.1).rotateY(Dn/2),v-y*(.172+_*.106),.451,0);for(let T of[-.936,.936])x(Vi,g-y*.045,.517+_*.08,T,.009,.017,.017),x(xr,v-y*(.172+_*.106),.478,T,.013,.004,.013)}d(e,v-y*.367,.398,0,.566,.068,2.23);for(let _ of[-.963,.963])d(r,v-y*.31,.194,_,.15,.39,.15),d(Cn,v-y*.118,.642,_,.056,.368,.105),M(s,.024,[[v-y*.167,.731,_],[v-y*.522,.724,_],[v-y*.571,.655,_],[v-y*.563,.461,_]],12),d(i,v-y*.344,.745,_,.377,.044,.077);d(e,y*1.348,2.325,0,.111,.14,2.361);for(let _ of[-.84,.84]){for(let w of[2.081,2.266])d(s,y*1.348,w,_,.072,.03,.064);d(Ta,y*1.348,2.183,_,.047,.231,.045),l(s,new ae(.079,.014,7,24),y*1.348,2.001,_),l(xr,new ae(.078,.005,6,24),y*1.348,2.001,_-Math.sign(_)*.013)}let S=y*1.543;m(s,[[0,2.398],[.131,2.366],[.118,2.31],[.044,2.287],[.032,2.172],[.126,2.134],[.142,2.079],[0,2.079]],S,0,0),x(c,S,2.035,0,.099,.103,.099),p(a,S-y*.11,2.054,0,.761,.761,y*Dn/2)}},!1);for(let d of u)d.castShadow=d.material===e||d.material===i;return f.add(...u),f}function N_({kit:n,plaster:t}){let{steel:e,bronze:i,mahogany:s}=yi(n),r=Math.atan(ie.rise),o=Math.hypot(1,ie.rise),a=Aa+9.61,c=Aa/2,h=c*ie.rise;n.model(c,h,0,"",({box:f,add:u})=>{let d=Gi(u);function l(p,M,m,x,y){f(p,0,M,m,a*o,x,y,r)}f(10706758,0,-8.13,0,a,12.98,3.13).applyMatrix4(new Ee().makeShear(ie.rise,0,0,0,0,0)),l(t,-1.676,0,.244,3.262),l(s,-1.452,0,.206,3.11);for(let p of[-1,1])l(e,-1.244,p*.132,.066,.068),l(Vi,-1.2,p*.132,.024,.051);l(Cn,-1.17,0,.049,.055);for(let p of[-1,1]){l(e,-1.187,p*.87,.33,.21),l(i,-1.007,p*.87,.073,.25),l(16769960,-.965,p*.921,.011,.112),l(t,-1.432,p*1.541,.246,.187);for(let M of[-14,-10,-6,-2,2,6,10,14])f(t,M,M*ie.rise-8.125,p*1.494,.373,12.979,.173)}for(let p=-24;p<=24;p++){let M=p*.699,m=M*ie.rise;f(s,M,m-1.309,0,.215,.165,2.816,r);for(let x of[-1.078,1.078])f(Cn,M,m-1.227,x,.105,.055,.117,r);p%4===0&&u(Cn,new se(.087,.087,.145,12).rotateX(Dn/2),M,m-1.259,0)}for(let p of[-1,1]){let M=(a/2-.739)*p,m=M*ie.rise-.999;for(let x of[-.87,.87])f(Cn,M,m+.451,x,.16,.9,.208),f(Cn,M+p*.285,m+.356,x,.139,.906,.142,p*.669),u(Vi,new se(.163,.163,.174,14).rotateZ(Dn/2),M-.17*p,m+.824,x);f(Ta,M,m+.819,0,.209,.312,2.413);for(let x of[-1.101,-.691,.691,1.101])d(xr,M-p*.112,m+.819,x,.048);for(let x of[-.29,0,.29])f(bo,M-p*.111,m+.819,x,.016,.322,.104,0,.408)}},!1)}function Xp({kit:n,plaster:t,pot:e,bushes:i},s){let r=s*ie.rise,o=s===0?-1:1,a=n.paint(n.map("stone",[629,629,623,623])),c=n.paint(n.map("stone",[4,632,618,618])),{mahogany:h,bronze:f,steel:u,bulb:d,halo:l}=yi(n),p=new Ee().makeShear(ie.rise,0,0,0,0,0),M=n.model(s,r,0,"",({box:m,curve:x,panel:y,add:b})=>{let v=Gi(b);m(c,0,-6.186,4.48,7.44,12,6.002),m(t,0,-.169,4.48,7.467,.216,6.019),m(12016953,0,-.309,4.48,7.541,.082,6.083);for(let w of[-1,1]){for(let g of[1.611,3.486,5.361,7.246])m(t,w*3.721,-6.182,g,.387,12,.284);m(Cn,w*3.863,-.389,4.474,.132,.099,6.052);for(let g=0;g<5;g++)y(a,w*3.741,-1.24,2.56+g*.961,.667,.667,w*Dn/2);m(3101015,0,-.057,4.411+2.218*w,6.674,.011,.038),m(11490612,0,-.057,4.411+2.312*w,6.861,.011,.104)}m(t,0,.057,7.309,7.46,.236,.294),m(t,0,.864,7.309,7.46,.131,.308);for(let w=-9;w<=9;w++){let g=w*.389;w%3===0?(m(t,g,.454,7.309,.186,.923,.198),m(bo,g,.956,7.309,.244,.057,.27),v(Vi,g,.989,7.309,.064)):(m(Cn,g,.489,7.309,.043,.717,.043),v(Vi,g,.673,7.309,.066,.116,.066)),w!==9&&b(Cn,new ae(.149,.021,6,14),g+.194,.437,7.309)}for(let w of[-1,1]){let g=w*2.928,T=g*ie.rise;for(let A of[-1.724,2.943]){let E=A>0?-.086:T-2.152,R=3.497+T;m(t,g,(R+E)/2,A,.391,R-E,.39),m(t,g,R-.344,A,.531,.253,.49),m(u,g,R-.237,A,.57,.131,.495),m(f,g,R-.445,A,.553,.062,.481),x(Cn,.051,[[g,R-.528,A],[g-w*.238,R-.16,A],[g-w*.87,R+.011-w*.87*ie.rise,A]]),v(Vi,g,R-.615,A,.241,.062,.223),y(a,g,1.407,A-Math.sign(A)*.202,.331,.331,A>0?Dn:0),y(n.paint(i[w>0?3:4],16777215,!0),g,R-.192,A-Math.sign(A)*.28,2.179,1.619,A>0?Dn:0)}m(u,g,3.535+T,.57,.272,.199,5.762),m(Cn,w*3.616,.841,4.521,.054,.046,5.883);for(let A=0;A<=13;A++)m(Cn,w*3.616,.404,1.628+A*.446,.042,.926,.036)}m(h,0,3.757,.622,7.467,.29,5.924).applyMatrix4(p),m(12142632,0,3.947,.622,7.638,.104,6.14).applyMatrix4(p);for(let w=-15;w<=15;w++){let g=new se(.105,.105,7.633,8).rotateZ(Dn/2).applyMatrix4(p);b([14972727,12535844,15099185,13522473][(w+15)%4],g,0,4.012,.618+w*.2)}for(let w of[-1.724,2.943])m(Cn,0,3.548,w,7.209,.231,.166).applyMatrix4(p),m(Vi,0,3.427,w,7.24,.061,.187).applyMatrix4(p);for(let w of[-1.531,1.531]){let g=3.461+w*ie.rise;m(Cn,w,g-.149,-1.724,.052,.361,.044),b(f,new ai(.179,.136,8),w,g-.344,-1.724),v(d,w,g-.481,-1.724,.123,.131,.123),y(l,w,g-.481,-1.601,.57,.57)}let S=o*1.866,_=3.56+S*ie.rise;if(m(u,S,(_+2.23)/2,2.905,.102,_-2.23,.11),m(f,S,2.24,2.905,.172,.106,.15),s===0){for(let w=-5;w<=5;w++){let g=w*.639,T=2.473+.019*w*w;m(Cn,g,T,4.111,.655,.024,.021,w*.059);let A=new ai(.271,.418,3).rotateZ(Dn).scale(1,1,.132);b([12073513,16692017,2533018][(w+5)%3],A,g,T-.201,4.111)}for(let w of[-3.481,3.481]){let g=3.731+ie.rise*w,T=2.973;m(Cn,w,(g+T)/2,4.111,.044,Math.abs(g-T)+.073,.043),m(Cn,w,g,3.802,.061,.097,.774),v(xr,w,T,4.111,.072)}}},!1);for(let m of M)m.castShadow=m.material===h||m.material===t;Yd(n,s+1.411*o,r+2.28,2.905,-o);for(let m of[-1,1])e(s+m*1.917,4.398,r-.061,m*o>0?2:s===0?1:0,s===0?1.727:1.493)}function F_({kit:n,pot:t,bushes:e,plaster:i}){let{map:s,paint:r,model:o}=n,a=r(s("shutters")),{mahogany:c,bronze:h}=yi(n),f=[12469799,14645051,14114091,11352872,15365434],u=r(s("stone",[4,632,618,618])),d=[a,r(s("bottega")),r(s("doorway"))];for(let l=0;l<5;l++){let p=.83+l*5.81,M=-5.328+l%2*.779,m=p*ie.rise-1.711;o(p,m,M,"",({box:x,panel:y,add:b})=>{let v=Gi(b);x(u,0,-1.266,-1.913,5.791,12.314,3.826),y(d[l%3],0,2.422,.014,5.775,4.873),x(i,0,-.097,.373,5.788,.183,1.252),x(i,0,4.81,-1.739,5.859,.202,4.239),x(12932401,0,4.981,-1.81,5.979,.187,4.416);for(let S=-13;S<=13;S++)b(f[(S+13)%5],new se(.117,.117,4.538,8).rotateX(Dn/2),S*.217,5.068,-1.778),b(7418651,new Tn(.081,8,0,Dn),S*.217,5.068,.497);if(x(c,0,4.656,.311,5.892,.113,.133),x(Cn,0,.747,.836,5.759,.067,.086),x(12684099,0,.796,.836,5.733,.036,.088),l===1||l===4){x(5322275,0,1.614,.045,.045,2.771,.076);for(let S of[-1,1])x(9913906,S*.862,1.387,.081,.088,2.838,.152),v(Vi,S*.112,1.577,.118,.053);b(bo,new ae(.866,.063,5,32,Dn),0,2.633,.091)}for(let S of[-1,1])x(i,S*2.31,.013,.592,.212,.246,.552),x(Cn,S*2.31,.438,.836,.084,.927,.092),v(Vi,S*2.31,.959,.836,.066);for(let S=-7;S<=7;S++)x(Cn,S*.391,.369,.836,.043,.746,.043);for(let S of[-1,1])x(i,2.798*S,2.414,.018,.241,4.88,.257),x(Cn,2.846*S,.747,.42,.055,.052,.899),x(13142105,2.89*S,2.434,-1.876,.071,4.844,3.713);if(l===0||l===3)for(let S of[-1.867,0,1.867]){if(x(i,S,1.141,.111,1.082,.117,.219),S===0){let _=l===0?11871520:1532252;for(let w=-3;w<=3;w++){let g=w%2?_:bo;x(g,w*.287,3.341,.482,.288,.05,1.081,0,.187),x(g,w*.287,3.179,1.011,.288,.189,.051),b(g,new se(.142,.142,.054,14).rotateX(Dn/2),w*.287,3.103,1.011)}for(let w of[-1,1])x(Cn,w*.894,2.978,.536,.049,.05,1.168,0,-.46)}for(let _ of[-.394,.394])x(i,S+_,.977,.091,.112,.271,.143)}for(let S of[-2.693,-1.188,1.188,2.693])x(i,S,-.507,.469,.136,1.104,.213,0,.72);y(r(e[4],16777215,!0),1.68,4.171,.39,2.287,1.91)},!1);for(let x of[-1,1])t(p+x*1.648,M+.457,m,l%3,1.127)}for(let[l,p,M]of[[5.63,6.3,2.27],[9.841,7.24,2.56],[14.366,5.25,2.27],[19.219,6.01,2.61]]){let m=l*ie.rise-M;o(l,m,p,"",({box:x,add:y})=>{x(u,0,-5.526,0,4.839,10.86,3.583),x(i,0,-.082,0,4.977,.169,3.751);for(let b of[-1,1])x(13720626,0,.254,b*.986,5.081,.16,2.061,0,b*.24);y(14843979,new se(.123,.123,5.204,12).rotateZ(Dn/2),0,.511,0);for(let b of[-1,1])for(let v=-11;v<=11;v++){let S=new se(.113,.113,2.109,8).rotateX(Dn/2+.24*b);y(f[(v+11)%5],S,v*.217,.325,b*.986)}x(i,.97,.444,.783,.513,1.412,.423),x(11419685,.97,1.168,.783,.663,.139,.554)},!1)}o(Aa+5.618,Aa*ie.rise,0,"",({box:l,panel:p,add:M})=>{l(u,1.948,-2.889,0,3.898,13.844,7.74),l(i,1.813,3.972,0,4.641,.215,8.012),l(12145714,1.931,4.122,0,4.994,.157,8.247),p(a,-.01,2.058,0,7.651,3.869,-Dn/2);for(let m=-16;m<=16;m++){let x=new se(.133,.133,4.956,9).rotateZ(Dn/2);M(f[(m+16)%5],x,1.913,4.206,m*.247)}l(c,-.386,3.767,0,.337,.177,8.038),l(h,-.556,3.714,0,.024,.036,8.086);for(let m of[-2.437,0,2.437]){l(i,-.134,1.011,m,.302,.113,1.458);for(let x of[-1,1])l(bo,-.049,1.988,m+x*.734,.11,1.919,.126),l(12486729,-.115,1.998,m+x*.665,.041,1.914,.022);l(bo,-.067,2.941,m,.181,.146,1.748),l(12148025,-.112,3.047,m,.17,.065,1.659);for(let x of[-.458,.458])l(i,-.112,.857,m+x,.181,.207,.162)}for(let m of[-1,1])l(i,-.143,1.992,m*3.681,.337,4.13,.357),p(n.paint(e[m>0?5:4],16777215,!0),-.452,3.157,m*2.716,2.628,1.964,-Dn/2),l(i,-.296,.266,m*2.191,.811,.216,1.762)},!1)}function Yp(n){let{renderer:t,bay:e,line:i,kit:s}=n,r=new Ui,o=new un(55,1672/941,.045,140),a=e.clone(),c=new Ti(16772820,2.42);c.castShadow=!0,s.own(c.shadow),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-4.8,right:4.8,top:4,bottom:-4,near:.7,far:29}),c.shadow.bias=-41e-5,c.shadow.normalBias=.009;let h=U_(s);return r.add(a,c,c.target,new Oi(16775934,16764053,1.69),i,h),N_(n),Xp(n,0),Xp(n,Aa),F_(n),(f,u,d)=>{let l=Math.PI,p=.095,M=null,m=0,x=!1,y=0,b=S=>["q","e","a","d","arrowleft","arrowright","arrowup","arrowdown","w","s"].includes(S);f.onpointerdown=S=>{f.setPointerCapture(S.pointerId),M=[S.clientX,S.clientY]},f.onlostpointercapture=()=>{M=null},f.onpointermove=S=>{M&&(l+=(S.clientX-M[0])*4.22/f.clientWidth,p=xe(p+(S.clientY-M[1])*1.42/f.clientHeight,-.38,.39),M=[S.clientX,S.clientY])};function v(S,_){let w=(R,F)=>Number(_.has(R))-Number(_.has(F));l+=S*1.62*(w("q","e")+w("a","d")+w("arrowleft","arrowright")),p=xe(p+S*.61*(w("s","w")+w("arrowdown","arrowup")),-.38,.39),y+=S,x&&(m+=S);let g=xe(m/8,0,1);if(g===1){d();return}let T=g*g*(3-2*g),A=Aa*(u?1-T:T),E=A*ie.rise;h.position.set(A,E,0),c.position.set(A+6.38,E+6.04,8.54),c.target.position.set(A,E,0),o.position.set(A,E+1.39,0),o.rotation.set(-p,l,0,"YXZ"),a.material.uniforms.dusk.value=0,a.material.uniforms.time.value=y,t.render(r,o)}return v(0,new Set),{key:b,get riding(){return x},ride(){x=!0},update:v,stop(){M=null}}}}var jc=new W;function Qi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;jc.copy(t),jc[i]=0,jc.normalize();let h=.5*o/(o+a),f=1-jc.angleTo(n)/c;return Math.sign(jc[e])===1?f*h:a/(o+a)+h+h*(1-f)}var So=class n extends Ie{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new W,h=new W,f=new W(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,l=this.attributes.uv.array,p=u.length/6,M=new W,m=.5/o;for(let x=0,y=0;x<u.length;x+=3,y+=2)switch(c.fromArray(u,x),h.copy(c),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),u[x+0]=f.x*Math.sign(c.x)+h.x*r,u[x+1]=f.y*Math.sign(c.y)+h.y*r,u[x+2]=f.z*Math.sign(c.z)+h.z*r,d[x+0]=h.x,d[x+1]=h.y,d[x+2]=h.z,Math.floor(x/p)){case 0:M.set(1,0,0),l[y+0]=Qi(M,h,"z","y",r,i),l[y+1]=1-Qi(M,h,"y","z",r,e);break;case 1:M.set(-1,0,0),l[y+0]=1-Qi(M,h,"z","y",r,i),l[y+1]=1-Qi(M,h,"y","z",r,e);break;case 2:M.set(0,1,0),l[y+0]=1-Qi(M,h,"x","z",r,t),l[y+1]=Qi(M,h,"z","x",r,i);break;case 3:M.set(0,-1,0),l[y+0]=1-Qi(M,h,"x","z",r,t),l[y+1]=1-Qi(M,h,"z","x",r,i);break;case 4:M.set(0,0,1),l[y+0]=1-Qi(M,h,"x","y",r,t),l[y+1]=1-Qi(M,h,"y","x",r,e);break;case 5:M.set(0,0,-1),l[y+0]=Qi(M,h,"x","y",r,t),l[y+1]=1-Qi(M,h,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var qd=[["card","letter",0,2.04,"The last summer"],["concert","print",0,5.05,"Three Taps"],["proof","proof",14,2.04,"The two ports"],["stamp","fountain",14,5.05,"The singing lion"]],B_=["return","rosa","home","report","mirror","glass","message","supper","loggia"];function O_(n,t,e){let i=["chart","door","clocks","friend"].includes(t),s=B_.includes(t),r=["signal","roof"].includes(t);switch(n.area){case"home":return t==="loggia"?"cooking":s?["glass","mirror","supper"].includes(t)?"table":"rosa":"lane";case"wall":return e.path?r?"garden":n.cloth?"down":"linen":s?"terrace":r||t==="cloth"?n.crank===8?"slope":n.peek?"handle":"linen":"square";case"piazza":return fi(e)?n.spoon?"back":e.path==="moon"?"parcel":"up":e.path==="car"?t==="shade"||t==="ride"||i?e.lift?t==="shade"?"switch":"board":"ring":e.lift?"ring":"off":r&&n.gate?"gate":t==="secret"?"water":t==="proof"?"prints":t==="music"?"stairs":t==="shade"||t==="ride"?e.lift?"call":"climb":i?"train":"lane";case"band":return!n.concert&&$i(n)?"lead":t==="music"?n.trio?"rig":"trio":"square";case"garden":return t==="signal"?"lens":t==="roof"?"bench":!s&&t!=="cloth"?"gate":"lane";case"shop":return t==="proof"?"press":"shopdoor";case"station":return t==="chart"?"chart":t==="clocks"?"stationClock":i?"passage":"car";case"night":return t==="clocks"?"stationClock":t==="friend"?"lina":"passage"}}function Zd(n,t){return t.id==="lead"?Math.hypot(Math.max(0,Ge[0]-n.x,n.x-Ge[1]),n.z-.33):t.road||t.id==="cat"?Math.hypot(t.x-n.x,t.z-n.z):Math.hypot(t.stand-n.x,t.near-n.z)}var Jd=.86;function qp(n,t,e=!1,i=null){let s=null,r=1/0,o=t.find(a=>a.primary);if(o&&(fi(n)||o.id==="off"))return o;for(let a of t){let c=Zd(n,a);if(!a.primary&&(i===a.id||e&&o))continue;let h=n.path?Jd:a.road?1.65:a.primary?1.86:1.23,f=c-(a.primary?.49:0);f<r&&c<=h&&(a.visible||c<.73||a.primary)&&(s=a,r=f)}return s}function Zp(n,t,e,i){let s=[];function r(c,h,f,u,d=h,l=u+1.05,p="",M=0){let m=i.find(y=>y.id===c),x=!n.room&&["lane","square","terrace","stairs"].includes(c);s.push({id:c,x:h,y:f,z:u,stand:d,near:l,view:M,road:x,label:p||m?.label||c,go:m?.go})}let o=n.path;if(o==="car"){let c=ie.foot+ie.travel*n.lift;r("ring",c+2.14,hi(c+2.14)+1.61,.28,c+1.8,.28,n.lift?"Ride the shadow down":"Ring the hanging bell"),n.lift?(r("board",Sa+1.45,hi(Sa)+1.1,.28,Sa,.28,"Board the funicular"),t.loggia&&!t.spoon&&r("switch",vs,hi(vs)+.12,.17,vs,.28,"Hold up the ticket")):r("off",c,hi(c)+.12,.28,c,.28,"Step off")}else if(fi(n)){let c=fi(n),h=c.night?"Bring back the sun":"Borrow the moon";r("back",c.from,c.bottom+.12,.18,c.from,.28,h),o!=="moon"?r("up",c.x,c.y+.12,.18,c.x,.28,o==="gold"&&yo(t)?"Move the blue awning":h):t.spoon||r("parcel",dr-.69,c.y+.68,.62,dr,.28,"Open the parcel")}else if(o==="linen"){if(r("down",xi,.23,.24,xi,.28,"Climb down"),r("cat",15.23,ki(15.23)+.64,.28,15.68,.28),!t.cloth)if(n.joined)r("linen",18.33,4.72,.35,17.77,.28,"Take the tablecloth");else{let{x:c,depth:h}=Yr(t.line);r("linen",c+1.03,Ln-.17*h-.08,h,Nn-.79,.28,"Move the green awning")}t.trail&&r("garden",17.99,Ln+.36,.25,18.1,.28,"Step into the roof garden"),r("window",11.76,3.37,.12,13.1,.28)}else if(t.area==="home")r("lane",5.98,-.04,5.61,11.46,3.8,"Laundry Lane",0),t.supper&&r("echo",-1.8,.58,.07,-.81,1.42,"Play with Lina\u2019s shadow"),r("rosa",-2.49,.48,5.51,-1.94,4.24,"Talk to Rosa",Math.PI),r("table",-.55,-.47,5.81,.24,4.65,"",Math.PI),e==="signal"&&r("sea",2.38,-.02,7.92,2.41,6.48,"Look for the flashes",Math.PI),r("cooking",-5.07,-.18,4,-3.79,3.54,e==="loggia"?"Enter the Lemon Loggia":"The kitchen",Math.PI/2);else if(t.area==="wall"){r("terrace",7.26,.27,4,2.33,3.91,"Rosa\u2019s terrace",Math.PI),r("square",22.26,1.28,4,25.05,3.45,"The piazza"),t.cloth||(t.crank!==8&&r("handle",16.71,.99,.32,16.2,1.43),r("linen",18.33,4.64,.38,15.24,3.35,"The good tablecloth"));let c=Hc(t.crank);r("slope",c.x,c.y+.24,.21,xi,.87,t.crank===8?t.walkedShadow?"Climb the shadow":"Try one foot":"The edge of the shade"),t.trail&&r("garden",17.95,5.28,.24,xi,.87,"The roof garden"),r("market",21,1.06,.66,20.46,1.88)}else if(t.area==="piazza")r("lane",21.66,1.27,4,19.45,3.86,"Laundry Lane"),r("stairs",43.32,1.59,4,46.93,3.65,t.concert?"The bandstand":"The footbridge"),r("gate",22.48,1.56,.24,22.48,1.54),r("water",24.26,1.56,.42,24.09,1.89),r("cafe",23.73,1.81,6.11,24.55,4.52,"The caf\xE9",Math.PI),r("prints",26.57,1.42,.2,26.58,1.16),r("poster",27.92,1.31,.29,27.85,1.19),t.mirrors===4&&(r("call",29.48,1.76,.37,29.42,1.33,n.lift?"Call the carriage":"Send the carriage up"),n.lift||r("climb",ie.foot+.19,.18,.23,ie.foot,.85,"Step onto the shadow")),r("train",35.93+5*n.lift,3.55+1.6*n.lift,1.65,32.39,3.61,t.visits.includes("station")?"Board the funicular":"The funicular");else if(t.area==="band")r("square",43.06,1.58,4,39.92,3.95,"The piazza"),!t.concert&&$i(t)?r("lead",50.35,1.76,.22,57.32,1.04,"Lead the band across"):t.concert?i.some(c=>c.id==="encore")&&r("encore",59.53,3.63,1.53,57.94,3.46):(r("trio",47.21,3.48,.52,46.71,1.7),r("rig",48.61,2.34,.81,48.46,1.35),r("gap",51.99,1.11,.1,48.66,1.25));else if(t.area==="garden")r("lane",18,Ln+.16,-.52,18,-1.09,"Climb down to the line",Math.PI),r("rooflight",11.19,Ln+.91,-4.63,11.46,-3.27,"Look through the skylight"),r("bench",13.51,Ln+.5,-4.81,13.39,-3.48),r("swing",14.96,Ln+1.37,-5.75,15.27,-4.05),r("lens",18.33,Ln+1.56,-5.11,17.89,-3.91),r("gate",20.55,Ln+1.67,-5.35,20.55,-3.74);else if(t.area==="shop"){r("shopdoor",1.03,1.68,.21,1.39,1.36),r("rack",3.76,1.52,.89,3.94,2.15),r("press",7,1.49,1.29,6.59,2.59),r("ink",10.15,1.52,1.02,9.82,2.23),r("radio",11.63,1.57,1.04,11.49,2.25);for(let[c,h,f,u,d]of qd)t[h]&&r("gallery-"+c,f?13.915:.085,2.34,u,f?12.12:1.88,u,d,f?-Math.PI/2:Math.PI/2)}else{let c=t.area==="night",h=c?2:12;r("passage",h,1.4,.12,h,1.26),r("stationClock",h+(c?.72:-.72),3.24,.35,h,2.36),r("chart",7,1.02,.97,6.76,2.44),r("bell",c?9.65:4.32,1.9,.59,c?9.26:4.43,c?1.87:1.51),c?(r("lina",10.72,1.67,2.16,9.92,2.97,t.met?"Talk to Lina":"The girl in the straw hat"),r("nightcar",12.49,1.56,.27,12.41,1.6)):r("car",2.11,1.66,.29,2.06,1.51)}let a=O_(t,e,n);for(let c of s)c.primary=c.id===a&&(e!=="free"||!!n.path);return s}var on=Math.PI,wo=7748126,pn=3746855,mn=13073955,ts=16761692,es=16772553;function $p({kit:n,ground:t,wall:e,repeat:i,mural:s,flat:r}){let{model:o,map:a,paint:c,contact:h}=n,f=c(a("workshop",[298,323,365,18])),u=c(a("workshop",[996,37,222,17])),d=[[1007,72,89,137],[1124,74,83,133],[1236,75,73,131]].map(z=>c(a("workshop",z))),l=[[353138,[1056,833,105,116]],[12590096,[1198,842,109,109]],[15833107,[1349,839,92,112]],[es,[880,807,123,144]]].map(([z,O])=>[z,c(a("workshop",O))]),p=c(a("atelier",[1545,608,166,24])),M=c(a("atelier",[518,536,304,183])),m=c(a("workshop",[377,311,192,30])),x=c(a("workshop",[249,354,146,39])),y=c(a("workshop",[235,46,211,137])),b=c(i(a("workshop",[446,454,66,31]),3,1.48)),v=c(i(a("workshop",[566,462,70,33]),2,1)),S=c(a("workshop",[151,323,44,100])),_=c(a("workshop",[591,257,161,39])),w={timber:f,walnut:u,prints:d,pots:l,paper:p,drawer:M,table:m,panel:x,screen:y,wicker:b,tin:v,towel:S,mark:_};t(-7,21,-7,14,0);let g=a("shop",[492,96,48,69]),T=e(-7,21,0,5.58,0,g).material.map;T.wrapS=T.wrapT=xn,T.repeat.set(15,3.4);let A=i(g,11,3);A.wrapS=A.wrapT=xn;for(let z of[0,14])s(A,z,0,3.5,21,5.58,z?-on/2:on/2);s(a("atelier"),7,0,7,14,5.58,on);let E=i(a("atelier",[0,0,418,793]),2.38,1);E.wrapS=xn;for(let z of[-3.5,17.5])s(E,z,0,7,7,5.58,on);s(a("shop",[1292,0,380,389]),12.15,1.712,.019,3.72,3.868),Jp(n,!0),Jp(n,!1);let R=c(a("shop",[145,330,48,114]));o(1.2,0,.11,"shopdoor",({add:z,box:O,bead:V,panel:nt})=>{nt(r(a("shop",[0,0,267,753])),-.015,2.135,-.091,2.37,4.27),O(wo,0,.05,.055,2.3,.1,.32),O(f,0,.107,.064,2.33,.048,.35),O(R,.399,1.437,-.028,.723,2.68,.121),O(u,.79,1.601,.044,.063,3.098,.158),O(u,.043,1.426,.061,.041,2.708,.067),z(mn,new ae(.119,.029,8,24),.49,1.389,.189),V(ts,.49,1.509,.122,.064,.078,.11);for(let ut of[.56,2.317]){O(pn,.4,ut,.055,.72,.079,.048);for(let lt of[.109,.337,.64])V(mn,lt,ut,.084,.019)}},!1),z_(n,w,r(null,{color:16770987}));let F=qd.map(([z,O,V,nt])=>{let ut=a(z),lt=ut.image.width/ut.image.height,Et=Math.min(2.43,2.14*lt),ot=Et/lt,pt=o(V,2.34,nt,"gallery-"+z,({box:j,panel:Y})=>{j(u,.053,0,0,.105,ot+.34,Et+.34),j(mn,.097,0,0,.035,ot+.273,Et+.273),j(es,.11,0,0,.027,ot+.24,Et+.24),Y(r(ut),.129,0,0,Et,ot,on/2)},!1);if(V)for(let j of pt)j.rotation.y=on;return{frame:pt,found:O}});for(let z of[2.516,13.153])h(z,.528,1.15,.762,0);for(let z of[3.106,4.494,5.699,8.301])h(z,z<5?1.016:1.382,.413,.26,0);h(3.8,.68,2.4,1.43,0),o(3.8,0,.62,"rack",z=>V_(z,w)),h(7,.997,3.83,1.852,0),o(7,0,.931,"press",z=>H_(z,w)),h(11.09,.71,4.15,2.13,0),o(11.09,0,.62,"",z=>k_(z,w)),h(10.14,.718,1.68,.69,1.12),o(10.14,1.12,.718,"ink",z=>{for(let O=0;O<3;O++)Nf(z,l[O],(O-1)*.285+.153,0,.089,1);$d(z,l[3],-.461,0,-.041,1.04)});let B=c(a("workshop",[309,627,192,43])),N=c(a("workshop",[153,684,419,227]));return h(11.69,.738,1.76,.772,1.12),o(11.69,1.12,.738,"radio",z=>G_(z,B,N)),z=>{for(let{frame:O,found:V}of F)for(let nt of O)nt.visible=!!z[V]}}function Jp({part:n,own:t},e){let i=document.createElement("canvas"),s=e?7:5.58;i.width=1120,i.height=Math.round(s*80);let r=i.getContext("2d");r.scale(80,80);let o=r.createLinearGradient(0,0,0,s);o.addColorStop(0,e?"#1e1234a2":"#1e162599"),o.addColorStop(.387,e?"#281e394b":"#21182e12"),o.addColorStop(.723,"#2a1c320a"),o.addColorStop(1,e?"#1e123481":"#22132998"),r.fillStyle=o,r.fillRect(0,0,14,s);function a(d,l,p,M,m,x,y,b){r.save(),r.filter="blur(2px)",r.transform(1,M,p,1,d,l);let v=r.createLinearGradient(0,0,m*y,0);v.addColorStop(0,"#ffc35b09"),v.addColorStop(.28,"#ffbb3964"),v.addColorStop(1,"#ffca659f"),r.fillStyle=v;for(let S=0;S<y;S++)for(let _=0;_<b;_++)r.fillRect(S*m,_*x,m-.069,x-.078);r.restore()}if(e)a(8.636,1.496,-1.147,-.084,.736,.39,5,4),a(.288,.213,1.037,-.077,.914,.644,1,3);else{a(7.747,3.95,.012,-.876,.683,.447,4,3);let d=r.createRadialGradient(2.683,2.383,.06,2.683,2.383,1.484);d.addColorStop(0,"#ffc848b5"),d.addColorStop(1,"#f3a03f00"),r.fillStyle=d,r.fillRect(1.219,.895,2.968,2.968)}let c=t(new On(i));c.colorSpace=tn;let h=t(new be({map:c,transparent:!0,depthWrite:!1})),f=new Qt(14,s);e&&f.rotateX(-on/2);let u=n(f,h,7,e?.009:s/2,e?3.5:.007,1,1);u.userData.figure=e}function z_({model:n,map:t,paint:e,sprigs:i},{walnut:s,drawer:r,pots:o},a){let c=[[952,274,91,105],[1054,257,82,105],[1145,291,60,80]].map(m=>e(t("shop",m))),h=e(t("lemon",[1190,306,191,154])),f=e(i[2],16777215,!0),u=e(i[1],16777215,!0),d=e(i[3],16777215,!0),l=e(t("lemon",[699,367,133,117])),p=e(t("shop",[689,279,51,51])),M=e(t("stone",[778,98,382,462]));n(0,0,0,"",({box:m,add:x,panel:y,turn:b,bead:v,curve:S})=>{for(let _ of[2.423,13.19]){let w=_>5?1:-1;Qc(b,l,[[.172,0],[.197,.046],[.299,.368],[.281,.519],[.133,.621],[.152,.697],[.097,.697],[.08,.633]],_,0,.528);for(let g of[-1,1])x(mn,new ae(.084,.014,6,14),_+g*.226,.569,.532);for(let g of[-.84,.184,1.426])y(w>0?f:d,_+Math.sin(g)*.064,.939,.569,.877,.862,g)}for(let _=0;_<10;_++)m(M,2.314,.154+_*.311,.072,.248,.305,.146);for(let[_,w,g]of[[.087,.172,.125],[.206,.063,.141],[4.426,.118,.188]])for(let T=0;T<7;T++)m(s,3.257+1.652*T,_,.038,1.652,w,g);m(mn,5.736,2.694,.055,.648,.656,.11),m(es,5.736,2.694,.109,.583,.598,.033),y(p,5.736,2.694,.13,.526,.526),m(pn,2.709,3.331,.063,.104,.629,.124),S(pn,.027,[[2.709,3.321,.103],[2.709,3.639,.399],[2.709,3.675,.561],[2.709,3.559,.583]]),x(mn,new ae(.06,.013,6,12),2.709,3.518,.582),b(pn,[[.016,0],[.083,.1],[.137,.114],[.124,.147]],2.709,2.808,.582),b(a,[[.102,.138],[.147,.459],[.094,.476]],2.709,2.808,.582),b(pn,[[.194,.445],[.201,.486],[.079,.56],[.026,.651]],2.709,2.808,.582);for(let _=0;_<5;_++){let w=_*2*on/5,g=Math.sin(w),T=Math.cos(w);S(pn,.016,[[2.709+.107*g,2.938,.582+.107*T],[2.709+.154*g,3.263,.582+.154*T]],2)}for(let _ of[1,4,7,10,13])m(s,_,4.842,3.5,.224,.314,7);for(let[_,w]of c.entries()){let g=7.36+_*1.02;m(s,g,2.47,.051,.91,.826,.099),m(es,g,2.47,.097,.811,.74,.038),y(w,g,2.47,.12,.722,.66);for(let T of[-.36,.36])v(ts,g+T,2.817,.127,.026)}for(let[_,w,g]of[[5.447,3.545,3.95],[8.942,3.212,2.54]]){m(s,_,w,.225,g,.102,.449);for(let T of[-1,1]){let A=_+T*(g/2-.243);m(pn,A,w-.2,.055,.058,.41,.087),m(pn,A,w-.205,.206,.041,.489,.046,0,.81)}}for(let[_,w,g,T]of[[4.052,.689,.223,12077346],[5.141,.708,.284,h],[5.901,.486,.293,h],[6.671,.895,.3,15700759]])if(b(T,[[.63,0],[1,.371],[.92,.702],[.48,.857],[.522,.927],[.66,.987],[.48,1],[.41,.917]].map(([A,E])=>[g*A,w*E]),_,3.596,.255),_===4.052){for(let A of[-.77,.17,1.1])y(f,_,4.439,.255,.98,.471,A);y(u,_+.04,3.74,.517,1.121,1.045,.07)}else for(let A of[-1,1])x(mn,new ae(.097,.016,6,16),_+A*g*.91,3.59+.723*w,.231);for(let _=0;_<3;_++)Nf({add:x,turn:b},o[_],8.212+_*.429,3.263,.221,1.26);$d({add:x,turn:b},o[3],9.611,3.263,.23,1.088);for(let _ of[10.361,11.487,13.24,13.944])m(s,_,3.61,.104,.097,3.832,.141);m(s,12.114,1.705,.155,3.72,.133,.313);for(let _ of[2.427,3.489,4.551])for(let[w,g]of[[10.935,1.157],[13.592,.713]])m(mn,w,_,.089,g,.051,.075);Qc(b,l,[[.128,0],[.169,.024],[.214,.284],[.228,.31],[.227,.348],[.158,.348],[.142,.308]],10.792,1.771,.214);for(let _ of[-.926,.018,1.186])y(f,10.781,2.349,.211,.778,.722,_);y(u,13.639,4.653,.214,1.237,1.403,.115),y(u,13.944,4.173,.536,.927,.892,-1.331),b(mn,[[.21,0],[.21,.043],[.136,.061],[.042,.115],[.027,.142]],12.445,1.117,.503),S(mn,.023,[[12.445,1.251,.503],[12.498,1.925,.421],[12.354,2.218,.514],[12.064,2.178,.679]]),b(mn,[[.228,0],[.228,.037],[.164,.151],[.069,.229],[.044,.254],[0,.254]],12.064,1.947,.679),v(a,12.064,1.949,.679,.167,.061,.167);for(let[_,w]of[[.229,1.964],[.069,2.181],[.137,1.182]])x(ts,new ae(_,.01,5,24).rotateX(on/2),w<1.5?12.445:12.064,w,w<1.5?.503:.679);S(pn,.009,[[12.445,1.13,.503],[12.639,1.135,.286],[12.714,1.099,.147],[12.754,.953,.139],[12.798,.607,.324],[12.736,.357,.103],[12.736,.324,.032]]);for(let _ of[0,14]){let w=_?-1:1;m(wo,_+w*.115,.518,3.5,.208,1.03,7),m(s,_+w*.176,1.035,3.5,.36,.094,7);for(let g=0;g<5;g++)y(r,_+w*.224,.521,.7+g*1.4,1.364,.911,w*on/2);for(let g of[.39,3.53,6.625])m(s,_+w*.068,2.933,g,.134,3.755,.123);m(s,_+w*.079,3.819,3.511,.152,.082,6.246)}for(let _ of[.33,3.325,10.675,13.661])m(s,_,2.454,6.917,.099,3.99,.145);for(let _ of[1.824,12.176])for(let w of[.538,1.612,2.289,3.559,4.361])m(s,_,w,6.915,2.989,.082,.158);m(wo,7,.967,6.943,6.943,1.912,.112),m(s,7,1.927,6.915,7.112,.123,.17);for(let _ of[4.722,7,9.278]){y(r,_,1.011,6.88,2.224,1.658,on);for(let w=0;w<5;w++)v(mn,_,.359+.328*w,6.869,.138,.052,.046)}m(mn,7,5.19,6.827,7.176,.055,.068);for(let _ of[3.381,10.619])v(ts,_,5.19,6.827,.094)},!1)}function Qc(n,t,e,i,s,r){let o=n(t,e,i,s,r),a=Math.max(...e.map(([,u])=>u)),c=e[0][1],{position:h,uv:f}=o.attributes;for(let u=0;u<f.count;u++)f.setY(u,(h.getY(u)-s-c)/(a-c))}function Nf({turn:n,add:t},[e,i],s,r,o,a){Qc(n,i,[[.099,0],[.129,.019],[.132,.287],[.088,.322],[.091,.397],[.114,.413],[.109,.425],[.089,.419],[.083,.373]].map(([c,h])=>[c*a,h*a]),s,r,o);for(let c of[.046,.362,.391])t(e,new ae((c<.1?.128:.105)*a,.012*a,6,18).rotateX(on/2),s,r+c*a,o);if(t(e,new se(.089*a,.085*a,.016,18),s,r+.375*a,o),e!==es){for(let c of[-.053,.079])t(16768921,new se(.003,.008,.109*a,5),s+c*a,r+.167*a,o+Math.sqrt(.133**2-c**2)*a);t(ts,new ae(.098*a,.006*a,6,16).rotateX(on/2),s,r+.373*a,o),t(16772521,new ke(.017*a,6,4),s+.064*a,r+.303*a,o+.103*a),t(16768652,new ae(.101*a,.004*a,5,18).rotateX(on/2),s,r+.412*a,o)}}function $d(n,t,e,i,s,r){Nf(n,t,e,i,s,r);for(let o=-2;o<=2;o++){let c=function(h,f,u,d,l){n.add(h,new se(u*r,d*r,l*r,8).translate(0,f*r,0).rotateZ(a),e,i+.324*r,s+o*.02)},a=o*.193;c(o%2?wo:pn,.181,.017,.012,.356),c(mn,.36,.022,.017,.081),c(o%2?7681562:3351335,.458,o%2?.034:.004,.022,.121)}}function k_({box:n,panel:t,bead:e},{table:i,drawer:s}){n(wo,0,.536,0,3.18,1.06,1.24),n(i,0,1.061,0,3.29,.118,1.29);for(let r=0;r<3;r++){let o=(r-1)*1.054;t(s,o,.539,.627,1.027,.952);for(let a=0;a<5;a++)e(mn,o,.16+.191*a,.64,.072,.029,.032)}for(let r of[-1,1])t(s,1.597*r,.54,0,1.167,.943,r*on/2)}function G_({box:n,add:t,panel:e,bead:i},s,r){for(let o of[-.425,.425]){for(let a of[-.157,.157])n(pn,o,.057,a,.153,.114,.094);t(mn,new se(.079,.083,.052,18).rotateX(on/2),o*.813,.211,.261),i(ts,o*.813,.211,.291,.061,.061,.023)}t(s,new So(1.16,.698,.49,3,.107),0,.417,0),t(5450009,new So(1.035,.575,.065,2,.041),0,.421,.219),e(r,0,.421,.254,.983,.539);for(let o=0;o<4;o++)n(mn,0,.14+.04*o,.269,.397,.017,.017);for(let o=0;o<5;o++)n(pn,0,.324+.054*o,-.243,.67,.024,.019)}function V_({box:n,panel:t,add:e,bead:i},{timber:s,walnut:r,prints:o}){for(let a of[-.694,.694]){for(let c of[-.395,.395]){let h=c<0?2.529:1.461;n(r,a,(h+.132)/2,c,.072,h-.132,.073),n(mn,a,.196,c,.094,.111,.105),e(pn,new se(.081,.081,.069,14).rotateX(on/2),a,.083,c),i(mn,a,.084,c+.037,.042,.042,.017)}n(r,a,.27,0,.072,.07,.85)}n(r,0,2.45,-.396,1.451,.083,.084),n(s,0,.156,0,1.382,.054,.781);for(let a of[-.443,0,.443]){let c=a<0?28276:a?15047972:11803669;e(8680043,new se(.161,.135,.241,16),a,.302,.09),e(c,new se(.164,.155,.045,16),a,.389,.09),e(c,new se(.139,.139,.009,16),a,.425,.09),e(pn,new ae(.156,.01,5,16).rotateX(on/2),a,.422,.09);for(let h of[-1,1])i(c,a+.046*h,.342,.235,.021,.061,.009)}for(let a=0;a<3;a++){let c=(a-1)*.448;n(es,c,1.964,-.327,.412,.833,.019),t(o[a],c,1.968,-.314,.361,.735),n(mn,c,2.397,-.293,.055,.178,.044),i(pn,c,2.428,-.267,.013)}for(let a=0;a<4;a++){let c=.467+a*.268;for(let h of[-.658,.658])n(r,h,c,0,.073,.059,.802);for(let h of[-.387,.387])n(s,0,c,h,1.326,.072,.083);for(let h=-2;h<=2;h++)n(r,.252*h,c,0,.078,.043,.724);for(let h of[-.689,.689])i(ts,h,c,.435,.021);n(es,0,c+.046,0,1.189,.018,.722),e(o[(a+2)%3],new Qt(.613,1.101).rotateZ(on/2).rotateX(-on/2),0,c+.058,0)}}function H_(n,{timber:t,walnut:e,screen:i,pots:s,paper:r,table:o,panel:a,wicker:c,tin:h,towel:f,mark:u}){let{box:d,add:l,bead:p,turn:M}=n;for(let _ of[-1.301,1.301]){for(let w of[-.449,.449])d(e,_,.476,w,.127,.953,.146);d(e,_,.184,0,.102,.106,.957)}d(e,0,.179,0,2.591,.081,.941),d(o,0,.987,0,2.807,.108,1.113),d(wo,0,.834,0,2.496,.206,.931);for(let _ of[-.613,.613])d(a,_,.838,.458,1.187,.18,.057),p(mn,_,.829,.51,.085,.042,.039);for(let[_,w,g]of[[-.776,.219,7],[.975,1.041,3]]){for(let T=0;T<g;T++)l(r,new Ie(.551,.054,.466).rotateY(Math.sin(T*7.91)*.042),_,w+.028+T*.054,.142);d(es,_,w+.054*g,.142,.553,.012,.462)}d(t,-.776,.281,.392,.624,.127,.058),d(pn,-.776,.286,.422,.166,.038,.014);let m=new Qt(.53,.432);for(let[_,[w,g]]of[[12,12],[100,8],[46,29],[139,24]].entries())m.attributes.uv.setXY(_,w/161,1-g/39);l(u,m.rotateX(-on/2),.975,1.216,.142),Qc(M,c,[[.216,.22],[.264,.568],[.265,.613],[.222,.598],[.183,.301],[0,.301]],0,0,.107);for(let[_,w]of[[.22,.237],[.258,.546],[.268,.589]])l(12350249,new ae(_,.013,6,24).rotateX(on/2),0,w,.107);for(let _ of[-1,1])l(11760429,new ae(.077,.018,6,16).rotateY(on/2),_*.246,.613,.107);Qc(M,h,[[.168,.217],[.205,.436],[.216,.458],[.202,.476],[.19,.45]],.782,0,.115);for(let[_,w]of[[.181,.239],[.213,.455]])l(pn,new ae(_,.01,6,24).rotateX(on/2),.782,w,.115);for(let _=-1;_<=1;_++){let w=.788+.119*_;l(es,new se(.054,.054,.43,12).rotateZ(-.198*_),w,.471,.128),l(wo,new se(.039,.039,.013,12).rotateZ(-.198*_),w+.042*_,.686,.128)}$d(n,s[3],-1.126,1.041,-.229,.795);for(let _=0;_<3;_++)Nf(n,s[_],.762+_*.212,1.041,-.232,.736);let x=-.288;d(pn,-.197,1.094,.021,1.386,.109,.823),d(t,-.197,1.183,.04,1.271,.093,.812),d(es,-.197,1.237,.04,1.175,.015,.697);for(let _ of[-1,1]){let w=-.197+_*.596;d(mn,w,1.185,.417,.073,.129,.079),p(pn,w,1.19,.459,.016);for(let g=0;g<3;g++)p(ts,w-_*(.073+.146*g),1.172,.45,.014)}for(let _ of[-.891,.496])d(pn,_,1.177,x,.108,.275,.293),l(mn,new se(.087,.087,.171,16).rotateZ(on/2),_,1.33,x),p(ts,_,1.33,x+.076,.039);l(pn,new se(.056,.056,1.421,14).rotateZ(on/2),-.197,1.328,x);let y=.54;function b(_,w,g,T,A,E,R){l(_,new Ie(A,E,R).translate(w,g,T).rotateX(y),-.197,1.328,x)}for(let _ of[-.593,.593])b(t,_,.539,0,.089,1.056,.109);for(let _ of[.062,1.037])b(t,0,_,0,1.209,.089,.109);b(pn,0,.546,0,1.133,.924,.036);for(let _ of[-1,1]){let w=new Qt(1.109,.886),g=w.attributes.uv;for(let T=0;T<g.count;T++){let A=g.getY(T);g.setXY(T,.444-.372*A+.503*g.getX(T),.093+.813*A)}l(i,w.rotateY(_<0?on:0).translate(0,.546,.022*_).rotateX(y),-.197,1.328,x)}for(let _ of[-.569,.569]){for(let w of[.066,1.034])b(mn,_,w,.061,.116,.108,.023),b(pn,_,w,.075,.027,.027,.014);for(let w of[.233,.468,.702,.864])b(ts,_+.029*Math.sign(_),w,.057,.018,.018,.011)}l(pn,new se(.026,.037,.695,12).rotateZ(-.61),.724,1.589,x);for(let[_,w,g]of[[.541,1.324,.082],[.72,1.591,.046]])l(mn,new se(g,g,.116,16).rotateX(on/2),_,w,x),p(pn,_,w,x+.056,g*.653,g*.653,.033),p(ts,_,w,x+.084,g*.313,g*.313,.016);p(9185303,.921,1.874,x,.074),d(ts,-.54,1.093,.5,.489,.128,.086,0,-.46),d(12857112,-.54,1.026,.547,.494,.048,.052),d(es,-1.101,1.05,.283,.298,.023,.566);let v=new Qt(.328,.514,12,8),S=v.attributes.position;for(let _=0;_<S.count;_++){let w=S.getX(_),g=S.getY(_);S.setZ(_,.041*Math.sin(42*w+g*2)),S.setY(_,g+(.257-g)*w*.437)}v.computeVertexNormals(),l(f,v,-1.101,.801,.592);for(let _=-5;_<=5;_++){let w=.028*_;n.curve(es,.004,[[-1.101+w,.56+.216*w,.592+.041*Math.sin(42*w-.509)],[-1.106+w,.504+.216*w,.605+.044*Math.sin(42*w-.583)]],2)}}var Ea=1460036,Kp=2519397,ns=14060332,jp=16765810,Qp=16768410,Kd=Math.PI;function tm({model:n,map:t,paint:e,sprigs:i},s,r,o,a,c,h=!1){let f=c/2,u=e(t("stone",[675,27,355,526])),d=e(i[1],16777215,!0),l=e(t("stone",[632,632,620,620])),p=f+.147;n(s,r,o,a,({box:b,turn:v,bead:S,add:_,panel:w,curve:g})=>{if(!h){b(3222578,0,1.29,-.192,c+.17,2.58,.07);for(let T=0;T<6;T++)b(8873290,0,T*.13+.056,-.04-T*.018,c,.12,.124);for(let T=0;T<=12;T++)b(13800787,0,2.57+T*.011,-.073,c+.73-T*.048,.016,.47-T*.009)}for(let T of[-1,1]){let A=T*p;for(let E=0;E<7;E++)b(u,A,.15+E*.3,0,.29,.299,.31);for(let[E,R,F]of[[.09,.375,.18],[.21,.345,.053],[2.04,.331,.058],[2.102,.39,.08],[2.18,.438,.077],[2.25,.33,.072]])b(u,A,E,0,R,F,R),b(Qp,A,E+F*.45,0,R+.009,.014,R+.009);h||b(u,A,2.42,0,.324,.296,.35),h&&(v(ns,[[.106,0],[.109,.031],[.072,.05],[.049,.107]],A,2.281,0),S(ns,A,2.45,0,.097)),b(Qp,A,1.31,.152,.239,.239,.033),w(l,A,1.31,.17,.216,.216);for(let E of[.4,1.6])b(Ea,A-T*.095,E,.038,.162,.091,.113),S(ns,T*f,E,.018,.052,.083,.052);g(6370840,.022,[[A+T*.09,.093,.125],[A+T*.19,.94,.184],[A+T*.211,1.46,.146],[A,1.986,.206],[A-T*.376,2.195,.178]]),g(7438381,.012,[[A+T*.101,.482,.177],[A+T*.232,.917,.124],[A+T*.146,1.491,-.196],[A+T*.147,2.194,-.224]]);for(let[E,R,F,B,N,z]of[[.154,.659,.207,.473,.37,-.62],[.178,.967,.184,.552,-.12,.696],[.174,1.318,.036,.624,1.475,-.3],[.185,1.536,.199,.678,.368,-.39],[.181,1.883,.073,.846,1.372,.44],[-.074,1.971,.227,.874,-.216,-.335],[-.297,2.146,.086,.727,-.997,-.46],[.133,1.975,-.166,.946,2.887,-.142],[.118,1.317,-.164,.704,Kd,.58]]){let O=new Qt(B,B,8,6),V=O.attributes.position;for(let nt=0;nt<V.count;nt++){let ut=V.getX(nt)/B,lt=V.getY(nt)/B;V.setZ(nt,B*(.139-.512*ut*ut-.38*lt*lt+.053*Math.sin(lt*9+ut*6)))}O.computeVertexNormals(),_(d,O.rotateZ(T*z).rotateY(T*N),A+T*E,R,F)}}});let M=[-1,1].map(b=>n(s+b*f,r,o,a,({box:v,curve:S,bead:_})=>{let w=T=>-b*f*T,g=T=>1.67+.465*(1-Math.cos(T*Kd))/2;for(let T of[0,.961]){let A=g(T);v(Ea,w(T),A/2+.03,0,.052,A-.036,.073),v(ns,w(T),A/2+.022,.038,.009,A-.04,.012),T&&_(ns,w(T),A+.07,0,.036,.096,.036)}for(let T of[.123,.51])v(Ea,w(.5),T,0,f,.049,.07);for(let T of[0,.155])S(Kp,.026,Array.from({length:11},(A,E)=>[w(E/10),g(E/10)-T,0]));for(let T of[.24,.48,.72]){let A=g(T)-.15;v(Ea,w(T),(.52+A)/2,0,.026,A-.52,.034);for(let E of[.55,.88+T*.13,A-.043])_(ns,w(T),E,0,.034,.054,.037),_(jp,w(T),E+.053,0,.023)}for(let[T,A,E]of[[.01,.31,1],[.946,.31,-1],[.446,1.33,-1],[.5,1.41,1],[.952,2.32,-1]]){let R=[];for(let F=0;F<24;F++){let B=F*.33,N=.204-.0076*F;R.push([w(T+E*(.226-N*1.1*Math.cos(B))),A+N*Math.sin(B),.003])}A>2&&S(Ea,.018,[[w(.961),g(.961),0],[w(.961),A-.061,0],R[0]]),S(Ea,.017,R,23),_(ns,...R.at(-1),.029)}for(let T of[.18,.4,.62,.816]){let A=g(T)-.076;_(ns,w(T),A,0,.037,.069,.035)}for(let T of[.238,.719]){let A=T<.4?1:-1;S(Kp,.014,[[w(T),.76,.007],[w(T+A*.124),.612,.007],[w(T+A*.235),.812,.007],[w(T+A*.106),.979,.007],[w(T),.951,.007]]),_(ns,w(T+A*.104),.617,.019,.027)}_(ns,w(.89),1.172,.071,.048),v(ns,w(.89),1.172,.03,.078,.177,.044)})),m=n(s,r+1.27,o+.068,a,({box:b,bead:v})=>{b(ns,0,0,0,.297,.032,.029),v(jp,-.101,.028,.022,.024,.043,.026)}),x,y;return(b,v)=>{y!==b&&(x=y===void 0||!v?v-1:v,y=b);let S=b?Math.min(1,Math.max(0,(v-x)*1.44)):0,_=(1-Math.cos(Kd*Math.max(0,(S-.25)/.75)))*.773,w=h?_:-_;for(let[g,T]of M.entries())for(let A of T)A.rotation.y=g?-w:w;for(let g of m)g.position.x=s-f+(f-.19*Math.min(1,S*4))*Math.cos(w)+.068*Math.sin(w),g.position.z=o+.068*Math.cos(w)-(f-.19*Math.min(1,S*4))*Math.sin(w),g.rotation.y=w}}var{PI:Qn,sin:ws,cos:Js}=Math,tl=24.28,em=26.55,yr=16037183,Ff=2373177,jd=2382676,el=12615750,nm=16768921;function Bf(n,t,e,i,s){let r=new yn;r.absarc(0,0,t,e,i,!1),n?r.absarc(0,0,n,i,e,!0):r.lineTo(0,0),r.closePath();let o=new zn(r,{depth:s,curveSegments:i-e<1?3:24,bevelThickness:.006,bevelSize:.006,bevelSegments:1}),{position:a,uv:c}=o.attributes;for(let h=0;h<a.count;h++)c.setXY(h,.5+.32*a.getX(h)+.56*a.getZ(h),.09+.64*a.getY(h)+.16*a.getZ(h));return o}function zf({add:n,box:t,curve:e},i,s,r,o){let c=s+.111,h=s+.222;for(let f of[-1,1]){let u=c*f,d=(r-.37)/5;t(el,u,r/2,o/2-.102,.222-.012,r,o-.009);for(let l=0;l<5;l++)t(i,u,.28+d*(.5+l),o/2-.1,.222,d-.006,o);for(let[l,p,M,m]of[[.135,.295,.27,.054],[.282,.28,.037,.02],[r-.091,.266,.053,.024],[r-.045,.304,.06,.065],[r,.319,.034,.08]])t(i,u,l,(o+m)/2-.1,p,M,o+m)}n(el,Bf(s+.011,h-.011,0,Qn,o-.016),0,r,-.1);for(let f=0;f<13;f++){let u=f===6;n(i,Bf(s-(u?.03:0),h+(u?.068:0),(f+.047)*Qn/13,(f+.953)*Qn/13,o+(u?.052:0)),0,r,-.1)}for(let f of[s+.024,h-.028]){let u=[];for(let d=0;d<=20;d++)u.push([Js(d*Qn/20)*f,r+ws(d*Qn/20)*f,o-.09]);e(nm,.016,u,40)}}function Of({add:n,curve:t},e,i,s,r,o,a,c){let h=new Qt(o,a,12,10),f=h.attributes.position;for(let d=0;d<f.count;d++)f.setZ(d,.14-.49*(f.getX(d)/o)**2-.18*(f.getY(d)/a)**2);h.computeVertexNormals();let u=(d,l,p)=>[i+d*Js(c)-l*ws(c),s+d*ws(c)+l*Js(c),r+p];t(6702116,.025,[u(0,.1*a,-r-.08),u(-.08,.143*a,.061),u(0,.114*a,.098),u(0,-.24*a,.067)]);for(let d of[-1,1]){let l=new Qt(o*.64,a*.66);n(e,l.rotateY(d*1.16).rotateZ(c),...u(d*.121,a*.121,-.048))}n(e,h.rotateZ(c),i,s,r)}function W_({add:n,bead:t},e){let i=new ms(0,1,84,26),{position:s}=i.attributes;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=Math.hypot(o,a),h=Math.atan2(a,o),f=(M,m,x,y)=>Math.exp(-(((Math.abs(o)-M)/x)**2+((a-m)/y)**2)),u=.135+.032*Js(21*h+ws(c*8))*Math.max(0,c*2.3-1.08),d=.224*f(0,.093,.644,.814)-.043*f(.291,.22,.133,.128),l=.096*f(0,-.04,.115,.291),p=.13*f(.174,-.279,.23,.216)+.058*f(0,-.43,.23,.146);s.setXYZ(r,.406*o,1.647+.446*a,Math.min(1,(1-c)*9)*(u+d+l+p))}i.computeVertexNormals(),n(e,i),t(9196584,.021,1.364,.231,.093,.132,.106),t(13208123,.021,1.426,.36,.092,.084,.067),t(3091244,.021,1.44,.436,.071,.068,.035),n(yr,new ae(.065,.012,7,20),.021,1.44,.455)}function X_({model:n,map:t,paint:e,contact:i,own:s,intact:r},o,a){let c=i(tl,.35,2.2,1.76,0),h=n(tl,0,.1,"water",M=>{let{turn:m,add:x,box:y,panel:b}=M;zf(M,o,.54,1.76,.292),y(o,0,.88,-.047,1.16,1.76,.106),x(o,Bf(0,.553,0,Qn,.101),0,1.76,-.1),W_(M,e(t("fiera",[1106,167,87,97]))),Of(M,a,-.391,2.239,.163,.701,1.138,.238),Of(M,a,.475,2.238,.158,.59,.853,-.23),m(o,[[.868,0],[.868,.084],[.81,.122],[.774,.134],[.774,.48],[.797,.501],[.806,.537],[.846,.558],[.856,.64],[.831,.67],[.734,.67],[.709,.646],[.688,.414],[0,.414]],0,0,0,Qn);for(let[S,_,w]of[[.774,.254,.508],[.853,.603,.127],[.867,.046,.092]])y(o,0,_,-.05,S*2,w,.1);for(let S=-4;S<4;S++){let _=(S+.5)*Qn/9;x(el,new Ie(.009,.352,.014).rotateY(_),.774*ws(_),.307,.774*Js(_))}for(let[S,_]of[394,542,693].entries()){let w=(S-1)*Qn/9;x(nm,new Ie(.265,.265,.03).rotateY(w),.771*ws(w),.31,.771*Js(w)),b(e(t("stamp",[_,679,135,137])),.787*ws(w),.31,.787*Js(w),.26,.26,w)}}),f=s(new jn({map:t("fiera",[1043,339,212,17]),color:6274773,emissive:472135,specular:16449535,shininess:24})),u=e(t("fiera",[1145,246,13,89]),7327742),d=s(new be({color:14876671})),l=n(tl,0,.1,"water",({add:M,curve:m,bead:x})=>{let y=new Tn(.71,48,Qn,Qn),b=y.attributes.uv;for(let v=0;v<b.count;v++)b.setY(v,b.getY(v)*1.75);M(f,y.rotateX(-Qn/2),0,.608,0),m(u,.043,[[.021,1.44,.446],[.021,1.4,.488],[.021,1.235,.511],[.021,.954,.552],[.021,.607,.581]]),m(d,.008,[[.037,1.424,.486],[.034,1.406,.523],[.036,1.234,.547],[.024,.954,.589],[.03,.607,.617]]);for(let v=0;v<11;v++){let S=v*2*Qn/11;x(d,.021+ws(S)*.052,.611,Js(S)*.048+.581,.025,.023+v%4*.009,.027)}},!1),p=[0,1].map(()=>n(tl+.021,.615,.681,"",({add:M})=>{M(d,new ae(1,.041,5,40).rotateX(-Qn/2))},!1)[0]);return r([...h,...l,...p],tl,2.49,.31,.855,c),M=>{p.forEach((m,x)=>{let y=(M*1.23+.5*x)%1;m.scale.set(.048+y*.248,.09,.038+y*.064),m.position.y=.602+.017*ws(y*Qn)})}}function Y_({model:n,map:t,paint:e,contact:i},s,r){i(em,.225,2.6,.97,0),n(em,0,.1,"prints",o=>{let{add:a,bead:c,box:h,curve:f,panel:u}=o;zf(o,s,.815,2.264,.26),h(s,0,.045,.139,1.779,.09,.449),h(Ff,0,1.156,-.044,1.644,2.224,.117),a(1455933,Bf(0,.831,0,Qn,.114),0,2.264,-.1);for(let d of[-1,1]){let l=.396*d,p=.077*d;u(e(t("bottega",[d>0?839:652,398,180,532])),l,1.16,.019,.785,2.15);for(let M of[-.33,.33])h(jd,l+M,1.155,.047,.093,2.15,.055);for(let M of[.148,.811,2.176]){h(jd,l,M,.048,.604,.108,.063);for(let m of[-.33,.33])c(yr,l+m,M,.077,.021)}for(let[M,m]of[[.483,.511],[1.499,1.225]])for(let x of[-1,1])h(el,l+x*.27,M,.033,.014,m,.018),h(el,l,M+x*m*.5,.033,.548,.014,.018);for(let M of[.37,1.947]){h(Ff,d*.668,M,.088,.252,.04,.024);for(let m of[.55,.693,.765])c(yr,d*m,M,.104,.015)}h(9523491,p,1.274,.092,.066,.382,.066);for(let M of[1.137,1.411])c(yr,p,M,.128,.048);f(yr,.024,[[p,1.148,.123],[p,1.164,.198],[p,1.383,.198],[p,1.402,.123]])}h(jd,0,2.243,.033,1.615,.061,.092);for(let d=1;d<12;d++){let l=d*Qn/12;h(d%2?Ff:yr,.438*Js(l),2.264+.438*ws(l),.054,.751,.022,.047,l),c(yr,.601*Js(l),2.264+.601*ws(l),.067,.021)}for(let d of[.186,.585,.766])a(d===.186?yr:Ff,new ae(d,.024,6,32,Qn),0,2.264,.071);c(yr,0,2.28,.063,.109,.11,.055),Of(o,r,.637,3.05,.171,.675,1.024,-.252),Of(o,r,.445,3.239,.158,.638,.572,-.48)})}function im(n){let t=n.paint(n.map("stone",[631,4,619,618])),e=n.paint(n.sprigs[1],16777215,!0);return Y_(n,t,e),X_(n,t,e)}var is=1590849,q_=2188892,To=12416553,Qd=16760136,kf=16769964,$s=Math.PI;function Z_({map:n,part:t,own:e}){let i=n("doorway",[0,0,1536,1024]),s=i.image.getContext("2d"),r=n("doorway").image;for(let l of[-1,1])s.save(),s.translate(768,0),s.scale(l,1),s.save(),s.clip(new Path2D("M329 141L482 136L508 368L462 519L342 500L295 392L308 283Z")),s.drawImage(r,17,708,184,284,288,121,229,415),s.restore(),s.save(),s.clip(new Path2D("M283 621H527V667L580 720L533 1024H284Z")),s.drawImage(r,1323,603,212,421,272,621,319,403),s.restore(),s.restore();let o=Array.from({length:33},(l,p)=>.31+p*.0165),a=[-4,...o.map(l=>-l).reverse(),...o,4],c=[2.5,...Array.from({length:43},(l,p)=>.012-p*.019),-2.5],h=new Qt(8,5,a.length-1,c.length-1),{position:f,uv:u}=h.attributes;for(let l=0;l<f.count;l++){let p=a[l%a.length],M=c[Math.floor(l/a.length)],m=Math.abs(p)-.575,x=M+.302,y=Math.max(0,1-(m/.225)**2-(x/.242)**2),b=Math.max(0,1-Math.abs(Math.hypot(m,x+.225)-.151)/.067);f.setXYZ(l,p,M,.136*Math.sqrt(y)+.058*b),u.setXY(l,p/8+.5,M/5+.5)}let d=t(h,e(new be({map:i})),-5.14,.9,4,1,1);return d.rotation.y=$s/2,d.userData.solid=!0,d.material}function sm({model:n,map:t,paint:e,contact:i,sprigs:s},r){let c=e(t("doorway",[299,814,120,191])),h=e(s[3],16777215,!0);i(-4.695,r,.98,1.04,-1.6);let f=n(-4.695,-1.6,r,"",({turn:u,add:d,bead:l})=>{let M=u(c,[[.206,.038],[.189,.086],[.199,.19],[.264,.398],[.329,.589],[.341,.68],[.314,.79],[.257,.877],[.203,.922]]).attributes.uv;for(let m=0;m<M.count;m++)M.setX(m,.5-.49*Math.cos(6*Math.PI*(M.getX(m)-.25)));for(let m of[.037,.919])u(2315155,[[.162,-.035],[.212,-.02],[.217,.017],[.196,.036],[0,.036]],0,m,0),d(14786880,new ae(.212,.013,6,24).rotateX($s/2),0,m,0);l(4677665,0,1.02,0,.284,.211,.269);for(let m=0;m<7;m++){let x=m*$s*2/7;d(h,new Qt(.592,.528).rotateX(-.48).rotateY(x),.233*Math.sin(x),1.141+.06*Math.cos(m*4),.233*Math.cos(x))}d(h,new Qt(.57,.62).rotateX(-1.46),0,1.26,0)});for(let u of f)u.userData.solid=!0}function rm(n,t){let{model:e,paint:i,map:s,sprigs:r}=n,o=Z_(n);sm(n,1.91),sm(n,5.934);let a=i(r[0],16777215,!0),c=i(r[2],16777215,!0),h=i(r[1],16777215,!0),f=i(s("supper",[693,450,58,30])),u=e(-5.162,-1.6,4,"",l=>{let{curve:p,box:M,bead:m,add:x,turn:y}=l;zf(l,t,1.249,3.24,.254),M(t,0,.035,.14,2.63,.073,.39);for(let b of[-1,1]){let v=b*2.16;M(is,v,3.43,.061,.112,1.163,.094);for(let S of[-1,1])p(is,.021,[[v,3.931,.104],[v+S*.231,3.698,.104],[v+S*.239,3.222,.104],[v,2.962,.104]]);for(let S of[2.834,4.03])m(To,v,S,.12,.051,.103,.051);p(is,.032,[[v,3.74,.08],[v,3.96,.24],[v,3.911,.51],[v,3.74,.502]]),p(is,.018,[[v,3.27,.068],[v,3.068,.253],[v,2.791,.353],[v,2.771,.51]]),y(2635312,[[.026,0],[.05,.099],[.211,.262],[.217,.314],[.158,.347]],v,2.742,.502),y(16764276,[[.151,0],[.205,.471],[0,.471]],v,3.056,.502),y(2699832,[[.223,0],[.229,.06],[.157,.099],[.126,.166],[.055,.193],[.045,.237]],v,3.522,.502);for(let S=0;S<6;S++){let _=S*$s/3;p(is,.018,[[v+.149*Math.cos(_),3.045,.502+.149*Math.sin(_)],[v+.201*Math.cos(_),3.543,.502+.201*Math.sin(_)]],2)}for(let S of[3.048,3.535,3.63])m(To,v,S,.502,S===3.63?.154:.207,.021,S===3.63?.154:.207);M(t,b*3.23,2.302,.104,1.107,.092,.284),x(a,new Qt(1.46,1.21).rotateY(-b*.43),b*2.98,4.62,.191)}m(Qd,0,4.477,.288,.114,.17,.112),m(6652973,.085,4.632,.286,.121,.047,.057)});for(let l of u)l.rotation.y=$s/2,l.userData.solid=!0;let d=i(s("shutters",[151,408,91,337]));return e(0,0,0,"",({add:l,box:p,panel:M,curve:m,bead:x})=>{function y(b,v,S,_,w){p(t,b,v-.046,.12,S+.21,.132,.414),p(kf,b,v+.017,.136,S+.24,.032,.437);for(let T of[-1,1]){let A=b+S*T*.34;p(t,A,v-.219,.079,.166,.223,.207),p(kf,A,v-.147,.123,.221,.064,.266);let E=S*(w?.189:.474),R=b+T*(S-E)*.5,F=w?-.32*T:0,B=v+_*.5,N=w?.113:.07;l(q_,new Ie(E,_,.062).rotateY(F),R,B,N),M(d,R,B,N+.033,E-.06,_-.06,F);for(let z of[-1,1])p(is,R+z*(E*.5-.017),B,N+.04+z*Math.sin(-F)*E*.49,.038,_,.044),l(is,new Ie(E,.046,.042).rotateY(F),R,B+z*_*.378,N+.052),x(To,R+T*E*.358,B+z*_*.378,N+.087+Math.abs(Math.sin(F))*E*.358,.031)}if(!w)return;let g=S*.521;p(f,b,v+.158,.273,g,.223,.271);for(let T of[.058,.248])p(To,b,v+T,.278,g+.039,.031,.31);for(let T of[-1,0,1])l(c,new Qt(.591,.55).rotateY(T*.48).rotateX(-.36),b+T*g*.355,v+.36,.39);for(let T of[-1,1])m(is,.027,[[b+T*g*.435,v+.49,.053],[b+T*g*.435,v+.033,.47],[b+T*g*.435,v-.16,.054]])}y(-3.269,.013,1.73,2.526,!1),y(3.831,.013,2.225,2.443,!0);for(let[b,v,S]of[[-4.42,4.253,1.74],[3.38,4.18,2.46],[5.13,3.421,1.4],[10.79,4.72,1.34],[12.72,4.56,.93],[24.6,5.36,2.067],[28.51,6.66,2.531],[43.92,5.78,2.62],[47.06,5.356,1.675]])l(h,new Qt(S,S*.86).rotateY(.164).rotateZ(.11*Math.sin(b)),b,v,.28),l(a,new Qt(S*.71,S*.52).rotateY(-.43),b+S*.37,v+.179,.314);for(let[b,v,S]of[[.3,11,-1.6],[15.99,12,0],[32,20,0],[47.5,3,1.6],[59.6,6.7,1.6]])for(let _=0;_<v;_++){let w=Math.min(1,v-_);p(t,b-v*.5+_+w*.5,S+.061,.024,w-.007,.122,.073)}}),o}function om({model:n,paint:t,map:e,sprigs:i}){let s=t(e("pavers"),15383216),r=t(i[1],16777215,!0);n(0,0,0,"",({add:o,box:a,bead:c})=>{for(let[h,f,u]of[[.3,4.96,10.9],[7.863,5.49,4.15],[23.89,5.646,3.08],[26.857,7.166,2.774],[35.085,10.65,13.64],[52.44,6.33,20.84]]){let d=Math.ceil(u/3.25),l=u/d;for(let M=0;M<d;M++){let m=h-u*.5+l*(M+.5);for(let x of[-1,1]){a(s,m,f+.325,-2.37+x*1.21,l+.004,.117,2.562,0,x*.259);for(let y=0;y<10;y++){let b=new se(.05,.071,2.53,8).rotateX($s/2+x*.259);o([12011552,14247224,12078121,14579008][(M+y)%4],b,m-l*.5+y*l*.1,f+.395,-2.37+x*1.212)}}o(12605228,new se(.148,.148,l+.004,10).rotateZ($s/2),m,f+.711,-2.37)}let p=h-.162*u;a(15116397,p,f+.647,-1.94,.562,1.464,.5),a(kf,p,f+1.299,-1.94,.662,.11,.61);for(let M of[-1,1])a(11361073,p+M*.22,f+1.458,-1.94,.091,.322,.419);a(12475183,p,f+1.66,-1.94,.711,.171,.591),c(13792066,p,f+1.719,-1.94,.304,.095,.217),o(r,new Qt(2.54,1.75).rotateY(.21),h+u*.38,f-.403,.364)}},!1)}function am({model:n,paint:t,sprigs:e}){let i=t(e[1],16777215,!0),s=t(e[3],16777215,!0);n(59.455,1.66,2.78,"",({add:r,box:o,bead:a,curve:c,turn:h})=>{for(let f of[-1,1]){let u=2.785*f;h(is,[[.156,0],[.164,.105],[.126,.149],[.112,.467],[.134,.52],[.071,.617],[.053,4.054],[.082,4.181],[.16,4.242],[.17,4.334],[.108,4.42]],u,0,0);for(let[d,l]of[[.11,.159],[.482,.124],[.55,.119],[4.161,.107],[4.273,.171]])r(Qd,new ae(l,.021,7,20).rotateX($s/2),u,d,0);for(let d of[0,-2.43])c(is,.047,[[u,3.322,d],[u-.106*f,3.801,d],[u-.576*f,4.407,d],[u-1.159*f,4.7,d]]),c(To,.026,[[u,4.19,d],[u-.271*f,4.524,d],[u-.398*f,4.355,d],[u-.217*f,4.24,d],[u-.157*f,4.353,d]]);r(i,new Qt(1.84,2.35).rotateY(-f*.513),u,4.113,.172),r(s,new Qt(1.14,1.224).rotateY(-f*.211),u-.668*f,4.525,.32);for(let d=0;d<5;d++)a(To,u,1.058+.587*d,0,.075,.114,.075)}o(is,0,4.52,0,5.48,.042,.065);for(let f=0;f<11;f++){let u=(f-5)*.497,d=new ae(.197,.018,6,18,$s).rotateZ($s);r(is,d,u,4.516,.01),a(Qd,u,4.31,.018,.031)}for(let f=-6;f<=6;f++){let u=f*.409;o(To,u,.023,.021,.395,.044,.056),a(kf,u,.017,.051,.026,.024,.016)}})}function Gf(n){let t=Array.from({length:5},(e,i)=>n("pip",[434*i,0,434,724]));return(e,i,s)=>{let r=Math.round(Math.acos(-Math.sin(i))*4/Math.PI);e.material.map=t[r],e.scale.x=Math.cos(i)<0?-s:s}}var Ci=Math.PI,Ei=1593667,Ra=15181901,Vf=13533491,Ks=16774359,nl=6960672,Ca=5604139,il=16763926,vi=16028247;function J_({map:n,paint:t,model:e,own:i,contact:s}){let r=t(n("fiera",[1110,922,196,31])),o=t(n("fiera",[947,727,94,18])),a=i(new jn({color:16764740,transparent:!0,opacity:.36,shininess:71,depthWrite:!1})),c=t(n("fiera",[1335,674,45,39])),h=t(n("fiera",[936,825,59,49])),f=t(n("fiera",[1215,834,16,18])),u=t(n("fiera",[1008,664,16,18])),d=20.946,l=.568;s(d,l,2.631,1.438,0),e(d,0,l,"market",({add:p,box:M,turn:m,curve:x,bead:y})=>{let b=new ke(1,10,7);function v(_,w,g,T,A=.067){p(Ca,new ke(1,7,4).scale(A,A*.376,A*.133).rotateZ(T).rotateX(-.686),_,w,g)}function S(_,w,g,T,A,E){M(nl,_,w+.051,g,T-.026,.077,E);for(let R of[-1,1]){for(let F of[-1,1])M(r,_+R*(T/2-.05),w+A/2,g+F*(E/2-.049),.067,A,.065);for(let F=0;F<2;F++){let B=w+A*(.241+F*.483);M(r,_,B,g+R*(E/2-.019),T,A*.431,.041),p(r,new Ie(E-.08,A*.43,.042).rotateY(Ci/2),_+R*(T/2-.021),B,g);for(let N of[T/2-.058,.058-T/2])y(nl,_+N,B,g+R*E*.5,.013,.013,.008)}}}for(let _ of[-1,1]){S(_*.446,0,-.213,.882,.356,.388),S(_*.446,.353,-.213,.882,.356,.388);let w=_>0?.426:.387;S(_*.438,0,.229,.866,w,.446),M(nl,_*.438,w-.052,.232,.787,.04,.373);for(let g=0;g<3;g++){let T=g===2?3:4;for(let A=0;A<T;A++){let E=_*.438+.187*(A-(T-1)/2)+(g===1?.009:0),R=w+.019+(g===2?.135:g*.014)+Math.sin(4*A+g)*.011,F=[.338,.153,.254][g],B=(_<0?[16089870,16228885,16745753]:[f,15938833,12853005])[(A+g)%3];p(B,b.clone().scale(.097,_>0?.083:.097,.092),E,R,F);for(let N of[-1,1])v(E+N*.029,R+.087,F,.32*N,.041)}}}p(Ks,new se(.106,.106,.057,20).rotateX(Ci/2),-.551,.454,.423),p(h,new Tn(.096,22),-.551,.454,.454);for(let _ of[-1,1]){let w=_*.526;m(o,[[.179,0],[.218,.025],[.259,.152],[.295,.176],[.26,.184],[.236,.161],[.177,.019],[0,.019]],w,.706,-.202);for(let[g,T]of[[.736,.221],[.792,.237],[.871,.282]])p(Vf,new ae(T,.014,5,24).rotateX(Ci/2),w,g,-.202);for(let g=0;g<12;g++){let T=2*Ci*g/12;x(10245406,.008,[[.217,.724],[.24,.811],[.279,.871]].map(([A,E])=>[w+A*Math.sin(T),E,-.202+A*Math.cos(T)]),4)}for(let g=0;g<8;g++){let T=g*Ci/3,A=w+.172*Math.sin(T)*(g<6?1:.424),E=-.202+.172*Math.cos(T)*(g<6?1:.424),R=g<6?.905:1.018;if(_<0)p(g%2?u:il,b.clone().scale(.101,.089,.083).rotateZ(.53*g),A,R,E),v(A-.051,R+.096,E,g*.566);else{let F=b.clone(),B=F.attributes.position;for(let N=0;N<B.count;N++){let z=B.getY(N),O=.083*(1-.341*z);B.setXYZ(N,B.getX(N)*O,.091*z+.04*Math.max(0,z)**4,B.getZ(N)*O)}F.computeVertexNormals(),p(g%2?6499168:4596290,F,A,R,E),y(Ca,A,R+.123,E,.016,.024,.017)}}for(let g=0;g<6;g++)v(_*(.305+.096*g),1.086+.082*Math.sin(g),-.39,.81*g,.14)}p(c,new Tn(.069,18),.52,.946,.068),m(14787348,[[0,.713],[.114,.713],[.134,.751],[.138,.946],[.121,1.041],[.047,1.107],[0,1.11]],0,0,-.154),m(a,[[0,.71],[.121,.71],[.146,.738],[.15,.956],[.14,1.043],[.054,1.127],[.054,1.273],[.072,1.275],[.072,1.304],[0,1.304]],0,0,-.154);for(let[_,w]of[[.733,.131],[1.302,.069]])p(16769418,new ae(w,.008,5,21).rotateX(Ci/2),0,_,-.154);x(Ks,.006,[[-.076,.757,-.032],[-.086,.984,-.046],[-.054,1.091,-.081]]),x(Ra,.017,[[.044,1.213,-.154],[.154,1.195,-.154],[.162,1.096,-.154],[.122,1.04,-.154]]),M(Ca,0,.893,-.013,.014,.133,.012,.251);for(let _ of[-1,1])v(.041*_,.929-.021*_,-.005,_*.65,.049);p(r,new se(.058,.041,.083,11),0,1.318,-.154);for(let _ of[-1,1]){x(Ca,.012,[[_*.719,.727,-.213],[_*.916,.692,.137],[_*.966,.44,.229]]);for(let w=0;w<5;w++)v(_*(.902+.066*Math.sin(2*w)),.696-w*.061,.07+w*.044,_*(w+1)*.793,.103);y(il,_*.94,.367,.267,.077,.114,.077);for(let w=0;w<5;w++){let g=w*2*Ci/5;p(Ks,b.clone().scale(.038,.017,.016).rotateZ(g),_*.93+.035*Math.cos(g),.619+.035*Math.sin(g),.23)}y(Vf,_*.93,.619,.238,.025)}M(r,.747,.987,-.132,.033,.421,.023,-.161),M(nl,.777,1.178,-.113,.288,.176,.034,-.047),M(Ei,.777,1.178,-.091,.261,.143,.011,-.047),y(Ra,.789,1.18,-.072,.054,.053,.012),M(Ks,.789,1.181,-.055,.012,.071,.009)})}function $_({turn:n,curve:t,bead:e,add:i},s){for(let[c,h]of[[.818,0],[-.818,0],[.081,.809]]){let l=function(p,M,m){return[c+p*u-m*d,M,h+p*d+m*u]},f=Math.atan2(h,c),u=Math.cos(f),d=Math.sin(f);n(Ei,[[0,.409],[.275,.409],[.278,.449],[0,.449]],c,0,h),n(Vf,[[.253,.449],[.253,.468],[0,.468]],c,0,h);for(let p of[-1,1]){for(let M of[-1,1])t(Ei,.017,[l(.202*p,.019,.209*M),l(.154*p,.329,.154*M),l(.137*p,.441,.133*M)]),e(Ra,...l(.202*p,.019,.209*M),.027);t(Ei,.011,[l(.171*p,.182,.18),l(.171*p,.173,-.18)]),t(Ei,.013,[l(.171,.182,.18*p),l(-.171,.182,.18*p)]),t(Ei,.021,[l(.146,.414,.157*p),l(.212,.541,.22*p),l(.258,.912,.229*p),l(.277,1.023,.127*p),l(.291,1.054,0)]),t(Ei,.013,[l(.241,.458,.11*p),l(.259,.713,.14*p),l(.257,.904,.121*p),l(.262,.889,.045*p),l(.262,.843,.072*p)])}t(Ei,.015,[l(.251,.447,0),l(.282,1.039,0)]),e(Ra,...l(.29,1.054,0),.018)}n(Ei,[[0,.309],[.071,.309],[.071,.364],[.039,.377],[.039,.669],[.141,.72],[0,.72]],0,0,0);for(let c=0;c<4;c++){let h=c*Ci/2+.49;t(Ei,.023,[[.316,.042],[.248,.03],[.06,.315],[.102,.569],[.294,.719]].map(([f,u])=>[f*Math.cos(h),u,f*Math.sin(h)])),e(Ei,.316*Math.cos(h),.041,.316*Math.sin(h),.041)}n(Ei,[[0,.714],[.47,.714],[.474,.739],[0,.739]],0,0,0),n(s,[[0,.739],[.472,.74],[.472,.78],[.462,.792],[0,.792]],0,0,0),i(Ra,new ae(.46,.008,5,48).rotateX(Ci/2),0,.79,0);for(let[c,h]of[[-.294,-.096],[.279,.079]])n(Ks,[[0,.793],[.091,.798],[.11,.81],[.095,.817],[0,.802]],c,0,h),n(Ks,[[0,.808],[.044,.808],[.061,.89],[.051,.891],[.04,.823],[0,.823]],c,0,h),e(4201490,c,.881,h,.055,.008,.055),t(Ks,.009,[[c+.048,.86,h],[c+.084,.868,h],[c+.087,.838,h],[c+.054,.827,h]],7);let r=2507896,o=-.091,a=-.056;n(Ks,[[0,.793],[.086,.794],[.098,.831],[.114,.909],[.092,.967],[.082,.999],[.096,1.03],[0,1.03]],o,0,a),t(r,.014,[[o+.084,1.01,a],[o+.14,1.017,a],[o+.154,.96,a],[o+.101,.903,a]]);for(let c of[.826,1.021])i(r,new ae(.093,.009,5,18).rotateX(Ci/2),o,c,a);for(let c=0;c<8;c++){let h=c*Ci/4,f=Math.cos(h),u=Math.sin(h);e(il,o+f*.104,.91,a+u*.104,.031,.044,.031);let d=o+.122*f,l=a+.113*u,p=1.105+.022*Math.cos(3*h);t(Ca,.006,[[o,1.028,a],[o+.061*f,1.084,a+u*.061],[d,p,l]],5);for(let M=0;M<5;M++){let m=M*Ci*2/5;e(il,d+.029*Math.sin(m),p+.024*Math.cos(m),l,.021,.02,.013)}e(Vf,d,p,l,.019)}e(Ca,o,1.082,a,.098,.056,.093);for(let c of[-1,1])e(il,o+c*.035,1.141,a,.035,.036,.036)}function K_({add:n,curve:t,bead:e,turn:i},s){let r=s([50,22,697,483]),o=s([608,204,19,23]),a=s([153,210,43,26]),c=s([263,357,38,30]),h=s([332,355,21,28]),f=s([279,472,29,7]),u=s([384,164,18,31]),d=s([319,51,35,12]),l=s([628,94,17,16]),p=s([156,127,27,26]);function M(v,S,_,w,g=r){for(let A of[1,-1]){let E=new Qt(1,1,14,w.length-1),{position:R,uv:F}=E.attributes;for(let B=0;B<w.length;B++){let[N,z,O,V]=w[B];for(let nt=0;nt<=14;nt++){let ut=B*15+nt,lt=Ci*(nt/14-.5),Et=(z+O)/2+A*(O-z)*.5*Math.sin(lt);R.setXYZ(ut,v+(_-Et)*.00308,(461-N)*.00308,S-A*V*.00308*Math.cos(lt));let ot=(z+O)/2+A*(O-z)*.5*(.14*Math.sin(lt)+.86*lt*2/Ci);F.setXY(ut,ot/697,1-N/483)}}E.computeVertexNormals(),n(A===1?r:g,E)}}let m=.818,x=-.818;M(m,0,115,[[124,119,121,1],[139,86,154,31],[172,80,166,43],[218,75,194,68],[273,82,194,72],[301,89,173,61],[311,110,164,38]]),M(m,-.023,115,[[76,135,145,6],[82,113,154,27],[96,92,174,42],[116,83,178,45],[123,83,189,45],[131,82,177,43],[144,83,182,41],[162,99,178,33],[176,128,164,21],[187,145,146,1]]),e(p,m+.088,1.015,-.012,.068,.081,.083);for(let v of[-1,1])t(16377284,.009,[[m+.131,.981,v*.05],[m+.159,1.039,v*.023],[m+.124,1.079,v*.042]]);e(16772025,m-.045,.974,-.152,.015),t(a,.073,[[m,.831,-.088],[m-.035,.688,-.177],[m-.185,.589,-.142]]),t(o,.047,[[m-.172,.59,-.149],[m-.247,.559,-.137]]),e(vi,m-.287,.541,-.126,.068,.039,.039);for(let v=0;v<4;v++)e(vi,m-.322,.534-v*.011,-.106-v*.014,.044,.011,.011);e(c,m-.112,.507,0,.278,.116,.19),e(c,m-.276,.407,0,.156,.151,.181),i(c,[[.169,.187],[.177,.199],[.166,.311],[.155,.458],[.089,.494]],m-.271,0,0);for(let v of[-1,1]){e(a,m-.007,.71,v*.124,.111,.131,.048);for(let S=0;S<7;S++)e(12068891,m+.097-.039*S,.55+S*.011,v*.181,.012,.041,.011);t(vi,.051,[[m-.273,.342,.098*v],[m-.258,.137,v*.108],[m-.27,.071,v*.105]]),e(f,m-.318,.049,v*.114,.118,.047,.066),e(nl,m-.26,.024,v*.12,.046,.027,.056),e(Ra,m-.37,.084,v*.114,.019,.013,.023)}M(x,0,559,[[123,542,578,22],[147,532,602,36],[165,523,615,57],[197,508,615,61],[234,489,597,71],[278,495,591,65],[308,510,599,54]]),M(x,.018,559,[[78,555,580,25],[91,537,593,36],[108,523,602,43],[116,511,603,42],[122,521,607,41],[136,516,601,39],[149,524,580,36],[159,531,563,29]]);for(let[v,S,_,w]of[[l,.199,.026,0],[Ei,.142,.053,.039],[l,.137,.061,.091]])n(v,new se(S,S,_,25).rotateZ(.422),x-.004-w*.41,1.126+w*.914,.014);e(o,x+.035,.812,-.111,.067,.088,.062),t(o,.066,[[x+.009,.868,-.109],[x+.095,.667,-.146],[x+.193,.694,-.108]]),t(vi,.047,[[x+.184,.699,-.111],[x+.15,.854,-.065],[x+.103,.943,-.04]]),e(o,x+.191,.694,-.109,.066),e(vi,x+.109,.952,-.054,.041,.063,.039);for(let v=0;v<3;v++)e(vi,x+.127-v*.014,.975-v*.011,-.079,.015,.037,.014);for(let v of[-1,1]){t(Ei,.019,[[x-.127,.53,v*.091],[x-.159,.775,v*.081],[x-.117,.916,v*.078],[x-.042,.951,v*.081]]),t(h,.105,[[x,.498,v*.088],[x+.267,.487,v*.106],[x+.297,.36,v*.111],[x+.28,.114,v*.111]]),n(8999461,new se(.111,.116,.039,14),x+.283,.138,v*.111),e(f,x+.335,.056,v*.111,.144,.059,.068),e(3481880,x+.335,.019,v*.111,.139,.017,.068);for(let S=0;S<3;S++)e(11826493,x+.384-S*.021,.108,v*.111,.005,.006,.032)}let y=.081,b=.809;M(y,b,305,[[95,298,311,7],[106,262,340,49],[125,235,360,63],[161,225,369,71],[175,229,367,63],[198,249,337,49]],u),e(u,y,.715,b,.204,.229,.149),t(4860702,.012,[[y+.174,.706,b+.087],[y,.68,b+.157],[y-.174,.706,b+.087]]);for(let v of[-.09,0,.09])e(9917743,y+v,.682,b+.151,.029,.017,.009);M(y,b-.047,305,[[30,296,308,9],[41,273,327,34],[59,256,333,41],[84,253,340,43],[102,267,340,41],[118,280,330,32],[136,292,317,19]],d),e(p,y+.014,1.152,b+.026,.128,.102,.093);for(let v of[-1,1])e(vi,y+.113*v,1.145,b-.014,.027,.044,.021),e(o,y+.162*v,.969,b-.011,.079,.084,.083),e(16309185,y+.126*v,1.181,b-.003,.024,.055,.037);e(d,y+.025,1.275,b-.044,.168,.079,.171),e(d,y+.002,1.259,b-.129,.158,.033,.132);for(let v of[-1,1])t(h,.099,[[y+.104*v,.496,b],[y+.135*v,.494,b-.223],[y+.13*v,.101,b-.311]]),n(8999461,new se(.101,.104,.044,14),y+.131*v,.137,b-.304),e(f,y+.142*v,.056,b-.36,.071,.057,.132);t(o,.075,[[y+.163,1.019,b-.041],[y+.247,.807,b-.093],[y+.149,.821,b-.224]]),e(o,y+.15,.821,b-.224,.071),t(vi,.04,[[y+.147,.825,b-.219],[y+.061,.858,b-.291]]),e(vi,y+.057,.854,b-.303,.048,.053,.044);for(let v=0;v<4;v++)e(vi,y+.043,.879-.014*v,b-.349,.042,.012,.013);i(Ks,[[0,.817],[.048,.817],[.068,.903],[.057,.906],[.048,.829],[0,.828]],y-.017,0,b-.322),e(4201490,y-.017,.898,b-.322,.055,.008,.055),t(Ks,.009,[[y+.033,.884,b-.322],[y+.071,.895,b-.322],[y+.079,.849,b-.322],[y+.035,.838,b-.322]],7),t(o,.072,[[y-.149,1.013,b],[y-.226,.943,b-.011],[y-.318,.967,b-.057]]),e(o,y-.302,.966,b-.058,.071),t(vi,.047,[[y-.301,.957,b-.053],[y-.33,1.099,b-.08]]),e(vi,y-.336,1.113,b-.081,.055,.073,.033);for(let v=0;v<4;v++){let S=v*.02,_=[y-.319-S*1.37,1.237-.013*Math.abs(v-1),b-.076];t(vi,.012,[[y-.306-S,1.151,b-.081],_],3),e(vi,..._,.012)}t(vi,.016,[[y-.298,1.118,b-.087],[y-.272,1.188,b-.091]],4)}function cm(n){J_(n);let{paint:t,map:e,model:i,contact:s}=n,r=t(e("stone",[631,4,619,618]),16769212),o=23.813,a=6.361;s(o,a,3.123,2.179,0);let c=i(o,0,a,"cafe",h=>{$_(h,r),K_(h,f=>t(e("fiera",f)))});for(let h of c)h.userData.figure=!0,h.material.vertexColors&&(h.material=n.own(h.material.clone()))}var si=Math.PI,_r=16768940,j_=15248485,Ao=11487524,Q_=14127139,tv=2311239;function Hi(n,t,e,i,s){let r=new Qt(n,t,6,5),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)/n,h=o.getY(a)/t;o.setZ(a,e*(1-4*c*c-2*h*h))}return r.computeVertexNormals(),r.rotateX(s).rotateY(i)}function lm({model:n,paint:t,contact:e,map:i,part:s,intact:r,sprigs:o}){let a=[t(i("lemon",[701,367,133,117])),t(i("lemon",[1191,308,185,150]))],c=[2,0,3].map(l=>t(o[l],16777215,!0)),h=t(i("orchard",[297,348,61,93])),f=new Map;function u(l,p,M,m=1,x=1.86){let y=m===1,b=m===2,v=x/(y?2.08:.894),S=e(l,p,v*1.54,v*1.24,M),_,w=m;if(f.has(w)){_=[];for(let{geometry:g,material:T}of f.get(w)){let A=s(g,T,l,M,p,v,v,v);A.castShadow=A.receiveShadow=!0,A.rotation.y=l*2.276,_.push(A)}}else{_=n(l,M,p,"",({turn:g,curve:T,bead:A,add:E})=>{g(a[+b],[[.149,0],[.19,.02],[.19,.067],[.274,.18],[.292,.29],[.262,.385],[.214,.43],[.231,.47],[.233,.49],[.199,.49],[.19,.444]],0,0,0),g(b?2642834:Ao,[[.232,.458],[.236,.478],[.233,.498],[.185,.498],[.184,.445]],0,0,0),g(5846305,[[.195,.448],[0,.448]],0,0,0),g(b?Q_:15899221,[[.236,.479],[.236,.487]],0,0,0);for(let[R,F]of[[.193,.059],[.269,.381],[.218,.426]])E(b?1398147:12148528,new ae(R,.009,5,28).rotateX(si/2),0,F,0);if(y){T(h,.052,[[0,.43,0],[.035,.76,.007],[-.015,.96,.02],[.072,1.37,.02]]);for(let R=0;R<5;R++){let F=2*si*R/5,B=Math.sin(F),N=Math.cos(F);T(h,.027,[[0,.85+R*.043,.01],[B*.21,1.13,N*.21],[B*.44,1.46,N*.44]]),E(c[1],Hi(1.15,.94,.215,F,-.14),B*.29,1.54+.047*Math.cos(R*3),N*.29);let z=B*.548,O=N*.548,V=1.377+.09*Math.sin(7*R);A(16163593,z,V,O,.078,.109,.078),A(16762904,z,V-.109,O,.018),E(c[1],Hi(.38,.215,.075,F,-.43),B*.112,.51,N*.112)}E(c[1],Hi(1.37,.98,.216,0,-1.24),0,1.823,0)}else{for(let R=0;R<4;R++){let F=si*R/2+.317;E(c[m],Hi(.86,.434,.167,F,-.17),.138*Math.sin(F),.612+.035*(R%2),.138*Math.cos(F))}E(c[m],Hi(.74,.52,.15,.13,-1.19),0,.704,0)}}),f.set(w,_.map(g=>({geometry:g.geometry,material:g.material})));for(let g of _)g.scale.setScalar(v),g.rotation.y=l*2.276}r(_,l,M+x,p,v*(y?.79:.51),S)}function d(l,p,M,m,x=4){let y=t(x===3?o[3]:x===4?o[1]:bushes[x],16777215,!0),b=M<1;n(l,p,M,"",({add:v})=>{let S=b?.111:.081;if(b)for(let _ of[-1,1])v(y,Hi(.64*m,.83*m,.049,.71*_,-.025),-.198*m*_,.53*m,-.051);v(y,Hi(m,m,S,b?0:si,.023),0,.5*m,0),v(y,Hi(.67*m,.83*m,S*.614,b?.24:si/2,-.083),.097*m,.553*m,b?.126:.036)})}return{pot:u,vine:d}}function hm({model:n,paint:t,map:e,sprigs:i,own:s},r){let o=s(e("stone",[4,632,618,618]).clone());o.wrapS=o.wrapT=xn;let a=t(o,16112311),c=t(e("stone",[700,58,449,135])),h=t(e("stone",[0,0,626,626]),13934456),f=t(i[1],16777215,!0),u=e("cypress-near"),d=[16777215,14084568,12902111].map(M=>t(u,M,!0)),l=[[103,292,295,559],[545,212,429,630],[1060,323,377,528]].map(M=>t(e("shutters",M))),p=[16770442,16769228,16037270,16764558].map(M=>t(e("stone",[5,637,511,531]),M));n(0,0,0,"",({box:M,add:m,bead:x,panel:y,curve:b})=>{function v(S,_,w,g,T,A){let E=_-S,R=Math.ceil(E/3.8);for(let F=0;F<R;F++){let B=S+E*(F+.5)/R,{position:N,normal:z,uv:O}=M(a,B,(g+T)/2,w-A/2,E/R,g-T,A).attributes;for(let V=0;V<O.count;V++){let nt=z.getX(V)?N.getZ(V):N.getX(V),ut=z.getY(V)?N.getZ(V):N.getY(V);O.setXY(V,nt/5,ut/5)}M(c,B,g-.048,w-A/2,E/R,.104,A+.036)}}v(-5.22,5.81,-.052,4.86,-1.65,4.7),v(5.81,10,-.052,5.39,-1.65,4.7),v(10,19.45,-.052,r-.04,-.08,6.89),v(19.45,22,-.052,r-.04,-.08,5.31),v(22,25.46,-.054,5.55,-.06,4.73),v(25.46,28.28,-.054,7.07,-.06,5.34),v(28.28,42,-.054,10.53,-.06,5.36),v(42,63,-.055,6.21,-9.3,4.75);for(let[S,_,w]of[[-6,6,-1.6],[10,42,0],[46,48.98,1.6],[56.22,63,1.6]])v(S,_,7.99,w-.05,-11,8);for(let[S,_]of[[8,-1.61],[44,-.01]])M(a,S,_-5.5,3.9,4,11,8);M(a,-6.09,.8,3.97,1.85,5.14,8.12);for(let S of[-5.22,-6.65])M(_r,S,3.401,4.01,.342,.189,8.39),M(Ao,S,3.509,4.01,.416,.105,8.45);for(let S=0;S<31;S++){let _=new se(.153,.153,2.2,10,1,!0).rotateZ(si/2);m([10894117,11947561,13722673][S%3],_,-6.04,3.58,-.064+.273*S)}for(let S of[.11,7.9]){for(let _=0;_<10;_++)M(c,-5.099,-1.368+.494*_,S,.22,.485,.303);M(_r,-5.045,3.19,S,.39,.22,.41),x(j_,-5.05,3.51,S,.177),m(f,Hi(1.72,2.11,.29,si/2,0),-4.876,2.52,S)}for(let S=0;S<7;S++)m(f,Hi(1.67,1.194,.172,si/2,.09),-4.993,3.206+.19*Math.cos(S),1+S);for(let[S,_,w]of[[-5.22,5.8,4.89],[5.8,10,5.43],[22,25.46,5.6],[25.46,28.28,7.1],[28.28,42,10.57],[42,63,6.25]]){M(_r,(S+_)/2,w,.041,_-S,.086,.357),M(Ao,(S+_)/2,w+.077,.047,_-S,.065,.36);for(let g=S+.13;g<_;g+=.279)m([12077355,14054722,12145958][Math.floor(17*g+100)%3],new se(.135,.139,.48,8).rotateX(si/2),g,w+.131,.017)}for(let[S,_,w,g]of[[25.45,7.08,5.34,2],[28.27,10.54,5.36,3]]){M(c,S-.046,_-.124,-w/2,.224,.215,w+.19),M(Ao,S-.1,_+.014,-w/2,.225,.087,w+.28);for(let T=0;T<g;T++){let A=-1.13-T*1.54,E=_-1.64;y(l[(T+g)%3],S-.069,E+.52,A,.8,1.14,-si/2),M(_r,S-.118,E-.057,A,.266,.102,.932),M(tv,S-.171,E+.018,A,.208,.132,.757),m(f,Hi(.912,.661,.059,-si/2,-.057),S-.25,E-.059,A)}b(10575411,.036,[[S-.2,_,-.45],[S-.11,_-.36,-.45],[S-.11,4.9,-.45]]);for(let T=0;T<4;T++)m(f,Hi(1.31,1.071,.108,-si/2,.01),S-.18,_-.342+.15*Math.sin(T),-.375-1.08*T);M(c,S+.792,_+.242,-1.723,.48,.744,.418),M(Ao,S+.792,_+.65,-1.723,.644,.115,.533)}for(let S=0;S<11;S++){let _=64-7.37*S,w=14.6+2.09*Math.sin(_),g=-4.91+1.26*Math.cos(2*_),T=1.91+.22*Math.sin(S),A=p[S%4],E=-8.39+.22*Math.sin(S);M(A,_,(g-.12+E)/2,w,T*2,g-.12-E,3.66),M(a,_+.7,E-.81,w,T*2+2.31,1.66,4.42),M(_r,_+.7,E-.02,w,T*2+2.46,.115,4.49);for(let R=0;R<14;R++){let F=2*si*R/14,B=new pc(1);B.scale(.97,.45+.25*Math.sin(3.7*R),.821).rotateY(R+S),m([14588261,15844254,12222555,15183996][(S+R)%4],B,_+.73+3.11*Math.cos(F),-8.86+.122*Math.cos(R),w+2.25*Math.sin(F))}for(let R of[-1,1])M(h,_+R*T*.519,g+.077,w,T*1.11,.166,4,-R*.365),M(_r,_+R*T*.519,g-.035,w-1.979,T*1.11,.121,.142,-R*.365);M(Ao,_,g+.504,w,.162,.129,4.07),M(_r,_,g-.283,w,T*2+.16,.145,3.8),M(A,_+.91,g+.521,w+.61,.488,1.29,.477),M(Ao,_+.91,g+1.194,w+.61,.643,.133,.617);for(let R=0;R<3;R++){let F=g-1.337-R*2.055,B=S%2?3:2;if(F-.82<E)break;for(let N=0;N<B;N++){let z=_+(N-(B-1)/2)*(B===3?1.194:1.714);y(l[(N+S+R)%3],z,F,w-1.837,.944,1.434,si),M(_r,z,F-.771,w-1.889,1.045,.115,.259),(N+S+R)%3===1&&m(f,Hi(1.187,.738,.091,si,0),z,F-.765,w-2.033)}for(let N of[-1,1])y(l[(S+R)%3],_+N*(T+.017),F,w,1.036,1.434,N*si/2),M(_r,_+N*T,F-.768,w,.397,.134,1.126)}for(let R=0;R<3;R++){let F=_+T+.427*R+.49,B=g+1.53+.778*Math.sin(S+R*3),N=w-.96+.731*R,z=B-1.9-E;M(6507308,F,E+z/2,N,.132,z,.137);let O=Math.min(2.12,(B-E)*.47);for(let V of[0,si/2]){let nt=new Qt(O,O*2).rotateY(V);m(d[(S+R)%d.length],nt,F,B-O,N)}}}},!1)}var Eo=2178112,t0=7552810,Pa=13333794,sl=16764519,rl=Math.PI;function e0({model:n},t,e,i,s){n(t,e,0,s,({box:o,add:a,bead:c})=>{o(t0,0,0,.066,.349,.467,.145),o(Eo,0,0,.14,.284,.395,.047);for(let h of[-1,1])for(let f of[-1,1])c(sl,.102*h,.158*f,.162,.019);a(Pa,new se(.111,.111,i-.107,24).rotateX(rl/2),0,0,(i+.153)/2);for(let h=0;h<6;h++)a(10774325,new ae(.122,.021,6,18),0,0,.187+h*.038)});let r=n(t,e,i,s,({box:o,add:a,bead:c})=>{for(let[h,f]of[[.293,.039],[.224,.015]])a(Pa,new ae(h,f,8,36));a(sl,new ae(.298,.01,6,36),0,0,.035);for(let h=0;h<8;h++){let f=h*rl/4,u=Math.cos(f),d=Math.sin(f);o(Pa,u*.165,d*.165,0,.301,.037,.053,f),c(sl,u*.292,d*.292,0,.041)}c(Eo,0,0,0,.086),c(sl,0,0,.068,.052),a(Eo,new se(.023,.023,.18,10).rotateX(rl/2),.29,0,.103),a(t0,new se(.042,.039,.133,12).rotateX(rl/2),.29,0,.161),c(Pa,.29,0,.23,.043,.043,.02)});return o=>{for(let a of r)a.rotation.z=o}}function fm({model:n}){n(0,0,0,"",({curve:t,box:e,bead:i,add:s})=>{e(Eo,54.743,6.079,1.92,12.592,.078,.094);for(let r of[48.6,53.8,56.2,58.6,61])e(Eo,r,6.079,.957,.065,.086,1.929),s(Pa,new ae(.085,.023,6,20),r,6.018,1.92),i(sl,r,6.017,1.92,.031);t(t0,.013,[[48.6,2.25,.318],[48.6,5.974,.319],[48.6,6.105,1.89],[53.8,6.086,1.929]]);for(let r of[42.67,51.98,62.118])e(Eo,r,6.146,1.7,.066,.072,3.44),i(Pa,r,6.158,3.43,.084);for(let[r,o]of[[42.67,51.98],[51.98,62.118]]){let a=c=>[r+c*(o-r),6.144-2.52*c*(1-c),3.43];t(Eo,.017,[0,.25,.5,.75,1].map(a),24);for(let c=1;c<15;c++){let[h,f,u]=a(c/15);s([11217204,16757538,1811366][c%3],new ai(.225,.449,3).rotateZ(rl).scale(1,1,.147),h,f-.207,u)}}})}var vr=1.92/696;function ev(n,t,e){let i=[[99,206,206,0,0,-86,0,0],[102,187,226,24,0,-84,-29,24],[109,175,243,36,0,-77,-49,31],[119,169,256,46,0,-65,-57,40],[130,168,267,52,0,-51,-60,49],[144,170,276,55,0,-26,-61,46],[157,171,281,56,2,-6,-60,44],[164,170,283,56,5,2,-59,44],[171,168,284,56,11,12,-57,43],[175,166,285,55,14,21,-56,43],[179,165,285,54,12,27,-55,43],[183,164,284,53,4,32,-54,41],[188,162,283,52,1,35,-54,40],[196,161,280,50,0,43,-54,36],[203,163,276,48,0,50,-51,32],[210,161,272,44,0,59,-48,24],[216,163,266,40,0,66,-45,19],[221,170,259,36,0,71,-39,14],[227,188,247,32,0,76,-32,10],[231,202,236,28,0,78,-29,9]],s=72,r=new Qt(1,1,s,i.length-1),{position:o,uv:a}=r.attributes,c=new sn(new Float32Array(o.count*3),3);i.forEach(([h,f,u,d,l,p,M,m],x)=>{let y=3*Math.exp(-(((h-177)/16)**2));for(let b=0;b<=s;b++){let v=Math.PI*(2*b/s-1),S=Math.sin(v),_=Math.cos(v),w=x*(s+1)+b,g=f+(u-f)*(.5-.5*_),T=h-Math.max(0,h-198)*.32*S*S;o.setXYZ(w,(210-g+l*Math.pow(Math.max(_,0),30))*vr,(795-T)*vr,-d*S*vr);let A=y+((S<0?M:m)-y)*Math.abs(S)*(1+.25*(1-Math.abs(S))),E=p-.055*A-Math.max(0,p-35)*.32*S*S;a.setXY(w,(135+.81*A+.586*E)/235,1-(90-.586*A+.81*E)/202);let R=Math.max(h<130?174:h<157?207:194,g);c.setXYZ(w,(R-45)/314,1-(Math.max(107,T)-75)/738,An.smoothstep(_,.18,.62))}}),r.setAttribute("profile",c),t.onBeforeCompile=h=>{h.uniforms.supper={value:e.map},h.vertexShader=`attribute vec3 profile; varying vec3 sideView;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sideView=profile;`),h.fragmentShader=`uniform sampler2D supper; varying vec3 sideView;
`+h.fragmentShader.replace("#include <map_fragment>","diffuseColor*=mix(texture2D(supper,sideView.xy),texture2D(map,vMapUv),sideView.z);")},r.computeVertexNormals(),n(t,r)}function nv(n,t,e){function i(a,c=!1){let h=new ei(a.map(([m,x,y])=>new W(210-m,795-x,e*y))),f=c?12:20,u=(a.length-1)*3,d=new Qt(1,1,f,u),{position:l,uv:p}=d.attributes,M=new sn(new Float32Array(l.count*3),3);for(let m=0;m<=u;m++){let x=h.getPoint(m/u),y=h.getTangent(m/u),b=new W(-1,0,0).cross(y).normalize(),v=y.clone().cross(b),S=a[Math.floor(m/3)],_=a[Math.ceil(m/3)],w=m%3/3,g=An.lerp(S[3],_[3],w),T=An.lerp(S[4]??S[3],_[4]??_[3],w);for(let A=0;A<=f;A++){let E=2*Math.PI*A/f,R=Math.cos(E),F=Math.sin(E),B=m*(f+1)+A,N=x.clone().addScaledVector(v,g*R).addScaledVector(b,T*F);l.setXYZ(B,N.x*vr,N.y*vr,N.z*vr),p.setXY(B,.5+.45*Math.sin(E+.65),.5+.48*Math.cos(m/u*Math.PI*(c?1:5)));let z=v.clone().multiplyScalar(R).addScaledVector(b,F),O=Math.max(.16+.1*e*z.z,.26-.51*z.x+.48*z.y+.35*e*z.z),V=c?.12+.88*R*R:An.smoothstep(795-N.y,327,348),nt=O*V,ut=c&&e===1?Math.max(0,1-(F/.56)**2-((m/u-.74)/.15)**2)*Math.max(0,R):0;M.setXYZ(B,.47+.74*nt+.18*ut,.22+.92*nt+.46*ut,.2+.91*nt+.78*ut)}}d.setAttribute("color",M),d.computeVertexNormals(),n(t,d)}let s=e===1,r=s?311:294,o=s?416:419;i([[264,317,96,18,20],[271,336,98,21,23],[280,351,99,20,22],[286,365,96,20,21],[288,376,88,19,20],[290,387,72,17,19],[s?298:291,396,56,15,16],[r-6,o-11,38,12,13],[r-2,o-5,24,11,17],[r,o,12,10,19],[r,o+1,6,9,17],[r,o+2,0,0,13]]);for(let a=0;a<4;a++){let c=o-12+9*a,h=[4.9,5,4.7,4.1][a],f=[18,22,20,14][a],u=r+3*e;i([[r,c,15,h*.86],[u+e,c,6,h*1.03],[u,c+1,0,h],[u-3*e,c+3,-f*.52,h*.95],[u-8*e,c+5,-f*.86,h*.87],[u-11*e,c+6,-f,h*.66],[u-14*e,c+6,-f-1,0]],!0)}i([[r,o-7,29,6.8],[r,o-14,21,7.4],[r-e*3,o-18,13,6],[r-e*7,o-19,5,5.2],[r-e*9,o-18,0,4],[r-e*11,o-17,-3,0]],!0)}function um({model:n,map:t,contact:e,own:i},s,r,o){let a=t("supper",[45,75,314,738]),c=i(new be({map:a})),h=i(new be({map:t("wave",[710,197,235,202])})),f=e(s,o,.89,.66,r),u=i(new be({map:t("wave",[976,497,20,31]),vertexColors:!0})),d=n(s,r,o,"rosa",({add:l})=>{function p(M,m=!1){let y=new Qt(1,1,40,M.length-1),{position:b,uv:v}=y.attributes;M.forEach(([S,_,w,g,T=0,A=S,E=_,R],F)=>{let B=m?An.smoothstep(S,302,335):0;for(let N=0;N<=40;N++){let z=2*Math.PI*N/40,O=F*41+N,V=_+(w-_)*(.5-.5*Math.cos(z)),nt=Math.acos(Math.cos(z))/Math.PI,ut=E+(w-E)*(.6*(.5-.5*Math.cos(z))+.4*nt);R!==void 0&&(ut=nt<=.45?E+(220-E)*nt/.45:220+(R-220)*(nt-.45)/.55),b.setXYZ(O,(210-V)*vr,(795-S-5*B*Math.cos(z))*vr,(T-g*Math.sin(z))*vr),v.setXY(O,(ut-45)/314,1-(A+B*(270-ut)*.27-75)/738)}}),y.computeVertexNormals(),l(c,y)}ev(l,h,c),p([[211,196,232,27],[225,190,237,32],[240,194,237,32],[254,184,240,37,0,254,197],[261,173,236,41,0,261,193]]),p([[143,290,294,1],[148,275,311,18],[166,264,323,29],[188,267,324,30],[205,281,313,18],[209,289,296,2]]),p([[245,213,236,29],[255,180,261,70,0,255,194],[274,157,269,88,0,274,169],[307,127,259,96],[322,126,252,92],[341,137,249,86],[351,145,242,80],[366,128,248,86,0,366,145,248],[379,126,254,89,0,379,138.5,254],[412,116,264,107,0,412,126.5,264],[435,111,275,112,0,435,123,275],[450,109,281,114,0,450,122.5,281],[550,91,317,128,0,550,113.5,294],[595,96,325,134,0,592,109,297],[599,95,326,135,0,600,111,297],[605,94,327,136,0,607,127,298],[666,85,339,142,0,666,126,304],[684,137,268,83],[692,205,223,5]]);for(let M of[-1,1])p([[252,242,247,1,66*M],[259,234,254,20,72*M],[273,228,274,33,83*M],[302,229,294,37,93*M],[322,237,292,32,96*M,316],[335,247,295,26,97*M,328],[337,268,272,1,97*M,330]],!0),nv(l,u,M),p([[660,188,225,20,42*M,702],[697,189,220,19,42*M,707],[736,192,219,15,42*M,727],[747,188,225,23,42*M,754],[762,148,225,23,42*M,768],[772,135,226,25,42*M,771],[788,146,221,23,42*M,775],[795,165,218,20,42*M,776]])});for(let l of d)l.rotation.y=.14,l.userData.solid=!0;return l=>{f.visible=!l;for(let p of d)p.visible=!l}}function Hf({group:n,own:t,map:e,contact:i,touch:s},r,o,a){let c=new Ye;c.position.set(r,o,a),n.add(c),i(r,a,2.06,1.46,o);let h=e("supper",[693,450,58,30]),f=e("supper",[506,498,111,23]),u=new Map;function d(j,Y=null){return u.has(j)||u.set(j,t(new Fi({color:j,map:Y}))),u.get(j)}let l=d(16764575,h),p=d(16772260,f),M=d(15244368),m=d(16775145),x=d(16771785),y=d(2840454),b=t(new jn({color:13167615,transparent:!0,opacity:.49,depthWrite:!1,shininess:89,side:ye})),v=t(new be({color:16775639}));function S(j,Y,ht=0,$=0,_t=0){let mt=new en(t(j),Y);return mt.position.set(ht,$,_t),mt.castShadow=Y!==b&&Y!==v,mt.receiveShadow=!0,mt.userData.id="table",mt.userData.solid=!0,s.push(mt),c.add(mt),mt}function _(j,Y,ht=0,$=0,_t=0){return S(new In(Y.map(([mt,kt])=>new It(mt,kt)),32),j,ht,$,_t)}function w(j,Y,ht){let $=new ei(ht.map(_t=>new W(..._t)));return S(new ci($,10,Y,7),j)}function g(j,Y,ht,$,_t,mt){S(new ae(Y,ht,5,32),j,$,_t,mt).rotation.x=Math.PI/2}_(l,[[.09,.04],[.09,.16],[.07,.21],[.11,.32],[.06,.49],[.09,.55],[.07,.59],[.1,.62],[.08,.72],[.23,.77],[.595,.77],[.626,.79],[.626,.84],[.6,.855],[0,.855]]),g(M,.62,.009,0,.845,0);for(let j=0;j<4;j++){let Y=Math.PI*(.25+j/2);w(l,.043,[[0,.16,0],[.18*Math.sin(Y),.13,.18*Math.cos(Y)],[.346*Math.sin(Y),.04,.346*Math.cos(Y)]])}let T=S(new se(.635,.64,.018,80),x,0,.858,0),A=e("supper",[1335,427,145,125]);A.wrapS=wi;let E=t(new Fi({map:A,side:ye})),R=new Qt(1,1,192,8),{position:F,uv:B}=R.attributes;for(let j=0;j<F.count;j++){let Y=B.getX(j),ht=1-B.getY(j),$=Y*Math.PI*2,_t=Math.cos($*8),mt=.632+ht*(.092+.024*Math.cos($*24)+.018*_t);F.setXYZ(j,mt*Math.sin($),.866-ht*(.346+.05*_t),mt*Math.cos($)),B.setXY(j,Y*8+.5,1-ht*(.846+.112*_t))}R.computeVertexNormals();let N=S(R,E);for(let[j,Y]of[[-.891,0],[.891,0],[.238,1.01]]){let ht=c.children.length;i(r+j,a+Y,.92,.89,o);let $=S(new se(.26,.249,.068,24),p,0,.47);$.scale.z=1.03,g(l,.25,.024,0,.429,0);for(let mt of[-1,1]){for(let kt of[-1,1]){let Jt=kt*.165,Ut=[[Jt+kt*.038,.014,.192*mt],[Jt,.29,.168*mt],[Jt,.478,.168*mt]];kt===1&&Ut.push([Jt+.047,.89,.204*mt],[Jt+.09,1.18,.22*mt]),w(l,.026,Ut)}w(l,.015,[[.164,.208,mt*.17],[-.164,.208,mt*.17]])}for(let mt of[.806,.94,1.109]){let kt=.17+(mt-.45)*.119;w(l,mt>1?.049:.029,[[kt,mt,-.2],[kt+.025,mt+.034,0],[kt,mt,.2]])}let _t=new Ee().makeRotationY(-Math.atan2(Y,j)).setPosition(j,0,Y);for(let mt of c.children.slice(ht))mt.applyMatrix4(_t)}let z=[];for(let j of[-1,1]){let Y=c.children.length;_(m,[[0,0],[.112,0],[.17,.029],[.165,.04],[.127,.022],[0,.022]],j*.403,.869),g(M,.147,.005,j*.403,.904,0);let ht=j*.255,$=j*.227;_(b,[[0,0],[.061,0],[.058,.011],[.011,.023],[.009,.112],[.057,.129],[.078,.192],[.067,.265]],ht,.869,$),g(v,.067,.005,ht,1.134,$),g(m,.055,.006,ht,.877,$),S(new se(.006,.008,.106,7),v,ht,.937,$),z.push(...c.children.slice(Y))}let O=_(m,[[0,0],[.112,0],[.17,.029],[.165,.04],[.127,.022],[0,.022]],0,.869,.407),V=S(new ae(.14,.006,5,32),y,0,.904,.407);V.rotation.x=Math.PI/2,_(x,[[.074,.869],[.106,.926],[.112,.981],[.065,1.058],[.084,1.107],[0,1.107]]);for(let j of[.908,1.066,1.093])g(y,j<1?.099:.076,.009,0,j,0);w(M,.014,[[.078,1.06,0],[.16,1.068,0],[.162,.988,0],[.097,.947,0]]);let nt=e("supper",[663,215,133,101]),ut=t(new be({map:nt,alphaTest:.46,side:ye}));for(let j of[0,Math.PI/2]){let Y=S(new Qt(.415,.315),ut,0,1.233,0);Y.rotation.y=j}let lt=t(new jn({color:8624550,shininess:70,specular:16777215})),Et=S(new ke(1,20,10),lt,.35,.916,-.011);Et.scale.set(.055,.013,.036);let ot=S(new ae(.04,.006,6,20),v,.35,.923,-.011);ot.rotation.x=Math.PI/2,ot.scale.x=1.31,ot.scale.y=.86;let pt=w(lt,.011,[[.392,.912,-.011],[.463,.919,-.011],[.523,.923,-.011]]);return(j,Y,ht)=>{for(let $ of z)$.visible=ht!==!1;O.visible=V.visible=!!ht,T.visible=N.visible=j,Et.visible=ot.visible=pt.visible=!!Y}}function dm({part:n,own:t,map:e,contact:i,touch:s}){let r=t(new jn({vertexColors:!0,specular:2628112,shininess:26})),o=new Map;function a(f,u=16777215,d=!1){let l=f.uuid+":"+u+":"+d;return o.has(l)||o.set(l,t(new Fi({map:f,color:u,side:d?ye:Li,alphaTest:d?.46:0}))),o.get(l)}function c(f,u,d,l,p,M=!0){let m=new Map;function x(g,T,A=0,E=0,R=0){let F=T.index?T.toNonIndexed():T;if(F.translate(A,E,R),typeof g=="number"){let B=new oe(g),N=F.attributes.position.count,z=new sn(new Float32Array(N*3),3);for(let O=0;O<N;O++)z.setXYZ(O,B.r,B.g,B.b);F.setAttribute("color",z),g=r}return m.has(g)||m.set(g,[]),m.get(g).push(F),F}function y(g,T,A,E,R,F,B,N=0,z=0){return x(g,new Ie(R,F,B).rotateZ(N).rotateX(z),T,A,E)}function b(g,T,A,E,R,F,B=0){return x(g,new Qt(R,F).rotateY(B),T,A,E)}function v(g,T,A,E,R,F=R,B=R){return x(g,new ke(1,12,8).scale(R,F,B),T,A,E)}function S(g,T,A,E=14){let R=new ei(A.map(F=>new W(...F)));return x(g,new ci(R,E,T,7))}function _(g,T,A,E,R,F=Math.PI*2){let B=T.map(([N,z])=>new It(N,z));return x(g,new In(B,32,-F/2,F),A,E,R)}p({add:x,box:y,panel:b,bead:v,curve:S,turn:_});let w=[];for(let[g,T]of m){let A=n(gi(T),g,f,u,d,1,1);A.castShadow=M&&!g.transparent,A.receiveShadow=!g.transparent,l&&(A.userData.id=l,s.push(A)),w.push(A)}return w}function h(f,u,d,l,p,M){for(let m of f)m.material=t(m.material.clone()),m.userData.cut=m.material.alphaTest,m.userData.figure=!0;f[0].userData.whole={parts:f,cx:u,cy:d,cz:l,radius:p,shade:M}}return{model:c,paint:a,map:e,contact:i,own:t,part:n,intact:h}}function pm(n,t){let e=new Set;n.traverse(({material:i})=>{if(!i||i.map||e.has(i)||!(i.isMeshLambertMaterial||i.isMeshPhongMaterial))return;e.add(i);let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-gouache",i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.pigment={value:t},o.vertexShader=`varying vec2 strokeUV;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 local=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
        strokeUV=vec2(local.x+.63*local.z,local.y+.85*local.z);
      `),o.fragmentShader=`varying vec2 strokeUV;uniform sampler2D pigment;
`+o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float brush=texture2D(pigment,strokeUV*.74).g-.32;
        diffuseColor.rgb*=1.+brush*1.38;
        diffuseColor.rgb+=max(0.,brush-.075)*vec3(.27,.153,.047);
      `)}})}function mm({own:n,part:t,model:e},i){let s=77;function r(){return(s=s*16807%2147483647)/2147483647}let o=document.createElement("canvas");o.width=o.height=768;let a=o.getContext("2d");a.fillStyle="#fff";for(let f=0;f<135;f++){let u=r()*6.28,d=Math.sqrt(r())*303,l=384+d*Math.cos(u),p=384+d*Math.sin(u);for(let M=0;M<36;M++){let m=r()*6.28,x=r()*75;a.globalAlpha=.36+.57*r(),a.beginPath(),a.ellipse(l+Math.cos(m)*x,p+Math.sin(m)*x,6+r()*16,3+r()*7,m,0,6.29),a.fill()}}let c=n(new be({map:n(new On(o)),transparent:!0,opacity:.43,color:2170189,depthWrite:!1})),h=n(new Qt().rotateX(-Math.PI/2));for(let[f,u,d,l,p]of i){let M=t(h,c,f,u+.008,d,l,1,p);M.rotation.y=r()*.48-.24,M.userData.figure=!0}return e(0,0,0,"",({add:f})=>{for(let[u,d,l,p,M]of i){let m=u,x=l;for(let y=0;y<90;y++){y%6===0&&(m=u+p*(r()-.48),x=l+M*(r()-.5));let b=.12+.073*(y%6),v=m+b*(r()-.5)*2.5,S=x+b*(r()-.5)*1.4;if(S>7.67||S<.08||v<-5||v>62.73||v>5.94&&v<10.03||v>41.95&&v<46.09||v>48.96&&v<56.28)continue;let _=new Tn(1,7).rotateX(-Math.PI/2);_.attributes.position.setY(0,-.008),_.scale(.025+.022*r(),1,.033+.028*r()).rotateZ(.19*r()).rotateY(r()*6.28),f([16453493,14551617,16724358,16750530,13041757,16759589,16773075][Math.floor(r()*7)],_,v,d+.014,S)}}},!1),f=>{c.opacity=.44-.32*f}}var gm={rehearsal:{bars:[[.34,.6],[4.04,.6],[8.64,.57],[12.09,.57],[16.39,.63],[20.09,.63]],strums:[.34,1.258,2.14,3.034,4.04,4.958,5.84,6.734,8.64,9.512,10.35,11.199,12.09,12.962,13.8,14.649,20.09,21.054,21.98,22.919],clarinet:[[.34,.522,69],[.94,.522,67],[1.54,.522,70],[2.14,.912,65],[12.09,.248,67],[12.375,.496,70],[12.945,.496,67],[13.515,1.083,65],[16.39,.134,69],[16.544,.414,70],[17.02,.822,77],[17.965,.274,76],[18.28,.548,74],[18.91,.274,69],[19.225,.239,70]],keys:[[.94,.312,58],[1.54,.312,58],[2.74,.312,58],[4.04,.134,64],[4.194,.388,65],[4.64,.522,67],[5.24,.522,72],[5.84,.522,70],[6.44,.456,67],[12.66,.296,67],[13.23,.296,67],[14.37,.296,67],[20.09,.548,67],[20.72,.822,72],[21.665,.274,70],[21.98,.548,69],[22.61,.479,67]]},concert:{bars:[[.34,.524],[2.96,.5246],[5.583,.5228],[8.197,.5259],[10.826,.5215],[13.434,.5271],[16.069,.5203],[18.671,.5283],[21.312,.5191],[23.908,.5295],[26.555,.5179],[29.145,.5306],[32.658,.5168],[35.242,.5317],[37.901,.57],[40.751,.75]],strums:[.34,1.142,1.912,2.693,2.96,3.763,4.534,5.316,5.583,6.383,7.151,7.93,8.197,9.001,9.774,10.558,10.826,11.624,12.391,13.168,13.434,14.24,15.015,15.8,16.069,16.865,17.63,18.405,18.671,19.479,20.256,21.043,21.312,22.107,22.87,23.643,23.908,24.718,25.496,26.285,26.555,27.348,28.109,28.881,29.145,29.957,30.737,31.527,32.658,33.449,34.209,34.979,35.242,36.056,36.837,37.63,37.901,38.773,39.611,40.46,40.751],clarinet:[[.34,.134,64],[.494,.322,65],[.864,.684,72],[1.65,.228,70],[1.912,.456,69],[2.436,.398,65],[2.96,.685,67],[3.747,.228,68],[4.009,.456,72],[4.534,.797,65],[5.583,.134,64],[5.737,.321,65],[6.106,.455,72],[6.629,.455,71],[7.151,.455,69],[7.674,.227,64],[7.936,.199,65],[10.826,.134,69],[10.98,.32,70],[11.348,.681,77],[12.13,.227,76],[12.391,.454,74],[12.912,.227,69],[13.173,.198,70],[13.434,.459,67],[13.961,.688,72],[14.752,.229,70],[15.015,.459,69],[15.542,.401,67],[21.312,.903,69],[22.35,.452,67],[22.87,.789,64],[23.908,.134,72],[24.062,.327,71],[24.437,.691,64],[25.232,.23,62],[25.496,.461,63],[26.026,.402,67],[29.145,.134,64],[29.299,.328,65],[29.676,.462,67],[30.206,.462,72],[30.737,.462,70],[31.267,.403,67],[32.658,.134,64],[32.812,.316,65],[33.175,.674,72],[33.95,.674,69],[34.725,.393,65],[37.901,.134,64],[38.055,.362,65],[38.471,.744,72],[39.326,.248,70],[39.611,.248,69],[39.896,.65,67],[40.751,1.89,69]],keys:[[.864,.272,62],[1.388,.272,62],[2.436,.272,62],[3.485,.273,60],[4.009,.273,60],[5.058,.273,60],[6.106,.272,60],[6.629,.272,60],[7.674,.272,60],[8.197,.686,69],[8.986,.229,70],[9.249,.458,69],[9.774,.458,66],[10.3,.229,63],[10.563,.2,62],[11.348,.271,58],[11.869,.271,58],[12.912,.271,58],[13.961,.274,64],[14.488,.274,64],[15.542,.274,64],[16.069,.134,64],[16.223,.319,65],[16.59,.679,72],[17.37,.226,69],[17.63,.453,74],[18.15,.395,72],[18.671,.23,67],[18.935,.46,70],[19.463,.46,67],[19.992,1.004,65],[21.831,.27,60],[22.35,.27,60],[23.389,.27,60],[24.437,.275,60],[24.967,.275,60],[26.026,.275,60],[26.555,.451,69],[27.073,.451,67],[27.591,.451,70],[28.109,.787,65],[29.676,.276,61],[30.206,.276,61],[31.267,.276,61],[33.175,.269,62],[33.692,.269,62],[34.725,.269,62],[35.242,.463,74],[35.774,.463,71],[36.306,.463,72],[36.837,.463,67],[37.369,.404,65],[38.471,.296,62],[39.041,.296,62],[40.181,.296,62],[40.751,2.1,57]]}};var Wf=2*Math.PI,$r=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Xf=(n,t,e)=>$r(1+n/t)*$r(1-n/e);function sv(n,t,e){let i=gm[n?.name],s=n?.time,r=i?.bars.findLast(([f])=>s>=f-.15),o=r?(s-r[0])/r[1]:0,a=r?$r(1+o*3)*$r((5.25-o)*2):0,c=Math.sin(t*2.18+e*2.3)*.014+a*Math.sin(o*Wf/5+e*.75)*.036,h=(1-Math.cos(o*Wf-e*.47))*a;return{sway:c,nod:h,sec:s,track:i,beat:o,energy:a}}function rv(n){return(t,e,i,s,r,o)=>{let a=document.createElement("canvas");a.width=i,a.height=s;let c=a.getContext("2d");return c.translate(-t,-e),c.save(),r&&c.clip(new Path2D(r),"evenodd"),c.drawImage(n,t,e,i,s,t,e,i,s),c.restore(),o?.(c),h=>h.drawImage(a,t,e)}}function Mr(n,t,e,i){n.translate(t,e),n.rotate(i),n.translate(-t,-e)}function ol(n,t,e){n.fillStyle=e,n.fill(new Path2D(t))}function ov(n,t){let e=n(176,395,310,337,"M176 395H444L450 461H486V654L323 679L298 732H176Z"),i=n(314,642,161,90,"M321 662Q386 671 417 647H475V732H321Z"),s="M374 168L384 161L407 174L500 180L612 330V395H511L490 305Q480 341 451 329L444 320Q397 363 342 365L321 372Q307 328 346 291L371 297Q424 290 433 272L442 252L453 245Z",r=n(160,32,445,410,"M160 32H610V450H160Z"+s,a=>{a.clip(new Path2D(s)),a.drawImage(t,275,299,48,69,307,288,74,86),a.drawImage(t,382,250,31,43,367,280,72,74),a.drawImage(t,375,237,38,71,397,239,65,78),a.drawImage(t,453,286,24,30,449,248,39,83)}),o=n(315,150,290,248,s);return(a,c,{sway:h,nod:f,sec:u,track:d})=>{a.save(),Mr(a,331,685,-.053*f),i(a),a.restore(),e(a),a.translate(0,2+f*3.3),Mr(a,348,415,h+.008*f),r(a);let l=0,p=0;if(d)for(let[M,m,x]of d.clarinet){let y=u-M;y<-.25||y>m+.32||(l=Math.max(l,$r(1+y/.21)*$r(1+(m-y)/.28)*(.066+(x-64)*.004)),p+=Xf(y,.07,.16))}Mr(a,380,168,.04-l-.026*Math.sin(c*2.61)-.026*p),o(a)}}function av(n){let t=n(800,402,441,330,"M800 473L984 408L1149 402L1241 491V732H800Z"),e=n(825,4,280,210,"M825 4H1105V173L1039 181L998 179L971 192L926 200L921 181L825 163Z"),i="M916 294Q918 288 925 287L928 277Q937 278 941 266L956 263L964 258Q1021 281 1048 282Q1069 282 1080 288L1079 293Q1099 305 1085 316Q1086 323 1077 326L1071 331Q1065 340 1054 336L1025 315Q949 327 916 304Z",s=n(786,6,537,524,"M786 148L929 172L957 184L992 166L1020 153L1105 165L1140 95H1323V474L1151 419Q1085 459 1001 426L939 528L819 478H786Z"+i,o=>{o.clip(new Path2D("M915 295Q926 247 964 256Q1014 278 1044 279Q1065 279 1083 288Q1107 316 1060 343L1024 319Q933 335 915 302Z")),o.fillStyle="#b45d2b",o.fillRect(914,240,209,119);let a=o.createLinearGradient(955,255,947,293);a.addColorStop(0,"#9b411b"),a.addColorStop(1,"#ffc586"),o.fillStyle=a,o.fillRect(913,253,112,72),ol(o,"M949 287L983 264L990 340L948 340Z","#6a3216");let c=o.createLinearGradient(986,264,1017,334);c.addColorStop(0,"#f4ae48"),c.addColorStop(.64,"#cd7622"),c.addColorStop(1,"#fda539"),o.fillStyle=c,o.fillRect(967,263,150,86);for(let[h,f]of[[30,"#914621"],[26,"#f4ae42"],[21,"#1b0b06"]])o.fillStyle=f,o.beginPath(),o.arc(1089,293,h,0,Wf),o.fill();ol(o,"M1007 305L1015 298L1058 351L1049 357Z","#592309"),o.lineWidth=1.45,o.strokeStyle="#ebc779";for(let h=0;h<5;h++)o.beginPath(),o.moveTo(1023+h*3.36,311+h*4.24),o.lineTo(1143+h*3.36,217+h*4.24),o.stroke()}),r=n(899,243,210,105,i);return(o,a,{sway:c,nod:h,sec:f,track:u})=>{t(o),o.translate(0,3+h*3),Mr(o,1035,472,c-.007*h),s(o),o.save(),Mr(o,1016,176,.038*Math.sin(2.85*a)+.029*h),e(o),o.restore();let d=.021*Math.sin(3.6*a);if(u)for(let l of u.strums){let p=f-l;p<-.22||p>.3||(d+=.205*Xf(p-.089,.124,.205)-.166*Xf(p+.063,.145,.116))}Mr(o,940,290,d),o.shadowColor="#71220199",o.shadowBlur=8,o.shadowOffsetY=6,r(o)}}function cv(n,t){ol(n,`M1808 367H${1902+t}L${1880+t} 408L${1847+t} 402L1810 387Z`,"#402312");for(let i=0;i<7;i++){let s=i/7,r=(i+1)/7,o=1840+(94+t)*s,a=1850+(42+t)*s,c=1840+(94+t)*r,h=1850+(42+t)*r,f=207+22*s*s,u=373+18*s,d=c-o,l=n.createLinearGradient(o,f,c,f-(a-o)*d/(u-f));l.addColorStop(0,"#481819"),l.addColorStop(.37,"#a04f24"),l.addColorStop(.48,"#ffe7a6"),l.addColorStop(.72,"#e3ae64"),l.addColorStop(1,"#722219"),ol(n,`M${a-21} ${u+18}L${h-21} ${u+18}L${h+1} ${u}L${a-1} ${u-3}Z`,i%2?"#572813":"#733910"),ol(n,`M${o-1} ${f}L${c+1} ${207+22*r*r}L${h+1} ${u+4}L${a-1} ${u}Z`,l),n.strokeStyle="#ffd494",n.lineWidth=2.2,n.beginPath(),n.moveTo(o,f),n.lineTo((o+c)/2,f+6),n.lineTo(c,207+22*r*r),n.moveTo((o+c)/2,f+6),n.lineTo((a+h)/2,u),n.stroke(),n.strokeStyle="#bb7935",n.beginPath(),n.moveTo((a+h)/2,u),n.lineTo((a+h)/2-20,u+13),n.stroke()}}function lv(n){let t=n(1580,360,343,372,"M1580 365H1817L1833 424H1923V732H1580Z"),e=n(1606,0,233,181,"M1606 0H1839V164L1761 174L1711 163H1606Z"),i="M1581 316Q1597 275 1617 286Q1654 305 1687 298L1729 273L1736 277L1734 284Q1757 288 1748 309L1740 329L1731 334L1688 328Q1594 347 1581 316Z",s=n(1568,0,308,403,"M1568 159L1718 154L1753 145L1839 168L1853 372L1814 391L1706 389L1680 365H1568Z"+i,a=>{a.clip(new Path2D("M1687 296L1728 270L1743 275L1757 291L1742 339L1687 331Z")),a.fillStyle="#26334c",a.fillRect(1687,275,53,60),a.fillStyle="#a53117",a.fillRect(1705,274,24,66),a.translate(1716,276),a.rotate(-.062);for(let c=0;c<5;c++)a.fillStyle="#ad6a2a",a.fillRect(-2,c*14-3,52,15),a.fillStyle="#ffe4b0",a.fillRect(-2,c*14-2,52,13),c!==2&&(a.fillStyle="#211411",a.fillRect(17,c*14+6,35,6))}),r=n(1570,250,209,111,i),o=n(1821,208,166,235,"M1931 222L1886 387L1835 397L1849 432H1985V213Z");return(a,c,{sway:h,nod:f,sec:u,track:d,beat:l,energy:p})=>{t(a),a.translate(0,11+f*2),Mr(a,1750,383,h+.004*f);let M=0,m=0;if(d)for(let[y,b,v]of d.keys){let S=u-y;S<-.65||S>b+.82||(m=Math.max(m,$r(1+S/.6)*$r(1+(b-S)/.77)),M+=Xf(S,.136,.27)*(.07+(v-61)*.016))}let x=3+Math.sin(c*2.7)*6+m*(20-39*Math.cos(l*Wf/2.5)*p);cv(a,x),a.save(),a.translate(x,0),o(a),a.restore(),s(a),a.save(),Mr(a,1740,163,.044*Math.cos(2.09*c)+.042*f),e(a),a.restore(),Mr(a,1606,310,.05*Math.sin(c*2.8)-M),r(a)}}function Yf(n,t){let e=[ov,av,lv][t](rv(n),n),i=document.createElement("canvas");i.width=716,i.height=732;let s=i.getContext("2d"),r=-1;function o(a,c){let h=Math.floor((c?.time??a)*18);return h===r?!1:(r=h,s.clearRect(0,0,716,732),s.save(),s.translate(-t*716,0),e(s,a,sv(c,a,t)),s.restore(),!0)}return{frame:i,pose:o}}var Zn=Math.PI,hv="pip vendors bruno pole bloom corte pavers calce lemon stone peachsky afterglow walkcat props shutters doorway details supper fiera bottega orchard cypress-near workshop porters concert bandmates parade shop wave atelier proof stamp card";async function n0(n){let t=hv.split(" ").concat(wf,Af);return Object.fromEntries(await Promise.all(t.map(async e=>[e,await n(e)])))}function qf(n,t){let e=new Xs({canvas:n,antialias:!0,alpha:!1});xo(e),e.shadowMap.enabled=!0,e.shadowMap.type=zi;let i=new Ui,s=new un(45,1672/941,.08,140);i.background=new oe(16764554),i.fog=new sc(16768693,14,87);let r=new Ti(16772832,3.31);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-12,right:12,top:10,bottom:-10,far:80}),r.shadow.bias=-24e-5,r.shadow.normalBias=.012;let o=new Oi(12504063,16362897,1.56);i.add(r,o,r.target);let a=new Set,c=U=>(a.add(U),U);function h(U,ct){let it=t[U];if(ct){let[qt,jt,ne,ue]=ct,ee=document.createElement("canvas");ee.width=ne,ee.height=ue,ee.getContext("2d").drawImage(it,qt,jt,ne,ue,0,0,ne,ue),it=ee}let At=c(new Xn(it));return At.colorSpace=tn,At.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),At.needsUpdate=!0,At}function f(U,ct,it,At,qt,jt=i){let ne=new en(c(U),c(ct));return ne.position.set(it,At,qt),jt.add(ne),ne}function u(U,ct={}){return c(new be({map:U,...ct}))}function d(U,ct=16777215){return c(new Fi({map:U,color:ct}))}let l=new Map;function p(U){return l.has(U)||l.set(U,d(null,U)),l.get(U)}let M=Tf(f,h),m=M.material.uniforms.day.value,x=h("peachsky"),y=M.material.uniforms.port.value,b=h("afterglow"),v=c(new Qt),S=c(new Ie),_=[],w=[],g=[],T={},A=[],E=new Map,R=i;function F(U){R=new Ye,i.add(R),T[U]=R}function B(U,ct,it,At,qt,jt,ne,ue=1){let ee=f(U,ct,it,At,qt,R);return ee.scale.set(jt,ne,ue),ee}let N=new Map;function z(U,ct,it){let At=[U,ct,it].join(":");if(!N.has(At)){let qt=S.clone(),{position:jt,normal:ne,uv:ue}=qt.attributes;for(let ee=0;ee<jt.count;ee++){let de=ne.getX(ee)?jt.getZ(ee)*it:jt.getX(ee)*U,Se=ne.getY(ee)?jt.getZ(ee)*it:jt.getY(ee)*ct;ue.setXY(ee,de/1.63+.5,Se/1.63+.5)}N.set(At,qt)}return N.get(At)}function O(U,ct,it,At,qt,jt,ne,ue=!0){let ee=U===lt?z(qt,jt,ne):S,de=B(ee,typeof U=="number"?p(U):U,ct,it,At,qt,jt,ne);return de.castShadow=ue,de.receiveShadow=!0,de}function V(U,ct){let it=U+":"+ct;return E.has(it)||E.set(it,h(U,ct)),E.get(it)}let nt=V("pavers"),ut=V("stone",[631,4,619,618]),lt=d(pt(ut,1,1));lt.color.setRGB(1.28,1.47,1.6);let Et=V("calce"),ot=V("stone",[629,629,623,623]);function pt(U,ct,it){let At=c(U.clone());return At.wrapT=At.wrapS=U===nt?wi:xn,At.repeat.set(ct,it),At}function j(U,ct,it,At,qt,jt=nt){let ne=jt===nt?4:3,ue=c(new Qt(1,1,Math.ceil((ct-U)/2),Math.ceil((At-it)/2))),ee=B(ue,d(pt(jt,(ct-U)/ne,(At-it)/ne)),(U+ct)/2,qt,(it+At)/2,ct-U,At-it);return ee.receiveShadow=!0,ee.rotation.x=-Zn/2,g.push(ee),ee}function Y(U,ct,it,At,qt,jt,ne=0){let ue=B(v,u(U),ct,it+jt/2,At,qt,jt);return ue.rotation.y=ne,_.push(ue.material),ue}function ht(U,ct,it,At,qt,jt){let ne=Y(U,ct,it,At,qt,jt);ne.material.transparent=!0,ne.material.alphaMap=Pn(256,256,ue=>{for(let ee of[!0,!1]){let de=ue.createLinearGradient(0,0,ee?256:0,ee?0:256);de.addColorStop(0,"#000"),de.addColorStop(ee?.052:.095,"#fff"),(ee||it>0)&&(de.addColorStop(.94,"#fff"),de.addColorStop(1,"#000")),ue.fillStyle=de,ue.fillRect(0,0,256,256),ue.globalCompositeOperation="multiply"}})}function $(U,ct,it,At,qt=0,jt=Et){let ne=B(v,d(pt(jt,(ct-U)/5,At/5)),(U+ct)/2,it+At/2,qt,ct-U,At);return ne.material.color.setRGB(1.24,1.02,1.12),ne.receiveShadow=!0,R===T.street&&(ne.userData.solid=!0),ne}function _t(){let U=document.createElement("canvas");U.width=U.height=128;let ct=U.getContext("2d"),it=ct.createRadialGradient(64,64,0,64,64,64);return it.addColorStop(0,"#fff"),it.addColorStop(.36,"#ffffff99"),it.addColorStop(1,"#ffffff00"),ct.fillStyle=it,ct.fillRect(0,0,128,128),c(new On(U))}let mt=_t();function kt(U,ct=R){let it=new Fr(c(new or({map:mt,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:mi})));return it.scale.set(U,U,1),ct.add(it),it}function Jt(U,ct,it,At,qt){let jt=f(v,u(mt,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),U,qt+.027,ct,R);return jt.rotation.x=-Zn/2,jt.scale.set(it,At,1),jt}function Ut(U,ct,it,At,qt,jt="",ne=!0,ue=0){let ee=ue||qt*U.image.width/U.image.height,de=B(v,u(U,{alphaTest:.45,side:ye}),ct,it+qt/2,At,ee,qt);if(ne||(de.material.side=Li),_.push(de.material),jt&&(de.userData.id=jt,A.push(de)),ne){let Se=Jt(ct,At,ee*.93,ee*.38,it),He=B(v,u(U,{alphaTest:.45,side:ye,colorWrite:!1,depthWrite:!1}),ct,it+qt/2,At,ee,qt);He.castShadow=!0,He.rotation.y=Math.atan2(En.x,En.z),de.userData.figure=!0,de.material.transparent=!0,w.push({m:de,base:Se,proxy:He,width:ee})}return de}let xt=[[0,33,510,465],[516,0,502,504],[1026,0,510,497],[0,522,512,420],[520,520,493,493],[1026,518,510,471]].map(U=>V("lemon",U)),X=12615980,P=2310215,J=16768936,tt=c(new In([[.085,0],[.08,.05],[.05,.09],[.06,.13],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]].map(([U,ct])=>new It(U,ct)),10));function Mt(...U){let ct=O(...U);return ct.userData.solid=!0,ct}function Q(U,ct,it,At){let qt=ct-U,jt=U+qt/2;Mt(lt,jt,At+.12,it,qt,.24,.34,!1),Mt(lt,jt,At+.81,it,qt,.14,.36);let ne=Math.floor(qt/.37),ue=c(new ks(tt,lt,ne));for(let ee=0;ee<ne;ee++)ue.setMatrixAt(ee,new Ee().makeTranslation(U+(ee+.5)*qt/ne,At+.24,it));ue.castShadow=ue.receiveShadow=!0,ue.userData.solid=!0,R.add(ue);for(let ee=U;ee<ct;ee+=5.7)Mt(lt,ee,At+.46,it,.4,.92,.4),Mt(lt,ee,At+.92,it,.5,.12,.51),C(ee,At+.19,it-.15,1.08)}function yt(U,ct,it,At){let qt=it-ct;Mt(lt,U,At+.11,(ct+it)/2,.24,.22,qt,!1),Mt(lt,U,At+.83,(ct+it)/2,.31,.133,qt);for(let jt=ct;jt<=it;jt+=.44)B(tt,lt,U,At+.24,jt,1,1,1).userData.solid=!0;for(let jt of[ct,it])Mt(lt,U,At+.46,jt,.34,.92,.34),Mt(lt,U,At+.91,jt,.42,.13,.42)}function Lt(U,ct){for(let it=0;it<12;it++){let At=ct+(it+1)*1.6/12,qt=O(lt,U+(it+.5)/3,At-.8,1,1/3,1.6,14,!1);g.push(qt),O(J,U+it/3,At-.04,1,.047,.07,14,!1).userData.solid=!0}}let G=V("shutters"),Wt=V("porters",[224,0,310,494]),Nt=dm({part:B,own:c,map:V,contact:Jt,touch:A});Nt.sprigs=[[0,70,618,500],[625,0,629,617],[0,630,619,624],[625,628,629,626]].map(U=>V("bloom",U));let{pot:I,vine:C}=lm(Nt,xt);function K(U,ct,it,At,qt,jt=!1){let ne=B(v,u(null,{colorWrite:!1,depthWrite:!1,side:ye}),U,ct+1,it,qt,2);return ne.userData.id=At,A.push(ne),tm(Nt,U,ct,it,At,qt,jt)}function rt(U,ct,it,At=.53){let qt=Y(ot,U,ct-At*.5,it,At,At);return qt.rotation.z=Zn/4,qt}F("street"),hm(Nt,Ln),om(Nt),_.push(rm(Nt,lt)),B(new Qt(Ge[1]-Ge[0],8).rotateX(-Zn/2),new _n({uniforms:M.material.uniforms,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 shore;
      void main(){
        shore=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`uniform sampler2D day,night;
      uniform float time,dusk;
      varying vec2 shore;
      void main(){
        float ripple=sin(shore.y*9.5+time+sin(shore.x*1.65))*cos(shore.x*7.53-time*.71);
        vec2 uv=.108+.075*sin(shore*vec2(.24,.31)+ripple*.052);
        vec3 sea=mix(texture2D(day,uv).rgb,texture2D(night,uv).rgb,dusk);
        sea=mix(sea,mix(vec3(.006,.31,.48),vec3(.005,.025,.12),dusk),.37);
        sea*=.54+.46*smoothstep(-4.,3.,shore.y);
        sea+=smoothstep(.93,1.,ripple)*mix(vec3(.68,.79,.91),vec3(.14,.25,.39),dusk);
        gl_FragColor=vec4(sea,1.-smoothstep(2.,4.,shore.y));
        #include <colorspace_fragment>
      }`}),(Ge[0]+Ge[1])/2,-9,4,1,1).renderOrder=-2,j(-6,6,-6,8,-1.6),Lt(6,-1.6),j(10,42,-6,8,0),Lt(42,0),j(46,49,-6,8,1.6),j(56.2,63,-6,8,1.6),Q(-6,6,7.91,-1.6),Q(10,42,7.91,0),Q(46,49,7.91,1.6),Q(56.2,63,7.91,1.6),yt(62.84,.28,7.9,1.6);for(let U of[48.86,56.34])yt(U,4.51,7.89,1.6);for(let U of[6,42]){let ct=ba(U);O(lt,U+2,ct+1.28,7.86,4.74,.19,.34,!1).rotation.z=Math.atan(.4);for(let it=0;it<=10;it++)O(P,U+it*.4,ct+.16*it+.29,7.86,.042,.58,.042,!1)}Y(G,.3,-1.6,0,11,6.49).userData.solid=!0;let dt=V("porters",[1020,0,280,498]),Yt=u(dt,{color:1839666,transparent:!0,opacity:.63,depthWrite:!1}),$t=B(v,Yt,-1.8,-.59,.015,-1.14,2.02);$t.userData.id="echo",A.push($t);let Tt=k(-1.49,-.08,.07),Rt=um(Nt,-2.49,-1.6,5.51),Xt=Hf({group:R,own:c,map:V,contact:Jt,touch:A},-.55,-1.6,5.84);I(-4.42,6.77,-1.6,1,2.5),I(3.45,1,-1.6,1,2.64),I(4.14,6.92,-1.6,0,1.06),I(3.36,7.09,-1.6,2,.87),$(5.8,10,-1.6,7),C(7.4,2.3,.21,2.8);for(let U of[6.5,7.5,8.5,9.5])rt(U,ba(U)+1.27,.024,.37);$(10,22,0,Ln);for(let U of[13.84,16.18,20.63])rt(U,1.18,.014,.35);ht(V("bottega",[0,82,465,859]),11.74,2.72,.017,2.42,2.59),C(10.2,3.47,.214,2.03),C(14.34,4.1,.24,1.52,3),I(10.75,6.77,0,1,2.13),I(11.55,6.86,0,0,.83),cm(Nt);function le(U,ct,it,At=!1,qt){let jt=At?t.pole:t.bruno,ne=Pn(ct,At?990:862,ue=>{ue.save(),ue.translate(-U,At?-5:0),ue.clip(new Path2D(it)),ue.drawImage(jt,0,0),qt?.(ue,jt),ue.restore()});return ne.colorSpace=tn,ne}let H=V("bruno",[0,0,485,862]),st=V("bruno",[1290,0,484,862]),ft=[H,V("vendors",[0,0,511,1011]),le(493,336,"M562 0H830V862H536V821Q540 805 564 802L565 792V601L545 485L527 462Q513 411 572 331L571 218L565 205Z"),le(883,401,"M883 0H1178V91Q1213 159 1156 181L1160 231Q1230 241 1268 328L1278 382L1178 392L1180 478L1175 684L1177 782V862H883Z"),st],Pt=[H,le(39,459,"M194 0H500V998H169Q155 935 178 885Q141 855 163 798Q125 798 148 701Q132 678 146 622Q116 563 147 514Q146 417 142 368L201 267L178 208Q128 144 171 95L194 71Z",!0,(U,ct)=>{U.drawImage(ct,179,61,31,156,154,61,56,156),U.drawImage(ct,182,275,63,720,122,275,123,720)}),le(577,318,"M577 0H788V69L771 89L784 110Q793 126 811 126L865 134V212Q838 222 792 251Q783 272 814 324Q851 383 878 411L889 565Q845 657 780 752L764 820L775 888L785 918Q804 918 816 933L847 940V999H577Z",!0,(U,ct)=>{U.drawImage(ct,719,480,68,283,719,480,123,283),U.save(),U.clip(new Path2D("M628 397L731 268Q816 272 856 411L825 492L649 470Z")),U.drawImage(ct,186,283,79,249,628,265,230,236),U.restore(),U.save(),U.clip(new Path2D("M604 268L705 250Q754 273 770 334L755 391Q666 463 626 406L600 382Z")),U.drawImage(ct,0,0),U.restore()}),V("pole",[1019,5,463,990]),st],Zt=le(503,82,"M503 0H563V206L577 238V294L561 310V374L551 398L551 628L562 682V798L538 836H503Z"),Z=le(38,240,"M139 0H175V249Q212 283 190 370L176 417V990H139V433Q72 479 41 411L41 282L120 251L139 243Z",!0),Ot=le(38,240,"M139 0H175V987H139Z",!0,(U,ct)=>U.drawImage(ct,139,454,36,184,139,223,36,184)),vt=le(634,220,"M770 324Q785 307 795 311L815 302Q849 300 843 345L845 373Q834 387 808 387L778 395Q636 511 637 420Q623 383 679 371L730 363L761 348Z",!0),Dt=new W(19.65,0,1.42),Ft=Ut(ft[0],Dt.x,0,Dt.z,1.94,"market",!1);Ft.userData.solid=!0;let Ct=Pn(360,990,U=>{U.drawImage(Ot.image,60,0),U.drawImage(vt.image,6,0)}),Kt=Pn(318,990,U=>{U.drawImage(Pt[2].image,0,0),U.drawImage(Ct.image,55,0)});Ct.colorSpace=Kt.colorSpace=tn;let te=Ft.material;function ge(U,ct,it,At,qt,jt){let{width:ne,height:ue}=ct.image,ee=U.image.width,de=c(new Qt(1,1,5,qt.length-1)),{position:Se,uv:He}=de.attributes,Je=new sn(new Float32Array(3*He.count),3);de.setAttribute("rearUV",Je),qt.forEach(([hn,os,Rs,Io,Er,di,dl,Qf,Pe,Sn=hn],gn)=>{let Ps=[it,os,Rs,Io,Er,it+ee],as=[At,di,dl,Qf,Pe,At+ne],Is=jt(hn);Ps.forEach((eo,Ls)=>{let Lo=gn*6+Ls;He.setXY(Lo,(eo-it)/ee,1-hn/ue);let pl=Ls<3?hn:Sn;Je.setXYZ(Lo,(as[Ls]-At)/ne,1-pl/ue,Is[Ls])})});let me=c(te.clone()),nn={value:0};return _.push(me),me.map=U,me.onBeforeCompile=hn=>{hn.uniforms.rear={value:ct},hn.uniforms.blend=nn,hn.vertexShader=`attribute vec3 rearUV; varying vec3 backView;
`+hn.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
backView=rearUV;`),hn.fragmentShader=`uniform sampler2D rear; uniform float blend; varying vec3 backView;
`+hn.fragmentShader.replace("#include <map_fragment>",`
          float seam=smoothstep(.37,.63,blend+.35*backView.z);
          diffuseColor*=mix(texture2D(map,vMapUv),texture2D(rear,backView.xy),seam);
        `)},(hn,os=Ft)=>{let Rs=hn*Zn/4,Io=Math.cos(Rs)-Math.sin(Rs),Er=Math.sin(Rs)*Math.SQRT2;nn.value=An.smoothstep(hn,0,1);for(let di=0;di<Se.count;di++)Se.setY(di,He.getY(di)-.5+nn.value*(Je.getY(di)-He.getY(di))),Se.setX(di,(He.getX(di)-.5)*ee/ne*Io+(Je.getX(di)-.5)*Er);Se.needsUpdate=!0,de.computeBoundingSphere(),os.geometry=de,os.material=me}}let Te=ge(ft[2],ft[3],493,883,[[0,596,649,721,786,1002,1060,1122,1180],[90,607,649,721,758,1009,1041,1102,1172],[146,564,639,713,786,978,1010,1049,1178],[215,589,631,704,750,994,1026,1064,1155],[238,597,674,716,737,997,1002,1049,1183],[276,584,656,733,763,949,972,1049,1237],[346,542,650,768,800,901,925,1003,1268],[387,532,672,749,770,904,920,983,1230],[424,532,653,722,744,912,925,981,1174],[475,546,642,680,742,935,943,981,1173],[514,551,616,681,745,943,972,1034,1173],[631,568,609,680,736,961,978,1063,1175],[756,615,633,693,736,1002,1024,1089,1173],[810,542,607,718,731,936,954,1093,1173],[862,542,601,714,734,928,948,1094,1175]],U=>U>=756?[1,1,.72,-.72,-1,-1]:[-1,-1,-.72,.72,1,1]),Mn=ge(Kt,Pt[3],577,1019,[[0,642,743,793,828,1181,1308,1393,1428],[80,640,746,793,828,1184,1314,1393,1428],[150,593,722,793,828,1146,1282,1393,1428],[210,627,697,793,828,1164,1263,1393,1428],[250,669,731,793,828,1202,1292,1393,1428,226],[286,652,693,793,828,1154,1301,1393,1428,239],[346,628,667,793,828,1068,1299,1393,1428,286],[392,615,656,793,828,1032,1292,1393,1428,324],[444,642,672,793,828,1059,1306,1393,1428,413],[482,654,732,793,828,1096,1322,1393,1428,465],[526,634,728,793,828,1118,1275,1393,1428],[638,628,756,793,828,1120,1285,1393,1428],[765,618,758,793,828,1099,1340,1393,1428],[885,642,726,793,828,1118,1347,1393,1428],[950,631,732,793,828,1113,1308,1393,1428],[990,631,732,793,828,1113,1308,1393,1428]],U=>U<260?[1,1,.25,.14,.08,.25]:U<420?[1,.94,.32,.19,.13,.22]:[1,1,.12,.47,.53,.71]),q=ge(Pt[1],Pt[2],39,577,[[0,194,232,289,343,650,706,750,790],[66,183,214,291,338,645,698,748,781],[100,157,201,290,342,612,693,751,784],[121,148,204,287,335,593,697,765,816],[142,146,208,278,378,585,701,766,835],[161,149,209,290,380,584,706,768,834],[181,158,209,291,377,593,707,771,835],[210,178,227,313,354,619,708,777,836],[240,189,235,320,343,641,711,769,821],[264,193,242,321,353,655,705,743,788],[307,172,246,325,391,633,696,763,810],[383,140,251,345,484,612,689,791,863],[449,142,249,350,463,638,720,805,880],[510,143,237,346,440,624,688,817,882],[554,126,210,296,419,612,699,782,869],[618,139,218,294,413,621,705,756,856],[690,138,214,293,412,624,699,739,822],[750,135,216,283,395,614,684,722,785],[801,152,229,282,390,606,659,705,760],[878,173,240,279,375,616,661,701,744],[917,160,237,280,400,627,668,727,807],[949,157,239,284,449,623,682,751,832],[990,159,242,287,449,623,684,753,832]],U=>U<485?[1,.87,.56,-.26,-.83,-1]:[1,.8,.38,.22,-.48,-.68]),bt=ge(Z,Ct,0,0,[[0,15,67,101,137,21,112,161,197],[204,15,67,101,137,21,112,161,197,242],[241,15,67,101,137,21,112,161,197,297],[332,38,70,101,137,26,117,161,197,373],[428,30,64,101,137,21,112,161,197,444],[510,15,67,101,137,21,112,161,197],[990,15,67,101,137,21,112,161,197]],()=>[.45,.45,.28,-.09,-.09,-.09]),Bt=Ut(Zt,0,0,0,1,"market",!1);Bt.userData.solid=!0;let ce=Bt.material;Ft.add(Bt),Jt(Dt.x,Dt.z,1,.41,0);let Ce=B(v,u(V("pole",[39,5,459,990]),{alphaTest:.45,side:ye,colorWrite:!1,depthWrite:!1}),Dt.x,.97,Dt.z,.9,1.94);Ce.castShadow=!0;function We(U,ct){let it=U.yaw-.72,At=Math.acos(Math.cos(it))*4/Zn,qt=Math.round(At),jt=Math.sin(it)<0,ne=At>2&&At<3,ue=!jt&&At>1&&At<=2,ee=(jt?ft:Pt)[ne?3:ue?2:qt],{width:de,height:Se}=ee.image,He=1.94+.009*Math.sin(ct*2.4),Je=(U.x-Dt.x)*Math.sin(U.yaw)+(U.z-Dt.z)*Math.cos(U.yaw),me=Je*Math.cos(U.pitch)+(U.y-He)*Math.sin(U.pitch),nn=He*xe(Je/Math.max(.08,me),.5,1.05);if(ue?q(At-1):ne?(jt?Te:Mn)(At-2):(Ft.geometry=v,Ft.material=te,te.map=ee),Ft.quaternion.copy(s.quaternion),Ft.position.copy(Dt),Ft.translateY(nn/2),Ft.scale.set(nn*de/Se,nn,1),Bt.visible=jt?qt===2||qt===3:ue||qt===1,Bt.visible){ue?bt(At-1,Bt):(Bt.geometry=v,Bt.material=ce,ce.map=jt?Zt:Z);let hn=jt?-117+229*xe(At-2,0,1):-110+186*xe(At-1,0,1);Bt.scale.x=(ue?Ct:ce.map).image.width/de,Bt.position.set(hn/de,0,jt?-.005:.005)}Ce.rotation.y=Math.atan2(r.position.x-r.target.position.x,En.z*11)}let Me=e0(Nt,16.71,1.047,.398,"handle"),Xe=Ut(V("props",[42,17,742,455]),18.2,3.9,.26,1.26,"linen",!1);O(P,19.15,Ln,.08,4.62,.06,.1,!1);for(let U of[16.91,21.39])O(X,U,Ln,.08,.12,.13,.15,!1);let $e=Gf(V),ti=Array.from({length:4},(U,ct)=>V("walkcat",[Math.floor(ct*443.5),444,443,443])),Rn=Ut(ti[0],15.23,ki(15.23),.22,.63,"cat",!1);Rn.material.side=ye;function ui(U,ct,it,At,qt){let jt=[];for(let de=0;de<At;de++){let Se=U+it*(de+.5)/At,He=de%2?J:qt,Je=O(He,Se,ct,0,it/At+.003,.036,1,!1);Je.rotation.x=Math.atan(.17);let me=O(He,Se,ct,0,it/At+.003,.18,.042,!1),nn=B(c(new se(.5,.5,1,20)),p(He),Se,ct,0,it/At,.25,.037);nn.rotation.x=Zn/2,nn.scale.set(it/At,.04,.239),jt.push({top:Je,edge:me,hem:nn})}let ne=16298052,ue=Nt.model(U,ct,0,"",({box:de,curve:Se,bead:He,add:Je})=>{for(let me of[.042,it-.042]){de(P,me,-.233,.048,.062,.55,.07);let nn=new se(.022,.022,1.014,8).rotateX(Zn/2+Math.atan(.17));Je(P,nn,me,-.119,.499),Se(P,.021,[[me,-.475,.063],[me,-.439,.231],[me,-.231,.55],[me,-.195,.854],[me,-.194,.98]]),Se(X,.015,[[me,-.371,.326],[me,-.185,.253],[me,-.182,.136],[me,-.282,.12],[me,-.269,.193]]),He(ne,me,-.453,.075,.043)}Je(X,new se(.052,.052,it+.139,12).rotateZ(Zn/2),it/2,.018,.086)},!1),ee=Nt.model(U,ct,0,"",({add:de,bead:Se,curve:He})=>{de(P,new se(.032,.032,it+.089,14).rotateZ(Zn/2),it/2,0,0);for(let Je of[-.065,it+.065])Se(ne,Je,0,0,.054,.052,.052);for(let Je=0;Je<At;Je++){let me=[];for(let nn=0;nn<10;nn++){let hn=nn*Zn/9;me.push([(Je+.5-.5*Math.cos(hn))*it/At,-.16-.119*Math.sin(hn),.021])}He(16765317,.01,me,12)}},!1);return(de,Se=0,He=ie.rise)=>{let Je=ct+Se*He;for(let[me,{top:nn,edge:hn,hem:os}]of jt.entries())nn.position.x=hn.position.x=os.position.x=U+it*(me+.5)/At+Se,nn.scale.z=de*Math.hypot(1,.17),nn.position.z=de/2,nn.position.y=Je-.085*de,hn.position.z=de,hn.position.y=Je-.17*de-.09,os.position.z=de,os.position.y=hn.position.y-.07;for(let me of ue)me.matrixAutoUpdate=!1,me.matrix.makeScale(1,1,de),me.matrix.elements[9]=-.17*(de-1),me.matrix.setPosition(U+Se,Je,0),me.matrixWorldNeedsUpdate=!0;for(let me of ee)me.position.set(U+Se,Je-.17*de,de)}}function Pn(U,ct,it){let At=document.createElement("canvas");At.width=U,At.height=ct;let qt=At.getContext("2d");return qt.fillStyle="#fff",it(qt),c(new On(At))}function Co(U){return Pn(60*U,60,ct=>{ct.fillRect(0,0,60*U,35);for(let it=0;it<U;it++)ct.beginPath(),ct.ellipse(60*it+30,34,30,26,0,0,Zn),ct.fill()})}let Sr=Pn(720,388,U=>{U.fillRect(0,0,720,388);for(let[ct,it]of[[14,54],[76,54],[148,121],[283,121],[418,121],[553,121],[688,23]])U.globalCompositeOperation="destination-out",U.beginPath(),U.roundRect(ct,44,it,172,[12,12,4,4]),U.fill(),U.globalCompositeOperation="source-over",U.fillRect(ct,94,it,7),it>100&&U.fillRect(ct+it/2-3,44,6,172)}),Qr=U=>u(U,{color:2693445,transparent:!0,opacity:.58,depthWrite:!1});function Xi(U,ct=null,it=0){let At=c(new Qt),qt=B(At,Qr(ct),0,0,.04,1,1),jt=it?B(v,Qr(Co(it)),0,0,.04,1,Cf):null;return qt.userData.solid=!0,jt&&(jt.userData.solid=!0),qt.frustumCulled=!1,qt.userData.id=U,A.push(qt),(ne,ue,ee,de,Se,He,Je=!0)=>{if(qt.visible=Je,jt){jt.visible=Je;let nn=Se>0?ne:ee;jt.position.set(nn+Se/2,Math.min(ue,de)-Cf/2,.04),jt.scale.x=Math.abs(Se)}let me=At.attributes.position;me.setXYZ(0,ne,ue,0),me.setXYZ(1,ee,de,0),me.setXYZ(2,ne+Se,ue-He,0),me.setXYZ(3,ee+Se,de-He,0),me.needsUpdate=!0,At.computeBoundingSphere()}}let Ts=ui(Nn,ki(Nn),1.97,7,14628129),wr=ui(Xr,Ln,2.06,7,1144420),Ro=Xi("slope",null,7),Po=Xi("linen",null,7),L=k(Nn,ki(Nn),.1),et=k(0,0,.11),St=Pn(128,128,U=>{let ct=U.createRadialGradient(64,64,5,64,64,64);ct.addColorStop(0,"#fff8ba"),ct.addColorStop(1,"#ffcf4900"),U.fillStyle=ct,U.fillRect(0,0,128,128),U.translate(64,64),U.rotate(Zn/4),U.fillStyle="#8b400d",U.fillRect(-14,-14,28,28),U.fillStyle="#fffad5",U.fillRect(-10,-10,20,20)});for(let U of[L,et])U.material.map=St,U.material.blending=rr,U.material.depthTest=!1,U.renderOrder=10,U.material.color.set(16777215);let D=k(0,0,0);function k(U,ct,it){let At=new Fr(c(new or({map:mt,color:16770183,blending:mi,transparent:!0,depthWrite:!1})));return R.add(At),At.position.set(U,ct,it),At.scale.setScalar(.65),At}let at=Xi("climb",Sr),gt=Uf(Nt,"train",0,0,ie.depth-.65),wt=Math.atan(ie.rise);Gp(Nt);let Gt=[],zt=ur.map((U,ct)=>{let it=ct===2?1.82:1.46,At=U.x-(U.night?it:0),qt=ui(At,U.y,it,6,[1476473,13582373,2185601][ct]),jt;if(ct===2){let ue=At+it/2;for(let ee of[0,.081])O(ee?X:P,ue,U.y+.168+ee,.134,4.51*Math.hypot(1,ie.rise),ee?.036:.11,.092,!1).rotation.z=wt;for(let ee of[-2.27,2.27])O(X,ue+ee,U.y+.185+ee*ie.rise,.134,.16,.24,.18,!1);jt=O(X,ue,U.y+.1,.19,.18,.37,.18,!1)}rt(U.from,U.bottom,.062,.54),Gt.push(k(U.from,U.bottom,.14));let ne=Xi("canvas"+ct,null,6);return(ue,ee)=>{let de=ct===2?ee:0;qt(U.depth,de);let Se=If(U,ue,de),He=U.y+de*ie.rise;jt&&jt.position.set(At+it/2+de,He+.1,.19),ue?ne(At+de+it,He,At+it+Se.x-U.x,Se.y,-it,0):ne(At+Se.x-U.x,Se.y,At+de,He,it,0)}}),re=ur.at(-1).y,Vt=new Ye;R.add(Vt);let Ht=p(12461090);function pe(U,ct,it,At,qt,jt,ne,ue){let ee=f(U,ct,it,At,qt,Vt);return ee.scale.set(jt,ne,ue),ee.userData.id="parcel",ee.receiveShadow=!0,A.push(ee),ee}pe(S,p(14656092),0,0,0,.87,.36,.52),pe(S,p(16767635),0,.14,0,.89,.098,.54),pe(S,Ht,0,0,0,.076,.39,.55),pe(S,Ht,0,.01,0,.9,.069,.56);let De=c(new ae(.12,.024,7,24));for(let U of[1,-1])pe(De,Ht,.125*U,.267,0,1.11,.55,1).rotation.z=U*.36,pe(S,Ht,.134*U,.21,U*.052,.28,.018,.068).rotation.y=-.42;pe(c(new ke(.056,10,8)),Ht,0,.235,0,1,1,1),Vt.rotation.x=-Math.atan(.17);let Re=k(dr-.69,re+.26,.64),Ne=Ut(Wt,29.55,.57,.31,1.19,"call",!1),Oe=Ut(Wt,0,0,.28,.79,"ring",!1);Oe.userData.solid=!0,Ne.userData.solid=!0,$(22,25.46,0,5.56),$(25.46,28.28,0,7.08),$(28.28,42,0,10.54);for(let[U,ct,it]of[[22,25.46,5.56],[25.46,28.28,7.08],[28.28,42,10.54]])O(lt,(U+ct)/2,it,.018,ct-U+.084,.12,.23,!1);C(25.65,5.51,.035,1.85,3),C(29.36,7.49,.008,1.94,4),C(37.83,7.07,.12,2.32,4),C(40.3,7.56,.29,1.92,3),$(42,63,0,6.22);let he=im(Nt),Jn=K(22.48,0,.24,"gate",1.12);I(22.23,6.58,0,1,2.55),I(25.29,.64,0,2,.88),I(28.69,.47,0,0,.94),Ut(V("concert"),27.95,.74,.12,1.05,"poster",!1);for(let U of[23.4,27.2,30.02,35.85,41.73])U!==35.85&&C(U,U<29.5?4.21:5.07,.2,1.89,U===27.2?3:4),U>29.5&&I(U,6.8,0,1,U===35.85?2.47:1.63);for(let U of[30.55,41.16])rt(U,4.02,.022,.38);K(40.05,hi(38.6),.23,"board",1.44),O(lt,40.27,hi(38.6)-.11,.114,3.46,.22,.388,!1);let Gn=[8,738,1458].map(U=>V("details",[U,30,706,214])).map((U,ct)=>{let it=Ge[0]+ct*2.4,At=1.92,qt=Ut(U,it+En.x*At+1.2,3,At,.82,"rig",!1,2.48),jt=Pn(672,190,ee=>{ee.drawImage(U.image,28,18,644,193,0,0,672,190),ee.globalCompositeOperation="source-in",ee.fillRect(0,0,672,190),ee.globalCompositeOperation="source-over",ee.fillRect(0,0,672,22)}),ne=Xi("rig",jt);qt.material.side=ye;let ue=[.019,2.381].map(ee=>O(P,it+En.x*At+ee,5,At,.019,3,.019,!1));return ee=>{let de=1.6-.218*ee;qt.position.y=de+En.y*At-.34;for(let Se of ue)Se.scale.y=6.03-(qt.position.y+.33),Se.position.y=6.03-Se.scale.y/2;ne(it,de,it+2.4,de,0,.72)}});$(49,56.2,-9,9);for(let[U,ct]of[[49,1],[56.2,-1]]){let it=B(v,d(pt(ut,2.1,3),15577992),U,-3.7,4,8,10.6);it.rotation.y=ct*Zn/2,it.receiveShadow=!0;let At=B(v,lt,U+ct*.007,1.49,4,8,.22);At.rotation.y=ct*Zn/2}let bi=e0(Nt,48.6,2.25,.475,"rig");fm(Nt);let As=[0,1,2].map(U=>{let ct=V("bandmates",[U*716,0,716,732]),it=Ut(ct,46+U,1.6,.45,1.72,"trio"),At=[V("parade",[512*U,5,512,470]),V("parade",[512*U,523,512,489])],qt,jt;function ne(ue,ee){return qt||(qt=Yf(t.bandmates,U),jt=c(new On(qt.frame)),jt.colorSpace=tn,jt.generateMipmaps=!1,jt.minFilter=Wn),qt.pose(ue,ee)&&(jt.needsUpdate=!0),jt}return{m:it,idle:ct,strides:At,perform:ne}});for(let U of[45.78,48.41,56.6,61.74])C(U,4.4,.51,1.85),I(U,6.77,1.6,0,1.41);am(Nt),Y(G,59.6,1.6,.024,6.7,4.62),O(d(pt(ut,1.78,.86),15248242),59.45,1.625,1.42,5.98,.061,2.8,!1),O(X,59.45,1.62,2.845,5.99,.064,.05,!1);for(let U of[56.67,62.24]){for(let ct of[.35,2.78]){O(P,U,4.055,ct,.093,4.862,.093);for(let it of[1.82,2.05,5.911,6.343])O(X,U,it,ct,.15,.098,.15,!1);for(let it of[-1,1])O(P,U+.224*it,6.093,ct,.047,.686,.055,!1).rotation.z=it*.8}I(U,2.16,1.66,2,.89)}O(P,59.45,6.41,1.58,6.33,.16,3.29,!1),O(X,59.45,6.5,1.58,6.39,.066,3.32,!1);for(let[U,ct]of[[-1.56,1],[1.56,-1]])O(d(pt(nt,1.88,1.4),15175783),59.45+U,6.9,1.57,3.35,.13,3.19,!1).rotation.z=.245*ct;for(let U=0;U<17;U++){let ct=56.46+.374*U,it=B(c(new ke(.041,8,6)),u(null,{color:16774067}),ct,6.251-.177*Math.sin(Zn*U/16),3.11,1,1);O(P,ct,it.position.y,it.position.z-.055,.38,.013,.013,!1).rotation.z=-.093*Math.cos(Zn*U/16)}let Tr=mm(Nt,[[-3.14,-1.6,1.52,3.99,2.67],[-3,-1.6,6.52,3.55,2.3],[2.28,-1.6,6.53,5.2,2.65],[2.59,-1.6,1.25,3.77,2.12],[12.58,0,6.25,4.65,3.29],[16.51,0,6.62,4.13,2.44],[21.76,0,6.02,6.1,3.52],[22.52,0,1.03,5.22,1.85],[26.53,0,1.43,4.32,2.7],[29.21,0,6.17,5.74,2.85],[35.7,0,6.5,5.67,2.68],[40.05,0,6.53,3.76,2.52],[47.5,1.6,6.5,2.77,2.46],[59.45,1.6,6.37,6.23,2.88]]);F("roof"),Wp({kit:Nt,ground:j,plaster:lt,mural:Y,tile:ot,roof:Ln});let je=K(20.55,Ln,-5.4,"gate",1.87,!0);F("shop");let bn=$p({kit:Nt,ground:j,wall:$,repeat:pt,mural:Y,flat:u}),Es=Hp({kit:Nt,zone:F,ground:j,pietra:ut,plaster:lt,flat:u,block:O,silhouette:Pn,sprite:Ut,girl:dt,bushes:xt,pot:I});R=i;let Ze=Op(i,n,s,g,c),rs=_a(V),Vn=B(v,u(null,{alphaTest:.47,side:ye}),0,0,0,1,1),to=B(v,u(null,{alphaTest:.47,side:ye,colorWrite:!1,depthWrite:!1}),0,0,0,1,1);to.castShadow=!0;let Kf=c(v.clone());for(let U of[2,3])Kf.attributes.position.setY(U,.31-.5),Kf.attributes.uv.setY(U,.31);let Ar=new Ye;i.add(Ar);let a0=u(null,{colorWrite:!1,depthWrite:!1}),Cm=new uc(.064,.54,4,10),Rm=new ke(1,12,8);for(let U of[-1,1]){let ct=f(Cm,a0,U*.24,.31,0,Ar);ct.rotation.z=U*.69;let it=U*.407,At=f(Rm,a0,it,.078,0,Ar);At.scale.set(.14,.065,.071),At.rotation.z=U*.3,ct.castShadow=At.castShadow=!0;let qt=Jt(it,0,.425,.231,0);qt.material.opacity=.67,Ar.add(qt)}_.push(Vn.material);let hl=Jt(0,0,.66,.33,0),fl=kt(.21),Pm=Array.from({length:64},(U,ct)=>{let it=B(c(new ke(1,12,7)),p([14683477,16728691,16761911,15732838][ct%4]),0,0,0,.027,.008,.039);return it.userData.phase=ct*.193%1,it});pm(i,pt(Et,1,1));let ul=new lr,Cs=new W;function Im(U,ct,it,At){if(At==="swing"&&!A.some(qt=>qt.userData.id===At&&qt.visible))return{visible:!1};if(At.startsWith("gallery-")&&(s.position.x-U)*Math.sign(7-U)<.25)return{visible:!1};if(At==="market"&&U===Dt.x?Cs.set(0,ct/1.94-.5,0).applyMatrix4(Ft.matrixWorld):Cs.set(U,ct,it),Cs.project(s),At==="handle"){ul.setFromCamera(Cs,s);let qt=ul.intersectObject(Ft,!1)[0];if(qt&&qt.distance<s.position.distanceTo(new W(U,ct,it)))return{visible:!1}}return!["player","table","rosa"].includes(At)&&Ze.cleared({point:new W(U,ct,it)},Cs.x,Cs.y)?{visible:!1}:{x:(Cs.x+1)*50,y:(1-Cs.y)*50,visible:Cs.z>=-1&&Cs.z<=1}}function Lm(U,ct){ul.setFromCamera({x:U,y:ct},s);let it=ul.intersectObjects([...A,...g],!1);for(let At of it){let qt=At.object;if(!(!qt.visible||!qt.parent.visible||qt.parent.parent?.visible===!1)&&!(qt.userData.id&&!qt.userData.solid&&Ze.cleared(At,U,ct)))return qt.userData.id||{x:At.point.x,z:At.point.z}}}let c0=new oe(9740250),Dm=new oe(16777215),l0=new oe,Um=new oe(16767412),Nm=new oe(2570089),Fm=new oe(12702207),Bm=new oe(16772832),Om=new oe(11585020),zm=new oe(16758141),km=new oe(15256063),Gm=new oe(16767431);function Vm(U,ct,it,At,qt){xo(e);let jt=qr(U),ne=At,ue=U.x<26?U.x-6:U.x-42,ee=!U.room&&!U.path&&ue>-.53&&ue<4,de=ee?U.walking?.125*xe((ue+.53)*2.8,0,1)*xe((4-ue)*2.8,0,1):(Math.ceil(Math.max(ue,0)*3)/3-Math.max(ue,0))*.4+.009:0,Se=U.room==="night"?1:U.dusk,He=Ma(U),Je=!U.room||U.room==="garden",me=U.camera;s.position.set(me.x,me.y,me.z),s.rotation.set(-me.pitch,me.yaw,0,"YXZ");let nn=(me.x-U.x)*Math.sin(me.yaw)+(me.z-U.z)*Math.cos(me.yaw),os=1-.34*(it.embroidery?0:xe((4-nn)/3,0,1));s.zoom!==os&&(s.zoom=os,s.updateProjectionMatrix()),s.updateMatrixWorld(),Ze.frame(U.x,jt,U.z,U.room!=="shop"&&!it.embroidery&&!["awning","rig","line","crank"].includes(qt)),M.material.uniforms.day.value=ct.supper?x:m,M.material.uniforms.port.value=ct.supper?b:y,M.material.uniforms.late.value=Number(ct.supper),M.material.uniforms.time.value=ne,M.material.uniforms.dusk.value=Se,r.target.position.set(U.x,jt,U.z),r.position.set(U.x+En.x*(pr(U)?-11:11),jt+En.y*11,U.z+En.z*11),i.fog.color.lerpColors(Um,Nm,Se),r.color.lerpColors(ct.supper?zm:Bm,Om,Se),o.color.lerpColors(ct.supper?km:Fm,c0,Se),o.intensity=1.56-.31*Se,r.intensity=3.31-2.15*Se,l0.lerpColors(ct.supper?Gm:Dm,c0,Se);for(let Pe of _)Pe.color.copy(l0);T.street.visible=Je,T.roof.visible=Je,T.shop.visible=U.room==="shop",M.visible=!T.shop.visible,i.background.setHex(T.shop.visible?1453612:16764554),T.shop.visible&&bn(ct),T.night.visible=U.room==="night",T.day.visible=U.room==="station",T.station.visible=T.night.visible||T.day.visible;let Rs=Math.sin(me.yaw),Io=Math.cos(me.yaw);for(let Pe of Es)Pe(ct);if(Je){Tr(Se),je(ct.gate,ne),Jn(ct.gate,ne),he(ne),$t.visible=Tt.visible=ct.supper,Tt.material.opacity=(it.chime||0)*.96+.12+.1*Math.cos(3*ne),Tt.scale.setScalar(.53+(it.chime||0)*.56),Xt(ct.laid,ct.placed,ct.platesOut),Rt(ct.indoors);let Pe=zc(it.crank),Sn=Hc(it.crank);Ts(Pe);let gn=Yr(it.line);if(wr(gn.depth,gn.x-Xr,0),pr(U)?(Ro(Nn+1.97,ki(Nn),2*Nn-Sn.x+1.97,Sn.y,-1.97,0),Po(gn.x+2.06,Ln,2*gn.x-gn.end.x+2.06,gn.end.y,-2.06,0)):(Ro(Sn.x,Sn.y,Nn,ki(Nn),1.97,0),Po(gn.end.x,gn.end.y,gn.x,Ln,2.06,0)),L.visible=qt==="line",et.visible=L.visible&&!gn.joined,L.material.opacity=et.material.opacity=.86+.14*Math.sin(5*ne),L.scale.setScalar(gn.joined?.85:.62),et.scale.setScalar(.62),et.position.set(gn.end.x,gn.end.y,.14),Me(-it.crank*1.52),bi(it.levels[0]*.61-it.levels[1]*.34+it.levels[2]*.26),Xe.visible=!ct.cloth||it.flight<1,Xe.visible){let Hn=ct.cloth?it.flight:0;Xe.position.set(18.33+(U.x-18.33)*Hn,4.58+(jt-4.44)*Hn+Math.sin(Hn*Zn)*.49,.32),Xe.scale.setScalar(1),Xe.scale.x=2.06*(1-Hn*.94),Xe.scale.y=1.26*(1-Hn*.94),Xe.rotation.z=.034*Math.sin(ne*1.6)+Hn}let Ps=qt==="pet";U.stroke=1;let as=it.cat>0&&it.cat<1&&ne>0,Is=it.cat<1?15.23-(15.23-Sn.x-.14)*(1-it.cat):15.23;as&&(Rn.material.map=ti[Math.floor(it.cat*12)%4]),We(me,ne),Rn.position.set(Is,ki(Is)+(as?.19:.274),.48),Rn.rotation.y=me.yaw;let eo=U.path==="linen"&&U.x>Is+.12,Ls=Ps?.071+.013*Math.sin(ne*7.2):0;Rn.rotation.z=Ps?.221+.032*Math.sin(ne*7.2):0,Rn.position.x-=Ls*.84,Rn.position.y+=Ls*.46,Rn.scale.set(.86,as?.86:.67+Ls,1),as||$e(Rn,me.yaw+(eo?Zn:0),.46);let{x:Lo,y:pl}=Wc(U.lift);gt(Lo+ie.length/2,pl+ie.length/2*ie.rise);let Ri=ie.foot+ie.travel*U.lift,Da=pr(U),Ua=Da?Ri+2*ie.depth*En.x:Ri;at(Ua,hi(Ri),Ua+ie.length,hi(Ri+ie.length),0,1.94),Ne.visible=ct.mirrors===4,Oe.visible=U.path==="car",Oe.position.set(Ri+2.1,hi(Ri+2.1)+1.01,.4);let Na=Pf(U.runner);for(let Hn of zt)Hn(Da,Na);Re.position.x=dr-.69+Na,Re.position.y=re+.39+Na*ie.rise,Vt.position.set(dr-.69+Na,re+.11+Na*ie.rise,.6),Vt.visible=Re.visible=ct.loggia&&!ct.spoon,Re.material.opacity=.54+.43*Math.sin(ne*3),Gt.forEach((Hn,Fa)=>{Hn.visible=ct.loggia&&(!ct.spoon||!!U.path),Hn.material.opacity=.39+.24*Math.sin(ne*2.1-Fa)});let h0=He==="wall"?Sn:{x:Ri,y:hi(Ri)};D.visible=He==="wall"&&!ct.cloth&&!U.path||He==="piazza"&&ct.mirrors===4&&!U.path,D.position.set(h0.x,h0.y+.1,.14),D.material.opacity=.61+.35*Math.sin(ne*3),Gn.forEach((Hn,Fa)=>Hn(it.levels[Fa])),As.forEach(({m:Hn,idle:Fa,strides:Xm,perform:Ym},tu)=>{let ml=xe((it.band-(2-tu)*.13)/.74,0,1),eu=xe((ml-.86)/.14,0,1),f0=ml*11.55+eu*(.76+.21*tu),u0=Math.floor(f0/.438)%4,nu=ml>0&&ml<1,gl=nu&&u0%2===0,xl=46.23+.78*tu+f0,qm=nu&&!gl?.049:0,Zm=ne&&!nu&&Math.abs(U.x-xl)<14;Hn.material.map=Zm?Ym(ne,it.score):gl?Xm[u0/2]:Fa,Hn.scale.set(gl?1.68:1.72*716/732,gl?1.61:1.72,1);let Jm=.45+eu*1.08,$m=xe(Math.min(xl-Ge[0]+.75,Ge[1]+.75-xl)/.75,0,1);Hn.position.set(xl,1.6+Hn.scale.y/2+eu*.056+qm*.45,Jm-$m*.315),Hn.userData.id=ct.concert?"encore":"trio"})}for(let{m:Pe,base:Sn,proxy:gn,width:Ps}of w){if(!Pe.parent.visible)continue;Pe.rotation.y=me.yaw,gn.rotation.y=Math.atan2(r.position.x-U.x,En.z*11),gn.material.map=Pe.material.map,gn.position.copy(Pe.position),gn.scale.copy(Pe.scale),Sn.position.set(Pe.position.x,Pe.position.y-Pe.scale.y/2+.027,Pe.position.z);let as=Pe.position.x-U.x,Is=Pe.position.z-U.z,eo=as*Rs+Is*Io,Ls=Math.abs(as*Io-Is*Rs),Lo=xe((Ls-Math.abs(Ps)*.27-.08)/.35,0,1),Ri=1-xe((eo-.12)*3,0,1)*(1-Lo);if(Pe.material.opacity=Ri,Pe.material.alphaTest=.45*Ri,Pe.visible=Ri>.03,Sn.material.opacity=.48*Ri,Pe.userData.id==="trio"||Pe.userData.id==="encore"){let Da=.5*Pe.scale.x*Math.abs(Rs)+.064-Pe.position.z;if(Da>0&&s.position.z>Pe.position.z){let Ua=xe(Da/(s.position.z-Pe.position.z),0,.88);Pe.position.lerp(s.position,Ua),Pe.scale.multiplyScalar(1-Ua)}}}let Er=He==="band"&&U.x>Ge[0]&&U.x<Ge[1],di=qt==="pet";U.tentative=qt==="balance"&&it.wonder,U.lookingUp=it.wonder&&!U.walking;let dl=rs(Vn,U,jt+de,me.yaw,di),Qf=Math.atan2(r.position.x-U.x,r.position.z-U.z);if(rs(to,U,jt+(ee?de*.55:de),Qf,di),U.path||Er){di&&(Vn.position.x+=.059),U.path&&U.path!=="moon"&&(Vn.position.z-=.192);let Pe=Er?1:U.path==="linen"?xe(1-Math.abs(U.x-Rn.position.x),0,1):0,Sn=xe((.77*Math.abs(Rs)-U.z+.294+Pe*.58)/(s.position.z-U.z),0,.26);Vn.position.lerp(s.position,Sn),Vn.scale.multiplyScalar(1-Sn)}hl.position.set(U.x,jt+de+.024,U.z),to.visible=!it.embroidery,Vn.visible=!it.embroidery&&nn>.31,Vn.material.opacity=xe((nn-.31)/.23,0,1),Vn.material.transparent=Vn.material.opacity<1,Vn.material.alphaTest=.47*Vn.material.opacity,hl.visible=!U.path&&!Er&&!it.embroidery,hl.material.opacity=dl?.09:.48,Ar.visible=hl.visible&&dl,to.geometry=Ar.visible?Kf:v,Ar.position.set(U.x,jt+de,U.z),Ar.rotation.y=me.yaw,fl.visible=!!U.path||Er,fl.position.set(U.x,jt+.023,.102),fl.material.opacity=it.wonder?.91:.46+.31*Math.sin(ne*4),fl.scale.setScalar(it.wonder?.71+.1*Math.sin(ne*5):.38),Pm.forEach((Pe,Sn)=>{let gn=(ne*.097+Pe.userData.phase)%1,Ps=U.room?(U.room==="garden"?11:1)+10*(Sn*.573%1):-4+66*(Sn*.613%1),as=(U.room==="garden"?-6.8:.3)+6.5*Math.abs(Math.sin(Sn*23));if(Pe.visible=U.room!=="shop"&&(!U.room||Sn<13)&&Math.abs(Ps-U.x)<14,!Pe.visible)return;let Is=U.room?jt:ba(Ps);Pe.position.set(Ps+Math.sin(ne+Sn)*.36,Is+.021+(1-gn)*4.46,as+.26*Math.cos(ne+Sn)),Pe.rotation.set(ne*1.24,Sn+ne*.81,Sn);let eo=s.position.distanceTo(Pe.position);Pe.scale.setScalar(.034*Math.min(xe((eo-.43)/.94,0,1),(1-gn)*9,gn*9)),Pe.scale.y*=.22,Pe.scale.z*=.72}),e.render(i,s)}function Hm(){for(let U of a)U.dispose();r.dispose(),e.dispose(),e.forceContextLoss()}let jf;function Wm(...U){return jf||(R=new Ye,jf=Yp({renderer:e,bay:M,line:R,kit:Nt,pot:I,plaster:lt,bushes:xt}),R=i),Ze.frame(0,0,0,!1),xo(e),jf(...U)}return{pick:Lm,project:Im,draw:Vm,dispose:Hm,ride:Wm}}var fv=["w","a","s","d","arrowup","arrowleft","arrowdown","arrowright","q","e"],uv={up:"Climb the shadow",back:"Walk down the shadow",board:"Walk to the gate",switch:"Walk to the lemon tile",ring:"Walk to the bell",linen:"Cross the shadows",garden:"Walk up to the garden",parcel:"Climb to the parcel",off:"Walk to the paving"},Kr=matchMedia("(prefers-reduced-motion: reduce)").matches,br=n=>document.getElementById(n),i0=(n,t)=>{n.textContent!==t&&(n.textContent=t)};function xm({canvas:n,art:t,keys:e,sound:i,save:s,refresh:r,arrive:o,mode:a,ping:c,talk:h,story:f,names:u}){let d=qf(n,t),l,p,M,m,x,y,b,v=null,S=null,_=0,w=[],g,T=0,A=!1,E=br("hotspots"),R=br("walkControls"),F=br("walkVerb"),B=br("district");function N(X,P){p=X,M=P,l=qc(p),l.dusk=pr(l)?1:0,l.runner=p.runner,l.camera=null,x=m=S=v=y=null,A=!1,b=!0,O(),n.hidden=!1,document.getElementById("game").classList.add("roaming")}function z(){x=m=l.crossing=null,A=!1,l.walking=!1,v!==null&&(Xc(l,v-l.lift),v=null),O()}function O(){p.high=l.path==="linen",p.position=kd(l,v),p.x=p.high?Math.round(218+(l.x-xi)*97):Math.round(xe({home:(l.x+4)*143,wall:(l.x-8)*117,piazza:(l.x-22)*75,band:(l.x-44)*88}[p.area]||l.x*115,65,1590))}function V(X,P){l.joined=Yr(p.line).joined||p.cloth,w=Zp(l,p,P,X),g=null,R.hidden=!1,E.replaceChildren();for(let J of w){let tt=document.createElement("button");tt.type="button",tt.className="pointTown"+(J.primary?" urge":""),tt.setAttribute("aria-label",J.label);let Mt=document.createElement("span");Mt.textContent=J.label,tt.append(Mt),tt.onclick=()=>ht(J.action||J),tt.hidden=!0,E.append(tt),J.button=tt}n.setAttribute("aria-label",u[p.area]),l.camera&&Jt()}function nt(){O(),r(),s()}function ut(X){S=X}function lt(X){y==="encore"&&(y=null),Ms(l)||(l.crossing=null),S=null,b=!1,l.yaw=Gc(l,l.yaw+X)}function Et(X,P,J){l.crossing=null;let tt=Yc(l,X,P,$i(p));l.path&&(tt.x=xe(X,...wa(l)),tt.z=.28),x={...tt,then:J},e.clear()}function ot(X){let P=w.find(J=>J.id===X);P&&ht(P)}function pt(){v=l.lift?0:1,i.note(2,0,.5),i.spot(12.8,.56,.43),O(),s()}function j(X,P){Gd(l,p,X)&&(i.step(!0),nt(),P?P():Et(l.x+(X==="car"?1.48:1.16),.28))}function Y(X){let{id:P}=X;if(y=P,b=X.road,!X.road){if(ut(X.view),l.path==="car"||fi(l)){if(["switch","back","up"].includes(P)){if(P==="up"&&l.path==="gold"&&yo(p)){l.heading=-Math.PI/2,f("awning",J=>{l.preview=J},()=>Y(X));return}Bd(l,p)&&(i.note({silk:0,gold:1,moon:2,car:4}[l.path],0,.61),P==="switch"&&i.song("nocturne",.65),l.path==="car"&&i.song("echo",.65),nt(),P==="switch"&&f("borrow"),l.path==="car"&&p.spoon&&c("There\u2019s the bell. One ride down, then home.",3.3));return}if(P==="ring"){pt();return}if(P==="board"||P==="parcel"){f(P);return}}if(P==="down"||P==="off"){Vd(l)&&(i.step(!1),nt(),Et(l.x,2.17));return}if(P==="call"){pt();return}if(P==="climb"){j("car");return}if(P==="train"){if(!p.visits.includes("station")&&p.mirrors===4){h([l.lift?"The bell by the print shop calls the car down.":"Look! The car\u2019s shadow comes right down to the paving."]);return}f(P);return}if(p.area==="wall"){if(!l.path&&["linen","slope","garden"].includes(P)){if(p.crank!==8){f("lookUp");return}j("linen",P==="slope"?null:()=>ot(P));return}if(l.path&&P==="linen"){l.joined?f("takeCloth"):f("line",()=>ot("linen"));return}if(P==="cat"&&(l.petSide=-1),l.path&&P==="garden"){f(P);return}}if(P==="table"&&p.spoon){f("supper");return}if(P==="echo"){f(P);return}if(P.startsWith("gallery-")){f("gallery",P.slice(8));return}X.go&&X.go()}}function ht(X){if(!X||a()!=="world"||v!==null)return;if(X.approach){ut(X.view),Et(X.stand,X.near);return}let{id:P}=X;p.area==="wall"&&!l.path&&p.crank===8&&["garden","linen"].includes(P)&&(X={...X,stand:xi,near:.87}),X.road?ut(-Math.sign(X.stand-l.x)*Math.PI/2):(l.path||P==="lead"||P==="echo"||P==="climb"||["slope","linen","handle","table","rosa","encore"].includes(P))&&ut(X.view),Et(X.stand,X.near,()=>{!X.road&&Math.hypot(l.x-X.x,l.z-X.z)>.1&&(l.heading=go(l,X)),Y(X)}),X.road&&(x.arrivalView=X.view)}function $(){x||v!==null||(g?ht(g):l.walking||c("Walk closer or click a marker.",2.1,!0))}function _t(X,P){return X==="shift"?(A=!0,!0):P?($(),!0):fv.includes(X)?(document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),X==="q"||X==="e"?lt(X==="q"?.07:-.07):(Ms(l)||(l.crossing=null),x=S=y=null,b=!1),e.add(X),!0):!1}function mt(X){let P=(Wt,Nt)=>Number(e.has(Wt))-Number(e.has(Nt)),J=P("q","e");if(J&&lt(X*J*1.62),S!=null){let Wt=x?.arrivalView,Nt=Wt==null?0:xe(1-Math.abs(x.x-l.x)/4.6,0,1),I=Nt?S+dn(Wt-S)*Nt:S,C=dn(I-l.yaw);l.yaw=dn(l.yaw+xe(C,-X*4.2,X*4.2)),(Math.abs(C)<.031||Kr)&&(l.yaw=I,Wt==null&&(S=null))}if(v!==null){Xc(l,xe(v-l.lift,-X*.48,X*.48)),v===l.lift&&(v=null,i.note(4,0,.4),nt(),!l.lift&&!l.path&&c("The shadow touches the paving.",3));return}let tt=P("d","a")+P("arrowright","arrowleft"),Mt=P("w","s")+P("arrowup","arrowdown"),Q={x:l.x,z:l.z},yt=Ms(l);if(x){let Wt=x.x-l.x,Nt=x.z-l.z;if(!l.room&&$i(p)){let[K,rt]=Ge,dt=l.x<=K&&x.x>K?K:l.x>=rt&&x.x<rt?rt:null;dt!==null&&l.z>1.02?(Wt=dt-l.x,Nt=.82-l.z):yt&&(Nt=0)}let I=Math.hypot(Wt,Nt),C=X*(l.path?2.34:I>4.3?4.72:3.37);if(I>0){let K=Math.min(C,I)/I;_o(l,l.x+Wt*K,l.z+Nt*K,$i(p))}}else zd(l,tt,Mt,X*(l.path?2.34:3.37),$i(p));let Lt=Math.hypot(l.x-Q.x,l.z-Q.z);if(l.walking=Lt>1e-4,l.walking){let Wt=!l.path&&!l.room?.47:0,Nt=l.x+(l.x>Q.x?Wt:0),I=Q.x+(l.x<Q.x?Wt:0);l.slope=Math.sign(qr({...l,x:Nt})-qr({...l,x:I})),l.heading=yt||Ms(l)?Math.sign(l.x-Q.x)*Math.PI/2:go(Q,l);let C=Math.floor(l.distance/.471);l.distance+=Lt,Math.floor(l.distance/.471)!==C&&i.step(!!l.path||yt)}else(tt||Mt)&&(l.heading=Math.atan2(tt,Mt)-l.yaw);if(!l.room&&!p.concert&&$i(p)&&(M.band=xe((l.x-Ge[0])*.74/11.55,0,.46),l.x>=Ge[1])){x=null,l.walking=!1,ut(-.38),O(),f("cross");return}let G=Ma(l);if(G!==p.area&&(p.area=G,O(),o(G),r()),a()==="world"&&!p.walkedShadow&&(l.path==="linen"&&l.x>=xi+.94||Ms(l)&&l.x>Ge[0]+.98)){l.heading=Math.PI/2,l.yaw=0,S=null,O();let Wt=l.path==="linen";f("balance",Nt=>Et((Wt?xi:Ge[0])+2.75,Wt?.28:.33,()=>{b=!0,Nt()}));return}if(x&&(Math.hypot(x.x-l.x,x.z-l.z)<.014||Lt<1e-6&&X>0)){x.arrivalView!=null&&S!=null&&ut(x.arrivalView);let Wt=x.then;x=null,l.walking=!1,O(),s(),Wt?.()}(l.walking||J)&&T-_>.77&&(O(),s(),_=T)}function kt(X){l.yaw=Gc(l,l.yaw);let P=a()==="talk"&&p.area==="band"&&!p.concert&&!M.wonder,J=a()==="rig"||P,tt=a()==="crank",Mt=J||tt,Q=l.room?0:xe(Math.min(l.x-8,44-l.x)/2,0,1),yt=l.path?7.62:5.54+.57*Q,Lt=l.x,G=qr(l),Wt=l.z,Nt=l.yaw,I=.243-.021*Q;if(!l.room&&!l.path){let dt=xe(Math.min(l.x-9,23-l.x)/2,0,1)*xe(Math.cos(Nt)*1.6,0,1);yt+=(8.45-yt)*dt,I+=(.21-I)*dt}if(l.path&&(I=.233),(fi(l)||l.path==="car"&&p.loggia&&l.lift===1)&&(yt=10.32,I=.215,Math.abs(Math.sin(Nt))<.34&&(Lt+=(35.23-l.x)*.62*(1-Math.abs(Math.sin(Nt))/.34))),M.wonder&&(yt=4.98,I=.197,l.path==="linen"&&(Nt=1.32,Lt-=.46,Wt+=1.36)),J&&(Lt=53.58,Wt=.18,yt=12.15,G=1.55,I=.136,Nt=0),Ms(l)&&!M.wonder&&(yt=8.34,I=.257),!l.room&&p.mirrors===4&&!l.path){let dt=xe(Math.min(Lt-27.5,43-Lt)/2,0,1);yt+=(7.36-yt)*dt,I+=(.181-I)*dt}if(a()==="line"&&(Lt=17.17,Wt=.2,yt=7.56,G=2.08,I=.203,Nt=0),a()==="awning"&&(Lt=32.35,Wt=.28,yt=10.88,I=.252,Nt=0),tt&&(Lt=16.07,Wt=.18,yt=10.66,G=.93,I=.064,Nt=0),!l.room&&p.concert&&!Kr){let dt=xe(1-Math.abs(l.x-Ge[1])*.46,0,1)*xe((3.65-l.z)*.65,0,1)*xe(1.95-Math.abs(Nt+.38)*3,0,1);Lt+=dt*1.36}let C=y==="encore"&&!x&&!Kr;C&&(Lt=59.23,yt=3.33,I=.203),a()==="echo"&&(Lt=-1.33,Wt=0,yt=5.42,G=-1.6,I=.255,Nt=0);let K=M.wonder&&l.path==="linen"?2.16:a()==="echo"?2.34:Mt?2.11:yt*.336+1.14,rt=Vc(Lt,G,Wt,Nt,I,yt,K,!l.room&&!kc(l)&&!Mt&&a()!=="echo",l.room);if(M.embroidery){l.camera={x:-.55,y:-.77,z:3.63,pitch:.18,yaw:Math.PI};return}if(!l.camera||Kr||kc(l)&&(l.camera.z<.2||Math.abs(dn(Nt-l.camera.yaw))>.53))l.camera=rt;else{let dt=1-Math.exp(-X*(C?4.8:10));for(let Yt of["x","y","z","pitch"])l.camera[Yt]+=(rt[Yt]-l.camera[Yt])*dt;l.camera.yaw=dn(l.camera.yaw+dn(Nt-l.camera.yaw)*dt)}}function Jt(){let X=d.project(l.x,qr(l)+1.09,l.z,"player");for(let tt of w){let Mt=d.project(tt.x,tt.y,tt.z,tt.id),Q=tt.button,yt=Mt.visible&&Mt.x>2.4&&Mt.x<97.6&&Mt.y>11.7&&Mt.y<87&&v===null;if(tt.visible=yt,Q.hidden=!yt,yt){let Wt=Math.abs(X.x-Mt.x)<2.45&&Math.abs(X.y-Mt.y)<6;Q.style.left=Mt.x+"%",Q.style.top=(Wt?X.y-9:Mt.y)+"%",Q.classList.toggle("east",Mt.x>82),Q.classList.toggle("west",Mt.x<18)}let Lt=!!l.path&&!(tt.id==="linen"&&!l.joined)&&Zd(l,tt)>Jd&&uv[tt.id],G=Lt||tt.label;(tt.action||tt).label!==G&&(tt.action=Lt?{...tt,label:G,approach:!0}:null,i0(Q.firstChild,G),Q.setAttribute("aria-label",G))}let P=qp(l,w,b,y);g=P?.action||P,E.classList.toggle("inspect",A);let J=x?"Walking\u2026":v!==null?"Carriage in motion":g?.label;i0(B,pr(l)?"The moonlit piazza":u[p.area]),br("walkUse").hidden=!J,i0(F,J||""),br("walkUse").disabled=!!x||v!==null;for(let tt of w)tt.button.classList.toggle("closeTo",tt===P&&!x&&!l.walking)}function Ut(X,P){T=P,(a()==="world"||a()==="stride")&&mt(X),p.area==="piazza"&&i.water(.045+.58*Math.exp(-((l.x-24.3)**2+(l.z-.42)**2)/18)),!(a()==="platform"||a()==="loggia")&&(l.dusk+=(Number(pr(l))-l.dusk)*Math.min(1,X*(Kr?30:4)),l.runner+=xe(p.runner-l.runner,-X*6,X*6),(Kr||l.path==="moon"||l.preview)&&(l.runner=p.runner),p.area==="wall"&&(l.x>10.45||p.peek)&&(M.cat=Kr?1:Math.min(1,M.cat+X*.74)),kt(X),d.draw(l,p,M,Kr?0:P,a()),a()==="world"&&Jt())}function xt(X){let P=n.getBoundingClientRect();return d.pick((X.clientX-P.left)*2/P.width-1,1-(X.clientY-P.top)*2/P.height)}return n.onpointerdown=X=>{!X.isPrimary||a()!=="world"||(n.setPointerCapture(X.pointerId),m={x:X.clientX,y:X.clientY,moved:!1})},n.onpointermove=X=>{!m||!X.isPrimary||!m.moved&&Math.hypot(X.clientX-m.x,X.clientY-m.y)<5||(m.moved=!0,lt((X.clientX-m.x)*4.22/n.clientWidth),m.x=X.clientX)},n.onpointerup=X=>{if(!m||m.moved||a()!=="world"||v!==null)return;let P=xt(X);if(p.area==="wall"&&!l.path&&P==="cat")ot(p.crank===8?"slope":"linen");else if(typeof P=="string"&&w.some(J=>J.id===P))ot(P);else if(P&&typeof P!="string"&&!l.path)y=null,b=!1,Et(P.x,P.z);else if(l.path){let J=n.getBoundingClientRect(),[tt,Mt]=wa(l);Et(X.clientX<J.left+J.width*.5==Math.cos(l.yaw)>0?tt:Mt,.28)}m=null},n.onlostpointercapture=()=>{m=null},n.onclick=()=>{["talk","balance","release","pet"].includes(a())&&f("advance")},br("walkUse").onclick=$,br("turnL").onclick=()=>lt(.32),br("turnR").onclick=()=>lt(-.32),{enter:N,pause:z,sync:O,update:V,key:_t,tick:Ut,highlight:ot,guide:()=>ot(w.find(X=>X.primary)?.id),ride:d.ride,lookout:(X,P)=>Bp(d,X,P,i,p),release:()=>{A=!1}}}function Zf({box:n,group:t,plane:e,surface:i}){let s=f=>new be({map:i(224,280,u=>{u.translate(112,12),u.scale(2,2),f(u)}),alphaTest:.38,side:ye}),r=s(f=>{f.fillStyle="#392138",f.fill(new Path2D("M-18 17a18 18 0 1 0 36 0a18 18 0 1 0-36 0M-27 16a10 10 0 1 0 20 0a10 10 0 1 0-20 0M-13 29L-31 85Q-2 90 33 85L13 29Z M-49 45L-47 56L0 43L47 56L49 45L0 32Z")),f.fillStyle="#ed2919",f.fill(new Path2D("M-16 29L23 29L-11 39L-55 30L-38 20Z")),f.strokeStyle="#ff946c",f.lineWidth=2,f.stroke(new Path2D("M-47 29L-25 31L-11 35L14 30"))}),o=[!1,!0].map(f=>s(u=>{u.translate(0,5),u.fillStyle="#392138",u.fill(new Path2D("M-6 0H6L0 38H-12Z")),u.translate(-6,39),window.Sunset.paperFoot(u,-1,f,!1)})),a=[];function c(f,u){let d=t(0,0,0,f);e(0,-32,0,56,70,r,d).castShadow=!0,n(0,2,1,3,9,3,15049796,d);for(let l of[-1,1]){let p=t(l*6.5,-40,.5,d),M=e(0,-29.5,0,-l*56,70,o[1],p);M.castShadow=!0,l<0&&a.push({body:d,hinge:p,foot:M,missing:u})}}function h(f,u){for(let{body:d,hinge:l,foot:p,missing:M}of a)l.rotation.z=f*1.1,d.rotation.z=-.03+f*.09,p.material=o[M&&!u?0:1]}return{hang:c,pose:h}}var Mi=Math.PI,jr=Mi/2,ym=n=>Math.min(1,Math.max(0,n)),dv=(n,t,e)=>n+(t-n)*e;function _m(n){let{root:t,box:e,ball:i,cyl:s,plane:r,tex:o,mat:a,contact:c,mark:h,group:f,round:u,surface:d}=n,l=a(16768680,o("calce")),p=a(16772557,o("calce",65,127,727,822)),M=a(16767916,o("booth",388,615,719,160)),m=a(16768940,o("booth",224,506,695,67)),x=a(11396316,o("booth",434,27,706,404)),y=a(16640464,o("atelier",528,727,921,22)),b=a(16777215,o("atelier",241,319,78,76)),v=a(16777215,o("atelier",1649,313,85,81)),S=a(15246137,null,{roughness:.32,metalness:.28}),_=d(384,64,q=>{let bt=q.createLinearGradient(0,0,384,0);for(let[Bt,ce]of[[0,"#9c4927"],[.1,"#f3af5c"],[.2,"#d45319"],[.32,"#90341f"],[.44,"#f3821d"],[.47,"#ffdd86"],[.51,"#f78223"],[.66,"#a5381d"],[.78,"#cf6334"],[.93,"#ffbd6e"],[1,"#9c4927"]])bt.addColorStop(Bt,ce);q.fillStyle=bt,q.fillRect(0,0,384,64);for(let Bt=0;Bt<47;Bt++)q.fillStyle=Bt%2?"#86200619":"#ffb96427",q.fillRect(Bt*41%384,Bt*23%64,94,1)}),w=a(16772307,_,{roughness:.38,metalness:.24}),g=a(16773078,null,{roughness:.36}),T=2184315,A=1532262,E=14915393,R=3484722,F=12132646,B=16768672,N=16762985,z=6433565,O=16774363,V=(q,...bt)=>new be({map:o(q,...bt),alphaTest:.4,side:ye}),nt=q=>new be({color:q,side:ye});function ut(q,bt,Bt=0,ce=0,Ce=0,We=t){return n.mesh(q,Bt,ce,Ce,bt,We)}function lt(q,bt,Bt,ce,Ce,We){return ut(new In(ce.map(([Me,Xe])=>new It(Me,Xe)),28),Ce,q,bt,Bt,We)}function Et(q,bt,Bt,ce,Ce,We,Me){return ut(new ae(ce,Ce,6,28),We,q,bt,Bt,Me)}function ot(q,bt,Bt,ce){let Ce=new ei(q.map(We=>new W(...We)));return ut(new ci(Ce,Math.max(5,q.length*3),bt,7),Bt,0,0,0,ce)}function pt(q,bt,Bt,ce,Ce,We,Me){let Xe=new yn(q.map(([$e,ti])=>new It($e,ti)));return ut(new zn(Xe,{depth:bt,bevelEnabled:!1}),Bt,ce,Ce,We,Me)}function j(q,bt,Bt=0,ce=850){e((q+bt)/2,(Bt+ce)/2,-26,bt-q,ce-Bt,52,p),Bt||(e((q+bt)/2,14,5,bt-q,28,10,A),e((q+bt)/2,30,8,bt-q,5,16,y))}function Y(q,bt,Bt){let Ce=Bt<100?22:29,We=[[Bt,Bt],[-Bt,Bt],[-Bt,0]];for(let Me=1;Me<=15;Me++)We.push([-Bt*Math.cos(Me*Mi/15),Bt*Math.sin(Me*Mi/15)]);pt(We,51,14850913,q,bt,-52);for(let Me=0;Me<15;Me++){let Xe=Me*Mi/15,$e=Xe+Mi/15-.01,ti=Bt+Ce+(Me===7?9:0),Rn=[[Bt,Xe],[ti,Xe],[ti,$e],[Bt,$e]].map(([ui,Pn])=>[ui*Math.cos(Pn),ui*Math.sin(Pn)]);pt(Rn,22,[15973509,16238993,15378549,16767650][Me%4],q,bt,-4)}for(let Me of[-1,1]){let Xe=q+Me*(Bt+Ce*.5);e(Xe,bt/2,3,Ce,bt,19,15973765),e(Xe,bt/2,14,Ce*.7,bt,8,16768677);for(let $e of[0,bt-31])e(Xe,$e+15,11,Ce+9,29,29,14322010),e(Xe,$e+31,12,Ce+15,9,39,B)}}j(-55,24),j(24,194,439),j(194,562),j(562,1116,0,221),j(562,1116,564),j(1116,1340),j(1340,1632,507),j(1632,1727),Y(109,354,85),Y(1486,361,146);for(let q of[625,762])e(836,q,26,1672,42,71,M),e(836,q-21,41,1672,8,51,m);for(let q of[66,335,655,981,1306,1601])e(q,663,208,39,50,483,M),e(q,603,30,43,31,73,m),e(q,620,87,34,27,112,M).rotation.x=-.53;let ht=new be({colorWrite:!1,depthWrite:!1,side:ye});function $(q,bt,Bt,ce,Ce,We){let Me=r(bt,Bt,ce,Ce,We,ht,q);Me.castShadow=Me.receiveShadow=!1}let _t=f(0,0,0);$(_t,109,184,3,162,368),e(37,-18,-310,406,36,626,M,_t),e(-97,363,-336,48,741,673,l,_t),e(28,372,-607,377,765,49,l,_t),e(208,370,-316,42,750,549,M,_t);for(let q=0;q<13;q++){let bt=(q+1)*32,Bt=39-47*q;if(e(66,bt/2,Bt,255,bt,48,M,_t),e(66,bt,Bt+1,258,9,55,m,_t),e(66,bt-4,Bt+26,255,4,5,E,_t),q%2===0){let ce=lt(153,bt,Bt,[[8,0],[8,8],[5,14],[9,46],[4,65],[4,89],[8,94],[7,108]],M,_t);ce.rotation.y=q}}ot([[153,137,50],[153,532,-525]],9,m,_t),i(153,143,50,13,13,13,S,_t),h(109,_t,110,142,37),c(97,.5,54,154,64);let mt=f(243,497,38);ot([[0,39,-39],[0,61,1],[0,68,47],[0,28,47]],4,R,mt),s(0,34,47,8,33,27,R,mt),s(0,-4,47,26,18,48,nt(16768140),mt);for(let q of[-1,1])e(20*q,-3,58,4,49,5,R,mt).rotation.z=-q*.14;s(0,-28,47,26,13,9,R,mt),i(0,-39,47,8,9,8,S,mt);let kt=d(128,128,q=>{let bt=q.createRadialGradient(64,64,8,64,64,64);bt.addColorStop(0,"#ffeda3b5"),bt.addColorStop(.38,"#ffb94069"),bt.addColorStop(1,"#ff982300"),q.fillStyle=bt,q.fillRect(0,0,128,128)}),Jt=new be({map:kt,transparent:!0,depthWrite:!1,blending:mi});r(0,-2,84,196,196,Jt,mt);let Ut=f(284,0,4);e(0,193,3,118,386,10,M,Ut),e(0,186,11,101,365,7,R,Ut),e(0,389,15,137,15,39,m,Ut);let xt=f(-51,0,20,Ut);xt.rotation.y=-.99,e(51,183,0,102,365,15,x,xt);for(let q of[91,264])e(51,q,8,81,153,6,y,xt),e(51,q,12,65,138,10,A,xt);i(90,170,18,8,8,9,S,xt);let X=f(20,241,39,Ut);X.rotation.z=-.11,ot([[-20,50,0],[-15,71,0],[14,71,0],[22,52,0]],4,z,X),e(0,74,-7,10,11,31,S,X),e(0,0,0,58,111,33,F,X);for(let q of[-1,1])e(0,q*37,0,60,10,36,8790308,X),e(0,q*37,19,16,12,4,S,X);e(0,4,19,38,24,3,B,X),ot([[23,49,16],[39,27,16],[36,-21,15]],2.5,F,X),Et(36,-27,15,6,2,S,X),e(36,-41,15,4,19,4,S,X),e(33,-47,15,10,5,5,S,X);for(let q of[0,1,2])e(-27+q*6,223,27,5,141,9,N,Ut).rotation.z=.1;c(307,1,77,64,62),h(286,Ut,301,242,79);let P=V("marina");for(let q of[-1,0,1])r(737+q*2840,337,-742,2840,1362,P).scale.x*=q?-1:1;let J=f(1486,0,-6);e(0,-12,-245,781,24,500,14058849,J);for(let q=-7;q<=7;q++){let bt=q*54;lt(bt,0,-340,[[12,0],[12,9],[7,17],[8,25],[16,43],[14,65],[6,86],[6,102],[13,108],[13,116]],B,J)}e(0,118,-340,822,18,41,16768420,J),e(0,131,-340,822,12,53,O,J),e(0,5,-22,292,11,55,B,J);for(let q of[-1,1]){let bt=f(142*q,0,1,J);bt.rotation.y=-q*1.38,e(-q*68,178,0,136,355,15,A,bt);for(let Bt of[10,122])e(-q*Bt,178,10,18,350,8,y,bt);for(let Bt of[71,245]){e(-q*66,Bt,7,99,131,10,x,bt);for(let ce=0;ce<8;ce++)e(-q*66,Bt+14*ce-49,13,95,12,5,y,bt).rotation.x=.36}i(-q*119,148,20,8,8,8,S,bt)}$(J,0,187,6,284,374),h(1485,J,1486,167,8);let tt=f(1325,242,44);e(-14,0,-11,56,18,14,M,tt),e(1,0,3,64,7,8,S,tt),i(27,9,3,6,14,6,S,tt),ot([[-47,215,2],[-54,44,3],[-44,-22,5],[19,1,8]],2.5,z,tt),ot([[10,-2,5],[31,19,4],[43,7,6],[40,-11,7],[12,0,5]],4,F,tt);let Mt=f(839,220,5);for(let q of[-1,1]){e(270*q,172,-6,19,340,41,M,Mt);let bt=f(259*q,0,-2,Mt);bt.rotation.y=-q*1.94;for(let Bt of[0,104])e(-q*Bt,171,0,9,333,16,m,bt);for(let Bt of[8,120,230,333])e(-q*52,Bt,0,107,9,14,m,bt)}e(0,343,0,591,25,56,M,Mt),e(0,-2,21,609,19,120,m,Mt),e(0,-14,59,620,9,55,B,Mt),e(0,371,42,634,8,9,S,Mt);for(let q of[-1,1])i(319*q,371,42,11,11,11,S,Mt);function Q(q){let bt=new Qt(1,1,32,22),{position:Bt,uv:ce}=bt.attributes;for(let Me=0;Me<Bt.count;Me++){let Xe=ce.getX(Me),$e=1-ce.getY(Me),ti=Math.cos(Xe*9*Mi+.6*$e),Rn=272+11*$e-31*Math.cos($e*Mi*1.5)+(Xe-.5)*(103-57*Math.sin($e*Mi));Bt.setXYZ(Me,Rn*q,362-(q<0?232:337)*$e-32*Xe*$e,47+12*ti+23*$e),ce.setXY(Me,Xe,$e)}q>0&&bt.index.array.reverse(),bt.computeVertexNormals();let Ce=a(16773076,o("atelier",520,74,39,170),{side:ye});ut(bt,Ce,0,0,0,Mt);for(let Me=-2;Me<=2;Me++)Et(q*(244+Me*18),365,42,10,2.2,S,Mt).rotation.y=jr;let We=f(q*291,157,74,Mt);We.rotation.z=-q*.24,e(0,0,0,58,7,6,E,We),e(0,6,0,57,4,5,B,We),s(q*20,-21,0,3,9,33,E,We)}Q(1),Q(-1);let yt=f(852,489,-65),Lt=Zf(n);for(let q of[-1,1]){let bt=f(0,0,0,yt);bt.rotation.y=-.18*q,e(q*101,9,0,207,8,8,m,bt),ot([[193*q,9,0],[213*q,19,-4],[219*q,70,0]],3,S,bt),e(q*219,70,0,23,8,21,M,bt);for(let Bt=0;Bt<3;Bt++){let ce=f((39+65*Bt)*q,0,6,bt);Lt.hang(ce,q<0&&Bt===0)}}let G=f(1050,275,-77);e(-28,-29,0,156,9,18,M,G);for(let q of[-74,38])e(q,-36,24,13,14,63,S,G),e(q,-50,8,9,31,10,S,G);r(0,30,23,111,111,Jt,G),s(0,0,0,18,22,36,S,G),s(0,32,0,17,15,33,nt(16771217),G),s(0,59,0,7,25,20,S,G),i(0,71,0,8,7,8,S,G);for(let q of[-1,1])e(q*15,34,2,4,42,4,R,G);let Wt=a(16639686,o("atelier",520,539,297,34)),Nt=a(9426136,o("atelier",540,543,109,24)),I=f(827,0,235);e(0,78,-1,599,148,157,x,I),e(0,14,1,609,14,160,y,I);for(let q of[-221,-74,74,221]){e(q,72,80,143,80,13,y,I),e(q,70,88,120,58,6,A,I),e(q,70,91,105,45,5,Nt,I);for(let bt of[-1,1])i(q+56*bt,71,92,3,3,2,S,I);e(q,131,80,144,30,15,Wt,I),i(q,130,90,9,4,5,S,I)}for(let q of[-290,-147,0,147,290])e(q,82,84,9,121,12,y,I),e(q,32,85,15,14,16,m,I);e(0,149,0,606,10,169,M,I),u(0,161,0,618,18,185,5,m,I),e(0,158,94,611,4,3,N,I),c(819,0,253,418,170);let C=a(16773076,o("workshop",151,327,43,105));e(-140,153,94,67,16,13,m,I);let K=new Qt(1,1,22,15);for(let q=0;q<K.attributes.position.count;q++){let bt=K.attributes.uv.getX(q),Bt=K.attributes.uv.getY(q),ce=Math.sin(bt*Mi*7+Bt*.7);K.attributes.position.setXYZ(q,bt*85+Bt*11,(1-Bt)*9*Math.cos(bt*4)+103*Bt,ce*5+Math.sin(Bt*Mi)*7)}K.computeVertexNormals(),ut(K,C,-193,53,106,I);let rt=f(443,0,182);e(0,85,0,156,162,271,14258783,rt);for(let q of[-1,1])e(q*72,76,142,15,140,20,B,rt);u(0,78,137,126,112,14,6,R,rt),u(0,73,146,98,73,11,5,2499377,rt),e(0,69,153,82,55,6,4859422,rt),e(0,117,156,85,6,12,S,rt);for(let q=0;q<4;q++)i(-42+q*27,77,155,6,4,3,R,rt);u(0,156,2,180,17,285,4,R,rt);for(let q=-1;q<=1;q++)Et(0,167,q*86,32,3,2434092,rt).rotation.x=jr;c(423,0,245,152,150);let dt=f(437,170,251);lt(0,0,0,[[0,0],[40,0],[47,6],[50,54],[51,57],[0,57]],w,dt);for(let q of[6,51,57])Et(0,q,0,q<10?47:50,1.9,S,dt).rotation.x=jr;for(let q of[-1,1])ot([[q*46,43,14],[q*65,46,16],[q*68,47,-12],[q*46,42,-15]],3,S,dt);lt(0,56,0,[[51,0],[52,3],[33,10],[12,14],[0,14]],S,dt),i(0,74,0,9,7,9,R,dt),h(437,dt,437,232,290);let Yt=d(64,128,q=>{let bt=q.createRadialGradient(32,64,0,32,64,42);bt.addColorStop(0,"#fffedc9c"),bt.addColorStop(1,"#fff3e400"),q.fillStyle=bt,q.fillRect(0,0,64,128)}),$t=Array.from({length:6},()=>r(0,0,0,44,88,new be({map:Yt,transparent:!0,depthWrite:!1}),dt)),Tt=f(446,0,4);for(let q=0;q<5;q++)for(let bt=0;bt<3;bt++)e(-83+42*q,224+bt*42,0,41,41,12,(q+bt)%2?b:v,Tt);e(0,347,19,203,6,23,S,Tt);for(let[q,bt]of[[-55,34],[5,22],[58,28]]){let Bt=f(q,277+bt*.26,39,Tt);Bt.rotation.z=q*.003,e(0,41,0,8,57,6,M,Bt),Et(0,64,0,7,2,S,Bt),s(0,0,0,bt,bt*.84,15,w,Bt).rotation.x=jr,Et(0,0,9,bt,2,S,Bt),Et(0,0,8,bt*.74,1,15108678,Bt)}let Rt=f(0,65,0,Tt);e(0,392,83,207,37,175,m,Rt),e(0,374,85,219,11,191,M,Rt),e(0,409,76,219,11,182,B,Rt),pt([[-96,0],[96,0],[44,139],[44,147],[-44,147],[-44,139]],142,16768689,0,414,0,Rt),e(0,550,70,101,13,156,M,Rt),e(0,466,146,59,59,9,v,Rt);for(let q of[-1,1])e(q*71,479,144,7,132,8,B,Rt).rotation.z=q*.365;let Xt=f(594,271,40);Xt.rotation.y=-.06,u(0,0,-3,131,86,47,12,M,Xt),u(0,0,19,124,81,9,8,S,Xt),e(0,0,24,119,75,3,a(16777215,o("workshop",146,678,433,244)),Xt);for(let q of[-1,1])i(q*41,-23,30,7,7,5,S,Xt);let le=i(29,10,27,16,16,2,new be({color:16768900,transparent:!0,opacity:.6}),Xt);h(585,Xt,590,281,71);let H=f(759,0,134);r(0,186,0,173,386,V("supper",50,76,326,740),H).castShadow=!0,h(761,H,791,282,148);let st=f(724,173,276);i(0,10,0,42,15,27,13463075,st),i(0,15,0,40,14,24,15639368,st);for(let q of[-17,0,17])i(q,25,0,4,3,15,16768931,st).rotation.y=-.53;h(725,st,725,188,306),c(837,170,260,137,63),u(828,175,246,144,9,107,4,m);let ft=Array.from({length:3},(q,bt)=>{let Bt=f(785+bt*33,180,226+bt%2*25);return lt(0,0,0,[[0,0],[9,0],[16,7],[17,16],[13,24],[4,28],[2,34],[0,34]],bt===1?14918237:15842676,Bt),i(-7,19,13,3,6,2,16768410,Bt),s(0,33,0,1,3,7,z,Bt),Bt}),Pt=f(833,183,284);e(-26,0,0,43,4,9,M,Pt),pt([[-5,-6],[66,4],[36,12],[-5,12]],2,12701395,0,0,0,Pt).rotation.x=jr,Pt.rotation.y=.04;let Zt=f(1011,170,216);h(1008,Zt),u(0,3,0,177,9,102,4,g,Zt),u(0,8,0,148,5,82,2,6786448,Zt),ot([[4,0,-47],[4,68,-47],[4,76,-10],[4,57,3]],5,S,Zt);for(let q of[-1,1])s(q*24,13,-44,7,9,21,S,Zt),e(q*24,25,-44,26,5,5,g,Zt);let Z=i(4,50,3,2,4,2,13232889,Zt),Ot=f(1e3,181,279);for(let q=-1;q<2;q++){let bt=f(q*64,20,0,Ot);bt.rotation.x=.41,s(0,0,0,30,26,6,g,bt).rotation.x=jr,Et(0,0,3,26,2,A,bt),q===1&&(pt([[-15,-6],[15,-6],[10,-12],[-11,-12]],1,A,0,0,4,bt),pt([[-3,13],[-3,-4],[-14,-4]],1,A,0,0,4,bt),pt([[3,10],[3,-4],[12,-4]],1,A,0,0,4,bt),e(0,4,5,1.3,24,1,A,bt));for(let Bt of[-1,1])e(Bt*12,-16,8,4,16,5,m,bt)}h(1008,Ot,1008,205,288);let vt=f(1209,0,213);u(0,61,0,135,118,147,7,g,vt);for(let q of[13,107])e(0,q,0,139,8,151,A,vt);u(0,127,0,151,21,157,5,m,vt);let Dt=d(256,128,q=>{q.fillStyle="#205461",q.textAlign="center",q.textBaseline="middle",q.font="italic bold 64px Georgia",q.fillText("Farina",128,66),q.strokeStyle="#976532",q.lineWidth=3,q.beginPath(),q.ellipse(128,64,121,49,0,0,Mi*2),q.stroke()});r(0,62,75,118,61,new be({map:Dt,transparent:!0,depthWrite:!1}),vt),c(1211,.4,229,128,136),h(1200,vt,1200,104,286);let Ft=f(1219,0,51);for(let q of[265,403,522]){e(0,q,0,169,14,99,m,Ft),e(0,q-7,47,175,9,14,M,Ft);for(let bt of[-1,1])e(bt*61,q-30,-17,14,12,63,M,Ft).rotation.x=-.73}let Ct=o("workshop",884,826,128,111);Ct.wrapS=xn,Ct.repeat.x=3;let Kt=a(16773072,Ct);for(let[q,bt,Bt,ce]of[[-25,410,0,1.05],[31,410,16,.6],[22,529,0,.94]]){let Ce=f(q,bt,Bt,Ft);Ce.scale.setScalar(ce),lt(0,0,0,[[0,0],[24,0],[23,5],[29,29],[24,50],[15,62],[16,69],[20,73],[18,77],[14,77],[11,62],[0,54]],Kt,Ce);for(let[We,Me]of[[21,6],[17,71]])Et(0,Me,0,We,2,T,Ce).rotation.x=jr;ot([[18,58,0],[37,61,0],[37,45,0],[24,31,0]],3,g,Ce)}let te=f(-39,529,4,Ft);s(0,13,0,25,20,26,w,te),s(0,27,0,28,28,7,w,te);for(let q=0;q<13;q++){let bt=i(18*Math.cos(q*2.4),32+q%3*6,14*Math.sin(q*2.4),13,19,8,q%2?3371082:8492342,te);bt.rotation.z=1.6*Math.cos(q*2.4)}for(let q=0;q<7;q++)i(-14-q*5,31-q*q*2,13+q*7,10,13,8,6323764,te).rotation.z=-.62;let ge=f(4,272,8,Ft);lt(0,0,0,[[0,0],[19,0],[20,5],[42,17],[46,28],[39,26],[33,20],[0,12]],A,ge),Et(0,28,0,45,2,g,ge).rotation.x=jr;for(let q=0;q<6;q++){let bt=2*Mi*q/5,Bt=q===5?0:25*Math.cos(bt),ce=q===5?0:23*Math.sin(bt),Ce=q===5?49:31;i(Bt,Ce,ce,15,12,13,16760084,ge).rotation.z=q*.6,i(Bt+7,Ce+9,ce,11,4,6,5603645,ge).rotation.z=.51}let Te=V("supper",667,204,125,118);for(let q of[1266,1582]){let bt=f(q,0,-129);lt(0,0,0,[[0,0],[24,0],[29,9],[39,56],[45,60],[45,69],[34,69],[0,35]],w,bt);for(let Bt of[-.65,.44])r(1,108,5,132,112,Te,bt).rotation.y=Bt}for(let[q,bt]of[[667,133],[966,120]]){e(q,204,-76,bt,51,43,w);for(let Bt=0;Bt<3;Bt++){let ce=r(q+(Bt-1)*38,247+Bt%2*9,-68+Bt*4,75,61,Te);ce.rotation.z=Bt*.32-.24}}let Mn=3367473;ot([[1312,357,27],[1353,483,29],[1468,528,30],[1577,523,38],[1645,438,31]],3.5,Mn);for(let q=0;q<35;q++){let bt=Mi*(q+.1)/35,Bt=1486+173*Math.cos(bt),ce=355+183*Math.sin(bt),Ce=i(Bt,ce,31,23,11,9,q%2===0?Mn:6390577);Ce.rotation.z=bt+(q%2?1:-1),q%5===1&&(r(Bt,ce,43,60,53,Te).rotation.z=bt-.7)}return(q,bt,Bt,ce,Ce=-99)=>{let{p:We,s:Me}=q;X.visible=!Me.cloth;let Xe=!Me.broadcastDone;le.visible=Xe;let $e=134;H.visible=!Me.cloth,H.rotation.y=Math.atan2(ce.position.x-759,ce.position.z-$e),H.position.y=Math.sin(bt*2),Ot.visible=!Me.plates&&!Me.set&&!!We.hello,st.position.x=We.crust?744:We.hello?dv(718,981,Me.reduced?0:ym(1-(q.t-Bt)*1.8)):981,st.scale.x=We.crust?.73:1,yt.visible=!!We.hello;let ti=Me.reduced?0:Math.sin(Mi*ym((q.t-Ce)*1.4));Lt.pose(ti,Me.shoe),ft[0].position.x=785+(Xe?Math.sin(bt*1.6)*4:0),Z.position.y=50-40*(bt*1.2%1)**3,Z.visible=!Me.reduced&&bt*1.2%1>.5,$t.forEach((Rn,ui)=>{let Pn=(bt*.44+ui/6)%1;Rn.position.set(Math.sin(bt+ui)*12+(ui%2?15:-15),72+Pn*89,8),Rn.material.opacity=.44*Math.sin(Mi*Pn)})}}var s0=n=>640+(n-625)*3.2,vm=n=>625+(n-640)/3.2,al=[{x:0,z:0,nx:0,nz:1,clearance:400},{x:-370,z:890,nx:1,nz:0,clearance:214},{x:2042,z:890,nx:-1,nz:0,clearance:214},{x:836,z:1790,nx:0,nz:-1,clearance:375}],Ia=.515,Jf=Math.sqrt(1-Ia*Ia);function Mm(n,t){return-Math.sin(t)*n.nx-Math.cos(t)*n.nz<Ia}function bm(n,t,e){let i=Math.cos(e),s=Math.sin(e),r=1190,o=.39*((836-n)*i+(t-895)*s);for(let h of al){let f=-s*h.nx-i*h.nz;if(f<=0||f>=Jf)continue;let u=i*h.nx-s*h.nz,d=(n-h.x)*h.nx+(t-h.z)*h.nz,l=(h.clearance+r*Ia-d)/Jf,p=Math.min(1,f/Ia,(Jf-f)/(Jf-Ia)),M=l-o*Math.sign(u);o+=Math.sign(u)*Math.max(0,M)*p*p*(3-2*p)}o=Math.max(-461,Math.min(461,o));let a=n+o*i,c=t-o*s;return{x:a+s*r,y:479,z:c+i*r,aimX:a,aimY:181,aimZ:c}}var pv={limonaia:{center:180,plant:["cypress"],bounds:[-332,154,351,702],depth:264},porto:{center:401,plant:["cypress"],bounds:[260,119,310,620],depth:291},garden:{center:348,plant:["lemon",0,516,507,505],bounds:[-224,515,309,308],depth:165}};function Sm({mesh:n,tex:t},e,i,s){let{center:r,plant:o,bounds:a,depth:c}=pv[s],h=new _n({uniforms:{landscape:{value:t(s)},center:{value:r},plant:{value:t(...o)},bounds:{value:new rn(...a)},depth:{value:c}},vertexShader:`
      varying vec2 pane;
      varying vec3 ray;
      void main(){
        vec3 eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        pane=position.xy+vec2(0.,modelMatrix[3].y);
        ray=position-eye;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D landscape,plant;
      uniform float center,depth;
      uniform vec4 bounds;
      varying vec2 pane;
      varying vec3 ray;

      void main(){
        // The panorama curves around the opening so a grazing view never needs a second copy.
        const float radius=660.;
        const float pi=3.14159265;
        vec3 dir=ray/length(ray.xz);
        float t=sqrt(radius*radius-pane.x*pane.x*dir.z*dir.z)-pane.x*dir.x;
        vec3 hit=vec3(pane,0.)+dir*t;
        vec2 size=vec2(textureSize(landscape,0));
        vec2 uv=.5+vec2(atan(hit.x,-hit.z),(hit.y-center)*size.x/(radius*size.y))/pi;
        vec3 paint=texture2D(landscape,uv).rgb;
        vec2 foliage=.5+(pane+ray.xy*depth/max(-ray.z,.01)-bounds.xy)/bounds.zw;
        vec4 leaves=texture2D(plant,foliage);
        vec2 edge=min(foliage,1.-foliage);
        paint=mix(paint,leaves.rgb,leaves.a*smoothstep(0.,.02,min(edge.x,edge.y)));
        gl_FragColor=vec4(paint,1.);
        #include <colorspace_fragment>
      }`}),f=n(new Qt(i,334),0,368,25,h,e);f.castShadow=f.receiveShadow=!1}function wm(n,t,e,i,s){let{box:r,mat:o,tex:a,plane:c,ball:h,group:f,contact:u,cyl:d,surface:l}=n,p=o(16770247,a("booth",381,507,781,73)),M=o(11396059,a("booth",397,38,774,423)),m=o(15178061,null,{metalness:.18,roughness:.39}),x=16771517,y=16761192,b=4596001,v=2578784,S=(...ot)=>o(16777215,a(...ot));function _(ot,pt,j,Y,ht,$,..._t){return c(pt,j,Y,ht,$,o(16777215,a(..._t),{alphaTest:.41,side:ye}),ot)}function w(ot,pt,j,Y,ht,$=0){let _t=$===1,mt=$===2,kt=f(pt,j,Y,ot);kt.scale.setScalar(ht/(_t?204:94));let Jt=mt?g("lemon",1191,308,185,150,2):g("lemon",701,367,133,117,2),Ut=[[15,0],[19,2],[19,6],[27,18],[29,28],[27,36],[21,43],[23,46],[23,49],[19,49],[19,44]];n.mesh(new In(Ut.map(([P,J])=>new It(P,J)),32),0,0,0,o(16777215,Jt),kt),d(0,47,0,23.6,23.6,3,mt?2251142:10567198,kt),d(0,49,0,19,19,1,4792601,kt),_t&&(d(0,88,0,3,5,80,p,kt).rotation.z=.035);let xt=_t?a("bloom",0,70,618,500):a("bloom",mt?625:0,630,619,624),X=o(16777215,xt,{alphaTest:.39,side:ye});for(let P=0;P<5;P++){let J=P*Math.PI*2/5,tt=Math.sin(J),Mt=Math.cos(J),Q=f(16*tt,(_t?134:66)+P%2*5,16*Mt,kt);Q.rotation.y=J,c(0,0,0,_t?112:75,_t?106:44,X,Q).rotation.x=-.32,_t&&h(3,1,13,8,11,8,16757275,Q)}c(0,_t?168:79,0,_t?110:62,_t?106:63,X,kt).rotation.x=-1.19}function g(ot,pt,j,Y,ht,$){let _t=a(ot,pt,j,Y,ht);return _t.wrapS=xn,_t.repeat.x=$,_t}let T=g("stone",636,5,610,612,3),A=o(t?16763827:16772555,T),E=o(t?12975346:16767395,g("booth",t?417:71,t?51:614,t?418:656,t?344:204,12)),R=o(16773591,g("stone",633,634,611,611,65)),F=l(64,256,ot=>{let pt=ot.createLinearGradient(0,0,0,256);for(let[j,Y]of[[0,"#38101aa8"],[.15,"#30151f32"],[.56,"#fff0ca00"],[.89,"#7128232d"],[1,"#240d20a8"]])pt.addColorStop(j,Y);ot.fillStyle=pt,ot.fillRect(0,0,64,256)}),B=new be({map:F,transparent:!0,depthWrite:!1});for(let ot of[e,i,s]){let pt=f(ot===s?0:ot===e?-746:746,0,0,ot);r(0,480,-14,3272,960,28,A,pt).castShadow=!1,r(0,67,4,3272,134,8,E,pt).castShadow=!1,t||(c(0,154,5,3272,50,R,pt).castShadow=!1);let j=t?136:183;for(let[Y,ht,$,_t]of[[10,20,16,b],[22,4,19,m],[j-5,16,16,p],[j+4,4,19,y],[614,42,25,p],[588,11,22,m]])r(0,Y,$/2,3272,ht,$,_t,pt).castShadow=!1;c(0,362,10,3272,498,B,pt)}for(let ot of[-1e3,2672])r(ot,488,-31,2e3,976,50,A).castShadow=!1,r(ot,26,-1,2e3,52,14,p);for(let ot of[-48,1720]){r(ot,371,8,85,742,41,p),r(ot,371,30,56,742,8,M);for(let pt of[48,575])r(ot,pt,20,92,9,45,m)}for(let[ot,pt]of[[e,717],[e,-688],[i,-717],[i,688],[s,-874],[s,874]]){r(pt,327,17,54,654,34,p,ot),r(pt,337,36,31,590,5,M,ot);for(let j of[44,568])r(pt,j,22,66,14,42,m,ot)}function N(ot,pt,j,Y,ht,$){r(pt,j,10,Y+38,ht+38,23,b,ot),r(pt,j,20,Y+29,ht+29,12,p,ot),r(pt,j,26,Y+16,ht+16,6,m,ot),r(pt,j,29,Y+8,ht+8,4,x,ot),c(pt,j,32,Y,ht,$,ot)}let z=new be({transparent:!0,depthWrite:!1,blending:mi,map:l(256,256,ot=>{let pt=ot.createRadialGradient(128,128,8,128,128,127);pt.addColorStop(0,"#ffdd8bb2"),pt.addColorStop(.33,"#ffb34b5c"),pt.addColorStop(1,"#ff873700"),ot.fillStyle=pt,ot.fillRect(0,0,256,256)})});function O(ot,pt,j){let Y=f(pt,j,52,ot);r(0,8,-39,32,88,14,p,Y),r(0,69,-18,8,8,78,b,Y),d(0,50,0,9,9,43,m,Y),d(0,37,0,6,32,24,m,Y),d(0,0,0,25,18,53,new be({color:16770988}),Y);for(let ht of[-1,1])r(ht*19,0,13,4,58,5,b,Y).rotation.z=-ht*.12;d(0,-29,0,22,12,9,m,Y),h(0,-41,0,8,11,8,m,Y),c(0,6,-31,321,381,z,Y),c(0,0,31,148,148,z,Y)}function V(ot,pt,j,Y,ht){let $=f(pt,0,5,ot);u(0,1,59,j*.85,149,$),r(0,Y/2,14,j,Y,27,M,$);let _t=[2319223,11946544,13866022,6656590];for(let mt=0;mt<6;mt++){let kt=(mt-2.5)*j*.147,Jt=Y*.58+13,Ut=f(kt,Jt,69,$);Ut.scale.setScalar(.64+mt*5%4*.055),d(0,27,0,22,21,54,_t[mt%4],Ut),d(0,58,0,14,22,10,_t[mt%4],Ut),d(0,66,0,16,16,8,m,Ut),d(0,30,0,22.5,22.5,24,x,Ut),d(0,34,0,23,23,3,v,Ut)}for(let mt=0;mt<9;mt++){let kt=47+(mt*7+ht)%28;r((mt-4)*j*.097,13+kt/2,64,j*.094,kt,62,_t[mt%4],$),r((mt-4)*j*.097,10+kt,96,j*.085,4,2,y,$)}for(let mt of[-1,1]){for(let kt=0;kt<4;kt++){let Jt=Y*.205+20+kt*11,Ut=f(mt*j*.2,Jt,64,$);Ut.rotation.y=.04*Math.sin(kt*8+mt),r(0,0,0,j*.32,10,60,_t[(kt+1+mt)%4],Ut),r(0,0,29,j*.3,7,4,x,Ut)}w($,mt*j*.25,Y*.342+13,69,87,mt<0?2:0)}w($,-j*.12,Y*.74+13,67,96,2);for(let mt of[-1,1])r(mt*(j/2-3),Y/2,49,18,Y,98,p,$),r(mt*(j/2-4),Y/2,99,5,Y,3,m,$);for(let mt of[0,.205,.342,.58,.74,1])r(0,Y*mt+6,53,j+22,14,112,p,$),r(0,Y*mt+4,110,j+22,3,4,y,$);r(0,Y+19,54,j+43,13,121,M,$),_($,-j*.22,Y-24,119,171,134,"lemon",0,516,507,505)}function nt(ot,pt,j,Y){let ht=f(pt,0,0,ot);r(0,368,13,j+54,374,22,M,ht),Sm(n,ht,j,Y);for(let $ of[-1,1])r($*(j/2+10),368,36,26,358,42,p,ht),r($*(j/2+1),368,59,6,353,6,y,ht),r($*j*.215,368,36,12,339,17,p,ht),r($*j*.215,368,45,3,339,4,m,ht),r($*(j/2+79),565,43,12,21,29,m,ht),h($*(j/2+95),563,69,12,12,12,y,ht);for(let $ of[191,545])r(0,$,36,j+82,18,65,p,ht);r(0,445,34,j,8,12,p,ht),r(0,194,51,j+109,16,114,p,ht),r(0,189,107,j+110,5,7,y,ht),r(0,563,68,j+186,8,10,m,ht);for(let $ of[-1,1]){let _t=new Qt(1,1,28,19),{position:mt,uv:kt}=_t.attributes;for(let Jt=0;Jt<mt.count;Jt++){let Ut=kt.getX(Jt),xt=1-kt.getY(Jt),X=Math.cos(Ut*8*Math.PI+xt),P=Math.sin(xt*2.2);mt.setXYZ(Jt,$*(j*.5+45*P-18)+(Ut-.5)*(134-74*P),558-xt*(351+13*(Ut-.5)*$)+X*3,74+9*X)}_t.computeVertexNormals(),n.mesh(_t,0,0,0,o(16771798,a("atelier",$<0?508:1425,75,59,379),{side:ye}),ht),r($*(j*.5+27),315,87,67,9,7,m,ht).rotation.z=-$*.16}w(ht,-j*.32,202,84,115,0),w(ht,j*.32,202,76,92,2),_(ht,j*.33,510,61,252,190,"lemon",514,516,490,504)}let ut=l(1024,584,ot=>{let pt=ot.createLinearGradient(0,0,0,548);pt.addColorStop(0,"#ffd78914"),pt.addColorStop(.65,"#ffd78350"),pt.addColorStop(1,"#ffdfa82d"),ot.fillStyle=pt,ot.transform(1,-.071,.59,1,24,91),ot.filter="blur(5px)";for(let j of[0,205,475])for(let Y of[0,263])ot.fillRect(j,Y,j===205?254:190,Y===0?245:202)});function lt(ot,pt,j,Y,ht){let $=new be({map:ut,transparent:!0,depthWrite:!1,blending:mi});return c(ot,.66,pt,j,Y,$,n.ground).rotation.set(-Math.PI/2,0,ht),$}lt(952,994,901,483,Math.PI),t||lt(1309,524,552,526,-Math.PI/2);let Et=lt(760,475,638,380,0);if(t){N(e,513,428,246,166,S("lens")),O(e,287,393);let ot=f(-12,362,21,e);r(0,0,0,414,282,32,p,ot),r(0,0,18,397,265,12,M,ot);for(let[$,_t,mt,kt,Jt,Ut,xt]of[[-65,17,218,146,.08,26,"rooftops"],[105,29,118,79,-.095,28,"stamp"],[71,-61,156,104,.042,30,"proof"]]){let X=f($,_t,Ut,ot);X.rotation.z=Jt,r(0,0,0,mt+14,kt+14,2,x,X),c(0,0,2,mt,kt,S(xt),X),h(0,kt/2,6,5,5,5,m,X)}V(e,-444,295,522,1518),N(i,-505,343,275,184,S("card")),O(i,-280,369),N(i,33,410,311,155,S("afterglow")),N(i,55,211,168,110,S("passage"));let pt=f(433,0,91,i);u(0,0,0,252,127,pt);for(let $ of[-1,1])for(let _t of[-54,54]){let mt=$*122;d(mt,11,_t,11,11,9,m,pt).rotation.z=Math.PI/2,r(mt,126,_t,12,221,12,p,pt),_t<0&&r(mt,310,_t,12,176,12,p,pt)}r(0,382,-54,260,11,12,p,pt);for(let[$,_t]of["passage","card","stamp","proof"].entries()){let mt=f(0,54+$*53,0,pt);mt.rotation.x=.12,r(0,0,0,251,9,119,p,mt),r(0,1,55,256,13,5,m,mt),r(0,9,0,173,6,98,x,mt),c(0,13,0,163,91,S(_t),mt).rotation.x=-Math.PI/2}for(let[$,_t]of["stamp","proof","passage"].entries()){let mt=($-1)*76;r(mt,315,-45,72,108,3,x,pt),c(mt,315,-43,64,96,S(_t,412,0,628,941),pt),r(mt,373,-42,9,32,12,m,pt)}w(pt,155,2,59,125,0),nt(s,-60,660,"limonaia"),V(s,584,321,515,77),O(s,-563,404);let j=f(-66,0,75,s);u(0,1,0,510,168,j),r(0,81,0,700,138,147,M,j),c(0,82,75,690,139,S("atelier",531,525,920,194),j);for(let $ of[12,157])r(0,$,0,728,17,167,p,j);for(let $ of[-1,1])r($*349,82,73,11,140,11,m,j);let Y=f(-590,0,158,s);for(let $=0;$<3;$++){let _t=f(0,191,0,Y);_t.rotation.y=$*Math.PI*2/3;let mt=f(0,0,0,_t);mt.rotation.z=.31,d(0,-99,0,6,4,201,p,mt);for(let kt of[-187,-88,-8])d(0,kt,0,7,7,14,m,mt)}d(0,196,0,14,17,19,m,Y),d(0,215,0,6,6,24,b,Y);let ht=f(0,232,0,Y);ht.rotation.order="YXZ",ht.rotation.y=.62,ht.rotation.z=1.95,d(0,0,0,19,12,150,m,ht),d(0,-85,0,11,9,29,b,ht);for(let[$,_t]of[[-97,11],[-71,15],[0,17],[45,20],[77,23]])d(0,$,0,_t,_t,9,y,ht);d(0,83,0,18,18,3,v,ht),u(-591,0,165,150,81,s),w(s,-735,0,81,145,2)}else{O(e,497,425),V(e,-406,350,536,77);for(let[pt,j,Y]of[[-11,393,142],[172,437,113],[310,329,91],[138,288,79]]){d(pt,j,22,Y*.49,Y*.53,13,v,e).rotation.x=Math.PI/2,d(pt,j,31,Y*.44,Y*.45,8,x,e).rotation.x=Math.PI/2;let ht=new Tn(Y*.39,44);n.mesh(ht,pt,j,36,S("stone",640,642,601,601),e)}r(120,222,38,453,14,84,p,e),w(e,1,229,59,93,2),w(e,290,229,59,137,1),nt(i,-202,475,"porto"),O(i,201,412),N(i,442,372,234,156,S("stamp")),w(i,370,0,82,316,1),u(370,1,92,192,115,i),nt(s,0,677,"garden");for(let pt of[-1,1])N(s,pt*628,377,231,154,S(pt<0?"vespers":"proof")),w(s,pt*652,0,102,212,pt<0?2:0),u(pt*652,0,99,166,111,s);let ot=f(0,0,212,s);ot.scale.setScalar(188),Hf({group:ot,own:pt=>pt,touch:[],map:(pt,j)=>a(pt,...j),contact:(pt,j,Y,ht)=>u(188*pt,0,212+188*j,118*Y,128*ht,s)},0,0,0)(!1,!1,!1)}return ot=>{Et.opacity=t?ot:.76}}var{PI:Wi}=Math;function Tm(n){let{root:t,box:e,ball:i,cyl:s,plane:r,tex:o,mat:a,group:c,round:h,mark:f,contact:u,surface:d}=n,l=a(16760404,null,{metalness:.18,roughness:.36}),p=a(16767928,o("booth",89,623,627,173)),M=a(16773337,o("booth",249,514,776,66)),m=a(3234658),x=14584139,y=a(16768963,o("stone",637,7,603,602)),b=(...P)=>a(16777215,o(...P)),v=(...P)=>a(16777215,o(...P),{alphaTest:.4,side:ye});function S(P,J,tt,Mt,Q){s(P,J+Mt/2,tt,10,7,Mt,p,Q);for(let yt of[.09,.83])i(P,J+Mt*yt,tt,12,11,12,x,Q)}e(253,550,-18,506,1100,36,y),e(1124,550,-18,456,1100,36,y),e(701,106,-18,390,212,36,y),e(701,879,-18,390,442,36,y),e(1516,865,-18,328,470,36,y),e(1656,315,-18,32,630,36,y);for(let P of[697,1001])e(836,P,10,1672,27,45,M);e(667,24,14,1334,48,28,p);let _=c(701,212,0);f(740,_,717,430,44);let w=new be({map:o("marina")});for(let P of[-1,0,1])r(703+P*2124,415,-522,2124,1058,w).scale.x*=P?-1:1;let g=[];for(let P of[-1,1]){e(P*202,223,-20,26,451,116,M,_),e(P*207,223,42,40,467,18,m,_),e(P*215,223,52,7,469,4,x,_);let J=c(P*187,0,4,_);g.push(J),e(-P*93,217,-7,186,434,17,m,J),r(-P*93,217,2,186,432,b("shutters",P<0?151:270,387,114,370),J);for(let Lt=43;Lt<402;Lt+=26)e(-P*93,Lt,4,139,5,9,2775388,J).rotation.x=-.33;for(let Lt of[68,361])e(-P*20,Lt,9,57,10,11,4729114,J);i(-P*171,211,14,6,6,8,l,J);let tt=20,Mt=new Qt(92,443,tt,12),Q=Mt.attributes.position;for(let Lt=0;Lt<Q.count;Lt++){let G=Q.getX(Lt),Wt=Q.getY(Lt);Q.setXYZ(Lt,G*(.78+.26*Math.sin(Wt/72))+P*19*Math.cos(Wt/73),Wt+5*Math.sin(G/6),11*Math.sin(G/4+Wt/120))}Mt.computeVertexNormals();let yt=new en(Mt,a(16771798,o("atelier",P<0?494:1412,73,73,415),{side:ye}));yt.position.set(P*201,235,76),yt.castShadow=!0,_.add(yt)}e(0,452,38,464,23,79,M,_),e(0,0,14,468,27,144,M,_),e(0,-112,51,419,204,122,m,_),r(0,-106,113,413,181,b("atelier",531,527,913,195),_),e(0,-13,65,447,18,149,M,_),u(695,0,119,355,94);let T=new cr(16768917,0,1060,1.5);T.position.set(666,413,148),t.add(T);let A=c(225,0,0),E=[0,137,242,414,529,669];e(0,334,12,389,668,24,m,A);for(let P of[-1,1])e(P*196,334,63,18,668,126,M,A);for(let P=0;P<E.length;P++){let J=E[P];e(0,J+6,71,410,12,142,M,A)}for(let[P,J]of[[-94,12],[79,12],[100,149],[11,254]])for(let tt=0;tt<5;tt++){let Mt=c(P,J+7+tt*14,79,A);Mt.rotation.y=Math.sin(P+tt)*.09,e(0,0,0,112,14,81,[x,p,m][tt%3],Mt),e(0,0,40,105,10,3,16772032,Mt)}for(let P of[-1,1]){s(106*P,570,79,30,23,58,12145710,A),s(106*P,599,79,32,32,10,x,A);for(let J=0;J<3;J++)r(106*P,623,79,117,72,v("bloom",0,630,619,624),A).rotation.y=J*Math.PI/3}e(12,361,30,101,81,10,M,A),r(12,361,36,93,73,b("lens"),A);for(let P=0;P<12;P++){let J=59+P*21%34;e(-170+16*P,149+J/2,86,15,J,72,[11626295,15119228,2446423,10959398][P%4],A),e(-170+16*P,156+J/2,123,14,4,2,l,A)}for(let P=0;P<4;P++){let J=-100+59*P,tt=[3237907,11217434,16751887,81e3][P];s(J,462,95,20,23,66,tt,A),s(J,498,95,14,21,10,tt,A),s(J,508,95,15,16,11,x,A)}let R=c(426,367,149);s(0,0,0,25,20,62,6369062,R),s(0,0,0,26,21,48,new be({color:16762218}),R),s(0,45,0,8,32,26,l,R);for(let P of[-1,1])s(P*18,0,16,2,2,58,p,R);let F=new cr(16755526,4700,366,1.43);F.position.set(0,0,48),R.add(F);let B=c(403,503,195);f(470,B,477,460,199),e(0,0,0,440,2,2,15849131,B);for(let P of[-220,220])s(P,94,0,1.7,1.7,188,15849131,B),i(P,0,0,4,4,4,l,B),e(P,188,-85,12,11,196,M,B),i(P,188,0,8,8,8,l,B);let N=Zf(n);for(let P=0;P<6;P++)N.hang(c(-169+P*67,-3,0,B),P===2);let z=c(207,0,262);u(0,0,14,355,211,z);for(let P of[-185,185])for(let J of[-99,99]){let tt=P<0?318:192;S(P,0,J,tt,z),i(P,tt,J,16,21,16,l,z),s(P,tt-22,J,14,14,9,x,z)}e(-187,184,0,19,211,184,p,z),e(-176,226,0,8,106,166,l,z),e(-171,226,0,6,96,157,m,z),r(-167,235,0,142,77,b("vespers"),z).rotation.y=Wi/2,e(-187,290,0,29,12,206,M,z);for(let P of[-82,82])e(-187,182,P,27,180,7,l,z);e(0,71,0,371,43,211,M,z),h(0,114,0,369,60,210,22,16770233,z),h(-128,164,0,101,53,191,25,16772296,z).rotation.z=-.29;let O=r(-81,193,26,145,107,v("nina",185,503,240,161),z);O.rotation.z=1.21;let V=c(54,0,0,z),nt=d(768,1344,P=>{P.fillStyle="#b2211e",P.fillRect(0,0,768,1344);for(let J=0;J<8;J++)for(let tt=0;tt<14;tt++){let Mt=48+96*J,Q=48+96*tt,yt=(tt+J)%2,Lt=P.createRadialGradient(Mt-7,Q-6,5,Mt,Q,68);if(Lt.addColorStop(0,yt?"#ffd087":"#f96c39"),Lt.addColorStop(1,yt?"#e48542":"#ae201a"),P.fillStyle=Lt,P.fillRect(Mt-47,Q-47,94,94),P.strokeStyle="#ffedb7",P.lineWidth=1.8,P.setLineDash([7,6]),P.strokeRect(Mt-43,Q-43,86,86),!yt){P.fillStyle="#ffedb0";for(let G=0;G<6;G++){let Wt=G*Wi/3+.24;P.beginPath(),P.ellipse(Mt+15*Math.cos(Wt),Q+15*Math.sin(Wt),10,5,Wt,0,2*Wi),P.fill()}P.fillStyle="#fca324",P.beginPath(),P.arc(Mt,Q,6,0,Wi*2),P.fill()}}for(let J=0;J<1344;J++)P.fillStyle=J%3?"#ffe2a513":"#52173712",P.fillRect(0,J,768,1)}),ut=new Qt(1,1,80,122),{position:lt,uv:Et}=ut.attributes;for(let P=0;P<lt.count;P++){let J=Et.getX(P),tt=1-Et.getY(P),Mt=247*(J-.5),Q=458*(tt-.5),yt=Math.max(0,Math.abs(Q)-85),Lt=Math.min(yt/30,Wi/2),G=Math.sin(J*Wi*16)*Math.sin(tt*Wi*28),Wt=Math.min(Math.abs(Q),85)+30*Math.sin(Lt),Nt=30*(1-Math.cos(Lt))+Math.max(0,yt-15*Wi),I=14*Math.exp(-((Mt+50)**2+Q**2)/5900);lt.setXYZ(P,Mt,178+I-Nt+1.6*G,Math.sign(Q)*Wt+Math.sin(Lt)*(G+Math.cos(Mt/7)*2.5))}ut.computeVertexNormals(),n.mesh(ut,0,0,0,a(16773846,nt,{side:ye}),V),h(-104,170,0,46,50,200,21,16769460,V),h(0,154,0,242,39,198,16,13849897,V);for(let P of[-120,120]){let J=r(0,77,P,251,70,v("details",18,44,683,198),V);P<0&&(J.rotation.y=Wi)}for(let P of[-103,103])h(4,52,P,388,13,9,3,x,z);let ot=c(316,248,157);f(270,ot,316,266,174),ot.rotation.y=.14,ot.rotation.x=-.13,e(0,0,0,128,99,13,p,ot),e(0,0,7,118,89,4,l,ot),r(0,0,10,109,78,b("ferry"),ot),e(316,193,108,129,13,135,M);for(let P of[269,363])S(P,0,158,189,t);let pt=c(972,0,236);f(1e3,pt,981,246,243),u(0,0,10,249,154,pt);for(let P of[-127,127])for(let J of[-72,72])S(P,0,J,159,pt);e(0,133,0,273,43,152,p,pt),r(0,133,77,264,40,b("workshop",263,350,281,51),pt),e(0,161,0,312,19,195,M,pt),r(0,171,0,178,129,b("rooftops"),pt).rotation.x=-Wi/2;let j=Gf((P,J)=>o(P,...J)),Y=r(9,249,7,110,172,a(16777215,null,{alphaTest:.4,side:ye}),pt),ht=u(9,171,7,79,38,pt),$=e(89,175,26,74,5,5,16166695,pt);$.rotation.y=-1.35;let _t=o("workshop",866,849,115,116);_t.wrapS=xn,_t.repeat.x=2;let mt=a(16772045,_t);function kt(P,J,tt,Mt,Q){let yt=c(J,tt,Mt,P);yt.scale.setScalar(Q),s(0,27,0,19,16,54,mt,yt),s(0,55,0,20,20,4,l,yt),s(0,57,0,16,16,2,p,yt);for(let Lt=0;Lt<6;Lt++){let G=c((Lt-2.5)*3,49,-3+Lt%2*6,yt);G.rotation.z=(2.5-Lt)*.15;let Wt=45+Lt*13%21;s(0,Wt/2,0,2,2,Wt,Lt%2?x:l,G),i(0,Wt+3,0,3,7,3,p,G)}}kt(A,-109,254,86,1.18),kt(A,121,254,86,1.06),kt(pt,118,171,-44,1),e(995,486,8,132,134,17,M),r(995,486,18,114,112,b("atelier",1652,302,91,87)),e(995,355,47,196,19,102,M);for(let P of[941,1002,1058]){let J=P===941?23:P===1002?31:17;i(P,365+J,48,22,J,21,16768963),s(P,372+J*2,48,15,10,18,m),s(P,381+J*2,48,16,16,3,l),s(P,368+J,48,22,22,7,1463158)}let Jt=c(1221,0,100);f(1226,Jt,1226,324,202),e(0,253,0,217,474,176,m,Jt),r(0,253,89,211,464,b("doorway",540,360,446,657),Jt);for(let P of[-100,100]){let J=c(Math.sign(P)*109,247,0,Jt);J.rotation.y=Math.sign(P)*Wi/2,e(0,0,0,158,401,4,1591113,J);for(let tt of[-1,1])e(tt*71,0,4,6,380,4,11896135,J),e(0,tt*187,4,148,6,4,11896135,J),e(0,tt*93,3,122,163,7,3694686,J);e(P,249,94,12,448,18,M,Jt);for(let tt of[-54,54])i(P,19,tt,16,21,16,p,Jt)}for(let P of[37,472,494])e(0,P,1,242,16,205,M,Jt);for(let P of[-11,11])i(P,228,105,8,8,11,l,Jt);u(0,0,42,196,195,Jt);let Ut=c(1496,0,0);f(1486,Ut,1496,249,13),e(0,325,-421,326,922,36,y,Ut),e(0,147,-395,171,124,24,p,Ut),r(0,147,-382,153,109,b("vespers"),Ut);for(let P of[-1,1])e(154*P,254,-207,21,769,415,y,Ut),e(145*P,317,22,24,634,78,M,Ut),e(145*P,311,65,13,606,10,x,Ut);e(0,625,14,339,47,102,M,Ut),e(0,645,15,355,17,121,x,Ut);for(let P=0;P<9;P++){let J=-23*P,tt=-20-P*42;e(0,J-14,tt,287,28,44,M,Ut),s(113,J+63,tt,5,6,129,p,Ut),i(113,J+127,tt,8,8,8,l,Ut)}e(113,47,-164,14,14,399,x,Ut).rotation.x=-.5,e(0,0,9,286,7,57,M,Ut);let xt=new cr(16756051,6400,611,1.38);xt.position.set(0,160,-220),Ut.add(xt);let X=d(720,432,P=>{P.fillStyle="#94301e",P.fillRect(0,0,720,432);for(let[J,tt,Mt]of[[7,"#ffb854",3],[17,"#502134",10],[28,"#ffdc92",6],[58,"#ec8a42",3],[66,"#ffbe5b",5]])P.strokeStyle=tt,P.lineWidth=Mt,P.strokeRect(J,J,720-J*2,432-J*2);for(let J=45;J<708;J+=30)for(let tt=45;tt<406;tt+=31){P.save(),P.translate(J,tt),P.rotate(Wi/4);let Mt=J<70||J>650||tt<70||tt>362;P.fillStyle=Mt?"#ffdd91":"#ae4928",P.fillRect(-7,-7,14,14),P.restore()}for(let J of[164,360,556]){P.save(),P.translate(J,216),P.rotate(Math.PI/4);for(let[tt,Mt]of[[130,"#f4b351"],[123,"#4d2530"],[113,"#ffdb83"],[105,"#225a59"],[87,"#fbb461"],[76,"#a42b23"]])P.fillStyle=Mt,P.fillRect(-tt/2,-tt/2,tt,tt);P.fillStyle="#ffeab4";for(let tt=0;tt<8;tt++)P.rotate(Math.PI/4),P.beginPath(),P.ellipse(20,0,12,4,0,0,Math.PI*2),P.fill();P.restore()}for(let J=0;J<432;J++)P.fillStyle=J%3?"#ffe2a50c":"#52173728",P.fillRect(0,J,720,1)});return r(579,.35,901,651,389,a(16771794,X),n.ground).rotation.x=-Wi/2,(P,J,tt,Mt,Q,yt)=>{g[0].rotation.y=Q*1.97,g[1].rotation.y=-Q*1.97,T.intensity=Q*44e3,B.visible=!P.s.down,N.pose(0,!P.p.kick||P.s.shoe),ht.visible=Y.visible=!P.p.pipGone,Y.rotation.y=Math.atan2(Mt.position.x-981,Mt.position.z-243),j(Y,Y.rotation.y,110),n.spots.get(1e3).set(981,Y.visible?246:174,243),$.visible=!P.s.pencil,O.visible=yt>=.58}}var{PI:o0}=Math,{clamp:Am,lerp:La}=An,cl=1672,ll=941,gv=new Ie,xv=new Qt,yv=new ke(1,20,12);function r0(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),i);let s=new On(i);return s.colorSpace=tn,s.anisotropy=4,s}function _v(n){let t=new Map,e=[];function i(o,a,c,h,f){let u=[o,a,c,h,f].join("/");if(!t.has(u)){let l=function(){let p=n.art(o);if(!p)return!1;if(d.dispose(),h){let M=d.image;M.width=h,M.height=f,M.getContext("2d").drawImage(p,a,c,h,f,0,0,h,f)}else d.image=p;return d.needsUpdate=!0,!0},d=r0(1,1,()=>{});l()||e.push(l),t.set(u,d)}return t.get(u)}function s(){for(let o=e.length-1;o>=0;o--)e[o]()&&e.splice(o,1)}let r=_a((o,a)=>i(o,...a));return{tex:i,load:s,nina:r}}function vv({tex:n}){let t=new Ye,e=new Ye,i=new Map,s=new Map,r=(y=16777215,b=null,v={})=>new fo({color:y,map:b,roughness:.83,...v});function o(y,b,v,S,_){return b.position.set(v,S,_),(y||t).add(b),b}function a(y,b,v,S,_,w){typeof _=="number"&&(s.has(_)||s.set(_,r(_)),_=s.get(_));let g=o(w,new en(y,_),b,v,S);return g.castShadow=g.receiveShadow=!_.transparent&&!_.isMeshBasicMaterial,g}function c(y,b,v,S){return o(S,new Ye,y,b,v)}function h(y,b,v,S,_,w,g,T,A){let E=a(y,b,v,S,T,A);return E.scale.set(_,w,g),E}let f=(y,b,v,S,_,w,g,T)=>h(gv,y,b,v,S,_,w,g,T),u=(y,b,v,S,_,w,g,T,A)=>a(new So(S,_,w,3,g),y,b,v,T,A),d=(y,b,v,S,_,w,g,T)=>h(yv,y,b,v,S,_,w,g,T),l=(y,b,v,S,_,w,g)=>h(xv,y,b,v,S,_,1,w,g),p=(y,b,v,S,_,w,g,T)=>a(new se(S,_,w,24),y,b,v,g,T),M=new be({map:r0(128,128,y=>{let b=y.createRadialGradient(64,64,2,64,64,64);b.addColorStop(0,"#230e22ac"),b.addColorStop(.55,"#2b102c81"),b.addColorStop(1,"#30092200"),y.fillStyle=b,y.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1});function m(y,b,v,S,_,w){let g=l(y,b+1,v,2*S,2*_,M,w);return g.rotation.x=-o0/2,g}function x(y,b,v,S,_){return b.userData.spot=y,v!==void 0&&i.set(y,new W(v,S,_)),b}return{root:t,ground:e,group:c,tex:n,mat:r,box:f,round:u,ball:d,cyl:p,plane:l,mesh:a,contact:m,mark:x,spots:i,surface:r0}}function Mv(n,t){let e=vv(n),{root:i,ground:s,group:r,tex:o,box:a,plane:c,mat:h,contact:f,spots:u}=e,d=new Ui;d.background=new oe(16767917),d.add(i,s);let l=new Ti(16769201,2.25);l.target.position.set(836,150,170),l.position.set(128,1110,885),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-1160,right:1160,top:920,bottom:-920,near:10,far:3200}),l.shadow.bias=-28e-5,l.shadow.normalBias=.95,l.shadow.radius=3;let p=new Oi(16773613,16755604,1.83);d.add(l,l.target,p);let M=o("pavers");M.wrapS=M.wrapT=wi,M.repeat.set(4,4);let m=a(836,-12,800,3200,24,3200,h(15588038,M),s);m.castShadow=!1;let x=(t?Tm:_m)(e),y=al.map(({x:R,z:F,nx:B,nz:N},z)=>{let O=z?new Ye:i;return z&&d.add(O),O.position.set(R,0,F),O.rotation.y=Math.atan2(B,N),O}),b=wm(e,t,...y.slice(1)),v=r(0,0,0,s),S=f(0,0,0,115,55,v),_=r(0,0,0,v);_.scale.setScalar(172);let w=c(0,0,0,1,1,new be({alphaTest:.36,side:ye}),_);w.castShadow=!0;let g=o0/2,T=0;function A(R,F,B,N,z,O,V,nt,ut){n.load();let{p:lt}=R,Et=!t||!!lt.awake,ot=s0(lt.y),pt=Math.atan2(N.matrixWorld.elements[8],N.matrixWorld.elements[10]);for(let ht=0;ht<al.length;ht++)y[ht].visible=Mm(al[ht],pt);b(O),v.visible=Et&&V<.58;let j=lt.x-v.position.x,Y=ot-v.position.z;z?(g=Math.atan2(j,-Y),T+=Math.hypot(j,Y)/_.scale.x):!t&&!R.s.cloth&&(R.busy||Math.abs(lt.x-761)<93)?g=Math.atan2(759-lt.x,ot-134):lt.y<680&&(g=0),v.position.set(lt.x,0,ot),S.rotation.z=ut,n.nina(w,{x:0,z:0,heading:g,distance:T,walking:z},0,ut),w.material.color.setHex(t&&!lt.open?15058626:16774894),S.scale.x=z?213:170,l.intensity=t?1.18+O*1.25:2.15,p.intensity=t?1.46+O*.58:1.91,x(R,F,B,N,t?O:nt,V)}function E(R,F){let B=u.get(R)?.clone().project(F);if(B&&Math.abs(B.z)<=1)return B}return{scene:d,marker:E,pose:A,shell:i}}function Em(){let n=document.createElement("canvas"),t=n.getContext("webgl2",{antialias:!0,alpha:!1});if(!t)return null;let e=new Xs({canvas:n,context:t});e.setSize(cl,ll,!1),e.shadowMap.enabled=!0,e.shadowMap.type=zi;let i=new un(33,cl/ll,5,5500),s=[],r=new lr,o=new Si(new W(0,1,0),0),a,c;function h(u,d,l){if(!a)return null;if(r.setFromCamera(new It(u*2/cl-1,1-d*2/ll),i),a.shell.visible)for(let M of l){let m=a.marker(M[0],i);if(m&&Math.hypot((m.x+1)*cl/2-u,(1-m.y)*ll/2-d)<26)return{item:M}}if(a.shell.visible)for(let M of r.intersectObject(a.shell)){let m=M.object,x;for(;m&&m.visible;)x??=m.userData.spot,m=m.parent;if(m)continue;let y=l.find(([b])=>b===x);if(y)return{item:y}}let p=r.ray.intersectPlane(o,new W);return p?{x:Am(p.x,75,1580),y:Am(vm(p.z),625,784)}:null}function f(u,d,l,p,M,m,x,y,b,v){if(t.isContextLost())return!1;c??=_v(u),a=s[+d]??=Mv(c,d);let{p:S,c:_}=u,w=y*y*(3-2*y),g=bm(S.x,s0(S.y),M);if(i.position.set(La(g.x,490,w),La(g.y,384,w),La(g.z,893,w)),i.lookAt(La(g.aimX,200,w),La(g.aimY,188,w),La(g.aimZ,273,w)),i.updateMatrixWorld(),a.pose(u,l,b,i,m,x,y,v,M),e.render(a.scene,i),_.drawImage(n,0,0),a.shell.visible&&!S.view&&!u.busy&&(!d||S.awake))for(let[T]of p){if(Math.abs(S.x-T)>=110&&!u.keys.has("shift"))continue;let A=a.marker(T,i);if(A)for(let[E,R]of[[12,"#421c27"],[8,"#fff1c9"],[4,"#bd5817"]])_.fillStyle=R,_.beginPath(),_.arc((A.x+1)*cl/2,(1-A.y)*ll/2,E,0,2*o0),_.fill()}return!0}return{pick:h,draw:f}}var ss=Math.PI,bv=ss*2,$f=An.clamp;function Sv(n,t,e,i,s){let r=new Xs({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=new Ui,a=new un(51,1672/941,.065,280);r.setSize(1536,864,!1),r.shadowMap.enabled=!0,r.shadowMap.type=zi,o.fog=new ic(10403812,.0108),o.background=new oe(5749503);let c=new Ti(16772557,2.45);c.position.set(25,24,10),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:94}),c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.023,c.shadow.bias=-31e-5;let h=new Oi(16776191,16365210,1.68);o.add(c,h,c.target);let f=new Ye;o.add(f);let u=new Ye;o.add(u);let d=707,l=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,p=H=>H[Math.floor(l()*H.length)],M={block:new Ie,globe:new ke(.5,14,10),tube:new se(.5,.5,1,16),cone:new ai(.5,1,16),leaf:new ho(.5,1),ring:new ae(.45,.05,8,24)},m=new yn;m.moveTo(-.5,0),m.lineTo(0,1),m.lineTo(.5,0),m.closePath(),M.roof=new zn(m,{depth:1,bevelEnabled:!1});let x=new Map,y=new Map,b=(H,st=0,ft=0,Pt=0)=>{let Zt=new Ye;return H.add(Zt),Zt.position.set(st,ft,Pt),Zt},v=new Un;function S(H,st,ft,Pt,Zt,Z,Ot,vt,Dt,Ft=0,Ct=0,Kt=0){let te=st===u;x.has(ft)||x.set(ft,new fo({color:ft,roughness:.87}));let ge=te?v:new en(M[H],x.get(ft));if(ge.position.set(Pt,Zt,Z),ge.rotation.set(Ft,Ct,Kt),ge.scale.set(Ot,vt,Dt),te){let Te=H+ft;y.has(Te)||y.set(Te,{type:H,color:ft,items:[]}),ge.updateMatrix(),y.get(Te).items.push(ge.matrix.clone())}else st.add(ge),ge.castShadow=ge.receiveShadow=!0;return ge}let _=(...H)=>S("block",...H),w=(...H)=>S("globe",...H),g=(...H)=>S("tube",...H),T=(...H)=>S("cone",...H),A=(...H)=>S("leaf",...H),E=(...H)=>S("ring",...H),R=16770734,F=1204069,B=12203300,N=7484958,z=14981678,O=2504251,V=16775128,nt=new en(new ke(184,64,32),new _n({side:ni,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
      float hash(vec2 x){return fract(sin(dot(x,vec2(42.13,133.3)))*43758.5);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){vec3 v=normalize(dir);float y=max(.0,v.y);
      vec3 col=mix(vec3(1.,.88,.77),vec3(.14,.58,.97),smoothstep(-.12,.24,y));
      vec2 p=v.xz/(y+.07)*1.6;
      float a=.6*noise(p)+.28*noise(2.4*p)+.12*noise(p*5.5);
      col=mix(col,vec3(1.,.975,.925),smoothstep(.53,.71,a)*smoothstep(.01,.15,y));
      gl_FragColor=vec4(col,1.);}`}));o.add(nt);let ut=new en(new Qt(350,350),new _n({uniforms:{t:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform float t;varying vec3 p;
    void main(){vec3 v=p-cameraPosition;float d=length(v);float q=sin(3.1*p.x+2.*sin(p.z*1.7)+t)*sin(14.*p.z+3.*sin(p.x*1.63)-t*1.7);
    float r=sin(p.z*4.+p.x*1.4+.48*t);
    vec3 blue=mix(vec3(.045,.72,.73),vec3(.045,.38,.74),smoothstep(7.,50.,d)+.12*r);
    blue+=.08*q+smoothstep(.83,1.,q)*vec3(1.,.91,.68);
    blue=mix(blue,vec3(.96,.87,.73),smoothstep(58.,183.,d)*.88);gl_FragColor=vec4(blue,1.);}`}));ut.rotation.x=-ss/2,ut.position.y=-6.3,o.add(ut);function lt(H,st,ft,Pt){g(u,N,H,st+Pt*.13,ft,.16,Pt*.26,.16);for(let Zt=0;Zt<3;Zt++)A(u,[1790272,3170874,4748597][Zt],H+Zt*.07,st+Pt*(.54+Zt*.08),ft,Pt*(.18-Zt*.02),Pt*.8,Pt*.19)}function Et(H,st,ft,Pt=1){for(let Zt=0;Zt<21;Zt++){let Z=l()*bv,Ot=Pt*l()*.45,vt=l()*.32*Pt+.1;A(u,p([2186034,6329394,4550958]),H+Math.sin(Z)*Ot,st+vt*.4,ft+Math.cos(Z)*Ot,.27*Pt,vt,.27*Pt),A(u,p([12982596,16728695,16760362,V]),H+Math.sin(Z)*Ot,st+vt,ft+Math.cos(Z)*Ot,.145*Pt,.145*Pt,.145*Pt)}}function ot(H,st,ft,Pt,Zt,Z,Ot=!1){let vt=p([16764035,16756836,16617565,16768920,16772542,15965556]);_(u,vt,H,st+Zt/2,ft,Pt,Zt,Z),S("roof",u,vt,H-Pt/2,st+Zt,ft,Z,Z*.234,Pt,0,ss/2);for(let Dt of[-1,1]){if(_(u,B,H,st+Zt+.23*Z/2,ft+Dt*Z*.25,Pt+.32,.22,Z*.61,Dt*.44),Ot)for(let Ft=-Pt/2;Ft<Pt/2;Ft+=.21)g(u,13984054,H+Ft,st+Zt+.23*Z/2+.1,ft+Dt*Z*.25,.145,Z*.61,.145,ss/2+Dt*.44);for(let Ft=1;Ft<=Math.min(3,Math.floor(Zt/2.2));Ft++){let Ct=st+Zt+1-Ft*2.25,Kt=H+Dt*Pt*.5;_(u,R,Kt,Ct,ft,.15,1.38,.91),_(u,O,Kt+Dt*.08,Ct,ft,.09,1.21,.72);for(let te of[-1,1])_(u,F,Kt+Dt*.09,Ct,ft+te*.53,.07,1.19,.32)}for(let Ft=0;Ft<(Ot?3:2);Ft++){let Ct=H+Pt*(Ft/(Ot?3:2)-(Ot?.333:.25)),Kt=ft+Dt*(Z/2+.03);for(let te=1;te<=Math.min(3,Math.floor(Zt/2.2));te++){let ge=st+Zt+1-te*2.25;_(u,R,Ct,ge,Kt,.91,1.38,.14),_(u,O,Ct,ge,Kt+Dt*.09,.72,1.21,.09);for(let Te of[-1,1])_(u,F,Ct+Te*.53,ge,Kt+Dt*.11,.32,1.19,.07);Ot&&(_(u,R,Ct,ge,Kt+Dt*.15,.04,1.16,.05),_(u,R,Ct,ge+.11,Kt+Dt*.15,.78,.04,.05),_(u,N,Ct,ge-.62,Kt+Dt*.26,.94,.22,.35),Et(Ct,ge-.55,Kt+Dt*.25,.84))}}}}for(let H=0;H<49;H++){let st=H*2.4,ft=76+25*l(),Pt=6+l()*18;A(u,4548249,Math.cos(st)*ft,-6,Math.sin(st)*ft,30+l()*27,Pt,25)}for(let H=0;H<20;H++){let st=-27+l()*17,ft=-27-l()*16;A(u,13273184,st,-6,ft,10,5+l()*5,10),st<-16&&(ot(st,-4,ft,3,4+l()*4,3),lt(st+1.6,-3,ft,6))}let pt=-9,j=-36;g(u,R,pt,-3.2,j,5,6,5);for(let H=0;H<5;H++)g(u,H%2?B:V,pt,.66+H*1.36,j,2.55-H*.18,1.38,2.55-H*.18);g(u,N,pt,6.8,j,2.74,.31,2.74),g(u,16768867,pt,7.46,j,1.43,1.1,1.43);for(let H=0;H<8;H++)g(u,O,pt+.75*Math.sin(H*ss/4),7.47,j+.75*Math.cos(H*ss/4),.07,1.2,.07);T(u,B,pt,8.49,j,2.44,1.16,2.44),w(u,z,pt,9.12,j,.3,.38,.3);for(let H=0;H<11;H++){let st=-7+l()*51,ft=-14-l()*45;w(u,N,st,-6.22,ft,3.6,.65,1.15),g(u,N,st,-4.67,ft,.055,3.45,.055),T(u,H%4===0?16225612:V,st+.45,-4.75,ft,1,2.6,.2,0,0,.28),T(u,R,st-.46,-5.1,ft,1.12,1.98,.18,0,0,-.42)}for(let H=0;H<4;H++)for(let st=0;st<9;st++){let ft=-36+st*4.55,Pt=-13+H*6.05;ft>-9||(ot(ft,-6.4,Pt,4.24,(H>0?4+1.95*H:2.8)+1.4*l(),4.32),lt(ft-2,-5,Pt+.6,9))}for(let H=0;H<7;H++)ot(-14+H*6,-1,9+l(),5.94,6+l()*4,5,!0);for(let H=0;H<8;H++)ot(16+H*4,-6.4,-10-l()*7,4,4+H*.28+3*l(),4.5);for(let H=0;H<18;H++){let st=9+3.55*H,ft=-53+Math.sin(H*.48)*2.4,Pt=2.4+3*l();A(u,11827020,st,-6,ft,8,Pt,10),ot(st,-6+Pt*.37,ft,3.37,3+l()*3,3.5),H%3===0&&lt(st+1.55,-5,ft+1.8,6.4),H>2&&H<14&&ot(st-2,-5,ft-5,3.6,6+l()*4,3.8)}_(u,R,31.5,3,-57,2.3,13,2.3),_(u,V,31.5,9.5,-57,2.65,.35,2.65),_(u,O,31.5,8.2,-55.84,1.08,1.72,.085),T(u,B,31.5,11,-57,3.4,3,3.4),w(u,z,31.5,12.6,-57,.44,.55,.44);let Y=Array.from({length:6},()=>{let H=b(f);return{gull:H,wings:[-1,1].map(st=>{let ft=b(H);return w(ft,V,st*.51,0,0,1.1,.074,.24),w(ft,V,st*1.2,-.06,0,.5,.055,.17,0,0,-st*.27),ft})}}),ht=44.4,$=t?ht:0,_t=t?26*.305:0;function mt(H,st){_(u,14459760,H-1,st-5,0,14,9.91,10.5);for(let ft=0;ft<15;ft++)for(let Pt=0;Pt<20;Pt++)_(u,p([14847073,15111266,15637349,15773308]),H-7.65+Pt*.7,st-.048,-4.9+ft*.7,.684,.095,.684);for(let ft=0;ft<15;ft++){let Pt=H-8+ft;g(u,R,Pt,st+.5,-5,.22,1,.22),w(u,R,Pt,st+.43,-5,.39,.51,.39),ft%7===0&&(_(u,R,Pt,st+.7,-5,.5,1.4,.55),w(u,R,Pt,st+1.62,-5,.46,.46,.46))}_(u,R,H-1,st+1.02,-5,14.2,.22,.46);for(let ft of[-7,5])for(let Pt of[-4.35,4.28]){g(u,F,H+ft,st+2.1,Pt,.21,4.2,.21);for(let Zt of[.17,3.75,4.1])g(u,z,H+ft,st+Zt,Pt,.34,.16,.34);_(u,F,H+ft,st+4.23,0,.34,.29,9.15)}for(let ft=0;ft<10;ft++)_(u,N,H-1,st+4.38,ft-4.5,12.6,.22,.18);for(let ft=0;ft<76;ft++){let Pt=l()*12.5-7.25,Zt=-4.47+l()*.7,Z=l()*.72;A(u,4682027,H+Pt,st+3.97+Z,Zt,1.1,.84,1.4),ft%4===0&&w(u,16761113,H+Pt,st+3.46+Z,Zt,.28,.4,.28),ft%3===0&&Et(H+Pt,st+3.5+Z,Zt+.45,1)}for(let ft of[-6.35,4.35,2.95,-4.98]){let Pt=-4.25+l()*.5;g(u,12076838,H+ft,st+.38,Pt,.74,.8,.74),g(u,15961418,H+ft,st+.72,Pt,.88,.2,.88),Et(H+ft,st+.8,Pt,1.55)}for(let ft of[-7.35,5.36])lt(H+ft,st,-2.96,5.3),lt(H+ft,st,3.62,4.9);_(u,F,H-5.8,st+1.63,-2.1,.15,3.26,.15),_(u,F,H-5.5,st+3.12,-2.1,.99,.15,.15),g(u,z,H-5.14,st+2.74,-2.1,.15,.77,.15),T(u,z,H-5.14,st+2.2,-2.1,.8,.88,.8),g(u,z,H-5.14,st+1.83,-2.1,.9,.12,.9),w(u,N,H-5.14,st+1.71,-2.1,.19,.2,.19)}mt(0,0),mt(ht,26*.305);let kt=Math.atan(.305);for(let H of[-1.13,1.13])_(u,O,21,13*.305-.7,H,34,.2,.15,0,0,kt);for(let H=0;H<43;H++)_(u,N,5+H*.75,(H*.75-3)*.305-.87,0,.22,.23,3.1,0,0,kt);let Jt=b(f,t?34:8,_t,0);_(Jt,N,0,-.14,0,4.8,.3,3.4),_(Jt,B,0,3.01,0,5.12,.31,3.75),_(Jt,R,0,2.77,0,4.84,.25,3.48),g(Jt,z,0,3.43,0,.53,.55,.53),w(Jt,R,0,3.8,0,.44,.58,.44);for(let H of[-1,1]){_(Jt,B,0,.52,H*1.6,4.8,1.04,.18);for(let st=0;st<=4;st++)_(Jt,R,-2.34+st*1.17,1.86,H*1.6,.13,1.69,.16);_(Jt,z,0,1.05,H*1.6,4.9,.1,.29);for(let st of[-1,1])_(Jt,B,H*2.33,.53,st*1.18,.15,1.03,.94),_(Jt,R,H*2.33,1.37,st*.77,.17,2.71,.16),g(Jt,z,H*2.46,.51,st*1.17,.4,.11,.4,0,0,ss/2);_(Jt,N,0,.45,H*1.22,4.45,.12,.53)}for(let{type:H,color:st,items:ft}of y.values()){let Pt=new ks(M[H],x.get(st),ft.length);ft.forEach((Zt,Z)=>Pt.setMatrixAt(Z,Zt)),Pt.castShadow=Pt.receiveShadow=!0,u.add(Pt)}y.clear();let Ut=b(f,$,_t+.011,1),xt=b(Ut),X=b(xt,0,1.38,0),P=new en(new Tn(1,32),new be({color:4397358,transparent:!0,opacity:.24,depthWrite:!1}));P.rotation.x=-ss/2,P.scale.set(.32,.23,1),P.position.set(0,-.006,.015),Ut.add(P);let J=16101252,tt=4596258,Mt=14101789,Q=[],yt=[];w(xt,V,0,.92,0,.48,.56,.38),g(xt,F,0,.81,0,.5,.44,.4),T(xt,F,0,.846,0,.72,.64,.61),w(xt,F,0,.65,0,.622,.26,.51);for(let H of[-1,1]){let st=b(xt,H*.139,.615,0);g(st,J,0,-.24,0,.133,.48,.133),g(st,V,0,-.416,0,.15,.187,.15),w(st,N,0,-.525,.042,.18,.18,.293),Q.push(st);let ft=b(xt,.25*H,1,0);w(ft,V,0,-.084,0,.177,.224,.185),g(ft,J,0,-.26,0,.114,.27,.114),w(ft,J,0,-.394,0,.132,.154,.127),yt.push(ft),w(X,J,H*.345,-.02,0,.12,.165,.12),w(X,O,H*.129,-.033,.307,.071,.106,.031),w(X,V,H*.129+.012,-.006,.325,.026,.03,.012),w(X,15958632,H*.2,-.105,.251,.117,.059,.03,0,H*.7)}w(X,J,0,0,0,.714,.668,.68),w(X,J,0,-.078,.338,.062,.058,.052);for(let H of[-1,1])w(X,N,H*.023,-.144,.306,.058,.013,.013,0,0,H*.27);w(X,tt,0,.11,-.072,.825,.704,.772),w(X,5910056,-.154,.23,.208,.536,.218,.251,.26,-.1,.3);for(let H=0;H<13;H++){let st=-2.2+H*4.4/12;w(X,H%3===0?5711910:tt,Math.sin(st)*.31,-.008,-.305*Math.cos(st),.229,.64,.19,-.15,0,-.17*Math.sin(st))}g(xt,Mt,0,1.125,0,.496,.121,.452);let Lt=[0,1].map(H=>{let st=b(xt,.1*H,1.11,-.19);return w(st,Mt,0,-.02,-.34,.145,.069,.76),st});_(xt,14516761,.221,.685,-.17,.322,.264,.174,0,.24,-.12),_(xt,N,.225,.735,-.173,.33,.018,.2,0,.24,-.12),_(xt,N,.04,.938,-.194,.045,.61,.031,0,0,.647),_(xt,z,.225,.714,-.28,.079,.086,.032),Ut.rotation.y=ss;let G=t?.35:.04,Wt=.19,Nt=null,I=0,C=0,K=-1,rt=!1,dt=!1,Yt=new Set(["arrowleft","arrowright","arrowup","arrowdown","a","d","w","s","q","e"]),$t=new W,Tt=document.getElementById("lookHint"),Rt=matchMedia("(prefers-reduced-motion: reduce)").matches,Xt="WASD to walk \xB7 Q/E or drag to turn";n.onpointerdown=H=>{n.setPointerCapture(H.pointerId),Nt=[H.clientX,H.clientY]},n.onpointermove=H=>{Nt&&(G-=(H.clientX-Nt[0])*5/n.clientWidth,Wt=$f(Wt+(H.clientY-Nt[1])*3/n.clientHeight,-.09,.76),Nt=[H.clientX,H.clientY])},n.onlostpointercapture=()=>{Nt=null};let le={key:H=>Yt.has(H),get riding(){return K>=0},ride(){K=0,G=0,Wt=.19,Ut.visible=!1},update(H,st){if(dt)return;I+=H,ut.material.uniforms.t.value=Rt?0:I,Y.forEach(({gull:Ot,wings:vt},Dt)=>{let Ft=Dt*.36+(Rt?0:I*.103);Ot.position.set(14+29*Math.sin(Ft),4+Dt*.71+Math.sin(Ft*4),-32+7*Math.cos(Ft+Dt)),Ot.rotation.y=Math.atan2(7*Math.sin(Ft+Dt),29*Math.cos(Ft)),vt.forEach((Ct,Kt)=>Ct.rotation.z=(Kt?1:-1)*(.24+.25*Math.cos(Ft*38)))});let ft=(Ot,vt)=>Number(st.has(Ot))-Number(st.has(vt));G+=ft("q","e")*H*1.85;let Pt=Ut.position,Zt=Math.cos(G),Z=Math.sin(G);if(K<0){let Ot=ft("d","a")+ft("arrowright","arrowleft"),vt=ft("s","w")+ft("arrowdown","arrowup"),Dt=Math.max(1,Math.hypot(Ot,vt)),Ft=(Zt*Ot+Z*vt)/Dt,Ct=(Zt*vt-Z*Ot)/Dt,Kt=$f(Pt.x+H*Ft*3.65,$-6.96,$+4.8),te=$f(Pt.z+H*Ct*3.65,-3.17,4.34),ge=Math.hypot(Kt-Pt.x,te-Pt.z);if(ge>1e-4){let ce=Math.atan2(Ft,Ct)-Ut.rotation.y;Ut.rotation.y+=Math.atan2(Math.sin(ce),Math.cos(ce))*Math.min(1,H*15);let Ce=Math.floor(C/ss);C+=ge*4.16,Math.floor(C/ss)!==Ce&&i(),Pt.set(Kt,_t+.011,te)}let Te=ge>1e-4?1:0;for(let ce=0;ce<2;ce++)Q[ce].rotation.x=Te*Math.sin(C+ce*ss)*.55,yt[ce].rotation.x=-Q[ce].rotation.x*.77,Lt[ce].rotation.x=-.32+.14*ce+.19*Te+(Rt?0:.092*Math.sin(I*4+ce)),Lt[ce].rotation.y=.43-.21*ce+(Rt?0:.13*Math.sin(I*3));xt.position.y=Math.abs(Math.sin(C))*.055*Te+(Rt?0:.009*Math.sin(I*2.6));let Mn=Math.hypot(Kt-$+5.14,te+2.1)<1.35;Mn!==rt&&(Mn&&s(),Tt.textContent=Mn?"The bell carries all the way across Mirella Bay.":Xt,rt=Mn);let q=Math.cos(Wt),bt=5.15;!t&&Z>.01&&(bt=Math.min(bt,($+5.25-Kt)/(q*Z))),t&&Z<-.01&&(bt=Math.min(bt,($-7.74-Kt)/(q*Z))),Wt>.1&&(bt=Math.min(bt,2.57/Math.sin(Wt))),Zt>.01&&(bt=Math.min(bt,(5.8-te)/(q*Zt))),bt=Math.max(bt,.39);let Bt=1.16+Math.max(0,2.2-bt)*.22;$t.set(Kt,Pt.y+Bt,te),a.position.set(Kt+Z*q*bt,Pt.y+Bt+Math.sin(Wt)*bt,te+Zt*q*bt),Ut.visible=bt>1.1}else{K+=H;let Ot=$f(K/7,0,1),vt=Ot*Ot*(3-2*Ot),Dt=(t?1-vt:vt)*26;if(Jt.position.set(8+Dt,Dt*.305,0),a.position.set(Jt.position.x+.585,Jt.position.y+1.86,.02),$t.set(a.position.x-Z,a.position.y-Math.sin(Wt),a.position.z-Zt),Ot===1){e();return}}a.lookAt($t),nt.position.copy(a.position),c.position.set(a.position.x+25,24+_t,10),c.target.position.set(a.position.x,_t,0),r.render(o,a)},stop(){dt=!0;for(let H of Object.values(M))H.dispose();for(let H of x.values())H.dispose();for(let H of[nt,ut])H.geometry.dispose(),H.material.dispose();u.children.forEach(H=>H.dispose()),P.geometry.dispose(),P.material.dispose(),c.dispose(),r.dispose(),r.forceContextLoss()}};return le.update(0,new Set),le}return e2(wv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
