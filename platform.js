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
var Platform=(()=>{var Ef=Object.defineProperty;var W1=Object.getOwnPropertyDescriptor;var X1=Object.getOwnPropertyNames;var Y1=Object.prototype.hasOwnProperty;var q1=(n,t)=>{for(var e in t)Ef(n,e,{get:t[e],enumerable:!0})},Z1=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of X1(t))!Y1.call(n,s)&&s!==e&&Ef(n,s,{get:()=>t[s],enumerable:!(i=W1(t,s))||i.enumerable});return n};var J1=n=>Z1(Ef({},"__esModule",{value:!0}),n);var lv={};q1(lv,{create:()=>cv,loadArt:()=>bd,loggia:()=>Z0,musician:()=>_f,town:()=>U1});var lp=0,du=1,hp=2;var ts=1,fp=2,Wo=3,mi=0,Gn=1,Le=2,Ss=0,Xs=1,bs=2,pu=3,mu=4,up=5;var mr=100,dp=101,pp=102,mp=103,gp=104,xp=200,_p=201,yp=202,vp=203,ul=204,dl=205,Mp=206,Sp=207,bp=208,wp=209,Tp=210,Ap=211,Ep=212,Cp=213,Rp=214,pl=0,ml=1,gl=2,Vr=3,xl=4,_l=5,yl=6,vl=7,nc=0,Pp=1,Ip=2,es=0,gu=1,xu=2,_u=3,yu=4,vu=5,Mu=6,Su=7;var bu=300,Mr=301,Yr=302,ql=303,Zl=304,ic=306,Ri=1e3,ms=1001,qn=1002,Un=1003,Lp=1004;var sc=1005;var Pn=1006,Jl=1007;var Sr=1008;var ci=1009,wu=1010,Tu=1011,Xo=1012,$l=1013,ns=1014,Li=1015,ws=1016,Kl=1017,jl=1018,Yo=1020,Au=35902,Eu=35899,Cu=1021,Ru=1022,Di=1023,_s=1026,br=1027,Ql=1028,th=1029,wr=1030,eh=1031;var nh=1033,rc=33776,oc=33777,ac=33778,cc=33779,ih=35840,sh=35841,rh=35842,oh=35843,ah=36196,ch=37492,lh=37496,hh=37488,fh=37489,lc=37490,uh=37491,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,_h=37813,yh=37814,vh=37815,Mh=37816,Sh=37817,bh=37818,wh=37819,Th=37820,Ah=37821,Eh=36492,Ch=36494,Rh=36495,Ph=36283,Ih=36284,hc=36285,Lh=36286;var Aa=2300,Ml=2301,fl=2302,tu=2303,eu=2400,nu=2401,iu=2402;var Dp=3200;var qo=0,Np=1,Zs="",$e="srgb",Ea="srgb-linear",Ca="linear",ze="srgb";var kr=7680;var su=519,Up=512,Fp=513,Op=514,Dh=515,Bp=516,zp=517,Nh=518,kp=519,Sl=35044;var Pu="300 es",Zi=2e3,Ro=2001;function $1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function K1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){let n=Ra("canvas");return n.style.display="block",n}var Pd={},Po=null;function Pa(...n){let t="THREE."+n.shift();Po?Po("log",t,...n):console.log(t,...n)}function Vp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ue(...n){n=Vp(n);let t="THREE."+n.shift();if(Po)Po("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=Vp(n);let t="THREE."+n.shift();if(Po)Po("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Gr(...n){let t=n.join(" ");t in Pd||(Pd[t]=!0,ue(...n))}function Hp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Wp={[pl]:ml,[gl]:yl,[xl]:vl,[Vr]:_l,[ml]:pl,[yl]:gl,[vl]:xl,[_l]:Vr},ys=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=1234567,Sa=Math.PI/180,Io=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[e&63|128]+Xn[e>>8&255]+"-"+Xn[e>>16&255]+Xn[e>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function Iu(n,t){return(n%t+t)%t}function j1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Q1(n,t,e){return n!==t?(e-n)/(t-n):0}function ba(n,t,e){return(1-e)*n+e*t}function tm(n,t,e,i){return ba(n,t,1-Math.exp(-e*i))}function em(n,t=1){return t-Math.abs(Iu(n,t*2)-t)}function nm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function im(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function sm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function rm(n,t){return n+Math.random()*(t-n)}function om(n){return n*(.5-Math.random())}function am(n){n!==void 0&&(Id=n);let t=Id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cm(n){return n*Sa}function lm(n){return n*Io}function hm(n){return(n&n-1)===0&&n!==0}function fm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function um(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),l=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*f,c*d,a*h);break;case"YZY":n.set(c*d,a*u,c*f,a*h);break;case"ZXZ":n.set(c*f,c*d,a*u,a*h);break;case"XZX":n.set(a*u,c*p,c*l,a*h);break;case"YXY":n.set(c*l,a*u,c*p,a*h);break;case"ZYZ":n.set(c*p,c*l,a*u,a*h);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ni={DEG2RAD:Sa,RAD2DEG:Io,generateUUID:xs,clamp:Ae,euclideanModulo:Iu,mapLinear:j1,inverseLerp:Q1,lerp:ba,damp:tm,pingpong:em,smoothstep:nm,smootherstep:im,randInt:sm,randFloat:rm,randFloatSpread:om,seededRandom:am,degToRad:cm,radToDeg:lm,isPowerOfTwo:hm,ceilPowerOfTwo:fm,floorPowerOfTwo:um,setQuaternionFromProperEuler:dm,normalize:Ge,denormalize:qi},Tt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],h=i[s+1],u=i[s+2],f=i[s+3],d=r[o+0],l=r[o+1],p=r[o+2],b=r[o+3];if(f!==b||c!==d||h!==l||u!==p){let m=c*d+h*l+u*p+f*b;m<0&&(d=-d,l=-l,p=-p,b=-b,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);x=Math.sin(x*y)/_,a=Math.sin(a*y)/_,c=c*x+d*a,h=h*x+l*a,u=u*x+p*a,f=f*x+b*a}else{c=c*x+d*a,h=h*x+l*a,u=u*x+p*a,f=f*x+b*a;let y=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=y,h*=y,u*=y,f*=y}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o],d=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+u*f+c*l-h*d,t[e+1]=c*p+u*d+h*f-a*l,t[e+2]=h*p+u*l+a*d-c*f,t[e+3]=u*p-a*f-c*d-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(i/2),u=a(s/2),f=a(r/2),d=c(i/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"YXZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"ZXY":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"ZYX":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"YZX":this._x=d*u*f+h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f-d*l*p;break;case"XZY":this._x=d*u*f-h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f+d*l*p;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],u=e[6],f=e[10],d=i+a+f;if(d>0){let l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(u-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(i>a&&i>f){let l=2*Math.sqrt(1+i-a-f);this._w=(u-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>f){let l=2*Math.sqrt(1+a-i-f);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+u)/l}else{let l=2*Math.sqrt(1+f-i-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+u)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,u=e._w;return this._x=i*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-i*h,this._z=r*u+o*h+i*c-s*a,this._w=o*u-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let h=Math.acos(a),u=Math.sin(h);c=Math.sin(c*h)/u,e=Math.sin(e*h)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*h+o*f-a*u,this.y=i+c*u+a*h-r*f,this.z=s+c*f+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cf.copy(this).projectOnVector(t),this.sub(Cf)}reflect(t){return this.sub(Cf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cf=new G,Ld=new Pi,pe=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h)}set(t,e,i,s,r,o,a,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],u=i[4],f=i[7],d=i[2],l=i[5],p=i[8],b=s[0],m=s[3],x=s[6],y=s[1],_=s[4],v=s[7],w=s[2],M=s[5],S=s[8];return r[0]=o*b+a*y+c*w,r[3]=o*m+a*_+c*M,r[6]=o*x+a*v+c*S,r[1]=h*b+u*y+f*w,r[4]=h*m+u*_+f*M,r[7]=h*x+u*v+f*S,r[2]=d*b+l*y+p*w,r[5]=d*m+l*_+p*M,r[8]=d*x+l*v+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-i*r*u+i*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=u*o-a*h,d=a*c-u*r,l=h*r-o*c,p=e*f+i*d+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=f*b,t[1]=(s*h-u*i)*b,t[2]=(a*i-s*o)*b,t[3]=d*b,t[4]=(u*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=l*b,t[7]=(i*c-h*e)*b,t[8]=(o*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rf.makeScale(t,e)),this}rotate(t){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rf.makeRotation(-t)),this}translate(t,e){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rf=new pe,Dd=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let n={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=Co(s.r),s.g=Co(s.g),s.b=Co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zs?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ea]:{primaries:t,whitePoint:i,transfer:Ca,toXYZ:Dd,fromXYZ:Nd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:Dd,fromXYZ:Nd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var Re=pm();function Ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ho,bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ho===void 0&&(ho=Ra("canvas")),ho.width=t.width,ho.height=t.height;let s=ho.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ho}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ra("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ws(e[i]/255)*255):e[i]=Ws(e[i]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mm=0,Lo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pf(s[o].image)):r.push(Pf(s[o]))}else r=Pf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var gm=0,If=new G,In=class n extends ys{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ms,s=ms,r=Pn,o=Sr,a=Di,c=ci,h=n.DEFAULT_ANISOTROPY,u=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=xs(),this.name="",this.source=new Lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(If).x}get height(){return this.source.getSize(If).y}get depth(){return this.source.getSize(If).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case qn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case qn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=bu;In.DEFAULT_ANISOTROPY=1;var Ye=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],u=c[4],f=c[8],d=c[1],l=c[5],p=c[9],b=c[2],m=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+b)<.1&&Math.abs(p+m)<.1&&Math.abs(h+l+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(l+1)/2,w=(x+1)/2,M=(u+d)/4,S=(f+b)/4,g=(p+m)/4;return _>v&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=S/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=g/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=S/r,s=g/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-b)*(f-b)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-b)/y,this.z=(d-u)/y,this.w=Math.acos((h+l+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends ys{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new In(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ia=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Me=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,h,u,f,d,l,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h,u,f,d,l,p,b,m)}set(t,e,i,s,r,o,a,c,h,u,f,d,l,p,b,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=h,x[6]=u,x[10]=f,x[14]=d,x[3]=l,x[7]=p,x[11]=b,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/fo.setFromMatrixColumn(t,0).length(),r=1/fo.setFromMatrixColumn(t,1).length(),o=1/fo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,l=o*f,p=a*u,b=a*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=l+p*h,e[5]=d-b*h,e[9]=-a*c,e[2]=b-d*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,l=c*f,p=h*u,b=h*f;e[0]=d+b*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=l*a-p,e[6]=b+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,l=c*f,p=h*u,b=h*f;e[0]=d-b*a,e[4]=-o*f,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*u,e[9]=b-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,l=o*f,p=a*u,b=a*f;e[0]=c*u,e[4]=p*h-l,e[8]=d*h+b,e[1]=c*f,e[5]=b*h+d,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,l=o*h,p=a*c,b=a*h;e[0]=c*u,e[4]=b-d*f,e[8]=p*f+l,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=l*f+p,e[10]=d-b*f}else if(t.order==="XZY"){let d=o*c,l=o*h,p=a*c,b=a*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=d*f+b,e[5]=o*u,e[9]=l*f-p,e[2]=p*f-l,e[6]=a*u,e[10]=b*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xm,t,_m)}lookAt(t,e,i){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),lr.crossVectors(i,di),lr.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),lr.crossVectors(i,di)),lr.normalize(),zc.crossVectors(di,lr),s[0]=lr.x,s[4]=zc.x,s[8]=di.x,s[1]=lr.y,s[5]=zc.y,s[9]=di.y,s[2]=lr.z,s[6]=zc.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],u=i[1],f=i[5],d=i[9],l=i[13],p=i[2],b=i[6],m=i[10],x=i[14],y=i[3],_=i[7],v=i[11],w=i[15],M=s[0],S=s[4],g=s[8],T=s[12],A=s[1],C=s[5],R=s[9],N=s[13],O=s[2],F=s[6],V=s[10],B=s[14],X=s[3],rt=s[7],ft=s[11],ct=s[15];return r[0]=o*M+a*A+c*O+h*X,r[4]=o*S+a*C+c*F+h*rt,r[8]=o*g+a*R+c*V+h*ft,r[12]=o*T+a*N+c*B+h*ct,r[1]=u*M+f*A+d*O+l*X,r[5]=u*S+f*C+d*F+l*rt,r[9]=u*g+f*R+d*V+l*ft,r[13]=u*T+f*N+d*B+l*ct,r[2]=p*M+b*A+m*O+x*X,r[6]=p*S+b*C+m*F+x*rt,r[10]=p*g+b*R+m*V+x*ft,r[14]=p*T+b*N+m*B+x*ct,r[3]=y*M+_*A+v*O+w*X,r[7]=y*S+_*C+v*F+w*rt,r[11]=y*g+_*R+v*V+w*ft,r[15]=y*T+_*N+v*B+w*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],u=t[2],f=t[6],d=t[10],l=t[14],p=t[3],b=t[7],m=t[11],x=t[15],y=c*l-h*d,_=a*l-h*f,v=a*d-c*f,w=o*l-h*u,M=o*d-c*u,S=o*f-a*u;return e*(b*y-m*_+x*v)-i*(p*y-m*w+x*M)+s*(p*_-b*w+x*S)-r*(p*v-b*M+m*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],h=t[6],u=t[10];return e*(o*u-a*h)-i*(r*u-a*c)+s*(r*h-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=t[9],d=t[10],l=t[11],p=t[12],b=t[13],m=t[14],x=t[15],y=e*a-i*o,_=e*c-s*o,v=e*h-r*o,w=i*c-s*a,M=i*h-r*a,S=s*h-r*c,g=u*b-f*p,T=u*m-d*p,A=u*x-l*p,C=f*m-d*b,R=f*x-l*b,N=d*x-l*m,O=y*N-_*R+v*C+w*A-M*T+S*g;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=(a*N-c*R+h*C)*F,t[1]=(s*R-i*N-r*C)*F,t[2]=(b*S-m*M+x*w)*F,t[3]=(d*M-f*S-l*w)*F,t[4]=(c*A-o*N-h*T)*F,t[5]=(e*N-s*A+r*T)*F,t[6]=(m*v-p*S-x*_)*F,t[7]=(u*S-d*v+l*_)*F,t[8]=(o*R-a*A+h*g)*F,t[9]=(i*A-e*R-r*g)*F,t[10]=(p*M-b*v+x*y)*F,t[11]=(f*v-u*M-l*y)*F,t[12]=(a*T-o*C-c*g)*F,t[13]=(e*C-i*T+s*g)*F,t[14]=(b*_-p*w-m*y)*F,t[15]=(u*w-f*_+d*y)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+i,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,u=o+o,f=a+a,d=r*h,l=r*u,p=r*f,b=o*u,m=o*f,x=a*f,y=c*h,_=c*u,v=c*f,w=i.x,M=i.y,S=i.z;return s[0]=(1-(b+x))*w,s[1]=(l+v)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(l-v)*M,s[5]=(1-(d+x))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(p+_)*S,s[9]=(m-y)*S,s[10]=(1-(d+b))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=fo.set(s[0],s[1],s[2]).length(),a=fo.set(s[4],s[5],s[6]).length(),c=fo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wi.copy(this);let h=1/o,u=1/a,f=1/c;return Wi.elements[0]*=h,Wi.elements[1]*=h,Wi.elements[2]*=h,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=f,Wi.elements[9]*=f,Wi.elements[10]*=f,e.setFromRotationMatrix(Wi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Zi,c=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),l=(i+s)/(i-s),p,b;if(c)p=r/(o-r),b=o*r/(o-r);else if(a===Zi)p=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Ro)p=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=l,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Zi,c=!1){let h=this.elements,u=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),l=-(i+s)/(i-s),p,b;if(c)p=1/(o-r),b=o/(o-r);else if(a===Zi)p=-2/(o-r),b=-(o+r)/(o-r);else if(a===Ro)p=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=l,h[2]=0,h[6]=0,h[10]=p,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fo=new G,Wi=new Me,xm=new G(0,0,0),_m=new G(1,1,1),lr=new G,zc=new G,di=new G,Ud=new Me,Fd=new Pi,Ji=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],f=s[2],d=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,l),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ud.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ud,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ym=0,Od=new G,uo=new Pi,Bs=new Me,kc=new G,ua=new G,vm=new G,Mm=new Pi,Bd=new G(1,0,0),zd=new G(0,1,0),kd=new G(0,0,1),Gd={type:"added"},Sm={type:"removed"},po={type:"childadded",child:null},Lf={type:"childremoved",child:null},xn=class n extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new Ji,i=new Pi,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new pe}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return uo.setFromAxisAngle(t,e),this.quaternion.multiply(uo),this}rotateOnWorldAxis(t,e){return uo.setFromAxisAngle(t,e),this.quaternion.premultiply(uo),this}rotateX(t){return this.rotateOnAxis(Bd,t)}rotateY(t){return this.rotateOnAxis(zd,t)}rotateZ(t){return this.rotateOnAxis(kd,t)}translateOnAxis(t,e){return Od.copy(t).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bd,t)}translateY(t){return this.translateOnAxis(zd,t)}translateZ(t){return this.translateOnAxis(kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?kc.copy(t):kc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bs.lookAt(ua,kc,this.up):Bs.lookAt(kc,ua,this.up),this.quaternion.setFromRotationMatrix(Bs),s&&(Bs.extractRotation(s.matrixWorld),uo.setFromRotationMatrix(Bs),this.quaternion.premultiply(uo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gd),po.child=t,this.dispatchEvent(po),po.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),Lf.child=t,this.dispatchEvent(Lf),Lf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gd),po.child=t,this.dispatchEvent(po),po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),l.length>0&&(i.animations=l),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};xn.DEFAULT_UP=new G(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,i),x=this._getHandJoint(h,b);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),l=.02,p=.005;h.inputState.pinching&&d>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},Gc={h:0,s:0,l:0};function Df(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=Iu(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Df(o,r,t+1/3),this.g=Df(o,r,t),this.b=Df(o,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=Xp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}copyLinearToSRGB(t){return this.r=Co(t.r),this.g=Co(t.g),this.b=Co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Re.workingToColorSpace(Yn.copy(this),t),Math.round(Ae(Yn.r*255,0,255))*65536+Math.round(Ae(Yn.g*255,0,255))*256+Math.round(Ae(Yn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(Yn.copy(this),e);let i=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=$e){Re.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,i=Yn.g,s=Yn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hr),this.setHSL(hr.h+t,hr.s+e,hr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hr),t.getHSL(Gc);let i=ba(hr.h,Gc.h,e),s=ba(hr.s,Gc.s,e),r=ba(hr.l,Gc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Kt;Kt.NAMES=Xp;var La=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Da=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$i=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new G,zs=new G,Nf=new G,ks=new G,mo=new G,go=new G,Vd=new G,Uf=new G,Ff=new G,Of=new G,Bf=new Ye,zf=new Ye,kf=new Ye,Hs=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xi.subVectors(t,e),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xi.subVectors(s,e),zs.subVectors(i,e),Nf.subVectors(t,e);let o=Xi.dot(Xi),a=Xi.dot(zs),c=Xi.dot(Nf),h=zs.dot(zs),u=zs.dot(Nf),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,l=(h*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-l-p,p,l)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ks)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ks.x),c.addScaledVector(o,ks.y),c.addScaledVector(a,ks.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Bf.setScalar(0),zf.setScalar(0),kf.setScalar(0),Bf.fromBufferAttribute(t,e),zf.fromBufferAttribute(t,i),kf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bf,r.x),o.addScaledVector(zf,r.y),o.addScaledVector(kf,r.z),o}static isFrontFacing(t,e,i,s){return Xi.subVectors(i,e),zs.subVectors(t,e),Xi.cross(zs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),Xi.cross(zs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;mo.subVectors(s,i),go.subVectors(r,i),Uf.subVectors(t,i);let c=mo.dot(Uf),h=go.dot(Uf);if(c<=0&&h<=0)return e.copy(i);Ff.subVectors(t,s);let u=mo.dot(Ff),f=go.dot(Ff);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(mo,o);Of.subVectors(t,r);let l=mo.dot(Of),p=go.dot(Of);if(p>=0&&l<=p)return e.copy(r);let b=l*h-c*p;if(b<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(go,a);let m=u*p-l*f;if(m<=0&&f-u>=0&&l-p>=0)return Vd.subVectors(r,s),a=(f-u)/(f-u+(l-p)),e.copy(s).addScaledVector(Vd,a);let x=1/(m+b+d);return o=b*x,a=d*x,e.copy(i).addScaledVector(mo,o).addScaledVector(go,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vs=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yi):Yi.fromBufferAttribute(r,o),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vc.copy(i.boundingBox)),Vc.applyMatrix4(t.matrixWorld),this.union(Vc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(da),Hc.subVectors(this.max,da),xo.subVectors(t.a,da),_o.subVectors(t.b,da),yo.subVectors(t.c,da),fr.subVectors(_o,xo),ur.subVectors(yo,_o),Fr.subVectors(xo,yo);let e=[0,-fr.z,fr.y,0,-ur.z,ur.y,0,-Fr.z,Fr.y,fr.z,0,-fr.x,ur.z,0,-ur.x,Fr.z,0,-Fr.x,-fr.y,fr.x,0,-ur.y,ur.x,0,-Fr.y,Fr.x,0];return!Gf(e,xo,_o,yo,Hc)||(e=[1,0,0,0,1,0,0,0,1],!Gf(e,xo,_o,yo,Hc))?!1:(Wc.crossVectors(fr,ur),e=[Wc.x,Wc.y,Wc.z],Gf(e,xo,_o,yo,Hc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gs=[new G,new G,new G,new G,new G,new G,new G,new G],Yi=new G,Vc=new vs,xo=new G,_o=new G,yo=new G,fr=new G,ur=new G,Fr=new G,da=new G,Hc=new G,Wc=new G,Or=new G;function Gf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Or.fromArray(n,r);let a=s.x*Math.abs(Or.x)+s.y*Math.abs(Or.y)+s.z*Math.abs(Or.z),c=t.dot(Or),h=e.dot(Or),u=i.dot(Or);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var bn=new G,Xc=new Tt,wm=0,gn=class extends ys{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Sl,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xc.fromBufferAttribute(this,e),Xc.applyMatrix3(t),this.setXY(e,Xc.x,Xc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var Na=class extends gn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ua=class extends gn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends gn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tm=new vs,pa=new G,Vf=new G,gr=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let e=pa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(Vf)),this.expandByPoint(pa.copy(t.center).sub(Vf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Am=0,Ei=new Me,Hf=new xn,vo=new G,pi=new vs,ma=new vs,Nn=new G,Ke=class n extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($1(t)?Ua:Na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,i){return Ei.makeTranslation(t,e,i),this.applyMatrix4(Ei),this}scale(t,e,i){return Ei.makeScale(t,e,i),this.applyMatrix4(Ei),this}lookAt(t){return Hf.lookAt(t),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ma.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(pi.min,ma.min),pi.expandByPoint(Nn),Nn.addVectors(pi.max,ma.max),pi.expandByPoint(Nn)):(pi.expandByPoint(ma.min),pi.expandByPoint(ma.max))}pi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Nn.fromBufferAttribute(a,h),c&&(vo.fromBufferAttribute(t,h),Nn.add(vo)),s=Math.max(s,i.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let g=0;g<i.count;g++)a[g]=new G,c[g]=new G;let h=new G,u=new G,f=new G,d=new Tt,l=new Tt,p=new Tt,b=new G,m=new G;function x(g,T,A){h.fromBufferAttribute(i,g),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),d.fromBufferAttribute(r,g),l.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),u.sub(h),f.sub(h),l.sub(d),p.sub(d);let C=1/(l.x*p.y-p.x*l.y);isFinite(C)&&(b.copy(u).multiplyScalar(p.y).addScaledVector(f,-l.y).multiplyScalar(C),m.copy(f).multiplyScalar(l.x).addScaledVector(u,-p.x).multiplyScalar(C),a[g].add(b),a[T].add(b),a[A].add(b),c[g].add(m),c[T].add(m),c[A].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let g=0,T=y.length;g<T;++g){let A=y[g],C=A.start,R=A.count;for(let N=C,O=C+R;N<O;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new G,v=new G,w=new G,M=new G;function S(g){w.fromBufferAttribute(s,g),M.copy(w);let T=a[g];_.copy(T),_.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(M,T);let C=v.dot(c[g])<0?-1:1;o.setXYZW(g,_.x,_.y,_.z,C)}for(let g=0,T=y.length;g<T;++g){let A=y[g],C=A.start,R=A.count;for(let N=C,O=C+R;N<O;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,l=i.count;d<l;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,h=new G,u=new G,f=new G;if(t)for(let d=0,l=t.count;d<l;d+=3){let p=t.getX(d+0),b=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,m),a.add(u),c.add(u),h.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,l=e.count;d<l;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Nn.fromBufferAttribute(t,e),Nn.normalize(),t.setXYZ(e,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(a,c){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(c.length*u),l=0,p=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?l=c[b]*a.data.stride+a.offset:l=c[b]*u;for(let x=0;x<u;x++)d[p++]=h[l++]}return new gn(d,u,f)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],l=t(d,i);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let l=h[f];u.push(l.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,l=f.length;d<l;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sl,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$n=new G,Uo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=qi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Em=0,Ki=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=Xs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=dl,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ul&&(i.blendSrc=this.blendSrc),this.blendDst!==dl&&(i.blendDst=this.blendDst),this.blendEquation!==mr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ys=class extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mo,ga=new G,So=new G,bo=new G,wo=new Tt,xa=new Tt,Yp=new Me,Yc=new G,_a=new G,qc=new G,Hd=new Tt,Wf=new Tt,Wd=new Tt,xr=class extends xn{constructor(t=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",Mo===void 0){Mo=new Ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fa(e,5);Mo.setIndex([0,1,2,0,2,3]),Mo.setAttribute("position",new Uo(i,3,0,!1)),Mo.setAttribute("uv",new Uo(i,2,3,!1))}this.geometry=Mo,this.material=t,this.center=new Tt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),So.setFromMatrixScale(this.matrixWorld),Yp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&So.multiplyScalar(-bo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Zc(Yc.set(-.5,-.5,0),bo,o,So,s,r),Zc(_a.set(.5,-.5,0),bo,o,So,s,r),Zc(qc.set(.5,.5,0),bo,o,So,s,r),Hd.set(0,0),Wf.set(1,0),Wd.set(1,1);let a=t.ray.intersectTriangle(Yc,_a,qc,!1,ga);if(a===null&&(Zc(_a.set(-.5,.5,0),bo,o,So,s,r),Wf.set(0,1),a=t.ray.intersectTriangle(Yc,qc,_a,!1,ga),a===null))return;let c=t.ray.origin.distanceTo(ga);c<t.near||c>t.far||e.push({distance:c,point:ga.clone(),uv:Hs.getInterpolation(ga,Yc,_a,qc,Hd,Wf,Wd,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Zc(n,t,e,i,s,r){wo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(xa.x=r*wo.x-s*wo.y,xa.y=s*wo.x+r*wo.y):xa.copy(wo),n.copy(t),n.x+=xa.x,n.y+=xa.y,n.applyMatrix4(Yp)}var Vs=new G,Xf=new G,Jc=new G,dr=new G,Yf=new G,$c=new G,qf=new G,Oa=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vs.copy(this.origin).addScaledVector(this.direction,e),Vs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Xf.copy(t).add(e).multiplyScalar(.5),Jc.copy(e).sub(t).normalize(),dr.copy(this.origin).sub(Xf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Jc),a=dr.dot(this.direction),c=-dr.dot(Jc),h=dr.lengthSq(),u=Math.abs(1-o*o),f,d,l,p;if(u>0)if(f=o*c-a,d=o*a-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let b=1/u;f*=b,d*=b,l=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d=-r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),l=d*(d+2*c)+h):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xf).addScaledVector(Jc,d),l}intersectSphere(t,e){Vs.subVectors(t.center,this.origin);let i=Vs.dot(this.direction),s=Vs.dot(Vs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vs)!==null}intersectTriangle(t,e,i,s,r){Yf.subVectors(e,t),$c.subVectors(i,t),qf.crossVectors(Yf,$c);let o=this.direction.dot(qf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;dr.subVectors(this.origin,t);let c=a*this.direction.dot($c.crossVectors(dr,$c));if(c<0)return null;let h=a*this.direction.dot(Yf.cross(dr));if(h<0||c+h>o)return null;let u=-a*dr.dot(qf);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xd=new Me,Br=new Oa,Kc=new gr,Yd=new G,jc=new G,Qc=new G,tl=new G,Zf=new G,el=new G,qd=new G,nl=new G,Qe=class extends xn{constructor(t=new Ke,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){el.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],f=r[c];u!==0&&(Zf.fromBufferAttribute(f,t),o?el.addScaledVector(Zf,u):el.addScaledVector(Zf.sub(e),u))}e.add(el)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kc.copy(i.boundingSphere),Kc.applyMatrix4(r),Br.copy(t.ray).recast(t.near),!(Kc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Kc,Yd)===null||Br.origin.distanceToSquared(Yd)>(t.far-t.near)**2))&&(Xd.copy(r).invert(),Br.copy(t.ray).applyMatrix4(Xd),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Br)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,b=d.length;p<b;p++){let m=d[p],x=o[m.materialIndex],y=Math.max(m.start,l.start),_=Math.min(a.count,Math.min(m.start+m.count,l.start+l.count));for(let v=y,w=_;v<w;v+=3){let M=a.getX(v),S=a.getX(v+1),g=a.getX(v+2);s=il(this,x,t,i,h,u,f,M,S,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),b=Math.min(a.count,l.start+l.count);for(let m=p,x=b;m<x;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=il(this,o,t,i,h,u,f,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,b=d.length;p<b;p++){let m=d[p],x=o[m.materialIndex],y=Math.max(m.start,l.start),_=Math.min(c.count,Math.min(m.start+m.count,l.start+l.count));for(let v=y,w=_;v<w;v+=3){let M=v,S=v+1,g=v+2;s=il(this,x,t,i,h,u,f,M,S,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),b=Math.min(c.count,l.start+l.count);for(let m=p,x=b;m<x;m+=3){let y=m,_=m+1,v=m+2;s=il(this,o,t,i,h,u,f,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cm(n,t,e,i,s,r,o,a){let c;if(t.side===Gn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===mi,a),c===null)return null;nl.copy(a),nl.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(nl);return h<e.near||h>e.far?null:{distance:h,point:nl.clone(),object:n}}function il(n,t,e,i,s,r,o,a,c,h){n.getVertexPosition(a,jc),n.getVertexPosition(c,Qc),n.getVertexPosition(h,tl);let u=Cm(n,t,e,i,jc,Qc,tl,qd);if(u){let f=new G;Hs.getBarycoord(qd,jc,Qc,tl,f),s&&(u.uv=Hs.getInterpolatedAttribute(s,a,c,h,f,new Tt)),r&&(u.uv1=Hs.getInterpolatedAttribute(r,a,c,h,f,new Tt)),o&&(u.normal=Hs.getInterpolatedAttribute(o,a,c,h,f,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new G,materialIndex:0};Hs.getNormal(jc,Qc,tl,d.normal),u.face=d,u.barycoord=f}return u}var Ba=class extends In{constructor(t=null,e=1,i=1,s,r,o,a,c,h=Un,u=Un,f,d){super(null,o,a,c,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fo=class extends gn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},To=new Me,Zd=new Me,sl=[],Jd=new vs,Rm=new Me,ya=new Qe,va=new gr,Ms=class extends Qe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,To),Jd.copy(t.boundingBox).applyMatrix4(To),this.boundingBox.union(Jd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,To),va.copy(t.boundingSphere).applyMatrix4(To),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,To),Zd.multiplyMatrices(i,To),ya.matrixWorld=Zd,ya.raycast(t,sl);for(let o=0,a=sl.length;o<a;o++){let c=sl[o];c.instanceId=r,c.object=this,e.push(c)}sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ba(new Float32Array(s*this.count),s,this.count,Ql,Li));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jf=new G,Pm=new G,Im=new pe,Ci=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Jf.subVectors(i,e).cross(Pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Jf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Im.getNormalMatrix(t),s=this.coplanarPoint(Jf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zr=new gr,Lm=new Tt(.5,.5),rl=new G,Oo=class{constructor(t=new Ci,e=new Ci,i=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],h=r[3],u=r[4],f=r[5],d=r[6],l=r[7],p=r[8],b=r[9],m=r[10],x=r[11],y=r[12],_=r[13],v=r[14],w=r[15];if(s[0].setComponents(h-o,l-u,x-p,w-y).normalize(),s[1].setComponents(h+o,l+u,x+p,w+y).normalize(),s[2].setComponents(h+a,l+f,x+b,w+_).normalize(),s[3].setComponents(h-a,l-f,x-b,w-_).normalize(),i)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(h-c,l-d,x-m,w-v).normalize();else if(s[4].setComponents(h-c,l-d,x-m,w-v).normalize(),e===Zi)s[5].setComponents(h+c,l+d,x+m,w+v).normalize();else if(e===Ro)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(t){zr.center.set(0,0,0);let e=Lm.distanceTo(t.center);return zr.radius=.7071067811865476+e,zr.applyMatrix4(t.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(rl.x=s.normal.x>0?t.max.x:t.min.x,rl.y=s.normal.y>0?t.max.y:t.min.y,rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var za=class extends In{constructor(t=[],e=Mr,i,s,r,o,a,c,h,u){super(t,e,i,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fn=class extends In{constructor(t,e,i,s,r,o,a,c,h){super(t,e,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qs=class extends In{constructor(t,e,i=ns,s,r,o,a=Un,c=Un,h,u=_s,f=1){if(u!==_s&&u!==br)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Al=class extends qs{constructor(t,e=ns,i=Mr,s,r,o=Un,a=Un,c,h=_s){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,c,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ka=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},we=class n extends Ke{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,l=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(f,2));function p(b,m,x,y,_,v,w,M,S,g,T){let A=v/S,C=w/g,R=v/2,N=w/2,O=M/2,F=S+1,V=g+1,B=0,X=0,rt=new G;for(let ft=0;ft<V;ft++){let ct=ft*C-N;for(let it=0;it<F;it++){let St=it*A-R;rt[b]=St*y,rt[m]=ct*_,rt[x]=O,h.push(rt.x,rt.y,rt.z),rt[b]=0,rt[m]=0,rt[x]=M>0?1:-1,u.push(rt.x,rt.y,rt.z),f.push(it/S),f.push(1-ft/g),B+=1}}for(let ft=0;ft<g;ft++)for(let ct=0;ct<S;ct++){let it=d+ct+F*ft,St=d+ct+F*(ft+1),ee=d+(ct+1)+F*(ft+1),zt=d+(ct+1)+F*ft;c.push(it,St,zt),c.push(St,ee,zt),X+=6}a.addGroup(l,X,T),l+=X,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _n=class n extends Ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new G,u=new Tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let l=i+f/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wt=class n extends Ke{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],l=[],p=0,b=[],m=i/2,x=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(l,2));function y(){let v=new G,w=new G,M=0,S=(e-t)/i;for(let g=0;g<=r;g++){let T=[],A=g/r,C=A*(e-t)+t;for(let R=0;R<=s;R++){let N=R/s,O=N*c+a,F=Math.sin(O),V=Math.cos(O);w.x=C*F,w.y=-A*i+m,w.z=C*V,f.push(w.x,w.y,w.z),v.set(F,S,V).normalize(),d.push(v.x,v.y,v.z),l.push(N,1-A),T.push(p++)}b.push(T)}for(let g=0;g<s;g++)for(let T=0;T<r;T++){let A=b[T][g],C=b[T+1][g],R=b[T+1][g+1],N=b[T][g+1];(t>0||T!==0)&&(u.push(A,C,N),M+=3),(e>0||T!==r-1)&&(u.push(C,R,N),M+=3)}h.addGroup(x,M,0),x+=M}function _(v){let w=p,M=new Tt,S=new G,g=0,T=v===!0?t:e,A=v===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*A,0),d.push(0,A,0),l.push(.5,.5),p++;let C=p;for(let R=0;R<=s;R++){let O=R/s*c+a,F=Math.cos(O),V=Math.sin(O);S.x=T*V,S.y=m*A,S.z=T*F,f.push(S.x,S.y,S.z),d.push(0,A,0),M.x=F*.5+.5,M.y=V*.5*A+.5,l.push(M.x,M.y),p++}for(let R=0;R<s;R++){let N=w+R,O=C+R;v===!0?u.push(O,O+1,N):u.push(O+1,O,N),g+=3}h.addGroup(x,g,v===!0?1:2),x+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zn=class n extends Wt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ga=class n extends Ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),u(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new G,v=new G,w=new G;for(let M=0;M<e.length;M+=3)l(e[M+0],_),l(e[M+1],v),l(e[M+2],w),c(_,v,w,y)}function c(y,_,v,w){let M=w+1,S=[];for(let g=0;g<=M;g++){S[g]=[];let T=y.clone().lerp(v,g/M),A=_.clone().lerp(v,g/M),C=M-g;for(let R=0;R<=C;R++)R===0&&g===M?S[g][R]=T:S[g][R]=T.clone().lerp(A,R/C)}for(let g=0;g<M;g++)for(let T=0;T<2*(M-g)-1;T++){let A=Math.floor(T/2);T%2===0?(d(S[g][A+1]),d(S[g+1][A]),d(S[g][A])):(d(S[g][A+1]),d(S[g+1][A+1]),d(S[g+1][A]))}}function h(y){let _=new G;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){let y=new G;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;o.push(v,1-w)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],w=o[y+4],M=Math.max(_,v,w),S=Math.min(_,v,w);M>.9&&S<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function l(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new G,_=new G,v=new G,w=new G,M=new Tt,S=new Tt,g=new Tt;for(let T=0,A=0;T<r.length;T+=9,A+=6){y.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),M.set(o[A+0],o[A+1]),S.set(o[A+2],o[A+3]),g.set(o[A+4],o[A+5]),w.copy(y).add(_).add(v).divideScalar(3);let C=m(w);b(M,A+0,y,C),b(S,A+2,_,C),b(g,A+4,v,C)}}function b(y,_,v,w){w<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Va=class n extends Ga{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,l=(o-u)/d;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Tt:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new G,s=[],r=[],o=[],a=new G,c=new Me;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ae(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(Ae(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Bo=class extends xi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Tt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,l=h-this.aY;c=d*u-l*f+this.aX,h=d*f+l*u+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},El=class extends Bo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,f){let d=(o-r)/h-(a-r)/(h+u)+(a-o)/u,l=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,l*=u,s(o,a,d,l)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var $d=new G,Kd=new G,$f=new Lu,Kf=new Lu,jf=new Lu,oi=class extends xi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(Kd.subVectors(s[0],s[1]).add(s[0]),h=Kd);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:($d.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$d),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),l),b=Math.pow(f.distanceToSquared(d),l),m=Math.pow(d.distanceToSquared(u),l);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),$f.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,p,b,m),Kf.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,p,b,m),jf.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,p,b,m)}else this.curveType==="catmullrom"&&($f.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),Kf.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),jf.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return i.set($f.calc(c),Kf.calc(c),jf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Dm(n,t){let e=1-n;return e*e*t}function Nm(n,t){return 2*(1-n)*n*t}function Um(n,t){return n*n*t}function wa(n,t,e,i){return Dm(n,t)+Nm(n,e)+Um(n,i)}function Fm(n,t){let e=1-n;return e*e*e*t}function Om(n,t){let e=1-n;return 3*e*e*n*t}function Bm(n,t){return 3*(1-n)*n*n*t}function zm(n,t){return n*n*n*t}function Ta(n,t,e,i,s){return Fm(n,t)+Om(n,e)+Bm(n,i)+zm(n,s)}var Ha=class extends xi{constructor(t=new Tt,e=new Tt,i=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Tt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ta(t,s.x,r.x,o.x,a.x),Ta(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cl=class extends xi{constructor(t=new G,e=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ta(t,s.x,r.x,o.x,a.x),Ta(t,s.y,r.y,o.y,a.y),Ta(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends xi{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends xi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends xi{constructor(t=new Tt,e=new Tt,i=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Tt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wa(t,s.x,r.x,o.x),wa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends xi{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wa(t,s.x,r.x,o.x),wa(t,s.y,r.y,o.y),wa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(jd(a,c.x,h.x,u.x,f.x),jd(a,c.y,h.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Rl=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:oi,CubicBezierCurve:Ha,CubicBezierCurve3:Cl,EllipseCurve:Bo,LineCurve:Wa,LineCurve3:zo,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Ya,SplineCurve:qa}),Pl=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Rl[s.type]().fromJSON(s))}return this}},Za=class extends Pl{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Wa(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Xa(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ha(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new qa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let h=new Bo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},un=class extends Za{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Za().fromJSON(s))}return this}};function km(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=qp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h;if(i&&(r=Xm(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let u=a,f=c;for(let d=e;d<s;d+=e){let l=n[d],p=n[d+1];l<a&&(a=l),p<c&&(c=p),l>u&&(u=l),p>f&&(f=p)}h=Math.max(u-a,f-c),h=h!==0?32767/h:0}return Ja(r,o,e,a,c,h,0),o}function qp(n,t,e,i,s){let r;if(s===n2(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Qd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Qd(o/i|0,n[o],n[o+1],r);return r&&ko(r,r.next)&&(Ka(r),r=r.next),r}function Hr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ko(e,e.next)||hn(e.prev,e,e.next)===0)){if(Ka(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ja(n,t,e,i,s,r,o){if(!n)return;!o&&r&&$m(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,h=n.next;if(r?Vm(n,i,s,r):Gm(n)){t.push(c.i,n.i,h.i),Ka(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=Hm(Hr(n),t),Ja(n,t,e,i,s,r,2)):o===2&&Wm(n,t,e,i,s,r):Ja(Hr(n),t,e,i,s,r,1);break}}}function Gm(n){let t=n.prev,e=n,i=n.next;if(hn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,h=i.y,u=Math.min(s,r,o),f=Math.min(a,c,h),d=Math.max(s,r,o),l=Math.max(a,c,h),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=l&&Ma(s,a,r,c,o,h,p.x,p.y)&&hn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Vm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(hn(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,u=s.y,f=r.y,d=o.y,l=Math.min(a,c,h),p=Math.min(u,f,d),b=Math.max(a,c,h),m=Math.max(u,f,d),x=ru(l,p,t,e,i),y=ru(b,m,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=x&&v&&v.z<=y;){if(_.x>=l&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Ma(a,u,c,f,h,d,_.x,_.y)&&hn(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=l&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Ma(a,u,c,f,h,d,v.x,v.y)&&hn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=x;){if(_.x>=l&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Ma(a,u,c,f,h,d,_.x,_.y)&&hn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=l&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Ma(a,u,c,f,h,d,v.x,v.y)&&hn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ko(i,s)&&Jp(i,e,e.next,s)&&$a(i,s)&&$a(s,i)&&(t.push(i.i,e.i,s.i),Ka(e),Ka(e.next),e=n=s),e=e.next}while(e!==n);return Hr(e)}function Wm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qm(o,a)){let c=$p(o,a);o=Hr(o,o.next),c=Hr(c,c.next),Ja(o,t,e,i,s,r,0),Ja(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Xm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,h=qp(n,a,c,i,!1);h===h.next&&(h.steiner=!0),s.push(jm(h))}s.sort(Ym);for(let r=0;r<s.length;r++)e=qm(s[r],e);return e}function Ym(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function qm(n,t){let e=Zm(n,t);if(!e)return t;let i=$p(e,n);return Hr(i,i.next),Hr(e,e.next)}function Zm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ko(n,e))return e;do{if(ko(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,h=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Zp(s<h?i:r,s,c,h,s<h?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);$a(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Jm(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Jm(n,t){return hn(n.prev,n,t.prev)<0&&hn(t.next,n,n.next)<0}function $m(n,t,e,i){let s=n;do s.z===0&&(s.z=ru(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Km(s)}function Km(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function ru(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function jm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Zp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ma(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Zp(n,t,e,i,s,r,o,a)}function Qm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!t2(n,t)&&($a(n,t)&&$a(t,n)&&e2(n,t)&&(hn(n.prev,n,t.prev)||hn(n,t.prev,t))||ko(n,t)&&hn(n.prev,n,n.next)>0&&hn(t.prev,t,t.next)>0)}function hn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ko(n,t){return n.x===t.x&&n.y===t.y}function Jp(n,t,e,i){let s=al(hn(n,t,e)),r=al(hn(n,t,i)),o=al(hn(e,i,n)),a=al(hn(e,i,t));return!!(s!==r&&o!==a||s===0&&ol(n,e,t)||r===0&&ol(n,i,t)||o===0&&ol(e,n,i)||a===0&&ol(e,t,i))}function ol(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function al(n){return n>0?1:n<0?-1:0}function t2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function $a(n,t){return hn(n.prev,n,n.next)<0?hn(n,t,n.next)>=0&&hn(n,n.prev,t)>=0:hn(n,t,n.prev)<0||hn(n,n.next,t)<0}function e2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $p(n,t){let e=ou(n.i,n.x,n.y),i=ou(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Qd(n,t,e,i){let s=ou(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ou(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var au=class{static triangulate(t,e,i=2){return km(t,e,i)}},gs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];tp(t),ep(i,t);let o=t.length;e.forEach(tp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ep(i,e[c]);let a=au.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function tp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ep(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var On=class n extends Ke{constructor(t=new un([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:i2,_,v=!1,w,M,S,g;if(x){_=x.getSpacedPoints(u),v=!0,d=!1;let ut=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(u,ut),M=new G,S=new G,g=new G}d||(m=0,l=0,p=0,b=0);let T=a.extractPoints(h),A=T.shape,C=T.holes;if(!gs.isClockWise(A)){A=A.reverse();for(let ut=0,W=C.length;ut<W;ut++){let Y=C[ut];gs.isClockWise(Y)&&(C[ut]=Y.reverse())}}function N(ut){let Y=10000000000000001e-36,bt=ut[0];for(let _t=1;_t<=ut.length;_t++){let Rt=_t%ut.length,nt=ut[Rt],mt=nt.x-bt.x,Bt=nt.y-bt.y,k=mt*mt+Bt*Bt,Ht=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(bt.x),Math.abs(bt.y)),Nt=Y*Ht*Ht;if(k<=Nt){ut.splice(Rt,1),_t--;continue}bt=nt}}N(A),C.forEach(N);let O=C.length,F=A;for(let ut=0;ut<O;ut++){let W=C[ut];A=A.concat(W)}function V(ut,W,Y){return W||fe("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(W,Y)}let B=A.length;function X(ut,W,Y){let bt,_t,Rt,nt=ut.x-W.x,mt=ut.y-W.y,Bt=Y.x-ut.x,k=Y.y-ut.y,Ht=nt*nt+mt*mt,Nt=nt*k-mt*Bt;if(Math.abs(Nt)>Number.EPSILON){let P=Math.sqrt(Ht),E=Math.sqrt(Bt*Bt+k*k),q=W.x-mt/P,K=W.y+nt/P,ot=Y.x-k/E,Lt=Y.y+Bt/E,Ot=((ot-q)*k-(Lt-K)*Bt)/(nt*k-mt*Bt);bt=q+nt*Ot-ut.x,_t=K+mt*Ot-ut.y;let dt=bt*bt+_t*_t;if(dt<=2)return new Tt(bt,_t);Rt=Math.sqrt(dt/2)}else{let P=!1;nt>Number.EPSILON?Bt>Number.EPSILON&&(P=!0):nt<-Number.EPSILON?Bt<-Number.EPSILON&&(P=!0):Math.sign(mt)===Math.sign(k)&&(P=!0),P?(bt=-mt,_t=nt,Rt=Math.sqrt(Ht)):(bt=nt,_t=mt,Rt=Math.sqrt(Ht/2))}return new Tt(bt/Rt,_t/Rt)}let rt=[];for(let ut=0,W=F.length,Y=W-1,bt=ut+1;ut<W;ut++,Y++,bt++)Y===W&&(Y=0),bt===W&&(bt=0),rt[ut]=X(F[ut],F[Y],F[bt]);let ft=[],ct,it=rt.concat();for(let ut=0,W=O;ut<W;ut++){let Y=C[ut];ct=[];for(let bt=0,_t=Y.length,Rt=_t-1,nt=bt+1;bt<_t;bt++,Rt++,nt++)Rt===_t&&(Rt=0),nt===_t&&(nt=0),ct[bt]=X(Y[bt],Y[Rt],Y[nt]);ft.push(ct),it=it.concat(ct)}let St;if(m===0)St=gs.triangulateShape(F,C);else{let ut=[],W=[];for(let Y=0;Y<m;Y++){let bt=Y/m,_t=l*Math.cos(bt*Math.PI/2),Rt=p*Math.sin(bt*Math.PI/2)+b;for(let nt=0,mt=F.length;nt<mt;nt++){let Bt=V(F[nt],rt[nt],Rt);qt(Bt.x,Bt.y,-_t),bt===0&&ut.push(Bt)}for(let nt=0,mt=O;nt<mt;nt++){let Bt=C[nt];ct=ft[nt];let k=[];for(let Ht=0,Nt=Bt.length;Ht<Nt;Ht++){let P=V(Bt[Ht],ct[Ht],Rt);qt(P.x,P.y,-_t),bt===0&&k.push(P)}bt===0&&W.push(k)}}St=gs.triangulateShape(ut,W)}let ee=St.length,zt=p+b;for(let ut=0;ut<B;ut++){let W=d?V(A[ut],it[ut],zt):A[ut];v?(S.copy(w.normals[0]).multiplyScalar(W.x),M.copy(w.binormals[0]).multiplyScalar(W.y),g.copy(_[0]).add(S).add(M),qt(g.x,g.y,g.z)):qt(W.x,W.y,0)}for(let ut=1;ut<=u;ut++)for(let W=0;W<B;W++){let Y=d?V(A[W],it[W],zt):A[W];v?(S.copy(w.normals[ut]).multiplyScalar(Y.x),M.copy(w.binormals[ut]).multiplyScalar(Y.y),g.copy(_[ut]).add(S).add(M),qt(g.x,g.y,g.z)):qt(Y.x,Y.y,f/u*ut)}for(let ut=m-1;ut>=0;ut--){let W=ut/m,Y=l*Math.cos(W*Math.PI/2),bt=p*Math.sin(W*Math.PI/2)+b;for(let _t=0,Rt=F.length;_t<Rt;_t++){let nt=V(F[_t],rt[_t],bt);qt(nt.x,nt.y,f+Y)}for(let _t=0,Rt=C.length;_t<Rt;_t++){let nt=C[_t];ct=ft[_t];for(let mt=0,Bt=nt.length;mt<Bt;mt++){let k=V(nt[mt],ct[mt],bt);v?qt(k.x,k.y+_[u-1].y,_[u-1].x+Y):qt(k.x,k.y,f+Y)}}}tt(),yt();function tt(){let ut=s.length/3;if(d){let W=0,Y=B*W;for(let bt=0;bt<ee;bt++){let _t=St[bt];re(_t[2]+Y,_t[1]+Y,_t[0]+Y)}W=u+m*2,Y=B*W;for(let bt=0;bt<ee;bt++){let _t=St[bt];re(_t[0]+Y,_t[1]+Y,_t[2]+Y)}}else{for(let W=0;W<ee;W++){let Y=St[W];re(Y[2],Y[1],Y[0])}for(let W=0;W<ee;W++){let Y=St[W];re(Y[0]+B*u,Y[1]+B*u,Y[2]+B*u)}}i.addGroup(ut,s.length/3-ut,0)}function yt(){let ut=s.length/3,W=0;pt(F,W),W+=F.length;for(let Y=0,bt=C.length;Y<bt;Y++){let _t=C[Y];pt(_t,W),W+=_t.length}i.addGroup(ut,s.length/3-ut,1)}function pt(ut,W){let Y=ut.length;for(;--Y>=0;){let bt=Y,_t=Y-1;_t<0&&(_t=ut.length-1);for(let Rt=0,nt=u+m*2;Rt<nt;Rt++){let mt=B*Rt,Bt=B*(Rt+1),k=W+bt+mt,Ht=W+_t+mt,Nt=W+_t+Bt,P=W+bt+Bt;oe(k,Ht,Nt,P)}}}function qt(ut,W,Y){c.push(ut),c.push(W),c.push(Y)}function re(ut,W,Y){ae(ut),ae(W),ae(Y);let bt=s.length/3,_t=y.generateTopUV(i,s,bt-3,bt-2,bt-1);ne(_t[0]),ne(_t[1]),ne(_t[2])}function oe(ut,W,Y,bt){ae(ut),ae(W),ae(bt),ae(W),ae(Y),ae(bt);let _t=s.length/3,Rt=y.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);ne(Rt[0]),ne(Rt[1]),ne(Rt[3]),ne(Rt[1]),ne(Rt[2]),ne(Rt[3])}function ae(ut){s.push(c[ut*3+0]),s.push(c[ut*3+1]),s.push(c[ut*3+2])}function ne(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return s2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rl[s.type]().fromJSON(s)),new n(i,t.options)}},i2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],h=t[s*3],u=t[s*3+1];return[new Tt(r,o),new Tt(a,c),new Tt(h,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[i*3],u=t[i*3+1],f=t[i*3+2],d=t[s*3],l=t[s*3+1],p=t[s*3+2],b=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-u)<Math.abs(o-h)?[new Tt(o,1-c),new Tt(h,1-f),new Tt(d,1-p),new Tt(b,1-x)]:[new Tt(a,1-c),new Tt(u,1-f),new Tt(l,1-p),new Tt(m,1-x)]}};function s2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wr=class n extends Ga{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Bn=class n extends Ke{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/e,f=new G,d=new Tt,l=new G,p=new G,b=new G,m=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,l.x=x*1,l.y=-m,l.z=x*0,b.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(b.x,b.y,b.z);break;default:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,l.x=x*1,l.y=-m,l.z=x*0,p.copy(l),l.x+=b.x,l.y+=b.y,l.z+=b.z,l.normalize(),c.push(l.x,l.y,l.z),b.copy(p)}for(let y=0;y<=e;y++){let _=i+y*u*s,v=Math.sin(_),w=Math.cos(_);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*v,f.y=t[M].y,f.z=t[M].x*w,o.push(f.x,f.y,f.z),d.x=y/e,d.y=M/(t.length-1),a.push(d.x,d.y);let S=c[3*M+0]*v,g=c[3*M+1],T=c[3*M+0]*w;h.push(S,g,T)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,w=v,M=v+t.length,S=v+t.length+1,g=v+1;r.push(w,M,g),r.push(S,g,M)}this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ie=class n extends Ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),h=a+1,u=c+1,f=t/a,d=e/c,l=[],p=[],b=[],m=[];for(let x=0;x<u;x++){let y=x*d-o;for(let _=0;_<h;_++){let v=_*f-r;p.push(v,-y,0),b.push(0,0,1),m.push(_/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<a;y++){let _=y+h*x,v=y+h*(x+1),w=y+1+h*(x+1),M=y+1+h*x;l.push(_,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(b,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ji=class n extends Ke{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],h=[],u=[],f=t,d=(e-t)/s,l=new G,p=new Tt;for(let b=0;b<=s;b++){for(let m=0;m<=i;m++){let x=r+m/i*o;l.x=f*Math.cos(x),l.y=f*Math.sin(x),c.push(l.x,l.y,l.z),h.push(0,0,1),p.x=(l.x/e+1)/2,p.y=(l.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let b=0;b<s;b++){let m=b*(i+1);for(let x=0;x<i;x++){let y=x+m,_=y,v=y+i+1,w=y+i+2,M=y+1;a.push(_,v,M),a.push(v,w,M)}}this.setIndex(a),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Go=class n extends Ke{constructor(t=new un([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new _e(s,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(o,2));function h(u){let f=s.length/3,d=u.extractPoints(e),l=d.shape,p=d.holes;gs.isClockWise(l)===!1&&(l=l.reverse());for(let m=0,x=p.length;m<x;m++){let y=p[m];gs.isClockWise(y)===!0&&(p[m]=y.reverse())}let b=gs.triangulateShape(l,p);for(let m=0,x=p.length;m<x;m++){let y=p[m];l=l.concat(y)}for(let m=0,x=l.length;m<x;m++){let y=l[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,x=b.length;m<x;m++){let y=b[m],_=y[0]+f,v=y[1]+f,w=y[2]+f;i.push(_,v,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return r2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function r2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ue=class n extends Ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new G,d=new G,l=[],p=[],b=[],m=[];for(let x=0;x<=i;x++){let y=[],_=x/i,v=o+_*a,w=t*Math.cos(v),M=Math.sqrt(t*t-w*w),S=0;x===0&&o===0?S=.5/e:x===i&&c===Math.PI&&(S=-.5/e);for(let g=0;g<=e;g++){let T=g/e,A=s+T*r;f.x=-M*Math.cos(A),f.y=w,f.z=M*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),m.push(T+S,1-_),y.push(h++)}u.push(y)}for(let x=0;x<i;x++)for(let y=0;y<e;y++){let _=u[x][y+1],v=u[x][y],w=u[x+1][y],M=u[x+1][y+1];(x!==0||o>0)&&l.push(_,v,M),(x!==i-1||c<Math.PI)&&l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(b,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jt=class n extends Ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],f=[],d=new G,l=new G,p=new G;for(let b=0;b<=i;b++){let m=o+b/i*a;for(let x=0;x<=s;x++){let y=x/s*r;l.x=(t+e*Math.cos(m))*Math.cos(y),l.y=(t+e*Math.cos(m))*Math.sin(y),l.z=e*Math.sin(m),h.push(l.x,l.y,l.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(l,d).normalize(),u.push(p.x,p.y,p.z),f.push(x/s),f.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=s;m++){let x=(s+1)*b+m-1,y=(s+1)*(b-1)+m-1,_=(s+1)*(b-1)+m,v=(s+1)*b+m;c.push(x,y,v),c.push(y,_,v)}this.setIndex(c),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ai=class n extends Ke{constructor(t=new Ya(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,c=new G,h=new Tt,u=new G,f=[],d=[],l=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(l,2));function b(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),x()}function m(_){u=t.getPointAt(_/e,u);let v=o.normals[_],w=o.binormals[_];for(let M=0;M<=s;M++){let S=M/s*Math.PI*2,g=Math.sin(S),T=-Math.cos(S);c.x=T*v.x+g*w.x,c.y=T*v.y+g*w.y,c.z=T*v.z+g*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function x(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),M=(s+1)*_+(v-1),S=(s+1)*_+v,g=(s+1)*(_-1)+v;p.push(w,M,g),p.push(M,S,g)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)h.x=_/e,h.y=v/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function qr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(np(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(np(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Jn(n){let t={};for(let e=0;e<n.length;e++){let i=qr(n[e]);for(let s in i)t[s]=i[s]}return t}function np(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function o2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Du(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var Kp={clone:qr,merge:Jn},a2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a2,this.fragmentShader=c2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qr(t.uniforms),this.uniformsGroups=o2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Il=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ja=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zn=class extends Ki{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Kt(16777215),this.specular=new Kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _i=class extends Ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ll=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}var _r=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends _r{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=t,a=2*e-i;break;case iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case nu:o=t,c=2*i-e;break;case iu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,l=this._weightNext,p=(i-e)/(s-e),b=p*p,m=b*p,x=-d*m+2*d*b-d*p,y=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,_=(-1-l)*m+(1.5+l)*b+.5*p,v=l*m-l*b;for(let w=0;w!==a;++w)r[w]=x*o[u+w]+y*o[h+w]+_*o[c+w]+v*o[f+w];return r}},Ul=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=(i-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*f+o[c+d]*u;return r}},Fl=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ol=class extends _r{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-e)/(s-e),b=1-p;for(let m=0;m!==a;++m)r[m]=o[h+m]*b+o[c+m]*p;return r}let d=a*2,l=t-1;for(let p=0;p!==a;++p){let b=o[h+p],m=o[c+p],x=l*d+p*2,y=f[x],_=f[x+1],v=t*d+p*2,w=u[v],M=u[v+1],S=(i-e)/(s-e),g,T,A,C,R;for(let N=0;N<8;N++){g=S*S,T=g*S,A=1-S,C=A*A,R=C*A;let F=R*e+3*C*S*y+3*A*g*w+T*s-i;if(Math.abs(F)<1e-10)break;let V=3*C*(y-e)+6*A*S*(w-y)+3*g*(s-w);if(Math.abs(V)<1e-10)break;S=S-F/V,S=Math.max(0,Math.min(1,S))}r[p]=R*b+3*C*S*_+3*A*g*M+T*m}return r}},yi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cl(e,this.TimeBufferType),this.values=cl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:cl(t.times,Array),values:cl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case Ml:e=this.InterpolantFactoryMethodLinear;break;case fl:e=this.InterpolantFactoryMethodSmooth;break;case tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ue("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){fe("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){fe("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&K1(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){fe("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,l=f+i;for(let p=0;p!==i;++p){let b=e[f+p];if(b!==e[d+p]||b!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let l=0;l!==i;++l)e[d+l]=e[f+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Ml;var yr=class extends yi{constructor(t,e,i){super(t,e,i)}};yr.prototype.ValueTypeName="bool";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=Aa;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="color";var zl=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};zl.prototype.ValueTypeName="number";var kl=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Pi.slerpFlat(r,0,o,h-a,o,h,c);return r}},Qa=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends yi{constructor(t,e,i){super(t,e,i)}};vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=Aa;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};Gl.prototype.ValueTypeName="vector";var Vl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let l=h[f],p=h[f+1];if(l.global&&(l.lastIndex=0),l.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jp=new Vl,Hl=class{constructor(t){this.manager=t!==void 0?t:jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vo=class extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qi=class extends Vo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qf=new Me,ip=new G,sp=new G,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(ip),sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sp),e.updateMatrixWorld(),Qf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qf,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Ro||e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ll=new G,hl=new Pi,ps=new G,tc=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ll,hl,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,hl,ps.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ll,hl,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,hl,ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pr=new G,rp=new Tt,op=new Tt,ln=class extends tc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pr.x,pr.y).multiplyScalar(-t/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pr.x,pr.y).multiplyScalar(-t/pr.z)}getViewSize(t,e){return this.getViewBounds(t,rp,op),e.subVectors(op,rp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cu=class extends Wl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},ec=class extends Vo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ho=class extends tc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lu=class extends Wl{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ii=class extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new lu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ao=-90,Eo=1,Xl=class extends xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ao,Eo,t,e);s.layers=this.layers,this.add(s);let r=new ln(Ao,Eo,t,e);r.layers=this.layers,this.add(r);let o=new ln(Ao,Eo,t,e);o.layers=this.layers,this.add(o);let a=new ln(Ao,Eo,t,e);a.layers=this.layers,this.add(a);let c=new ln(Ao,Eo,t,e);c.layers=this.layers,this.add(c);let h=new ln(Ao,Eo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,l),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Yl=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Nu="\\[\\]\\.:\\/",l2=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",h2="[^"+Nu.replace("\\.","")+"]",f2=/((?:WC+[\/:])*)/.source.replace("WC",Uu),u2=/(WCOD+)?/.source.replace("WCOD",h2),d2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),p2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),m2=new RegExp("^"+f2+u2+d2+p2+"$"),g2=["material","materials","bones","map"],hu=class{constructor(t,e,i){let s=i||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l2,"")}static parseTrackName(t){let e=m2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);g2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=hu;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var ap=new Me,Xr=class{constructor(t,e,i=0,s=1/0){this.ray=new Oa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Do,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ap.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ap),this}intersectObject(t,e=!0,i=[]){return fu(t,this,i,e),i.sort(cp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)fu(t[s],this,i,e);return i.sort(cp),i}};function cp(n,t){return n.distance-t.distance}function fu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)fu(r[o],t,e,!0)}}var uu=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Fu(n,t,e,i){let s=x2(i);switch(e){case Cu:return n*t;case Ql:return n*t/s.components*s.byteLength;case th:return n*t/s.components*s.byteLength;case wr:return n*t*2/s.components*s.byteLength;case eh:return n*t*2/s.components*s.byteLength;case Ru:return n*t*3/s.components*s.byteLength;case Di:return n*t*4/s.components*s.byteLength;case nh:return n*t*4/s.components*s.byteLength;case rc:case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ac:case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sh:case oh:return Math.max(n,16)*Math.max(t,8)/4;case ih:case rh:return Math.max(n,8)*Math.max(t,8)/2;case ah:case ch:case hh:case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lh:case lc:case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Eh:case Ch:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ph:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*8;case hc:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x2(n){switch(n){case ci:case wu:return{byteLength:1,components:1};case Xo:case Tu:case ws:return{byteLength:2,components:1};case Kl:case jl:return{byteLength:2,components:4};case ns:case $l:case Li:return{byteLength:4,components:1};case Au:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function M0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function S2(n){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),a.onUploadCallback();let l;if(h instanceof Float32Array)l=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)l=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=n.HALF_FLOAT:l=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=n.SHORT;else if(h instanceof Uint32Array)l=n.UNSIGNED_INT;else if(h instanceof Int32Array)l=n.INT;else if(h instanceof Int8Array)l=n.BYTE;else if(h instanceof Uint8Array)l=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,a),f.length===0)n.bufferSubData(h,0,u);else{f.sort((l,p)=>l.start-p.start);let d=0;for(let l=1;l<f.length;l++){let p=f[d],b=f[l];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,f[d]=b)}f.length=d+1;for(let l=0,p=f.length;l<p;l++){let b=f[l];n.bufferSubData(h,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var b2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w2=`#ifdef USE_ALPHAHASH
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
#endif`,T2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R2=`#ifdef USE_AOMAP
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
#endif`,P2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I2=`#ifdef USE_BATCHING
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
#endif`,L2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F2=`#ifdef USE_IRIDESCENCE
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
#endif`,O2=`#ifdef USE_BUMPMAP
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
#endif`,B2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,H2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y2=`#define PI 3.141592653589793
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
} // validated`,q2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z2=`vec3 transformedNormal = objectNormal;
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
#endif`,J2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q2="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,Sg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Px=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,Gx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,qx=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,$x=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,t3=`uniform vec3 color;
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
}`,e3=`uniform float rotation;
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
}`,n3=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:b2,alphahash_pars_fragment:w2,alphamap_fragment:T2,alphamap_pars_fragment:A2,alphatest_fragment:E2,alphatest_pars_fragment:C2,aomap_fragment:R2,aomap_pars_fragment:P2,batching_pars_vertex:I2,batching_vertex:L2,begin_vertex:D2,beginnormal_vertex:N2,bsdfs:U2,iridescence_fragment:F2,bumpmap_pars_fragment:O2,clipping_planes_fragment:B2,clipping_planes_pars_fragment:z2,clipping_planes_pars_vertex:k2,clipping_planes_vertex:G2,color_fragment:V2,color_pars_fragment:H2,color_pars_vertex:W2,color_vertex:X2,common:Y2,cube_uv_reflection_fragment:q2,defaultnormal_vertex:Z2,displacementmap_pars_vertex:J2,displacementmap_vertex:$2,emissivemap_fragment:K2,emissivemap_pars_fragment:j2,colorspace_fragment:Q2,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:cg,fog_pars_fragment:lg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:fg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:_g,lights_phong_pars_fragment:yg,lights_physical_fragment:vg,lights_physical_pars_fragment:Mg,lights_fragment_begin:Sg,lights_fragment_maps:bg,lights_fragment_end:wg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Rg,map_fragment:Pg,map_pars_fragment:Ig,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:zg,morphtarget_vertex:kg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Hg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:$g,opaque_fragment:Kg,packing:jg,premultiplied_alpha_fragment:Qg,project_vertex:tx,dithering_fragment:ex,dithering_pars_fragment:nx,roughnessmap_fragment:ix,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ox,shadowmap_vertex:ax,shadowmask_pars_fragment:cx,skinbase_vertex:lx,skinning_pars_vertex:hx,skinning_vertex:fx,skinnormal_vertex:ux,specularmap_fragment:dx,specularmap_pars_fragment:px,tonemapping_fragment:mx,tonemapping_pars_fragment:gx,transmission_fragment:xx,transmission_pars_fragment:_x,uv_pars_fragment:yx,uv_pars_vertex:vx,uv_vertex:Mx,worldpos_vertex:Sx,background_vert:bx,background_frag:wx,backgroundCube_vert:Tx,backgroundCube_frag:Ax,cube_vert:Ex,cube_frag:Cx,depth_vert:Rx,depth_frag:Px,distance_vert:Ix,distance_frag:Lx,equirect_vert:Dx,equirect_frag:Nx,linedashed_vert:Ux,linedashed_frag:Fx,meshbasic_vert:Ox,meshbasic_frag:Bx,meshlambert_vert:zx,meshlambert_frag:kx,meshmatcap_vert:Gx,meshmatcap_frag:Vx,meshnormal_vert:Hx,meshnormal_frag:Wx,meshphong_vert:Xx,meshphong_frag:Yx,meshphysical_vert:qx,meshphysical_frag:Zx,meshtoon_vert:Jx,meshtoon_frag:$x,points_vert:Kx,points_frag:jx,shadow_vert:Qx,shadow_frag:t3,sprite_vert:e3,sprite_frag:n3},te={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},As={basic:{uniforms:Jn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Jn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Jn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Jn([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Jn([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Jn([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Jn([te.points,te.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Jn([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Jn([te.common,te.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Jn([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Jn([te.sprite,te.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Jn([te.common,te.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Jn([te.lights,te.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};As.physical={uniforms:Jn([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var Uh={r:0,b:0,g:0},i3=new Me,S0=new pe;S0.set(-1,0,0,0,1,0,0,0,1);function s3(n,t,e,i,s,r){let o=new Kt(0),a=s===!0?0:1,c,h,u=null,f=0,d=null;function l(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=t.get(_,v)}return _}function p(y){let _=!1,v=l(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(y,_){let v=l(_);v&&(v.isCubeTexture||v.mapping===ic)?(h===void 0&&(h=new Qe(new we(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:qr(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i3.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(S0),h.material.toneMapped=Re.getTransfer(v.colorSpace)!==ze,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Qe(new ie(2,2),new dn({name:"BackgroundMaterial",uniforms:qr(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Re.getTransfer(v.colorSpace)!==ze,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(Uh,Du(n)),e.buffers.color.setClear(Uh.r,Uh.g,Uh.b,_,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:b,dispose:x}}function r3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(C,R,N,O,F){let V=!1,B=f(C,O,N,R);r!==B&&(r=B,h(r.object)),V=l(C,O,N,F),V&&p(C,O,N,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(C,R,N,O),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function h(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function f(C,R,N,O){let F=O.wireframe===!0,V=i[R.id];V===void 0&&(V={},i[R.id]=V);let B=C.isInstancedMesh===!0?C.id:0,X=V[B];X===void 0&&(X={},V[B]=X);let rt=X[N.id];rt===void 0&&(rt={},X[N.id]=rt);let ft=rt[F];return ft===void 0&&(ft=d(c()),rt[F]=ft),ft}function d(C){let R=[],N=[],O=[];for(let F=0;F<e;F++)R[F]=0,N[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:O,object:C,attributes:{},index:null}}function l(C,R,N,O){let F=r.attributes,V=R.attributes,B=0,X=N.getAttributes();for(let rt in X)if(X[rt].location>=0){let ct=F[rt],it=V[rt];if(it===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),ct===void 0||ct.attribute!==it||it&&ct.data!==it.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function p(C,R,N,O){let F={},V=R.attributes,B=0,X=N.getAttributes();for(let rt in X)if(X[rt].location>=0){let ct=V[rt];ct===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor));let it={};it.attribute=ct,ct&&ct.data&&(it.data=ct.data),F[rt]=it,B++}r.attributes=F,r.attributesNum=B,r.index=O}function b(){let C=r.newAttributes;for(let R=0,N=C.length;R<N;R++)C[R]=0}function m(C){x(C,0)}function x(C,R){let N=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;N[C]=1,O[C]===0&&(n.enableVertexAttribArray(C),O[C]=1),F[C]!==R&&(n.vertexAttribDivisor(C,R),F[C]=R)}function y(){let C=r.newAttributes,R=r.enabledAttributes;for(let N=0,O=R.length;N<O;N++)R[N]!==C[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function _(C,R,N,O,F,V,B){B===!0?n.vertexAttribIPointer(C,R,N,F,V):n.vertexAttribPointer(C,R,N,O,F,V)}function v(C,R,N,O){b();let F=O.attributes,V=N.getAttributes(),B=R.defaultAttributeValues;for(let X in V){let rt=V[X];if(rt.location>=0){let ft=F[X];if(ft===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ft=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ft=C.instanceColor)),ft!==void 0){let ct=ft.normalized,it=ft.itemSize,St=t.get(ft);if(St===void 0)continue;let ee=St.buffer,zt=St.type,tt=St.bytesPerElement,yt=zt===n.INT||zt===n.UNSIGNED_INT||ft.gpuType===$l;if(ft.isInterleavedBufferAttribute){let pt=ft.data,qt=pt.stride,re=ft.offset;if(pt.isInstancedInterleavedBuffer){for(let oe=0;oe<rt.locationSize;oe++)x(rt.location+oe,pt.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let oe=0;oe<rt.locationSize;oe++)m(rt.location+oe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let oe=0;oe<rt.locationSize;oe++)_(rt.location+oe,it/rt.locationSize,zt,ct,qt*tt,(re+it/rt.locationSize*oe)*tt,yt)}else{if(ft.isInstancedBufferAttribute){for(let pt=0;pt<rt.locationSize;pt++)x(rt.location+pt,ft.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let pt=0;pt<rt.locationSize;pt++)m(rt.location+pt);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let pt=0;pt<rt.locationSize;pt++)_(rt.location+pt,it/rt.locationSize,zt,ct,it*tt,it/rt.locationSize*pt*tt,yt)}}else if(B!==void 0){let ct=B[X];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(rt.location,ct);break;case 3:n.vertexAttrib3fv(rt.location,ct);break;case 4:n.vertexAttrib4fv(rt.location,ct);break;default:n.vertexAttrib1fv(rt.location,ct)}}}}y()}function w(){T();for(let C in i){let R=i[C];for(let N in R){let O=R[N];for(let F in O){let V=O[F];for(let B in V)u(V[B].object),delete V[B];delete O[F]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let R=i[C.id];for(let N in R){let O=R[N];for(let F in O){let V=O[F];for(let B in V)u(V[B].object),delete V[B];delete O[F]}}delete i[C.id]}function S(C){for(let R in i){let N=i[R];for(let O in N){let F=N[O];if(F[C.id]===void 0)continue;let V=F[C.id];for(let B in V)u(V[B].object),delete V[B];delete F[C.id]}}}function g(C){for(let R in i){let N=i[R],O=C.isInstancedMesh===!0?C.id:0,F=N[O];if(F!==void 0){for(let V in F){let B=F[V];for(let X in B)u(B[X].object),delete B[X];delete F[V]}delete N[O],Object.keys(N).length===0&&delete i[R]}}}function T(){A(),o=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:g,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function o3(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let l=0;l<u;l++)d+=h[l];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function a3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Di&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let g=S===ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ci&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Li&&!g)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(ue("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let l=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:l,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:w,samples:M}}function c3(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ci,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let l=f.length!==0||d||i!==0||s;return s=d,i=f.length,l},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,l){let p=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,x=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):h();else{let y=r?0:i,_=y*4,v=x.clippingState||null;c.value=v,v=u(p,d,_,l);for(let w=0;w!==_;++w)v[w]=e[w];x.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,l,p){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let x=l+b*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let _=0,v=l;_!==b;++_,v+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Tr=4,Qp=[.125,.215,.35,.446,.526,.582],Zr=20,l3=256,fc=new Ho,t0=new Kt,Ou=null,Bu=0,zu=0,ku=!1,h3=new G,Oh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=h3}=r;Ou=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),zu=this._renderer.getActiveMipmapLevel(),ku=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Ou,Bu,zu),this._renderer.xr.enabled=ku,t.scissorTest=!1,Zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Mr||t.mapping===Yr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ou=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),zu=this._renderer.getActiveMipmapLevel(),ku=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:ws,format:Di,colorSpace:Ea,depthBuffer:!1},s=e0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=e0(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=f3(r)),this._blurMaterial=d3(r,t,e),this._ggxMaterial=u3(r,t,e)}return s}_compileMaterial(t){let e=new Qe(new Ke,t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,i,s,r){let c=new ln(90,1,e,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,l=f.toneMapping;f.getClearColor(t0),f.toneMapping=es,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Qe(new we,new je({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,m=b.material,x=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,x=!0):(m.color.copy(t0),x=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,h[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):v===1?(c.up.set(0,0,h[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,h[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));let w=this._cubeSize;Zo(s,v*w,_>2?w:0,w,w),f.setRenderTarget(s),x&&f.render(b,c),f.render(t,c)}f.toneMapping=l,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Mr||t.mapping===Yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=n0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Zo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,fc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,h=i/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(h*h-u*u),d=0+h*1.25,l=f*d,{_lodMax:p}=this,b=this._sizeLods[i],m=3*b*(i>p-Tr?i-p+Tr:0),x=4*(this._cubeSize-b);c.envMap.value=t.texture,c.roughness.value=l,c.mipInt.value=p-e,Zo(r,m,x,3*b,2*b),s.setRenderTarget(r),s.render(a,fc),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-i,Zo(t,m,x,3*b,2*b),s.setRenderTarget(t),s.render(a,fc)}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&fe("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=h;let d=h.uniforms,l=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*Zr-1),b=r/p,m=isFinite(r)?1+Math.floor(u*b):Zr;m>Zr&&ue(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zr}`);let x=[],y=0;for(let S=0;S<Zr;++S){let g=S/b,T=Math.exp(-g*g/2);x.push(T),S===0?y+=T:S<m&&(y+=2*T)}for(let S=0;S<x.length;S++)x[S]=x[S]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=x,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-i;let v=this._sizeLods[s],w=3*v*(s>_-Tr?s-_+Tr:0),M=4*(this._cubeSize-v);Zo(e,w,M,3*v,2*v),c.setRenderTarget(e),c.render(f,fc)}};function f3(n){let t=[],e=[],i=[],s=n,r=n-Tr+1+Qp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Tr?c=Qp[o-n+Tr-1]:o===0&&(c=0),e.push(c);let h=1/(a-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],l=6,p=6,b=3,m=2,x=1,y=new Float32Array(b*p*l),_=new Float32Array(m*p*l),v=new Float32Array(x*p*l);for(let M=0;M<l;M++){let S=M%3*2/3-1,g=M>2?0:-1,T=[S,g,0,S+2/3,g,0,S+2/3,g+1,0,S,g,0,S+2/3,g+1,0,S,g+1,0];y.set(T,b*p*M),_.set(d,m*p*M);let A=[M,M,M,M,M,M];v.set(A,x*p*M)}let w=new Ke;w.setAttribute("position",new gn(y,b)),w.setAttribute("uv",new gn(_,m)),w.setAttribute("faceIndex",new gn(v,x)),i.push(new Qe(w,null)),s>Tr&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function e0(n,t,e){let i=new gi(n,t,e);return i.texture.mapping=ic,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function u3(n,t,e){return new dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:l3,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function d3(n,t,e){let i=new Float32Array(Zr),s=new G(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function n0(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function i0(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}var Bh=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:Ss});r.uniforms.tEquirect.value=e;let o=new Qe(s,r),a=e.minFilter;return e.minFilter===Sr&&(e.minFilter=Pn),new Xl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function p3(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,l=!1){return d==null?null:l?o(d):r(d)}function r(d){if(d&&d.isTexture){let l=d.mapping;if(l===ql||l===Zl)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new Bh(p.height);return b.fromEquirectangularTexture(n,d),t.set(d,b),d.addEventListener("dispose",h),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let l=d.mapping,p=l===ql||l===Zl,b=l===Mr||l===Yr;if(p||b){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Oh(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||b&&y&&c(y)?(i===null&&(i=new Oh(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,l){return l===ql?d.mapping=Mr:l===Zl&&(d.mapping=Yr),d}function c(d){let l=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&l++;return l===p}function h(d){let l=d.target;l.removeEventListener("dispose",h);let p=t.get(l);p!==void 0&&(t.delete(l),p.dispose())}function u(d){let l=d.target;l.removeEventListener("dispose",u);let p=e.get(l);p!==void 0&&(e.delete(l),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function m3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Gr("WebGLRenderer: "+i+" extension not supported."),s}}}function g3(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let l=r.get(d);l&&(t.remove(l),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let l in d)t.update(d[l],n.ARRAY_BUFFER)}function h(f){let d=[],l=f.index,p=f.attributes.position,b=0;if(p===void 0)return;if(l!==null){let y=l.array;b=l.version;for(let _=0,v=y.length;_<v;_+=3){let w=y[_+0],M=y[_+1],S=y[_+2];d.push(w,M,M,S,S,w)}}else{let y=p.array;b=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let w=_+0,M=_+1,S=_+2;d.push(w,M,M,S,S,w)}}let m=new(p.count>=65535?Ua:Na)(d,1);m.version=b;let x=r.get(f);x&&t.remove(x),r.set(f,m)}function u(f){let d=r.get(f);if(d){let l=f.index;l!==null&&d.version<l.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function x3(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function h(f,d,l){l!==0&&(n.drawElementsInstanced(i,d,r,f*o,l),e.update(d,i,l))}function u(f,d,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,l);let b=0;for(let m=0;m<l;m++)b+=d[m];e.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function _3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function y3(n,t,e){let i=new WeakMap,s=new Ye;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let T=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;l===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let v=a.attributes.position.count*_,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*w*4*f),S=new Ia(M,v,w,f);S.type=Li,S.needsUpdate=!0;let g=_*4;for(let A=0;A<f;A++){let C=m[A],R=x[A],N=y[A],O=v*w*4*A;for(let F=0;F<C.count;F++){let V=F*g;l===!0&&(s.fromBufferAttribute(C,F),M[O+V+0]=s.x,M[O+V+1]=s.y,M[O+V+2]=s.z,M[O+V+3]=0),p===!0&&(s.fromBufferAttribute(R,F),M[O+V+4]=s.x,M[O+V+5]=s.y,M[O+V+6]=s.z,M[O+V+7]=0),b===!0&&(s.fromBufferAttribute(N,F),M[O+V+8]=s.x,M[O+V+9]=s.y,M[O+V+10]=s.z,M[O+V+11]=N.itemSize===4?s.w:1)}}d={count:f,texture:S,size:new Tt(v,w)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let l=0;for(let b=0;b<h.length;b++)l+=h[b];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function v3(n,t,e,i,s){let r=new WeakMap;function o(h){let u=s.render.frame,f=h.geometry,d=t.get(h,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==u&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let l=h.skeleton;r.get(l)!==u&&(l.update(),r.set(l,u))}return d}function a(){r=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var M3={[gu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[yu]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function S3(n,t,e,i,s,r){let o=new gi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new qs(t,e):void 0}),a=new gi(t,e,{type:ws,depthBuffer:!1,stencilBuffer:!1}),c=new Ke;c.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new _e([0,2,0,0,2,0],2));let h=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qe(c,h),f=new Ho(-1,1,1,-1,0,1),d=null,l=null,p=!1,b,m=null,x=[],y=!1;this.setSize=function(_,v){o.setSize(_,v),a.setSize(_,v);for(let w=0;w<x.length;w++){let M=x[w];M.setSize&&M.setSize(_,v)}},this.setEffects=function(_){x=_,y=x.length>0&&x[0].isRenderPass===!0;let v=o.width,w=o.height;for(let M=0;M<x.length;M++){let S=x[M];S.setSize&&S.setSize(v,w)}},this.begin=function(_,v){if(p||_.toneMapping===es&&x.length===0)return!1;if(m=v,v!==null){let w=v.width,M=v.height;(o.width!==w||o.height!==M)&&this.setSize(w,M)}return y===!1&&_.setRenderTarget(o),b=_.toneMapping,_.toneMapping=es,!0},this.hasRenderPass=function(){return y},this.end=function(_,v){_.toneMapping=b,p=!0;let w=o,M=a;for(let S=0;S<x.length;S++){let g=x[S];if(g.enabled!==!1&&(g.render(_,M,w,v),g.needsSwap!==!1)){let T=w;w=M,M=T}}if(d!==_.outputColorSpace||l!==_.toneMapping){d=_.outputColorSpace,l=_.toneMapping,h.defines={},Re.getTransfer(d)===ze&&(h.defines.SRGB_TRANSFER="");let S=M3[l];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(m),_.render(u,f),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),c.dispose(),h.dispose()}}var b0=new In,Hu=new qs(1,1),w0=new Ia,T0=new Tl,A0=new za,s0=[],r0=[],o0=new Float32Array(16),a0=new Float32Array(9),c0=new Float32Array(4);function $o(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=s0[s];if(r===void 0&&(r=new Float32Array(s),s0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kh(n,t){let e=r0[t];e===void 0&&(e=new Int32Array(t),r0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function b3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function w3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;n.uniform2fv(this.addr,t),Dn(e,t)}}function T3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ln(e,t))return;n.uniform3fv(this.addr,t),Dn(e,t)}}function A3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;n.uniform4fv(this.addr,t),Dn(e,t)}}function E3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,i))return;c0.set(i),n.uniformMatrix2fv(this.addr,!1,c0),Dn(e,i)}}function C3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,i))return;a0.set(i),n.uniformMatrix3fv(this.addr,!1,a0),Dn(e,i)}}function R3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,i))return;o0.set(i),n.uniformMatrix4fv(this.addr,!1,o0),Dn(e,i)}}function P3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function I3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;n.uniform2iv(this.addr,t),Dn(e,t)}}function L3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;n.uniform3iv(this.addr,t),Dn(e,t)}}function D3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;n.uniform4iv(this.addr,t),Dn(e,t)}}function N3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function U3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;n.uniform2uiv(this.addr,t),Dn(e,t)}}function F3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;n.uniform3uiv(this.addr,t),Dn(e,t)}}function O3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;n.uniform4uiv(this.addr,t),Dn(e,t)}}function B3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hu.compareFunction=e.isReversedDepthBuffer()?Nh:Dh,r=Hu):r=b0,e.setTexture2D(t||r,s)}function z3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||T0,s)}function k3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||A0,s)}function G3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||w0,s)}function V3(n){switch(n){case 5126:return b3;case 35664:return w3;case 35665:return T3;case 35666:return A3;case 35674:return E3;case 35675:return C3;case 35676:return R3;case 5124:case 35670:return P3;case 35667:case 35671:return I3;case 35668:case 35672:return L3;case 35669:case 35673:return D3;case 5125:return N3;case 36294:return U3;case 36295:return F3;case 36296:return O3;case 35678:case 36198:case 36298:case 36306:case 35682:return B3;case 35679:case 36299:case 36307:return z3;case 35680:case 36300:case 36308:case 36293:return k3;case 36289:case 36303:case 36311:case 36292:return G3}}function H3(n,t){n.uniform1fv(this.addr,t)}function W3(n,t){let e=$o(t,this.size,2);n.uniform2fv(this.addr,e)}function X3(n,t){let e=$o(t,this.size,3);n.uniform3fv(this.addr,e)}function Y3(n,t){let e=$o(t,this.size,4);n.uniform4fv(this.addr,e)}function q3(n,t){let e=$o(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Z3(n,t){let e=$o(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function J3(n,t){let e=$o(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $3(n,t){n.uniform1iv(this.addr,t)}function K3(n,t){n.uniform2iv(this.addr,t)}function j3(n,t){n.uniform3iv(this.addr,t)}function Q3(n,t){n.uniform4iv(this.addr,t)}function t_(n,t){n.uniform1uiv(this.addr,t)}function e_(n,t){n.uniform2uiv(this.addr,t)}function n_(n,t){n.uniform3uiv(this.addr,t)}function i_(n,t){n.uniform4uiv(this.addr,t)}function s_(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Hu:o=b0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function r_(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||T0,r[o])}function o_(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||A0,r[o])}function a_(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||w0,r[o])}function c_(n){switch(n){case 5126:return H3;case 35664:return W3;case 35665:return X3;case 35666:return Y3;case 35674:return q3;case 35675:return Z3;case 35676:return J3;case 5124:case 35670:return $3;case 35667:case 35671:return K3;case 35668:case 35672:return j3;case 35669:case 35673:return Q3;case 5125:return t_;case 36294:return e_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}var Wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=V3(e.type)}},Xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}},Yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function l0(n,t){n.seq.push(t),n.map[t.id]=t}function l_(n,t,e){let i=n.name,s=i.length;for(Gu.lastIndex=0;;){let r=Gu.exec(i),o=Gu.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){l0(e,h===void 0?new Wu(a,n,t):new Xu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Yu(a),l0(e,f)),e=f}}}var Jo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);l_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function h0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var h_=37297,f_=0;function u_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var f0=new pe;function d_(n){Re._getMatrix(f0,Re.workingColorSpace,n);let t=`mat3( ${f0.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case Ca:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function u0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+u_(n.getShaderSource(t),a)}else return r}function p_(n,t){let e=d_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var m_={[gu]:"Linear",[xu]:"Reinhard",[_u]:"Cineon",[yu]:"ACESFilmic",[Mu]:"AgX",[Su]:"Neutral",[vu]:"Custom"};function g_(n,t){let e=m_[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fh=new G;function x_(){Re.getLuminanceCoefficients(Fh);let n=Fh.x.toFixed(4),t=Fh.y.toFixed(4),e=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function y_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function v_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function dc(n){return n!==""}function d0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function p0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function qu(n){return n.replace(M_,b_)}var S_=new Map;function b_(n,t){let e=Te[t];if(e===void 0){let i=S_.get(t);if(i!==void 0)e=Te[i],ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return qu(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m0(n){return n.replace(w_,T_)}function T_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function g0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var A_={[ts]:"SHADOWMAP_TYPE_PCF",[Wo]:"SHADOWMAP_TYPE_VSM"};function E_(n){return A_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[Mr]:"ENVMAP_TYPE_CUBE",[Yr]:"ENVMAP_TYPE_CUBE",[ic]:"ENVMAP_TYPE_CUBE_UV"};function R_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":C_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var P_={[Yr]:"ENVMAP_MODE_REFRACTION"};function I_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":P_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L_={[nc]:"ENVMAP_BLENDING_MULTIPLY",[Pp]:"ENVMAP_BLENDING_MIX",[Ip]:"ENVMAP_BLENDING_ADD"};function D_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":L_[n.combine]||"ENVMAP_BLENDING_NONE"}function N_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function U_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=E_(e),h=R_(e),u=I_(e),f=D_(e),d=N_(e),l=__(e),p=y_(r),b=s.createProgram(),m,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(dc).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(dc).join(`
`),x.length>0&&(x+=`
`)):(m=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),x=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?Te.tonemapping_pars_fragment:"",e.toneMapping!==es?g_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,p_("linearToOutputTexel",e.outputColorSpace),x_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dc).join(`
`)),o=qu(o),o=d0(o,e),o=p0(o,e),a=qu(a),a=d0(a,e),a=p0(a,e),o=m0(o),a=m0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=y+m+o,v=y+x+a,w=h0(s,s.VERTEX_SHADER,_),M=h0(s,s.FRAGMENT_SHADER,v);s.attachShader(b,w),s.attachShader(b,M),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function S(C){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(b)||"",N=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(M)||"",F=R.trim(),V=N.trim(),B=O.trim(),X=!0,rt=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,w,M);else{let ft=u0(s,w,"vertex"),ct=u0(s,M,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+ft+`
`+ct)}else F!==""?ue("WebGLProgram: Program Info Log:",F):(V===""||B==="")&&(rt=!1);rt&&(C.diagnostics={runnable:X,programLog:F,vertexShader:{log:V,prefix:m},fragmentShader:{log:B,prefix:x}})}s.deleteShader(w),s.deleteShader(M),g=new Jo(s,b),T=v_(s,b)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(b,h_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=M,this}var F_=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ju(t),e.set(t,i)),i}},Ju=class{constructor(t){this.id=F_++,this.code=t,this.usedTimes=0}};function O_(n){return n===wr||n===lc||n===hc}function B_(n,t,e,i,s,r){let o=new Do,a=new Zu,c=new Set,h=[],u=new Map,f=i.logarithmicDepthBuffer,d=i.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function b(g,T,A,C,R,N){let O=C.fog,F=R.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,X=t.get(g.envMap||V,B),rt=X&&X.mapping===ic?X.image.height:null,ft=l[g.type];g.precision!==null&&(d=i.getMaxPrecision(g.precision),d!==g.precision&&ue("WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));let ct=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,it=ct!==void 0?ct.length:0,St=0;F.morphAttributes.position!==void 0&&(St=1),F.morphAttributes.normal!==void 0&&(St=2),F.morphAttributes.color!==void 0&&(St=3);let ee,zt,tt,yt;if(ft){let Xt=As[ft];ee=Xt.vertexShader,zt=Xt.fragmentShader}else{ee=g.vertexShader,zt=g.fragmentShader;let Xt=a.getVertexShaderStage(g),de=a.getFragmentShaderStage(g);a.update(g,Xt,de),tt=Xt.id,yt=de.id}let pt=n.getRenderTarget(),qt=n.state.buffers.depth.getReversed(),re=R.isInstancedMesh===!0,oe=R.isBatchedMesh===!0,ae=!!g.map,ne=!!g.matcap,ut=!!X,W=!!g.aoMap,Y=!!g.lightMap,bt=!!g.bumpMap&&g.wireframe===!1,_t=!!g.normalMap,Rt=!!g.displacementMap,nt=!!g.emissiveMap,mt=!!g.metalnessMap,Bt=!!g.roughnessMap,k=g.anisotropy>0,Ht=g.clearcoat>0,Nt=g.dispersion>0,P=g.iridescence>0,E=g.sheen>0,q=g.transmission>0,K=k&&!!g.anisotropyMap,ot=Ht&&!!g.clearcoatMap,Lt=Ht&&!!g.clearcoatNormalMap,Ot=Ht&&!!g.clearcoatRoughnessMap,dt=P&&!!g.iridescenceMap,xt=P&&!!g.iridescenceThicknessMap,Ut=E&&!!g.sheenColorMap,se=E&&!!g.sheenRoughnessMap,z=!!g.specularMap,$=!!g.specularColorMap,Q=!!g.specularIntensityMap,vt=q&&!!g.transmissionMap,kt=q&&!!g.thicknessMap,H=!!g.gradientMap,At=!!g.alphaMap,at=g.alphaTest>0,Et=!!g.alphaHash,It=!!g.extensions,gt=es;g.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let Ft={shaderID:ft,shaderType:g.type,shaderName:g.name,vertexShader:ee,fragmentShader:zt,defines:g.defines,customVertexShaderID:tt,customFragmentShaderID:yt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:oe,batchingColor:oe&&R._colorsTexture!==null,instancing:re,instancingColor:re&&R.instanceColor!==null,instancingMorph:re&&R.morphTexture!==null,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ae,matcap:ne,envMap:ut,envMapMode:ut&&X.mapping,envMapCubeUVHeight:rt,aoMap:W,lightMap:Y,bumpMap:bt,normalMap:_t,displacementMap:Rt,emissiveMap:nt,normalMapObjectSpace:_t&&g.normalMapType===Np,normalMapTangentSpace:_t&&g.normalMapType===qo,packedNormalMap:_t&&g.normalMapType===qo&&O_(g.normalMap.format),metalnessMap:mt,roughnessMap:Bt,anisotropy:k,anisotropyMap:K,clearcoat:Ht,clearcoatMap:ot,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Ot,dispersion:Nt,iridescence:P,iridescenceMap:dt,iridescenceThicknessMap:xt,sheen:E,sheenColorMap:Ut,sheenRoughnessMap:se,specularMap:z,specularColorMap:$,specularIntensityMap:Q,transmission:q,transmissionMap:vt,thicknessMap:kt,gradientMap:H,opaque:g.transparent===!1&&g.blending===Xs&&g.alphaToCoverage===!1,alphaMap:At,alphaTest:at,alphaHash:Et,combine:g.combine,mapUv:ae&&p(g.map.channel),aoMapUv:W&&p(g.aoMap.channel),lightMapUv:Y&&p(g.lightMap.channel),bumpMapUv:bt&&p(g.bumpMap.channel),normalMapUv:_t&&p(g.normalMap.channel),displacementMapUv:Rt&&p(g.displacementMap.channel),emissiveMapUv:nt&&p(g.emissiveMap.channel),metalnessMapUv:mt&&p(g.metalnessMap.channel),roughnessMapUv:Bt&&p(g.roughnessMap.channel),anisotropyMapUv:K&&p(g.anisotropyMap.channel),clearcoatMapUv:ot&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&p(g.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(g.sheenRoughnessMap.channel),specularMapUv:z&&p(g.specularMap.channel),specularColorMapUv:$&&p(g.specularColorMap.channel),specularIntensityMapUv:Q&&p(g.specularIntensityMap.channel),transmissionMapUv:vt&&p(g.transmissionMap.channel),thicknessMapUv:kt&&p(g.thicknessMap.channel),alphaMapUv:At&&p(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_t||k),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(ae||At),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&_t===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:qt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:St,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:ae&&g.map.isVideoTexture===!0&&Re.getTransfer(g.map.colorSpace)===ze,decodeVideoTextureEmissive:nt&&g.emissiveMap.isVideoTexture===!0&&Re.getTransfer(g.emissiveMap.colorSpace)===ze,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Le,flipSided:g.side===Gn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:It&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&g.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function m(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)T.push(A),T.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(x(T,g),y(T,g),T.push(n.outputColorSpace)),T.push(g.customProgramCacheKey),T.join()}function x(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapCubeUVHeight),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.morphAttributeCount),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbes),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function y(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){let T=l[g.type],A;if(T){let C=As[T];A=Kp.clone(C.uniforms)}else A=g.uniforms;return A}function v(g,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new U_(n,T,g,s),h.push(A),u.set(T,A)),A}function w(g){if(--g.usedTimes===0){let T=h.indexOf(g);h[T]=h[h.length-1],h.pop(),u.delete(g.cacheKey),g.destroy()}}function M(g){a.remove(g)}function S(){a.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:_,acquireProgram:v,releaseProgram:w,releaseShaderCache:M,programs:h,dispose:S}}function z_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function k_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function x0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let l=0;return d.isInstancedMesh&&(l+=2),d.isSkinnedMesh&&(l+=1),l}function a(d,l,p,b,m,x){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:l,material:p,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:x},n[t]=y):(y.id=d.id,y.object=d,y.geometry=l,y.material=p,y.materialVariant=o(d),y.groupOrder=b,y.renderOrder=d.renderOrder,y.z=m,y.group=x),t++,y}function c(d,l,p,b,m,x){let y=a(d,l,p,b,m,x);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function h(d,l,p,b,m,x){let y=a(d,l,p,b,m,x);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,l,p){e.length>1&&e.sort(d||k_),i.length>1&&i.sort(l||x0),s.length>1&&s.sort(l||x0),p&&(e.reverse(),i.reverse(),s.reverse())}function f(){for(let d=t,l=n.length;d<l;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:f,sort:u}}function G_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new _0,n.set(i,[o])):s>=r.length?(o=new _0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function V_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Kt};break;case"SpotLight":e={position:new G,direction:new G,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function H_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var W_=0;function X_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Y_(n){let t=new V_,e=H_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new G);let s=new G,r=new Me,o=new Me;function a(h){let u=0,f=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let l=0,p=0,b=0,m=0,x=0,y=0,_=0,v=0,w=0,M=0,S=0;h.sort(X_);for(let T=0,A=h.length;T<A;T++){let C=h[T],R=C.color,N=C.intensity,O=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===wr?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=R.r*N,f+=R.g*N,d+=R.b*N;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],N);S++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,X=e.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.directionalShadow[l]=X,i.directionalShadowMap[l]=F,i.directionalShadowMatrix[l]=C.shadow.matrix,y++}i.directional[l]=V,l++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(R).multiplyScalar(N),V.distance=O,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[b]=V;let B=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,B.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[b]=B.matrix,C.castShadow){let X=e.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.spotShadow[b]=X,i.spotShadowMap[b]=F,v++}b++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(R).multiplyScalar(N),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=V,m++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let B=C.shadow,X=e.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,i.pointShadow[p]=X,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=C.shadow.matrix,_++}i.point[p]=V,p++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(N),V.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[x]=V,x++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=te.LTC_FLOAT_1,i.rectAreaLTC2=te.LTC_FLOAT_2):(i.rectAreaLTC1=te.LTC_HALF_1,i.rectAreaLTC2=te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let g=i.hash;(g.directionalLength!==l||g.pointLength!==p||g.spotLength!==b||g.rectAreaLength!==m||g.hemiLength!==x||g.numDirectionalShadows!==y||g.numPointShadows!==_||g.numSpotShadows!==v||g.numSpotMaps!==w||g.numLightProbes!==S)&&(i.directional.length=l,i.spot.length=b,i.rectArea.length=m,i.point.length=p,i.hemi.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,g.directionalLength=l,g.pointLength=p,g.spotLength=b,g.rectAreaLength=m,g.hemiLength=x,g.numDirectionalShadows=y,g.numPointShadows=_,g.numSpotShadows=v,g.numSpotMaps=w,g.numLightProbes=S,i.version=W_++)}function c(h,u){let f=0,d=0,l=0,p=0,b=0,m=u.matrixWorldInverse;for(let x=0,y=h.length;x<y;x++){let _=h[x];if(_.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isSpotLight){let v=i.spot[l];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),l++}else if(_.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=i.hemi[b];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:i}}function y0(n){let t=new Y_(n),e=[],i=[],s=[];function r(d){f.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function c(d){s.push(d)}function h(){t.setup(e)}function u(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function q_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new y0(n),t.set(s,[a])):r>=o.length?(a=new y0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`,$_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],K_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],v0=new Me,uc=new G,Vu=new G;function j_(n,t,e){let i=new Oo,s=new Tt,r=new Tt,o=new Ye,a=new Ll,c=new Dl,h={},u=e.maxTextureSize,f={[mi]:Gn,[Gn]:mi,[Le]:Le},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),l=d.clone();l.defines.HORIZONTAL_PASS=1;let p=new Ke;p.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Qe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let x=this.type;this.render=function(M,S,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===fp&&(ue("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ts);let T=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ss),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=x!==this.type;N&&S.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(F=>F.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,F=M.length;O<F;O++){let V=M[O],B=V.shadow;if(B===void 0){ue("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let rt=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=rt,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Wo){if(V.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new gi(s.x,s.y,{format:wr,type:ws,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new qs(s.x,s.y,Li),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=_s,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Un,B.map.depthTexture.magFilter=Un}else V.isPointLight?(B.map=new Bh(s.x),B.map.depthTexture=new Al(s.x,ns)):(B.map=new gi(s.x,s.y),B.map.depthTexture=new qs(s.x,s.y,ns)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=_s,this.type===ts?(B.map.depthTexture.compareFunction=rt?Nh:Dh,B.map.depthTexture.minFilter=Pn,B.map.depthTexture.magFilter=Pn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Un,B.map.depthTexture.magFilter=Un);B.camera.updateProjectionMatrix()}let ft=B.map.isWebGLCubeRenderTarget?6:1;for(let ct=0;ct<ft;ct++){if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ct),n.clear();else{ct===0&&(n.setRenderTarget(B.map),n.clear());let it=B.getViewport(ct);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),R.viewport(o)}if(V.isPointLight){let it=B.camera,St=B.matrix,ee=V.distance||it.far;ee!==it.far&&(it.far=ee,it.updateProjectionMatrix()),uc.setFromMatrixPosition(V.matrixWorld),it.position.copy(uc),Vu.copy(it.position),Vu.add($_[ct]),it.up.copy(K_[ct]),it.lookAt(Vu),it.updateMatrixWorld(),St.makeTranslation(-uc.x,-uc.y,-uc.z),v0.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),B._frustum.setFromProjectionMatrix(v0,it.coordinateSystem,it.reversedDepth)}else B.updateMatrices(V);i=B.getFrustum(),v(S,g,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===Wo&&y(B,g),B.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(T,A,C)};function y(M,S){let g=t.update(b);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,l.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new gi(s.x,s.y,{format:wr,type:ws})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,g,d,b,null),l.uniforms.shadow_pass.value=M.mapPass.texture,l.uniforms.resolution.value=M.mapSize,l.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,g,l,b,null)}function _(M,S,g,T){let A=null,C=g.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)A=C;else if(A=g.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=A.uuid,N=S.uuid,O=h[R];O===void 0&&(O={},h[R]=O);let F=O[N];F===void 0&&(F=A.clone(),O[N]=F,S.addEventListener("dispose",w)),A=F}if(A.visible=S.visible,A.wireframe=S.wireframe,T===Wo?A.side=S.shadowSide!==null?S.shadowSide:S.side:A.side=S.shadowSide!==null?S.shadowSide:f[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,g.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=n.properties.get(A);R.light=g}return A}function v(M,S,g,T,A){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Wo)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,M.matrixWorld);let N=t.update(M),O=M.material;if(Array.isArray(O)){let F=N.groups;for(let V=0,B=F.length;V<B;V++){let X=F[V],rt=O[X.materialIndex];if(rt&&rt.visible){let ft=_(M,rt,T,A);M.onBeforeShadow(n,M,S,g,N,ft,X),n.renderBufferDirect(g,null,N,ft,M,X),M.onAfterShadow(n,M,S,g,N,ft,X)}}}else if(O.visible){let F=_(M,O,T,A);M.onBeforeShadow(n,M,S,g,N,F,null),n.renderBufferDirect(g,null,N,F,M,null),M.onAfterShadow(n,M,S,g,N,F,null)}}let R=M.children;for(let N=0,O=R.length;N<O;N++)v(R[N],S,g,T,A)}function w(M){M.target.removeEventListener("dispose",w);for(let g in h){let T=h[g],A=M.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function Q_(n,t){function e(){let H=!1,At=new Ye,at=null,Et=new Ye(0,0,0,0);return{setMask:function(It){at!==It&&!H&&(n.colorMask(It,It,It,It),at=It)},setLocked:function(It){H=It},setClear:function(It,gt,Ft,Xt,de){de===!0&&(It*=Xt,gt*=Xt,Ft*=Xt),At.set(It,gt,Ft,Xt),Et.equals(At)===!1&&(n.clearColor(It,gt,Ft,Xt),Et.copy(At))},reset:function(){H=!1,at=null,Et.set(-1,0,0,0)}}}function i(){let H=!1,At=!1,at=null,Et=null,It=null;return{setReversed:function(gt){if(At!==gt){let Ft=t.get("EXT_clip_control");gt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),At=gt;let Xt=It;It=null,this.setClear(Xt)}},getReversed:function(){return At},setTest:function(gt){gt?pt(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(gt){at!==gt&&!H&&(n.depthMask(gt),at=gt)},setFunc:function(gt){if(At&&(gt=Wp[gt]),Et!==gt){switch(gt){case pl:n.depthFunc(n.NEVER);break;case ml:n.depthFunc(n.ALWAYS);break;case gl:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case xl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=gt}},setLocked:function(gt){H=gt},setClear:function(gt){It!==gt&&(It=gt,At&&(gt=1-gt),n.clearDepth(gt))},reset:function(){H=!1,at=null,Et=null,It=null,At=!1}}}function s(){let H=!1,At=null,at=null,Et=null,It=null,gt=null,Ft=null,Xt=null,de=null;return{setTest:function(ye){H||(ye?pt(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(ye){At!==ye&&!H&&(n.stencilMask(ye),At=ye)},setFunc:function(ye,mn,sn){(at!==ye||Et!==mn||It!==sn)&&(n.stencilFunc(ye,mn,sn),at=ye,Et=mn,It=sn)},setOp:function(ye,mn,sn){(gt!==ye||Ft!==mn||Xt!==sn)&&(n.stencilOp(ye,mn,sn),gt=ye,Ft=mn,Xt=sn)},setLocked:function(ye){H=ye},setClear:function(ye){de!==ye&&(n.clearStencil(ye),de=ye)},reset:function(){H=!1,At=null,at=null,Et=null,It=null,gt=null,Ft=null,Xt=null,de=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,h=new WeakMap,u={},f={},d={},l=new WeakMap,p=[],b=null,m=!1,x=null,y=null,_=null,v=null,w=null,M=null,S=null,g=new Kt(0,0,0),T=0,A=!1,C=null,R=null,N=null,O=null,F=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(rt)[1]),B=X>=1):rt.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),B=X>=2);let ft=null,ct={},it=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),ee=new Ye().fromArray(it),zt=new Ye().fromArray(St);function tt(H,At,at,Et){let It=new Uint8Array(4),gt=n.createTexture();n.bindTexture(H,gt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<at;Ft++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(At,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(At+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return gt}let yt={};yt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(Vr),bt(!1),_t(du),pt(n.CULL_FACE),W(Ss);function pt(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function qt(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function re(H,At){return d[H]!==At?(n.bindFramebuffer(H,At),d[H]=At,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=At),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=At),!0):!1}function oe(H,At){let at=p,Et=!1;if(H){at=l.get(At),at===void 0&&(at=[],l.set(At,at));let It=H.textures;if(at.length!==It.length||at[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Ft=It.length;gt<Ft;gt++)at[gt]=n.COLOR_ATTACHMENT0+gt;at.length=It.length,Et=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,Et=!0);Et&&n.drawBuffers(at)}function ae(H){return b!==H?(n.useProgram(H),b=H,!0):!1}let ne={[mr]:n.FUNC_ADD,[dp]:n.FUNC_SUBTRACT,[pp]:n.FUNC_REVERSE_SUBTRACT};ne[mp]=n.MIN,ne[gp]=n.MAX;let ut={[xp]:n.ZERO,[_p]:n.ONE,[yp]:n.SRC_COLOR,[ul]:n.SRC_ALPHA,[Tp]:n.SRC_ALPHA_SATURATE,[bp]:n.DST_COLOR,[Mp]:n.DST_ALPHA,[vp]:n.ONE_MINUS_SRC_COLOR,[dl]:n.ONE_MINUS_SRC_ALPHA,[wp]:n.ONE_MINUS_DST_COLOR,[Sp]:n.ONE_MINUS_DST_ALPHA,[Ap]:n.CONSTANT_COLOR,[Ep]:n.ONE_MINUS_CONSTANT_COLOR,[Cp]:n.CONSTANT_ALPHA,[Rp]:n.ONE_MINUS_CONSTANT_ALPHA};function W(H,At,at,Et,It,gt,Ft,Xt,de,ye){if(H===Ss){m===!0&&(qt(n.BLEND),m=!1);return}if(m===!1&&(pt(n.BLEND),m=!0),H!==up){if(H!==x||ye!==A){if((y!==mr||w!==mr)&&(n.blendEquation(n.FUNC_ADD),y=mr,w=mr),ye)switch(H){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bs:n.blendFunc(n.ONE,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",H);break}else switch(H){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pu:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",H);break}_=null,v=null,M=null,S=null,g.set(0,0,0),T=0,x=H,A=ye}return}It=It||At,gt=gt||at,Ft=Ft||Et,(At!==y||It!==w)&&(n.blendEquationSeparate(ne[At],ne[It]),y=At,w=It),(at!==_||Et!==v||gt!==M||Ft!==S)&&(n.blendFuncSeparate(ut[at],ut[Et],ut[gt],ut[Ft]),_=at,v=Et,M=gt,S=Ft),(Xt.equals(g)===!1||de!==T)&&(n.blendColor(Xt.r,Xt.g,Xt.b,de),g.copy(Xt),T=de),x=H,A=!1}function Y(H,At){H.side===Le?qt(n.CULL_FACE):pt(n.CULL_FACE);let at=H.side===Gn;At&&(at=!at),bt(at),H.blending===Xs&&H.transparent===!1?W(Ss):W(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Et=H.stencilWrite;a.setTest(Et),Et&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),nt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(H){C!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),C=H)}function _t(H){H!==lp?(pt(n.CULL_FACE),H!==R&&(H===du?n.cullFace(n.BACK):H===hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),R=H}function Rt(H){H!==N&&(B&&n.lineWidth(H),N=H)}function nt(H,At,at){H?(pt(n.POLYGON_OFFSET_FILL),(O!==At||F!==at)&&(O=At,F=at,o.getReversed()&&(At=-At),n.polygonOffset(At,at))):qt(n.POLYGON_OFFSET_FILL)}function mt(H){H?pt(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function Bt(H){H===void 0&&(H=n.TEXTURE0+V-1),ft!==H&&(n.activeTexture(H),ft=H)}function k(H,At,at){at===void 0&&(ft===null?at=n.TEXTURE0+V-1:at=ft);let Et=ct[at];Et===void 0&&(Et={type:void 0,texture:void 0},ct[at]=Et),(Et.type!==H||Et.texture!==At)&&(ft!==at&&(n.activeTexture(at),ft=at),n.bindTexture(H,At||yt[H]),Et.type=H,Et.texture=At)}function Ht(){let H=ct[ft];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Nt(){try{n.compressedTexImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function E(){try{n.texSubImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function q(){try{n.texSubImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function Lt(){try{n.texStorage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function Ot(){try{n.texStorage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function dt(){try{n.texImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function xt(){try{n.texImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function Ut(H){return f[H]!==void 0?f[H]:n.getParameter(H)}function se(H,At){f[H]!==At&&(n.pixelStorei(H,At),f[H]=At)}function z(H){ee.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ee.copy(H))}function $(H){zt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),zt.copy(H))}function Q(H,At){let at=h.get(At);at===void 0&&(at=new WeakMap,h.set(At,at));let Et=at.get(H);Et===void 0&&(Et=n.getUniformBlockIndex(At,H.name),at.set(H,Et))}function vt(H,At){let Et=h.get(At).get(H);c.get(At)!==Et&&(n.uniformBlockBinding(At,Et,H.__bindingPointIndex),c.set(At,Et))}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},ft=null,ct={},d={},l=new WeakMap,p=[],b=null,m=!1,x=null,y=null,_=null,v=null,w=null,M=null,S=null,g=new Kt(0,0,0),T=0,A=!1,C=null,R=null,N=null,O=null,F=null,ee.set(0,0,n.canvas.width,n.canvas.height),zt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:qt,bindFramebuffer:re,drawBuffers:oe,useProgram:ae,setBlending:W,setMaterial:Y,setFlipSided:bt,setCullFace:_t,setLineWidth:Rt,setPolygonOffset:nt,setScissorTest:mt,activeTexture:Bt,bindTexture:k,unbindTexture:Ht,compressedTexImage2D:Nt,compressedTexImage3D:P,texImage2D:dt,texImage3D:xt,pixelStorei:se,getParameter:Ut,updateUBOMapping:Q,uniformBlockBinding:vt,texStorage2D:Lt,texStorage3D:Ot,texSubImage2D:E,texSubImage3D:q,compressedTexSubImage2D:K,compressedTexSubImage3D:ot,scissor:z,viewport:$,reset:kt}}function ty(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Tt,u=new WeakMap,f=new Set,d,l=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,E){return p?new OffscreenCanvas(P,E):Ra("canvas")}function m(P,E,q){let K=1,ot=Nt(P);if((ot.width>q||ot.height>q)&&(K=q/Math.max(ot.width,ot.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Lt=Math.floor(K*ot.width),Ot=Math.floor(K*ot.height);d===void 0&&(d=b(Lt,Ot));let dt=E?b(Lt,Ot):d;return dt.width=Lt,dt.height=Ot,dt.getContext("2d").drawImage(P,0,0,Lt,Ot),ue("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Lt+"x"+Ot+")."),dt}else return"data"in P&&ue("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function x(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,E,q,K,ot,Lt=!1){if(P!==null){if(n[P]!==void 0)return n[P];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ot;K&&(Ot=t.get("EXT_texture_norm16"),Ot||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=E;if(E===n.RED&&(q===n.FLOAT&&(dt=n.R32F),q===n.HALF_FLOAT&&(dt=n.R16F),q===n.UNSIGNED_BYTE&&(dt=n.R8),q===n.UNSIGNED_SHORT&&Ot&&(dt=Ot.R16_EXT),q===n.SHORT&&Ot&&(dt=Ot.R16_SNORM_EXT)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(dt=n.R8UI),q===n.UNSIGNED_SHORT&&(dt=n.R16UI),q===n.UNSIGNED_INT&&(dt=n.R32UI),q===n.BYTE&&(dt=n.R8I),q===n.SHORT&&(dt=n.R16I),q===n.INT&&(dt=n.R32I)),E===n.RG&&(q===n.FLOAT&&(dt=n.RG32F),q===n.HALF_FLOAT&&(dt=n.RG16F),q===n.UNSIGNED_BYTE&&(dt=n.RG8),q===n.UNSIGNED_SHORT&&Ot&&(dt=Ot.RG16_EXT),q===n.SHORT&&Ot&&(dt=Ot.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(dt=n.RG8UI),q===n.UNSIGNED_SHORT&&(dt=n.RG16UI),q===n.UNSIGNED_INT&&(dt=n.RG32UI),q===n.BYTE&&(dt=n.RG8I),q===n.SHORT&&(dt=n.RG16I),q===n.INT&&(dt=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),q===n.UNSIGNED_INT&&(dt=n.RGB32UI),q===n.BYTE&&(dt=n.RGB8I),q===n.SHORT&&(dt=n.RGB16I),q===n.INT&&(dt=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),q===n.UNSIGNED_INT&&(dt=n.RGBA32UI),q===n.BYTE&&(dt=n.RGBA8I),q===n.SHORT&&(dt=n.RGBA16I),q===n.INT&&(dt=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_SHORT&&Ot&&(dt=Ot.RGB16_EXT),q===n.SHORT&&Ot&&(dt=Ot.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),E===n.RGBA){let xt=Lt?Ca:Re.getTransfer(ot);q===n.FLOAT&&(dt=n.RGBA32F),q===n.HALF_FLOAT&&(dt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(dt=xt===ze?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Ot&&(dt=Ot.RGBA16_EXT),q===n.SHORT&&Ot&&(dt=Ot.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function w(P,E){let q;return P?E===null||E===ns||E===Yo?q=n.DEPTH24_STENCIL8:E===Li?q=n.DEPTH32F_STENCIL8:E===Xo&&(q=n.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ns||E===Yo?q=n.DEPTH_COMPONENT24:E===Li?q=n.DEPTH_COMPONENT32F:E===Xo&&(q=n.DEPTH_COMPONENT16),q}function M(P,E){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==Pn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){let E=P.target;E.removeEventListener("dispose",S),T(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function g(P){let E=P.target;E.removeEventListener("dispose",g),C(E)}function T(P){let E=i.get(P);if(E.__webglInit===void 0)return;let q=P.source,K=l.get(q);if(K){let ot=K[E.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&A(P),Object.keys(K).length===0&&l.delete(q)}i.remove(P)}function A(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let q=P.source,K=l.get(q);delete K[E.__cacheKey],o.memory.textures--}function C(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let ot=0;ot<E.__webglFramebuffer[K].length;ot++)n.deleteFramebuffer(E.__webglFramebuffer[K][ot]);else n.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)n.deleteFramebuffer(E.__webglFramebuffer[K]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=P.textures;for(let K=0,ot=q.length;K<ot;K++){let Lt=i.get(q[K]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),o.memory.textures--),i.remove(q[K])}i.remove(P)}let R=0;function N(){R=0}function O(){return R}function F(P){R=P}function V(){let P=R;return P>=s.maxTextures&&ue("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function B(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function X(P,E){let q=i.get(P);if(P.isVideoTexture&&k(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let K=P.image;if(K===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{qt(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function rt(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){qt(q,P,E);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function ft(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){qt(q,P,E);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function ct(P,E){let q=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&q.__version!==P.version){re(q,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}let it={[Ri]:n.REPEAT,[ms]:n.CLAMP_TO_EDGE,[qn]:n.MIRRORED_REPEAT},St={[Un]:n.NEAREST,[Lp]:n.NEAREST_MIPMAP_NEAREST,[sc]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Jl]:n.LINEAR_MIPMAP_NEAREST,[Sr]:n.LINEAR_MIPMAP_LINEAR},ee={[Up]:n.NEVER,[kp]:n.ALWAYS,[Fp]:n.LESS,[Dh]:n.LEQUAL,[Op]:n.EQUAL,[Nh]:n.GEQUAL,[Bp]:n.GREATER,[zp]:n.NOTEQUAL};function zt(P,E){if(E.type===Li&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Pn||E.magFilter===Jl||E.magFilter===sc||E.magFilter===Sr||E.minFilter===Pn||E.minFilter===Jl||E.minFilter===sc||E.minFilter===Sr)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,it[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,it[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,it[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,St[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,St[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ee[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Un||E.minFilter!==sc&&E.minFilter!==Sr||E.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function tt(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));let K=E.source,ot=l.get(K);ot===void 0&&(ot={},l.set(K,ot));let Lt=B(E);if(Lt!==P.__cacheKey){ot[Lt]===void 0&&(ot[Lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ot[Lt].usedTimes++;let Ot=ot[P.__cacheKey];Ot!==void 0&&(ot[P.__cacheKey].usedTimes--,Ot.usedTimes===0&&A(E)),P.__cacheKey=Lt,P.__webglTexture=ot[Lt].texture}return q}function yt(P,E,q){return Math.floor(Math.floor(P/q)/E)}function pt(P,E,q,K){let Lt=P.updateRanges;if(Lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,K,E.data);else{Lt.sort((se,z)=>se.start-z.start);let Ot=0;for(let se=1;se<Lt.length;se++){let z=Lt[Ot],$=Lt[se],Q=z.start+z.count,vt=yt($.start,E.width,4),kt=yt(z.start,E.width,4);$.start<=Q+1&&vt===kt&&yt($.start+$.count-1,E.width,4)===vt?z.count=Math.max(z.count,$.start+$.count-z.start):(++Ot,Lt[Ot]=$)}Lt.length=Ot+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),xt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let se=0,z=Lt.length;se<z;se++){let $=Lt[se],Q=Math.floor($.start/4),vt=Math.ceil($.count/4),kt=Q%E.width,H=Math.floor(Q/E.width),At=vt,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,kt,H,At,at,q,K,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function qt(P,E,q){let K=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=n.TEXTURE_3D);let ot=tt(P,E),Lt=E.source;e.bindTexture(K,P.__webglTexture,n.TEXTURE0+q);let Ot=i.get(Lt);if(Lt.version!==Ot.__version||ot===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let at=Re.getPrimaries(Re.workingColorSpace),Et=E.colorSpace===Zs?null:Re.getPrimaries(E.colorSpace),It=E.colorSpace===Zs||at===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let xt=m(E.image,!1,s.maxTextureSize);xt=Ht(E,xt);let Ut=r.convert(E.format,E.colorSpace),se=r.convert(E.type),z=v(E.internalFormat,Ut,se,E.normalized,E.colorSpace,E.isVideoTexture);zt(K,E);let $,Q=E.mipmaps,vt=E.isVideoTexture!==!0,kt=Ot.__version===void 0||ot===!0,H=Lt.dataReady,At=M(E,xt);if(E.isDepthTexture)z=w(E.format===br,E.type),kt&&(vt?e.texStorage2D(n.TEXTURE_2D,1,z,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,z,xt.width,xt.height,0,Ut,se,null));else if(E.isDataTexture)if(Q.length>0){vt&&kt&&e.texStorage2D(n.TEXTURE_2D,At,z,Q[0].width,Q[0].height);for(let at=0,Et=Q.length;at<Et;at++)$=Q[at],vt?H&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,$.width,$.height,Ut,se,$.data):e.texImage2D(n.TEXTURE_2D,at,z,$.width,$.height,0,Ut,se,$.data);E.generateMipmaps=!1}else vt?(kt&&e.texStorage2D(n.TEXTURE_2D,At,z,xt.width,xt.height),H&&pt(E,xt,Ut,se)):e.texImage2D(n.TEXTURE_2D,0,z,xt.width,xt.height,0,Ut,se,xt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){vt&&kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,z,Q[0].width,Q[0].height,xt.depth);for(let at=0,Et=Q.length;at<Et;at++)if($=Q[at],E.format!==Di)if(Ut!==null)if(vt){if(H)if(E.layerUpdates.size>0){let It=Fu($.width,$.height,E.format,E.type);for(let gt of E.layerUpdates){let Ft=$.data.subarray(gt*It/$.data.BYTES_PER_ELEMENT,(gt+1)*It/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,gt,$.width,$.height,1,Ut,Ft)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,xt.depth,Ut,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,z,$.width,$.height,xt.depth,0,$.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,xt.depth,Ut,se,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,z,$.width,$.height,xt.depth,0,Ut,se,$.data)}else{vt&&kt&&e.texStorage2D(n.TEXTURE_2D,At,z,Q[0].width,Q[0].height);for(let at=0,Et=Q.length;at<Et;at++)$=Q[at],E.format!==Di?Ut!==null?vt?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,$.width,$.height,Ut,$.data):e.compressedTexImage2D(n.TEXTURE_2D,at,z,$.width,$.height,0,$.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?H&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,$.width,$.height,Ut,se,$.data):e.texImage2D(n.TEXTURE_2D,at,z,$.width,$.height,0,Ut,se,$.data)}else if(E.isDataArrayTexture)if(vt){if(kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,z,xt.width,xt.height,xt.depth),H)if(E.layerUpdates.size>0){let at=Fu(xt.width,xt.height,E.format,E.type);for(let Et of E.layerUpdates){let It=xt.data.subarray(Et*at/xt.data.BYTES_PER_ELEMENT,(Et+1)*at/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Et,xt.width,xt.height,1,Ut,se,It)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ut,se,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,z,xt.width,xt.height,xt.depth,0,Ut,se,xt.data);else if(E.isData3DTexture)vt?(kt&&e.texStorage3D(n.TEXTURE_3D,At,z,xt.width,xt.height,xt.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ut,se,xt.data)):e.texImage3D(n.TEXTURE_3D,0,z,xt.width,xt.height,xt.depth,0,Ut,se,xt.data);else if(E.isFramebufferTexture){if(kt)if(vt)e.texStorage2D(n.TEXTURE_2D,At,z,xt.width,xt.height);else{let at=xt.width,Et=xt.height;for(let It=0;It<At;It++)e.texImage2D(n.TEXTURE_2D,It,z,at,Et,0,Ut,se,null),at>>=1,Et>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),xt.parentNode!==at){at.appendChild(xt),f.add(E),at.onpaint=Et=>{let It=Et.changedElements;for(let gt of f)It.includes(gt.image)&&(gt.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xt);else{let It=n.RGBA,gt=n.RGBA,Ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,It,gt,Ft,xt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Q.length>0){if(vt&&kt){let at=Nt(Q[0]);e.texStorage2D(n.TEXTURE_2D,At,z,at.width,at.height)}for(let at=0,Et=Q.length;at<Et;at++)$=Q[at],vt?H&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Ut,se,$):e.texImage2D(n.TEXTURE_2D,at,z,Ut,se,$);E.generateMipmaps=!1}else if(vt){if(kt){let at=Nt(xt);e.texStorage2D(n.TEXTURE_2D,At,z,at.width,at.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,se,xt)}else e.texImage2D(n.TEXTURE_2D,0,z,Ut,se,xt);x(E)&&y(K),Ot.__version=Lt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function re(P,E,q){if(E.image.length!==6)return;let K=tt(P,E),ot=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let Lt=i.get(ot);if(ot.version!==Lt.__version||K===!0){e.activeTexture(n.TEXTURE0+q);let Ot=Re.getPrimaries(Re.workingColorSpace),dt=E.colorSpace===Zs?null:Re.getPrimaries(E.colorSpace),xt=E.colorSpace===Zs||Ot===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ut=E.isCompressedTexture||E.image[0].isCompressedTexture,se=E.image[0]&&E.image[0].isDataTexture,z=[];for(let gt=0;gt<6;gt++)!Ut&&!se?z[gt]=m(E.image[gt],!0,s.maxCubemapSize):z[gt]=se?E.image[gt].image:E.image[gt],z[gt]=Ht(E,z[gt]);let $=z[0],Q=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),kt=v(E.internalFormat,Q,vt,E.normalized,E.colorSpace),H=E.isVideoTexture!==!0,At=Lt.__version===void 0||K===!0,at=ot.dataReady,Et=M(E,$);zt(n.TEXTURE_CUBE_MAP,E);let It;if(Ut){H&&At&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,kt,$.width,$.height);for(let gt=0;gt<6;gt++){It=z[gt].mipmaps;for(let Ft=0;Ft<It.length;Ft++){let Xt=It[Ft];E.format!==Di?Q!==null?H?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft,0,0,Xt.width,Xt.height,Q,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft,kt,Xt.width,Xt.height,0,Xt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft,0,0,Xt.width,Xt.height,Q,vt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft,kt,Xt.width,Xt.height,0,Q,vt,Xt.data)}}}else{if(It=E.mipmaps,H&&At){It.length>0&&Et++;let gt=Nt(z[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,kt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(se){H?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,z[gt].width,z[gt].height,Q,vt,z[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,kt,z[gt].width,z[gt].height,0,Q,vt,z[gt].data);for(let Ft=0;Ft<It.length;Ft++){let de=It[Ft].image[gt].image;H?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft+1,0,0,de.width,de.height,Q,vt,de.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft+1,kt,de.width,de.height,0,Q,vt,de.data)}}else{H?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Q,vt,z[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,kt,Q,vt,z[gt]);for(let Ft=0;Ft<It.length;Ft++){let Xt=It[Ft];H?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft+1,0,0,Q,vt,Xt.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft+1,kt,Q,vt,Xt.image[gt])}}}x(E)&&y(n.TEXTURE_CUBE_MAP),Lt.__version=ot.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function oe(P,E,q,K,ot,Lt){let Ot=r.convert(q.format,q.colorSpace),dt=r.convert(q.type),xt=v(q.internalFormat,Ot,dt,q.normalized,q.colorSpace),Ut=i.get(E),se=i.get(q);if(se.__renderTarget=E,!Ut.__hasExternalTextures){let z=Math.max(1,E.width>>Lt),$=Math.max(1,E.height>>Lt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,Lt,xt,z,$,E.depth,0,Ot,dt,null):e.texImage2D(ot,Lt,xt,z,$,0,Ot,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Bt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ot,se.__webglTexture,0,mt(E)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ot,se.__webglTexture,Lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(P,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let K=E.depthTexture,ot=K&&K.isDepthTexture?K.type:null,Lt=w(E.stencilBuffer,ot),Ot=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Bt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(E),Lt,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(E),Lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,P)}else{let K=E.textures;for(let ot=0;ot<K.length;ot++){let Lt=K[ot],Ot=r.convert(Lt.format,Lt.colorSpace),dt=r.convert(Lt.type),xt=v(Lt.internalFormat,Ot,dt,Lt.normalized,Lt.colorSpace);Bt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(E),xt,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(E),xt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,xt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(P,E,q){let K=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(E.depthTexture);if(ot.__renderTarget=E,(!ot.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),K){if(ot.__webglInit===void 0&&(ot.__webglInit=!0,E.depthTexture.addEventListener("dispose",S)),ot.__webglTexture===void 0){ot.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),zt(n.TEXTURE_CUBE_MAP,E.depthTexture);let Ut=r.convert(E.depthTexture.format),se=r.convert(E.depthTexture.type),z;E.depthTexture.format===_s?z=n.DEPTH_COMPONENT24:E.depthTexture.format===br&&(z=n.DEPTH24_STENCIL8);for(let $=0;$<6;$++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,z,E.width,E.height,0,Ut,se,null)}}else X(E.depthTexture,0);let Lt=ot.__webglTexture,Ot=mt(E),dt=K?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,xt=E.depthTexture.format===br?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===_s)Bt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,dt,Lt,0,Ot):n.framebufferTexture2D(n.FRAMEBUFFER,xt,dt,Lt,0);else if(E.depthTexture.format===br)Bt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,dt,Lt,0,Ot):n.framebufferTexture2D(n.FRAMEBUFFER,xt,dt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(P){let E=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){let ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",ot)};K.addEventListener("dispose",ot),E.__depthDisposeCallback=ot}E.__boundDepthTexture=K}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let K=0;K<6;K++)ne(E.__webglFramebuffer[K],P,K);else{let K=P.texture.mipmaps;K&&K.length>0?ne(E.__webglFramebuffer[0],P,0):ne(E.__webglFramebuffer,P,0)}else if(q){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=n.createRenderbuffer(),ae(E.__webglDepthbuffer[K],P,!1);else{let ot=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=E.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Lt)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ae(E.__webglDepthbuffer,P,!1);else{let ot=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Lt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function W(P,E,q){let K=i.get(P);E!==void 0&&oe(K.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ut(P)}function Y(P){let E=P.texture,q=i.get(P),K=i.get(E);P.addEventListener("dispose",g);let ot=P.textures,Lt=P.isWebGLCubeRenderTarget===!0,Ot=ot.length>1;if(Ot||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=E.version,o.memory.textures++),Lt){q.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[dt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)q.__webglFramebuffer[dt][xt]=n.createFramebuffer()}else q.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)q.__webglFramebuffer[dt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let dt=0,xt=ot.length;dt<xt;dt++){let Ut=i.get(ot[dt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Bt(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let dt=0;dt<ot.length;dt++){let xt=ot[dt];q.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[dt]);let Ut=r.convert(xt.format,xt.colorSpace),se=r.convert(xt.type),z=v(xt.internalFormat,Ut,se,xt.normalized,xt.colorSpace,P.isXRRenderTarget===!0),$=mt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,z,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,q.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),zt(n.TEXTURE_CUBE_MAP,E);for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)oe(q.__webglFramebuffer[dt][xt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else oe(q.__webglFramebuffer[dt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);x(E)&&y(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let dt=0,xt=ot.length;dt<xt;dt++){let Ut=ot[dt],se=i.get(Ut),z=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(z,se.__webglTexture),zt(z,Ut),oe(q.__webglFramebuffer,P,Ut,n.COLOR_ATTACHMENT0+dt,z,0),x(Ut)&&y(z)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,K.__webglTexture),zt(dt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)oe(q.__webglFramebuffer[xt],P,E,n.COLOR_ATTACHMENT0,dt,xt);else oe(q.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,dt,0);x(E)&&y(dt),e.unbindTexture()}P.depthBuffer&&ut(P)}function bt(P){let E=P.textures;for(let q=0,K=E.length;q<K;q++){let ot=E[q];if(x(ot)){let Lt=_(P),Ot=i.get(ot).__webglTexture;e.bindTexture(Lt,Ot),y(Lt),e.unbindTexture()}}}let _t=[],Rt=[];function nt(P){if(P.samples>0){if(Bt(P)===!1){let E=P.textures,q=P.width,K=P.height,ot=n.COLOR_BUFFER_BIT,Lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(P),dt=E.length>1;if(dt)for(let Ut=0;Ut<E.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);let xt=P.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Ut=0;Ut<E.length;Ut++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ut]);let se=i.get(E[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,q,K,0,0,q,K,ot,n.NEAREST),c===!0&&(_t.length=0,Rt.length=0,_t.push(n.COLOR_ATTACHMENT0+Ut),P.depthBuffer&&P.resolveDepthBuffer===!1&&(_t.push(Lt),Rt.push(Lt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Rt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Ut=0;Ut<E.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ut]);let se=i.get(E[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,se,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function mt(P){return Math.min(s.maxSamples,P.samples)}function Bt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function k(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Ht(P,E){let q=P.colorSpace,K=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Ea&&q!==Zs&&(Re.getTransfer(q)===ze?(K!==Di||ot!==ci)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",q)),E}function Nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.getTextureUnits=O,this.setTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=rt,this.setTexture3D=ft,this.setTextureCube=ct,this.rebindTextures=W,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Bt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function ey(n,t){function e(i,s=Zs){let r,o=Re.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===Kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Au)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wu)return n.BYTE;if(i===Tu)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===$l)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===ws)return n.HALF_FLOAT;if(i===Cu)return n.ALPHA;if(i===Ru)return n.RGB;if(i===Di)return n.RGBA;if(i===_s)return n.DEPTH_COMPONENT;if(i===br)return n.DEPTH_STENCIL;if(i===Ql)return n.RED;if(i===th)return n.RED_INTEGER;if(i===wr)return n.RG;if(i===eh)return n.RG_INTEGER;if(i===nh)return n.RGBA_INTEGER;if(i===rc||i===oc||i===ac||i===cc)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ih||i===sh||i===rh||i===oh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===ch||i===lh||i===hh||i===fh||i===lc||i===uh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ah||i===ch)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hh)return r.COMPRESSED_R11_EAC;if(i===fh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===lc)return r.COMPRESSED_RG11_EAC;if(i===uh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===yh||i===vh||i===Mh||i===Sh||i===bh||i===wh||i===Th||i===Ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_h)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ah)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eh||i===Ch||i===Rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Eh)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ph||i===Ih||i===hc||i===Lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new dn({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qe(new ie(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends ys{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,d=null,l=null,p=null,b=typeof XRWebGLBinding<"u",m=new $u,x={},y=e.getContextAttributes(),_=null,v=null,w=[],M=[],S=new Tt,g=null,T=new ln;T.viewport=new Ye;let A=new ln;A.viewport=new Ye;let C=[T,A],R=new Yl,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let yt=w[tt];return yt===void 0&&(yt=new No,w[tt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(tt){let yt=w[tt];return yt===void 0&&(yt=new No,w[tt]=yt),yt.getGripSpace()},this.getHand=function(tt){let yt=w[tt];return yt===void 0&&(yt=new No,w[tt]=yt),yt.getHandSpace()};function F(tt){let yt=M.indexOf(tt.inputSource);if(yt===-1)return;let pt=w[yt];pt!==void 0&&(pt.update(tt.inputSource,tt.frame,h||o),pt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",B);for(let tt=0;tt<w.length;tt++){let yt=M[tt];yt!==null&&(M[tt]=null,w[tt].disconnect(yt))}N=null,O=null,m.reset();for(let tt in x)delete x[tt];t.setRenderTarget(_),l=null,d=null,f=null,s=null,v=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(g),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,qt=null,re=null;y.depth&&(re=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?br:_s,qt=y.stencil?Yo:ns);let oe={colorFormat:e.RGBA8,depthFormat:re,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(oe),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new gi(d.textureWidth,d.textureHeight,{format:Di,type:ci,depthTexture:new qs(d.textureWidth,d.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new gi(l.framebufferWidth,l.framebufferHeight,{format:Di,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(tt){for(let yt=0;yt<tt.removed.length;yt++){let pt=tt.removed[yt],qt=M.indexOf(pt);qt>=0&&(M[qt]=null,w[qt].disconnect(pt))}for(let yt=0;yt<tt.added.length;yt++){let pt=tt.added[yt],qt=M.indexOf(pt);if(qt===-1){for(let oe=0;oe<w.length;oe++)if(oe>=M.length){M.push(pt),qt=oe;break}else if(M[oe]===null){M[oe]=pt,qt=oe;break}if(qt===-1)break}let re=w[qt];re&&re.connect(pt)}}let X=new G,rt=new G;function ft(tt,yt,pt){X.setFromMatrixPosition(yt.matrixWorld),rt.setFromMatrixPosition(pt.matrixWorld);let qt=X.distanceTo(rt),re=yt.projectionMatrix.elements,oe=pt.projectionMatrix.elements,ae=re[14]/(re[10]-1),ne=re[14]/(re[10]+1),ut=(re[9]+1)/re[5],W=(re[9]-1)/re[5],Y=(re[8]-1)/re[0],bt=(oe[8]+1)/oe[0],_t=ae*Y,Rt=ae*bt,nt=qt/(-Y+bt),mt=nt*-Y;if(yt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(mt),tt.translateZ(nt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),re[10]===-1)tt.projectionMatrix.copy(yt.projectionMatrix),tt.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{let Bt=ae+nt,k=ne+nt,Ht=_t-mt,Nt=Rt+(qt-mt),P=ut*ne/k*Bt,E=W*ne/k*Bt;tt.projectionMatrix.makePerspective(Ht,Nt,P,E,Bt,k),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function ct(tt,yt){yt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(yt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let yt=tt.near,pt=tt.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),R.near=A.near=T.near=yt,R.far=A.far=T.far=pt,(N!==R.near||O!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,O=R.far),R.layers.mask=tt.layers.mask|6,T.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let qt=tt.parent,re=R.cameras;ct(R,qt);for(let oe=0;oe<re.length;oe++)ct(re[oe],qt);re.length===2?ft(R,T,A):R.projectionMatrix.copy(T.projectionMatrix),it(tt,R,qt)};function it(tt,yt,pt){pt===null?tt.matrix.copy(yt.matrixWorld):(tt.matrix.copy(pt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(yt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(yt.projectionMatrix),tt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Io*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&l===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(tt){return x[tt]};let St=null;function ee(tt,yt){if(u=yt.getViewerPose(h||o),p=yt,u!==null){let pt=u.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let qt=!1;pt.length!==R.cameras.length&&(R.cameras.length=0,qt=!0);for(let ne=0;ne<pt.length;ne++){let ut=pt[ne],W=null;if(l!==null)W=l.getViewport(ut);else{let bt=f.getViewSubImage(d,ut);W=bt.viewport,ne===0&&(t.setRenderTargetTextures(v,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(v))}let Y=C[ne];Y===void 0&&(Y=new ln,Y.layers.enable(ne),Y.viewport=new Ye,C[ne]=Y),Y.matrix.fromArray(ut.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ut.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(W.x,W.y,W.width,W.height),ne===0&&(R.matrix.copy(Y.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),qt===!0&&R.cameras.push(Y)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let ne=f.getDepthInformation(pt[0]);ne&&ne.isValid&&ne.texture&&m.init(ne,s.renderState)}if(re&&re.includes("camera-access")&&b){t.state.unbindTexture(),f=i.getBinding();for(let ne=0;ne<pt.length;ne++){let ut=pt[ne].camera;if(ut){let W=x[ut];W||(W=new ka,x[ut]=W);let Y=f.getCameraImage(ut);W.sourceTexture=Y}}}}for(let pt=0;pt<w.length;pt++){let qt=M[pt],re=w[pt];qt!==null&&re!==void 0&&re.update(qt,yt,h||o)}St&&St(tt,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),p=null}let zt=new M0;zt.setAnimationLoop(ee),this.setAnimationLoop=function(tt){St=tt},this.dispose=function(){}}},sy=new Me,E0=new pe;E0.set(-1,0,0,0,1,0,0,0,1);function ry(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Du(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,_,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&l(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),b(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,y,_):x.isSpriteMaterial?h(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Gn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Gn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(E0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,y,_){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=_*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function l(m,x,y){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Gn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function b(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function oy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let M=w.program;i.uniformBlockBinding(v,M)}function h(v,w){let M=s[v.id];M===void 0&&(m(v),M=u(v),s[v.id]=M,v.addEventListener("dispose",y));let S=w.program;i.updateUBOMapping(v,S);let g=t.render.frame;r[v.id]!==g&&(d(v),r[v.id]=g)}function u(v){let w=f();v.__bindingPointIndex=w;let M=n.createBuffer(),S=v.__size,g=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,g),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return fe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],M=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let g=0,T=M.length;g<T;g++){let A=M[g];if(Array.isArray(A))for(let C=0,R=A.length;C<R;C++)l(A[C],g,C,S);else l(A,g,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(v,w,M,S){if(b(v,w,M,S)===!0){let g=v.__offset,T=v.value;if(Array.isArray(T)){let A=0;for(let C=0;C<T.length;C++){let R=T[C],N=x(R);p(R,v.__data,A),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(A+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(T,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,g,v.__data)}}function p(v,w,M){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,M)}function b(v,w,M,S){let g=v.value,T=w+"_"+M;if(S[T]===void 0)return typeof g=="number"||typeof g=="boolean"?S[T]=g:ArrayBuffer.isView(g)?S[T]=g.slice():S[T]=g.clone(),!0;{let A=S[T];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return S[T]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function m(v){let w=v.uniforms,M=0,S=16;for(let T=0,A=w.length;T<A;T++){let C=Array.isArray(w[T])?w[T]:[w[T]];for(let R=0,N=C.length;R<N;R++){let O=C[R],F=Array.isArray(O.value)?O.value:[O.value];for(let V=0,B=F.length;V<B;V++){let X=F[V],rt=x(X),ft=M%S,ct=ft%rt.boundary,it=ft+ct;M+=ct,it!==0&&S-it<rt.storage&&(M+=S-it),O.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=rt.storage}}}let g=M%S;return g>0&&(M+=S-g),v.__size=M,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",v),w}function y(v){let w=v.target;w.removeEventListener("dispose",y);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function _(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:h,dispose:_}}var ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;function cy(){return Ts===null&&(Ts=new Ba(ay,16,16,wr,ws),Ts.name="DFG_LUT",Ts.minFilter=Pn,Ts.magFilter=Pn,Ts.wrapS=ms,Ts.wrapT=ms,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var Ar=class{constructor(t={}){let{canvas:e=Gp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:l=ci}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let b=l,m=new Set([nh,eh,th]),x=new Set([ci,ns,Xo,Yo,Kl,jl]),y=new Uint32Array(4),_=new Int32Array(4),v=new G,w=null,M=null,S=[],g=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,R=null,N=null,O=null,F=null;this._outputColorSpace=$e;let V=0,B=0,X=null,rt=-1,ft=null,ct=new Ye,it=new Ye,St=null,ee=new Kt(0),zt=0,tt=e.width,yt=e.height,pt=1,qt=null,re=null,oe=new Ye(0,0,tt,yt),ae=new Ye(0,0,tt,yt),ne=!1,ut=new Oo,W=!1,Y=!1,bt=new Me,_t=new G,Rt=new Ye,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Bt(){return X===null?pt:1}let k=i;function Ht(I,Z){return e.getContext(I,Z)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",ye,!1),e.addEventListener("webglcontextcreationerror",mn,!1),k===null){let Z="webgl2";if(k=Ht(Z,I),k===null)throw Ht(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(I){throw fe("WebGLRenderer: "+I.message),I}let Nt,P,E,q,K,ot,Lt,Ot,dt,xt,Ut,se,z,$,Q,vt,kt,H,At,at,Et,It,gt;function Ft(){Nt=new m3(k),Nt.init(),Et=new ey(k,Nt),P=new a3(k,Nt,t,Et),E=new Q_(k,Nt),P.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),N=k.createFramebuffer(),O=k.createFramebuffer(),F=k.createFramebuffer(),q=new _3(k),K=new z_,ot=new ty(k,Nt,E,K,P,Et,q),Lt=new p3(A),Ot=new S2(k),It=new r3(k,Ot),dt=new g3(k,Ot,q,It),xt=new v3(k,dt,Ot,It,q),H=new y3(k,P,ot),Q=new c3(K),Ut=new B_(A,Lt,Nt,P,It,Q),se=new ry(A,K),z=new G_,$=new q_(Nt),kt=new s3(A,Lt,E,xt,p,c),vt=new j_(A,xt,P),gt=new oy(k,q,P,E),At=new o3(k,Nt,q),at=new x3(k,Nt,q),q.programs=Ut.programs,A.capabilities=P,A.extensions=Nt,A.properties=K,A.renderLists=z,A.shadowMap=vt,A.state=E,A.info=q}Ft(),b!==ci&&(T=new S3(b,e.width,e.height,a,s,r));let Xt=new Ku(A,k);this.xr=Xt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=Nt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Nt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(I){I!==void 0&&(pt=I,this.setSize(tt,yt,!1))},this.getSize=function(I){return I.set(tt,yt)},this.setSize=function(I,Z,lt=!0){if(Xt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=I,yt=Z,e.width=Math.floor(I*pt),e.height=Math.floor(Z*pt),lt===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(tt*pt,yt*pt).floor()},this.setDrawingBufferSize=function(I,Z,lt){tt=I,yt=Z,pt=lt,e.width=Math.floor(I*lt),e.height=Math.floor(Z*lt),this.setViewport(0,0,I,Z)},this.setEffects=function(I){if(b===ci){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Z=0;Z<I.length;Z++)if(I[Z].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ct)},this.getViewport=function(I){return I.copy(oe)},this.setViewport=function(I,Z,lt,L){I.isVector4?oe.set(I.x,I.y,I.z,I.w):oe.set(I,Z,lt,L),E.viewport(ct.copy(oe).multiplyScalar(pt).round())},this.getScissor=function(I){return I.copy(ae)},this.setScissor=function(I,Z,lt,L){I.isVector4?ae.set(I.x,I.y,I.z,I.w):ae.set(I,Z,lt,L),E.scissor(it.copy(ae).multiplyScalar(pt).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(I){E.setScissorTest(ne=I)},this.setOpaqueSort=function(I){qt=I},this.setTransparentSort=function(I){re=I},this.getClearColor=function(I){return I.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,lt=!0){let L=0;if(I){let U=!1;if(X!==null){let J=X.texture.format;U=m.has(J)}if(U){let J=X.texture.type,et=x.has(J),ht=kt.getClearColor(),Ct=kt.getClearAlpha(),Mt=ht.r,Vt=ht.g,Pt=ht.b;et?(y[0]=Mt,y[1]=Vt,y[2]=Pt,y[3]=Ct,k.clearBufferuiv(k.COLOR,0,y)):(_[0]=Mt,_[1]=Vt,_[2]=Pt,_[3]=Ct,k.clearBufferiv(k.COLOR,0,_))}else L|=k.COLOR_BUFFER_BIT}Z&&(L|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(L|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&k.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",mn,!1),kt.dispose(),z.dispose(),$.dispose(),K.dispose(),Lt.dispose(),xt.dispose(),It.dispose(),gt.dispose(),Ut.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",co),Xt.removeEventListener("sessionend",lo),bi.stop()};function de(I){I.preventDefault(),Pa("WebGLRenderer: Context Lost."),C=!0}function ye(){Pa("WebGLRenderer: Context Restored."),C=!1;let I=q.autoReset,Z=vt.enabled,lt=vt.autoUpdate,L=vt.needsUpdate,U=vt.type;Ft(),q.autoReset=I,vt.enabled=Z,vt.autoUpdate=lt,vt.needsUpdate=L,vt.type=U}function mn(I){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function sn(I){let Z=I.target;Z.removeEventListener("dispose",sn),We(Z)}function We(I){Si(I),K.remove(I)}function Si(I){let Z=K.get(I).programs;Z!==void 0&&(Z.forEach(function(lt){Ut.releaseProgram(lt)}),I.isShaderMaterial&&Ut.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,lt,L,U,J){Z===null&&(Z=nt);let et=U.isMesh&&U.matrixWorld.determinantAffine()<0,ht=sr(I,Z,lt,L,U);E.setMaterial(L,et);let Ct=lt.index,Mt=1;if(L.wireframe===!0){if(Ct=dt.getWireframeAttribute(lt),Ct===void 0)return;Mt=2}let Vt=lt.drawRange,Pt=lt.attributes.position,Dt=Vt.start*Mt,ce=(Vt.start+Vt.count)*Mt;J!==null&&(Dt=Math.max(Dt,J.start*Mt),ce=Math.min(ce,(J.start+J.count)*Mt)),Ct!==null?(Dt=Math.max(Dt,0),ce=Math.min(ce,Ct.count)):Pt!=null&&(Dt=Math.max(Dt,0),ce=Math.min(ce,Pt.count));let be=ce-Dt;if(be<0||be===1/0)return;It.setup(U,L,ht,lt,Ct);let Se,ge=At;if(Ct!==null&&(Se=Ot.get(Ct),ge=at,ge.setIndex(Se)),U.isMesh)L.wireframe===!0?(E.setLineWidth(L.wireframeLinewidth*Bt()),ge.setMode(k.LINES)):ge.setMode(k.TRIANGLES);else if(U.isLine){let Ne=L.linewidth;Ne===void 0&&(Ne=1),E.setLineWidth(Ne*Bt()),U.isLineSegments?ge.setMode(k.LINES):U.isLineLoop?ge.setMode(k.LINE_LOOP):ge.setMode(k.LINE_STRIP)}else U.isPoints?ge.setMode(k.POINTS):U.isSprite&&ge.setMode(k.TRIANGLES);if(U.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))ge.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ne=U._multiDrawStarts,Qt=U._multiDrawCounts,En=U._multiDrawCount,ve=Ct?Ot.get(Ct).bytesPerElement:1,Sn=K.get(L).currentProgram.getUniforms();for(let si=0;si<En;si++)Sn.setValue(k,"_gl_DrawID",si),ge.render(Ne[si]/ve,Qt[si])}else if(U.isInstancedMesh)ge.renderInstances(Dt,be,U.count);else if(lt.isInstancedBufferGeometry){let Ne=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Qt=Math.min(lt.instanceCount,Ne);ge.renderInstances(Dt,be,Qt)}else ge.render(Dt,be)};function Be(I,Z,lt){I.transparent===!0&&I.side===Le&&I.forceSinglePass===!1?(I.side=Gn,I.needsUpdate=!0,ir(I,Z,lt),I.side=mi,I.needsUpdate=!0,ir(I,Z,lt),I.side=Le):ir(I,Z,lt)}this.compile=function(I,Z,lt=null){lt===null&&(lt=I),M=$.get(lt),M.init(Z),g.push(M),lt.traverseVisible(function(U){U.isLight&&U.layers.test(Z.layers)&&(M.pushLight(U),U.castShadow&&M.pushShadow(U))}),I!==lt&&I.traverseVisible(function(U){U.isLight&&U.layers.test(Z.layers)&&(M.pushLight(U),U.castShadow&&M.pushShadow(U))}),M.setupLights();let L=new Set;return I.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let J=U.material;if(J)if(Array.isArray(J))for(let et=0;et<J.length;et++){let ht=J[et];Be(ht,lt,U),L.add(ht)}else Be(J,lt,U),L.add(J)}),M=g.pop(),L},this.compileAsync=function(I,Z,lt=null){let L=this.compile(I,Z,lt);return new Promise(U=>{function J(){if(L.forEach(function(et){K.get(et).currentProgram.isReady()&&L.delete(et)}),L.size===0){U(I);return}setTimeout(J,10)}Nt.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let ii=null;function ra(I){ii&&ii(I)}function co(){bi.stop()}function lo(){bi.start()}let bi=new M0;bi.setAnimationLoop(ra),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(I){ii=I,Xt.setAnimationLoop(I),I===null?bi.stop():bi.start()},Xt.addEventListener("sessionstart",co),Xt.addEventListener("sessionend",lo),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(I,Z);let lt=Xt.enabled===!0&&Xt.isPresenting===!0,L=T!==null&&(X===null||lt)&&T.begin(A,X);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(Z),Z=Xt.getCamera()),I.isScene===!0&&I.onBeforeRender(A,I,Z,X),M=$.get(I,g.length),M.init(Z),M.state.textureUnits=ot.getTextureUnits(),g.push(M),bt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ut.setFromProjectionMatrix(bt,Zi,Z.reversedDepth),Y=this.localClippingEnabled,W=Q.init(this.clippingPlanes,Y),w=z.get(I,S.length),w.init(),S.push(w),Xt.enabled===!0&&Xt.isPresenting===!0){let et=A.xr.getDepthSensingMesh();et!==null&&Ur(et,Z,-1/0,A.sortObjects)}Ur(I,Z,0,A.sortObjects),w.finish(),A.sortObjects===!0&&w.sort(qt,re,Z.reversedDepth),mt=Xt.enabled===!1||Xt.isPresenting===!1||Xt.hasDepthSensing()===!1,mt&&kt.addToRenderList(w,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),W===!0&&Q.beginShadows();let U=M.state.shadowsArray;if(vt.render(U,I,Z),W===!0&&Q.endShadows(),(L&&T.hasRenderPass())===!1){let et=w.opaque,ht=w.transmissive;if(M.setupLights(),Z.isArrayCamera){let Ct=Z.cameras;if(ht.length>0)for(let Mt=0,Vt=Ct.length;Mt<Vt;Mt++){let Pt=Ct[Mt];ls(et,ht,I,Pt)}mt&&kt.render(I);for(let Mt=0,Vt=Ct.length;Mt<Vt;Mt++){let Pt=Ct[Mt];nr(w,I,Pt,Pt.viewport)}}else ht.length>0&&ls(et,ht,I,Z),mt&&kt.render(I),nr(w,I,Z)}X!==null&&B===0&&(ot.updateMultisampleRenderTarget(X),ot.updateRenderTargetMipmap(X)),L&&T.end(A),I.isScene===!0&&I.onAfterRender(A,I,Z),It.resetDefaultState(),rt=-1,ft=null,g.pop(),g.length>0?(M=g[g.length-1],ot.setTextureUnits(M.state.textureUnits),W===!0&&Q.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?w=S[S.length-1]:w=null,R!==null&&R.renderEnd()};function Ur(I,Z,lt,L){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)lt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLightProbeGrid)M.pushLightProbeGrid(I);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ut.intersectsSprite(I)){L&&Rt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(bt);let et=xt.update(I),ht=I.material;ht.visible&&w.push(I,et,ht,lt,Rt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ut.intersectsObject(I))){let et=xt.update(I),ht=I.material;if(L&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Rt.copy(I.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),Rt.copy(et.boundingSphere.center)),Rt.applyMatrix4(I.matrixWorld).applyMatrix4(bt)),Array.isArray(ht)){let Ct=et.groups;for(let Mt=0,Vt=Ct.length;Mt<Vt;Mt++){let Pt=Ct[Mt],Dt=ht[Pt.materialIndex];Dt&&Dt.visible&&w.push(I,et,Dt,lt,Rt.z,Pt)}}else ht.visible&&w.push(I,et,ht,lt,Rt.z,null)}}let J=I.children;for(let et=0,ht=J.length;et<ht;et++)Ur(J[et],Z,lt,L)}function nr(I,Z,lt,L){let{opaque:U,transmissive:J,transparent:et}=I;M.setupLightsView(lt),W===!0&&Q.setGlobalState(A.clippingPlanes,lt),L&&E.viewport(ct.copy(L)),U.length>0&&wi(U,Z,lt),J.length>0&&wi(J,Z,lt),et.length>0&&wi(et,Z,lt),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function ls(I,Z,lt,L){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[L.id]===void 0){let Dt=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[L.id]=new gi(1,1,{generateMipmaps:!0,type:Dt?ws:ci,minFilter:Sr,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace})}let J=M.state.transmissionRenderTarget[L.id],et=L.viewport||ct;J.setSize(et.z*A.transmissionResolutionScale,et.w*A.transmissionResolutionScale);let ht=A.getRenderTarget(),Ct=A.getActiveCubeFace(),Mt=A.getActiveMipmapLevel();A.setRenderTarget(J),A.getClearColor(ee),zt=A.getClearAlpha(),zt<1&&A.setClearColor(16777215,.5),A.clear(),mt&&kt.render(lt);let Vt=A.toneMapping;A.toneMapping=es;let Pt=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),M.setupLightsView(L),W===!0&&Q.setGlobalState(A.clippingPlanes,L),wi(I,lt,L),ot.updateMultisampleRenderTarget(J),ot.updateRenderTargetMipmap(J),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ce=0,be=Z.length;ce<be;ce++){let Se=Z[ce],{object:ge,geometry:Ne,material:Qt,group:En}=Se;if(Qt.side===Le&&ge.layers.test(L.layers)){let ve=Qt.side;Qt.side=Gn,Qt.needsUpdate=!0,Ti(ge,lt,L,Ne,Qt,En),Qt.side=ve,Qt.needsUpdate=!0,Dt=!0}}Dt===!0&&(ot.updateMultisampleRenderTarget(J),ot.updateRenderTargetMipmap(J))}A.setRenderTarget(ht,Ct,Mt),A.setClearColor(ee,zt),Pt!==void 0&&(L.viewport=Pt),A.toneMapping=Vt}function wi(I,Z,lt){let L=Z.isScene===!0?Z.overrideMaterial:null;for(let U=0,J=I.length;U<J;U++){let et=I[U],{object:ht,geometry:Ct,group:Mt}=et,Vt=et.material;Vt.allowOverride===!0&&L!==null&&(Vt=L),ht.layers.test(lt.layers)&&Ti(ht,Z,lt,Ct,Vt,Mt)}}function Ti(I,Z,lt,L,U,J){I.onBeforeRender(A,Z,lt,L,U,J),I.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),U.onBeforeRender(A,Z,lt,L,I,J),U.transparent===!0&&U.side===Le&&U.forceSinglePass===!1?(U.side=Gn,U.needsUpdate=!0,A.renderBufferDirect(lt,Z,L,U,I,J),U.side=mi,U.needsUpdate=!0,A.renderBufferDirect(lt,Z,L,U,I,J),U.side=Le):A.renderBufferDirect(lt,Z,L,U,I,J),I.onAfterRender(A,Z,lt,L,U,J)}function ir(I,Z,lt){Z.isScene!==!0&&(Z=nt);let L=K.get(I),U=M.state.lights,J=M.state.shadowsArray,et=U.state.version,ht=Ut.getParameters(I,U.state,J,Z,lt,M.state.lightProbeGridArray),Ct=Ut.getProgramCacheKey(ht),Mt=L.programs;L.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Z.environment:null,L.fog=Z.fog;let Vt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;L.envMap=Lt.get(I.envMap||L.environment,Vt),L.envMapRotation=L.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,Mt===void 0&&(I.addEventListener("dispose",sn),Mt=new Map,L.programs=Mt);let Pt=Mt.get(Ct);if(Pt!==void 0){if(L.currentProgram===Pt&&L.lightsStateVersion===et)return Fs(I,ht),Pt}else ht.uniforms=Ut.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,lt,ht),I.onBeforeCompile(ht,A),Pt=Ut.acquireProgram(ht,Ct),Mt.set(Ct,Pt),L.uniforms=ht.uniforms;let Dt=L.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Dt.clippingPlanes=Q.uniform),Fs(I,ht),L.needsLights=Dc(I),L.lightsStateVersion=et,L.needsLights&&(Dt.ambientLightColor.value=U.state.ambient,Dt.lightProbe.value=U.state.probe,Dt.directionalLights.value=U.state.directional,Dt.directionalLightShadows.value=U.state.directionalShadow,Dt.spotLights.value=U.state.spot,Dt.spotLightShadows.value=U.state.spotShadow,Dt.rectAreaLights.value=U.state.rectArea,Dt.ltc_1.value=U.state.rectAreaLTC1,Dt.ltc_2.value=U.state.rectAreaLTC2,Dt.pointLights.value=U.state.point,Dt.pointLightShadows.value=U.state.pointShadow,Dt.hemisphereLights.value=U.state.hemi,Dt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Dt.spotLightMatrix.value=U.state.spotLightMatrix,Dt.spotLightMap.value=U.state.spotLightMap,Dt.pointShadowMatrix.value=U.state.pointShadowMatrix),L.lightProbeGrid=M.state.lightProbeGridArray.length>0,L.currentProgram=Pt,L.uniformsList=null,Pt}function Us(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=Jo.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function Fs(I,Z){let lt=K.get(I);lt.outputColorSpace=Z.outputColorSpace,lt.batching=Z.batching,lt.batchingColor=Z.batchingColor,lt.instancing=Z.instancing,lt.instancingColor=Z.instancingColor,lt.instancingMorph=Z.instancingMorph,lt.skinning=Z.skinning,lt.morphTargets=Z.morphTargets,lt.morphNormals=Z.morphNormals,lt.morphColors=Z.morphColors,lt.morphTargetsCount=Z.morphTargetsCount,lt.numClippingPlanes=Z.numClippingPlanes,lt.numIntersection=Z.numClipIntersection,lt.vertexAlphas=Z.vertexAlphas,lt.vertexTangents=Z.vertexTangents,lt.toneMapping=Z.toneMapping}function Ai(I,Z){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;v.setFromMatrixPosition(Z.matrixWorld);for(let lt=0,L=I.length;lt<L;lt++){let U=I[lt];if(U.texture!==null&&U.boundingBox.containsPoint(v))return U}return null}function sr(I,Z,lt,L,U){Z.isScene!==!0&&(Z=nt),ot.resetTextureUnits();let J=Z.fog,et=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Z.environment:null,ht=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Re.workingColorSpace,Ct=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,Mt=Lt.get(L.envMap||et,Ct),Vt=L.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Pt=!!lt.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),Dt=!!lt.morphAttributes.position,ce=!!lt.morphAttributes.normal,be=!!lt.morphAttributes.color,Se=es;L.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Se=A.toneMapping);let ge=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ne=ge!==void 0?ge.length:0,Qt=K.get(L),En=M.state.lights;if(W===!0&&(Y===!0||I!==ft)){let Ve=I===ft&&L.id===rt;Q.setState(L,I,Ve)}let ve=!1;L.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==En.state.version||Qt.outputColorSpace!==ht||U.isBatchedMesh&&Qt.batching===!1||!U.isBatchedMesh&&Qt.batching===!0||U.isBatchedMesh&&Qt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Qt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Qt.instancing===!1||!U.isInstancedMesh&&Qt.instancing===!0||U.isSkinnedMesh&&Qt.skinning===!1||!U.isSkinnedMesh&&Qt.skinning===!0||U.isInstancedMesh&&Qt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Qt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Qt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Qt.instancingMorph===!1&&U.morphTexture!==null||Qt.envMap!==Mt||L.fog===!0&&Qt.fog!==J||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Q.numPlanes||Qt.numIntersection!==Q.numIntersection)||Qt.vertexAlphas!==Vt||Qt.vertexTangents!==Pt||Qt.morphTargets!==Dt||Qt.morphNormals!==ce||Qt.morphColors!==be||Qt.toneMapping!==Se||Qt.morphTargetsCount!==Ne||!!Qt.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(ve=!0):(ve=!0,Qt.__version=L.version);let Sn=Qt.currentProgram;ve===!0&&(Sn=ir(L,Z,U),R&&L.isNodeMaterial&&R.onUpdateProgram(L,Sn,Qt));let si=!1,hs=!1,rr=!1,ke=Sn.getUniforms(),on=Qt.uniforms;if(E.useProgram(Sn.program)&&(si=!0,hs=!0,rr=!0),L.id!==rt&&(rt=L.id,hs=!0),Qt.needsLights){let Ve=Ai(M.state.lightProbeGridArray,U);Qt.lightProbeGrid!==Ve&&(Qt.lightProbeGrid=Ve,hs=!0)}if(si||ft!==I){E.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ke.setValue(k,"projectionMatrix",I.projectionMatrix),ke.setValue(k,"viewMatrix",I.matrixWorldInverse);let us=ke.map.cameraPosition;us!==void 0&&us.setValue(k,_t.setFromMatrixPosition(I.matrixWorld)),P.logarithmicDepthBuffer&&ke.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&ke.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),ft!==I&&(ft=I,hs=!0,rr=!0)}if(Qt.needsLights&&(En.state.directionalShadowMap.length>0&&ke.setValue(k,"directionalShadowMap",En.state.directionalShadowMap,ot),En.state.spotShadowMap.length>0&&ke.setValue(k,"spotShadowMap",En.state.spotShadowMap,ot),En.state.pointShadowMap.length>0&&ke.setValue(k,"pointShadowMap",En.state.pointShadowMap,ot)),U.isSkinnedMesh){ke.setOptional(k,U,"bindMatrix"),ke.setOptional(k,U,"bindMatrixInverse");let Ve=U.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ke.setValue(k,"boneTexture",Ve.boneTexture,ot))}U.isBatchedMesh&&(ke.setOptional(k,U,"batchingTexture"),ke.setValue(k,"batchingTexture",U._matricesTexture,ot),ke.setOptional(k,U,"batchingIdTexture"),ke.setValue(k,"batchingIdTexture",U._indirectTexture,ot),ke.setOptional(k,U,"batchingColorTexture"),U._colorsTexture!==null&&ke.setValue(k,"batchingColorTexture",U._colorsTexture,ot));let fs=lt.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&H.update(U,lt,Sn),(hs||Qt.receiveShadow!==U.receiveShadow)&&(Qt.receiveShadow=U.receiveShadow,ke.setValue(k,"receiveShadow",U.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&Z.environment!==null&&(on.envMapIntensity.value=Z.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=cy()),hs){if(ke.setValue(k,"toneMappingExposure",A.toneMappingExposure),Qt.needsLights&&oa(on,rr),J&&L.fog===!0&&se.refreshFogUniforms(on,J),se.refreshMaterialUniforms(on,L,pt,yt,M.state.transmissionRenderTarget[I.id]),Qt.needsLights&&Qt.lightProbeGrid){let Ve=Qt.lightProbeGrid;on.probesSH.value=Ve.texture,on.probesMin.value.copy(Ve.boundingBox.min),on.probesMax.value.copy(Ve.boundingBox.max),on.probesResolution.value.copy(Ve.resolution)}Jo.upload(k,Us(Qt),on,ot)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(Jo.upload(k,Us(Qt),on,ot),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&ke.setValue(k,"center",U.center),ke.setValue(k,"modelViewMatrix",U.modelViewMatrix),ke.setValue(k,"normalMatrix",U.normalMatrix),ke.setValue(k,"modelMatrix",U.matrixWorld),L.uniformsGroups!==void 0){let Ve=L.uniformsGroups;for(let us=0,or=Ve.length;us<or;us++){let Nc=Ve[us];gt.update(Nc,Sn),gt.bind(Nc,Sn)}}return Sn}function oa(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function Dc(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(I,Z,lt){let L=K.get(I);L.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),K.get(I.texture).__webglTexture=Z,K.get(I.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:lt,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){let lt=K.get(I);lt.__webglFramebuffer=Z,lt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,lt=0){X=I,V=Z,B=lt;let L=null,U=!1,J=!1;if(I){let ht=K.get(I);if(ht.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(k.FRAMEBUFFER,ht.__webglFramebuffer),ct.copy(I.viewport),it.copy(I.scissor),St=I.scissorTest,E.viewport(ct),E.scissor(it),E.setScissorTest(St),rt=-1;return}else if(ht.__webglFramebuffer===void 0)ot.setupRenderTarget(I);else if(ht.__hasExternalTextures)ot.rebindTextures(I,K.get(I.texture).__webglTexture,K.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Vt=I.depthTexture;if(ht.__boundDepthTexture!==Vt){if(Vt!==null&&K.has(Vt)&&(I.width!==Vt.image.width||I.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(I)}}let Ct=I.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(J=!0);let Mt=K.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Mt[Z])?L=Mt[Z][lt]:L=Mt[Z],U=!0):I.samples>0&&ot.useMultisampledRTT(I)===!1?L=K.get(I).__webglMultisampledFramebuffer:Array.isArray(Mt)?L=Mt[lt]:L=Mt,ct.copy(I.viewport),it.copy(I.scissor),St=I.scissorTest}else ct.copy(oe).multiplyScalar(pt).floor(),it.copy(ae).multiplyScalar(pt).floor(),St=ne;if(lt!==0&&(L=N),E.bindFramebuffer(k.FRAMEBUFFER,L)&&E.drawBuffers(I,L),E.viewport(ct),E.scissor(it),E.setScissorTest(St),U){let ht=K.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht.__webglTexture,lt)}else if(J){let ht=Z;for(let Ct=0;Ct<I.textures.length;Ct++){let Mt=K.get(I.textures[Ct]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ct,Mt.__webglTexture,lt,ht)}}else if(I!==null&&lt!==0){let ht=K.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ht.__webglTexture,lt)}rt=-1},this.readRenderTargetPixels=function(I,Z,lt,L,U,J,et,ht=0){if(!(I&&I.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&et!==void 0&&(Ct=Ct[et]),Ct){E.bindFramebuffer(k.FRAMEBUFFER,Ct);try{let Mt=I.textures[ht],Vt=Mt.format,Pt=Mt.type;if(I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ht),!P.textureFormatReadable(Vt)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(Pt)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-L&&lt>=0&&lt<=I.height-U&&k.readPixels(Z,lt,L,U,Et.convert(Vt),Et.convert(Pt),J)}finally{let Mt=X!==null?K.get(X).__webglFramebuffer:null;E.bindFramebuffer(k.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(I,Z,lt,L,U,J,et,ht=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&et!==void 0&&(Ct=Ct[et]),Ct)if(Z>=0&&Z<=I.width-L&&lt>=0&&lt<=I.height-U){E.bindFramebuffer(k.FRAMEBUFFER,Ct);let Mt=I.textures[ht],Vt=Mt.format,Pt=Mt.type;if(I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ht),!P.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Dt),k.bufferData(k.PIXEL_PACK_BUFFER,J.byteLength,k.STREAM_READ),k.readPixels(Z,lt,L,U,Et.convert(Vt),Et.convert(Pt),0);let ce=X!==null?K.get(X).__webglFramebuffer:null;E.bindFramebuffer(k.FRAMEBUFFER,ce);let be=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Hp(k,be,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Dt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,J),k.deleteBuffer(Dt),k.deleteSync(be),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,lt=0){let L=Math.pow(2,-lt),U=Math.floor(I.image.width*L),J=Math.floor(I.image.height*L),et=Z!==null?Z.x:0,ht=Z!==null?Z.y:0;ot.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,lt,0,0,et,ht,U,J),E.unbindTexture()},this.copyTextureToTexture=function(I,Z,lt=null,L=null,U=0,J=0){let et,ht,Ct,Mt,Vt,Pt,Dt,ce,be,Se=I.isCompressedTexture?I.mipmaps[J]:I.image;if(lt!==null)et=lt.max.x-lt.min.x,ht=lt.max.y-lt.min.y,Ct=lt.isBox3?lt.max.z-lt.min.z:1,Mt=lt.min.x,Vt=lt.min.y,Pt=lt.isBox3?lt.min.z:0;else{let on=Math.pow(2,-U);et=Math.floor(Se.width*on),ht=Math.floor(Se.height*on),I.isDataArrayTexture?Ct=Se.depth:I.isData3DTexture?Ct=Math.floor(Se.depth*on):Ct=1,Mt=0,Vt=0,Pt=0}L!==null?(Dt=L.x,ce=L.y,be=L.z):(Dt=0,ce=0,be=0);let ge=Et.convert(Z.format),Ne=Et.convert(Z.type),Qt;Z.isData3DTexture?(ot.setTexture3D(Z,0),Qt=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ot.setTexture2DArray(Z,0),Qt=k.TEXTURE_2D_ARRAY):(ot.setTexture2D(Z,0),Qt=k.TEXTURE_2D),E.activeTexture(k.TEXTURE0),E.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),E.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),E.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let En=E.getParameter(k.UNPACK_ROW_LENGTH),ve=E.getParameter(k.UNPACK_IMAGE_HEIGHT),Sn=E.getParameter(k.UNPACK_SKIP_PIXELS),si=E.getParameter(k.UNPACK_SKIP_ROWS),hs=E.getParameter(k.UNPACK_SKIP_IMAGES);E.pixelStorei(k.UNPACK_ROW_LENGTH,Se.width),E.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Se.height),E.pixelStorei(k.UNPACK_SKIP_PIXELS,Mt),E.pixelStorei(k.UNPACK_SKIP_ROWS,Vt),E.pixelStorei(k.UNPACK_SKIP_IMAGES,Pt);let rr=I.isDataArrayTexture||I.isData3DTexture,ke=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){let on=K.get(I),fs=K.get(Z),Ve=K.get(on.__renderTarget),us=K.get(fs.__renderTarget);E.bindFramebuffer(k.READ_FRAMEBUFFER,Ve.__webglFramebuffer),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,us.__webglFramebuffer);for(let or=0;or<Ct;or++)rr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,K.get(I).__webglTexture,U,Pt+or),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,K.get(Z).__webglTexture,J,be+or)),k.blitFramebuffer(Mt,Vt,et,ht,Dt,ce,et,ht,k.DEPTH_BUFFER_BIT,k.NEAREST);E.bindFramebuffer(k.READ_FRAMEBUFFER,null),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(U!==0||I.isRenderTargetTexture||K.has(I)){let on=K.get(I),fs=K.get(Z);E.bindFramebuffer(k.READ_FRAMEBUFFER,O),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let Ve=0;Ve<Ct;Ve++)rr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,on.__webglTexture,U,Pt+Ve):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,on.__webglTexture,U),ke?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fs.__webglTexture,J,be+Ve):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fs.__webglTexture,J),U!==0?k.blitFramebuffer(Mt,Vt,et,ht,Dt,ce,et,ht,k.COLOR_BUFFER_BIT,k.NEAREST):ke?k.copyTexSubImage3D(Qt,J,Dt,ce,be+Ve,Mt,Vt,et,ht):k.copyTexSubImage2D(Qt,J,Dt,ce,Mt,Vt,et,ht);E.bindFramebuffer(k.READ_FRAMEBUFFER,null),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ke?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Qt,J,Dt,ce,be,et,ht,Ct,ge,Ne,Se.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(Qt,J,Dt,ce,be,et,ht,Ct,ge,Se.data):k.texSubImage3D(Qt,J,Dt,ce,be,et,ht,Ct,ge,Ne,Se):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,J,Dt,ce,et,ht,ge,Ne,Se.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,J,Dt,ce,Se.width,Se.height,ge,Se.data):k.texSubImage2D(k.TEXTURE_2D,J,Dt,ce,et,ht,ge,Ne,Se);E.pixelStorei(k.UNPACK_ROW_LENGTH,En),E.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ve),E.pixelStorei(k.UNPACK_SKIP_PIXELS,Sn),E.pixelStorei(k.UNPACK_SKIP_ROWS,si),E.pixelStorei(k.UNPACK_SKIP_IMAGES,hs),J===0&&Z.generateMipmaps&&k.generateMipmap(Qt),E.unbindTexture()},this.initRenderTarget=function(I){K.get(I).__webglFramebuffer===void 0&&ot.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ot.setTextureCube(I,0):I.isData3DTexture?ot.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ot.setTexture2DArray(I,0):ot.setTexture2D(I,0),E.unbindTexture()},this.resetState=function(){V=0,B=0,X=null,E.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var Gh=(n,t,e)=>Math.min(e,Math.max(t,n)),rn={x:.92,z:1.84},ju={x:-6.13,z:2.75},Tn={x:2.58,z:.66},is={x:.28,y:2.24,z:.2},R0=()=>({x:-1.23,z:2.26,yaw:-.074,heading:Math.PI/2}),Es=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),pc=n=>Es(n,rn)<.013,tn=n=>Math.atan2(Math.sin(n),Math.cos(n)),Vh=(n,t)=>({x:Gh(n,-6.13,4.69),z:Gh(t,.39,5.16)}),P0={front:-1.18,back:6.68,edge:6.91},I0=.202,L0=43;function D0(n,t,e,i){let s=Math.cos(n.yaw),r=Math.sin(n.yaw),o=i/Math.hypot(t,e),a=n.x+o*(t*s-e*r),c=n.z-o*(t*r+e*s),h=Vh(a,c);return a!==h.x&&Math.abs(c-n.z)<i*.35&&(h.z=n.z),c!==h.z&&Math.abs(a-n.x)<i*.35&&(h.x=n.x),h}var Jr=(n,t)=>Math.atan2(t.x-n.x,n.z-t.z);function N0(n){let t=Math.round(tn(n.heading+n.yaw)/(Math.PI/4));return{direction:Math.abs(t),side:t<0&&t>-4?-1:1}}function Qu({x:n,z:t,yaw:e}){let i=Math.sin(e),s=Math.cos(e),r=.48*n+.24,o=.48*(t-rn.z)+.06,a=Gh(5.48-r*i-o*s,4.97,5.63),c=Gh(r*s-o*i,-1.52,1.52);return{x:n+a*i-c*s,y:2.47,z:t+a*s+c*i}}var Hh=1.62,Js=.55,C0=Qu({...rn,yaw:Js}),td=Object.fromEntries(Object.keys(is).map(n=>[n,C0[n]+(is[n]-C0[n])*Hh]));function U0(n,t,e){let i=tn(n.yaw+t);if(e||!pc(n))return{yaw:i,rang:!1};let s=tn(Js-n.yaw)*Math.sign(t),o=(s<0?s+2*Math.PI:s)<=Math.abs(t)||Math.abs(tn(Js-i))<.046;return{yaw:o?Js:i,rang:o}}function ed(n){return n.found&&!n.read?"print":Es(n,Tn)<1.12?"kitty":Es(n,ju)<1.71?"door":n.won&&!n.found?"kitty":n.centered||Es(n,is)<1?"sun":n.found?"print":"tile"}function nd(n){let t=Math.sin(n)<-.45?-1:1,e=Tn.x-t*.59*Math.cos(n),i=Tn.z+t*.59*Math.sin(n);return{x:e,z:i,side:t}}function F0(n,t,e){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s);return r<=e?{...t,arrived:!0}:{x:n.x+e*i/r,z:n.z+e*s/r,arrived:!1}}function $r(n){let t=n.domElement,e=Math.round(Math.min(3456,Math.max(1672,t.clientWidth*window.devicePixelRatio)));t.width!==e&&n.setSize(e,Math.round(e*941/1672),!1)}function O0({width:n,height:t}){let e=n/(Math.PI/2+.19);return{x:e/n,y:e/t}}var B0={day:"marina",night:"indigo",town:"campanile",lamps:"campanilenight",port:"porto",boats:"portonight",grove:"limonaia",villa:"limonaianight",cape:"headland",trees:"cypress"},Wh=Object.values(B0);function Xh(n,t,e=!1){let i={late:{value:0},dusk:{value:0},time:{value:0}};for(let[r,o]of Object.entries(B0))i[r]={value:t(o)};i.scale={value:O0(i.day.value.image)};let s=n(new ie(2,2),new dn({uniforms:i,depthWrite:!1,defines:e?{LOGGIA:1}:{},vertexShader:`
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
      }`,fragmentShader:ly}),0,0,0);return s.frustumCulled=!1,s.renderOrder=-5,s}var ly=`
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

  vec3 water(vec2 uv){
    float surface=1.-smoothstep(.28,.41,uv.y);
    float ripple=sin(uv.x*33.+time*1.65+sin(228.*uv.y+time))*.54+sin(544.*uv.y-time*1.3)*.46;
    uv.x+=ripple*.00045*surface;
    float wave=sin(uv.x*481.+time*.94+sin(uv.y*63.))*sin(uv.y*711.-time*1.1);
    return landscape(day,night,uv)+vec3(1.,.85,.52)*smoothstep(.89,1.,wave)*surface*(.84-.57*dusk);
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
    // Keep the overlaps off the chapel spire and the two painted reflections of the same sun.
    float edge=mix(.012,.09,smoothstep(.27,.365,height));
    float join=chapel?.055*(1.-smoothstep(.275,.34,height)):0.;
    if(channel){
      edge=mix(.037,.089,smoothstep(.025,.13,height));
      join=.055*(1.-smoothstep(.025,.13,height));
    }
    float blend=smoothstep(-edge,edge,turn-join);
    vec3 sky=vec3(0.);
    if(blend<1.){
      float u=.5-hand*angle*scale.x;
      if(sea)sky=water(vec2(u,margin(.449+height*scale.y)));
      else sky=hillside(landscape(town,lamps,vec2(u,margin(.586+height*scale.y))),height);
    }
    if(blend>0.){
      float u=.5+hand*(quarter-angle)*scale.x;
      vec3 side;
      if(bearing>0.)side=landscape(port,boats,vec2(u,margin(.452+height*scale.y)));
      else side=hillside(landscape(grove,villa,vec2(u,margin(.556+height*scale.y))),height);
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
  }`;var Yh=["nina","stroll","amble","skip","stride","marching","backswing","descent"];function qh(n){let t=(d,l,p,b,m,x,y,_)=>({sheet:d,x:l,y:p,w:b,h:m,px:x,py:y,size:1.48/_}),e=[[314,483],[769,484],[1218,484],[324,998],[778,997],[1192,996]].map(([d,l],p)=>{let b=p%3*512,m=p<3?0:512;return t("nina",b,m,512,512,d-b,l-m,p<3?468:479)}),i=(d,l,p,b,m)=>b.map((x,y)=>{let _=Math.floor(y*443.5);return t(d,_,l,443,443,x-_,m[y]-l,p)}),s=[i("stroll",0,395,[260,683,1104,1529],[411,410,410,410]),i("amble",0,409,[238,673,1113,1559],[433,428,429,427]),i("skip",0,414,[246,691,1125,1582],[430,430,429,429]),i("amble",444,404,[247,682,1128,1551],[861,865,857,865]),i("stroll",444,402,[257,678,1099,1524],[861,861,861,861])],[r,,o,a]=i("skip",444,415,[261,668,1061,1507],[868,868,831,833]),c=i("stride",0,394,[237,686,1124,1580],[427,402,421,394]),h=i("stride",444,394,[216,684,1131,1572],[856,854,854,868]),u=(d,l,p)=>{let b=d%3*512,m=d<3?0:512;return t("backswing",b,m,512,512,l-b,p-m,483)},f=(d,l)=>{let p=Math.floor(d*443.5);return t("marching",p,0,443,887,l-p,830,791)};s[0][2]=f(2,1148),s[0][3]=f(3,1587),s[4][2]=f(0,262),s[4][3]=f(1,712),s[1][2]=u(2,1270,506),s[2][2]=u(0,276,498),s[2][3]=u(3,283,1009),s[3][2]=u(5,1254,1008),c[2]=u(1,767,506),h[2]=t("descent",0,0,887,887,365,861,884),h[3]=t("descent",887,0,887,887,346,881,884);for(let d of[...e,...s.flat(),r,o,a,...c,...h])d.map=n(d.sheet,[d.x,d.y,d.w,d.h]);return(d,l,p,b,m=!1)=>{let{direction:x,side:y}=N0({...l,yaw:b}),_=l.slope&&x===2?l.slope>0?c:h:s[x],v=l.walking?_[Math.floor(l.distance/.238)%4]:e[x],w=v;l.tentative?w=e[5]:(l.lookingUp||l.centered&&x===2&&!l.walking)&&(w=r),m&&(w=l.stroke===0?o:a);let M=m?l.petSide:y,S=(w.w/2-w.px)*M*w.size;return d.material.map=w.map,d.scale.set(w.w*w.size*M,w.h*w.size,1),d.position.set(l.x+S*Math.cos(b),p+(w.py-w.h/2)*w.size+.009,l.z-S*Math.sin(b)),d.rotation.y=b,l.walking&&x===2&&v===w&&!l.slope&&(w===_[0]||w===_[2])}}function Kn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ke,h=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!i.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l])}if(t){let l;if(e)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,u),h+=l}}if(e){let u=0,f=[];for(let d=0;d<n.length;++d){let l=n[d].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+u);u+=n[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=z0(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let l=[];for(let b=0;b<o[u].length;++b)l.push(o[u][b][d]);let p=z0(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function z0(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new gn(o,e,i),c=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute){let f=c/e;for(let d=0,l=u.count;d<l;d++)for(let p=0;p<e;p++){let b=u.getComponent(d,p);a.setComponent(d+f,p,b)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function k0(n){let t=new ie(8.21,4.95,180,120),e=t.attributes.position,i=t.attributes.uv;for(let s=0;s<e.count;s++){let r=Math.abs(i.getX(s)*720-360),o=(1-i.getY(s))*480,a=0;if(n){let c=Math.hypot(r,Math.min(o-172,0));c<110&&(a=-.09),c>=110&&c<145&&(a=.14),r>=102&&r<=152&&(o>=162&&o<=178||o>=429)&&(a=.19),r>238&&r<337&&o>=253&&o<=267&&(a=.15),r>175&&r<225&&o>121&&o<180&&(a=.2);let h=Math.abs(r-192)/40;h<1&&o>368&&(a=.37*Math.sqrt(1-h*h))}else for(let c of[0,230]){let h=Math.abs(r-c);h<65&&o>357&&o<375&&(a=.22),o>175&&o<357&&((c&&r>176&&r<288||!c&&h<55)&&(a=-.07),(c&&r>243&&r<288||!c&&h>55&&h<90)&&(a=.14))}e.setZ(s,a)}return t.computeVertexNormals(),t}function G0(n){let t=n===1,e=t?[[.117,0],[.138,.02],[.131,.037],[.19,.115],[.202,.205],[.185,.265],[.146,.29],[.159,.329],[.124,.332],[.117,.29],[0,.28]]:[[.143,0],[.172,.026],[.17,.056],[.253,.166],[.26,.277],[.183,.376],[.202,.405],[.145,.411],[.133,.337],[0,.327]],i=new Bn(e.map(p=>new Tt(...p)),28),s=i.attributes.position,r=i.attributes.uv,o=t?.329:.405;for(let p=0;p<s.count;p++)r.setY(p,Math.min(1,s.getY(p)/o));let a=[];for(let[p,b,m,x]of[[o,t?.154:.194,.012,n===2?2443128:14055491],[o-.025,t?.15:.188,.005,16036704],[.025,t?.137:.17,.009,n===2?2312077:12082226]])a.push(ss(new jt(b,m,6,28).rotateX(Math.PI/2).translate(0,p,0),x));let c=new Wt(t?.115:.14,.11,.016,24).translate(0,o-.036,0);a.push(ss(c,4796204));let h=[];for(let p=0;p<4;p++){let b=new ie(t?.78:.89,t?.526:.53,8,5),m=b.attributes.position;for(let x=0;x<m.count;x++){let y=m.getX(x),_=m.getY(x);m.setZ(x,.27-y*y*.94-_*_*1.41)}b.rotateY(p*Math.PI/2+.21).translate(0,t?.738:.608,0),h.push(b)}h.push(new ie(.68,.57).rotateX(-Math.PI/2).translate(0,t?.79:.666,0));let u=Kn(a),f=u.attributes.uv;for(let p=0;p<f.count;p++)f.setXY(p,(1272+f.getX(p)*21)/1536,1-(300+f.getY(p)*13)/1024);let d=[u],l;if(t){let p=new ai(new oi([[0,.267,0],[.007,.37,-.009],[-.025,.443,-.006],[-.016,.527,.004],[0,.58,.009]].map(y=>new G(...y))),14,.029,10),b=new Wt(.014,.027,.24,9).rotateZ(-.68).translate(.071,.481,0),m=new Wt(.01,.021,.205,8).rotateZ(.82).translate(-.094,.505,.01);for(let y of[p,b,m]){let _=y.attributes.uv;for(let v=0;v<_.count;v++){let w=_.getX(v),M=_.getY(v),S=y===p?M:w,g=y===p?w:M;_.setXY(v,(752+S*14)/1536,1-(277+g*42)/1024)}d.push(ss(y,16774351))}let x=[];for(let y=0;y<5;y++){let _=new ie(.168,.151).rotateX(-.42);_.translate(0,.339,.147).rotateY(y*1.256),x.push(_)}l=Kn(x)}return{pot:i,trim:Kn(d),crown:Kn(h),sprouts:l}}function V0(n,t){let e=document.createElement("canvas"),i=e.width=160,s=e.height=320,r=e.getContext("2d");r.drawImage(n,0,0,i,s);let o=r.getImageData(0,0,i,s).data,a=(d,l)=>d<i&&l<s&&o[(d+l*i)*4+3]>110,c=[],h=.66/i;function u(d,l,p,b){c.push(d,l,0,p,b,0,p,b,-t,d,l,0,p,b,-t,d,l,-t)}for(let d=0;d<=s;d++)for(let l=0;l<=i;l++){let p=l*h-.33,b=.66-d*h,m=a(l,d);m!==(l>0&&a(l-1,d))&&u(p,b,p,b-h),m!==(d>0&&a(l,d-1))&&u(p,b,p+h,b)}let f=new Ke;return f.setAttribute("position",new _e(c,3)),f.computeVertexNormals(),f}function Ko(n,t=0){let{position:e,normal:i,uv:s}=n.attributes;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),c=e.getZ(r),h=Math.abs(i.getZ(r))>.72;s.setXY(r,(h?o:c)/1.17+t,(h?a:a*i.getX(r)-o*i.getY(r))/1.17+.35*t)}return n}function ss(n,t){let{position:e}=n.attributes,i=new Float32Array(e.count*3),s=new Kt(t);for(let r=0;r<e.count;r++)s.toArray(i,r*3);return n.setAttribute("color",new gn(i,3)),n}function H0(){let n=[];function i(h,u,f,d,l,p=6){let b=new Wt(h,u,f,p).translate(0,d,0);n.push(ss(b,l))}i(.042,.165,.087,.213,2437697),i(.162,.164,.022,.16,16168540),i(.158,.145,.017,.14,2437697),i(.112,.132,.016,-.137,16168540),i(.132,.082,.052,-.17,2437697),i(.065,.041,.038,-.21,16168540);for(let[h,u,f]of[[.262,.033,16168540],[.288,.022,2437697],[-.239,.031,2437697],[-.266,.015,16168540]])n.push(ss(new Ue(u,12,8).translate(0,h,0),f));for(let h=0;h<6;h++){let u=h*Math.PI/3,f=new Wt(.012,.009,.28,7).rotateX(.14).translate(0,0,.126).rotateY(u);n.push(ss(f,2437697)),n.push(ss(new Ue(.016,8,5).translate(0,.16,.167).rotateY(u),16168540))}for(let h of[[[0,.284],[.024,.36],[.134,.37],[.296,.24],[.312,.21]],[[.312,-.285],[.312,.32]],[[.315,.19],[.241,.035],[.187,.019],[.16,.072],[.193,.097],[.202,.076]],[[.31,.13],[.298,-.123],[.197,-.25],[.09,-.233],[.078,-.181],[.106,-.175]]]){let u=new oi(h.map(([f,d])=>new G(0,d,-f)));n.push(ss(new ai(u,22,.012,6,!1),2437697))}let s=new Wt(.143,.104,.27,6,1,!0),r=s.attributes.uv;for(let h=0;h<r.count;h++)r.setX(h,6*r.getX(h));let o=document.createElement("canvas");o.width=64,o.height=128;let a=o.getContext("2d"),c=a.createRadialGradient(31,72,3,31,67,75);for(let[h,u]of[[0,"#fffde6"],[.17,"#fff0b3"],[.43,"#ffd679"],[.72,"#ee933b"],[1,"#853c20"]])c.addColorStop(h,u);return a.fillStyle=c,a.fillRect(0,0,64,128),a.fillStyle="#fffbea88",a.fillRect(6,11,4,89),a.fillRect(11,14,17,3),a.fillStyle="#84401366",a.fillRect(55,0,9,128),{frame:Kn(n),glass:s,panel:o}}function id(n){let t=[],e=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296;function i(h,u,f,d,l,p=16777215){let b=h.attributes.uv;for(let m=0;m<b.count;m++)b.setXY(m,(u+b.getX(m)*d)/1254,1-(f+(1-b.getY(m))*l)/1254);return ss(h,p)}let s=new oi([[0,0,0],[.38,-.065,.1],[.83,-.17,.035],[1.29,-.135,.15],[1.73,-.33,.23],[2.02,-.49,.21]].map(h=>new G(...h)));t.push(i(new ai(s,28,.021,7),1025,747,28,22,8409131));let r=new ie(1,1,2,6),o=r.attributes.position;for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getY(h)+.5,d=Math.sin(f*Math.PI);o.setXYZ(h,.43*u*d+.06*f*f,-.31*f*f-Math.abs(u)*d*.15,f)}r.computeVertexNormals();let a=new Bn([[0,-.107],[.018,-.1],[.024,-.085],[.052,-.065],[.07,-.024],[.069,.018],[.055,.049],[.023,.074],[0,.081]].map(h=>new Tt(...h)),14),c=[16771218,16773070,10078390,16772260,16771682,12049021];for(let h=0;h<24;h++){let u=s.getPoint((h+.4)/24),f=h*2.4,d=new G(.083+.064*e(),.11*Math.cos(f)-.084,.21*Math.sin(f)).add(u),l=new zo(u,d);t.push(i(new ai(l,1,.007,5),1025,747,28,22,9468198));for(let p=0;p<5;p++){let b=.15+e()*.16,m=r.clone().scale(b,b,b);m.rotateZ(e()-.5).rotateX(e()-.54).rotateY(f+1.27*p),m.translate(d.x,d.y,d.z);let x=i(m,109,222,29,76,c[Math.floor(e()*c.length)]),y=x.attributes.color;for(let _=1;_<y.count;_+=3)y.setXYZ(_,y.getX(_)*1.36,y.getY(_)*1.2,y.getZ(_)*1.09);t.push(x)}if(h%6===2)t.push(i(a.clone().rotateZ(e()*.8-.4).translate(d.x,d.y-.069,d.z),319,442,49,65));else if(h%4===0){for(let p=0;p<5;p++){let b=new Ue(1,6,4).scale(.016,.034,.009);b.translate(0,.027,0).rotateZ(1.257*p).rotateX(-.67).translate(d.x,d.y,d.z),t.push(i(b,905,701,15,12))}t.push(i(new Ue(.014,8,5).translate(d.x,d.y-.009,d.z+.007),330,442,32,34))}}return Kn(t)}function W0(){let n=[];for(let t=0;t<4;t++){let e=t*Math.PI/2;n.push(ss(new we(1,.006,.008).translate(0,.018,.511).rotateY(e),16763239));for(let i=-3;i<=4;i++){let s=new Ue(i===4?.024:.011,10,6);s.scale(1,.4,1).translate(i*.125,.019,.497).rotateY(e),n.push(ss(s,i===4?16765299:16431441))}}return Kn(n)}var Cs=Math.PI;async function X0(n){let t={},e=["lemon","bloom","stone","pavers",...Wh,"meridian","vespers","props","shutters","doorway",...Yh];return await Promise.all(e.map(async i=>{t[i]=await n(i)})),t}function Y0(n,t,e){let i=new Ar({canvas:n,antialias:!0,alpha:!1});$r(i),i.shadowMap.enabled=!0,i.shadowMap.type=ts;let s=new $i,r=new ln(L0,1672/941,1,100),o=new Ii(16773083,2.5);o.position.set(7,8.5,-5.9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-9,right:9,top:8,bottom:-8,far:38}),o.shadow.bias=-16e-5,o.shadow.radius=1.45,o.shadow.normalBias=.012;let a=new Qi(12504063,16163207,1.59),c=new Ii(16770472,.53);c.position.set(-3,.3,5),s.add(c),s.add(o,a,o.target);let h=new Set,u=L=>(h.add(L),L);function f(L,U){let J=t[L];if(U){let[ht,Ct,Mt,Vt]=U,Pt=document.createElement("canvas");Pt.width=Mt,Pt.height=Vt;let Dt=Pt.getContext("2d");L==="meridian"?(Dt.translate(627-ht,627),Dt.rotate(Math.PI/12),Dt.drawImage(J,-627,-627)):Dt.drawImage(J,ht,Ct,Mt,Vt,0,0,Mt,Vt),J=Pt}let et=u(new In(J));return et.colorSpace=$e,et.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),et.needsUpdate=!0,et}function d(L,U,J,et,ht,Ct=s){let Mt=new Qe(u(L),u(U));return Mt.position.set(J,et,ht),Ct.add(Mt),Mt}function l(L,U={}){return u(new je({map:L,...U}))}function p(L,U=16777215){return u(new _i({map:L,color:U}))}let b=new Map;function m(L){return b.has(L)||b.set(L,p(null,L)),b.get(L)}let x=Xh(d,f,!0),y=p(f("stone",[631,4,619,618]));y.color.setRGB(1.45,1.83,2.22),y.map.wrapS=y.map.wrapT=qn;let _=p(f("stone",[4,632,618,618]));_.map.wrapS=_.map.wrapT=qn;let{front:v,back:w,edge:M}=P0,S=f("pavers"),g=3.84;S.wrapS=S.wrapT=Ri;let T=d(new ie(1,1),p(S,16775930),0,0,0);T.rotation.x=-Cs/2,T.receiveShadow=!0;function A(){let J=W.visible?v:-18,et=ut.visible?w:22;T.position.set(0/2,0,(J+et)/2),T.scale.set(36,et-J,1),S.repeat.set(36/g,(et-J)/g),S.offset.set(.5+-18/g,(3.3-et)/g)}let C=f("stone",[629,629,623,623]),R=d(new ie(.962,.962),p(C),rn.x,.009,rn.z);R.rotation.x=-Cs/2,R.receiveShadow=!0,R.material.emissiveMap=C;let N=new we,O=new Map;function F(L,U,J,et,ht,Ct,Mt){if(L===y||L===_){let Pt=[ht,Ct,Mt,Math.floor(5*Math.abs(Math.sin(U+J)))].join("/");O.has(Pt)||O.set(Pt,Ko(new we(ht,Ct,Mt),U+J));let Dt=d(O.get(Pt),L,U,J,et);return Dt.receiveShadow=Dt.castShadow=!0,Dt}let Vt=d(N,typeof L=="number"?m(L):L,U,J,et);return Vt.scale.set(ht,Ct,Mt),Vt.receiveShadow=Vt.castShadow=!0,Vt}let V=11035944,B=16760651,X=p(C);X.emissive.setRGB(.055,.025,.008);for(let L of[-1,1])F(V,rn.x+L*.5,.009,rn.z,.04,.018,1.04),F(V,rn.x,.009,rn.z+L*.5,.99,.018,.04);let rt=new zn({vertexColors:!0,shininess:23,specular:11769711}),ft=d(W0(),rt,rn.x,0,rn.z);ft.receiveShadow=!0;let ct=3.32,it=s.children.length;function St(L){let U=(Mt,Vt,Pt)=>[L+Vt*Math.cos(Mt),2.65+Pt*Math.sin(Mt)],J=new un;J.moveTo(L-3.32,2.62);for(let Mt=48;Mt>=0;Mt--)J.lineTo(...U(Mt*Cs/48,3.1,1.36));J.lineTo(L+3.32,2.62),J.lineTo(L+3.32,6.8),J.lineTo(L-3.32,6.8);let et=d(Ko(new On(J,{depth:.4,bevelEnabled:!1})),_,0,0,v-.2);et.receiveShadow=!0;let ht=[];for(let Mt=0;Mt<23;Mt++){let Vt=Cs*(Mt+.025)/23,Pt=Cs*(Mt+.975)/23,Dt=new un;Dt.moveTo(...U(Vt,3.09,1.34)),Dt.lineTo(...U(Pt,3.09,1.34));let ce=Mt===11?1.75:1.64;Dt.lineTo(...U(Pt,3.32,ce)),Dt.lineTo(...U(Vt,3.32,ce));let be=new On(Dt,{depth:.53,bevelThickness:.006,bevelSize:.005,bevelSegments:1});ht.push(Ko(be,.271*Mt))}let Ct=d(Kn(ht),y,0,0,v-.26);Ct.receiveShadow=!0}for(let L of[-6.64,0,6.64])St(L);for(let L of[-1,1])F(_,L*14,3.4,v,8.16,6.8,.4),F(y,L*9.91,1.38,v,.46,2.76,.48);let ee=new Bn([[.085,.027],[.085,.054],[.068,.056],[.059,.077],[.052,.11],[.064,.142],[.094,.19],[.105,.225],[.104,.249],[.095,.278],[.058,.339],[.039,.382],[.037,.413],[.046,.438],[.062,.447],[.062,.466]].map(([L,U])=>new Tt(L,U)),12),zt=Kn([ee,Ko(new we(.17,.034,.17).translate(0,.017,0)),Ko(new we(.14,.039,.14).translate(0,.48,0))]),tt=u(new Ms(u(zt),y,51)),yt=0;for(let L of[-6.64,0,6.64]){F(_,L,.11,v,6.64,.22,.36),F(y,L,.23,v,6.64,.1,.43),F(y,L,.851,v,6.64,.078,.405),F(y,L,.795,v,6.64,.041,.339);for(let U=-8;U<=8;U++)tt.setMatrixAt(yt++,new Me().makeTranslation(L+U*.359,.275,v))}s.add(tt),tt.castShadow=tt.receiveShadow=!0;let pt=[],qt=H0(),re=u(new Fn(qt.panel));re.colorSpace=$e,re.wrapS=Ri;let oe=l(re);function ae(L,U,J){let et=d(qt.frame,rt,L,U,J);et.castShadow=et.receiveShadow=!0,pt.push({glass:d(qt.glass,oe,L,U,J)})}function ne(L,U){let{x:J,y:et,z:ht}=L.position,Ct=new ec(16751932,0,4.7,1.42);Ct.position.set(J,et,U?w+v-ht-.25:ht+.25),s.add(Ct);let Mt=k(1.23,U?ut:W);return Mt.position.set(J,et,ht+.168),{halo:Mt,warmth:Ct}}for(let L of[-1,1]){let U=L*ct;for(let et=0;et<8;et++)F(y,U,.18+et*.335,v,.512,.332,.53);for(let[et,ht,Ct]of[[.22,.72,.44],[.49,.79,.095],[.59,.62,.11],[2.43,.59,.12],[2.56,.69,.16],[2.68,.82,.09]])F(y,U,et,v,ht,Ct,ht);ae(U,1.895,v+.571);let J=d(new ie(.36,.36),X,U,1.16,v+.268);J.rotation.z=Cs/4,J.receiveShadow=!0}for(let L of[y,_]){let U=s.children.slice(it).filter(ht=>ht.material===L&&ht.castShadow&&!ht.isInstancedMesh),J=U.map(ht=>ht.geometry.clone().translate(ht.position.x,ht.position.y,ht.position.z));s.remove(...U);let et=d(Kn(J),L,0,0,0);et.castShadow=et.receiveShadow=!0}let ut=new Xe,W=new Xe;ut.position.z=w+v,ut.rotation.y=Cs;for(let L of s.children.slice(it)){if(L.isLight)continue;let U=L.clone();U.isInstancedMesh&&u(U),ut.add(U),W.add(L)}s.add(ut,W);let Y=[],bt=f("stone",[4,632,618,618]);bt.wrapT=bt.wrapS=Ri,bt.repeat.y=1.24;for(let L of[-1,1]){let U=L*M,J=d(k0(L<0),l(f(L<0?"doorway":"shutters")),U,2.475,(v+w)/2),et=new Xe;s.add(et),et.position.set(U,0,(v+w)/2),et.rotation.y=J.rotation.y=-L*Cs/2,J.userData.trim=et,d(new ie(8.21,6.84),p(bt),0,3.42,-.112,et);let ht=[];J.userData.wings=ht;for(let Ct of[-1,1]){let Mt=new Xe;et.add(Mt),d(new ie(16,6.84),p(bt),Ct*12.1,3.42,-.112,Mt);for(let[Vt,Pt,Dt,ce]of[[2.57,.41,5.2,.38],[.165,.56,.33,.47],[.41,.49,.16,.44],[2.59,.46,.084,.41]])Mt.add(F(y,Ct*4.13,Vt,-.038,Pt,Dt,ce));Mt.add(F(y,Ct*12.1,.11,-.01,16,.22,.21)),ht.push({wing:Mt,arcade:Ct===L?ut:W})}Y.push(J),J.userData.sill=L>0?F(y,U-.03,.11,2.75,.16,.22,8):F(y,U+.19,.05,2.75,.4,.1,2.93)}let _t=u(new ie),Rt=[];function nt(L,U,J,et,ht,Ct,Mt=!1){let Vt=Mt?p(L):l(L);Vt.alphaTest=.43,Vt.side=Le;let Pt=d(_t,Vt,U,J,et);return Pt.scale.set(ht,Ct,1),Pt.castShadow=!0,Pt.receiveShadow=Mt,Mt||Rt.push(Vt),Pt}function mt(){let L=document.createElement("canvas");L.width=L.height=128;let U=L.getContext("2d"),J=U.createRadialGradient(64,64,0,64,64,64);return J.addColorStop(0,"#fff"),J.addColorStop(.36,"#ffffff99"),J.addColorStop(1,"#ffffff00"),U.fillStyle=J,U.fillRect(0,0,128,128),u(new Fn(L))}let Bt=mt();function k(L,U=s){let J=new xr(u(new Ys({map:Bt,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:bs})));return J.scale.set(L,L,1),U.add(J),J}function Ht(L,U,J,et){let ht=d(_t,l(Bt,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),L,.027,U);return ht.rotation.x=-Cs/2,ht.scale.set(J,et,1),ht}let Nt=pt.flatMap(({glass:L})=>[ne(L,!1),ne(L,!0)]),P=[[0,70,618,500],[625,0,629,617],[625,628,629,626]].map(L=>f("bloom",L)),E=u(new ie(1,1,9,6)),q=E.attributes.position;for(let L=0;L<q.count;L++)q.setZ(L,.16-.43*q.getX(L)**2-.14*q.getY(L));E.computeVertexNormals();let K=[],ot=[0,1,2].map(G0),Lt=[[258,344,106,111],[734,380,104,92],[1217,293,133,154]].map(L=>{let U=f("lemon",L);return U.wrapS=qn,U.repeat.x=4,U}),Ot=[f("bloom",[0,630,619,624]),f("lemon",[516,2,503,266]),f("lemon",[1043,16,477,249])],dt=f("lemon"),xt=f("lemon",[627,304,119,100]);function Ut(L,U,J,et){let{pot:ht,crown:Ct,trim:Mt,sprouts:Vt}=ot[L],Pt=d(ht,p(Lt[L]),U,.008,J),Dt=d(Mt,new _i({vertexColors:!0,map:dt}),U,.008,J),ce=d(Ct,l(Ot[L],{alphaTest:.37,side:Le}),U,0,J);Rt.push(ce.material),ce.rotation.y=U*1.7+J;let be=[Pt,ce,Dt];if(Vt){let Se=d(Vt,l(xt,{alphaTest:.4,side:Le}),U,.008,J);Rt.push(Se.material),be.push(Se)}for(let Se of be)Se.scale.setScalar(et),Se.material.transparent=!0,Se.castShadow=!0;Pt.material.color.setRGB(1.34,1.25,1.18),Pt.rotation.y=U*.83+J,Pt.receiveShadow=Dt.receiveShadow=!0,K.push({body:Pt,pieces:be,w:et,base:Ht(U,J,et*1.12,et*1.05)})}let se=new Xe;s.add(se);let z=(L,U)=>(U<0?W:se).add(L);function $(L){let U=l(L.material.map,{alphaTest:.43,side:Le,colorWrite:!1,depthWrite:!1}),J=d(_t,U,0,0,0);return J.scale.copy(L.scale),J.position.copy(L.position),J.rotation.y=Math.atan2(o.position.x,-o.position.z)*-1,J.castShadow=!0,L.castShadow=!1,J}function Q(L,U,J,et,ht,Ct=0,Mt=!1){let Vt=P[L-3],Pt=ht*Vt.image.height/Vt.image.width,Dt=nt(Vt,U,J+Pt/2,et,ht,Pt);return Dt.geometry=E,Dt.scale.z=ht,Dt.rotation.y=Ct,Mt&&(Dt.scale.x=-ht),(et<v+.79||et>w-.79)&&z(Dt,et),Dt}let vt=p(Lt[0],16435608);function kt(L,U){z(F(vt,L,.956,U,.717,.146,.312),U),z(F(14513480,L,1.03,U,.76,.04,.358),U),z(F(9782060,L,.898,U,.729,.028,.32),U);let J=U===w?Math.PI:0,et=d(ot[0].crown,l(Ot[0],{alphaTest:.4,side:Le}),L,.812,U);z(et,U),et.scale.set(.767,.468,.47),et.rotation.y=J,Rt.push(et.material)}for(let L of[-1,1]){Ut(1,L*4.35,-.51,2.22-.125*L),Ut(L===1?0:2,L*3.41,-.27,.97),Ut(L===1?2:0,L*5.11,-.21,.76),Q(4,L*3.32,2.26+.025*L,v+.47,1.86+.14*L,L*.08,L<0),Q(5,L*4.52,2.6,v+.1,1.57,L*.14),Q(4,L*4.6,.44,v+.04,1.21),Q(3,L*4.68,2.46,1.25,3.3,-L*.54,L>0),Ut(1,L*4.31,6.03,1.85+.21*L),Ut(0,L*3.5,5.91,.9),Ut(2,L*5.73,5.87,1.21),Q(5,L*3.32,2.09,w-.42,2.21,0,L===1),Q(4,L*4.96,2.25,w-.61,2.77,0,L===-1),Q(3,L*2.38,2.79,5.39,2.81,L*.13,L===1);let U=L*2.18;kt(U,w),Q(L===1?4:5,U,.31,w-.07,1.13,Math.PI)}Ut(1,6.11,3.87,2.11),Ut(0,5.72,3.53,.81),Ut(2,6.23,2.51,1.08),Q(3,-2.46,2.74,.78,2.93,.13),Q(4,2.8,2.55,.58,2.33,-.4),Q(5,1.63,3.12,-.44,1.4);for(let L of[-1.84,1.96])kt(L,v);Q(4,-1.84,.29,v+.18,1.12,.23),Q(5,1.96,.28,v+.22,1.14,-.15),Ut(0,-2.7,-.23,.63),Ut(2,-5.88,-.23,1.12),Ut(0,5.65,1.35,1.24);let H=p(f("bloom"));H.vertexColors=!0,H.side=Le,H.color.setRGB(1.72,1.65,1.55);let At=[id(718),id(2003)];for(let[L,U,J,et,ht,Ct,Mt]of[[-4.56,3.42,-.7,.88,-.26,-.06,0],[4.54,3.58,-.56,.84,3.29,.12,1],[5.26,3.94,1.92,1.13,2.49,.03,0],[3.46,4.39,.78,1.06,-.28,-.025,1],[-3.2,3.78,5.92,.97,.13,.01,1],[3.84,3.91,5.73,.87,3.04,-.09,0],[6.35,4.11,2.32,.97,-1.45,.04,0],[-5.74,3.88,1.45,.87,.68,-.19,1]]){let Vt=d(At[Mt],H,L,U,J);Vt.rotation.set(0,ht,Ct,"YXZ"),Vt.scale.setScalar(et),Vt.castShadow=Vt.receiveShadow=!0}let at=[];function Et(L,U,J){let et=new Xe;s.add(et),et.position.set(L.x,L.y,L.z),et.scale.setScalar(J),et.rotation.y=.095;let ht=nt(f("meridian",[U?0:626,0,628,1254]),0,0,0,.66,1.32);et.add(ht),ht.position.x=U?-.329:.329;let Ct=.049,Mt=ht.clone();Mt.position.z=-Ct,et.add(Mt);let Vt=u(new zn({color:14061616,shininess:34,specular:16765049,side:Le}));d(V0(ht.material.map.image,Ct),Vt,ht.position.x,0,0,et);let Pt=U?-.185:.185,Dt=p(null,V),ce=u(new zn({color:B,specular:16769679,shininess:23}));d(new Wt(.008,.008,3.6,8),Dt,Pt,2.13,-.015,et);let be=[];for(let Ne=0;Ne<7;Ne++){let Qt=new jt(.018,.005,6,12);be.push(Qt.scale(1,1.65,1).translate(Pt,.616+Ne*.063,-.015))}for(let Ne=0;Ne<4;Ne++)be.push(new Ue(.021,12,8).translate(Pt,.58+Ne*.126,-.015));d(Kn(be),ce,0,0,0,et);let Se=[Dt,ce,Vt,ht.material];for(let Ne of Se)Ne.transparent=!0;let ge=k(1.3,et);ge.position.set(Pt,0,.016),at.push({group:et,face:ht,halo:ge,finishes:Se})}Et(is,!1,1),Et(td,!0,Hh);let It=k(.68);It.position.set(is.x,is.y,is.z+.024);let gt=f("props",[1200,510,270,328]),Ft=nt(gt,Tn.x,.244,Tn.z,.448,.54);Ht(Tn.x,Tn.z,.49,.27);let Xt=d(_t,l(f("vespers")),Tn.x-.11,.023,Tn.z+.077);Xt.scale.set(.33,.22,1),Xt.rotation.set(-Cs/2,0,.33);let de=qh(f),ye=nt(gt,0,0,0,1,1),mn=$(ye),sn=Ht(0,0,.64,.32),We=k(.42),Si=u(new Ms(u(new Wr(1,0)),m(16777215),61)),Be=new xn;Be.scale.set(.037,.009,.019),s.add(Si);let ii=Array.from({length:61},(L,U)=>{let J=Math.sin(U*76.43)*5,et=1.92+2.12*Math.cos(U*11.2);return Si.setColorAt(U,new Kt([14291274,16735867,16772044,15612010][U%4])),Be.position.set(J,.017,et),Be.rotation.y=U,Be.updateMatrix(),Si.setMatrixAt(U,Be.matrix),{x:J,z:et}}).slice(0,17),ra=Array.from({length:44},(L,U)=>{let J=k(.12+.09*Math.sin(U));return J.position.set(5.54*Math.sin(U*89),1.83+1.65*Math.sin(U*.56),-4.9),J}),co=new Kt(10135515),lo=new Kt(16777215),bi=new Kt(12504063),Ur=new Kt(7900408),nr=new Kt(15971214),ls=new Kt(8741804),wi=new Kt(16769716),Ti=new Kt(10796799),ir=new Kt(16775930),Us=new Kt(13032703),Fs=new Kt,Ai=new G,sr=new Xr,oa=new Ci(new G(0,1,0),0);function Dc(L,U){sr.setFromCamera({x:L,y:U},r);let J=sr.intersectObjects([Ft,...at.map(Ct=>Ct.face)],!1).find(Ct=>Ct.object.visible&&Ct.object.parent.visible);if(J)return J.object===Ft?"cat":"sun";let et=sr.intersectObject(Y[0],!1)[0]?.point;if(Y[0].visible&&et&&Math.abs(et.z-2.75)<1.4&&et.y<3.75&&et.project(r).z>=-1)return"door";let ht=sr.ray.intersectPlane(oa,Ai);return!ht||ht.z<-1.45||ht.z>w||Math.abs(ht.x)>7?null:Math.hypot(ht.x-Tn.x,ht.z-Tn.z)<.51?"cat":Math.abs(ht.x-rn.x)<.61&&Math.abs(ht.z-rn.z)<.61?"tile":{x:ht.x,z:ht.z}}function I(L,U,J){return Ai.set(L,U,J).project(r),{x:(Ai.x+1)*50,y:(1-Ai.y)*50,visible:Ai.z>=-1&&Ai.z<=1}}function Z(L){$r(i);let U=e?0:L.time,J=L.dusk,et=Qu(L);W.visible=et.z>v+.4,se.visible=ut.visible=et.z<w-.4,A();for(let Pt of Y){Pt.visible=Pt.userData.sill.visible=Pt.userData.trim.visible=Math.sign(Pt.position.x)*et.x<M-.22;for(let{wing:Dt,arcade:ce}of Pt.userData.wings)Dt.visible=!ce.visible}r.position.set(et.x,et.y,et.z),r.rotation.set(-I0,L.yaw,0,"YXZ"),r.updateMatrixWorld(),x.material.uniforms.time.value=U,x.material.uniforms.dusk.value=J,a.color.lerpColors(bi,Ur,J),a.intensity=1.58-.42*J,a.groundColor.lerpColors(nr,ls,J),c.intensity=.48*(1-J),o.color.lerpColors(wi,Ti,J),o.intensity=3.21-2.47*J,T.material.color.lerpColors(ir,Us,J),Fs.lerpColors(lo,co,J);for(let Pt of Rt)Pt.color.copy(Fs);ye.material.color.setRGB(1-.34*J,1-.43*J,1-.29*J),oe.color.setRGB(.83+.24*J,.68+.39*J,.55+.42*J);for(let Pt of Y)Pt.material.color.copy(Fs);let ht=Math.hypot(et.x-L.x,et.z-L.z),Ct=(et.x-L.x)/ht,Mt=(et.z-L.z)/ht;for(let{body:Pt,pieces:Dt,w:ce,base:be}of K){let Se=Pt.position.x-L.x,ge=Pt.position.z-L.z,Ne=-(Se*Ct+ge*Mt),Qt=Math.abs(Se*Mt-ge*Ct),En=Ni.smoothstep(Qt,ce*.21+.08,ce*.39+.21),ve=Ni.smoothstep(-Ne*et.y/ht,ce*.76,ce),Sn=Math.max(Ni.smoothstep(Ne,-.36,.08),En,ve);for(let si of Dt)si.material.opacity=Sn;be.material.opacity=.48*Sn}let Vt=at[1].group;Vt.position.copy(L.won?is:td),Vt.scale.setScalar(L.won?1:Hh);for(let{group:Pt,face:Dt,halo:ce,finishes:be}of at){let Se=Pt.position.x-L.x,ge=Pt.position.z-L.z,Ne=Se*Ct+ge*Mt,Qt=Math.abs(Se*Mt-ge*Ct),ve=Math.max(1-Ni.smoothstep(Ne,.28,1.49),Ni.smoothstep(Qt,.6,1.35))*Ni.smoothstep(ht-Ne,1.8,3.25);Pt.visible=ve>0;for(let Sn of be)Sn.opacity=ve;Dt.material.alphaTest=.43*ve,Dt.material.color.setRGB(1,.97,.91),ce.material.opacity=(L.flare*.48+.1*J)*ve}It.visible=at[0].group.visible,It.material.opacity=L.flare,R.material.emissive.setRGB(.49,.42,.32).multiplyScalar(L.centered?.78:.58+.15*Math.sin(U*2.6));for(let Pt of Nt)Pt.warmth.intensity=.22+J*2.87,Pt.halo.material.opacity=.07+J*.44;ii.forEach(({x:Pt,z:Dt},ce)=>{let be=(U*.113+ce*.37)%1;Be.position.set(Pt-be+.28*Math.sin(ce+U*2),3.92*(1-be),Dt+.3*Math.sin(ce+U*1.1)),Be.rotation.set(U*2+ce,ce+U*1.6,U*2),Be.updateMatrix(),Si.setMatrixAt(ce,Be.matrix)}),Si.instanceMatrix.needsUpdate=!0,ra.forEach((Pt,Dt)=>{Pt.material.opacity=J*Math.max(0,Math.sin(U*1.5+Dt*33))*.77}),L.stroke=Math.round(1+Math.sin(U*7.2)),de(ye,L,0,L.yaw,L.pet),de(mn,L,0,mn.rotation.y,L.pet),sn.position.set(L.x,.03,L.z),Ft.rotation.y=L.yaw,Ft.scale.x=(L.x-Tn.x)*Math.cos(L.yaw)-(L.z-Tn.z)*Math.sin(L.yaw)>0?-.448:.448,Xt.visible=L.won&&!L.found,We.position.set(Tn.x-.135,.101+.031*Math.sin(2.2*U),Tn.z+.092),We.material.opacity=L.won&&!L.found?J*(.7+.25*Math.sin(4*U)):0,i.render(s,r)}function lt(){for(let L of h)L.dispose();o.dispose(),i.dispose(),i.forceContextLoss()}return{pick:Dc,project:I,draw:Z,dispose:lt}}var hy=["arrowleft","arrowright","arrowup","arrowdown","w","a","s","d","q","e"],q0=matchMedia("(prefers-reduced-motion: reduce)").matches,sd;function Z0({image:n,picture:t,sound:e,panel:i,button:s,exit:r,keys:o,story:a=!1,foundCard:c,resume:h,save:u}){let f,d,l,p,b,m,x,y=!1,_=!1,v=!1,w=nt=>document.getElementById(nt);function M(){f={...R0(),time:0,distance:0,walking:!1,centered:!1,pet:!1,dusk:0,flare:0,sky:0,won:!1,found:!1,read:!1},l=p=m=null,x="",b=0,v=!1,o.clear()}if(M(),h){let{x:nt,z:mt,heading:Bt,yaw:k,won:Ht,found:Nt}=h;Object.assign(f,Vh(nt,mt),{yaw:tn(k),heading:tn(Bt),won:Ht,found:Nt,sky:+Ht,dusk:+Ht}),f.centered=pc(f)}function S(){let{x:nt,z:mt,yaw:Bt,heading:k,won:Ht,found:Nt}=f;return{x:nt,z:mt,yaw:Bt,heading:k,won:Ht,found:Nt,inside:!_}}function g(){y||(y=!0,e.start(!1),e.coast(.9),e.water(0),e.song(f.sky?"nocturne":"terrace",.63,.25))}function T(nt,mt=4){x=nt,b=f.time+mt}function A(nt,mt){f.pet=!1,l=nt,m=mt,o.clear()}function C(){if(g(),f.centered){X();return}A(rn,"tile")}function R(){g(),A(nd(f.yaw),"cat")}function N(){g(),A(ju,"door")}function O(){f.heading=-Math.PI/2;for(let nt=0;nt<3;nt++)e.note(0,nt*.24,.42);for(let nt=0;nt<3;nt++)e.note(3,1.42+nt*.24,.24);T("Three little knocks. Three more from inside.",3.8)}function F(nt){f.pet=!0,f.petSide=nt,f.heading=Jr(f,Tn),f.petUntil=f.time+1.7,e.purr(),f.won&&!f.found?(f.found=!0,u?.(),b=0,e.note(4,.5,.41),e.note(2,.91,.38)):T(f.won?"She purrs in time with the waves.":"She\u2019s watching those two pieces of brass.",3.2)}function V(){f.won=!0,f.sky=1,f.flare=1,u?.(),o.clear(),p=null,e.fade(.55),[0,1,2].forEach((nt,mt)=>e.note(nt,mt*.34,.6)),e.song("nocturne",.69,1.43),T("The lighthouse is lit. Something glitters by the cat\u2019s paw.",5)}function B(nt){if(!nt)return;m==="cat"&&(l=nd(tn(f.yaw+nt))),f.pet=!1;let mt=U0(f,nt,f.won);f.yaw=mt.yaw,mt.rang?V():f.centered&&!f.won&&(b=0)}function X(){if(g(),f.found){ft();return}if(f.won){R();return}if(!f.centered&&w("onLemon").hidden){C();return}if(!f.centered){T("Look for the yellow lemon on a blue tile. Click it to walk there.",6);return}T("Stay on the tile. Turn "+(tn(Js-f.yaw)>0?"left":"right")+" until the two halves touch.",6)}function rt(){if(f.won&&!f.found){R();return}if(f.found){f.sky=1-f.sky,e.note(f.sky?2:0,0,.65),e.song(f.sky?"nocturne":"terrace",.62,.8),b=0;return}if(!f.centered){T("Two halves of a sun. The lemon tile marks the spot to stand.",5);return}X()}function ft(){f.read||c?.(),v=!0,f.read=!0,p=null,e.page(),o.clear(),w("arcadePage").hidden=!1,w("arcadeView").inert=!0,w("foldCard").focus({preventScroll:!0})}function ct(){if(v=!1,b=0,a){St();return}w("arcadePage").hidden=!0,w("arcadeView").inert=!1,Rt.focus({preventScroll:!0})}function it(){if(v){ct();return}g(),ae[ed(f)]()}function St(){if(v){ct();return}_=!0,u?.(),d?.dispose(),o.clear(),y&&e.fade(.66),r()}function ee(nt){return nt==="escape"?(St(),!0):!d&&!v?!0:nt==="f"||nt===" "||nt==="enter"?(it(),!0):v?!0:hy.includes(nt)?(g(),document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),o.add(nt),nt==="q"||nt==="e"?B((nt==="q"?1:-1)*.07):(l=m=null,f.pet=!1,b=0),!0):!1}function zt(nt){let mt=Rt.getBoundingClientRect();return d.pick((nt.clientX-mt.left)/mt.width*2-1,1-(nt.clientY-mt.top)/mt.height*2)}function tt(nt){nt==="tile"?C():nt==="cat"?R():nt==="sun"?rt():nt==="door"?N():nt?A(Vh(nt.x,nt.z)):X()}function yt(nt){let mt=(P,E)=>+o.has(P)-o.has(E),Bt=mt("d","a")+mt("arrowright","arrowleft"),k=mt("w","s")+mt("arrowup","arrowdown"),Ht=nt*2.57,Nt;if(Bt||k){f.heading=Math.atan2(Bt,k)-f.yaw;let P=D0(f,Bt,k,Ht);!f.won&&!f.centered&&Es(rn,P)<.205&&Es(rn,P)<Es(rn,f)?(o.clear(),l=rn):Nt=P}if(l&&(Nt=F0(f,l,Ht)),f.walking=Nt&&Es(f,Nt)>1e-5,f.walking){let P=Math.floor(f.distance/.476);f.distance+=Es(f,Nt),Math.floor(f.distance/.476)!==P&&e.step(!1),f.heading=Jr(f,Nt),f.x=Nt.x,f.z=Nt.z}Nt?.arrived&&(l=null,f.walking=!1,m==="cat"&&F(Nt.side),m==="door"&&O(),m=null),!f.walking&&!f.centered&&pc(f)&&!f.won&&(f.x=rn.x,f.z=rn.z,e.note(0,0,.47),b=0,f.heading=Jr(f,is),Math.abs(tn(f.yaw-Js))<.046&&(f.yaw=Js,V())),f.centered=!f.walking&&pc(f),B(nt*mt("q","e")*1.68),f.pet&&f.time>=f.petUntil&&(f.pet=!1)}function pt(nt,mt){let Bt=w(nt);Bt.style.left=mt.x+"%",Bt.style.top=mt.y+"%",Bt.hidden=!mt.visible||mt.x<3||mt.x>97||mt.y<7||mt.y>92}function qt(nt,mt){w(nt).textContent!==mt&&(w(nt).textContent=mt)}function re(){d.draw(f);let nt=f.won&&!f.found;w("onKitten").setAttribute("aria-label",nt?"Check her paw":"Pet the cat");let mt=f.found?"The cat\u2019s postcard":nt?"Look under the cat\u2019s paw":f.centered?"Make the sun whole":"Stand on the lemon tile";qt("arcadeGoal",mt);let Bt=ed(f),k={print:"Read the postcard",sun:f.found?f.sky?"Bring back daylight":"Bring back moonlight":"Study the sun",kitty:nt?"Check her paw":"Pet the cat",tile:"Walk to the tile",door:"Knock on the door"},Ht="WASD or arrows to walk  \xB7  Q/E or drag to turn";f.found&&!f.read?Ht="A postcard under her paw!":f.centered&&!f.won&&(Ht=Math.abs(tn(Js-f.yaw))>1.35?"Turn back toward Mirella Bay":"Turn until the halves meet"),qt("arcadeHint",f.time<b?x:Ht),qt("arcadeVerb",k[Bt]),w("tinyPrint").hidden=Bt!=="print",w("arcadeUse").classList.toggle("discovery",f.found&&!f.read);let Nt=d.project(rn.x,.11,rn.z);!f.centered&&!f.won?pt("onLemon",Nt):w("onLemon").hidden=!0;let P=d.project(Tn.x,.69,Tn.z),E=d.project(f.x,1.51,f.z),q=Math.abs(P.x-E.x)<4.4&&P.y>=E.y,K=!w("onLemon").hidden&&Math.hypot(P.x-Nt.x,P.y-Nt.y)<4.2;!f.pet&&!f.found&&!K&&!q?pt("onKitten",P):w("onKitten").hidden=!0,w("onKitten").classList.toggle("beckon",nt),w("swapSky").hidden=!f.found,qt("swapSky",f.sky?"Daylight":"Moonlight")}function oe(nt){!d||v||(f.time+=nt,yt(nt),f.dusk+=Math.sign(f.sky-f.dusk)*Math.min(Math.abs(f.sky-f.dusk),nt*(q0?3:.54)),f.flare=Math.max(0,f.flare-nt*.86),re())}let ae={tick:oe,key:ee,checkpoint:a?S:null,close:St,help:X,use:it,sun:rt,door:N,tile:C,kitty:R,print:ft,fold:ct,sky:rt,left:()=>{g(),B(.196)},right:()=>{g(),B(-.196)},reset:()=>{g(),M(),u?.(),w("arcade").focus({preventScroll:!0}),e.song("terrace",.63),re()}},ne=w("turnL").querySelector("svg").outerHTML,ut=s("reset","\u21BB","round",'aria-label="Reset scene" title="Reset scene"')+s("close","\xD7","round",'aria-label="Leave the loggia" title="Leave the loggia"'),W=s("help",w("journal").querySelector("svg").outerHTML+'<span id="arcadeGoal">The Lemon Loggia</span>',"arcadeRibbon",'title="A clue"'),Y=s("use",'<img id="tinyPrint" src="'+n("vespers")+'" alt="" hidden><kbd>F</kbd><span id="arcadeVerb"></span>',"arcadeUse",'id="arcadeUse"'),bt=s("left",ne+"<b>Q</b>","arcadeTurn",'id="lookLeft" aria-label="Turn left"')+'<span role="status" id="arcadeHint"></span>'+Y+s("right","<b>E</b>"+ne,"arcadeTurn",'id="lookRight" aria-label="Turn right"'),_t='<div id="arcadePage" class="veil" hidden><article class="paper postcard"><img alt="A black cat beneath the golden sun" src="'+n("vespers")+'"><div><div class="tag">The Lemon Loggia</div><h2>Wish you were here</h2><p>On the back, in Lina\u2019s handwriting</p><p><i>\u201CRosa! I left a parcel on the blue awning in the piazza. Ride the red car\u2019s shadow to the lemon tile. Hold our ticket to the sun. I\u2019ll lend you my moon.\u201D</i></p><div class="actions">'+s("fold",a?"Take it back to the terrace":"Put away","pill",'id="foldCard"')+"</div></div></article></div>";i("loggia",'<div id="arcadeView"><canvas id="arcade" tabindex="-1" aria-label="The Lemon Loggia overlooking Mirella Bay"></canvas><div id="arcadeLoad">Opening the shutters\u2026</div><div id="arcadeUI" hidden>'+W+'<div class="arcadeTools">'+s("sky","Daylight","sunTime",'id="swapSky" hidden')+ut+"</div>"+s("tile","","arcadePoint beckon",'id="onLemon" aria-label="Walk to the lemon tile"')+s("kitty","","arcadePoint",'id="onKitten" aria-label="Pet the cat"')+'<div class="arcadeControls">'+bt+"</div></div></div>"+_t,ae);let Rt=w("arcade");u?.(),h&&g(),sd||(sd=X0(t)),sd.then(nt=>{_||(d=Y0(Rt,nt,q0),w("arcadeLoad").hidden=!0,w("arcadeUI").hidden=!1,Rt.onpointerdown=mt=>{mt.isPrimary&&(g(),Rt.setPointerCapture(mt.pointerId),p={x:mt.clientX,y:mt.clientY,moved:!1})},Rt.onpointermove=mt=>{if(!p){let k=zt(mt);Rt.style.cursor=typeof k=="string"?"pointer":"grab";return}if(!mt.isPrimary||!p.moved&&Math.hypot(mt.clientX-p.x,mt.clientY-p.y)<5)return;p.moved=!0;let Bt=mt.clientX-p.x;p.x=mt.clientX,B(Bt*3.85/Rt.clientWidth)},Rt.onpointerup=mt=>{p&&!p.moved&&tt(zt(mt)),p=null},Rt.onlostpointercapture=()=>{p=null},re())}).catch(nt=>{if(!_){if(console.error(nt),a){ft();return}w("arcadeLoad").innerHTML='<article class="paper">This view needs WebGL 2 and the village paintings. Try opening the full game in another browser.<div class="actions">'+s("close","Go back")+"</div></article>"}})}var me=(n,t,e)=>Math.max(t,Math.min(e,n));var rs=n=>n.concert||n.trio&&n.levels.every(t=>t===0),mc=n=>n.room||(n.x<8?"home":n.x<22?"wall":n.x<44?"piazza":"band"),Ps=n=>!n.room&&n.x>De[0]&&n.x<De[1],Jh=n=>!!n.path||Ps(n);function $h(n,t){let e=n.path==="car"?.54:.99;return Jh(n)?me(t,-e,e):tn(t)}function Kh(n,t,e,i,s,r,o,a,c=""){let h=Math.sin(i),u=Math.cos(i),f=a?h*Math.max(0,r*me(.36-.65*u,0,.69)-e):0;if(a&&h<-.4){let _=n+r*h,v=me(Math.min(49-n,n-40,46-_)/2.8,0,1),w=me((2.78-e-r*u-f*h)/-h,0,1.55);f-=v*w*me((-h-.4)*3,0,1)}let d=r*h-f*u,l=r*u+f*h,p=1;function b(_,v){v>_&&(p=Math.min(p,Math.max(0,_/v)))}if(a){b(e-.2,-l),b(n+4.9,-d);let _=Math.hypot(d,l);if(n+_>32&&n-_<45&&Math.min(e,e+l)<3.6){let v=Math.ceil(_/.075);for(let w=0;w<v&&w/v<p;w++){let M=w/v,S=n+M*d,g=Math.max(33.46-S,S-43.29,e+M*l-1.99);p=Math.min(p,M+Math.max(0,g)/(.34+1.24*M))}}}else(c==="shop"||c==="station"||c==="night")&&(b(e-.2,-l),c==="shop"&&(b(n-.2,-d),b(13.8-n,d),b(6.8-e,l)));let m=n+d*p,x=e+l*p,y=r*p;if(p<1&&(o=1.29+(o-1.29)*p+.39*me((2.55-y)/1.25,0,1)*me((y-.38)/.94,0,1),s+=Math.min(.191,.278*(1-p))),a){let v=me(Math.min(m-13,20-m,4-x,x+2)/1.5,0,1)*Math.max(0,t+o-2.48);o-=v,s-=Math.atan2(v,y)}return{x:m,y:t+o,z:x,yaw:i,pitch:s}}var gc=n=>me((n-10)*.4,-1.6,0)+me((n-42)*.4,0,1.6),De=[49,56.2],vn=5.31,yn={x:2.5,y:1.6,z:1},Gt={foot:30,length:3.6,rise:.32,travel:5,depth:1.65},xc=Gt.foot+Gt.travel+Gt.length,jn=n=>(n-Gt.foot)*Gt.rise,Rs=xc-Gt.length/2,Cr=32.9,Kr=18.1,li=Kr-7.5,ad=(yn.y+.17)/yn.x,Ui=n=>(n-li)*ad,An=15.83,cd=.28,Zh=n=>(An-li)/yn.x-(8-n)*.15-Math.min(1,8-n)*.18,ld=(n,t,e,i=!1)=>({x:n+(i?1:-1)*e*yn.x,y:t-e*yn.y}),jh=n=>ld(An,Ui(An)-Zh(n)*.17,Zh(n));function jr([n,t]){let e=Kr+n*.55,i=(Kr-An)/yn.x+t*.182,s=ld(e,vn-i*.17,i);return{x:e,depth:i,end:s,joined:Math.hypot(s.x-An,s.y-Ui(An))<.01}}var rd=[Rs,Rs-2.24,Rs,Cr],Er=["silk","gold","moon"].map((n,t)=>{let e=rd[t+1],i=rd[t],s=t!==1,r=Math.abs(e-i)/yn.x,o=jn(Rs)+t*(Rs-rd[1])*ad;return{path:n,from:i,x:e,night:s,depth:r,bottom:o,y:o+r*(yn.y+.17)}}),Qn=n=>Er.find(t=>t.path===n.path),Rr=n=>!!n.preview||!!Qn(n)?.night,hd=n=>n*.96,fd=(n,t,e=0)=>ld(n.x+e,n.y+e*Gt.rise-n.depth*.17,n.depth,t);function jo(n){let t=Er.at(-1),e=fd(t,!0,hd(n.runner??0));return Math.hypot(e.x-t.from,e.y-t.bottom)<.01?0:e.x-t.from}var fy=(n,t)=>n.bottom+Math.abs(t-n.from)*ad;function Qh(n){let t=Gt.foot+Gt.travel*n;return{x:t+yn.x*Gt.depth,y:jn(t)+yn.y*Gt.depth,z:Gt.depth}}function _c(n){if(n.path==="linen")return[li,n.joined?Kr:An];let t=Qn(n);if(t)return[Math.min(t.x,t.from),Math.max(t.x,t.from)];if(n.path==="car"){let e=Gt.foot+Gt.travel*n.lift;return[e,e+Gt.length]}}var Qr=n=>n.room==="garden"?vn:n.room?0:n.path==="linen"?Ui(n.x):n.path==="car"?jn(n.x):n.path?fy(Qn(n),n.x):gc(n.x);function J0(n,t){if(!t.loggia||n.lift!==1)return!1;let e=Qn(n);if(!e&&n.path!=="car")return!1;let i=e?Er.indexOf(e):-1,s=!e||Math.abs(n.x-e.x)<.27;if(s&&e?.path==="gold"&&jo(t))return!1;let r=s?e?.x??Rs:e.from;return Math.abs(n.x-r)>=.27||s&&i===Er.length-1?!1:(n.path=Er[i+(s?1:-1)]?.path??"car",n.x=r,!0)}function tf(n,t){let e=me(n.lift+t,0,1);n.path==="car"&&(n.x+=Gt.travel*(e-n.lift)),n.lift=e}var od={street:[[-4.25,-3.84,null,5.94],[-3.1,.59,null,4.94],[3.02,3.89,1.69,null],[3.17,4.62,null,6.18],[10.31,11.95,null,6.07],[20.1,21.83,1.32,null],[22.04,25.28,null,5.01],[23.56,25.49,1.12,null],[28.29,29.02,1.02,null],[29.54,30.39,null,6.05],[33.44,43.31,2.63,null],[35.21,36.45,null,6.01],[41.32,42.07,null,6.06],[45.42,46.21,null,6.09],[47.99,48.82,null,6.09],[56.2,57,null,6.09],[61.14,62.23,null,6.09],[57.93,60.69,2.49,null]],shop:[[3.15,4.46,1.29,null],[5.54,8.45,1.86,null],[9.36,12.79,1.72,null]],garden:[[10.65,11.84,-3.95,null],[12.5,14.3,-4.21,null],[17.69,18.93,-4.6,null],[19.19,21.45,-4.86,null]],station:[[5.91,8.09,1.6,null]]};od.night=[...od.station,[10.29,11.09,2.78,null]];function uy(n,t){if(!t&&n>6&&n<10)return[1.4,6.65];let[,,e,i]=$0({room:t}),s=!t&&n<6?1:e,r=!t&&n<6?6.75:i;for(let[o,a,c,h]of od[t||"street"]){let u=Math.max(0,o-n,n-a);c!==null&&(s=Math.max(s,c-u)),h!==null&&(r=Math.min(r,h+u))}return[s,r]}var dy=3.92,py=["shop","station","night","garden"];function $0(n,t){return n.room==="garden"?[10.65,21.45,-6.14,-.92]:n.room?[.7,13.3,.91,6.25]:[-4.25,t?61.3:De[0]-.23,.82,7.1]}function ef(n,t,e,i){let[s,r]=$0(n,i);if(t=me(t,s,r),!n.room&&t>De[0]&&t<De[1])e=.33;else{if(!n.room&&e>3.68){let o=me(e-3.68,0,.59);t<=De[0]&&(t=Math.min(t,De[0]-o)),t>=De[1]&&(t=Math.max(t,De[1]+o))}e=me(e,...uy(t,n.room))}return{x:t,z:e}}function Qo(n,t,e,i){if(n.path){let[s,r]=_c(n);n.x=me(t,s,r),n.z=.28;return}!n.room&&i&&n.z>1.02&&(n.x<=De[0]&&t>De[0]&&(t=De[0]),n.x>=De[1]&&t<De[1]&&(t=De[1])),Object.assign(n,ef(n,t,e,i))}function K0(n,t,e,i,s){let r=Ps(n);if(r&&n.crossing&&n.crossing.dx===-t&&n.crossing.df===-e&&(n.crossing={dx:t,df:e,dir:-n.crossing.dir}),n.crossing&&(n.crossing.dx!==t||n.crossing.df!==e)&&(n.crossing=null),!t&&!e)return;let o=Math.cos(n.yaw),a=Math.sin(n.yaw),c=t*o-e*a,h=-e*o-t*a;if(n.crossing)c=n.crossing.dir,h=0;else if(n.path||r){if(e&&!t){let d=Qn(n);c=e*(d?Math.sign(d.x-d.from):r&&a>.4?-1:1)}h=0}let u=Math.hypot(c,h);if(!u)return;let f=n.x;Qo(n,f+c*i/u,n.z+h*i/u,s),(r||Ps(n))&&!n.crossing&&n.x!==f&&(n.crossing={dx:t,df:e,dir:Math.sign(n.x-f)})}function nf(n){let t=py.includes(n.area)?n.area:"",e={shop:2,station:n.x>1200?11.61:3.8,night:2.33,garden:n.x>1400?20:n.x<200?17.9:14,band:n.concert?59.36:46.7}[n.area]??(n.area==="home"?.7:n.area==="wall"?n.high?n.cloth?17.37:An:n.x>1300?21:11.2:n.x<350?23.2:n.x>1400?42:n.x>=1e3?n.x===1078?27.45:31.3:25.2),i={room:t,x:e,joined:n.cloth||jr(n.line||[2,-2]).joined,z:t==="garden"?-2.21:n.high?.28:dy,yaw:n.area==="home"?Math.PI:0,heading:n.area==="home"?-Math.PI/2:0,lift:1,path:n.high?"linen":"",distance:0,walking:!1},s=n.position;if(!s||![s.x,s.z,s.yaw,s.heading].every(Number.isFinite)||mc(s)!==n.area||s.room!==t)return i;let r=s.path,o=s.lift===0?0:1;if(!(r==="linen"?n.high&&n.crank===8:r==="car"?n.area==="piazza"&&n.mirrors===4:Qn(s)?n.area==="piazza"&&n.loggia&&o===1:r===""&&!n.high)||r==="moon"&&jo(n))return i;let c={...i,lift:o,path:r,yaw:tn(s.yaw),heading:tn(s.heading)};return r?Qo(c,s.x,s.z,rs(n)):Object.assign(c,ef(c,s.x,s.z,rs(n))),c.yaw=$h(c,c.yaw),c}function j0(n,t){let e={room:n.room,x:n.x,z:n.z,yaw:n.yaw,heading:n.heading,path:n.path,lift:n.lift};return t!=null&&tf(e,t-n.lift),e}function Q0(n,t,e){if(n.path)return!1;let i=e==="linen",s=i?li:Gt.foot;return Math.hypot(n.x-s,n.z-.82)>.4||(i?t.crank!==8:t.mirrors!==4||n.lift!==0)?!1:(n.path=e,n.x=s,n.z=.28,!0)}function t1(n){return!n.path||Qn(n)||n.path==="car"&&n.lift!==0||n.x>_c(n)[0]+.16?!1:(n.path="",n.z=.88,!0)}function e1(n,t,e,i,s){let r=nf({area:"station",x:400});Object.assign(r,{x:5.72,z:4.45,yaw:.284,dusk:0});let o={...s,supper:!1,area:"station"},a=document.getElementById("lookHint"),c=a.textContent,h,u,f=!1,d=0;return t.onpointerdown=l=>{t.setPointerCapture(l.pointerId),u=l.clientX},t.onlostpointercapture=()=>{u=null},t.onpointermove=l=>{u!=null&&(r.yaw=tn(r.yaw+(l.clientX-u)*4.22/t.clientWidth),u=l.clientX)},{key:l=>["q","e","w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(l),get riding(){return!!h},ride(){h=n.ride(t,!0,e),h.ride()},update(l,p){if(h)return h.update(l,p);d+=l;let b=(T,A)=>Number(p.has(T))-Number(p.has(A));r.yaw=tn(r.yaw+l*1.85*b("q","e"));let m=b("d","a")+b("arrowright","arrowleft"),x=b("w","s")+b("arrowup","arrowdown"),{x:y,z:_}=r,v=Math.sin(r.yaw),w=Math.cos(r.yaw),M=l*3.65/Math.max(1,Math.hypot(m,x));Qo(r,y+M*(w*m-v*x),_-M*(v*m+w*x));let S=Math.hypot(r.x-y,r.z-_);r.walking=S>1e-4,r.walking&&(r.heading=Math.atan2(m,x)-r.yaw,Math.floor((r.distance+S)/.476)!==Math.floor(r.distance/.476)&&i.step(!1),r.distance+=S);let g=Math.hypot(r.x-4.54,r.z-.171)<1.6;f!==g&&(f=g,f&&i.note(4,0,.44),a.textContent=f?"The bell carries all the way across Mirella Bay.":c),r.camera=Kh(r.x,0,r.z,r.yaw,.218,5.72,2.87,!1,r.room),n.draw(r,o,{},d,"platform")},stop(){h?.stop()}}}function n1(n,t,e,i,s){let r=new Ye,o=new G,a=new Set,c=[],h=new Set(i);n.traverse(p=>{p.userData.solid&&h.add(p)});function u(p){p.uniforms.focusWindow={value:r},p.fragmentShader=`uniform vec4 focusWindow;
`+p.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        float coverage=1.;
        float viewZ=1./gl_FragCoord.w;
        if(viewZ < focusWindow.w){
          vec2 d=(gl_FragCoord.xy-focusWindow.xy)/focusWindow.z;
          float cone=1.+2.9*pow(1.-viewZ/focusWindow.w,2.);
          float edge=length(d*vec2(1.29,.79))/cone;
          #ifdef CANOPY
            coverage=smoothstep(.82,1.64,edge)*smoothstep(.87,1.95,viewZ);
            if(coverage<.016)discard;
          #else
            float keep=smoothstep(.91,1.22,edge)*smoothstep(.79,1.31,viewZ);
            float grain=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));
            if(keep <= grain)discard;
          #endif
        }`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
        #ifdef CANOPY
          diffuseColor.a*=coverage;
        #endif`)}n.traverse(p=>{if(p.userData.whole){c.push(p.userData.whole);return}let b=p.material;!p.isMesh||p.userData.figure||h.has(p)||!b.colorWrite||a.has(b)||b.isShaderMaterial&&!b.fragmentShader.includes("#include <clipping_planes_fragment>")||(a.add(b),b.onBeforeCompile=u)});let f=new Map;for(let p of h){let b=p.material;a.has(b)&&(f.has(b)||f.set(b,s(b.clone())),p.material=f.get(b))}function d(p,b,m,x){for(let{parts:_,cx:v,cy:w,cz:M,radius:S,shade:g}of c){if(!_[0].parent.visible)continue;let T=e.position.x-p,A=e.position.z-m,C=((v-p)*T+(M-m)*A)/Math.max(.01,T*T+A*A),R=Math.hypot(v-p-C*T,M-m-C*A)-S,N=b+.75+(e.position.y-b-.75)*C-w,O=Math.max(R,N-.46,.48-C*Math.hypot(T,A)),F=x&&C<1.2?Ni.smoothstep(O,-.15,.33):1;for(let V of _)V.visible=F>.028,V.material.opacity=F,V.material.alphaTest=F*V.userData.cut,V.material.transparent=F<1;g&&(g.material.opacity=.48*F)}if(!x){r.w=0;return}o.set(p,b+.759,m).applyMatrix4(e.matrixWorldInverse);let y=-o.z;o.applyMatrix4(e.projectionMatrix),r.set((1+o.x)*t.width/2,(1+o.y)*t.height/2,t.height*e.projectionMatrix.elements[5]/(2*Math.max(.1,y)),y-.115)}function l(p,b,m){if(!r.w||(o.copy(p.point).applyMatrix4(e.matrixWorldInverse),-o.z>=r.w))return!1;let x=((b+1)*t.width/2-r.x)*1.29,y=((m+1)*t.height/2-r.y)*.79;return-o.z<1.05||Math.hypot(x,y)<r.z*(1+2.9*(1+o.z/r.w)**2)}return{frame:d,cleared:l}}var i1=10556434,s1=15158564,Pr=16769959,Fi=13928239,rf=7615259,to=1517619,eo=16765543,sf=16774341,my=4333859,yc=Math.PI,$s=Math.atan(Gt.rise),ud=Math.hypot(1,Gt.rise),dd=new WeakMap;function ti(n){if(dd.has(n))return dd.get(n);let{own:t,map:e}=n;function i(a,c,h){let u=document.createElement("canvas");u.width=a,u.height=c,h(u.getContext("2d"),a,c);let f=t(new Fn(u));return f.colorSpace=$e,f.anisotropy=4,f}let s={};for(let[a,c]of Object.entries({lacquer:["#6d0e13","#dd321a","#b51413","#a60f12","#841117","#7b0d12"],chestnut:["#6d321a","#d88438","#954617","#853414","#b15b1e","#5e2616"],mahogany:["#39151a","#934421","#662118","#823722","#531c16","#301620"],bronze:["#815020","#ffdb76","#fff4c3","#e1922d","#9e5224","#edb646"],steel:["#171a27","#688187","#313d48","#18232e","#263441","#151924"]})){let h=a==="chestnut"||a==="mahogany",u=i(512,192,(f,d,l)=>{let p=f.createLinearGradient(0,0,0,l);c.forEach((x,y)=>p.addColorStop(y/(c.length-1),x)),f.fillStyle=p,f.fillRect(0,0,d,l);let b=837,m=()=>(b=b*16807%2147483647)/2147483647;for(let x=0;x<(h?1060:3500);x++){let y=m()*d,_=m()*l;f.strokeStyle=m()>.48?"#ffe0a8":"#321214",f.globalAlpha=(.032+m()*.112)*(h?1:.68),f.lineWidth=m()*2+.38;let v=h?m()*254:m()*20;f.beginPath(),f.moveTo(y-v,_),f.bezierCurveTo(y-v*.32,_+Math.sin(_*.19+y*.008)*8,y,_+1,y+v,_+m()*3),f.stroke()}f.globalAlpha=1});s[a]=t(new zn({map:u,specular:h?3216904:6108448,shininess:h?28:62}))}let r=i(192,192,a=>{let c=a.createRadialGradient(96,96,0,96,96,96);for(let[h,u]of[[0,"#fffac9"],[.086,"#ffcf7bc0"],[.28,"#ff983942"],[.62,"#ff812014"],[1,"#ff6d0000"]])c.addColorStop(h,u);a.fillStyle=c,a.fillRect(0,0,192,192)});s.halo=t(new je({map:r,transparent:!0,depthWrite:!1,blending:bs,side:Le})),s.bulb=t(new je({color:16773033}));let o=new Map;return s.glass=(a=!1,c=!1)=>{let h=a?"night":c?"inside":"outside";if(o.has(h))return o.get(h);let u=t(new dn({side:Le,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{water:{value:e(a?"indigo":"marina")},inside:{value:+c},dusk:{value:+a}},vertexShader:`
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
        }`}));return o.set(h,u),u},dd.set(n,s),s}function vi(n){return(t,e,i,s,r,o=r,a=r)=>{let c=Math.max(r,o,a)<.075;n(t,new Ue(1,c?6:12,c?4:8).scale(r,o,a),e,i,s)}}function r1(n){let t=Qh(0),{chestnut:e,mahogany:i,steel:s,bronze:r}=ti(n);n.model(t.x,t.y,Gt.depth-.65,"",({box:o,add:a})=>{let c=vi(a);for(let h of[-.45,.45])for(let[u,f,d,l]of[[-2.32,s,.16,.105],[-2.38,to,.038,.192],[-2.215,r,.055,.17],[-2.188,16768912,.01,.161]])o(f,4.3,u+4.3*Gt.rise,h,9.16*ud,d,l,$s);o(i,4.3,4.3*Gt.rise-2.505,.513,9.126*ud,.173,.127,$s),o(to,4.3,4.3*Gt.rise-2.255,0,9.05*ud,.038,.034,$s);for(let h=0;h<13;h++){let u=.1+.7*h,f=u*Gt.rise-2.46;o(e,u,f,-.04,.147,.14,1.4,$s),o(r,u,f,.677,.157,.145,.041,$s),a(to,new Wt(.034,.034,.028,6).rotateX(yc/2),u,f,.708),o(eo,u,f+.047,.705,.044,.011,.019,$s);for(let d of[-.45,.45])o(to,u,f+.088,d,.178,.04,.245,$s);if(!(h%2)){o(s,u,f-.13,-.18,.125,.13,1.61,$s),o(s,u,f-.49,-.23,.095,.1,1.56,0,-.47),o(i,u,f-.43,-.93,.22,1.12,.14);for(let d of[.02,-.85]){o(r,u,f+d,-.834,.199,.161,.044);for(let l of[-.063,.063])c(eo,u+l,f+d,-.806,.024)}}}},!1)}function gy(n,t,e,i,s){let r=new un;r.moveTo(-.322,-.52),r.bezierCurveTo(-.319,-.193,.319,-.193,.322,-.52),r.lineTo(.322,-.185),r.lineTo(-.322,-.185),r.closePath();let o=new On(r,{depth:.048,bevelEnabled:!1,curveSegments:11});o.applyMatrix4(new Me().makeShear(Gt.rise,0,0,0,0,0)),n.add(Pr,o,t,e,i-.024);let a=[[-.318,-.527],[-.277,-.396],[-.163,-.319],[0,-.29],[.163,-.319],[.277,-.396],[.318,-.527]];for(let[c,h,u]of[[rf,.025,0],[eo,.01,.014]])n.curve(c,h,a.map(([f,d])=>[t+f,e+d+f*Gt.rise+u,i+s*(u?.053:.032)]),14)}function of(n,t,e,i,s,r=1){let{steel:o,bronze:a,lacquer:c,chestnut:h,mahogany:u,glass:f,bulb:d,halo:l}=ti(n),p=f(t==="nightcar"),b=n.model(e,i,s,t,m=>{let{add:x,box:y,curve:_,panel:v}=m,w=vi(x);function M(S,g,T,A,C,R,N){let O=new we(C,R,N);return O.applyMatrix4(new Me().makeShear(Gt.rise,0,0,0,0,0)),x(S,O,g,T+g*Gt.rise,A)}M(o,0,-2.01,0,3.55,.135,1.28),M(u,0,-1.91,0,3.55,.105,1.28);for(let S of[-1,1]){let g=S*.626;M(c,0,-1.541,g,3.57,.69,.062),M(rf,0,-1.218,g,3.61,.045,.085),M(Pr,0,-1.164,g,3.6,.089,.092),M(eo,0,-1.112,g,3.6,.015,.101),M(my,0,-1.875,g,3.62,.079,.081),M(s1,0,-1.887,g,3.62,.043,.09),M(Pr,0,-.18,g,3.54,.143,.083),M(a,0,-.574,g,3.54,.034,.052),M(u,0,-.605,g,3.54,.031,.051);for(let C=-2;C<=2;C++){let R=C*.7,N=R*Gt.rise;gy(m,R,N,g,S);let O=new ie(.645,.873);O.applyMatrix4(new Me().makeShear(Gt.rise,0,0,0,0,0)),x(p,O,R,N-.687,g);for(let F of[-1,1]){y(Fi,R+F*.28,N-1.534+F*.28*Gt.rise,g*1.062,.013,.483,.019),M(Fi,R,-1.534+F*.241,g*1.062,.567,.015,.016),y(rf,R+F*.306,N-.823+F*.306*Gt.rise,g,.021,.583,.049);for(let V of[-1,1]){let B=R+F*.276;x(eo,new Wt(.023,.023,.021,8).rotateX(yc/2),B,B*Gt.rise-1.534+V*.232,g*1.079)}}C!==0&&(w(Fi,R,N-1.54,S*.673,.054,.055,.029),w(sf,R-.011,N-1.519,S*.699,.019,.015,.009)),y(to,R,N-2.036,S*.601,.155,.213,.075,$s),w(Fi,R,N-2.095,S*.641,.022),S===1&&C%2===0&&(y(Fi,R,N-.377,0,.016,.562,.016),x(a,new Zn(.102,.088,12),R,N-.628,0),w(d,R,N-.684,0,.069,.054,.069),v(l,R,N-.68,.008,.59,.59))}for(let C=0;C<=5;C++){let R=-1.75+C*.7,N=R*Gt.rise;y(Pr,R,N-1.02,g,.076,1.8,.1),y(Fi,R,N-1.534,g*1.078,.019,.634,.017),y(sf,R-.013,N-.641,g*1.082,.015,.907,.012);for(let O of[-1.87,-1.169,-.561,-.189])y(Pr,R,N+O,g,.092,.041,.112),w(Fi,R,N+O,S*.686,.014)}w(15435792,0,-1.56,S*.678,.113,.152,.041),w(16759305,-.012,-1.541,S*.704,.094,.126,.038),w(sf,-.043,-1.487,S*.739,.017,.033,.008);for(let C of[-1,1])w(3893546,C*.093,-1.384,S*.68,.078,.041,.023),_(10598465,.007,[[0,-1.424,S*.704],[C*.089,-1.38,S*.704],[C*.152,-1.398,S*.7]],5);for(let C of[-1.14,1.14]){let R=C*Gt.rise-2.047;x(to,new Wt(.142,.142,.118,24).rotateX(yc/2),C,R,S*.45),x(eo,new jt(.126,.015,5,20),C,R,S*.514);for(let N=0;N<4;N++)y(8672820,C,R,S*.518,.231,.021,.016,N*yc/4);w(Fi,C,R,S*.527,.06,.06,.025),w(eo,C,R,S*.55,.027,.027,.025)}let T=S*1.76,A=T*Gt.rise;y(c,T,A-1.53,0,.067,.72,1.23),v(p,T,A-.67,0,1.18,.89,S*yc/2);for(let C of[-.205,.205])y(Pr,T,A-.65,C,.076,1.05,.048);for(let C of[-1.87,-1.16,-.22])y(Pr,T,A+C,0,.079,.084,1.31);y(a,T+S*.035,A-.794,0,.045,.047,1.27);for(let C of[-.43,.43])w(Fi,T+S*.044,A-1.51,C,.055,.092,.092),w(sf,T+S*.089,A-1.473,C-.019,.014,.033,.032);w(to,S*1.85,A-1.976,0,.1,.097,.196),M(Pr,0,-.093,S*.64,3.72,.133,.125),M(a,0,-.049,S*.698,3.709,.025,.032)}for(let S=0;S<5;S++){let g=(S-2)*.68,T=g*Gt.rise;y(u,g,T-1.82,0,.68,.24,1.16),y(h,g,T-1.51,0,.35,.105,1.09);for(let A=0;A<5;A++)y(A%2?u:h,g+.184+A*.009,T-1.43+A*.117,0,.064,.109,1.08,-.07);y(a,g+.227,T-.895,0,.076,.036,1.11);for(let A of[-.51,.51])_(Fi,.016,[[g-.144,T-1.5,A],[g-.113,T-1.3,A],[g+.19,T-1.29,A]],6)}M(c,0,-.027,0,3.74,.089,1.367),M(i1,0,.026,0,3.49,.058,1.056),M(s1,0,.053,0,3.23,.052,.92);for(let S of[-.36,-.18,0,.18,.36])M(i1,0,.089,S,3.08,.038,.042);y(rf,0,.115,0,.29,.078,.26),y(d,0,.251,0,.172,.223,.172);for(let S of[-.087,.087])for(let g of[-.087,.087])y(Fi,S,.258,g,.015,.231,.015);x(a,new Zn(.176,.13,8),0,.411,0),w(Fi,0,.48,0,.041),v(l,0,.253,.099,.54,.54)},!1);for(let m of b)m.scale.x=r;return(m,x)=>{for(let y of b)y.position.x=m,y.position.y=x}}var Sc=Math.PI*2;function os(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,Sc),n.fillStyle=s,n.fill()}function vc(n,t,e,i,s,r,o,a){n.beginPath(),n.arc(t,e,i,s,r),n.lineWidth=a,n.strokeStyle=o,n.stroke()}function Mc(n,t,e){n.save();for(let i=0;i<t;i++)e(i),n.rotate(Sc/t);n.restore()}function o1(n,t){n.translate(256,256);let e=n.createLinearGradient(-175,-215,185,205);for(let[o,a]of[[0,"#9c4719"],[.13,"#ffd464"],[.23,"#fff8c4"],[.39,"#cf7619"],[.6,"#ffe99b"],[.81,"#bb5c1e"],[1,"#ffe591"]])e.addColorStop(o,a);let i=n.createRadialGradient(-20,80,50,0,0,210);i.addColorStop(0,"#fff9da"),i.addColorStop(.77,"#ffedbb"),i.addColorStop(1,"#c48236");let s=n.createRadialGradient(0,66,0,0,0,212);s.addColorStop(0,"#216387"),s.addColorStop(1,"#0a2145");let r=t==="clock";if(os(n,0,0,256,"#673016"),os(n,0,0,250,e),os(n,0,0,233,"#773714"),os(n,0,0,225,e),os(n,0,0,211,r?i:s),Mc(n,48,()=>os(n,0,-241,3.6,"#fff1bb")),vc(n,0,0,206,0,Sc,"#773714",5),r){let o="#1f3842";n.textAlign="center",n.textBaseline="middle",n.font="bold 43px Georgia,serif",vc(n,0,0,117,0,Sc,"#bf752b",2),vc(n,0,0,109,0,Sc,"#dcaa5b",3),Mc(n,60,a=>{n.fillStyle=o,a%5===0?n.fillRect(-4,-198,8,19):n.fillRect(-1.8,-197,3.6,10)}),Mc(n,12,a=>{n.fillStyle=o,n.fillText(["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"][a],0,-148),n.beginPath(),n.moveTo(0,-95),n.lineTo(14,-18),n.lineTo(-14,-18),n.fillStyle="#e6b968",n.fill()}),os(n,0,0,32,e)}else if(t==="sun")Mc(n,16,o=>{n.beginPath(),n.moveTo(-24,-77),n.quadraticCurveTo(17,-122,0,o%2?-154:-188),n.quadraticCurveTo(21,-137,21,-78),n.fillStyle=e,n.fill()}),os(n,0,0,96,"#97431d"),os(n,0,0,88,e),os(n,0,0,66,"#ffbb31"),os(n,0,0,55,i);else{n.beginPath(),n.moveTo(-4,-162),n.bezierCurveTo(-226,-126,-171,195,37,155),n.quadraticCurveTo(118,142,153,68),n.bezierCurveTo(42,140,-95,-38,-4,-162),n.fillStyle=e,n.fill();for(let[o,a,c]of[[79,-60,58],[133,18,20],[11,3,16],[0,-95,13]])n.save(),n.translate(o,a),Mc(n,4,()=>{n.beginPath(),n.moveTo(-c*.21,0),n.lineTo(0,c),n.lineTo(c*.21,0),n.fillStyle="#ffedac",n.fill()}),n.restore()}vc(n,0,0,245,3.7,5.2,"#fff7ca",3),vc(n,0,0,235,.4,1.8,"#9b4913",4)}var Ee=Math.PI,Pe=15048764,Mn=16766836,qe=1788234,as=7551263,Is=16769699;function pd(n,t,e,i,s,r=""){let{model:o}=n,{bronze:a}=ti(n);o(t,e,i,r,({box:c,bead:h,curve:u,turn:f,add:d})=>{let l=-s*.455;c(qe,l,.172,0,.07,.58,.137),c(Pe,l/2,.413,0,.587,.057,.088),u(Pe,.03,[[l,-.034,0],[l*.77,.167,0],[0,.401,0],[0,.26,0]]),d(Pe,new jt(.112,.018,6,24),l*.671,.275,0),h(Mn,0,.252,0,.062);for(let p of[-.049,.389])c(a,l,p,0,.109,.078,.141),h(Mn,l,p,.072,.021);for(let p of[-1,1])u(Pe,.013,[[l,.188,p*.035],[l*.85,.212,p*.035],[l*.85,.281,p*.035],[l,.316,p*.035]]),u(16772249,.007,[[.062*p,.175,.062*p],[.073*p,.061,.108*p],[.098*p,-.072,.13*p]],7);f(a,[[.199,-.169],[.218,-.18],[.221,-.14],[.177,-.1],[.13,.096],[.111,.163],[.047,.213],[0,.222]],0,0,0);for(let[p,b]of[[.207,-.133],[.147,.049],[.126,.137]])d(Mn,new jt(p,.012,6,24).rotateX(Ee/2),0,b,0);h(as,0,-.142,0,.198,.029,.198),h(Pe,0,-.19,0,.058),c(Is,0,-.383,0,.024,.36,.024),h(Pe,0,-.555,0,.043),f(Mn,[[0,-.718],[.059,-.716],[.031,-.602],[0,-.57]],0,0,0)})}function xy(n){let{model:t,map:e,paint:i,contact:s}=n,{mahogany:r,bronze:o,steel:a}=ti(n);s(7,.71,2.9,1.56,0),t(7,0,.71,"chart",({add:c,box:h,panel:u,turn:f,curve:d})=>{let l=vi(c);for(let y of[-.91,.91])for(let _ of[-.383,.383]){f(o,[[.108,0],[.108,.053],[.069,.084],[.077,.128],[.054,.165],[.081,.212],[.05,.266],[.06,.506],[.091,.54],[.091,.607]],y,0,_);for(let v of[.042,.213,.552])l(Mn,y,v,_,.101,.022,.101)}h(r,0,.429,0,1.991,.306,.746),h(Pe,0,.294,0,1.998,.021,.756),h(r,0,.438,.407,1.442,.284,.087),u(i(e("porters",[195,818,383,82])),0,.438,.452,1.427,.271);for(let y of[-.46,.46])l(Mn,y,.44,.466,.043);c(Pe,new jt(.116,.015,6,32),0,.43,.476),h(r,0,.608,0,2.21,.095,1.082),h(o,0,.653,0,2.244,.052,1.115);let p=new ie(2.16,1.04),b=p.attributes.uv;for(let y=0;y<b.count;y++){let _=b.getY(y)*.099;b.setX(y,_+b.getX(y)*(1-2*_))}c(i(e("porters",[115,704,548,88])),p.rotateX(-Ee/2),0,.681,0);for(let y of[-.822,.822])f(Pe,[[.112,.678],[.112,.717],[.067,.734],[.033,.81],[.043,.892],[.02,.935],[0,.94]],y,0,-.27);for(let y of[-1,1]){for(let _ of[-.461,.461])c(o,new Wt(.089,.096,.058,8),y,.697,_),l(Mn,y,.732,_,.042,.023,.042);for(let _ of[-1,1])d(Pe,.018,[[y*.755,.599,_*.382],[y*.751,.397,_*.382],[y*.656,.329,_*.382],[y*.568,.389,_*.382]]);for(let _=0;_<5;_++)l(Pe,y*(.225+_*.09),.592,.447,.014)}for(let y of[-.51,.51])h(Pe,0,.687,y,2.114,.022,.023);for(let y of[-1.057,1.057])h(Pe,y,.687,0,.023,.022,1.036);c(o,new jt(.132,.012,5,24),0,.434,.473);for(let y=0;y<8;y++){let _=y*Ee/4;h(Mn,.091*Math.sin(_),.434+.091*Math.cos(_),.483,.021,.081,.024,-_)}let m=-.822,x=Ee/2-.31;c(Pe,new Wt(.062,.031,.44,16).rotateZ(x),m,.95,-.27);for(let y of[-.217,-.11,.139,.213]){let _=y>0?.074:.048;c(Mn,new Wt(_,_,.023,16).rotateZ(x),m-y*Math.sin(x),.95+y*Math.cos(x),-.27)}l(qe,-1.033,1.017,-.27,.029,.056,.056);for(let[y,_]of[[0,0],[0,Ee/2],[Ee/2,.34],[-.417,.825]])c(Pe,new jt(.164,.014,6,26).rotateY(_).rotateX(y),.822,1.067,-.27);l(a,.822,1.067,-.27,.103),c(Mn,new jt(.104,.01,5,26).rotateX(Ee/2-.264),.822,1.067,-.27),l(Mn,.822,1.24,-.27,.027),h(Pe,0,.71,-.146,.426,.058,.19),h(as,0,.785,-.146,.158,.119,.098);for(let[y,_,v,w]of[[12397850,.867,.307,.096],[Is,.901,.334,.062],[qe,.939,.351,.031]])l(y,0,_,-.146,v,w,.114);h(as,.026,1.227,-.146,.021,.594,.021),l(Pe,.026,1.53,-.146,.021),h(13775900,.097,1.486,-.146,.135,.062,.008);for(let y of[-1,1]){let _=y*.32;d(as,.006,[[_,.945,-.146],[_*.55,1.19,-.146],[.026,1.484,-.146]]);let v=new un;v.moveTo(.026+y*.019,.979),v.quadraticCurveTo(_*.63,.944,_*.862,.986),v.quadraticCurveTo(_*.37,1.188,.026+y*.019,1.406),v.closePath(),c(Is,new On(v,{depth:.013,bevelEnabled:!1}),0,0,-.151)}})}function _y(n,t){let{model:e}=n,{bronze:i}=ti(n),s=e(7,.009,3.619,"",({box:r,add:o})=>{for(let[h,u,f]of[[1.535,3691608,.028],[1.482,11358515,.067],[1.419,i,.024],[.966,11358515,.016],[.294,i,.042]])o(u,new ji(h,h+f,80).rotateX(-Ee/2));for(let h=0;h<16;h++){let u=h*Ee/8,f=h%2?.968:1.364;for(let l of[-1,1]){let p=new un;p.moveTo(0,.336),p.lineTo(.121*l,.536),p.lineTo(0,f),p.closePath(),o(l>0?Is:3691608,new Go(p).rotateX(-Ee/2).rotateY(u),0,.001,0)}let d=h*Ee/8+Ee/16;r(11358515,1.319*Math.sin(d),.001,1.319*Math.cos(d),.066,.006,.066)}o(n.paint(n.map("stone",[629,629,623,623])),new _n(.294,48).rotateX(-Ee/2));for(let h of[-1,1])for(let[u,f,d]of[[0,11358515,.104],[.112,3691608,.037]])r(f,0,0,h*2.911-.1+h*u,12.614,.009,d),r(f,h*(6.26+u),0,-.1,d,.009,5.936)},!1);for(let r of s)r.material=n.own(r.material.clone()),r.userData.figure=!0;e(7,0,3.5,"",({box:r,add:o})=>{r(t,0,-.235,0,14.27,.46,7.34),r(11952963,0,-.485,0,14.18,.082,7.28),r(t,0,-.55,0,14.13,.101,7.24),r(13600344,0,-6.57,0,13.92,12,6.98);for(let c of[-6.78,-3.4,0,3.4,6.78])r(t,c,-6.57,0,.326,12,7.184);function a(c,h,u,f,d=!1){let l=(p,b,m,x,y)=>r(t,c+(d?0:p),b,h+(d?p:0),d?y:m,x,d?m:y);l(0,.115,u,.23,.31),l(0,.81,u,.135,.344),l(0,.755,u,.037,.368),l(0,.901,u,.042,.377);for(let p of[-u/2,0,u/2])l(p,.463,.375,.924,.375),l(p,.922,.451,.094,.451),l(p,.991,.383,.067,.383);for(let p=1;p<f;p++){if(p===f/2)continue;let b=u*(p/f-.5),m=[[.095,.221],[.093,.281],[.055,.332],[.095,.458],[.08,.521],[.039,.61],[.04,.682],[.07,.712],[.07,.75]];o(t,new Bn(m.map(([x,y])=>new Tt(x,y)),10),c+(d?0:b),0,h+(d?b:0))}}a(0,3.482,13.91,36),a(0,-3.418,5.832,16);for(let c of[-6.953,6.953])a(c,-.146,6.89,18,!0)})}function yy(n,t,e,i){let{model:s}=n,{bronze:r,chestnut:o,steel:a}=ti(n),c=Math.atan(Gt.rise)*e,h=Math.hypot(1,Gt.rise);s(t,0,-.98,"",({box:u,add:f})=>{let d=vi(f),l=2.351,p=-16.5,b=(p+l)/2,m=(l-p)*h,x=2.765-2.188,y=x+b*Gt.rise,_=Gt.rise*e;u(11364672,e*(l-1.98)/2,-4.609,0,l+1.98,8.86,1.98).applyMatrix4(new Me().makeShear(_,0,0,0,0,0)).translate(0,x,0);for(let g=0;g<4;g++){let T=e*(-3.711-g*3.5),A=x+T*_,C=new un;C.moveTo(-1.766,-.272-1.766*_),C.lineTo(1.766,-.272+1.766*_),C.lineTo(1.766,-2.417),C.lineTo(1.486,-2.417),C.absarc(0,-2.417,1.486,0,Ee),C.lineTo(-1.766,-2.417),C.closePath(),f(13994580,new On(C,{depth:1.862,bevelEnabled:!1}),T,A,-.931);for(let O of[-1,1])f(Is,new ji(1.455,1.642,32,1,0,Ee).rotateY(O>0?0:Ee),T,A-2.417,O*.937);let R=T-e*1.747,N=x+R*_;u(13005900,R,N-6.569,0,.637,12.47,1.875),u(i,R,N-2.417,0,.786,.21,2.007)}let w=e*(p+1.651),M=x+w*_;u(13068613,w,M-6.688,0,5.64,12.126,3.99),u(i,w,M-.608,0,5.827,.248,4.12);for(let g of[-2.178,2.178]){for(let T of[-1.551,1.551])u(i,w+g,M+1.176,T,.342,3.491,.331),u(Is,w+g,M+2.653,T,.511,.196,.521);u(qe,w+g,M+2.807,0,.288,.197,4.034)}u(as,w,M+2.922,0,5.513,.148,4.24);for(let g of[-1,1]){u(14047794,w,M+3.184,g*1.075,5.711,.166,2.238,0,g*.209);for(let T of[-2.521,-.879,.879,2.521])u(i,w+T,M-6.657,g*1.958,.343,12,.282);u(qe,w,M+.333,g*1.901,5.604,.034,.064);for(let T=-8;T<=8;T++)u(qe,w+T*.335,M-.075,g*1.901,.037,.837,.037)}u(i,e*b,y-.3,0,m,.173,1.977,c);for(let g=-16.25;g<l;g+=.48)u(as,g*e,x+g*Gt.rise-.193,0,.124,.124,1.619,c);for(let g of[-.45,.45])u(a,e*b,y-.085,g,m,.114,.134,c),u(r,e*b,y-.024,g,m,.044,.162,c),u(qe,e*2.117,x+.874,g,.16,.52,.14),u(as,e*2.036,x+1.115,g,.166,.203,.39),d(Pe,e*2.119,x+1.237,g,.075);u(qe,e*2.093,x+1.115,0,.11,.17,1.434);let S=e*(l+.026);u(i,S,.882,0,.134,.196,2.093);for(let g of[-.821,.821])u(i,S,-3.461,g,.167,8.676,.206);for(let g of[-1.238,1.238]){for(let A of[-1,1]){let C=g+A*1.265*.5;u(qe,C,.477,1.224,.075,.954,.075),d(Pe,C,.976,1.224,.057)}for(let A of[.16,.837])u(qe,g,A,1.224,1.265,.048,.052);for(let A=-2;A<=2;A++){let C=g+A*.211;u(qe,C,.477,1.224,.027,.69,.031),d(Pe,C,.731,1.224,.041,.057,.041),A<2&&f(qe,new jt(.097,.012,5,13),C+.106,.301,1.224)}u(Mn,g,.872,1.224,1.265,.022,.046),u(Pe,g,.114,1.224,1.265,.021,.047)}for(let g=0;g<4;g++){let T=(g+1)*.213,A=1.333-g*.156;u(o,0,T/2,A,1.086,T,.168),u(a,0,T-.055,A+.083,1.113,.036,.019);for(let C of[-.456,.456])d(Mn,C,T-.055,A+.099,.013);u(Pe,0,T,A+.065,1.113,.024,.055)}})}function vy(n,t,e,i,s,r){let{model:o,map:a,paint:c}=n,{bronze:h,steel:u,mahogany:f,halo:d}=ti(n);n.contact(t,.236,4.41,1.21,0),yy(n,t,e,i),of(n,e<0?"nightcar":"car",t,2.765,-.98,e),o(t,0,-.88,"",({box:l,curve:p,add:b,panel:m})=>{let x=vi(b);for(let y of[-2.04,2.04]){for(let _ of[-1.023,.973]){let v=_>0?0:-.093+y*e*Gt.rise;l(i,y,(3.36+v)/2,_,.278,3.36-v,.278);for(let[S,g,T]of[[v+.116,.378,.239],[2.976,.376,.106],[3.068,.453,.111]])l(i,y,S,_,g,T,g);l(u,y,3.357,_,.198,.555,.201);for(let S of[v+.269,2.889,3.117])l(h,y,S,_,.326,.031,.327);for(let S of[-.101,.101])l(Is,y+S,(2.54+v)/2,_,.026,2.026-v,.306);let w=-Math.sign(y);p(qe,.044,[[y,3.041,_],[y+w*.19,3.394,_],[y+w*.861,3.614,_]]),b(Pe,new jt(.098,.023,6,20),y+w*.169,3.488,_),x(Pe,y,3.078,_,.075),p(qe,.026,[[y,2.891,_],[y+w*.081,3.109,_],[y+w*.306,3.292,_],[y+w*.888,3.586,_]]);let M=_+Math.sign(_)*.084;for(let S=0;S<6;S++){let g=S*Ee/3,T=y+w*.169+.064*Math.cos(g),A=3.488+.064*Math.sin(g);l(Mn,T,A,M,.082,.015,.025,g)}x(Mn,y+w*.169,3.488,M,.034),l(qe,y,2.744,_+Math.sign(_)*.129,.266,.266,.019),m(c(a("stone",[629,629,623,623])),y,2.74,_+Math.sign(_)*.141,.229,.229,_>0?0:Ee)}l(qe,y,3.64,0,.201,.162,2.457)}for(let y of[-1.031,.989]){l(u,0,3.661,y,4.667,.176,.186);let _=Math.sign(y);for(let v=-8;v<=8;v++){let w=.242*v,M=y+_*.106;l(Pe,w,3.672,M,.056,.056,.013,Ee/4),x(Is,w,3.672,M+_*.01,.013)}l(Pe,0,3.744,y,4.695,.024,.204),l(Pe,0,3.592,y,4.683,.038,.199);for(let v of[-1.29,1.29]){l(qe,v,3.47,y,.032,.295,.033),b(s,new Wt(.116,.076,.244,8),v,3.285,y),b(h,new Zn(.152,.087,8),v,3.435,y);for(let w of[-1,1])l(qe,v+w*.079,3.286,y+_*.049,.016,.253,.017,-w*.118);e<0&&m(d,v,3.279,y+_*.115,.978,.978),x(Mn,v,3.123,y,.044),x(Pe,v,3.423,y,.121,.041,.121),x(Pe,v,3.152,y,.069,.026,.069)}}l(f,0,3.83,.018,4.819,.221,2.55);for(let y=-8;y<=8;y++)l(as,y*.265,3.719,.018,.091,.131,2.763);for(let y of[-1,1]){l(11681832,0,4.036,.018+y*.678,4.96,.129,1.442,0,.216*y);for(let _=-11;_<=11;_++){let v=new Wt(.112,.112,1.477,10).rotateX(Ee/2+y*.216);b([13193519,14576951,12140834,15367236,13325616][(_+11)%5],v,_*.215,4.1,.018+y*.685);let w=new _n(.079,10,0,Ee).rotateY(y>0?0:Ee).rotateX(y*.216);b(7746081,w,_*.215,3.941,.018+y*1.409);let M=new ji(.08,.104,10,1,0,Ee).rotateY(y>0?0:Ee).rotateX(y*.216);b(14778952,M,_*.215,3.941,.018+y*1.412)}for(let _ of[-1,1]){let v=_===-e,w=v?1.764:1.283,M=new ie(w,w*.844,10,4),{position:S}=M.attributes;for(let g=0;g<S.count;g++){let T=S.getX(g),A=S.getY(g),C=Math.max(0,_*T-.193);S.setXYZ(g,T-_*C*.57,A,y*(.077*Math.cos(T*5)+.041*Math.sin(A*6)-C*.967))}M.computeVertexNormals(),b(c(r[v?4:3],16777215,!0),M,2.03*_,4.117-w*.422,1.421*y)}}b(13984817,new Wt(.136,.136,5.037,12).rotateZ(Ee/2),0,4.239,0);for(let y of[-1,1]){x(15104057,y*2.51,4.239,0,.051,.125,.125),p(6443306,.031,[[y*2.07,.306,1.092],[y*2.158,1.943,1.103],[y*2.041,3.378,1.127],[y*1.781,3.924,1.312],[y*1.588,4.023,1.021]]);for(let _=0;_<4;_++){let v=2.49+_*.382,w=y*(2.116+.088*Math.cos(_*4)),M=new ie(.664,.87).rotateY(y*(_%2?.569:-.284)).rotateZ(.094*_);b(c(r[y===e?3:4],16777215,!0),M,w,v,1.219)}}})}function My({kit:n,plaster:t,bushes:e,block:i},s,r,o,a){let{model:c,map:h,paint:u}=n,f=u(h("stone",[4,632,618,618]),16776690),{bronze:d,mahogany:l,halo:p}=ti(n);n.contact(s,.093,3.914,1.607,0);let b=u(h("bottega",[645,209,378,726])),m=u(h("shutters",[140,358,259,432])),x=3.814;c(s,0,-.947,"",({box:_,add:v,panel:w})=>{_(13467731,0,-4.091,0,3.97,8.18,1.931),_(f,0,2.486,0,3.97,4.972,1.931);for(let M of[-1.931,1.931]){_(t,M,2.434,0,.169,4.875,2.019);for(let g of[-.761,.761])_(t,M,-4.88,g,.169,9.761,.36);let S=Math.sign(M);w(u(h("stone",[629,629,623,623])),M*1.045,3.721,0,.677,.677,S*Ee/2),_(as,S*2.024,1.995,0,.115,1.527,.887),w(m,S*2.085,1.995,0,.824,1.409,S*Ee/2);for(let g of[1.211,2.779])_(t,S*2.045,g,0,.264,.126,1.12)}for(let[M,S,g]of[[4.738,4.074,2.13],[4.844,4.213,2.24],[4.943,4.356,2.362]])_(t,0,M,0,S,.128,g);for(let M of[-1,1]){_(as,M*1.071,5.235,0,2.332,.194,2.449,-M*.265);for(let S=-5;S<=5;S++){let g=new Wt(.122,.122,2.342,12).rotateZ(Ee/2-M*.265);v([14310192,13517862,15170618][(S+5)%3],g,M*1.083,5.349,S*.223)}}v(11549734,new Wt(.144,.144,2.543,14).rotateX(Ee/2),0,5.662,0)});let y=[];for(let _ of[-1,1]){let M=function(g,T){return new Wt(g,g,T,48).rotateX(Ee/2)},S=function({add:g},T,A,C){g(as,M(C,.179),0,A,.074*_),g(Pe,M(C*.993,.066),0,A,.163*_),g(T,new _n(C*.979,64).rotateY(w),0,A,.199*_),g(Mn,new jt(C*.966,C*.029,7,54),0,A,.193*_)},v=-.947+_*.974,w=_>0?0:Ee;c(s,0,v,"passage",g=>{let{box:T,curve:A,add:C,panel:R}=g,N=vi(C),O=new un;O.moveTo(-.949,0),O.lineTo(.949,0),O.lineTo(.949,1.977),O.absellipse(0,1.977,.949,.748,0,Ee),O.closePath();let F=new Go(O,24),{position:V,uv:B}=F.attributes;for(let X=0;X<B.count;X++)B.setXY(X,V.getX(X)/1.898+.5,V.getY(X)/2.725);C(b,F.rotateY(w)),T(qe,0,1.357,_*.018,.027,2.71,.037),T(6570785,0,1.897,_*.019,1.849,.06,.04),T(d,0,1.922,_*.052,1.849,.016,.024);for(let X=1;X<10;X++){let rt=X*Ee/10,ft=.888*Math.cos(rt),ct=.719*Math.sin(rt),it=Math.hypot(ft,ct);T(Pe,ft/2,1.95+ct/2,_*.035,it,.018,.028,Math.atan2(ct,ft))}for(let X of[-1,1]){let rt=1.077*X;T(t,rt,.992,_*.055,.316,1.989,.206),T(t,rt,1.995,_*.069,.415,.106,.255);for(let St of[.047,.482,.972,1.453,1.937])T(Is,rt,St,_*.063,.325,.026,.227);let ft=X*.093,ct=2446154;for(let St of[.043,.818])T(ct,St*X,.936,_*.036,.059,1.826,.058);for(let St of[.139,.767,1.777])T(ct,X*.439,St,_*.035,.773,.058,.058);for(let St of[.172,.724])for(let[ee,zt]of[[.454,.482],[1.295,.804]])T(ct,X*St,ee,_*.022,.043,zt,.036),T(7636566,X*St,ee,_*.046,.011,zt,.011);T(l,ft,1.09,_*.052,.099,.438,.031);for(let St of[.304,1.541])T(qe,X*.764,St,_*.062,.204,.044,.031),N(Mn,X*.718,St,_*.079,.019);A(Pe,.023,[[ft,.932,0],[ft,.975,_*.101],[ft,1.2,_*.101],[ft,1.237,0]]);for(let St of[.926,1.247])N(Mn,ft,St,.035*_,.043);let it=1.509*X;A(qe,.024,[[it,2.382,0],[it,2.637,.15*_],[it,2.603,.302*_],[it,2.497,.303*_]]),C(qe,new Zn(.158,.143,6),it,2.436,.303*_),C(o,new Wt(.112,.072,.216,6),it,2.263,.303*_),N(Pe,it,2.149,.303*_,.091,.055,.091),N(qe,it,2.084,.303*_,.036);for(let St of[-.078,.078])T(qe,it+St,2.275,_*.345,.019,.251,.019);r&&(R(p,it,2.263,_*.426,1.411,1.411,w),R(p,it,2.259,_*.029,2.789,3.88,w))}for(let X=0;X<13;X++){let rt=new un,ft=X*Ee/13,ct=(X+1)*Ee/13;rt.absellipse(0,1.977,1.243,1.02,ft,ct),rt.absellipse(0,1.977,.915,.716,ct,ft,!0),rt.closePath();let it=X===6?.242:.186,St=new On(rt,{depth:it,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:24}),{position:ee,uv:zt}=St.attributes;for(let tt=0;tt<zt.count;tt++){let yt=(ee.getX(tt)+1.32)/2.661,pt=(ee.getY(tt)-1.88)/1.206;zt.setXY(tt,yt,pt)}C(X===6?Is:t,St.rotateY(w),0,0,-_*.018)}S(g,a[r?"sun":"moon"],2.134,.361)}),c(s,x,v,"stationClock",g=>{let{add:T,box:A}=g,C=vi(T);S(g,a.clock,0,.758),T(d,new jt(.764,.036,6,54),0,0,_*.125);for(let R=0;R<2;R++){let N=R*Ee+.613;T(16774853,new jt(.713,.008,4,16,.615).rotateZ(N),0,0,_*.234)}for(let R of[-.532,.532]){T(qe,M(.101,.088),R,-.792,.064*_),A(Pe,R,-.792,.178*_,.047,.05,.23);for(let N of[-.062,.062])T(Mn,new jt(.058,.023,7,18),R+N,-.792,.302*_)}for(let R=0;R<12;R++){let N=R*Ee/6;C(Pe,.76*Math.sin(N),.76*Math.cos(N),_*.08,.057)}C(Pe,0,0,.259*_,.059),C(Mn,0,0,.307*_,.025)});for(let[g,T]of[.323,.515].entries()){let A=i(qe,s,x,v+(.226+g*.021)*_,.053-g*.018,T,.014,!1);y.push({hand:A,s:_,i:g,len:T})}c(s,0,v,"",({panel:g,curve:T,add:A})=>{for(let C of[-1,1]){let R=u(e[C>0?3:5],16777215,!0),N=new ie(1.46,1.934,10,5),O=N.attributes.position;for(let F=0;F<O.count;F++){let V=O.getX(F),B=O.getY(F);O.setZ(F,_*(.061*Math.sin(11*V+B)-Math.max(0,C*V-.433)*.627))}N.computeVertexNormals(),A(R,N,1.453*C,3.977,_*.223),T(6373922,.023,[[C*1.817,.4,_*.173],[C*1.815,2.459,_*.159],[C*1.234,3.156,_*.26],[C*.992,4.607,_*.126]]);for(let F=0;F<3;F++){let V=C*(1.825-.188*F),B=2.934+F*.205;A(R,new ie(.722,.942).rotateY(C*.41).rotateZ(C*.35),V,B,_*.302)}g(u(h("stone",[629,629,623,623])),1.077*C,1.712,_*.173,.219,.219,w)}})}return _=>{let v=240+_.clocks[r?1:0]*5;for(let{hand:w,s:M,i:S,len:g}of y){let T=v*Ee/(S?30:360)*M;w.position.x=s+Math.sin(T)*g/2,w.position.y=x+Math.cos(T)*g/2,w.rotation.z=-T}}}function a1(n){let{kit:t,zone:e,ground:i,pietra:s,plaster:r,flat:o,silhouette:a,sprite:c,girl:h,bushes:u,pot:f}=n;e("station"),i(-.135,14.135,-.17,7.17,0,s),_y(t,r),xy(t);for(let p of[.047,13.953])f(p,6.982,.969,0,.891);f(4.946,.359,0,2,.783),f(8.862,.377,0,0,.845);let d={};for(let p of["clock","sun","moon"]){let b=a(512,512,m=>o1(m,p));b.colorSpace=$e,d[p]=o(b)}let l=[];for(let p of[!0,!1]){e(p?"night":"day");let b=p?2:12,m=14-b,x=p?-1:1,y=o(null,{color:p?16772767:16769698});if(p){let _=t.own(ti(t).halo.clone());_.opacity=.23,t.model(0,0,0,"",({add:v})=>{for(let[w,M,S,g]of[[b,1.388,6.612,4.895],[m,1.39,6.322,4.887],[7,.734,4.936,3.87]])v(_,new ie(S,g).rotateX(-Ee/2),w,.013,M)},!1)}l.push(My(n,b,p,y,d)),vy(t,m,x,r,y,u),pd(t,m+x*2.54,1.907,.171,x,"bell");for(let _ of[-1,1])f(b+_*1.588,.413,0,1,1.264);p&&c(h,10.67,0,2.11,1.48,"lina")}return l}var Oe=Math.PI,Vn=13074734,ei=16763491,Oi=1591363,Ir=2651498,Sy=8865315;function c1({kit:n,ground:t,plaster:e,mural:i,tile:s,roof:r}){let{map:o,model:a,paint:c,contact:h}=n,u=o("corte");for(let[m,x,y]of[[10,19.45,-7],[19.45,21.65,-5.4],[21.65,22,-7]]){let _=t(m,x,y,0,r,u);_.material.map.offset.x=(m-10)/3}let f=i(s,18,r+.019,-.46,.81,.81);f.rotation.x=-Oe/2,f.position.y=r+.019,by(n,r),wy(n,e,r),Ry(n,r),h(13.3,-4.91,2.55,1.05,r);for(let m of[12.51,14.14])for(let x of[-4.64,-5.16])h(m,x,.342,.226,r);let d=c(o("orchard",[1030,311,268,11]));for(let m of a(13.3,r,-4.91,"bench",x=>Ay(x,d)))m.rotation.y=.114;h(18.34,-5.28,1.64,1.57,r);for(let[m,x]of[[18.46,-4.74],[18.75,-5.65],[17.81,-5.44]])h(m,x,.344,.222,r);let l=c(o("orchard",[1206,539,7,38]));a(18.34,r,-5.28,"lens",m=>Ey(m,l)),h(11.15,-4.99,2.61,2.03,r),a(11.15,r,-4.99,"rooflight",m=>Cy(m,c(o("orchard",[170,640,550,240])),d));let p=c(o("lemon",[701,367,133,117])),b=c(o("lemon",[1191,308,185,150]));for(let[m,x,y,_,v,w]of[[10,-.12,.98,.94,p,2],[22,-.12,.98,.94,p,2],[16.71,-6.18,0,1.36,b,3],[17.22,-6.02,0,.76,p,2],[10.53,-6.35,0,1.13,b,2],[21.44,-1.05,0,1.04,b,3]]){h(m,x,y?.48:1.34,y?.48:1.21,r+y);let M=c(n.sprigs[w],16777215,!0);for(let S of a(m,r+y,x,"",g=>Ty(g,v,M)))S.scale.setScalar(_)}}function by({own:n,part:t,model:e},i){let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d"),o=421,a=()=>(o=o*16807%2147483647)/2147483647;function c(f,d,l,p,b,m){r.globalAlpha=m,r.beginPath(),r.ellipse(f,d,l,p,b,0,2*Oe),r.fill()}r.fillStyle="white";for(let[f,d,l,p]of[[130,240,195,230],[283,334,216,183],[422,264,226,166],[616,207,135,174],[641,392,127,131],[354,572,128,95],[126,492,115,101]])for(let b=0;b<47;b++){let m=a()*2*Oe,x=Math.sqrt(a()),y=f+l*x*Math.cos(m),_=d+p*x*Math.sin(m);for(let v=0;v<28;v++){let w=a()*2*Oe,M=a()*75;c(y+M*Math.cos(w),_+M*Math.sin(w),7+a()*13,3+a()*6,w,.25+a()*.64)}}r.globalCompositeOperation="destination-out";for(let f=0;f<224;f++){let d=a()*750,l=a()*670;for(let p=0;p<7;p++)c(d+a()*44,l+a()*36,8+a()*12,4+a()*8,a()*Oe,.66)}r.globalCompositeOperation="destination-in",r.globalAlpha=1;for(let[f,d]of[[1024,0],[0,768]]){let l=r.createLinearGradient(0,0,f,d);for(let[p,b]of[[0,0],[.055,1],[.845,1],[1,0]])l.addColorStop(p,"rgba(255,255,255,"+b+")");r.fillStyle=l,r.fillRect(0,0,1024,768)}let h=n(new je({map:n(new Fn(s)),color:2563134,transparent:!0,opacity:.492,depthWrite:!1})),u=t(new ie(8.93,6.7).rotateX(-Oe/2),h,14.55,i+.012,-3.5,1,1);u.userData.figure=!0,e(0,i+.018,0,"",({add:f})=>{for(let[d,l,p]of[[11.88,-4.186,7],[14.112,-3.419,6],[15.213,-5.18,9],[16.536,-5.62,6],[12.39,-1.217,4],[18.974,-4.81,12],[21.681,-3.46,7],[10.764,-1.792,7]])for(let b=0;b<p*3;b++){let m=a()*2*Oe,x=.14+a()*1.12,y=d+Math.cos(m)*x,_=l+Math.sin(m)*x;if(y<10.36||y>21.64||_>-.38)continue;let v=new Ue(1,5,3).scale(.033,.009,.057).rotateX(.131).rotateY(m);f(d>18||a()<.46?14420568:a()>.39?15181593:9605924,v,y,.002*a(),_)}},!1)}function wy({model:n,map:t,paint:e,sprigs:i},s,r){let o=e(i[1],16777215,!0),a=e(t("stone",[650,52,581,124]));n(0,r,0,"",({add:c,box:h,bead:u})=>{let f=[[.082,0],[.08,.05],[.05,.09],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]],d=new Bn(f.map(p=>new Tt(...p)),8);function l(p,b,m,x){let y=m-p,_=x-b,v=Math.abs(y||_),w=Math.floor(v/.38),M=Math.ceil(v/1.4);for(let S=0;S<M;S++){let g=(S+.5)/M;for(let[T,A,C]of[[.12,.24,.31],[.81,.14,.36]])c(a,new we(v/M,A,C).rotateY(y?0:Oe/2),p+g*y,T,b+g*_)}for(let S=1;S<w;S++)c(s,d.clone(),p+y*S/w,.24,b+_*S/w)}for(let[p,b]of[[10,17],[19,22]])l(p,-.12,b,-.12);l(10,-6.95,19.45,-6.95);for(let p of[10,22])l(p,-6.95,p,-.12);for(let[p,b]of[[10,-.12],[13.52,-.12],[17,-.12],[19,-.12],[22,-.12],[10,-6.95],[16.61,-6.95],[19.45,-6.95],[22,-6.95]])h(s,p,.45,b,.38,.9,.38),h(s,p,.92,b,.47,.12,.47);for(let p of[10,13.52,17,19,22])c(o,Lr(1.04,.99,0,.16),p,.54,.114),c(o,Lr(.86,.74,Oe,.18),p,.62,-.34);for(let p of[-1,1]){let b=20.55+p*1.156,m=20.55+p*.89;h(s,b,-.845,-6.21,.242,2,1.62),h(s,b,-1.364,-7.866,.242,1.054,1.793),h(s,b,-.476,-7.866,.242,.951,2.192,0,-Math.atan(.5)),h(Oi,m,-.197,-7.636,.073,.071,2.69,0,-Math.atan(.5));for(let x=0;x<=4;x++){let y=.391-.291*x,_=-6.46-.582*x;h(Oi,m,y-.427,_,.045,.871,.045),u(Vn,m,y,_,.057)}}h(s,20.55,-1.74,-9.41,2.47,.41,1.34),h(s,19.394,-1.36,-9.41,.242,1.16,1.34),h(s,20.55,-1.604,-10.08,2.47,.661,.25),h(Vn,20.55,-.655,-10.08,2.47,.073,.093);for(let p=-5;p<=5;p++)h(Oi,20.55+p*.23,-.967,-10.08,.041,.662,.041);for(let p=0;p<10;p++){let b=-.17*p,m=-5.57-.34*p;h(12413511,20.55,b-.21,m,2.11,.42,.34),h(a,20.55,b-.025,m,2.11,.058,.337),h(16569496,20.55,b-.022,m-.155,2.01,.047,.048)}})}function Lr(n,t,e,i,s=0){let r=new ie(n,t,6,4),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)*2/n,h=o.getY(a)*2/t;o.setZ(a,i*(1-c*c-h*h*.64))}return r.computeVertexNormals(),r.rotateX(s).rotateY(e)}function Ty({turn:n,add:t},e,i){for(let[a,c]of[[.046,.187],[.356,.276],[.461,.22]])t(Vn,new jt(c,.012,6,24).rotateX(Oe/2),0,a,0);let s=n(e,[[.155,0],[.19,.025],[.19,.067],[.273,.18],[.292,.29],[.268,.385],[.214,.43],[.216,.49],[.186,.49],[.181,.43],[0,.43]],0,0,0),{position:r,uv:o}=s.attributes;for(let a=0;a<o.count;a++)o.setXY(a,.5+.473*r.getX(a)/.292,r.getY(a)/.49);for(let a=0;a<4;a++){let c=Oe*a/2+.21;t(i,Lr(.87,.668,c,.174,-.26),.146*Math.sin(c),.683+.056*(a%2),.146*Math.cos(c))}t(i,Lr(.81,.65,.24,.12).rotateX(-1.28),0,.819,0)}function Ay({box:n,curve:t,bead:e,turn:i},s){for(let r of[-1,1]){let o=.82*r;for(let a of[-.24,.24])i(Oi,[[.068,0],[.064,.044],[.04,.07],[.028,.29],[.051,.4],[.045,.48]],o,0,a),i(Vn,[[.066,.027],[.066,.055],[.046,.075]],o,0,a),e(ei,o,.468,1.29*a,.027);n(Oi,o,.45,0,.103,.1,.61),t(Ir,.033,[[o,.48,.239],[o,.72,.218],[o,.732,-.14],[o,.92,-.26],[o,.77,-.27],[o,.48,-.25]]),t(Oi,.033,[[o,.49,-.25],[o,.959,-.27],[o*.67,1.056,-.27],[o*.31,1.226,-.27],[0,1.29,-.27]]);for(let[a,c]of[[0,1],[1,.76],[2,.57]]){let h=r*(.234+a*.235),u=.919-.053*a;t(Ir,.022,Array.from({length:24},(f,d)=>{let l=.276*(1-d/30)*c,p=d*.32-Oe/2;return[h+Math.cos(p)*l*r,u+Math.sin(p)*l,-.27]}),24),e(Vn,h,u,-.27,.035)}e(ei,o,.731,.213,.044),t(Ir,.017,[[o,.413,-.174],[o,.217,.032],[o,.293,.143],[o,.407,.078]]),t(Ir,.014,[[0,.861,-.27],[r*.074,.943,-.27],[r*.071,.885,-.27]]);for(let a of[-.243,.243])i(Ir,[[.03,.136],[.052,.162],[.045,.185],[.03,.204]],o,0,a),i(ei,[[.052,.16],[.052,.174]],o,0,a);t(Oi,.017,[[o,.492,.021],[o,.644,.086],[o,.69,.178],[o,.633,.198],[o,.628,.17]]),t(Ir,.021,[[o,.112,.239],[o*.871,.271,.239],[o*.67,.394,.239],[o*.618,.311,.239],[o*.722,.301,.239]]),t(Ir,.019,[[0,.741,-.27],[r*.13,.952,-.27],[r*.104,1.115,-.27],[0,1.172,-.27]]),t(Vn,.012,[[o,.961,-.269],[o*.654,1.08,-.269],[o*.3,1.249,-.269],[0,1.312,-.269]])}n(s,0,.423,0,1.78,.074,.55);for(let r=-2;r<=2;r++)n(s,0,.497,.115*r,1.78,.07,.098);n(Vn,0,.493,.282,1.78,.023,.016),n(Oi,0,.666,-.26,1.69,.052,.052),n(Oi,0,.94,-.27,.035,.66,.04),e(ei,0,1.287,-.27,.044),e(Vn,0,1.131,-.267,.041,.075,.051),n(14987628,.27,.632,.018,.43,.252,.031,0,-.786),n(16774356,.27,.643,.029,.43,.252,.022,0,-.786);for(let r of[-1,1])t(10966555,.007,[[.27+.21*r,.739,-.049],[.27,.632,.057]],2),t(13866590,.004,[[.27+.21*r,.565,.127],[.27+.074*r,.665,.023]],2);e(11215120,.27,.633,.062,.037,.032,.028),e(15697197,.27,.649,.082,.015,.012,.01)}function Ey({add:n,turn:t,curve:e,bead:i},s){let r=[];for(let a=0;a<3;a++){let c=2*Oe*a/3+.22,h=.553*Math.sin(c),u=.553*Math.cos(c),f=p=>new G(h*(1-.86*p),.016+1.252*p,u*(1-.86*p)),d=f(1).sub(f(0)),l=new Pi().setFromUnitVectors(new G(0,1,0),d.clone().normalize());for(let[p,b,m,x]of[[Sy,0,1,.037],[Vn,0,.071,.044],[ei,.32,.386,.052],[Vn,.9,1,.049]])n(p,new Wt(x,x*.91,(m-b)*d.length(),10).applyQuaternion(l),...f((b+m)*.5));i(Vn,h,.025,u,.06,.025,.06);for(let[p,b,m]of[[.092,.04,.019],[.338,.055,.013],[.87,.046,.039],[.94,.054,.019]])n(p<.14?ei:9194005,new Wt(b,b,m,12).applyQuaternion(l),...f(p));r.push([...f(.35)])}for(let a=0;a<3;a++)e(Vn,.015,[r[a],r[(a+1)%3]],2),e(Vn,.012,[r[a],[0,.482,0]],2);t(Oi,[[.041,.407],[.056,.445],[.056,.48],[.026,.5],[.025,1.237]],0,0,0);for(let a of[-1,1])e(Vn,.022,[[0,1.274,0],[0,1.345,a*.147],[0,1.556,a*.145]]),i(ei,0,1.553,a*.151,.045);t(Vn,[[.124,1.209],[.124,1.287],[.074,1.308],[.074,1.44],[.107,1.45],[.107,1.49]],0,0,0);for(let a of[-.092,.092])i(ei,0,1.375,a,.058);function o(a,c,h,u){let f=new Wt(u,u,h-c,28),d=f.attributes.uv;if(a===s)for(let l=0;l<d.count;l++){let p=.49-.43*Math.sin(d.getX(l)*2*Oe);d.setXY(l,d.getY(l),p)}n(a,f.translate(0,(c+h)/2,0).rotateZ(-1.27).rotateY(-.61),0,1.565,0)}o(s,-.68,.66,.091),o(s,-.32,.649,.122),o(ei,-.603,-.59,.101),o(ei,.56,.576,.132),o(Oi,-.759,-.64,.063);for(let[a,c]of[[-.676,.105],[-.338,.137],[-.119,.139],[.217,.138],[.624,.156]])o(8208660,a-.026,a+.027,c),o(ei,a-.018,a+.013,c+.009);o(Vn,.65,.713,.157),o(1256770,.712,.717,.132),o(3700370,.718,.722,.104),i(16772557,.541,1.823,.411,.021),o(ei,-.784,-.746,.078),o(1126728,-.789,-.781,.059)}function Cy({add:n,box:t,bead:e},i,s){let r=Math.atan2(.56,.64),o=Math.hypot(.56,.64);t(10306598,0,.111,0,1.665,.222,1.472);for(let a of[-1,1])for(let c=-3;c<=3;c++)t(c%2?10505264:12804153,c*.238,.118,a*.74,.234,.208,.032);for(let a=-5;a<=5;a++){let c=a*.151;n(14574373,new Wt(.075,.075,1.49,9,1,!0,Oe/2,Oe).rotateX(Oe/2),c,.221,0);for(let h of[-1,1]){let u=new ji(.056,.075,9,1,0,Oe);n(16750929,u.rotateY(h<0?Oe:0),c,.221,.747*h),n(6563608,new _n(.056,9,0,Oe).rotateY(h<0?Oe:0),c,.221,.748*h)}}t(s,0,.308,0,1.55,.072,1.28),t(s,0,.865,0,1.6,.08,.096);for(let a of[-1,1]){for(let u=0;u<4;u++){let f=new ie(.366,o),d=f.attributes.uv;for(let l=0;l<4;l++){let p=(u+.085+.83*d.getX(l))/4,b=d.getY(l);d.setXY(l,b?.052+.588*p:.387+.545*p,b?.819+.115*p:.049+.19*p)}n(i,f.rotateX(r-Oe/2).rotateY(a<0?Oe:0),a*(u-1.5)*.374,.594,.32*a)}for(let u=-2;u<=2;u++){let f=u*.374;t(Oi,f,.596,.32*a,.053,.09,o+.04,0,r*a),t(ei,f,.632,.354*a,.017,.027,o+.01,0,r*a)}t(Ir,0,.613,.342*a,1.543,.041,.047,0,r*a),t(ei,0,.338,.641*a,1.536,.017,.012);for(let u of[-.64,0,.64]){let f=u?.394:.971;t(Vn,a*.751,f-.07,u,.086,.113,.086),e(ei,a*.751,f,u,.063)}let c=new _n(1,3,Oe/2).scale(.74,.373,1),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,.435+.085*h.getX(u),.273+.25*h.getY(u));n(i,c.rotateY(a*Oe/2),a*.74,.494,0)}}function Ry({model:n,contact:t,map:e,paint:i,intact:s,sprigs:r,own:o},a){let c=e("orchard",[297,348,61,93]);c.wrapS=c.wrapT=qn;let h=i(c),u=i(r[0],16777215,!0),f=i(r[0],10204316,!0),d=i(r[3],16777215,!0),l=i(e("bloom",[435,345,77,88])),p=i(e("bloom",[74,260,53,67]));t(13.36,-5.96,2.82,1.84,a),t(15.02,-5.69,1.16,.54,a);let b=n(13.36,a,-5.97,"swing",({add:y,curve:_,turn:v})=>{v(12015928,[[.75,0],[.78,.113],[.8,.123],[.8,.17],[.695,.17],[.69,.1]],-.227,0,0),v(6633766,[[.699,.099],[0,.099]],-.227,0,0);function w(M,S,g){let T=new oi(g.map(V=>new G(...V))),A=g.length*3,C=10,R=new ai(T,A,1,C),N=R.attributes.position,O=new G,F=T.getLength();for(let V=0;V<=A;V++){let B=V/A,X=T.getPointAt(B);for(let rt=0;rt<=C;rt++){let ft=V*(C+1)+rt,ct=(M+(S-M)*B)*(1+.11*Math.sin(rt*Oe*.8+5*B));R.attributes.uv.setXY(ft,Math.ceil(M*9)*rt/C,B*F),O.fromBufferAttribute(N,ft).sub(X).multiplyScalar(ct).add(X),N.setXYZ(ft,O.x,O.y,O.z)}}R.computeVertexNormals(),y(h,R)}for(let M=0;M<8;M++){let S=Math.cos(M*.785),g=Math.sin(M*.785)*.72;w(.166,.022,[[S*.25-.176,.68,g*.25],[S*.373-.259,.217,g*.38],[S*.73-.227,-.023,g*.8]])}w(.443,.119,[[-.302,0,0],[-.192,.741,.004],[.33,1.602,.054],[.865,2.294,.121],[1.317,3.594,.196]]),w(.118,.031,[[-.417,.217,.231],[-.442,.613,.161],[-.174,1.14,.199],[.017,1.45,.173]]),w(.118,.051,[[-.081,.261,.373],[.038,.621,.211],[.105,.939,.194],[.371,1.381,.108]]),w(.106,.017,[[.813,2.18,.347],[1.114,2.259,.347],[1.348,2.21,.328]]),w(.236,.049,[[.19,1.56,0],[-.293,2.177,.025],[-1.45,2.596,.11],[-2.104,2.83,.095]]),w(.17,.06,[[-.27,2.187,.02],[-.66,2.747,.51],[-.633,3.14,.89]]),w(.21,.047,[[.52,1.872,.13],[1.24,2.164,.26],[1.77,2.202,.28],[2.58,2.623,.346],[2.855,3.339,.41]]),w(.119,.042,[[1.937,2.288,.28],[2.01,2.82,-.46],[2.38,3.097,-.67]]),w(.164,.044,[[.72,2.142,.12],[.45,2.816,-.62],[.183,3.316,-1.01]]),w(.103,.021,[[2.55,2.631,.342],[3.12,2.814,.146],[3.614,3.221,.133]]),w(.114,.027,[[.954,2.724,.131],[1.593,3.031,.287],[2.137,3.606,.519]]),w(.118,.023,[[-.91,2.417,.097],[-1.14,2.984,-.26],[-1.779,3.273,-.61]]),w(.097,.021,[[-1.439,2.595,.11],[-1.672,2.481,.461],[-2.159,2.566,.936]]),w(.096,.035,[[-.788,2.394,.013],[-.562,2.958,-.368],[-.724,3.511,-.388]]);for(let M of[[[.06,1.391,.328],[.095,1.489,.305],[.135,1.561,.295],[.2,1.561,.33],[.217,1.521,.357],[.167,1.485,.345],[.101,1.485,.309]],[[.136,1.485,.329],[.166,1.391,.386]],[[.239,1.476,.388],[.274,1.476,.382],[.309,1.476,.365]],[[.292,1.515,.384],[.258,1.438,.376]],[[.482,1.561,.31],[.448,1.464,.291],[.407,1.391,.278],[.32,1.391,.328]]])_(6434839,.019,M,M.length*2),_(16765065,.013,M.map(([S,g,T])=>[S,g,T+.012]),M.length*2)}),m=n(13.36,a,-5.97,"swing",Py);s(m,15.02,a+2.21,-5.69,1.13);for(let y of m)y.renderOrder=3;let x=n(13.36,a,-5.97,"",({add:y})=>{for(let _=0;_<8;_++){let v=_*Oe/4;y(d,Lr(.684,.461,v,.12,-.294),-.227+.608*Math.sin(v),.243,.615*Math.cos(v))}for(let[_,v,w,M,S,g]of[[-2.114,2.673,.53,.781,.649,.795],[-1.856,3.016,-.368,.992,.684,.781],[-1.119,3.28,-.617,.987,.733,.92],[-.687,3.165,.769,.87,.719,.78],[-.209,3.583,-.326,1.226,.827,1.116],[.472,3.247,-1.03,1.077,.641,.966],[.751,3.663,.731,1.078,.795,1.021],[1.525,3.781,-.347,.994,.934,.938],[2.078,3.259,-.95,.864,.788,.927],[2.413,3.996,.517,.947,.858,.956],[3.087,3.763,-.26,1.06,.889,1.04],[3.558,3.031,.407,.841,.649,.864]]){let T=Math.atan2(_-.47,w*2);for(let A=0;A<5;A++){let C=T+A*2*Oe/5,R=.153*Math.sin(6*_+4*A);y(A===3?f:u,Lr(1.469*M,1.886*S,C,.288,-.248+R),_+.46*M*Math.sin(C),v+R,w+.464*g*Math.cos(C))}y(f,Lr(1.627*M,1.492*g,T,.26,.859),_,v-.346*S,w),y(u,Lr(1.626*M,1.477*g,T,.33,-1.139),_,v+.422*S,w)}for(let[_,v,w,M]of[[-2.567,2.382,.861,.103],[-2.143,2.571,1.135,.138],[-1.59,2.422,.688,.12],[-1.452,3.181,.517,.114],[-1.014,2.782,1.174,.129],[-.737,2.969,1.363,.111],[-.352,2.683,1.131,.119],[-.217,3.537,.744,.135],[.419,3.199,1.303,.129],[.752,3.272,1.592,.097],[1.092,3.393,1.528,.124],[1.621,3.154,.947,.118],[2.166,3.485,1.069,.124],[2.399,3.624,1.186,.106],[2.978,2.991,.763,.117],[3.276,2.786,.943,.128],[3.51,2.723,1.076,.111],[3.92,2.836,.813,.119],[-1.61,2.641,-.933,.132],[-.736,2.91,-1.351,.111],[.648,2.834,-1.702,.128],[1.609,2.945,-1.357,.117],[2.47,2.863,-1.476,.11],[3.245,2.881,-.903,.137]]){let S=.48*Math.sin(29*_),g=new Ue(1,10,8),T=g.attributes.position;for(let A=0;A<T.count;A++){let C=T.getY(A);g.attributes.uv.setXY(A,.502+.438*T.getX(A),.536+.444*C),T.setY(A,1.234*C+.191*C**11)}g.computeVertexNormals(),y(l,g.scale(.93*M,.93*M,.93*M).rotateZ(S),_,v,w);for(let A of[-1,1]){let C=new Ue(1,6,4).scale(1.17*M,.462*M,.169*M).rotateZ(A*.36).rotateX(.533*A);y(p,C,_+M*(A-Math.sin(S)),v+M*1.619,w)}}});for(let y of[...b,...x]){let _=y.material=o(y.material.clone());_.transparent=!0,_.forceSinglePass=!0,_.defines={..._.defines,CANOPY:1},y.renderOrder=2}}function Py({add:n,curve:t}){t(13142599,.028,[[1.66,2.16,.28],[1.66,1.081,.28]]),t(16762467,.012,Array.from({length:61},(r,o)=>[1.66+.025*Math.cos(o),1.242+o*.013,.28+.025*Math.sin(o)]),60);for(let r=-1;r<=1;r++)n(r?13142599:16762467,new jt(.152,.027,6,16).rotateY(Oe/2),1.66+r*.054,2.201,.28),n(13142599,new jt(.046,.016,6,12).rotateX(Oe/2),1.66,1.2+r*.041,.28);n(2564135,new jt(.356,.108,10,32).rotateY(.43),1.66,.667,.28);for(let r of[-1,1])n(5128513,new jt(.327,.009,6,30).translate(0,0,.105*r).rotateY(.43),1.66,.667,.28);for(let r=0;r<34;r++){let o=r*Oe/17;for(let a of[-1,1])n(4470581,new we(.06,.024,.069).rotateY(a*.233).translate(0,.456,a*.034).rotateZ(o).rotateY(.43),1.66,.667,.28)}n(13142599,new jt(.128,.031,6,20).rotateY(Oe/2+.43),1.66,1.025,.28)}var pn=Math.PI,ea=25,fn=1522492,Mi=13667121,Ks=16763497,ta=7812639,no=16769703;function Iy(n){let{model:t}=n,{mahogany:e,chestnut:i,bronze:s,steel:r,glass:o,halo:a,bulb:c}=ti(n),h=o(!1,!0),u=new Xe,f=t(0,0,0,"",({box:d,add:l,panel:p,curve:b,turn:m})=>{let x=vi(l);d(ta,0,-.08,0,4.65,.14,2.54),d(ta,0,2.47,0,4.65,.14,2.54);for(let y=-6;y<=6;y++)d(y%2?i:e,0,-.009,y*.187,4.61,.028,.179),d(i,0,2.405,y*.187,4.61,.042,.185);for(let y of[-1,1]){let _=y*1.21;for(let[M,S,g]of[[.724,.018,1.327],[.79,.031,1.367],[.857,.013,1.402],[2.092,.014,1.316]])d(s,0,M,_,4.61,S,2*(g-1.21));d(i,0,.423,_,4.61,.853,.12),d(e,0,.82,_,4.61,.065,.317),d(ta,0,.766,_,4.61,.041,.163),d(i,0,2.31,_,4.61,.26,.17),d(s,0,2.17,_,4.61,.044,.188),d(e,0,2.087,_,4.61,.133,.152);for(let M of[-2.21,-.866,.866,2.21]){d(e,M,1.531,_,.116,1.43,.14),d(i,M,1.53,_,.083,1.34,.16);for(let S of[-1,1])d(s,M+S*.033,1.526,_,.012,1.35,.171),d(ta,M+S*.063,1.54,_,.015,1.297,.125);for(let S of[.908,2.035]){d(s,M,S,_,.154,.063,.184),d(e,M,S+.044,_,.139,.028,.176);for(let g of[-1,1])x(Ks,M+g*.047,S,y*1.112,.011),x(no,M+g*.044,S+.004,y*1.102,.004)}d(e,M,.882,_,.142,.046,.235),d(s,M,.879,_,.162,.019,.245),d(fn,M,1.197,y*1.122,.052,.192,.018);for(let S of[1.128,1.269])x(Mi,M,S,y*1.108,.011);b(s,.01,[[M,1.137,y*1.11],[M,1.157,y*1.057],[M,1.227,y*1.057],[M,1.26,y*1.11]],10)}for(let M=-2;M<=2;M++){let S=M*.856;d(e,S,.391,y*1.146,.786,.539,.033),d(i,S,.391,y*1.119,.739,.49,.021);for(let g of[-1,1]){d(Mi,S+g*.365,.392,y*1.104,.012,.496,.016),d(s,S,.392+g*.243,y*1.104,.729,.012,.017);for(let T of[-1,1])b(Mi,.008,[[.181,.239],[.236,.201],[.242,.145],[.294,.157],[.362,.114]].map(([C,R])=>[S+g*C,.391+T*R,y*1.096]),6)}l(s,new jt(.097,.009,5,18),S,.391,y*1.092);for(let g=0;g<8;g++){let T=g*pn/4;d(Ks,S+.051*Math.cos(T),.391+.051*Math.sin(T),y*1.09,.074,.011,.014,T)}}for(let M of[-1.534,0,1.534]){let S=M===0?.853:.651;p(h,M,1.447,_,2*S,1.183,y===1?pn:0);let g=new un;g.moveTo(-S,1.712),g.bezierCurveTo(-.946*S,2.094,.946*S,2.094,S,1.712),g.lineTo(S,2.106),g.lineTo(-S,2.106),g.closePath(),l(e,new On(g,{depth:.091,bevelEnabled:!1,curveSegments:18}),M,0,_-.046);for(let[T,A,C]of[[i,.041,0],[s,.011,-.028],[Ks,.005,-.017]])b(T,A,[[-1,1.701],[-.966,1.78],[-.788,1.89],[-.475,1.956],[0,1.981],[.475,1.956],[.788,1.89],[.966,1.78],[1,1.701]].map(([N,O])=>[M+N*S,O+C,_-y*(.041-C)]),28);for(let T of[-1,1]){let A=M+T*(S-.094);l(s,new jt(.046,.007,5,18),A,1.953,y*1.148),x(Ks,A,1.953,y*1.144,.027,.027,.016)}}let v=y*2.23;d(i,v,.42,0,.13,.84,2.42),d(e,v,2.31,0,.14,.28,2.44);for(let M of[-.896,0,.896])p(h,v,1.53,M,M===0?1.199:.55,1.285,pn/2);for(let M of[-.61,.61]){d(e,v,1.53,M,.13,1.41,.113),d(s,v,1.53,M,.15,1.43,.019);for(let S of[.941,2.099])d(s,v,S,M,.158,.062,.156),x(Ks,v-y*.083,S,M,.014);for(let S of[-1,1])b(s,.016,[[v,1.944,M],[v,2.061,M+.048*S],[v,2.139,M+.206*S]])}d(e,v,.863,0,.229,.098,2.38),d(s,v,.912,0,.239,.019,2.391),d(s,v-y*.367,.387,0,.571,.022,2.24),d(Mi,v,2.17,0,.18,.052,2.43);for(let M=0;M<5;M++){let S=M%2?i:e,g=v-y*(.181-M*.01);l(S,new we(2.228,.072,.084).rotateY(pn/2),g,.517+M*.08,0),l(i,new we(2.221,.05,.1).rotateY(pn/2),v-y*(.172+M*.106),.451,0);for(let T of[-.936,.936])x(Mi,g-y*.045,.517+M*.08,T,.009,.017,.017),x(Ks,v-y*(.172+M*.106),.478,T,.013,.004,.013)}d(e,v-y*.367,.398,0,.566,.068,2.23);for(let M of[-.963,.963])d(r,v-y*.31,.194,M,.15,.39,.15),d(fn,v-y*.118,.642,M,.056,.368,.105),b(s,.024,[[v-y*.167,.731,M],[v-y*.522,.724,M],[v-y*.571,.655,M],[v-y*.563,.461,M]],12),d(i,v-y*.344,.745,M,.377,.044,.077);d(e,y*1.348,2.325,0,.111,.14,2.361);for(let M of[-.84,.84]){for(let S of[2.081,2.266])d(s,y*1.348,S,M,.072,.03,.064);d(ta,y*1.348,2.183,M,.047,.231,.045),l(s,new jt(.079,.014,7,24),y*1.348,2.001,M),l(Ks,new jt(.078,.005,6,24),y*1.348,2.001,M-Math.sign(M)*.013)}let w=y*1.543;m(s,[[0,2.398],[.131,2.366],[.118,2.31],[.044,2.287],[.032,2.172],[.126,2.134],[.142,2.079],[0,2.079]],w,0,0),x(c,w,2.035,0,.099,.103,.099),p(a,w-y*.11,2.054,0,.761,.761,y*pn/2)}},!1);for(let d of f)d.castShadow=d.material===e||d.material===i;return u.add(...f),u}function Ly({kit:n,plaster:t}){let{steel:e,bronze:i,mahogany:s}=ti(n),r=Math.atan(Gt.rise),o=Math.hypot(1,Gt.rise),a=ea+9.61,c=ea/2,h=c*Gt.rise;n.model(c,h,0,"",({box:u,add:f})=>{let d=vi(f);function l(p,b,m,x,y){u(p,0,b,m,a*o,x,y,r)}u(10706758,0,-8.13,0,a,12.98,3.13).applyMatrix4(new Me().makeShear(Gt.rise,0,0,0,0,0)),l(t,-1.676,0,.244,3.262),l(s,-1.452,0,.206,3.11);for(let p of[-1,1])l(e,-1.244,p*.132,.066,.068),l(Mi,-1.2,p*.132,.024,.051);l(fn,-1.17,0,.049,.055);for(let p of[-1,1]){l(e,-1.187,p*.87,.33,.21),l(i,-1.007,p*.87,.073,.25),l(16769960,-.965,p*.921,.011,.112),l(t,-1.432,p*1.541,.246,.187);for(let b of[-14,-10,-6,-2,2,6,10,14])u(t,b,b*Gt.rise-8.125,p*1.494,.373,12.979,.173)}for(let p=-24;p<=24;p++){let b=p*.699,m=b*Gt.rise;u(s,b,m-1.309,0,.215,.165,2.816,r);for(let x of[-1.078,1.078])u(fn,b,m-1.227,x,.105,.055,.117,r);p%4===0&&f(fn,new Wt(.087,.087,.145,12).rotateX(pn/2),b,m-1.259,0)}for(let p of[-1,1]){let b=(a/2-.739)*p,m=b*Gt.rise-.999;for(let x of[-.87,.87])u(fn,b,m+.451,x,.16,.9,.208),u(fn,b+p*.285,m+.356,x,.139,.906,.142,p*.669),f(Mi,new Wt(.163,.163,.174,14).rotateZ(pn/2),b-.17*p,m+.824,x);u(ta,b,m+.819,0,.209,.312,2.413);for(let x of[-1.101,-.691,.691,1.101])d(Ks,b-p*.112,m+.819,x,.048);for(let x of[-.29,0,.29])u(no,b-p*.111,m+.819,x,.016,.322,.104,0,.408)}},!1)}function l1({kit:n,plaster:t,pot:e,bushes:i},s){let r=s*Gt.rise,o=s===0?-1:1,a=n.paint(n.map("stone",[629,629,623,623])),c=n.paint(n.map("stone",[4,632,618,618])),{mahogany:h,bronze:u,steel:f,bulb:d,halo:l}=ti(n),p=new Me().makeShear(Gt.rise,0,0,0,0,0),b=n.model(s,r,0,"",({box:m,curve:x,panel:y,add:_})=>{let v=vi(_);m(c,0,-6.186,4.48,7.44,12,6.002),m(t,0,-.169,4.48,7.467,.216,6.019),m(12016953,0,-.309,4.48,7.541,.082,6.083);for(let S of[-1,1]){for(let g of[1.611,3.486,5.361,7.246])m(t,S*3.721,-6.182,g,.387,12,.284);m(fn,S*3.863,-.389,4.474,.132,.099,6.052);for(let g=0;g<5;g++)y(a,S*3.741,-1.24,2.56+g*.961,.667,.667,S*pn/2);m(3101015,0,-.057,4.411+2.218*S,6.674,.011,.038),m(11490612,0,-.057,4.411+2.312*S,6.861,.011,.104)}m(t,0,.057,7.309,7.46,.236,.294),m(t,0,.864,7.309,7.46,.131,.308);for(let S=-9;S<=9;S++){let g=S*.389;S%3===0?(m(t,g,.454,7.309,.186,.923,.198),m(no,g,.956,7.309,.244,.057,.27),v(Mi,g,.989,7.309,.064)):(m(fn,g,.489,7.309,.043,.717,.043),v(Mi,g,.673,7.309,.066,.116,.066)),S!==9&&_(fn,new jt(.149,.021,6,14),g+.194,.437,7.309)}for(let S of[-1,1]){let g=S*2.928,T=g*Gt.rise;for(let A of[-1.724,2.943]){let C=A>0?-.086:T-2.152,R=3.497+T;m(t,g,(R+C)/2,A,.391,R-C,.39),m(t,g,R-.344,A,.531,.253,.49),m(f,g,R-.237,A,.57,.131,.495),m(u,g,R-.445,A,.553,.062,.481),x(fn,.051,[[g,R-.528,A],[g-S*.238,R-.16,A],[g-S*.87,R+.011-S*.87*Gt.rise,A]]),v(Mi,g,R-.615,A,.241,.062,.223),y(a,g,1.407,A-Math.sign(A)*.202,.331,.331,A>0?pn:0),y(n.paint(i[S>0?3:4],16777215,!0),g,R-.192,A-Math.sign(A)*.28,2.179,1.619,A>0?pn:0)}m(f,g,3.535+T,.57,.272,.199,5.762),m(fn,S*3.616,.841,4.521,.054,.046,5.883);for(let A=0;A<=13;A++)m(fn,S*3.616,.404,1.628+A*.446,.042,.926,.036)}m(h,0,3.757,.622,7.467,.29,5.924).applyMatrix4(p),m(12142632,0,3.947,.622,7.638,.104,6.14).applyMatrix4(p);for(let S=-15;S<=15;S++){let g=new Wt(.105,.105,7.633,8).rotateZ(pn/2).applyMatrix4(p);_([14972727,12535844,15099185,13522473][(S+15)%4],g,0,4.012,.618+S*.2)}for(let S of[-1.724,2.943])m(fn,0,3.548,S,7.209,.231,.166).applyMatrix4(p),m(Mi,0,3.427,S,7.24,.061,.187).applyMatrix4(p);for(let S of[-1.531,1.531]){let g=3.461+S*Gt.rise;m(fn,S,g-.149,-1.724,.052,.361,.044),_(u,new Zn(.179,.136,8),S,g-.344,-1.724),v(d,S,g-.481,-1.724,.123,.131,.123),y(l,S,g-.481,-1.601,.57,.57)}let w=o*1.866,M=3.56+w*Gt.rise;if(m(f,w,(M+2.23)/2,2.905,.102,M-2.23,.11),m(u,w,2.24,2.905,.172,.106,.15),s===0){for(let S=-5;S<=5;S++){let g=S*.639,T=2.473+.019*S*S;m(fn,g,T,4.111,.655,.024,.021,S*.059);let A=new Zn(.271,.418,3).rotateZ(pn).scale(1,1,.132);_([12073513,16692017,2533018][(S+5)%3],A,g,T-.201,4.111)}for(let S of[-3.481,3.481]){let g=3.731+Gt.rise*S,T=2.973;m(fn,S,(g+T)/2,4.111,.044,Math.abs(g-T)+.073,.043),m(fn,S,g,3.802,.061,.097,.774),v(Ks,S,T,4.111,.072)}}},!1);for(let m of b)m.castShadow=m.material===h||m.material===t;pd(n,s+1.411*o,r+2.28,2.905,-o);for(let m of[-1,1])e(s+m*1.917,4.398,r-.061,m*o>0?2:s===0?1:0,s===0?1.727:1.493)}function Dy({kit:n,pot:t,bushes:e,plaster:i}){let{map:s,paint:r,model:o}=n,a=r(s("shutters")),{mahogany:c,bronze:h}=ti(n),u=[12469799,14645051,14114091,11352872,15365434],f=r(s("stone",[4,632,618,618])),d=[a,r(s("bottega")),r(s("doorway"))];for(let l=0;l<5;l++){let p=.83+l*5.81,b=-5.328+l%2*.779,m=p*Gt.rise-1.711;o(p,m,b,"",({box:x,panel:y,add:_})=>{let v=vi(_);x(f,0,-1.266,-1.913,5.791,12.314,3.826),y(d[l%3],0,2.422,.014,5.775,4.873),x(i,0,-.097,.373,5.788,.183,1.252),x(i,0,4.81,-1.739,5.859,.202,4.239),x(12932401,0,4.981,-1.81,5.979,.187,4.416);for(let w=-13;w<=13;w++)_(u[(w+13)%5],new Wt(.117,.117,4.538,8).rotateX(pn/2),w*.217,5.068,-1.778),_(7418651,new _n(.081,8,0,pn),w*.217,5.068,.497);if(x(c,0,4.656,.311,5.892,.113,.133),x(fn,0,.747,.836,5.759,.067,.086),x(12684099,0,.796,.836,5.733,.036,.088),l===1||l===4){x(5322275,0,1.614,.045,.045,2.771,.076);for(let w of[-1,1])x(9913906,w*.862,1.387,.081,.088,2.838,.152),v(Mi,w*.112,1.577,.118,.053);_(no,new jt(.866,.063,5,32,pn),0,2.633,.091)}for(let w of[-1,1])x(i,w*2.31,.013,.592,.212,.246,.552),x(fn,w*2.31,.438,.836,.084,.927,.092),v(Mi,w*2.31,.959,.836,.066);for(let w=-7;w<=7;w++)x(fn,w*.391,.369,.836,.043,.746,.043);for(let w of[-1,1])x(i,2.798*w,2.414,.018,.241,4.88,.257),x(fn,2.846*w,.747,.42,.055,.052,.899),x(13142105,2.89*w,2.434,-1.876,.071,4.844,3.713);if(l===0||l===3)for(let w of[-1.867,0,1.867]){if(x(i,w,1.141,.111,1.082,.117,.219),w===0){let M=l===0?11871520:1532252;for(let S=-3;S<=3;S++){let g=S%2?M:no;x(g,S*.287,3.341,.482,.288,.05,1.081,0,.187),x(g,S*.287,3.179,1.011,.288,.189,.051),_(g,new Wt(.142,.142,.054,14).rotateX(pn/2),S*.287,3.103,1.011)}for(let S of[-1,1])x(fn,S*.894,2.978,.536,.049,.05,1.168,0,-.46)}for(let M of[-.394,.394])x(i,w+M,.977,.091,.112,.271,.143)}for(let w of[-2.693,-1.188,1.188,2.693])x(i,w,-.507,.469,.136,1.104,.213,0,.72);y(r(e[4],16777215,!0),1.68,4.171,.39,2.287,1.91)},!1);for(let x of[-1,1])t(p+x*1.648,b+.457,m,l%3,1.127)}for(let[l,p,b]of[[5.63,6.3,2.27],[9.841,7.24,2.56],[14.366,5.25,2.27],[19.219,6.01,2.61]]){let m=l*Gt.rise-b;o(l,m,p,"",({box:x,add:y})=>{x(f,0,-5.526,0,4.839,10.86,3.583),x(i,0,-.082,0,4.977,.169,3.751);for(let _ of[-1,1])x(13720626,0,.254,_*.986,5.081,.16,2.061,0,_*.24);y(14843979,new Wt(.123,.123,5.204,12).rotateZ(pn/2),0,.511,0);for(let _ of[-1,1])for(let v=-11;v<=11;v++){let w=new Wt(.113,.113,2.109,8).rotateX(pn/2+.24*_);y(u[(v+11)%5],w,v*.217,.325,_*.986)}x(i,.97,.444,.783,.513,1.412,.423),x(11419685,.97,1.168,.783,.663,.139,.554)},!1)}o(ea+5.618,ea*Gt.rise,0,"",({box:l,panel:p,add:b})=>{l(f,1.948,-2.889,0,3.898,13.844,7.74),l(i,1.813,3.972,0,4.641,.215,8.012),l(12145714,1.931,4.122,0,4.994,.157,8.247),p(a,-.01,2.058,0,7.651,3.869,-pn/2);for(let m=-16;m<=16;m++){let x=new Wt(.133,.133,4.956,9).rotateZ(pn/2);b(u[(m+16)%5],x,1.913,4.206,m*.247)}l(c,-.386,3.767,0,.337,.177,8.038),l(h,-.556,3.714,0,.024,.036,8.086);for(let m of[-2.437,0,2.437]){l(i,-.134,1.011,m,.302,.113,1.458);for(let x of[-1,1])l(no,-.049,1.988,m+x*.734,.11,1.919,.126),l(12486729,-.115,1.998,m+x*.665,.041,1.914,.022);l(no,-.067,2.941,m,.181,.146,1.748),l(12148025,-.112,3.047,m,.17,.065,1.659);for(let x of[-.458,.458])l(i,-.112,.857,m+x,.181,.207,.162)}for(let m of[-1,1])l(i,-.143,1.992,m*3.681,.337,4.13,.357),p(n.paint(e[m>0?5:4],16777215,!0),-.452,3.157,m*2.716,2.628,1.964,-pn/2),l(i,-.296,.266,m*2.191,.811,.216,1.762)},!1)}function h1(n){let{renderer:t,bay:e,line:i,kit:s}=n,r=new $i,o=new ln(55,1672/941,.045,140),a=e.clone(),c=new Ii(16772820,2.42);c.castShadow=!0,s.own(c.shadow),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-4.8,right:4.8,top:4,bottom:-4,near:.7,far:29}),c.shadow.bias=-41e-5,c.shadow.normalBias=.009;let h=Iy(s);return r.add(a,c,c.target,new Qi(16775934,16764053,1.69),i,h),Ly(n),l1(n,0),l1(n,ea),Dy(n),(u,f,d)=>{let l=Math.PI,p=.095,b=null,m=0,x=!1,y=0,_=w=>["q","e","a","d","arrowleft","arrowright","arrowup","arrowdown","w","s"].includes(w);u.onpointerdown=w=>{u.setPointerCapture(w.pointerId),b=[w.clientX,w.clientY]},u.onlostpointercapture=()=>{b=null},u.onpointermove=w=>{b&&(l+=(w.clientX-b[0])*4.22/u.clientWidth,p=me(p+(w.clientY-b[1])*1.42/u.clientHeight,-.38,.39),b=[w.clientX,w.clientY])};function v(w,M){let S=(R,N)=>Number(M.has(R))-Number(M.has(N));l+=w*1.62*(S("q","e")+S("a","d")+S("arrowleft","arrowright")),p=me(p+w*.61*(S("s","w")+S("arrowdown","arrowup")),-.38,.39),y+=w,x&&(m+=w);let g=me(m/8,0,1);if(g===1){d();return}let T=g*g*(3-2*g),A=ea*(f?1-T:T),C=A*Gt.rise;h.position.set(A,C,0),c.position.set(A+6.38,C+6.04,8.54),c.target.position.set(A,C,0),o.position.set(A,C+1.39,0),o.rotation.set(-p,l,0,"YXZ"),a.material.uniforms.dusk.value=0,a.material.uniforms.time.value=y,t.render(r,o)}return v(0,new Set),{key:_,get riding(){return x},ride(){x=!0},update:v,stop(){b=null}}}}var bc=new G;function Bi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;bc.copy(t),bc[i]=0,bc.normalize();let h=.5*o/(o+a),u=1-bc.angleTo(n)/c;return Math.sign(bc[e])===1?u*h:a/(o+a)+h+h*(1-u)}var wc=class n extends we{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new G,h=new G,u=new G(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,l=this.attributes.uv.array,p=f.length/6,b=new G,m=.5/o;for(let x=0,y=0;x<f.length;x+=3,y+=2)switch(c.fromArray(f,x),h.copy(c),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),f[x+0]=u.x*Math.sign(c.x)+h.x*r,f[x+1]=u.y*Math.sign(c.y)+h.y*r,f[x+2]=u.z*Math.sign(c.z)+h.z*r,d[x+0]=h.x,d[x+1]=h.y,d[x+2]=h.z,Math.floor(x/p)){case 0:b.set(1,0,0),l[y+0]=Bi(b,h,"z","y",r,i),l[y+1]=1-Bi(b,h,"y","z",r,e);break;case 1:b.set(-1,0,0),l[y+0]=1-Bi(b,h,"z","y",r,i),l[y+1]=1-Bi(b,h,"y","z",r,e);break;case 2:b.set(0,1,0),l[y+0]=1-Bi(b,h,"x","z",r,t),l[y+1]=Bi(b,h,"z","x",r,i);break;case 3:b.set(0,-1,0),l[y+0]=1-Bi(b,h,"x","z",r,t),l[y+1]=1-Bi(b,h,"z","x",r,i);break;case 4:b.set(0,0,1),l[y+0]=1-Bi(b,h,"x","y",r,t),l[y+1]=1-Bi(b,h,"y","x",r,e);break;case 5:b.set(0,0,-1),l[y+0]=Bi(b,h,"x","y",r,t),l[y+1]=1-Bi(b,h,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var md=[["card","letter",0,2.04,"The last summer"],["concert","print",0,5.05,"Three Taps"],["proof","proof",14,2.04,"The two ports"],["stamp","fountain",14,5.05,"The singing lion"]],Ny=["return","rosa","home","report","mirror","glass","message","supper","loggia"];function Uy(n,t,e){let i=["chart","door","clocks","friend"].includes(t),s=Ny.includes(t),r=["signal","roof"].includes(t);switch(n.area){case"home":return t==="loggia"?"cooking":s?["glass","mirror","supper"].includes(t)?"table":"rosa":"lane";case"wall":return e.path?r?"garden":n.cloth?"down":"linen":s?"terrace":r||t==="cloth"?n.crank===8?"slope":n.peek?"handle":"linen":"square";case"piazza":return Qn(e)?n.spoon?"back":e.path==="moon"?"parcel":"up":e.path==="car"?t==="shade"||t==="ride"||i?e.lift?t==="shade"?"switch":"board":"ring":e.lift?"ring":"off":r&&n.gate?"gate":t==="secret"?"water":t==="proof"?"prints":t==="music"?"stairs":t==="shade"||t==="ride"?e.lift?"call":"climb":i?"train":"lane";case"band":return!n.concert&&rs(n)?"lead":t==="music"?n.trio?"rig":"trio":"square";case"garden":return t==="signal"?"lens":t==="roof"?"bench":!s&&t!=="cloth"?"gate":"lane";case"shop":return t==="proof"?"press":"shopdoor";case"station":return t==="chart"?"chart":t==="clocks"?"stationClock":i?"passage":"car";case"night":return t==="clocks"?"stationClock":t==="friend"?"lina":"passage"}}function gd(n,t){return t.id==="lead"?Math.hypot(Math.max(0,De[0]-n.x,n.x-De[1]),n.z-.33):t.road||t.id==="cat"?Math.hypot(t.x-n.x,t.z-n.z):Math.hypot(t.stand-n.x,t.near-n.z)}var xd=.86;function f1(n,t,e=!1,i=null){let s=null,r=1/0,o=t.find(a=>a.primary);if(o&&(Qn(n)||o.id==="off"))return o;for(let a of t){let c=gd(n,a);if(!a.primary&&(i===a.id||e&&o))continue;let h=n.path?xd:a.road?1.65:a.primary?1.86:1.23,u=c-(a.primary?.49:0);u<r&&c<=h&&(a.visible||c<.73||a.primary)&&(s=a,r=u)}return s}function u1(n,t,e,i){let s=[];function r(c,h,u,f,d=h,l=f+1.05,p="",b=0){let m=i.find(y=>y.id===c),x=!n.room&&["lane","square","terrace","stairs"].includes(c);s.push({id:c,x:h,y:u,z:f,stand:d,near:l,view:b,road:x,label:p||m?.label||c,go:m?.go})}let o=n.path;if(o==="car"){let c=Gt.foot+Gt.travel*n.lift;r("ring",c+2.14,jn(c+2.14)+1.61,.28,c+1.8,.28,n.lift?"Ride the shadow down":"Ring the hanging bell"),n.lift?(r("board",xc+1.45,jn(xc)+1.1,.28,xc,.28,"Board the funicular"),t.loggia&&!t.spoon&&r("switch",Rs,jn(Rs)+.12,.17,Rs,.28,"Hold up the ticket")):r("off",c,jn(c)+.12,.28,c,.28,"Step off")}else if(Qn(n)){let c=Qn(n),h=c.night?"Bring back the sun":"Borrow the moon";r("back",c.from,c.bottom+.12,.18,c.from,.28,h),o!=="moon"?r("up",c.x,c.y+.12,.18,c.x,.28,o==="gold"&&jo(t)?"Move the blue awning":h):t.spoon||r("parcel",Cr-.69,c.y+.68,.62,Cr,.28,"Open the parcel")}else if(o==="linen"){if(r("down",li,.23,.24,li,.28,"Climb down"),r("cat",15.23,Ui(15.23)+.64,.28,15.68,.28),!t.cloth)if(n.joined)r("linen",18.33,4.72,.35,17.77,.28,"Take the tablecloth");else{let{x:c,depth:h}=jr(t.line);r("linen",c+1.03,vn-.17*h-.08,h,An-.79,.28,"Move the green awning")}t.trail&&r("garden",17.99,vn+.36,.25,18.1,.28,"Step into the roof garden"),r("window",11.76,3.37,.12,13.1,.28)}else if(t.area==="home")r("lane",5.98,-.04,5.61,11.46,3.8,"Laundry Lane",0),t.supper&&r("echo",-1.8,.58,.07,-.81,1.42,"Play with Lina\u2019s shadow"),r("rosa",-2.49,.48,5.51,-1.94,4.24,"Talk to Rosa",Math.PI),r("table",-.55,-.47,5.81,.24,4.65,"",Math.PI),e==="signal"&&r("sea",2.38,-.02,7.92,2.41,6.48,"Look for the flashes",Math.PI),r("cooking",-5.07,-.18,4,-3.79,3.54,e==="loggia"?"Enter the Lemon Loggia":"The kitchen",Math.PI/2);else if(t.area==="wall"){r("terrace",7.26,.27,4,2.33,3.91,"Rosa\u2019s terrace",Math.PI),r("square",22.26,1.28,4,25.05,3.45,"The piazza"),t.cloth||(t.crank!==8&&r("handle",16.71,.99,.32,16.2,1.43),r("linen",18.33,4.64,.38,15.24,3.35,"The good tablecloth"));let c=jh(t.crank);r("slope",c.x,c.y+.24,.21,li,.87,t.crank===8?t.walkedShadow?"Climb the shadow":"Try one foot":"The edge of the shade"),t.trail&&r("garden",17.95,5.28,.24,li,.87,"The roof garden"),r("market",21,1.06,.66,20.46,1.88)}else if(t.area==="piazza")r("lane",21.66,1.27,4,19.45,3.86,"Laundry Lane"),r("stairs",43.32,1.59,4,46.93,3.65,t.concert?"The bandstand":"The footbridge"),r("gate",22.48,1.56,.24,22.48,1.54),r("water",24.26,1.56,.42,24.09,1.89),r("cafe",23.73,1.81,6.11,24.55,4.52,"The caf\xE9",Math.PI),r("prints",26.57,1.42,.2,26.58,1.16),r("poster",27.92,1.31,.29,27.85,1.19),t.mirrors===4&&(r("call",29.48,1.76,.37,29.42,1.33,n.lift?"Call the carriage":"Send the carriage up"),n.lift||r("climb",Gt.foot+.19,.18,.23,Gt.foot,.85,"Step onto the shadow")),r("train",35.93+5*n.lift,3.55+1.6*n.lift,1.65,32.39,3.61,t.visits.includes("station")?"Board the funicular":"The funicular");else if(t.area==="band")r("square",43.06,1.58,4,39.92,3.95,"The piazza"),!t.concert&&rs(t)?r("lead",50.35,1.76,.22,57.32,1.04,"Lead the band across"):t.concert?i.some(c=>c.id==="encore")&&r("encore",59.53,3.63,1.53,57.94,3.46):(r("trio",47.21,3.48,.52,46.71,1.7),r("rig",48.61,2.34,.81,48.46,1.35),r("gap",51.99,1.11,.1,48.66,1.25));else if(t.area==="garden")r("lane",18,vn+.16,-.52,18,-1.09,"Climb down to the line",Math.PI),r("rooflight",11.19,vn+.91,-4.63,11.46,-3.27,"Look through the skylight"),r("bench",13.51,vn+.5,-4.81,13.39,-3.48),r("swing",14.96,vn+1.37,-5.75,15.27,-4.05),r("lens",18.33,vn+1.56,-5.11,17.89,-3.91),r("gate",20.55,vn+1.67,-5.35,20.55,-3.74);else if(t.area==="shop"){r("shopdoor",1.03,1.68,.21,1.39,1.36),r("rack",3.76,1.52,.89,3.94,2.15),r("press",7,1.49,1.29,6.59,2.59),r("ink",10.15,1.52,1.02,9.82,2.23),r("radio",11.63,1.57,1.04,11.49,2.25);for(let[c,h,u,f,d]of md)t[h]&&r("gallery-"+c,u?13.915:.085,2.34,f,u?12.12:1.88,f,d,u?-Math.PI/2:Math.PI/2)}else{let c=t.area==="night",h=c?2:12;r("passage",h,1.4,.12,h,1.26),r("stationClock",h+(c?.72:-.72),3.24,.35,h,2.36),r("chart",7,1.02,.97,6.76,2.44),r("bell",c?9.65:4.32,1.9,.59,c?9.26:4.43,c?1.87:1.51),c?(r("lina",10.72,1.67,2.16,9.92,2.97,t.met?"Talk to Lina":"The girl in the straw hat"),r("nightcar",12.49,1.56,.27,12.41,1.6)):r("car",2.11,1.66,.29,2.06,1.51)}let a=Uy(t,e,n);for(let c of s)c.primary=c.id===a&&(e!=="free"||!!n.path);return s}var He=Math.PI,io=7748126,en=3746855,nn=13073955,zi=16761692,ki=16772553;function p1({kit:n,ground:t,wall:e,repeat:i,mural:s,flat:r}){let{model:o,map:a,paint:c,contact:h}=n,u=c(a("workshop",[298,323,365,18])),f=c(a("workshop",[996,37,222,17])),d=[[1007,72,89,137],[1124,74,83,133],[1236,75,73,131]].map(V=>c(a("workshop",V))),l=[[353138,[1056,833,105,116]],[12590096,[1198,842,109,109]],[15833107,[1349,839,92,112]],[ki,[880,807,123,144]]].map(([V,B])=>[V,c(a("workshop",B))]),p=c(a("atelier",[1545,608,166,24])),b=c(a("atelier",[518,536,304,183])),m=c(a("workshop",[377,311,192,30])),x=c(a("workshop",[249,354,146,39])),y=c(a("workshop",[235,46,211,137])),_=c(i(a("workshop",[446,454,66,31]),3,1.48)),v=c(i(a("workshop",[566,462,70,33]),2,1)),w=c(a("workshop",[151,323,44,100])),M=c(a("workshop",[591,257,161,39])),S={timber:u,walnut:f,prints:d,pots:l,paper:p,drawer:b,table:m,panel:x,screen:y,wicker:_,tin:v,towel:w,mark:M};t(-7,21,-7,14,0);let g=a("shop",[492,96,48,69]),T=e(-7,21,0,5.58,0,g).material.map;T.wrapS=T.wrapT=qn,T.repeat.set(15,3.4);let A=i(g,11,3);A.wrapS=A.wrapT=qn;for(let V of[0,14])s(A,V,0,3.5,21,5.58,V?-He/2:He/2);s(a("atelier"),7,0,7,14,5.58,He);let C=i(a("atelier",[0,0,418,793]),2.38,1);C.wrapS=qn;for(let V of[-3.5,17.5])s(C,V,0,7,7,5.58,He);s(a("shop",[1292,0,380,389]),12.15,1.712,.019,3.72,3.868),d1(n,!0),d1(n,!1);let R=c(a("shop",[145,330,48,114]));o(1.2,0,.11,"shopdoor",({add:V,box:B,bead:X,panel:rt})=>{rt(r(a("shop",[0,0,267,753])),-.015,2.135,-.091,2.37,4.27),B(io,0,.05,.055,2.3,.1,.32),B(u,0,.107,.064,2.33,.048,.35),B(R,.399,1.437,-.028,.723,2.68,.121),B(f,.79,1.601,.044,.063,3.098,.158),B(f,.043,1.426,.061,.041,2.708,.067),V(nn,new jt(.119,.029,8,24),.49,1.389,.189),X(zi,.49,1.509,.122,.064,.078,.11);for(let ft of[.56,2.317]){B(en,.4,ft,.055,.72,.079,.048);for(let ct of[.109,.337,.64])X(nn,ct,ft,.084,.019)}},!1),Fy(n,S,r(null,{color:16770987}));let N=md.map(([V,B,X,rt])=>{let ft=a(V),ct=ft.image.width/ft.image.height,it=Math.min(2.43,2.14*ct),St=it/ct,ee=o(X,2.34,rt,"gallery-"+V,({box:zt,panel:tt})=>{zt(f,.053,0,0,.105,St+.34,it+.34),zt(nn,.097,0,0,.035,St+.273,it+.273),zt(ki,.11,0,0,.027,St+.24,it+.24),tt(r(ft),.129,0,0,it,St,He/2)},!1);if(X)for(let zt of ee)zt.rotation.y=He;return{frame:ee,found:B}});for(let V of[2.516,13.153])h(V,.528,1.15,.762,0);for(let V of[3.106,4.494,5.699,8.301])h(V,V<5?1.016:1.382,.413,.26,0);h(3.8,.68,2.4,1.43,0),o(3.8,0,.62,"rack",V=>zy(V,S)),h(7,.997,3.83,1.852,0),o(7,0,.931,"press",V=>ky(V,S)),h(11.09,.71,4.15,2.13,0),o(11.09,0,.62,"",V=>Oy(V,S)),h(10.14,.718,1.68,.69,1.12),o(10.14,1.12,.718,"ink",V=>{for(let B=0;B<3;B++)af(V,l[B],(B-1)*.285+.153,0,.089,1);_d(V,l[3],-.461,0,-.041,1.04)});let O=c(a("workshop",[309,627,192,43])),F=c(a("workshop",[153,684,419,227]));return h(11.69,.738,1.76,.772,1.12),o(11.69,1.12,.738,"radio",V=>By(V,O,F)),V=>{for(let{frame:B,found:X}of N)for(let rt of B)rt.visible=!!V[X]}}function d1({part:n,own:t},e){let i=document.createElement("canvas"),s=e?7:5.58;i.width=1120,i.height=Math.round(s*80);let r=i.getContext("2d");r.scale(80,80);let o=r.createLinearGradient(0,0,0,s);o.addColorStop(0,e?"#1e1234a2":"#1e162599"),o.addColorStop(.387,e?"#281e394b":"#21182e12"),o.addColorStop(.723,"#2a1c320a"),o.addColorStop(1,e?"#1e123481":"#22132998"),r.fillStyle=o,r.fillRect(0,0,14,s);function a(d,l,p,b,m,x,y,_){r.save(),r.filter="blur(2px)",r.transform(1,b,p,1,d,l);let v=r.createLinearGradient(0,0,m*y,0);v.addColorStop(0,"#ffc35b09"),v.addColorStop(.28,"#ffbb3964"),v.addColorStop(1,"#ffca659f"),r.fillStyle=v;for(let w=0;w<y;w++)for(let M=0;M<_;M++)r.fillRect(w*m,M*x,m-.069,x-.078);r.restore()}if(e)a(8.636,1.496,-1.147,-.084,.736,.39,5,4),a(.288,.213,1.037,-.077,.914,.644,1,3);else{a(7.747,3.95,.012,-.876,.683,.447,4,3);let d=r.createRadialGradient(2.683,2.383,.06,2.683,2.383,1.484);d.addColorStop(0,"#ffc848b5"),d.addColorStop(1,"#f3a03f00"),r.fillStyle=d,r.fillRect(1.219,.895,2.968,2.968)}let c=t(new Fn(i));c.colorSpace=$e;let h=t(new je({map:c,transparent:!0,depthWrite:!1})),u=new ie(14,s);e&&u.rotateX(-He/2);let f=n(u,h,7,e?.009:s/2,e?3.5:.007,1,1);f.userData.figure=e}function Fy({model:n,map:t,paint:e,sprigs:i},{walnut:s,drawer:r,pots:o},a){let c=[[952,274,91,105],[1054,257,82,105],[1145,291,60,80]].map(m=>e(t("shop",m))),h=e(t("lemon",[1190,306,191,154])),u=e(i[2],16777215,!0),f=e(i[1],16777215,!0),d=e(i[3],16777215,!0),l=e(t("lemon",[699,367,133,117])),p=e(t("shop",[689,279,51,51])),b=e(t("stone",[778,98,382,462]));n(0,0,0,"",({box:m,add:x,panel:y,turn:_,bead:v,curve:w})=>{for(let M of[2.423,13.19]){let S=M>5?1:-1;Tc(_,l,[[.172,0],[.197,.046],[.299,.368],[.281,.519],[.133,.621],[.152,.697],[.097,.697],[.08,.633]],M,0,.528);for(let g of[-1,1])x(nn,new jt(.084,.014,6,14),M+g*.226,.569,.532);for(let g of[-.84,.184,1.426])y(S>0?u:d,M+Math.sin(g)*.064,.939,.569,.877,.862,g)}for(let M=0;M<10;M++)m(b,2.314,.154+M*.311,.072,.248,.305,.146);for(let[M,S,g]of[[.087,.172,.125],[.206,.063,.141],[4.426,.118,.188]])for(let T=0;T<7;T++)m(s,3.257+1.652*T,M,.038,1.652,S,g);m(nn,5.736,2.694,.055,.648,.656,.11),m(ki,5.736,2.694,.109,.583,.598,.033),y(p,5.736,2.694,.13,.526,.526),m(en,2.709,3.331,.063,.104,.629,.124),w(en,.027,[[2.709,3.321,.103],[2.709,3.639,.399],[2.709,3.675,.561],[2.709,3.559,.583]]),x(nn,new jt(.06,.013,6,12),2.709,3.518,.582),_(en,[[.016,0],[.083,.1],[.137,.114],[.124,.147]],2.709,2.808,.582),_(a,[[.102,.138],[.147,.459],[.094,.476]],2.709,2.808,.582),_(en,[[.194,.445],[.201,.486],[.079,.56],[.026,.651]],2.709,2.808,.582);for(let M=0;M<5;M++){let S=M*2*He/5,g=Math.sin(S),T=Math.cos(S);w(en,.016,[[2.709+.107*g,2.938,.582+.107*T],[2.709+.154*g,3.263,.582+.154*T]],2)}for(let M of[1,4,7,10,13])m(s,M,4.842,3.5,.224,.314,7);for(let[M,S]of c.entries()){let g=7.36+M*1.02;m(s,g,2.47,.051,.91,.826,.099),m(ki,g,2.47,.097,.811,.74,.038),y(S,g,2.47,.12,.722,.66);for(let T of[-.36,.36])v(zi,g+T,2.817,.127,.026)}for(let[M,S,g]of[[5.447,3.545,3.95],[8.942,3.212,2.54]]){m(s,M,S,.225,g,.102,.449);for(let T of[-1,1]){let A=M+T*(g/2-.243);m(en,A,S-.2,.055,.058,.41,.087),m(en,A,S-.205,.206,.041,.489,.046,0,.81)}}for(let[M,S,g,T]of[[4.052,.689,.223,12077346],[5.141,.708,.284,h],[5.901,.486,.293,h],[6.671,.895,.3,15700759]])if(_(T,[[.63,0],[1,.371],[.92,.702],[.48,.857],[.522,.927],[.66,.987],[.48,1],[.41,.917]].map(([A,C])=>[g*A,S*C]),M,3.596,.255),M===4.052){for(let A of[-.77,.17,1.1])y(u,M,4.439,.255,.98,.471,A);y(f,M+.04,3.74,.517,1.121,1.045,.07)}else for(let A of[-1,1])x(nn,new jt(.097,.016,6,16),M+A*g*.91,3.59+.723*S,.231);for(let M=0;M<3;M++)af({add:x,turn:_},o[M],8.212+M*.429,3.263,.221,1.26);_d({add:x,turn:_},o[3],9.611,3.263,.23,1.088);for(let M of[10.361,11.487,13.24,13.944])m(s,M,3.61,.104,.097,3.832,.141);m(s,12.114,1.705,.155,3.72,.133,.313);for(let M of[2.427,3.489,4.551])for(let[S,g]of[[10.935,1.157],[13.592,.713]])m(nn,S,M,.089,g,.051,.075);Tc(_,l,[[.128,0],[.169,.024],[.214,.284],[.228,.31],[.227,.348],[.158,.348],[.142,.308]],10.792,1.771,.214);for(let M of[-.926,.018,1.186])y(u,10.781,2.349,.211,.778,.722,M);y(f,13.639,4.653,.214,1.237,1.403,.115),y(f,13.944,4.173,.536,.927,.892,-1.331),_(nn,[[.21,0],[.21,.043],[.136,.061],[.042,.115],[.027,.142]],12.445,1.117,.503),w(nn,.023,[[12.445,1.251,.503],[12.498,1.925,.421],[12.354,2.218,.514],[12.064,2.178,.679]]),_(nn,[[.228,0],[.228,.037],[.164,.151],[.069,.229],[.044,.254],[0,.254]],12.064,1.947,.679),v(a,12.064,1.949,.679,.167,.061,.167);for(let[M,S]of[[.229,1.964],[.069,2.181],[.137,1.182]])x(zi,new jt(M,.01,5,24).rotateX(He/2),S<1.5?12.445:12.064,S,S<1.5?.503:.679);w(en,.009,[[12.445,1.13,.503],[12.639,1.135,.286],[12.714,1.099,.147],[12.754,.953,.139],[12.798,.607,.324],[12.736,.357,.103],[12.736,.324,.032]]);for(let M of[0,14]){let S=M?-1:1;m(io,M+S*.115,.518,3.5,.208,1.03,7),m(s,M+S*.176,1.035,3.5,.36,.094,7);for(let g=0;g<5;g++)y(r,M+S*.224,.521,.7+g*1.4,1.364,.911,S*He/2);for(let g of[.39,3.53,6.625])m(s,M+S*.068,2.933,g,.134,3.755,.123);m(s,M+S*.079,3.819,3.511,.152,.082,6.246)}for(let M of[.33,3.325,10.675,13.661])m(s,M,2.454,6.917,.099,3.99,.145);for(let M of[1.824,12.176])for(let S of[.538,1.612,2.289,3.559,4.361])m(s,M,S,6.915,2.989,.082,.158);m(io,7,.967,6.943,6.943,1.912,.112),m(s,7,1.927,6.915,7.112,.123,.17);for(let M of[4.722,7,9.278]){y(r,M,1.011,6.88,2.224,1.658,He);for(let S=0;S<5;S++)v(nn,M,.359+.328*S,6.869,.138,.052,.046)}m(nn,7,5.19,6.827,7.176,.055,.068);for(let M of[3.381,10.619])v(zi,M,5.19,6.827,.094)},!1)}function Tc(n,t,e,i,s,r){let o=n(t,e,i,s,r),a=Math.max(...e.map(([,f])=>f)),c=e[0][1],{position:h,uv:u}=o.attributes;for(let f=0;f<u.count;f++)u.setY(f,(h.getY(f)-s-c)/(a-c))}function af({turn:n,add:t},[e,i],s,r,o,a){Tc(n,i,[[.099,0],[.129,.019],[.132,.287],[.088,.322],[.091,.397],[.114,.413],[.109,.425],[.089,.419],[.083,.373]].map(([c,h])=>[c*a,h*a]),s,r,o);for(let c of[.046,.362,.391])t(e,new jt((c<.1?.128:.105)*a,.012*a,6,18).rotateX(He/2),s,r+c*a,o);if(t(e,new Wt(.089*a,.085*a,.016,18),s,r+.375*a,o),e!==ki){for(let c of[-.053,.079])t(16768921,new Wt(.003,.008,.109*a,5),s+c*a,r+.167*a,o+Math.sqrt(.133**2-c**2)*a);t(zi,new jt(.098*a,.006*a,6,16).rotateX(He/2),s,r+.373*a,o),t(16772521,new Ue(.017*a,6,4),s+.064*a,r+.303*a,o+.103*a),t(16768652,new jt(.101*a,.004*a,5,18).rotateX(He/2),s,r+.412*a,o)}}function _d(n,t,e,i,s,r){af(n,t,e,i,s,r);for(let o=-2;o<=2;o++){let c=function(h,u,f,d,l){n.add(h,new Wt(f*r,d*r,l*r,8).translate(0,u*r,0).rotateZ(a),e,i+.324*r,s+o*.02)},a=o*.193;c(o%2?io:en,.181,.017,.012,.356),c(nn,.36,.022,.017,.081),c(o%2?7681562:3351335,.458,o%2?.034:.004,.022,.121)}}function Oy({box:n,panel:t,bead:e},{table:i,drawer:s}){n(io,0,.536,0,3.18,1.06,1.24),n(i,0,1.061,0,3.29,.118,1.29);for(let r=0;r<3;r++){let o=(r-1)*1.054;t(s,o,.539,.627,1.027,.952);for(let a=0;a<5;a++)e(nn,o,.16+.191*a,.64,.072,.029,.032)}for(let r of[-1,1])t(s,1.597*r,.54,0,1.167,.943,r*He/2)}function By({box:n,add:t,panel:e,bead:i},s,r){for(let o of[-.425,.425]){for(let a of[-.157,.157])n(en,o,.057,a,.153,.114,.094);t(nn,new Wt(.079,.083,.052,18).rotateX(He/2),o*.813,.211,.261),i(zi,o*.813,.211,.291,.061,.061,.023)}t(s,new wc(1.16,.698,.49,3,.107),0,.417,0),t(5450009,new wc(1.035,.575,.065,2,.041),0,.421,.219),e(r,0,.421,.254,.983,.539);for(let o=0;o<4;o++)n(nn,0,.14+.04*o,.269,.397,.017,.017);for(let o=0;o<5;o++)n(en,0,.324+.054*o,-.243,.67,.024,.019)}function zy({box:n,panel:t,add:e,bead:i},{timber:s,walnut:r,prints:o}){for(let a of[-.694,.694]){for(let c of[-.395,.395]){let h=c<0?2.529:1.461;n(r,a,(h+.132)/2,c,.072,h-.132,.073),n(nn,a,.196,c,.094,.111,.105),e(en,new Wt(.081,.081,.069,14).rotateX(He/2),a,.083,c),i(nn,a,.084,c+.037,.042,.042,.017)}n(r,a,.27,0,.072,.07,.85)}n(r,0,2.45,-.396,1.451,.083,.084),n(s,0,.156,0,1.382,.054,.781);for(let a of[-.443,0,.443]){let c=a<0?28276:a?15047972:11803669;e(8680043,new Wt(.161,.135,.241,16),a,.302,.09),e(c,new Wt(.164,.155,.045,16),a,.389,.09),e(c,new Wt(.139,.139,.009,16),a,.425,.09),e(en,new jt(.156,.01,5,16).rotateX(He/2),a,.422,.09);for(let h of[-1,1])i(c,a+.046*h,.342,.235,.021,.061,.009)}for(let a=0;a<3;a++){let c=(a-1)*.448;n(ki,c,1.964,-.327,.412,.833,.019),t(o[a],c,1.968,-.314,.361,.735),n(nn,c,2.397,-.293,.055,.178,.044),i(en,c,2.428,-.267,.013)}for(let a=0;a<4;a++){let c=.467+a*.268;for(let h of[-.658,.658])n(r,h,c,0,.073,.059,.802);for(let h of[-.387,.387])n(s,0,c,h,1.326,.072,.083);for(let h=-2;h<=2;h++)n(r,.252*h,c,0,.078,.043,.724);for(let h of[-.689,.689])i(zi,h,c,.435,.021);n(ki,0,c+.046,0,1.189,.018,.722),e(o[(a+2)%3],new ie(.613,1.101).rotateZ(He/2).rotateX(-He/2),0,c+.058,0)}}function ky(n,{timber:t,walnut:e,screen:i,pots:s,paper:r,table:o,panel:a,wicker:c,tin:h,towel:u,mark:f}){let{box:d,add:l,bead:p,turn:b}=n;for(let M of[-1.301,1.301]){for(let S of[-.449,.449])d(e,M,.476,S,.127,.953,.146);d(e,M,.184,0,.102,.106,.957)}d(e,0,.179,0,2.591,.081,.941),d(o,0,.987,0,2.807,.108,1.113),d(io,0,.834,0,2.496,.206,.931);for(let M of[-.613,.613])d(a,M,.838,.458,1.187,.18,.057),p(nn,M,.829,.51,.085,.042,.039);for(let[M,S,g]of[[-.776,.219,7],[.975,1.041,3]]){for(let T=0;T<g;T++)l(r,new we(.551,.054,.466).rotateY(Math.sin(T*7.91)*.042),M,S+.028+T*.054,.142);d(ki,M,S+.054*g,.142,.553,.012,.462)}d(t,-.776,.281,.392,.624,.127,.058),d(en,-.776,.286,.422,.166,.038,.014);let m=new ie(.53,.432);for(let[M,[S,g]]of[[12,12],[100,8],[46,29],[139,24]].entries())m.attributes.uv.setXY(M,S/161,1-g/39);l(f,m.rotateX(-He/2),.975,1.216,.142),Tc(b,c,[[.216,.22],[.264,.568],[.265,.613],[.222,.598],[.183,.301],[0,.301]],0,0,.107);for(let[M,S]of[[.22,.237],[.258,.546],[.268,.589]])l(12350249,new jt(M,.013,6,24).rotateX(He/2),0,S,.107);for(let M of[-1,1])l(11760429,new jt(.077,.018,6,16).rotateY(He/2),M*.246,.613,.107);Tc(b,h,[[.168,.217],[.205,.436],[.216,.458],[.202,.476],[.19,.45]],.782,0,.115);for(let[M,S]of[[.181,.239],[.213,.455]])l(en,new jt(M,.01,6,24).rotateX(He/2),.782,S,.115);for(let M=-1;M<=1;M++){let S=.788+.119*M;l(ki,new Wt(.054,.054,.43,12).rotateZ(-.198*M),S,.471,.128),l(io,new Wt(.039,.039,.013,12).rotateZ(-.198*M),S+.042*M,.686,.128)}_d(n,s[3],-1.126,1.041,-.229,.795);for(let M=0;M<3;M++)af(n,s[M],.762+M*.212,1.041,-.232,.736);let x=-.288;d(en,-.197,1.094,.021,1.386,.109,.823),d(t,-.197,1.183,.04,1.271,.093,.812),d(ki,-.197,1.237,.04,1.175,.015,.697);for(let M of[-1,1]){let S=-.197+M*.596;d(nn,S,1.185,.417,.073,.129,.079),p(en,S,1.19,.459,.016);for(let g=0;g<3;g++)p(zi,S-M*(.073+.146*g),1.172,.45,.014)}for(let M of[-.891,.496])d(en,M,1.177,x,.108,.275,.293),l(nn,new Wt(.087,.087,.171,16).rotateZ(He/2),M,1.33,x),p(zi,M,1.33,x+.076,.039);l(en,new Wt(.056,.056,1.421,14).rotateZ(He/2),-.197,1.328,x);let y=.54;function _(M,S,g,T,A,C,R){l(M,new we(A,C,R).translate(S,g,T).rotateX(y),-.197,1.328,x)}for(let M of[-.593,.593])_(t,M,.539,0,.089,1.056,.109);for(let M of[.062,1.037])_(t,0,M,0,1.209,.089,.109);_(en,0,.546,0,1.133,.924,.036);for(let M of[-1,1]){let S=new ie(1.109,.886),g=S.attributes.uv;for(let T=0;T<g.count;T++){let A=g.getY(T);g.setXY(T,.444-.372*A+.503*g.getX(T),.093+.813*A)}l(i,S.rotateY(M<0?He:0).translate(0,.546,.022*M).rotateX(y),-.197,1.328,x)}for(let M of[-.569,.569]){for(let S of[.066,1.034])_(nn,M,S,.061,.116,.108,.023),_(en,M,S,.075,.027,.027,.014);for(let S of[.233,.468,.702,.864])_(zi,M+.029*Math.sign(M),S,.057,.018,.018,.011)}l(en,new Wt(.026,.037,.695,12).rotateZ(-.61),.724,1.589,x);for(let[M,S,g]of[[.541,1.324,.082],[.72,1.591,.046]])l(nn,new Wt(g,g,.116,16).rotateX(He/2),M,S,x),p(en,M,S,x+.056,g*.653,g*.653,.033),p(zi,M,S,x+.084,g*.313,g*.313,.016);p(9185303,.921,1.874,x,.074),d(zi,-.54,1.093,.5,.489,.128,.086,0,-.46),d(12857112,-.54,1.026,.547,.494,.048,.052),d(ki,-1.101,1.05,.283,.298,.023,.566);let v=new ie(.328,.514,12,8),w=v.attributes.position;for(let M=0;M<w.count;M++){let S=w.getX(M),g=w.getY(M);w.setZ(M,.041*Math.sin(42*S+g*2)),w.setY(M,g+(.257-g)*S*.437)}v.computeVertexNormals(),l(u,v,-1.101,.801,.592);for(let M=-5;M<=5;M++){let S=.028*M;n.curve(ki,.004,[[-1.101+S,.56+.216*S,.592+.041*Math.sin(42*S-.509)],[-1.106+S,.504+.216*S,.605+.044*Math.sin(42*S-.583)]],2)}}var Ac=1460036,m1=2519397,Gi=14060332,g1=16765810,x1=16768410,yd=Math.PI;function _1({model:n,map:t,paint:e,sprigs:i},s,r,o,a,c,h=!1){let u=c/2,f=e(t("stone",[675,27,355,526])),d=e(i[1],16777215,!0),l=e(t("stone",[632,632,620,620])),p=u+.147;n(s,r,o,a,({box:_,turn:v,bead:w,add:M,panel:S,curve:g})=>{if(!h){_(3222578,0,1.29,-.192,c+.17,2.58,.07);for(let T=0;T<6;T++)_(8873290,0,T*.13+.056,-.04-T*.018,c,.12,.124);for(let T=0;T<=12;T++)_(13800787,0,2.57+T*.011,-.073,c+.73-T*.048,.016,.47-T*.009)}for(let T of[-1,1]){let A=T*p;for(let C=0;C<7;C++)_(f,A,.15+C*.3,0,.29,.299,.31);for(let[C,R,N]of[[.09,.375,.18],[.21,.345,.053],[2.04,.331,.058],[2.102,.39,.08],[2.18,.438,.077],[2.25,.33,.072]])_(f,A,C,0,R,N,R),_(x1,A,C+N*.45,0,R+.009,.014,R+.009);h||_(f,A,2.42,0,.324,.296,.35),h&&(v(Gi,[[.106,0],[.109,.031],[.072,.05],[.049,.107]],A,2.281,0),w(Gi,A,2.45,0,.097)),_(x1,A,1.31,.152,.239,.239,.033),S(l,A,1.31,.17,.216,.216);for(let C of[.4,1.6])_(Ac,A-T*.095,C,.038,.162,.091,.113),w(Gi,T*u,C,.018,.052,.083,.052);g(6370840,.022,[[A+T*.09,.093,.125],[A+T*.19,.94,.184],[A+T*.211,1.46,.146],[A,1.986,.206],[A-T*.376,2.195,.178]]),g(7438381,.012,[[A+T*.101,.482,.177],[A+T*.232,.917,.124],[A+T*.146,1.491,-.196],[A+T*.147,2.194,-.224]]);for(let[C,R,N,O,F,V]of[[.154,.659,.207,.473,.37,-.62],[.178,.967,.184,.552,-.12,.696],[.174,1.318,.036,.624,1.475,-.3],[.185,1.536,.199,.678,.368,-.39],[.181,1.883,.073,.846,1.372,.44],[-.074,1.971,.227,.874,-.216,-.335],[-.297,2.146,.086,.727,-.997,-.46],[.133,1.975,-.166,.946,2.887,-.142],[.118,1.317,-.164,.704,yd,.58]]){let B=new ie(O,O,8,6),X=B.attributes.position;for(let rt=0;rt<X.count;rt++){let ft=X.getX(rt)/O,ct=X.getY(rt)/O;X.setZ(rt,O*(.139-.512*ft*ft-.38*ct*ct+.053*Math.sin(ct*9+ft*6)))}B.computeVertexNormals(),M(d,B.rotateZ(T*V).rotateY(T*F),A+T*C,R,N)}}});let b=[-1,1].map(_=>n(s+_*u,r,o,a,({box:v,curve:w,bead:M})=>{let S=T=>-_*u*T,g=T=>1.67+.465*(1-Math.cos(T*yd))/2;for(let T of[0,.961]){let A=g(T);v(Ac,S(T),A/2+.03,0,.052,A-.036,.073),v(Gi,S(T),A/2+.022,.038,.009,A-.04,.012),T&&M(Gi,S(T),A+.07,0,.036,.096,.036)}for(let T of[.123,.51])v(Ac,S(.5),T,0,u,.049,.07);for(let T of[0,.155])w(m1,.026,Array.from({length:11},(A,C)=>[S(C/10),g(C/10)-T,0]));for(let T of[.24,.48,.72]){let A=g(T)-.15;v(Ac,S(T),(.52+A)/2,0,.026,A-.52,.034);for(let C of[.55,.88+T*.13,A-.043])M(Gi,S(T),C,0,.034,.054,.037),M(g1,S(T),C+.053,0,.023)}for(let[T,A,C]of[[.01,.31,1],[.946,.31,-1],[.446,1.33,-1],[.5,1.41,1],[.952,2.32,-1]]){let R=[];for(let N=0;N<24;N++){let O=N*.33,F=.204-.0076*N;R.push([S(T+C*(.226-F*1.1*Math.cos(O))),A+F*Math.sin(O),.003])}w(Ac,.017,R,23),M(Gi,...R.at(-1),.029)}for(let T of[.18,.4,.62,.816]){let A=g(T)-.076;M(Gi,S(T),A,0,.037,.069,.035)}for(let T of[.238,.719]){let A=T<.4?1:-1;w(m1,.014,[[S(T),.76,.007],[S(T+A*.124),.612,.007],[S(T+A*.235),.812,.007],[S(T+A*.106),.979,.007],[S(T),.951,.007]]),M(Gi,S(T+A*.104),.617,.019,.027)}M(Gi,S(.89),1.172,.071,.048),v(Gi,S(.89),1.172,.03,.078,.177,.044)})),m=n(s,r+1.27,o+.068,a,({box:_,bead:v})=>{_(Gi,0,0,0,.297,.032,.029),v(g1,-.101,.028,.022,.024,.043,.026)}),x,y;return(_,v)=>{y!==_&&(x=y===void 0||!v?v-1:v,y=_);let w=_?Math.min(1,Math.max(0,(v-x)*1.44)):0,M=(1-Math.cos(yd*Math.max(0,(w-.25)/.75)))*.773,S=h?M:-M;for(let[g,T]of b.entries())for(let A of T)A.rotation.y=g?-S:S;for(let g of m)g.position.x=s-u+(u-.19*Math.min(1,w*4))*Math.cos(S)+.068*Math.sin(S),g.position.z=o+.068*Math.cos(S)-(u-.19*Math.min(1,w*4))*Math.sin(S),g.rotation.y=S}}var{PI:kn,sin:cs,cos:Ls}=Math,cf=24.28,y1=26.55,js=16037183,lf=2373177,vd=2382676,Ec=12615750,v1=16768921;function hf(n,t,e,i,s){let r=new un;r.absarc(0,0,t,e,i,!1),n?r.absarc(0,0,n,i,e,!0):r.lineTo(0,0),r.closePath();let o=new On(r,{depth:s,curveSegments:i-e<1?3:24,bevelThickness:.006,bevelSize:.006,bevelSegments:1}),{position:a,uv:c}=o.attributes;for(let h=0;h<a.count;h++)c.setXY(h,.5+.32*a.getX(h)+.56*a.getZ(h),.09+.64*a.getY(h)+.16*a.getZ(h));return o}function uf({add:n,box:t,curve:e},i,s,r,o){let c=s+.111,h=s+.222;for(let u of[-1,1]){let f=c*u,d=(r-.37)/5;t(Ec,f,r/2,o/2-.102,.222-.012,r,o-.009);for(let l=0;l<5;l++)t(i,f,.28+d*(.5+l),o/2-.1,.222,d-.006,o);for(let[l,p,b,m]of[[.135,.295,.27,.054],[.282,.28,.037,.02],[r-.091,.266,.053,.024],[r-.045,.304,.06,.065],[r,.319,.034,.08]])t(i,f,l,(o+m)/2-.1,p,b,o+m)}n(Ec,hf(s+.011,h-.011,0,kn,o-.016),0,r,-.1);for(let u=0;u<13;u++){let f=u===6;n(i,hf(s-(f?.03:0),h+(f?.068:0),(u+.047)*kn/13,(u+.953)*kn/13,o+(f?.052:0)),0,r,-.1)}for(let u of[s+.024,h-.028]){let f=[];for(let d=0;d<=20;d++)f.push([Ls(d*kn/20)*u,r+cs(d*kn/20)*u,o-.09]);e(v1,.016,f,40)}}function ff({add:n,curve:t},e,i,s,r,o,a,c){let h=new ie(o,a,12,10),u=h.attributes.position;for(let d=0;d<u.count;d++)u.setZ(d,.14-.49*(u.getX(d)/o)**2-.18*(u.getY(d)/a)**2);h.computeVertexNormals();let f=(d,l,p)=>[i+d*Ls(c)-l*cs(c),s+d*cs(c)+l*Ls(c),r+p];t(6702116,.025,[f(0,.1*a,-r-.08),f(-.08,.143*a,.061),f(0,.114*a,.098),f(0,-.24*a,.067)]);for(let d of[-1,1]){let l=new ie(o*.64,a*.66);n(e,l.rotateY(d*1.16).rotateZ(c),...f(d*.121,a*.121,-.048))}n(e,h.rotateZ(c),i,s,r)}function Gy({add:n,bead:t},e){let i=new ji(0,1,84,26),{position:s}=i.attributes;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=Math.hypot(o,a),h=Math.atan2(a,o),u=(b,m,x,y)=>Math.exp(-(((Math.abs(o)-b)/x)**2+((a-m)/y)**2)),f=.135+.032*Ls(21*h+cs(c*8))*Math.max(0,c*2.3-1.08),d=.224*u(0,.093,.644,.814)-.043*u(.291,.22,.133,.128),l=.096*u(0,-.04,.115,.291),p=.13*u(.174,-.279,.23,.216)+.058*u(0,-.43,.23,.146);s.setXYZ(r,.406*o,1.647+.446*a,Math.min(1,(1-c)*9)*(f+d+l+p))}i.computeVertexNormals(),n(e,i),t(9196584,.021,1.364,.231,.093,.132,.106),t(13208123,.021,1.426,.36,.092,.084,.067),t(3091244,.021,1.44,.436,.071,.068,.035),n(js,new jt(.065,.012,7,20),.021,1.44,.455)}function Vy({model:n,map:t,paint:e,contact:i,own:s},r,o){i(cf,.35,2.2,1.76,0),n(cf,0,.1,"water",f=>{let{turn:d,add:l,box:p,panel:b}=f;uf(f,r,.54,1.76,.292),p(r,0,.88,-.047,1.16,1.76,.106),l(r,hf(0,.553,0,kn,.101),0,1.76,-.1),Gy(f,e(t("fiera",[1106,167,87,97]))),ff(f,o,-.391,2.239,.163,.701,1.138,.238),ff(f,o,.475,2.238,.158,.59,.853,-.23),d(r,[[.868,0],[.868,.084],[.81,.122],[.774,.134],[.774,.48],[.797,.501],[.806,.537],[.846,.558],[.856,.64],[.831,.67],[.734,.67],[.709,.646],[.688,.414],[0,.414]],0,0,0,kn);for(let[x,y,_]of[[.774,.254,.508],[.853,.603,.127],[.867,.046,.092]])p(r,0,y,-.05,x*2,_,.1);for(let x=-4;x<4;x++){let y=(x+.5)*kn/9;l(Ec,new we(.009,.352,.014).rotateY(y),.774*cs(y),.307,.774*Ls(y))}for(let[x,y]of[394,542,693].entries()){let _=(x-1)*kn/9;l(v1,new we(.265,.265,.03).rotateY(_),.771*cs(_),.31,.771*Ls(_)),b(e(t("stamp",[y,679,135,137])),.787*cs(_),.31,.787*Ls(_),.26,.26,_)}});let a=s(new zn({map:t("fiera",[1043,339,212,17]),color:6274773,emissive:472135,specular:16449535,shininess:24})),c=e(t("fiera",[1145,246,13,89]),7327742),h=s(new je({color:14876671}));n(cf,0,.1,"water",({add:f,curve:d,bead:l})=>{let p=new _n(.71,48,kn,kn),b=p.attributes.uv;for(let m=0;m<b.count;m++)b.setY(m,b.getY(m)*1.75);f(a,p.rotateX(-kn/2),0,.608,0),d(c,.043,[[.021,1.44,.446],[.021,1.4,.488],[.021,1.235,.511],[.021,.954,.552],[.021,.607,.581]]),d(h,.008,[[.037,1.424,.486],[.034,1.406,.523],[.036,1.234,.547],[.024,.954,.589],[.03,.607,.617]]);for(let m=0;m<11;m++){let x=m*2*kn/11;l(h,.021+cs(x)*.052,.611,Ls(x)*.048+.581,.025,.023+m%4*.009,.027)}},!1);let u=[0,1].map(()=>n(cf+.021,.615,.681,"",({add:f})=>{f(h,new jt(1,.041,5,40).rotateX(-kn/2))},!1)[0]);return f=>{u.forEach((d,l)=>{let p=(f*1.23+.5*l)%1;d.scale.set(.048+p*.248,.09,.038+p*.064),d.position.y=.602+.017*cs(p*kn)})}}function Hy({model:n,map:t,paint:e,contact:i},s,r){i(y1,.225,2.6,.97,0),n(y1,0,.1,"prints",o=>{let{add:a,bead:c,box:h,curve:u,panel:f}=o;uf(o,s,.815,2.264,.26),h(s,0,.045,.139,1.779,.09,.449),h(lf,0,1.156,-.044,1.644,2.224,.117),a(1455933,hf(0,.831,0,kn,.114),0,2.264,-.1);for(let d of[-1,1]){let l=.396*d,p=.077*d;f(e(t("bottega",[d>0?839:652,398,180,532])),l,1.16,.019,.785,2.15);for(let b of[-.33,.33])h(vd,l+b,1.155,.047,.093,2.15,.055);for(let b of[.148,.811,2.176]){h(vd,l,b,.048,.604,.108,.063);for(let m of[-.33,.33])c(js,l+m,b,.077,.021)}for(let[b,m]of[[.483,.511],[1.499,1.225]])for(let x of[-1,1])h(Ec,l+x*.27,b,.033,.014,m,.018),h(Ec,l,b+x*m*.5,.033,.548,.014,.018);for(let b of[.37,1.947]){h(lf,d*.668,b,.088,.252,.04,.024);for(let m of[.55,.693,.765])c(js,d*m,b,.104,.015)}h(9523491,p,1.274,.092,.066,.382,.066);for(let b of[1.137,1.411])c(js,p,b,.128,.048);u(js,.024,[[p,1.148,.123],[p,1.164,.198],[p,1.383,.198],[p,1.402,.123]])}h(vd,0,2.243,.033,1.615,.061,.092);for(let d=1;d<12;d++){let l=d*kn/12;h(d%2?lf:js,.438*Ls(l),2.264+.438*cs(l),.054,.751,.022,.047,l),c(js,.601*Ls(l),2.264+.601*cs(l),.067,.021)}for(let d of[.186,.585,.766])a(d===.186?js:lf,new jt(d,.024,6,32,kn),0,2.264,.071);c(js,0,2.28,.063,.109,.11,.055),ff(o,r,.637,3.05,.171,.675,1.024,-.252),ff(o,r,.445,3.239,.158,.638,.572,-.48)})}function M1(n){let t=n.paint(n.map("stone",[631,4,619,618])),e=n.paint(n.sprigs[1],16777215,!0);return Hy(n,t,e),Vy(n,t,e)}var Ds=1590849,Wy=2188892,so=12416553,df=16760136,pf=16769964,ro=Math.PI;function S1({model:n,paint:t,map:e,sprigs:i},s){let r=t(i[0],16777215,!0),o=t(i[2],16777215,!0),a=t(i[1],16777215,!0),c=t(e("supper",[693,450,58,30])),h=n(-5.162,-1.6,4,"",f=>{let{curve:d,box:l,bead:p,add:b,turn:m}=f;uf(f,s,1.249,3.24,.254),l(s,0,.035,.14,2.63,.073,.39);for(let x of[-1,1]){let y=x*.574;b(so,new jt(.153,.026,8,28),y,1.95,.121),p(df,y,2.1,.097,.071,.067,.067);let _=x*2.16;l(Ds,_,3.43,.061,.144,.77,.094),d(Ds,.032,[[_,3.74,.08],[_,3.96,.24],[_,3.911,.51],[_,3.79,.51]]),m(2635312,[[.026,0],[.05,.099],[.211,.262],[.217,.314],[.158,.347]],_,2.742,.502),m(16764276,[[.151,0],[.205,.471],[0,.471]],_,3.056,.502),m(2699832,[[.223,0],[.229,.06],[.157,.099],[.126,.166],[.055,.193],[.045,.237]],_,3.522,.502);for(let v=0;v<6;v++){let w=v*ro/3;d(Ds,.018,[[_+.149*Math.cos(w),3.045,.502+.149*Math.sin(w)],[_+.201*Math.cos(w),3.543,.502+.201*Math.sin(w)]],2)}for(let v of[3.048,3.535,3.63])p(so,_,v,.502,v===3.63?.154:.207,.021,v===3.63?.154:.207);l(s,x*3.23,2.302,.104,1.107,.092,.284),b(r,new ie(1.46,1.21).rotateY(-x*.43),x*2.98,4.62,.191)}p(df,0,4.477,.288,.114,.17,.112),p(6652973,.085,4.632,.286,.121,.047,.057)});for(let f of h)f.rotation.y=ro/2;let u=t(e("shutters",[151,408,91,337]));n(0,0,0,"",({add:f,box:d,panel:l,curve:p,bead:b})=>{function m(x,y,_,v,w){d(s,x,y-.046,.12,_+.21,.132,.414),d(pf,x,y+.017,.136,_+.24,.032,.437);for(let S of[-1,1]){let g=x+_*S*.34;d(s,g,y-.219,.079,.166,.223,.207),d(pf,g,y-.147,.123,.221,.064,.266);let T=_*(w?.189:.474),A=x+S*(_-T)*.5,C=w?-.32*S:0,R=y+v*.5,N=w?.113:.07;f(Wy,new we(T,v,.062).rotateY(C),A,R,N),l(u,A,R,N+.033,T-.06,v-.06,C);for(let O of[-1,1])d(Ds,A+O*(T*.5-.017),R,N+.04+O*Math.sin(-C)*T*.49,.038,v,.044),f(Ds,new we(T,.046,.042).rotateY(C),A,R+O*v*.378,N+.052),b(so,A+S*T*.358,R+O*v*.378,N+.087+Math.abs(Math.sin(C))*T*.358,.031)}if(!w)return;let M=_*.521;d(c,x,y+.158,.273,M,.223,.271);for(let S of[.058,.248])d(so,x,y+S,.278,M+.039,.031,.31);for(let S of[-1,0,1])f(o,new ie(.591,.55).rotateY(S*.48).rotateX(-.36),x+S*M*.355,y+.36,.39);for(let S of[-1,1])p(Ds,.027,[[x+S*M*.435,y+.49,.053],[x+S*M*.435,y+.033,.47],[x+S*M*.435,y-.16,.054]])}m(-3.269,.013,1.73,2.526,!1),m(3.831,.013,2.225,2.443,!0);for(let[x,y,_]of[[-4.42,4.253,1.74],[3.38,4.18,2.46],[5.13,3.421,1.4],[10.79,4.72,1.34],[12.72,4.56,.93],[24.6,5.36,2.067],[28.51,6.66,2.531],[43.92,5.78,2.62],[47.06,5.356,1.675]])f(a,new ie(_,_*.86).rotateY(.164).rotateZ(.11*Math.sin(x)),x,y,.28),f(r,new ie(_*.71,_*.52).rotateY(-.43),x+_*.37,y+.179,.314);for(let[x,y,_]of[[.3,11,-1.6],[15.99,12,0],[32,20,0],[47.5,3,1.6],[59.6,6.7,1.6]])for(let v=0;v<y;v++){let w=Math.min(1,y-v);d(s,x-y*.5+v+w*.5,_+.061,.024,w-.007,.122,.073)}})}function b1({model:n,paint:t,map:e,sprigs:i}){let s=t(e("pavers"),15383216),r=t(i[1],16777215,!0);n(0,0,0,"",({add:o,box:a,bead:c})=>{for(let[h,u,f]of[[.3,4.96,10.9],[7.863,5.49,4.15],[23.711,5.646,3.438],[26.857,7.166,2.774],[35.085,10.65,13.64],[52.44,6.33,20.84]]){let d=Math.ceil(f/3.25),l=f/d;for(let b=0;b<d;b++){let m=h-f*.5+l*(b+.5);for(let x of[-1,1]){a(s,m,u+.325,-2.37+x*1.21,l+.004,.117,2.562,0,x*.259);for(let y=0;y<10;y++){let _=new Wt(.05,.071,2.53,8).rotateX(ro/2+x*.259);o([12011552,14247224,12078121,14579008][(b+y)%4],_,m-l*.5+y*l*.1,u+.395,-2.37+x*1.212)}}o(12605228,new Wt(.148,.148,l+.004,10).rotateZ(ro/2),m,u+.711,-2.37)}let p=h-.162*f;a(15116397,p,u+.647,-1.94,.562,1.464,.5),a(pf,p,u+1.299,-1.94,.662,.11,.61);for(let b of[-1,1])a(11361073,p+b*.22,u+1.458,-1.94,.091,.322,.419);a(12475183,p,u+1.66,-1.94,.711,.171,.591),c(13792066,p,u+1.719,-1.94,.304,.095,.217),o(r,new ie(2.54,1.75).rotateY(.21),h+f*.38,u-.403,.364)}},!1)}function w1({model:n,paint:t,sprigs:e}){let i=t(e[1],16777215,!0),s=t(e[3],16777215,!0);n(59.455,1.66,2.78,"",({add:r,box:o,bead:a,curve:c,turn:h})=>{for(let u of[-1,1]){let f=2.785*u;h(Ds,[[.156,0],[.164,.105],[.126,.149],[.112,.467],[.134,.52],[.071,.617],[.053,4.054],[.082,4.181],[.16,4.242],[.17,4.334],[.108,4.42]],f,0,0);for(let[d,l]of[[.11,.159],[.482,.124],[.55,.119],[4.161,.107],[4.273,.171]])r(df,new jt(l,.021,7,20).rotateX(ro/2),f,d,0);for(let d of[0,-2.43])c(Ds,.047,[[f,3.322,d],[f-.106*u,3.801,d],[f-.576*u,4.407,d],[f-1.159*u,4.7,d]]),c(so,.026,[[f,4.19,d],[f-.271*u,4.524,d],[f-.398*u,4.355,d],[f-.217*u,4.24,d],[f-.157*u,4.353,d]]);r(i,new ie(1.84,2.35).rotateY(-u*.513),f,4.113,.172),r(s,new ie(1.14,1.224).rotateY(-u*.211),f-.668*u,4.525,.32);for(let d=0;d<5;d++)a(so,f,1.058+.587*d,0,.075,.114,.075)}o(Ds,0,4.52,0,5.48,.042,.065);for(let u=0;u<11;u++){let f=(u-5)*.497,d=new jt(.197,.018,6,18,ro).rotateZ(ro);r(Ds,d,f,4.516,.01),a(df,f,4.31,.018,.031)}for(let u=-6;u<=6;u++){let f=u*.409;o(so,f,.023,.021,.395,.044,.056),a(pf,f,.017,.051,.026,.024,.016)}})}var fi=Math.PI,hi=1593667,ia=15181901,mf=13533491,Ns=16774359,Cc=6960672,na=5604139,Rc=16763926,ni=16028247;function Xy({map:n,paint:t,model:e,own:i,contact:s}){let r=t(n("fiera",[1110,922,196,31])),o=t(n("fiera",[947,727,94,18])),a=i(new zn({color:16764740,transparent:!0,opacity:.36,shininess:71,depthWrite:!1})),c=t(n("fiera",[1335,674,45,39])),h=t(n("fiera",[936,825,59,49])),u=t(n("fiera",[1215,834,16,18])),f=t(n("fiera",[1008,664,16,18])),d=20.946,l=.568;s(d,l,2.631,1.438,0),e(d,0,l,"market",({add:p,box:b,turn:m,curve:x,bead:y})=>{let _=new Ue(1,10,7);function v(M,S,g,T,A=.067){p(na,new Ue(1,7,4).scale(A,A*.376,A*.133).rotateZ(T).rotateX(-.686),M,S,g)}function w(M,S,g,T,A,C){b(Cc,M,S+.051,g,T-.026,.077,C);for(let R of[-1,1]){for(let N of[-1,1])b(r,M+R*(T/2-.05),S+A/2,g+N*(C/2-.049),.067,A,.065);for(let N=0;N<2;N++){let O=S+A*(.241+N*.483);b(r,M,O,g+R*(C/2-.019),T,A*.431,.041),p(r,new we(C-.08,A*.43,.042).rotateY(fi/2),M+R*(T/2-.021),O,g);for(let F of[T/2-.058,.058-T/2])y(Cc,M+F,O,g+R*C*.5,.013,.013,.008)}}}for(let M of[-1,1]){w(M*.446,0,-.213,.882,.356,.388),w(M*.446,.353,-.213,.882,.356,.388);let S=M>0?.426:.387;w(M*.438,0,.229,.866,S,.446),b(Cc,M*.438,S-.052,.232,.787,.04,.373);for(let g=0;g<3;g++){let T=g===2?3:4;for(let A=0;A<T;A++){let C=M*.438+.187*(A-(T-1)/2)+(g===1?.009:0),R=S+.019+(g===2?.135:g*.014)+Math.sin(4*A+g)*.011,N=[.338,.153,.254][g],O=(M<0?[16089870,16228885,16745753]:[u,15938833,12853005])[(A+g)%3];p(O,_.clone().scale(.097,M>0?.083:.097,.092),C,R,N);for(let F of[-1,1])v(C+F*.029,R+.087,N,.32*F,.041)}}}p(Ns,new Wt(.106,.106,.057,20).rotateX(fi/2),-.551,.454,.423),p(h,new _n(.096,22),-.551,.454,.454);for(let M of[-1,1]){let S=M*.526;m(o,[[.179,0],[.218,.025],[.259,.152],[.295,.176],[.26,.184],[.236,.161],[.177,.019],[0,.019]],S,.706,-.202);for(let[g,T]of[[.736,.221],[.792,.237],[.871,.282]])p(mf,new jt(T,.014,5,24).rotateX(fi/2),S,g,-.202);for(let g=0;g<12;g++){let T=2*fi*g/12;x(10245406,.008,[[.217,.724],[.24,.811],[.279,.871]].map(([A,C])=>[S+A*Math.sin(T),C,-.202+A*Math.cos(T)]),4)}for(let g=0;g<8;g++){let T=g*fi/3,A=S+.172*Math.sin(T)*(g<6?1:.424),C=-.202+.172*Math.cos(T)*(g<6?1:.424),R=g<6?.905:1.018;if(M<0)p(g%2?f:Rc,_.clone().scale(.101,.089,.083).rotateZ(.53*g),A,R,C),v(A-.051,R+.096,C,g*.566);else{let N=_.clone(),O=N.attributes.position;for(let F=0;F<O.count;F++){let V=O.getY(F),B=.083*(1-.341*V);O.setXYZ(F,O.getX(F)*B,.091*V+.04*Math.max(0,V)**4,O.getZ(F)*B)}N.computeVertexNormals(),p(g%2?6499168:4596290,N,A,R,C),y(na,A,R+.123,C,.016,.024,.017)}}for(let g=0;g<6;g++)v(M*(.305+.096*g),1.086+.082*Math.sin(g),-.39,.81*g,.14)}p(c,new _n(.069,18),.52,.946,.068),m(14787348,[[0,.713],[.114,.713],[.134,.751],[.138,.946],[.121,1.041],[.047,1.107],[0,1.11]],0,0,-.154),m(a,[[0,.71],[.121,.71],[.146,.738],[.15,.956],[.14,1.043],[.054,1.127],[.054,1.273],[.072,1.275],[.072,1.304],[0,1.304]],0,0,-.154);for(let[M,S]of[[.733,.131],[1.302,.069]])p(16769418,new jt(S,.008,5,21).rotateX(fi/2),0,M,-.154);x(Ns,.006,[[-.076,.757,-.032],[-.086,.984,-.046],[-.054,1.091,-.081]]),x(ia,.017,[[.044,1.213,-.154],[.154,1.195,-.154],[.162,1.096,-.154],[.122,1.04,-.154]]),b(na,0,.893,-.013,.014,.133,.012,.251);for(let M of[-1,1])v(.041*M,.929-.021*M,-.005,M*.65,.049);p(r,new Wt(.058,.041,.083,11),0,1.318,-.154);for(let M of[-1,1]){x(na,.012,[[M*.719,.727,-.213],[M*.916,.692,.137],[M*.966,.44,.229]]);for(let S=0;S<5;S++)v(M*(.902+.066*Math.sin(2*S)),.696-S*.061,.07+S*.044,M*(S+1)*.793,.103);y(Rc,M*.94,.367,.267,.077,.114,.077);for(let S=0;S<5;S++){let g=S*2*fi/5;p(Ns,_.clone().scale(.038,.017,.016).rotateZ(g),M*.93+.035*Math.cos(g),.619+.035*Math.sin(g),.23)}y(mf,M*.93,.619,.238,.025)}b(r,.747,.987,-.132,.033,.421,.023,-.161),b(Cc,.777,1.178,-.113,.288,.176,.034,-.047),b(hi,.777,1.178,-.091,.261,.143,.011,-.047),y(ia,.789,1.18,-.072,.054,.053,.012),b(Ns,.789,1.181,-.055,.012,.071,.009)})}function Yy({turn:n,curve:t,bead:e,add:i},s){for(let[c,h]of[[.818,0],[-.818,0],[.081,.809]]){let l=function(p,b,m){return[c+p*f-m*d,b,h+p*d+m*f]},u=Math.atan2(h,c),f=Math.cos(u),d=Math.sin(u);n(hi,[[0,.409],[.275,.409],[.278,.449],[0,.449]],c,0,h),n(mf,[[.253,.449],[.253,.468],[0,.468]],c,0,h);for(let p of[-1,1]){for(let b of[-1,1])t(hi,.017,[l(.202*p,.019,.209*b),l(.154*p,.329,.154*b),l(.137*p,.441,.133*b)]),e(ia,...l(.202*p,.019,.209*b),.027);t(hi,.011,[l(.171*p,.182,.18),l(.171*p,.173,-.18)]),t(hi,.013,[l(.171,.182,.18*p),l(-.171,.182,.18*p)]),t(hi,.021,[l(.146,.414,.157*p),l(.212,.541,.22*p),l(.258,.912,.229*p),l(.277,1.023,.127*p),l(.291,1.054,0)]),t(hi,.013,[l(.241,.458,.11*p),l(.259,.713,.14*p),l(.257,.904,.121*p),l(.262,.889,.045*p),l(.262,.843,.072*p)])}t(hi,.015,[l(.251,.447,0),l(.282,1.039,0)]),e(ia,...l(.29,1.054,0),.018)}n(hi,[[0,.309],[.071,.309],[.071,.364],[.039,.377],[.039,.669],[.141,.72],[0,.72]],0,0,0);for(let c=0;c<4;c++){let h=c*fi/2+.49;t(hi,.023,[[.316,.042],[.248,.03],[.06,.315],[.102,.569],[.294,.719]].map(([u,f])=>[u*Math.cos(h),f,u*Math.sin(h)])),e(hi,.316*Math.cos(h),.041,.316*Math.sin(h),.041)}n(hi,[[0,.714],[.47,.714],[.474,.739],[0,.739]],0,0,0),n(s,[[0,.739],[.472,.74],[.472,.78],[.462,.792],[0,.792]],0,0,0),i(ia,new jt(.46,.008,5,48).rotateX(fi/2),0,.79,0);for(let[c,h]of[[-.294,-.096],[.279,.079]])n(Ns,[[0,.793],[.091,.798],[.11,.81],[.095,.817],[0,.802]],c,0,h),n(Ns,[[0,.808],[.044,.808],[.061,.89],[.051,.891],[.04,.823],[0,.823]],c,0,h),e(4201490,c,.881,h,.055,.008,.055),t(Ns,.009,[[c+.048,.86,h],[c+.084,.868,h],[c+.087,.838,h],[c+.054,.827,h]],7);let r=2507896,o=-.091,a=-.056;n(Ns,[[0,.793],[.086,.794],[.098,.831],[.114,.909],[.092,.967],[.082,.999],[.096,1.03],[0,1.03]],o,0,a),t(r,.014,[[o+.084,1.01,a],[o+.14,1.017,a],[o+.154,.96,a],[o+.101,.903,a]]);for(let c of[.826,1.021])i(r,new jt(.093,.009,5,18).rotateX(fi/2),o,c,a);for(let c=0;c<8;c++){let h=c*fi/4,u=Math.cos(h),f=Math.sin(h);e(Rc,o+u*.104,.91,a+f*.104,.031,.044,.031);let d=o+.122*u,l=a+.113*f,p=1.105+.022*Math.cos(3*h);t(na,.006,[[o,1.028,a],[o+.061*u,1.084,a+f*.061],[d,p,l]],5);for(let b=0;b<5;b++){let m=b*fi*2/5;e(Rc,d+.029*Math.sin(m),p+.024*Math.cos(m),l,.021,.02,.013)}e(mf,d,p,l,.019)}e(na,o,1.082,a,.098,.056,.093);for(let c of[-1,1])e(Rc,o+c*.035,1.141,a,.035,.036,.036)}function qy({add:n,curve:t,bead:e,turn:i},s){let r=s([50,22,697,483]),o=s([608,204,19,23]),a=s([153,210,43,26]),c=s([263,357,38,30]),h=s([332,355,21,28]),u=s([279,472,29,7]),f=s([384,164,18,31]),d=s([319,51,35,12]),l=s([628,94,17,16]),p=s([156,127,27,26]);function b(v,w,M,S,g=r){for(let A of[1,-1]){let C=new ie(1,1,14,S.length-1),{position:R,uv:N}=C.attributes;for(let O=0;O<S.length;O++){let[F,V,B,X]=S[O];for(let rt=0;rt<=14;rt++){let ft=O*15+rt,ct=fi*(rt/14-.5),it=(V+B)/2+A*(B-V)*.5*Math.sin(ct);R.setXYZ(ft,v+(M-it)*.00308,(461-F)*.00308,w-A*X*.00308*Math.cos(ct));let St=(V+B)/2+A*(B-V)*.5*(.14*Math.sin(ct)+.86*ct*2/fi);N.setXY(ft,St/697,1-F/483)}}C.computeVertexNormals(),n(A===1?r:g,C)}}let m=.818,x=-.818;b(m,0,115,[[124,119,121,1],[139,86,154,31],[172,80,166,43],[218,75,194,68],[273,82,194,72],[301,89,173,61],[311,110,164,38]]),b(m,-.023,115,[[76,135,145,6],[82,113,154,27],[96,92,174,42],[116,83,178,45],[123,83,189,45],[131,82,177,43],[144,83,182,41],[162,99,178,33],[176,128,164,21],[187,145,146,1]]),e(p,m+.088,1.015,-.012,.068,.081,.083);for(let v of[-1,1])t(16377284,.009,[[m+.131,.981,v*.05],[m+.159,1.039,v*.023],[m+.124,1.079,v*.042]]);e(16772025,m-.045,.974,-.152,.015),t(a,.073,[[m,.831,-.088],[m-.035,.688,-.177],[m-.185,.589,-.142]]),t(o,.047,[[m-.172,.59,-.149],[m-.247,.559,-.137]]),e(ni,m-.287,.541,-.126,.068,.039,.039);for(let v=0;v<4;v++)e(ni,m-.322,.534-v*.011,-.106-v*.014,.044,.011,.011);e(c,m-.112,.507,0,.278,.116,.19),e(c,m-.276,.407,0,.156,.151,.181),i(c,[[.169,.187],[.177,.199],[.166,.311],[.155,.458],[.089,.494]],m-.271,0,0);for(let v of[-1,1]){e(a,m-.007,.71,v*.124,.111,.131,.048);for(let w=0;w<7;w++)e(12068891,m+.097-.039*w,.55+w*.011,v*.181,.012,.041,.011);t(ni,.051,[[m-.273,.342,.098*v],[m-.258,.137,v*.108],[m-.27,.071,v*.105]]),e(u,m-.318,.049,v*.114,.118,.047,.066),e(Cc,m-.26,.024,v*.12,.046,.027,.056),e(ia,m-.37,.084,v*.114,.019,.013,.023)}b(x,0,559,[[123,542,578,22],[147,532,602,36],[165,523,615,57],[197,508,615,61],[234,489,597,71],[278,495,591,65],[308,510,599,54]]),b(x,.018,559,[[78,555,580,25],[91,537,593,36],[108,523,602,43],[116,511,603,42],[122,521,607,41],[136,516,601,39],[149,524,580,36],[159,531,563,29]]);for(let[v,w,M,S]of[[l,.199,.026,0],[hi,.142,.053,.039],[l,.137,.061,.091]])n(v,new Wt(w,w,M,25).rotateZ(.422),x-.004-S*.41,1.126+S*.914,.014);e(o,x+.035,.812,-.111,.067,.088,.062),t(o,.066,[[x+.009,.868,-.109],[x+.095,.667,-.146],[x+.193,.694,-.108]]),t(ni,.047,[[x+.184,.699,-.111],[x+.15,.854,-.065],[x+.103,.943,-.04]]),e(o,x+.191,.694,-.109,.066),e(ni,x+.109,.952,-.054,.041,.063,.039);for(let v=0;v<3;v++)e(ni,x+.127-v*.014,.975-v*.011,-.079,.015,.037,.014);for(let v of[-1,1]){t(hi,.019,[[x-.127,.53,v*.091],[x-.159,.775,v*.081],[x-.117,.916,v*.078],[x-.042,.951,v*.081]]),t(h,.105,[[x,.498,v*.088],[x+.267,.487,v*.106],[x+.297,.36,v*.111],[x+.28,.114,v*.111]]),n(8999461,new Wt(.111,.116,.039,14),x+.283,.138,v*.111),e(u,x+.335,.056,v*.111,.144,.059,.068),e(3481880,x+.335,.019,v*.111,.139,.017,.068);for(let w=0;w<3;w++)e(11826493,x+.384-w*.021,.108,v*.111,.005,.006,.032)}let y=.081,_=.809;b(y,_,305,[[95,298,311,7],[106,262,340,49],[125,235,360,63],[161,225,369,71],[175,229,367,63],[198,249,337,49]],f),e(f,y,.715,_,.204,.229,.149),t(4860702,.012,[[y+.174,.706,_+.087],[y,.68,_+.157],[y-.174,.706,_+.087]]);for(let v of[-.09,0,.09])e(9917743,y+v,.682,_+.151,.029,.017,.009);b(y,_-.047,305,[[30,296,308,9],[41,273,327,34],[59,256,333,41],[84,253,340,43],[102,267,340,41],[118,280,330,32],[136,292,317,19]],d),e(p,y+.014,1.152,_+.026,.128,.102,.093);for(let v of[-1,1])e(ni,y+.113*v,1.145,_-.014,.027,.044,.021),e(o,y+.162*v,.969,_-.011,.079,.084,.083),e(16309185,y+.126*v,1.181,_-.003,.024,.055,.037);e(d,y+.025,1.275,_-.044,.168,.079,.171),e(d,y+.002,1.259,_-.129,.158,.033,.132);for(let v of[-1,1])t(h,.099,[[y+.104*v,.496,_],[y+.135*v,.494,_-.223],[y+.13*v,.101,_-.311]]),n(8999461,new Wt(.101,.104,.044,14),y+.131*v,.137,_-.304),e(u,y+.142*v,.056,_-.36,.071,.057,.132);t(o,.075,[[y+.163,1.019,_-.041],[y+.247,.807,_-.093],[y+.149,.821,_-.224]]),e(o,y+.15,.821,_-.224,.071),t(ni,.04,[[y+.147,.825,_-.219],[y+.061,.858,_-.291]]),e(ni,y+.057,.854,_-.303,.048,.053,.044);for(let v=0;v<4;v++)e(ni,y+.043,.879-.014*v,_-.349,.042,.012,.013);i(Ns,[[0,.817],[.048,.817],[.068,.903],[.057,.906],[.048,.829],[0,.828]],y-.017,0,_-.322),e(4201490,y-.017,.898,_-.322,.055,.008,.055),t(Ns,.009,[[y+.033,.884,_-.322],[y+.071,.895,_-.322],[y+.079,.849,_-.322],[y+.035,.838,_-.322]],7),t(o,.072,[[y-.149,1.013,_],[y-.226,.943,_-.011],[y-.318,.967,_-.057]]),e(o,y-.302,.966,_-.058,.071),t(ni,.047,[[y-.301,.957,_-.053],[y-.33,1.099,_-.08]]),e(ni,y-.336,1.113,_-.081,.055,.073,.033);for(let v=0;v<4;v++){let w=v*.02,M=[y-.319-w*1.37,1.237-.013*Math.abs(v-1),_-.076];t(ni,.012,[[y-.306-w,1.151,_-.081],M],3),e(ni,...M,.012)}t(ni,.016,[[y-.298,1.118,_-.087],[y-.272,1.188,_-.091]],4)}function T1(n){Xy(n);let{paint:t,map:e,model:i,contact:s}=n,r=t(e("stone",[631,4,619,618]),16769212),o=23.813,a=6.361;s(o,a,3.123,2.179,0);let c=i(o,0,a,"cafe",h=>{Yy(h,r),qy(h,u=>t(e("fiera",u)))});for(let h of c)h.userData.figure=!0,h.material.vertexColors&&(h.material=n.own(h.material.clone()))}var Hn=Math.PI,Qs=16768940,Zy=15248485,oo=11487524,Jy=14127139,$y=2311239;function Vi(n,t,e,i,s){let r=new ie(n,t,6,5),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)/n,h=o.getY(a)/t;o.setZ(a,e*(1-4*c*c-2*h*h))}return r.computeVertexNormals(),r.rotateX(s).rotateY(i)}function A1({model:n,paint:t,contact:e,map:i,part:s,intact:r,sprigs:o}){let a=[t(i("lemon",[701,367,133,117])),t(i("lemon",[1191,308,185,150]))],c=[2,0,3].map(l=>t(o[l],16777215,!0)),h=t(i("orchard",[297,348,61,93])),u=new Map;function f(l,p,b,m=1,x=1.86){let y=m===1,_=m===2,v=x/(y?2.08:.894),w=e(l,p,v*1.54,v*1.24,b),M,S=m;if(u.has(S)){M=[];for(let{geometry:g,material:T}of u.get(S)){let A=s(g,T,l,b,p,v,v,v);A.castShadow=A.receiveShadow=!0,A.rotation.y=l*2.276,M.push(A)}}else{M=n(l,b,p,"",({turn:g,curve:T,bead:A,add:C})=>{g(a[+_],[[.149,0],[.19,.02],[.19,.067],[.274,.18],[.292,.29],[.262,.385],[.214,.43],[.231,.47],[.233,.49],[.199,.49],[.19,.444]],0,0,0),g(_?2642834:oo,[[.232,.458],[.236,.478],[.233,.498],[.185,.498],[.184,.445]],0,0,0),g(5846305,[[.195,.448],[0,.448]],0,0,0),g(_?Jy:15899221,[[.236,.479],[.236,.487]],0,0,0);for(let[R,N]of[[.193,.059],[.269,.381],[.218,.426]])C(_?1398147:12148528,new jt(R,.009,5,28).rotateX(Hn/2),0,N,0);if(y){T(h,.052,[[0,.43,0],[.035,.76,.007],[-.015,.96,.02],[.072,1.37,.02]]);for(let R=0;R<5;R++){let N=2*Hn*R/5,O=Math.sin(N),F=Math.cos(N);T(h,.027,[[0,.85+R*.043,.01],[O*.21,1.13,F*.21],[O*.44,1.46,F*.44]]),C(c[1],Vi(1.15,.94,.215,N,-.14),O*.29,1.54+.047*Math.cos(R*3),F*.29);let V=O*.548,B=F*.548,X=1.377+.09*Math.sin(7*R);A(16163593,V,X,B,.078,.109,.078),A(16762904,V,X-.109,B,.018),C(c[1],Vi(.38,.215,.075,N,-.43),O*.112,.51,F*.112)}C(c[1],Vi(1.37,.98,.216,0,-1.24),0,1.823,0)}else{for(let R=0;R<4;R++){let N=Hn*R/2+.317;C(c[m],Vi(.86,.434,.167,N,-.17),.138*Math.sin(N),.612+.035*(R%2),.138*Math.cos(N))}C(c[m],Vi(.74,.52,.15,.13,-1.19),0,.704,0)}}),u.set(S,M.map(g=>({geometry:g.geometry,material:g.material})));for(let g of M)g.scale.setScalar(v),g.rotation.y=l*2.276}r(M,l,b+x,p,v*(y?.79:.51),w)}function d(l,p,b,m,x=4){let y=t(x===3?o[3]:x===4?o[1]:bushes[x],16777215,!0),_=b<1;n(l,p,b,"",({add:v})=>{let w=_?.18:.081;v(y,Vi(m,m,w,_?0:Hn,.023),0,.5*m,0),v(y,Vi(.67*m,.83*m,w*.614,_?.24:Hn/2,-.083),.097*m,.553*m,_?.126:.036)})}return{pot:f,vine:d}}function E1({model:n,paint:t,map:e,sprigs:i},s){let r=t(e("stone",[4,632,618,618]),16112311),o=t(e("stone",[700,58,449,135])),a=t(e("stone",[0,0,626,626]),13934456),c=t(i[1],16777215,!0),h=e("cypress-near"),u=[16777215,14084568,12902111].map(l=>t(h,l,!0)),f=[[103,292,295,559],[545,212,429,630],[1060,323,377,528]].map(l=>t(e("shutters",l))),d=[16770442,16769228,16037270,16764558].map(l=>t(e("stone",[5,637,511,531]),l));n(0,0,0,"",({box:l,add:p,bead:b,panel:m,curve:x})=>{function y(_,v,w,M,S,g){let T=v-_,A=Math.ceil(T/3.8);for(let C=0;C<A;C++){let R=_+T*(C+.5)/A;l(r,R,(M+S)/2,w-g/2,T/A,M-S,g),l(o,R,M-.048,w-g/2,T/A,.104,g+.036)}}y(-5.22,5.81,-.052,4.86,-1.65,4.7),y(5.81,10,-.052,5.39,-1.65,4.7),y(10,19.45,-.052,s-.04,-.08,6.89),y(19.45,22,-.052,s-.04,-.08,5.31),y(22,25.46,-.054,5.55,-.06,4.73),y(25.46,28.28,-.054,7.07,-.06,5.34),y(28.28,42,-.054,10.53,-.06,5.36),y(42,63,-.055,6.21,-9.3,4.75);for(let[_,v,w]of[[-6,6,-1.6],[10,42,0],[46,48.98,1.6],[56.22,63,1.6]])y(_,v,7.99,w-.05,-11,8);for(let[_,v]of[[8,-1.61],[44,-.01]])l(r,_,v-5.5,3.9,4,11,8);l(r,-6.09,.8,3.97,1.85,5.14,8.12);for(let _ of[-5.22,-6.65])l(Qs,_,3.401,4.01,.342,.189,8.39),l(oo,_,3.509,4.01,.416,.105,8.45);for(let _=0;_<31;_++){let v=new Wt(.153,.153,2.2,10,1,!0).rotateZ(Hn/2);p([10894117,11947561,13722673][_%3],v,-6.04,3.58,-.064+.273*_)}for(let _ of[.11,7.9]){for(let v=0;v<10;v++)l(o,-5.099,-1.368+.494*v,_,.22,.485,.303);l(Qs,-5.045,3.19,_,.39,.22,.41),b(Zy,-5.05,3.51,_,.177),p(c,Vi(1.72,2.11,.29,Hn/2,0),-4.876,2.52,_)}for(let _=0;_<7;_++)p(c,Vi(1.67,1.194,.172,Hn/2,.09),-4.993,3.206+.19*Math.cos(_),1+_);for(let[_,v,w]of[[-5.22,5.8,4.89],[5.8,10,5.43],[22,25.46,5.6],[25.46,28.28,7.1],[28.28,42,10.57],[42,63,6.25]]){l(Qs,(_+v)/2,w,.041,v-_,.086,.357),l(oo,(_+v)/2,w+.077,.047,v-_,.065,.36);for(let M=_+.13;M<v;M+=.279)p([12077355,14054722,12145958][Math.floor(17*M+100)%3],new Wt(.135,.139,.48,8).rotateX(Hn/2),M,w+.131,.017)}for(let[_,v,w,M]of[[25.45,7.08,5.34,2],[28.27,10.54,5.36,3]]){l(o,_-.046,v-.124,-w/2,.224,.215,w+.19),l(oo,_-.1,v+.014,-w/2,.225,.087,w+.28);for(let S=0;S<M;S++){let g=-1.13-S*1.54,T=v-1.64;m(f[(S+M)%3],_-.069,T+.52,g,.8,1.14,-Hn/2),l(Qs,_-.118,T-.057,g,.266,.102,.932),l($y,_-.171,T+.018,g,.208,.132,.757),p(c,Vi(.912,.661,.059,-Hn/2,-.057),_-.25,T-.059,g)}x(10575411,.036,[[_-.2,v,-.45],[_-.11,v-.36,-.45],[_-.11,4.9,-.45]]);for(let S=0;S<4;S++)p(c,Vi(1.31,1.071,.108,-Hn/2,.01),_-.18,v-.342+.15*Math.sin(S),-.375-1.08*S);l(o,_+.792,v+.242,-1.723,.48,.744,.418),l(oo,_+.792,v+.65,-1.723,.644,.115,.533)}for(let _=0;_<11;_++){let v=64-7.37*_,w=14.6+2.09*Math.sin(v),M=-4.91+1.26*Math.cos(2*v),S=1.91+.22*Math.sin(_),g=d[_%4],T=-8.39+.22*Math.sin(_);l(g,v,(M-.12+T)/2,w,S*2,M-.12-T,3.66),l(r,v+.7,T-.81,w,S*2+2.31,1.66,4.42),l(Qs,v+.7,T-.02,w,S*2+2.46,.115,4.49);for(let A=0;A<14;A++){let C=2*Hn*A/14,R=new Va(1);R.scale(.97,.45+.25*Math.sin(3.7*A),.821).rotateY(A+_),p([14588261,15844254,12222555,15183996][(_+A)%4],R,v+.73+3.11*Math.cos(C),-8.86+.122*Math.cos(A),w+2.25*Math.sin(C))}for(let A of[-1,1])l(a,v+A*S*.519,M+.077,w,S*1.11,.166,4,-A*.365),l(Qs,v+A*S*.519,M-.035,w-1.979,S*1.11,.121,.142,-A*.365);l(oo,v,M+.504,w,.162,.129,4.07),l(Qs,v,M-.283,w,S*2+.16,.145,3.8),l(g,v+.91,M+.521,w+.61,.488,1.29,.477),l(oo,v+.91,M+1.194,w+.61,.643,.133,.617);for(let A=0;A<3;A++){let C=M-1.337-A*2.055,R=_%2?3:2;if(C-.82<T)break;for(let N=0;N<R;N++){let O=v+(N-(R-1)/2)*(R===3?1.194:1.714);m(f[(N+_+A)%3],O,C,w-1.837,.944,1.434,Hn),l(Qs,O,C-.771,w-1.889,1.045,.115,.259),(N+_+A)%3===1&&p(c,Vi(1.187,.738,.091,Hn,0),O,C-.765,w-2.033)}for(let N of[-1,1])m(f[(_+A)%3],v+N*(S+.017),C,w,1.036,1.434,N*Hn/2),l(Qs,v+N*S,C-.768,w,.397,.134,1.126)}for(let A=0;A<3;A++){let C=v+S+.427*A+.49,R=M+1.53+.778*Math.sin(_+A*3),N=w-.96+.731*A,O=R-1.9-T;l(6507308,C,T+O/2,N,.132,O,.137);let F=Math.min(2.12,(R-T)*.47);for(let V of[0,Hn/2]){let B=new ie(F,F*2).rotateY(V);p(u[(_+A)%u.length],B,C,R-F,N)}}}},!1)}var ao=2178112,Md=7552810,sa=13333794,Pc=16764519,Ic=Math.PI;function Sd({model:n},t,e,i,s){n(t,e,0,s,({box:o,add:a,bead:c})=>{o(Md,0,0,.066,.349,.467,.145),o(ao,0,0,.14,.284,.395,.047);for(let h of[-1,1])for(let u of[-1,1])c(Pc,.102*h,.158*u,.162,.019);a(sa,new Wt(.111,.111,i-.107,24).rotateX(Ic/2),0,0,(i+.153)/2);for(let h=0;h<6;h++)a(10774325,new jt(.122,.021,6,18),0,0,.187+h*.038)});let r=n(t,e,i,s,({box:o,add:a,bead:c})=>{for(let[h,u]of[[.293,.039],[.224,.015]])a(sa,new jt(h,u,8,36));a(Pc,new jt(.298,.01,6,36),0,0,.035);for(let h=0;h<8;h++){let u=h*Ic/4,f=Math.cos(u),d=Math.sin(u);o(sa,f*.165,d*.165,0,.301,.037,.053,u),c(Pc,f*.292,d*.292,0,.041)}c(ao,0,0,0,.086),c(Pc,0,0,.068,.052),a(ao,new Wt(.023,.023,.18,10).rotateX(Ic/2),.29,0,.103),a(Md,new Wt(.042,.039,.133,12).rotateX(Ic/2),.29,0,.161),c(sa,.29,0,.23,.043,.043,.02)});return o=>{for(let a of r)a.rotation.z=o}}function C1({model:n}){n(0,0,0,"",({curve:t,box:e,bead:i,add:s})=>{e(ao,54.743,6.079,1.92,12.592,.078,.094);for(let r of[48.6,53.8,56.2,58.6,61])e(ao,r,6.079,.957,.065,.086,1.929),s(sa,new jt(.085,.023,6,20),r,6.018,1.92),i(Pc,r,6.017,1.92,.031);t(Md,.013,[[48.6,2.25,.318],[48.6,5.974,.319],[48.6,6.105,1.89],[53.8,6.086,1.929]]);for(let r of[42.67,51.98,62.118])e(ao,r,6.146,1.7,.066,.072,3.44),i(sa,r,6.158,3.43,.084);for(let[r,o]of[[42.67,51.98],[51.98,62.118]]){let a=c=>[r+c*(o-r),6.144-2.52*c*(1-c),3.43];t(ao,.017,[0,.25,.5,.75,1].map(a),24);for(let c=1;c<15;c++){let[h,u,f]=a(c/15);s([11217204,16757538,1811366][c%3],new Zn(.225,.449,3).rotateZ(Ic).scale(1,1,.147),h,u-.207,f)}}})}function R1({group:n,own:t,map:e,contact:i,touch:s},r,o,a){let c=new Xe;c.position.set(r,o,a),n.add(c),i(r,a,2.06,1.46,o);let h=e("supper",[693,450,58,30]),u=e("supper",[506,498,111,23]),f=new Map;function d(it,St=null){return f.has(it)||f.set(it,t(new _i({color:it,map:St}))),f.get(it)}let l=d(16764575,h),p=d(16772260,u),b=d(15244368),m=d(16775145),x=d(16771785),y=d(2840454),_=t(new zn({color:13167615,transparent:!0,opacity:.49,depthWrite:!1,shininess:89,side:Le})),v=t(new je({color:16775639}));function w(it,St,ee=0,zt=0,tt=0){let yt=new Qe(t(it),St);return yt.position.set(ee,zt,tt),yt.castShadow=St!==_&&St!==v,yt.receiveShadow=!0,yt.userData.id="table",s.push(yt),c.add(yt),yt}function M(it,St,ee=0,zt=0,tt=0){return w(new Bn(St.map(([yt,pt])=>new Tt(yt,pt)),32),it,ee,zt,tt)}function S(it,St,ee){let zt=new oi(ee.map(tt=>new G(...tt)));return w(new ai(zt,10,St,7),it)}function g(it,St,ee,zt,tt,yt){w(new jt(St,ee,5,32),it,zt,tt,yt).rotation.x=Math.PI/2}M(l,[[.09,.04],[.09,.16],[.07,.21],[.11,.32],[.06,.49],[.09,.55],[.07,.59],[.1,.62],[.08,.72],[.23,.77],[.595,.77],[.626,.79],[.626,.84],[.6,.855],[0,.855]]),g(b,.62,.009,0,.845,0);for(let it=0;it<4;it++){let St=Math.PI*(.25+it/2);S(l,.043,[[0,.16,0],[.18*Math.sin(St),.13,.18*Math.cos(St)],[.346*Math.sin(St),.04,.346*Math.cos(St)]])}let T=w(new Wt(.635,.64,.018,80),x,0,.858,0),A=e("supper",[1335,427,145,125]);A.wrapS=Ri;let C=t(new _i({map:A,side:Le})),R=new ie(1,1,192,8),{position:N,uv:O}=R.attributes;for(let it=0;it<N.count;it++){let St=O.getX(it),ee=1-O.getY(it),zt=St*Math.PI*2,tt=Math.cos(zt*8),yt=.632+ee*(.092+.024*Math.cos(zt*24)+.018*tt);N.setXYZ(it,yt*Math.sin(zt),.866-ee*(.346+.05*tt),yt*Math.cos(zt)),O.setXY(it,St*8+.5,1-ee*(.846+.112*tt))}R.computeVertexNormals();let F=w(R,C);for(let it of[-1,1]){let St=it*.891;i(r+St,a,.92,.89,o);let ee=w(new Wt(.26,.249,.068,24),p,St,.47,0);ee.scale.z=1.03,g(l,.25,.024,St,.429,0);for(let yt of[-1,1]){for(let pt of[-1,1]){let qt=St+pt*it*.165,re=[[qt+it*pt*.038,.014,.192*yt],[qt,.29,.168*yt],[qt,.478,.168*yt]];pt===1&&re.push([qt+.047*it,.89,.204*yt],[qt+.09*it,1.18,.22*yt]),S(l,.026,re)}S(l,.015,[[St+it*.164,.208,yt*.17],[St-it*.164,.208,yt*.17]])}for(let yt of[.806,.94,1.109]){let pt=St+it*(.17+(yt-.45)*.119);S(l,yt>1?.049:.029,[[pt,yt,-.2],[pt+.025*it,yt+.034,0],[pt,yt,.2]])}M(m,[[0,0],[.112,0],[.17,.029],[.165,.04],[.127,.022],[0,.022]],it*.403,.869),g(b,.147,.005,it*.403,.904,0);let zt=it*.255,tt=it*.227;M(_,[[0,0],[.061,0],[.058,.011],[.011,.023],[.009,.112],[.057,.129],[.078,.192],[.067,.265]],zt,.869,tt),g(v,.067,.005,zt,1.134,tt),g(m,.055,.006,zt,.877,tt),w(new Wt(.006,.008,.106,7),v,zt,.937,tt)}M(x,[[.074,.869],[.106,.926],[.112,.981],[.065,1.058],[.084,1.107],[0,1.107]]);for(let it of[.908,1.066,1.093])g(y,it<1?.099:.076,.009,0,it,0);S(b,.014,[[.078,1.06,0],[.16,1.068,0],[.162,.988,0],[.097,.947,0]]);let V=e("supper",[663,215,133,101]),B=t(new je({map:V,alphaTest:.46,side:Le}));for(let it of[0,Math.PI/2]){let St=w(new ie(.415,.315),B,0,1.233,0);St.rotation.y=it}let X=t(new zn({color:8624550,shininess:70,specular:16777215})),rt=w(new Ue(1,20,10),X,.35,.916,-.011);rt.scale.set(.055,.013,.036);let ft=w(new jt(.04,.006,6,20),v,.35,.923,-.011);ft.rotation.x=Math.PI/2,ft.scale.x=1.31,ft.scale.y=.86;let ct=S(X,.011,[[.392,.912,-.011],[.463,.919,-.011],[.523,.923,-.011]]);return(it,St)=>{T.visible=F.visible=it,rt.visible=ft.visible=ct.visible=St}}function P1({part:n,own:t,map:e,contact:i,touch:s}){let r=t(new zn({vertexColors:!0,specular:2628112,shininess:26})),o=new Map;function a(u,f=16777215,d=!1){let l=u.uuid+":"+f+":"+d;return o.has(l)||o.set(l,t(new _i({map:u,color:f,side:d?Le:mi,alphaTest:d?.46:0}))),o.get(l)}function c(u,f,d,l,p,b=!0){let m=new Map;function x(g,T,A=0,C=0,R=0){let N=T.index?T.toNonIndexed():T;if(N.translate(A,C,R),typeof g=="number"){let O=new Kt(g),F=N.attributes.position.count,V=new gn(new Float32Array(F*3),3);for(let B=0;B<F;B++)V.setXYZ(B,O.r,O.g,O.b);N.setAttribute("color",V),g=r}return m.has(g)||m.set(g,[]),m.get(g).push(N),N}function y(g,T,A,C,R,N,O,F=0,V=0){return x(g,new we(R,N,O).rotateZ(F).rotateX(V),T,A,C)}function _(g,T,A,C,R,N,O=0){return x(g,new ie(R,N).rotateY(O),T,A,C)}function v(g,T,A,C,R,N=R,O=R){return x(g,new Ue(1,12,8).scale(R,N,O),T,A,C)}function w(g,T,A,C=14){let R=new oi(A.map(N=>new G(...N)));return x(g,new ai(R,C,T,7))}function M(g,T,A,C,R,N=Math.PI*2){let O=T.map(([F,V])=>new Tt(F,V));return x(g,new Bn(O,32,-N/2,N),A,C,R)}p({add:x,box:y,panel:_,bead:v,curve:w,turn:M});let S=[];for(let[g,T]of m){let A=n(Kn(T),g,u,f,d,1,1);A.castShadow=b&&!g.transparent,A.receiveShadow=!g.transparent,l&&(A.userData.id=l,s.push(A)),S.push(A)}return S}function h(u,f,d,l,p,b){for(let m of u)m.material=t(m.material.clone()),m.userData.cut=m.material.alphaTest,m.userData.figure=!0;u[0].userData.whole={parts:u,cx:f,cy:d,cz:l,radius:p,shade:b}}return{model:c,paint:a,map:e,contact:i,own:t,part:n,intact:h}}function I1(n,t){let e=new Set;n.traverse(({material:i})=>{if(!i||i.map||e.has(i)||!(i.isMeshLambertMaterial||i.isMeshPhongMaterial))return;e.add(i);let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-gouache",i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.pigment={value:t},o.vertexShader=`varying vec2 strokeUV;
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
      `)}})}function L1({own:n,part:t,model:e},i){let s=77;function r(){return(s=s*16807%2147483647)/2147483647}let o=document.createElement("canvas");o.width=o.height=768;let a=o.getContext("2d");a.fillStyle="#fff";for(let u=0;u<135;u++){let f=r()*6.28,d=Math.sqrt(r())*303,l=384+d*Math.cos(f),p=384+d*Math.sin(f);for(let b=0;b<36;b++){let m=r()*6.28,x=r()*75;a.globalAlpha=.36+.57*r(),a.beginPath(),a.ellipse(l+Math.cos(m)*x,p+Math.sin(m)*x,6+r()*16,3+r()*7,m,0,6.29),a.fill()}}let c=n(new je({map:n(new Fn(o)),transparent:!0,opacity:.43,color:2170189,depthWrite:!1})),h=n(new ie().rotateX(-Math.PI/2));for(let[u,f,d,l,p]of i){let b=t(h,c,u,f+.008,d,l,1,p);b.rotation.y=r()*.48-.24,b.userData.figure=!0}return e(0,0,0,"",({add:u})=>{for(let[f,d,l,p,b]of i){let m=f,x=l;for(let y=0;y<90;y++){y%6===0&&(m=f+p*(r()-.48),x=l+b*(r()-.5));let _=.12+.073*(y%6),v=m+_*(r()-.5)*2.5,w=x+_*(r()-.5)*1.4;if(w>7.67||w<.08||v<-5||v>62.73||v>5.94&&v<10.03||v>41.95&&v<46.09||v>48.96&&v<56.28)continue;let M=new _n(1,7).rotateX(-Math.PI/2);M.attributes.position.setY(0,-.008),M.scale(.025+.022*r(),1,.033+.028*r()).rotateZ(.19*r()).rotateY(r()*6.28),u([16453493,14551617,16724358,16750530,13041757,16759589,16773075][Math.floor(r()*7)],M,v,d+.014,w)}}},!1),u=>{c.opacity=.44-.32*u}}var D1={rehearsal:{bars:[[.34,.6],[4.04,.6],[8.64,.57],[12.09,.57],[16.39,.63],[20.09,.63]],strums:[.34,1.258,2.14,3.034,4.04,4.958,5.84,6.734,8.64,9.512,10.35,11.199,12.09,12.962,13.8,14.649,20.09,21.054,21.98,22.919],clarinet:[[.34,.522,69],[.94,.522,67],[1.54,.522,70],[2.14,.912,65],[12.09,.248,67],[12.375,.496,70],[12.945,.496,67],[13.515,1.083,65],[16.39,.134,69],[16.544,.414,70],[17.02,.822,77],[17.965,.274,76],[18.28,.548,74],[18.91,.274,69],[19.225,.239,70]],keys:[[.94,.312,58],[1.54,.312,58],[2.74,.312,58],[4.04,.134,64],[4.194,.388,65],[4.64,.522,67],[5.24,.522,72],[5.84,.522,70],[6.44,.456,67],[12.66,.296,67],[13.23,.296,67],[14.37,.296,67],[20.09,.548,67],[20.72,.822,72],[21.665,.274,70],[21.98,.548,69],[22.61,.479,67]]},concert:{bars:[[.34,.524],[2.96,.5246],[5.583,.5228],[8.197,.5259],[10.826,.5215],[13.434,.5271],[16.069,.5203],[18.671,.5283],[21.312,.5191],[23.908,.5295],[26.555,.5179],[29.145,.5306],[32.658,.5168],[35.242,.5317],[37.901,.57],[40.751,.75]],strums:[.34,1.142,1.912,2.693,2.96,3.763,4.534,5.316,5.583,6.383,7.151,7.93,8.197,9.001,9.774,10.558,10.826,11.624,12.391,13.168,13.434,14.24,15.015,15.8,16.069,16.865,17.63,18.405,18.671,19.479,20.256,21.043,21.312,22.107,22.87,23.643,23.908,24.718,25.496,26.285,26.555,27.348,28.109,28.881,29.145,29.957,30.737,31.527,32.658,33.449,34.209,34.979,35.242,36.056,36.837,37.63,37.901,38.773,39.611,40.46,40.751],clarinet:[[.34,.134,64],[.494,.322,65],[.864,.684,72],[1.65,.228,70],[1.912,.456,69],[2.436,.398,65],[2.96,.685,67],[3.747,.228,68],[4.009,.456,72],[4.534,.797,65],[5.583,.134,64],[5.737,.321,65],[6.106,.455,72],[6.629,.455,71],[7.151,.455,69],[7.674,.227,64],[7.936,.199,65],[10.826,.134,69],[10.98,.32,70],[11.348,.681,77],[12.13,.227,76],[12.391,.454,74],[12.912,.227,69],[13.173,.198,70],[13.434,.459,67],[13.961,.688,72],[14.752,.229,70],[15.015,.459,69],[15.542,.401,67],[21.312,.903,69],[22.35,.452,67],[22.87,.789,64],[23.908,.134,72],[24.062,.327,71],[24.437,.691,64],[25.232,.23,62],[25.496,.461,63],[26.026,.402,67],[29.145,.134,64],[29.299,.328,65],[29.676,.462,67],[30.206,.462,72],[30.737,.462,70],[31.267,.403,67],[32.658,.134,64],[32.812,.316,65],[33.175,.674,72],[33.95,.674,69],[34.725,.393,65],[37.901,.134,64],[38.055,.362,65],[38.471,.744,72],[39.326,.248,70],[39.611,.248,69],[39.896,.65,67],[40.751,1.89,69]],keys:[[.864,.272,62],[1.388,.272,62],[2.436,.272,62],[3.485,.273,60],[4.009,.273,60],[5.058,.273,60],[6.106,.272,60],[6.629,.272,60],[7.674,.272,60],[8.197,.686,69],[8.986,.229,70],[9.249,.458,69],[9.774,.458,66],[10.3,.229,63],[10.563,.2,62],[11.348,.271,58],[11.869,.271,58],[12.912,.271,58],[13.961,.274,64],[14.488,.274,64],[15.542,.274,64],[16.069,.134,64],[16.223,.319,65],[16.59,.679,72],[17.37,.226,69],[17.63,.453,74],[18.15,.395,72],[18.671,.23,67],[18.935,.46,70],[19.463,.46,67],[19.992,1.004,65],[21.831,.27,60],[22.35,.27,60],[23.389,.27,60],[24.437,.275,60],[24.967,.275,60],[26.026,.275,60],[26.555,.451,69],[27.073,.451,67],[27.591,.451,70],[28.109,.787,65],[29.676,.276,61],[30.206,.276,61],[31.267,.276,61],[33.175,.269,62],[33.692,.269,62],[34.725,.269,62],[35.242,.463,74],[35.774,.463,71],[36.306,.463,72],[36.837,.463,67],[37.369,.404,65],[38.471,.296,62],[39.041,.296,62],[40.181,.296,62],[40.751,2.1,57]]}};var gf=2*Math.PI,Dr=n=>n<=0?0:n>=1?1:n*n*(3-2*n),xf=(n,t,e)=>Dr(1+n/t)*Dr(1-n/e);function jy(n,t,e){let i=D1[n?.name],s=n?.time,r=i?.bars.findLast(([u])=>s>=u-.15),o=r?(s-r[0])/r[1]:0,a=r?Dr(1+o*3)*Dr((5.25-o)*2):0,c=Math.sin(t*2.18+e*2.3)*.014+a*Math.sin(o*gf/5+e*.75)*.036,h=(1-Math.cos(o*gf-e*.47))*a;return{sway:c,nod:h,sec:s,track:i,beat:o,energy:a}}function Qy(n){return(t,e,i,s,r,o)=>{let a=document.createElement("canvas");a.width=i,a.height=s;let c=a.getContext("2d");return c.translate(-t,-e),c.save(),r&&c.clip(new Path2D(r),"evenodd"),c.drawImage(n,t,e,i,s,t,e,i,s),c.restore(),o?.(c),h=>h.drawImage(a,t,e)}}function tr(n,t,e,i){n.translate(t,e),n.rotate(i),n.translate(-t,-e)}function Lc(n,t,e){n.fillStyle=e,n.fill(new Path2D(t))}function tv(n,t){let e=n(176,395,310,337,"M176 395H444L450 461H486V654L323 679L298 732H176Z"),i=n(314,642,161,90,"M321 662Q386 671 417 647H475V732H321Z"),s="M374 168L384 161L407 174L500 180L612 330V395H511L490 305Q480 341 451 329L444 320Q397 363 342 365L321 372Q307 328 346 291L371 297Q424 290 433 272L442 252L453 245Z",r=n(160,32,445,410,"M160 32H610V450H160Z"+s,a=>{a.clip(new Path2D(s)),a.drawImage(t,275,299,48,69,307,288,74,86),a.drawImage(t,382,250,31,43,367,280,72,74),a.drawImage(t,375,237,38,71,397,239,65,78),a.drawImage(t,453,286,24,30,449,248,39,83)}),o=n(315,150,290,248,s);return(a,c,{sway:h,nod:u,sec:f,track:d})=>{a.save(),tr(a,331,685,-.053*u),i(a),a.restore(),e(a),a.translate(0,2+u*3.3),tr(a,348,415,h+.008*u),r(a);let l=0,p=0;if(d)for(let[b,m,x]of d.clarinet){let y=f-b;y<-.25||y>m+.32||(l=Math.max(l,Dr(1+y/.21)*Dr(1+(m-y)/.28)*(.066+(x-64)*.004)),p+=xf(y,.07,.16))}tr(a,380,168,.04-l-.026*Math.sin(c*2.61)-.026*p),o(a)}}function ev(n){let t=n(800,402,441,330,"M800 473L984 408L1149 402L1241 491V732H800Z"),e=n(825,4,280,210,"M825 4H1105V173L1039 181L998 179L971 192L926 200L921 181L825 163Z"),i="M916 294Q918 288 925 287L928 277Q937 278 941 266L956 263L964 258Q1021 281 1048 282Q1069 282 1080 288L1079 293Q1099 305 1085 316Q1086 323 1077 326L1071 331Q1065 340 1054 336L1025 315Q949 327 916 304Z",s=n(786,6,537,524,"M786 148L929 172L957 184L992 166L1020 153L1105 165L1140 95H1323V474L1151 419Q1085 459 1001 426L939 528L819 478H786Z"+i,o=>{o.clip(new Path2D("M915 295Q926 247 964 256Q1014 278 1044 279Q1065 279 1083 288Q1107 316 1060 343L1024 319Q933 335 915 302Z")),o.fillStyle="#b45d2b",o.fillRect(914,240,209,119);let a=o.createLinearGradient(955,255,947,293);a.addColorStop(0,"#9b411b"),a.addColorStop(1,"#ffc586"),o.fillStyle=a,o.fillRect(913,253,112,72),Lc(o,"M949 287L983 264L990 340L948 340Z","#6a3216");let c=o.createLinearGradient(986,264,1017,334);c.addColorStop(0,"#f4ae48"),c.addColorStop(.64,"#cd7622"),c.addColorStop(1,"#fda539"),o.fillStyle=c,o.fillRect(967,263,150,86);for(let[h,u]of[[30,"#914621"],[26,"#f4ae42"],[21,"#1b0b06"]])o.fillStyle=u,o.beginPath(),o.arc(1089,293,h,0,gf),o.fill();Lc(o,"M1007 305L1015 298L1058 351L1049 357Z","#592309"),o.lineWidth=1.45,o.strokeStyle="#ebc779";for(let h=0;h<5;h++)o.beginPath(),o.moveTo(1023+h*3.36,311+h*4.24),o.lineTo(1143+h*3.36,217+h*4.24),o.stroke()}),r=n(899,243,210,105,i);return(o,a,{sway:c,nod:h,sec:u,track:f})=>{t(o),o.translate(0,3+h*3),tr(o,1035,472,c-.007*h),s(o),o.save(),tr(o,1016,176,.038*Math.sin(2.85*a)+.029*h),e(o),o.restore();let d=.021*Math.sin(3.6*a);if(f)for(let l of f.strums){let p=u-l;p<-.22||p>.3||(d+=.205*xf(p-.089,.124,.205)-.166*xf(p+.063,.145,.116))}tr(o,940,290,d),o.shadowColor="#71220199",o.shadowBlur=8,o.shadowOffsetY=6,r(o)}}function nv(n,t){Lc(n,`M1808 367H${1902+t}L${1880+t} 408L${1847+t} 402L1810 387Z`,"#402312");for(let i=0;i<7;i++){let s=i/7,r=(i+1)/7,o=1840+(94+t)*s,a=1850+(42+t)*s,c=1840+(94+t)*r,h=1850+(42+t)*r,u=207+22*s*s,f=373+18*s,d=c-o,l=n.createLinearGradient(o,u,c,u-(a-o)*d/(f-u));l.addColorStop(0,"#481819"),l.addColorStop(.37,"#a04f24"),l.addColorStop(.48,"#ffe7a6"),l.addColorStop(.72,"#e3ae64"),l.addColorStop(1,"#722219"),Lc(n,`M${a-21} ${f+18}L${h-21} ${f+18}L${h+1} ${f}L${a-1} ${f-3}Z`,i%2?"#572813":"#733910"),Lc(n,`M${o-1} ${u}L${c+1} ${207+22*r*r}L${h+1} ${f+4}L${a-1} ${f}Z`,l),n.strokeStyle="#ffd494",n.lineWidth=2.2,n.beginPath(),n.moveTo(o,u),n.lineTo((o+c)/2,u+6),n.lineTo(c,207+22*r*r),n.moveTo((o+c)/2,u+6),n.lineTo((a+h)/2,f),n.stroke(),n.strokeStyle="#bb7935",n.beginPath(),n.moveTo((a+h)/2,f),n.lineTo((a+h)/2-20,f+13),n.stroke()}}function iv(n){let t=n(1580,360,343,372,"M1580 365H1817L1833 424H1923V732H1580Z"),e=n(1606,0,233,181,"M1606 0H1839V164L1761 174L1711 163H1606Z"),i="M1581 316Q1597 275 1617 286Q1654 305 1687 298L1729 273L1736 277L1734 284Q1757 288 1748 309L1740 329L1731 334L1688 328Q1594 347 1581 316Z",s=n(1568,0,308,403,"M1568 159L1718 154L1753 145L1839 168L1853 372L1814 391L1706 389L1680 365H1568Z"+i,a=>{a.clip(new Path2D("M1687 296L1728 270L1743 275L1757 291L1742 339L1687 331Z")),a.fillStyle="#26334c",a.fillRect(1687,275,53,60),a.fillStyle="#a53117",a.fillRect(1705,274,24,66),a.translate(1716,276),a.rotate(-.062);for(let c=0;c<5;c++)a.fillStyle="#ad6a2a",a.fillRect(-2,c*14-3,52,15),a.fillStyle="#ffe4b0",a.fillRect(-2,c*14-2,52,13),c!==2&&(a.fillStyle="#211411",a.fillRect(17,c*14+6,35,6))}),r=n(1570,250,209,111,i),o=n(1821,208,166,235,"M1931 222L1886 387L1835 397L1849 432H1985V213Z");return(a,c,{sway:h,nod:u,sec:f,track:d,beat:l,energy:p})=>{t(a),a.translate(0,11+u*2),tr(a,1750,383,h+.004*u);let b=0,m=0;if(d)for(let[y,_,v]of d.keys){let w=f-y;w<-.65||w>_+.82||(m=Math.max(m,Dr(1+w/.6)*Dr(1+(_-w)/.77)),b+=xf(w,.136,.27)*(.07+(v-61)*.016))}let x=3+Math.sin(c*2.7)*6+m*(20-39*Math.cos(l*gf/2.5)*p);nv(a,x),a.save(),a.translate(x,0),o(a),a.restore(),s(a),a.save(),tr(a,1740,163,.044*Math.cos(2.09*c)+.042*u),e(a),a.restore(),tr(a,1606,310,.05*Math.sin(c*2.8)-b),r(a)}}function _f(n,t){let e=[tv,ev,iv][t](Qy(n),n),i=document.createElement("canvas");i.width=716,i.height=732;let s=i.getContext("2d"),r=-1;function o(a,c){let h=Math.floor((c?.time??a)*18);return h===r?!1:(r=h,s.clearRect(0,0,716,732),s.save(),s.translate(-t*716,0),e(s,a,jy(c,a,t)),s.restore(),!0)}return{frame:i,pose:o}}var Wn=Math.PI,sv="bloom corte pavers calce lemon stone peachsky afterglow walkcat props shutters doorway details supper fiera bottega orchard cypress-near workshop porters concert bandmates parade shop wave atelier proof stamp card";async function bd(n){let t=sv.split(" ").concat(Wh,Yh);return Object.fromEntries(await Promise.all(t.map(async e=>[e,await n(e)])))}function N1(n,t){let e=new Ar({canvas:n,antialias:!0,alpha:!1});$r(e),e.shadowMap.enabled=!0,e.shadowMap.type=ts;let i=new $i,s=new ln(45,1672/941,.08,140);i.background=new Kt(16764554),i.fog=new Da(16768693,14,87);let r=new Ii(16772832,3.31);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-12,right:12,top:10,bottom:-10,far:80}),r.shadow.bias=-24e-5,r.shadow.normalBias=.012;let o=new Qi(12504063,16362897,1.56);i.add(r,o,r.target);let a=new Set,c=D=>(a.add(D),D);function h(D,st){let j=t[D];if(st){let[Zt,Jt,$t,he]=st,Yt=document.createElement("canvas");Yt.width=$t,Yt.height=he,Yt.getContext("2d").drawImage(j,Zt,Jt,$t,he,0,0,$t,he),j=Yt}let wt=c(new In(j));return wt.colorSpace=$e,wt.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),wt.needsUpdate=!0,wt}function u(D,st,j,wt,Zt,Jt=i){let $t=new Qe(c(D),c(st));return $t.position.set(j,wt,Zt),Jt.add($t),$t}function f(D,st={}){return c(new je({map:D,...st}))}function d(D,st=16777215){return c(new _i({map:D,color:st}))}let l=new Map;function p(D){return l.has(D)||l.set(D,d(null,D)),l.get(D)}let b=Xh(u,h),m=b.material.uniforms.day.value,x=h("peachsky"),y=b.material.uniforms.port.value,_=h("afterglow"),v=c(new ie),w=c(new we),M=[],S=[],g=[],T={},A=[],C=new Map,R=i;function N(D){R=new Xe,i.add(R),T[D]=R}function O(D,st,j,wt,Zt,Jt,$t,he=1){let Yt=u(D,st,j,wt,Zt,R);return Yt.scale.set(Jt,$t,he),Yt}let F=new Map;function V(D,st,j){let wt=[D,st,j].join(":");if(!F.has(wt)){let Zt=w.clone(),{position:Jt,normal:$t,uv:he}=Zt.attributes;for(let Yt=0;Yt<Jt.count;Yt++){let le=$t.getX(Yt)?Jt.getZ(Yt)*j:Jt.getX(Yt)*D,Ce=$t.getY(Yt)?Jt.getZ(Yt)*j:Jt.getY(Yt)*st;he.setXY(Yt,le/1.63+.5,Ce/1.63+.5)}F.set(wt,Zt)}return F.get(wt)}function B(D,st,j,wt,Zt,Jt,$t,he=!0){let Yt=D===ct?V(Zt,Jt,$t):w,le=O(Yt,typeof D=="number"?p(D):D,st,j,wt,Zt,Jt,$t);return le.castShadow=he,le.receiveShadow=!0,le}function X(D,st){let j=D+":"+st;return C.has(j)||C.set(j,h(D,st)),C.get(j)}let rt=X("pavers"),ft=X("stone",[631,4,619,618]),ct=d(ee(ft,1,1));ct.color.setRGB(1.28,1.47,1.6);let it=X("calce"),St=X("stone",[629,629,623,623]);function ee(D,st,j){let wt=c(D.clone());return wt.wrapT=wt.wrapS=D===rt?Ri:qn,wt.repeat.set(st,j),wt}function zt(D,st,j,wt,Zt,Jt=rt){let $t=Jt===rt?4:3,he=O(v,d(ee(Jt,(st-D)/$t,(wt-j)/$t)),(D+st)/2,Zt,(j+wt)/2,st-D,wt-j);return he.receiveShadow=!0,he.rotation.x=-Wn/2,g.push(he),he}function tt(D,st,j,wt,Zt,Jt,$t=0){let he=O(v,f(D),st,j+Jt/2,wt,Zt,Jt);return he.rotation.y=$t,M.push(he.material),he}function yt(D,st,j,wt,Zt,Jt){let $t=tt(D,st,j,wt,Zt,Jt);$t.material.transparent=!0,$t.material.alphaMap=at(256,256,he=>{for(let Yt of[!0,!1]){let le=he.createLinearGradient(0,0,Yt?256:0,Yt?0:256);le.addColorStop(0,"#000"),le.addColorStop(Yt?.052:.095,"#fff"),(Yt||j>0)&&(le.addColorStop(.94,"#fff"),le.addColorStop(1,"#000")),he.fillStyle=le,he.fillRect(0,0,256,256),he.globalCompositeOperation="multiply"}})}function pt(D,st,j,wt,Zt=0,Jt=it){let $t=O(v,d(ee(Jt,(st-D)/5,wt/5)),(D+st)/2,j+wt/2,Zt,st-D,wt);return $t.material.color.setRGB(1.24,1.02,1.12),$t.receiveShadow=!0,R===T.street&&($t.userData.solid=!0),$t}function qt(){let D=document.createElement("canvas");D.width=D.height=128;let st=D.getContext("2d"),j=st.createRadialGradient(64,64,0,64,64,64);return j.addColorStop(0,"#fff"),j.addColorStop(.36,"#ffffff99"),j.addColorStop(1,"#ffffff00"),st.fillStyle=j,st.fillRect(0,0,128,128),c(new Fn(D))}let re=qt();function oe(D,st=R){let j=new xr(c(new Ys({map:re,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:bs})));return j.scale.set(D,D,1),st.add(j),j}function ae(D,st,j,wt,Zt){let Jt=u(v,f(re,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),D,Zt+.027,st,R);return Jt.rotation.x=-Wn/2,Jt.scale.set(j,wt,1),Jt}function ne(D,st,j,wt,Zt,Jt="",$t=!0,he=0){let Yt=he||Zt*D.image.width/D.image.height,le=O(v,f(D,{alphaTest:.45,side:Le}),st,j+Zt/2,wt,Yt,Zt);if($t||(le.material.side=mi),M.push(le.material),Jt&&(le.userData.id=Jt,A.push(le)),$t){let Ce=ae(st,wt,Yt*.93,Yt*.38,j),Ie=O(v,f(D,{alphaTest:.45,side:Le,colorWrite:!1,depthWrite:!1}),st,j+Zt/2,wt,Yt,Zt);Ie.castShadow=!0,Ie.rotation.y=Math.atan2(yn.x,yn.z),le.userData.figure=!0,le.material.transparent=!0,S.push({m:le,base:Ce,proxy:Ie,width:Yt})}return le}let ut=[[0,33,510,465],[516,0,502,504],[1026,0,510,497],[0,522,512,420],[520,520,493,493],[1026,518,510,471]].map(D=>X("lemon",D)),W=12615980,Y=2310215,bt=16768936,_t=c(new Bn([[.085,0],[.08,.05],[.05,.09],[.06,.13],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]].map(([D,st])=>new Tt(D,st)),10));function Rt(...D){let st=B(...D);return st.userData.solid=!0,st}function nt(D,st,j,wt){let Zt=st-D,Jt=D+Zt/2;Rt(ct,Jt,wt+.12,j,Zt,.24,.34,!1),Rt(ct,Jt,wt+.81,j,Zt,.14,.36);let $t=Math.floor(Zt/.37),he=c(new Ms(_t,ct,$t));for(let Yt=0;Yt<$t;Yt++)he.setMatrixAt(Yt,new Me().makeTranslation(D+(Yt+.5)*Zt/$t,wt+.24,j));he.castShadow=he.receiveShadow=!0,he.userData.solid=!0,R.add(he);for(let Yt=D;Yt<st;Yt+=5.7)Rt(ct,Yt,wt+.46,j,.4,.92,.4),Rt(ct,Yt,wt+.92,j,.5,.12,.51),q(Yt,wt+.19,j-.15,1.08)}function mt(D,st,j,wt){let Zt=j-st;Rt(ct,D,wt+.11,(st+j)/2,.24,.22,Zt,!1),Rt(ct,D,wt+.83,(st+j)/2,.31,.133,Zt);for(let Jt=st;Jt<=j;Jt+=.44)O(_t,ct,D,wt+.24,Jt,1,1,1).userData.solid=!0;for(let Jt of[st,j])Rt(ct,D,wt+.46,Jt,.34,.92,.34),Rt(ct,D,wt+.91,Jt,.42,.13,.42)}function Bt(D,st){for(let j=0;j<12;j++){let wt=st+(j+1)*1.6/12,Zt=B(ct,D+(j+.5)/3,wt-.8,1,1/3,1.6,14,!1);g.push(Zt),B(bt,D+j/3,wt-.04,1,.047,.07,14,!1).userData.solid=!0}}let k=X("shutters"),Ht=X("doorway"),Nt=X("porters",[224,0,310,494]),P=P1({part:O,own:c,map:X,contact:ae,touch:A});P.sprigs=[[0,70,618,500],[625,0,629,617],[0,630,619,624],[625,628,629,626]].map(D=>X("bloom",D));let{pot:E,vine:q}=A1(P,ut);function K(D,st,j,wt,Zt,Jt=!1){let $t=O(v,f(null,{colorWrite:!1,depthWrite:!1,side:Le}),D,st+1,j,Zt,2);return $t.userData.id=wt,A.push($t),_1(P,D,st,j,wt,Zt,Jt)}let ot=X("supper",[45,75,314,738]);function Lt(D,st,j,wt=.53){let Zt=tt(St,D,st-wt*.5,j,wt,wt);return Zt.rotation.z=Wn/4,Zt}N("street"),E1(P,vn),b1(P),S1(P,ct),O(new ie(De[1]-De[0],8).rotateX(-Wn/2),new dn({uniforms:b.material.uniforms,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 shore;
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
      }`}),(De[0]+De[1])/2,-9,4,1,1).renderOrder=-2,zt(-6,6,-6,8,-1.6),Bt(6,-1.6),zt(10,42,-6,8,0),Bt(42,0),zt(46,49,-6,8,1.6),zt(56.2,63,-6,8,1.6),nt(-6,6,7.91,-1.6),nt(10,42,7.91,0),nt(46,49,7.91,1.6),nt(56.2,63,7.91,1.6),mt(62.84,.28,7.9,1.6);for(let D of[48.86,56.34])mt(D,4.51,7.89,1.6);for(let D of[6,42]){let st=gc(D);B(ct,D+2,st+1.28,7.86,4.74,.19,.34,!1).rotation.z=Math.atan(.4);for(let j=0;j<=10;j++)B(Y,D+j*.4,st+.16*j+.29,7.86,.042,.58,.042,!1)}tt(Ht,-5.14,-1.6,4,8,5,Wn/2).userData.solid=!0,tt(k,.3,-1.6,0,11,6.49).userData.solid=!0;let Ot=X("porters",[1020,0,280,498]),dt=f(Ot,{color:1839666,transparent:!0,opacity:.63,depthWrite:!1}),xt=O(v,dt,-1.8,-.59,.015,-1.14,2.02);xt.userData.id="echo",A.push(xt);let Ut=ii(-1.49,-.08,.07),se=ne(ot,-2.49,-1.6,5.51,1.98,"rosa"),z=R1({group:R,own:c,map:X,contact:ae,touch:A},-.55,-1.6,5.84);E(-4.42,6.77,-1.6,1,2.5),E(-4.3,6.1,-1.6,0,.94),E(3.45,1,-1.6,1,2.64),E(4.14,6.92,-1.6,0,1.06),E(3.36,7.09,-1.6,2,.87),pt(5.8,10,-1.6,7),q(7.4,2.3,.21,2.8);for(let D of[6.5,7.5,8.5,9.5])Lt(D,gc(D)+1.27,.024,.37);pt(10,22,0,vn);for(let D of[13.84,16.18,20.63])Lt(D,1.18,.014,.35);yt(X("bottega",[0,82,465,859]),11.74,2.72,.017,2.42,2.59),q(10.2,3.47,.214,2.03),q(14.34,4.1,.24,1.52,3),E(10.75,6.77,0,1,2.13),E(11.55,6.86,0,0,.83),T1(P);let $=Sd(P,16.71,1.047,.398,"handle"),Q=ne(X("props",[42,17,742,455]),18.2,3.9,.26,1.26,"linen",!1);B(Y,19.15,vn,.08,4.62,.06,.1,!1);for(let D of[16.91,21.39])B(W,D,vn,.08,.12,.13,.15,!1);let vt=X("props",[1200,510,270,328]),kt=Array.from({length:4},(D,st)=>X("walkcat",[Math.floor(st*443.5),444,443,443])),H=ne(vt,15.23,Ui(15.23),.22,.63,"cat",!1);H.material.side=Le;function At(D,st,j,wt,Zt){let Jt=[];for(let le=0;le<wt;le++){let Ce=D+j*(le+.5)/wt,Ie=le%2?bt:Zt,an=B(Ie,Ce,st,0,j/wt+.003,.036,1,!1);an.rotation.x=Math.atan(.17);let Fe=B(Ie,Ce,st,0,j/wt+.003,.18,.042,!1),Cn=O(c(new Wt(.5,.5,1,20)),p(Ie),Ce,st,0,j/wt,.25,.037);Cn.rotation.x=Wn/2,Cn.scale.set(j/wt,.04,.239),Jt.push({top:an,edge:Fe,hem:Cn})}let $t=16298052,he=P.model(D,st,0,"",({box:le,curve:Ce,bead:Ie,add:an})=>{for(let Fe of[.042,j-.042]){le(Y,Fe,-.233,.048,.062,.55,.07);let Cn=new Wt(.022,.022,1.014,8).rotateX(Wn/2+Math.atan(.17));an(Y,Cn,Fe,-.119,.499),Ce(Y,.021,[[Fe,-.475,.063],[Fe,-.439,.231],[Fe,-.231,.55],[Fe,-.195,.854],[Fe,-.194,.98]]),Ce(W,.015,[[Fe,-.371,.326],[Fe,-.185,.253],[Fe,-.182,.136],[Fe,-.282,.12],[Fe,-.269,.193]]),Ie($t,Fe,-.453,.075,.043)}an(W,new Wt(.052,.052,j+.139,12).rotateZ(Wn/2),j/2,.018,.086)},!1),Yt=P.model(D,st,0,"",({add:le,bead:Ce,curve:Ie})=>{le(Y,new Wt(.032,.032,j+.089,14).rotateZ(Wn/2),j/2,0,0);for(let an of[-.065,j+.065])Ce($t,an,0,0,.054,.052,.052);for(let an=0;an<wt;an++){let Fe=[];for(let Cn=0;Cn<10;Cn++){let ri=Cn*Wn/9;Fe.push([(an+.5-.5*Math.cos(ri))*j/wt,-.16-.119*Math.sin(ri),.021])}Ie(16765317,.01,Fe,12)}},!1);return(le,Ce=0,Ie=Gt.rise)=>{let an=st+Ce*Ie;for(let[Fe,{top:Cn,edge:ri,hem:Os}]of Jt.entries())Cn.position.x=ri.position.x=Os.position.x=D+j*(Fe+.5)/wt+Ce,Cn.scale.z=le*Math.hypot(1,.17),Cn.position.z=le/2,Cn.position.y=an-.085*le,ri.position.z=le,ri.position.y=an-.17*le-.09,Os.position.z=le,Os.position.y=ri.position.y-.07;for(let Fe of he)Fe.position.set(D+Ce,an,0),Fe.scale.z=le;for(let Fe of Yt)Fe.position.set(D+Ce,an-.17*le,le)}}function at(D,st,j){let wt=document.createElement("canvas");wt.width=D,wt.height=st;let Zt=wt.getContext("2d");return Zt.fillStyle="#fff",j(Zt),c(new Fn(wt))}function Et(D){return at(60*D,60,st=>{st.fillRect(0,0,60*D,35);for(let j=0;j<D;j++)st.beginPath(),st.ellipse(60*j+30,34,30,26,0,0,Wn),st.fill()})}let It=at(720,388,D=>{D.fillRect(0,0,720,388);for(let[st,j]of[[14,54],[76,54],[148,121],[283,121],[418,121],[553,121],[688,23]])D.globalCompositeOperation="destination-out",D.beginPath(),D.roundRect(st,44,j,172,[12,12,4,4]),D.fill(),D.globalCompositeOperation="source-over",D.fillRect(st,94,j,7),j>100&&D.fillRect(st+j/2-3,44,6,172)}),gt=D=>f(D,{color:2693445,transparent:!0,opacity:.58,depthWrite:!1});function Ft(D,st=null,j=0){let wt=c(new ie),Zt=O(wt,gt(st),0,0,.04,1,1),Jt=j?O(v,gt(Et(j)),0,0,.04,1,cd):null;return Zt.userData.solid=!0,Jt&&(Jt.userData.solid=!0),Zt.frustumCulled=!1,Zt.userData.id=D,A.push(Zt),($t,he,Yt,le,Ce,Ie,an=!0)=>{if(Zt.visible=an,Jt){Jt.visible=an;let Cn=Ce>0?$t:Yt;Jt.position.set(Cn+Ce/2,Math.min(he,le)-cd/2,.04),Jt.scale.x=Math.abs(Ce)}let Fe=wt.attributes.position;Fe.setXYZ(0,$t,he,0),Fe.setXYZ(1,Yt,le,0),Fe.setXYZ(2,$t+Ce,he-Ie,0),Fe.setXYZ(3,Yt+Ce,le-Ie,0),Fe.needsUpdate=!0,wt.computeBoundingSphere()}}let Xt=At(An,Ui(An),1.97,7,14628129),de=At(Kr,vn,2.06,7,1144420),ye=Ft("slope",null,7),mn=Ft("linen",null,7),sn=ii(An,Ui(An),.1),We=ii(0,0,.11),Si=at(128,128,D=>{let st=D.createRadialGradient(64,64,5,64,64,64);st.addColorStop(0,"#fff8ba"),st.addColorStop(1,"#ffcf4900"),D.fillStyle=st,D.fillRect(0,0,128,128),D.translate(64,64),D.rotate(Wn/4),D.fillStyle="#8b400d",D.fillRect(-14,-14,28,28),D.fillStyle="#fffad5",D.fillRect(-10,-10,20,20)});for(let D of[sn,We])D.material.map=Si,D.material.blending=Xs,D.material.depthTest=!1,D.renderOrder=10,D.material.color.set(16777215);let Be=ii(0,0,0);function ii(D,st,j){let wt=new xr(c(new Ys({map:re,color:16770183,blending:bs,transparent:!0,depthWrite:!1})));return R.add(wt),wt.position.set(D,st,j),wt.scale.setScalar(.65),wt}let ra=Ft("climb",It),co=of(P,"train",0,0,Gt.depth-.65),lo=Math.atan(Gt.rise);r1(P);let bi=[],Ur=Er.map((D,st)=>{let j=st===2?1.82:1.46,wt=D.x-(D.night?j:0),Zt=At(wt,D.y,j,6,[1476473,13582373,2185601][st]),Jt;if(st===2){let he=wt+j/2;for(let Yt of[0,.081])B(Yt?W:Y,he,D.y+.168+Yt,.134,4.51*Math.hypot(1,Gt.rise),Yt?.036:.11,.092,!1).rotation.z=lo;for(let Yt of[-2.27,2.27])B(W,he+Yt,D.y+.185+Yt*Gt.rise,.134,.16,.24,.18,!1);Jt=B(W,he,D.y+.1,.19,.18,.37,.18,!1)}Lt(D.from,D.bottom,.062,.54),bi.push(ii(D.from,D.bottom,.14));let $t=Ft("canvas"+st,null,6);return(he,Yt)=>{let le=st===2?Yt:0;Zt(D.depth,le);let Ce=fd(D,he,le),Ie=D.y+le*Gt.rise;Jt&&Jt.position.set(wt+j/2+le,Ie+.1,.19),he?$t(wt+le+j,Ie,wt+j+Ce.x-D.x,Ce.y,-j,0):$t(wt+Ce.x-D.x,Ce.y,wt+le,Ie,j,0)}}),nr=Er.at(-1).y,ls=new Xe;R.add(ls);let wi=p(12461090);function Ti(D,st,j,wt,Zt,Jt,$t,he){let Yt=u(D,st,j,wt,Zt,ls);return Yt.scale.set(Jt,$t,he),Yt.userData.id="parcel",Yt.receiveShadow=!0,A.push(Yt),Yt}Ti(w,p(14656092),0,0,0,.87,.36,.52),Ti(w,p(16767635),0,.14,0,.89,.098,.54),Ti(w,wi,0,0,0,.076,.39,.55),Ti(w,wi,0,.01,0,.9,.069,.56);let ir=c(new jt(.12,.024,7,24));for(let D of[1,-1])Ti(ir,wi,.125*D,.267,0,1.11,.55,1).rotation.z=D*.36,Ti(w,wi,.134*D,.21,D*.052,.28,.018,.068).rotation.y=-.42;Ti(c(new Ue(.056,10,8)),wi,0,.235,0,1,1,1),ls.rotation.x=-Math.atan(.17);let Us=ii(Cr-.69,nr+.26,.64),Fs=ne(Nt,29.55,.57,.31,1.19,"call",!1),Ai=ne(Nt,0,0,.28,.79,"ring",!1);Ai.userData.solid=!0,Fs.userData.solid=!0,pt(22,25.46,0,5.56),pt(25.46,28.28,0,7.08),pt(28.28,42,0,10.54);for(let[D,st,j]of[[22,25.46,5.56],[25.46,28.28,7.08],[28.28,42,10.54]])B(ct,(D+st)/2,j,.018,st-D+.084,.12,.23,!1);q(25.65,5.51,.23,1.85,3),q(29.17,7.49,.24,1.94,4),q(37.83,7.07,.12,2.32,4),q(40.3,7.56,.29,1.92,3),pt(42,63,0,6.22);let sr=M1(P),oa=K(22.48,0,.24,"gate",1.12);E(22.23,6.58,0,1,2.55),E(25.29,.64,0,2,.88),E(28.69,.47,0,0,.94),ne(X("concert"),27.95,.74,.12,1.05,"poster",!1);for(let D of[23.4,27.2,30.02,35.85,41.73])D!==35.85&&q(D,D<29.5?4.21:5.07,.2,1.89,D===27.2?3:4),D>29.5&&E(D,6.8,0,1,D===35.85?2.47:1.63);for(let D of[30.55,41.16])Lt(D,4.02,.022,.38);K(40.05,jn(38.6),.23,"board",1.44),B(ct,40.27,jn(38.6)-.11,.42,3.46,.22,1,!1);let I=[8,738,1458].map(D=>X("details",[D,30,706,214])).map((D,st)=>{let j=De[0]+st*2.4,wt=1.92,Zt=ne(D,j+yn.x*wt+1.2,3,wt,.82,"rig",!1,2.48),Jt=at(672,190,Yt=>{Yt.drawImage(D.image,28,18,644,193,0,0,672,190),Yt.globalCompositeOperation="source-in",Yt.fillRect(0,0,672,190),Yt.globalCompositeOperation="source-over",Yt.fillRect(0,0,672,22)}),$t=Ft("rig",Jt);Zt.material.side=Le;let he=[.019,2.381].map(Yt=>B(Y,j+yn.x*wt+Yt,5,wt,.019,3,.019,!1));return Yt=>{let le=1.6-.218*Yt;Zt.position.y=le+yn.y*wt-.34;for(let Ce of he)Ce.scale.y=6.03-(Zt.position.y+.33),Ce.position.y=6.03-Ce.scale.y/2;$t(j,le,j+2.4,le,0,.72)}});pt(49,56.2,-9,9);for(let[D,st]of[[49,1],[56.2,-1]]){let j=O(v,d(ee(ft,2.1,3),15577992),D,-3.7,4,8,10.6);j.rotation.y=st*Wn/2,j.receiveShadow=!0;let wt=O(v,ct,D+st*.007,1.49,4,8,.22);wt.rotation.y=st*Wn/2}let Z=Sd(P,48.6,2.25,.475,"rig");C1(P);let lt=[0,1,2].map(D=>{let st=X("bandmates",[D*716,0,716,732]),j=ne(st,46+D,1.6,.45,1.72,"trio"),wt=[X("parade",[512*D,5,512,470]),X("parade",[512*D,523,512,489])],Zt,Jt;function $t(he,Yt){return Zt||(Zt=_f(t.bandmates,D),Jt=c(new Fn(Zt.frame)),Jt.colorSpace=$e,Jt.generateMipmaps=!1,Jt.minFilter=Pn),Zt.pose(he,Yt)&&(Jt.needsUpdate=!0),Jt}return{m:j,idle:st,strides:wt,perform:$t}});for(let D of[45.78,48.41,56.6,61.74])q(D,4.4,.51,1.85),E(D,6.77,1.6,0,1.41);w1(P),tt(k,59.6,1.6,.024,6.7,4.62),B(d(ee(ft,1.78,.86),15248242),59.45,1.625,1.42,5.98,.061,2.8,!1),B(W,59.45,1.62,2.845,5.99,.064,.05,!1);for(let D of[56.67,62.24]){for(let st of[.35,2.78]){B(Y,D,4.055,st,.093,4.862,.093);for(let j of[1.82,2.05,5.911,6.343])B(W,D,j,st,.15,.098,.15,!1);for(let j of[-1,1])B(Y,D+.224*j,6.093,st,.047,.686,.055,!1).rotation.z=j*.8}E(D,2.16,1.66,2,.89)}B(Y,59.45,6.41,1.58,6.33,.16,3.29,!1),B(W,59.45,6.5,1.58,6.39,.066,3.32,!1);for(let[D,st]of[[-1.56,1],[1.56,-1]])B(d(ee(rt,1.88,1.4),15175783),59.45+D,6.9,1.57,3.35,.13,3.19,!1).rotation.z=.245*st;for(let D=0;D<17;D++){let st=56.46+.374*D,j=O(c(new Ue(.041,8,6)),f(null,{color:16774067}),st,6.251-.177*Math.sin(Wn*D/16),3.11,1,1);B(Y,st,j.position.y,j.position.z-.055,.38,.013,.013,!1).rotation.z=-.093*Math.cos(Wn*D/16)}let L=L1(P,[[-3.14,-1.6,1.52,3.99,2.67],[-3,-1.6,6.52,3.55,2.3],[2.28,-1.6,6.53,5.2,2.65],[2.59,-1.6,1.25,3.77,2.12],[12.58,0,6.25,4.65,3.29],[16.51,0,6.62,4.13,2.44],[21.76,0,6.02,6.1,3.52],[22.52,0,1.03,5.22,1.85],[26.53,0,1.43,4.32,2.7],[29.21,0,6.17,5.74,2.85],[35.7,0,6.5,5.67,2.68],[40.05,0,6.53,3.76,2.52],[47.5,1.6,6.5,2.77,2.46],[59.45,1.6,6.37,6.23,2.88]]);N("roof"),c1({kit:P,ground:zt,plaster:ct,mural:tt,tile:St,roof:vn});let U=K(20.55,vn,-5.4,"gate",1.87,!0);N("shop");let J=p1({kit:P,ground:zt,wall:pt,repeat:ee,mural:tt,flat:f}),et=a1({kit:P,zone:N,ground:zt,pietra:ft,plaster:ct,flat:f,block:B,silhouette:at,sprite:ne,girl:Ot,bushes:ut,pot:E});R=i;let ht=n1(i,n,s,g,c),Ct=qh(X),Mt=O(v,f(null,{alphaTest:.47,side:Le}),0,0,0,1,1),Vt=O(v,f(null,{alphaTest:.47,side:Le,colorWrite:!1,depthWrite:!1}),0,0,0,1,1);Vt.castShadow=!0,M.push(Mt.material);let Pt=ae(0,0,.66,.33,0),Dt=[-1,1].map(()=>ae(0,0,.425,.231,0)),ce=oe(.21),be=Array.from({length:64},(D,st)=>{let j=O(c(new Ue(1,6,4)),p([14683477,16728691,16761911,15732838][st%4]),0,0,0,.027,.008,.039);return j.userData.phase=st*.193%1,j});I1(i,ee(it,1,1));let Se=new Xr,ge=new G;function Ne(D,st,j,wt){return wt.startsWith("gallery-")&&(s.position.x-D)*Math.sign(7-D)<.25?{visible:!1}:(ge.set(D,st,j).project(s),wt!=="player"&&ht.cleared({point:new G(D,st,j)},ge.x,ge.y)?{visible:!1}:{x:(ge.x+1)*50,y:(1-ge.y)*50,visible:ge.z>=-1&&ge.z<=1})}function Qt(D,st){Se.setFromCamera({x:D,y:st},s);let j=Se.intersectObjects([...A,...g],!1);for(let wt of j){let Zt=wt.object;if(!(!Zt.visible||!Zt.parent.visible||Zt.parent.parent?.visible===!1)&&!(Zt.userData.id&&ht.cleared(wt,D,st)))return Zt.userData.id||{x:wt.point.x,z:wt.point.z}}}let En=new Kt(9740250),ve=new Kt(16777215),Sn=new Kt,si=new Kt(16767412),hs=new Kt(2570089),rr=new Kt(12702207),ke=new Kt(16772832),on=new Kt(11585020),fs=new Kt(16758141),Ve=new Kt(15256063),us=new Kt(16767431);function or(D,st,j,wt,Zt){$r(e);let Jt=Qr(D),$t=wt,he=!D.room&&!D.path&&(D.x>6&&D.x<10||D.x>42&&D.x<46)?.127:0,Yt=D.room==="night"?1:D.dusk,le=mc(D),Ce=!D.room||D.room==="garden",Ie=D.camera;s.position.set(Ie.x,Ie.y,Ie.z),s.rotation.set(-Ie.pitch,Ie.yaw,0,"YXZ");let an=(Ie.x-D.x)*Math.sin(Ie.yaw)+(Ie.z-D.z)*Math.cos(Ie.yaw),Cn=1-.34*(j.embroidery?0:me((4-an)/3,0,1));s.zoom!==Cn&&(s.zoom=Cn,s.updateProjectionMatrix()),s.updateMatrixWorld(),ht.frame(D.x,Jt,D.z,D.room!=="shop"&&!j.embroidery&&!["awning","rig","line","crank"].includes(Zt)),b.material.uniforms.day.value=st.supper?x:m,b.material.uniforms.port.value=st.supper?_:y,b.material.uniforms.late.value=Number(st.supper),b.material.uniforms.time.value=$t,b.material.uniforms.dusk.value=Yt,r.target.position.set(D.x,Jt,D.z),r.position.set(D.x+yn.x*(Rr(D)?-11:11),Jt+yn.y*11,D.z+yn.z*11),i.fog.color.lerpColors(si,hs,Yt),r.color.lerpColors(st.supper?fs:ke,on,Yt),o.color.lerpColors(st.supper?Ve:rr,En,Yt),o.intensity=1.56-.31*Yt,r.intensity=3.31-2.15*Yt,Sn.lerpColors(st.supper?us:ve,En,Yt);for(let xe of M)xe.color.copy(Sn);T.street.visible=Ce,T.roof.visible=Ce,T.shop.visible=D.room==="shop",b.visible=!T.shop.visible,i.background.setHex(T.shop.visible?1453612:16764554),T.shop.visible&&J(st),T.night.visible=D.room==="night",T.day.visible=D.room==="station",T.station.visible=T.night.visible||T.day.visible;let ri=Math.sin(Ie.yaw),Os=Math.cos(Ie.yaw);for(let xe of et)xe(st);if(Ce){L(Yt),U(st.gate,$t),oa(st.gate,$t),sr($t),xt.visible=Ut.visible=st.supper,Ut.material.opacity=(j.chime||0)*.96+.12+.1*Math.cos(3*$t),Ut.scale.setScalar(.53+(j.chime||0)*.56),z(st.laid,st.placed),se.scale.x=Math.abs(se.scale.x)*((D.x-se.position.x)*Os-(D.z-se.position.z)*ri>0?-1:1);let xe=Zh(j.crank),cn=jh(j.crank);Xt(xe);let Ze=jr(j.line);if(de(Ze.depth,Ze.x-Kr,0),Rr(D)?(ye(An+1.97,Ui(An),2*An-cn.x+1.97,cn.y,-1.97,0),mn(Ze.x+2.06,vn,2*Ze.x-Ze.end.x+2.06,Ze.end.y,-2.06,0)):(ye(cn.x,cn.y,An,Ui(An),1.97,0),mn(Ze.end.x,Ze.end.y,Ze.x,vn,2.06,0)),sn.visible=Zt==="line",We.visible=sn.visible&&!Ze.joined,sn.material.opacity=We.material.opacity=.86+.14*Math.sin(5*$t),sn.scale.setScalar(Ze.joined?.85:.62),We.scale.setScalar(.62),We.position.set(Ze.end.x,Ze.end.y,.14),$(-j.crank*1.52),Z(j.levels[0]*.61-j.levels[1]*.34+j.levels[2]*.26),Q.visible=!st.cloth||j.flight<1,Q.visible){let Rn=st.cloth?j.flight:0;Q.position.set(18.33+(D.x-18.33)*Rn,4.58+(Jt-4.44)*Rn+Math.sin(Rn*Wn)*.49,.32),Q.scale.setScalar(1),Q.scale.x=2.06*(1-Rn*.94),Q.scale.y=1.26*(1-Rn*.94),Q.rotation.z=.034*Math.sin($t*1.6)+Rn}let ar=Zt==="pet";D.stroke=1;let ds=j.cat<1&&$t>0,cr=ds?15.23-(15.23-cn.x-.14)*(1-j.cat):15.23;H.material.map=ds?kt[Math.floor(j.cat*12)%4]:vt,H.position.set(cr,Ui(cr)+(ds?.19:.274),.22),H.rotation.y=Ie.yaw;let Sf=D.path==="linen"&&D.x>cr+.12,aa=ar?.071+.013*Math.sin($t*7.2):0;H.rotation.z=ar?.221+.032*Math.sin($t*7.2):0,H.position.x-=aa*.84,H.position.y+=aa*.46,H.scale.set((ds?.86:Sf?-.519:.519)*Math.sign(Os||1),ds?.86:.63+aa,1);let{x:bf,y:Ad}=Qh(D.lift);co(bf+Gt.length/2,Ad+Gt.length/2*Gt.rise);let ui=Gt.foot+Gt.travel*D.lift,ca=Rr(D),la=ca?ui+2*Gt.depth*yn.x:ui;ra(la,jn(ui),la+Gt.length,jn(ui+Gt.length),0,1.94),Fs.visible=st.mirrors===4,Ai.visible=D.path==="car",Ai.position.set(ui+2.1,jn(ui+2.1)+1.01,.4);let ha=hd(D.runner);for(let Rn of Ur)Rn(ca,ha);Us.position.x=Cr-.69+ha,Us.position.y=nr+.39+ha*Gt.rise,ls.position.set(Cr-.69+ha,nr+.11+ha*Gt.rise,.6),ls.visible=Us.visible=st.loggia&&!st.spoon,Us.material.opacity=.54+.43*Math.sin($t*3),bi.forEach((Rn,fa)=>{Rn.visible=st.loggia&&(!st.spoon||!!D.path),Rn.material.opacity=.39+.24*Math.sin($t*2.1-fa)});let Ed=le==="wall"?cn:{x:ui,y:jn(ui)};Be.visible=le==="wall"&&!st.cloth&&!D.path||le==="piazza"&&st.mirrors===4&&!D.path,Be.position.set(Ed.x,Ed.y+.1,.14),Be.material.opacity=.61+.35*Math.sin($t*3),I.forEach((Rn,fa)=>Rn(j.levels[fa])),lt.forEach(({m:Rn,idle:fa,strides:B1,perform:z1},wf)=>{let Fc=me((j.band-(2-wf)*.13)/.74,0,1),Tf=me((Fc-.86)/.14,0,1),Cd=Fc*11.55+Tf*(.76+.21*wf),Rd=Math.floor(Cd/.438)%4,Af=Fc>0&&Fc<1,Oc=Af&&Rd%2===0,Bc=46.23+.78*wf+Cd,k1=Af&&!Oc?.049:0,G1=$t&&!Af&&Math.abs(D.x-Bc)<14;Rn.material.map=G1?z1($t,j.score):Oc?B1[Rd/2]:fa,Rn.scale.set(Oc?1.68:1.72*716/732,Oc?1.61:1.72,1);let V1=.45+Tf*1.08,H1=me(Math.min(Bc-De[0]+.75,De[1]+.75-Bc)/.75,0,1);Rn.position.set(Bc,1.6+Rn.scale.y/2+Tf*.056+k1*.45,V1-H1*.315),Rn.userData.id=st.concert?"encore":"trio"})}for(let{m:xe,base:cn,proxy:Ze,width:ar}of S){if(!xe.parent.visible)continue;xe.rotation.y=Ie.yaw,Ze.rotation.y=Math.atan2(r.position.x-D.x,yn.z*11),Ze.material.map=xe.material.map,Ze.position.copy(xe.position),Ze.scale.copy(xe.scale),cn.position.set(xe.position.x,xe.position.y-xe.scale.y/2+.027,xe.position.z);let ds=xe.position.x-D.x,cr=xe.position.z-D.z,Sf=ds*ri+cr*Os,aa=Math.abs(ds*Os-cr*ri),bf=me((aa-Math.abs(ar)*.27-.08)/.35,0,1),ui=1-me((Sf-.12)*3,0,1)*(1-bf);if(xe.material.opacity=ui,xe.material.alphaTest=.45*ui,xe.visible=ui>.03,cn.material.opacity=.48*ui,xe.userData.id==="trio"||xe.userData.id==="encore"){let ca=.5*xe.scale.x*Math.abs(ri)+.064-xe.position.z;if(ca>0&&s.position.z>xe.position.z){let la=me(ca/(s.position.z-xe.position.z),0,.88);xe.position.lerp(s.position,la),xe.scale.multiplyScalar(1-la)}}}let Uc=le==="band"&&D.x>De[0]&&D.x<De[1],Mf=Zt==="pet";D.tentative=Zt==="balance"&&j.wonder,D.lookingUp=j.wonder&&!D.walking;let Td=Ct(Mt,D,Jt+he,Ie.yaw,Mf),O1=Math.atan2(r.position.x-D.x,r.position.z-D.z);if(Ct(Vt,D,Jt+he,O1,Mf),D.path||Uc){Mf&&(Mt.position.x+=.059),D.path&&D.path!=="moon"&&(Mt.position.z-=.192);let xe=Uc?1:D.path==="linen"?me(1-Math.abs(D.x-H.position.x),0,1):0,cn=me((.77*Math.abs(ri)-D.z+.294+xe*.58)/(s.position.z-D.z),0,.26);Mt.position.lerp(s.position,cn),Mt.scale.multiplyScalar(1-cn)}Pt.position.set(D.x,Jt+he+.024,D.z),Vt.visible=!j.embroidery,Mt.visible=!j.embroidery&&an>.31,Mt.material.opacity=me((an-.31)/.23,0,1),Mt.material.transparent=Mt.material.opacity<1,Mt.material.alphaTest=.47*Mt.material.opacity,Pt.visible=!D.path&&!Uc&&!j.embroidery,Pt.material.opacity=Td?.09:.48,Dt.forEach((xe,cn)=>{if(xe.visible=Pt.visible&&Td,!xe.visible)return;let Ze=(cn?1:-1)*.407;xe.material.opacity=.67,xe.position.set(D.x+Ze*Os,Jt+he+.026,D.z-Ze*ri)}),ce.visible=!!D.path||Uc,ce.position.set(D.x,Jt+.023,.102),ce.material.opacity=j.wonder?.91:.46+.31*Math.sin($t*4),ce.scale.setScalar(j.wonder?.71+.1*Math.sin($t*5):.38),be.forEach((xe,cn)=>{let Ze=($t*.097+xe.userData.phase)%1,ar=D.room?(D.room==="garden"?11:1)+10*(cn*.573%1):-4+66*(cn*.613%1),ds=(D.room==="garden"?-6.8:.3)+6.5*Math.abs(Math.sin(cn*23));if(xe.visible=D.room!=="shop"&&(!D.room||cn<13)&&Math.abs(ar-D.x)<14,!xe.visible)return;let cr=D.room?Jt:gc(ar);xe.position.set(ar+Math.sin($t+cn)*.36,cr+.021+(1-Ze)*4.46,ds+.26*Math.cos($t+cn)),xe.rotation.set($t*1.24,cn+$t*.81,cn),xe.scale.setScalar(.034*Math.min(1,(1-Ze)*9,Ze*9)),xe.scale.y*=.22,xe.scale.z*=.72}),e.render(i,s)}function Nc(){for(let D of a)D.dispose();r.dispose(),e.dispose(),e.forceContextLoss()}let vf;function F1(...D){return vf||(R=new Xe,vf=h1({renderer:e,bay:b,line:R,kit:P,pot:E,plaster:ct,bushes:ut}),R=i),ht.frame(0,0,0,!1),$r(e),vf(...D)}return{pick:Qt,project:Ne,draw:or,dispose:Nc,ride:F1}}var rv=["w","a","s","d","arrowup","arrowleft","arrowdown","arrowright","q","e"],ov={up:"Climb the shadow",back:"Walk down the shadow",board:"Walk to the gate",switch:"Walk to the lemon tile",ring:"Walk to the bell",linen:"Cross the shadows",garden:"Walk up to the garden",parcel:"Climb to the parcel",off:"Walk to the paving"},Nr=matchMedia("(prefers-reduced-motion: reduce)").matches,er=n=>document.getElementById(n),wd=(n,t)=>{n.textContent!==t&&(n.textContent=t)};function U1({canvas:n,art:t,keys:e,sound:i,save:s,refresh:r,arrive:o,mode:a,ping:c,talk:h,story:u,names:f}){let d=N1(n,t),l,p,b,m,x,y,_,v=null,w=null,M=0,S=[],g,T=0,A=!1,C=er("hotspots"),R=er("walkControls"),N=er("walkVerb"),O=er("district");function F(W,Y){p=W,b=Y,l=nf(p),l.dusk=Rr(l)?1:0,l.runner=p.runner,l.camera=null,x=m=w=v=y=null,A=!1,_=!0,B(),n.hidden=!1,document.getElementById("game").classList.add("roaming")}function V(){x=m=l.crossing=null,A=!1,l.walking=!1,v!==null&&(tf(l,v-l.lift),v=null),B()}function B(){p.high=l.path==="linen",p.position=j0(l,v),p.x=p.high?Math.round(218+(l.x-li)*97):Math.round(me({home:(l.x+4)*143,wall:(l.x-8)*117,piazza:(l.x-22)*75,band:(l.x-44)*88}[p.area]||l.x*115,65,1590))}function X(W,Y){l.joined=jr(p.line).joined||p.cloth,S=u1(l,p,Y,W),g=null,R.hidden=!1,C.replaceChildren();for(let bt of S){let _t=document.createElement("button");_t.type="button",_t.className="pointTown"+(bt.primary?" urge":""),_t.setAttribute("aria-label",bt.label);let Rt=document.createElement("span");Rt.textContent=bt.label,_t.append(Rt),_t.onclick=()=>yt(bt.action||bt),_t.hidden=!0,C.append(_t),bt.button=_t}n.setAttribute("aria-label",f[p.area]),l.camera&&ae()}function rt(){B(),r(),s()}function ft(W){w=W}function ct(W){y==="encore"&&(y=null),Ps(l)||(l.crossing=null),w=null,_=!1,l.yaw=$h(l,l.yaw+W)}function it(W,Y,bt){l.crossing=null;let _t=ef(l,W,Y,rs(p));l.path&&(_t.x=me(W,..._c(l)),_t.z=.28),x={..._t,then:bt},e.clear()}function St(W){let Y=S.find(bt=>bt.id===W);Y&&yt(Y)}function ee(){v=l.lift?0:1,i.note(2,0,.5),i.spot(12.8,.56,.43),B(),s()}function zt(W,Y){Q0(l,p,W)&&(i.step(!0),rt(),Y?Y():it(l.x+(W==="car"?1.48:1.16),.28))}function tt(W){let{id:Y}=W;if(y=Y,_=W.road,!W.road){if(ft(W.view),l.path==="car"||Qn(l)){if(["switch","back","up"].includes(Y)){if(Y==="up"&&l.path==="gold"&&jo(p)){l.heading=-Math.PI/2,u("awning",bt=>{l.preview=bt},()=>tt(W));return}J0(l,p)&&(i.note({silk:0,gold:1,moon:2,car:4}[l.path],0,.61),Y==="switch"&&i.song("nocturne",.65),l.path==="car"&&i.song("echo",.65),rt(),Y==="switch"&&u("borrow"),l.path==="car"&&p.spoon&&c("There\u2019s the bell. One ride down, then home.",3.3));return}if(Y==="ring"){ee();return}if(Y==="board"||Y==="parcel"){u(Y);return}}if(Y==="down"||Y==="off"){t1(l)&&(i.step(!1),rt(),it(l.x,2.17));return}if(Y==="call"){ee();return}if(Y==="climb"){zt("car");return}if(Y==="train"){if(!p.visits.includes("station")&&p.mirrors===4){h([l.lift?"The bell by the print shop calls the car down.":"Look! The car\u2019s shadow comes right down to the paving."]);return}u(Y);return}if(p.area==="wall"){if(!l.path&&["linen","slope","garden"].includes(Y)){if(p.crank!==8){u("lookUp");return}zt("linen",Y==="slope"?null:()=>St(Y));return}if(l.path&&Y==="linen"){l.joined?u("takeCloth"):u("line",()=>St("linen"));return}if(Y==="cat"&&(l.petSide=-1),l.path&&Y==="garden"){u(Y);return}}if(Y==="table"&&p.spoon){u("supper");return}if(Y==="echo"){u(Y);return}if(Y.startsWith("gallery-")){u("gallery",Y.slice(8));return}W.go&&W.go()}}function yt(W){if(!W||a()!=="world"||v!==null)return;if(W.approach){ft(W.view),it(W.stand,W.near);return}let{id:Y}=W;p.area==="wall"&&!l.path&&p.crank===8&&["garden","linen"].includes(Y)&&(W={...W,stand:li,near:.87}),W.road?ft(-Math.sign(W.stand-l.x)*Math.PI/2):(l.path||Y==="lead"||Y==="echo"||Y==="climb"||["slope","linen","handle","table","rosa","encore"].includes(Y))&&ft(W.view),it(W.stand,W.near,()=>{!W.road&&Math.hypot(l.x-W.x,l.z-W.z)>.1&&(l.heading=Jr(l,W)),tt(W)}),W.road&&(x.arrivalView=W.view)}function pt(){x||v!==null||(g?yt(g):l.walking||c("Walk closer or click a marker.",2.1,!0))}function qt(W,Y){return W==="shift"?(A=!0,!0):Y?(pt(),!0):rv.includes(W)?(document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),W==="q"||W==="e"?ct(W==="q"?.07:-.07):(Ps(l)||(l.crossing=null),x=w=y=null,_=!1),e.add(W),!0):!1}function re(W){let Y=(Ht,Nt)=>Number(e.has(Ht))-Number(e.has(Nt)),bt=Y("q","e");if(bt&&ct(W*bt*1.62),w!=null){let Ht=x?.arrivalView,Nt=Ht==null?0:me(1-Math.abs(x.x-l.x)/4.6,0,1),P=Nt?w+tn(Ht-w)*Nt:w,E=tn(P-l.yaw);l.yaw=tn(l.yaw+me(E,-W*4.2,W*4.2)),(Math.abs(E)<.031||Nr)&&(l.yaw=P,Ht==null&&(w=null))}if(v!==null){tf(l,me(v-l.lift,-W*.48,W*.48)),v===l.lift&&(v=null,i.note(4,0,.4),rt(),!l.lift&&!l.path&&c("The shadow touches the paving.",3));return}let _t=Y("d","a")+Y("arrowright","arrowleft"),Rt=Y("w","s")+Y("arrowup","arrowdown"),nt={x:l.x,z:l.z},mt=Ps(l);if(x){let Ht=x.x-l.x,Nt=x.z-l.z;if(!l.room&&rs(p)){let[q,K]=De,ot=l.x<=q&&x.x>q?q:l.x>=K&&x.x<K?K:null;ot!==null&&l.z>1.02?(Ht=ot-l.x,Nt=.82-l.z):mt&&(Nt=0)}let P=Math.hypot(Ht,Nt),E=W*(l.path?2.34:P>4.3?4.72:3.37);if(P>0){let q=Math.min(E,P)/P;Qo(l,l.x+Ht*q,l.z+Nt*q,rs(p))}}else K0(l,_t,Rt,W*(l.path?2.34:3.37),rs(p));let Bt=Math.hypot(l.x-nt.x,l.z-nt.z);if(l.walking=Bt>1e-4,l.walking){let Ht=!l.path&&!l.room?.47:0,Nt=l.x+(l.x>nt.x?Ht:0),P=nt.x+(l.x<nt.x?Ht:0);l.slope=Math.sign(Qr({...l,x:Nt})-Qr({...l,x:P})),l.heading=mt||Ps(l)?Math.sign(l.x-nt.x)*Math.PI/2:Jr(nt,l);let E=Math.floor(l.distance/.471);l.distance+=Bt,Math.floor(l.distance/.471)!==E&&i.step(!!l.path||mt)}else(_t||Rt)&&(l.heading=Math.atan2(_t,Rt)-l.yaw);if(!l.room&&!p.concert&&rs(p)&&(b.band=me((l.x-De[0])*.74/11.55,0,.46),l.x>=De[1])){x=null,l.walking=!1,ft(-.38),B(),u("cross");return}let k=mc(l);if(k!==p.area&&(p.area=k,B(),o(k),r()),a()==="world"&&!p.walkedShadow&&(l.path==="linen"&&l.x>=li+.94||Ps(l)&&l.x>De[0]+.98)){l.heading=Math.PI/2,l.yaw=0,w=null,B();let Ht=l.path==="linen";u("balance",Nt=>it((Ht?li:De[0])+2.75,Ht?.28:.33,()=>{_=!0,Nt()}));return}if(x&&(Math.hypot(x.x-l.x,x.z-l.z)<.014||Bt<1e-6&&W>0)){x.arrivalView!=null&&w!=null&&ft(x.arrivalView);let Ht=x.then;x=null,l.walking=!1,B(),s(),Ht?.()}(l.walking||bt)&&T-M>.77&&(B(),s(),M=T)}function oe(W){l.yaw=$h(l,l.yaw);let Y=a()==="talk"&&p.area==="band"&&!p.concert&&!b.wonder,bt=a()==="rig"||Y,_t=a()==="crank",Rt=bt||_t,nt=l.room?0:me(Math.min(l.x-8,44-l.x)/2,0,1),mt=l.path?7.62:5.54+.57*nt,Bt=l.x,k=Qr(l),Ht=l.z,Nt=l.yaw,P=.243-.021*nt;if(!l.room&&!l.path){let ot=me(Math.min(l.x-9,23-l.x)/2,0,1)*me(Math.cos(Nt)*1.6,0,1);mt+=(8.45-mt)*ot,P+=(.21-P)*ot}if(l.path&&(P=.233),(Qn(l)||l.path==="car"&&p.loggia&&l.lift===1)&&(mt=10.32,P=.215,Math.abs(Math.sin(Nt))<.34&&(Bt+=(35.23-l.x)*.62*(1-Math.abs(Math.sin(Nt))/.34))),b.wonder&&(mt=4.98,P=.197,l.path==="linen"&&(Nt=1.32,Bt-=.46,Ht+=1.36)),bt&&(Bt=53.58,Ht=.18,mt=12.15,k=1.55,P=.136,Nt=0),Ps(l)&&!b.wonder&&(mt=8.34,P=.257),!l.room&&p.mirrors===4&&!l.path){let ot=me(Math.min(Bt-27.5,43-Bt)/2,0,1);mt+=(7.36-mt)*ot,P+=(.181-P)*ot}if(a()==="line"&&(Bt=17.17,Ht=.2,mt=7.56,k=2.08,P=.203,Nt=0),a()==="awning"&&(Bt=32.35,Ht=.28,mt=10.88,P=.252,Nt=0),_t&&(Bt=16.07,Ht=.18,mt=10.66,k=.93,P=.064,Nt=0),!l.room&&p.concert&&!Nr){let ot=me(1-Math.abs(l.x-De[1])*.46,0,1)*me((3.65-l.z)*.65,0,1)*me(1.95-Math.abs(Nt+.38)*3,0,1);Bt+=ot*1.36}let E=y==="encore"&&!x&&!Nr;E&&(Bt=59.23,mt=3.33,P=.203),a()==="echo"&&(Bt=-1.33,Ht=0,mt=5.42,k=-1.6,P=.255,Nt=0);let q=b.wonder&&l.path==="linen"?2.16:a()==="echo"?2.34:Rt?2.11:mt*.336+1.14,K=Kh(Bt,k,Ht,Nt,P,mt,q,!l.room&&!Jh(l)&&!Rt&&a()!=="echo",l.room);if(b.embroidery){l.camera={x:-.55,y:-.77,z:3.63,pitch:.18,yaw:Math.PI};return}if(!l.camera||Nr||Jh(l)&&(l.camera.z<.2||Math.abs(tn(Nt-l.camera.yaw))>.53))l.camera=K;else{let ot=1-Math.exp(-W*(E?4.8:10));for(let Lt of["x","y","z","pitch"])l.camera[Lt]+=(K[Lt]-l.camera[Lt])*ot;l.camera.yaw=tn(l.camera.yaw+tn(Nt-l.camera.yaw)*ot)}}function ae(){let W=d.project(l.x,Qr(l)+1.09,l.z,"player");for(let _t of S){let Rt=d.project(_t.x,_t.y,_t.z,_t.id),nt=_t.button,mt=Rt.visible&&Rt.x>2.4&&Rt.x<97.6&&Rt.y>11.7&&Rt.y<87&&v===null;if(_t.visible=mt,nt.hidden=!mt,mt){let Ht=Math.abs(W.x-Rt.x)<2.45&&Math.abs(W.y-Rt.y)<6;nt.style.left=Rt.x+"%",nt.style.top=(Ht?W.y-9:Rt.y)+"%",nt.classList.toggle("east",Rt.x>82),nt.classList.toggle("west",Rt.x<18)}let Bt=!!l.path&&!(_t.id==="linen"&&!l.joined)&&gd(l,_t)>xd&&ov[_t.id],k=Bt||_t.label;(_t.action||_t).label!==k&&(_t.action=Bt?{..._t,label:k,approach:!0}:null,wd(nt.firstChild,k),nt.setAttribute("aria-label",k))}let Y=f1(l,S,_,y);g=Y?.action||Y,C.classList.toggle("inspect",A);let bt=x?"Walking\u2026":v!==null?"Carriage in motion":g?.label;wd(O,Rr(l)?"The moonlit piazza":f[p.area]),er("walkUse").hidden=!bt,wd(N,bt||""),er("walkUse").disabled=!!x||v!==null;for(let _t of S)_t.button.classList.toggle("closeTo",_t===Y&&!x&&!l.walking)}function ne(W,Y){T=Y,(a()==="world"||a()==="stride")&&re(W),p.area==="piazza"&&i.water(.045+.58*Math.exp(-((l.x-24.3)**2+(l.z-.42)**2)/18)),!(a()==="platform"||a()==="loggia")&&(l.dusk+=(Number(Rr(l))-l.dusk)*Math.min(1,W*(Nr?30:4)),l.runner+=me(p.runner-l.runner,-W*6,W*6),(Nr||l.path==="moon"||l.preview)&&(l.runner=p.runner),p.area==="wall"&&(l.x>10.45||p.peek)&&(b.cat=Nr?1:Math.min(1,b.cat+W*.74)),oe(W),d.draw(l,p,b,Nr?0:Y,a()),a()==="world"&&ae())}function ut(W){let Y=n.getBoundingClientRect();return d.pick((W.clientX-Y.left)*2/Y.width-1,1-(W.clientY-Y.top)*2/Y.height)}return n.onpointerdown=W=>{!W.isPrimary||a()!=="world"||(n.setPointerCapture(W.pointerId),m={x:W.clientX,y:W.clientY,moved:!1})},n.onpointermove=W=>{!m||!W.isPrimary||!m.moved&&Math.hypot(W.clientX-m.x,W.clientY-m.y)<5||(m.moved=!0,ct((W.clientX-m.x)*4.22/n.clientWidth),m.x=W.clientX)},n.onpointerup=W=>{if(!m||m.moved||a()!=="world"||v!==null)return;let Y=ut(W);if(p.area==="wall"&&!l.path&&Y==="cat")St(p.crank===8?"slope":"linen");else if(typeof Y=="string"&&S.some(bt=>bt.id===Y))St(Y);else if(Y&&typeof Y!="string"&&!l.path)y=null,_=!1,it(Y.x,Y.z);else if(l.path){let bt=n.getBoundingClientRect(),[_t,Rt]=_c(l);it(W.clientX<bt.left+bt.width*.5==Math.cos(l.yaw)>0?_t:Rt,.28)}m=null},n.onlostpointercapture=()=>{m=null},n.onclick=()=>{["talk","balance","release","pet"].includes(a())&&u("advance")},er("walkUse").onclick=pt,er("turnL").onclick=()=>ct(.32),er("turnR").onclick=()=>ct(-.32),{enter:F,pause:V,sync:B,update:X,key:qt,tick:ne,highlight:St,guide:()=>St(S.find(W=>W.primary)?.id),ride:d.ride,lookout:(W,Y)=>e1(d,W,Y,i,p),release:()=>{A=!1}}}var Hi=Math.PI,av=Hi*2,yf=Ni.clamp;function cv(n,t,e,i,s){let r=new Ar({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=new $i,a=new ln(51,1672/941,.065,280);r.setSize(1536,864,!1),r.shadowMap.enabled=!0,r.shadowMap.type=ts,o.fog=new La(10403812,.0108),o.background=new Kt(5749503);let c=new Ii(16772557,2.45);c.position.set(25,24,10),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:94}),c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.023,c.shadow.bias=-31e-5;let h=new Qi(16776191,16365210,1.68);o.add(c,h,c.target);let u=new Xe;o.add(u);let f=new Xe;o.add(f);let d=707,l=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,p=z=>z[Math.floor(l()*z.length)],b={block:new we,globe:new Ue(.5,14,10),tube:new Wt(.5,.5,1,16),cone:new Zn(.5,1,16),leaf:new Wr(.5,1),ring:new jt(.45,.05,8,24)},m=new un;m.moveTo(-.5,0),m.lineTo(0,1),m.lineTo(.5,0),m.closePath(),b.roof=new On(m,{depth:1,bevelEnabled:!1});let x=new Map,y=new Map,_=(z,$=0,Q=0,vt=0)=>{let kt=new Xe;return z.add(kt),kt.position.set($,Q,vt),kt},v=new xn;function w(z,$,Q,vt,kt,H,At,at,Et,It=0,gt=0,Ft=0){let Xt=$===f;x.has(Q)||x.set(Q,new ja({color:Q,roughness:.87}));let de=Xt?v:new Qe(b[z],x.get(Q));if(de.position.set(vt,kt,H),de.rotation.set(It,gt,Ft),de.scale.set(At,at,Et),Xt){let ye=z+Q;y.has(ye)||y.set(ye,{type:z,color:Q,items:[]}),de.updateMatrix(),y.get(ye).items.push(de.matrix.clone())}else $.add(de),de.castShadow=de.receiveShadow=!0;return de}let M=(...z)=>w("block",...z),S=(...z)=>w("globe",...z),g=(...z)=>w("tube",...z),T=(...z)=>w("cone",...z),A=(...z)=>w("leaf",...z),C=(...z)=>w("ring",...z),R=16770734,N=1204069,O=12203300,F=7484958,V=14981678,B=2504251,X=16775128,rt=new Qe(new Ue(184,64,32),new dn({side:Gn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
      float hash(vec2 x){return fract(sin(dot(x,vec2(42.13,133.3)))*43758.5);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){vec3 v=normalize(dir);float y=max(.0,v.y);
      vec3 col=mix(vec3(1.,.88,.77),vec3(.14,.58,.97),smoothstep(-.12,.24,y));
      vec2 p=v.xz/(y+.07)*1.6;
      float a=.6*noise(p)+.28*noise(2.4*p)+.12*noise(p*5.5);
      col=mix(col,vec3(1.,.975,.925),smoothstep(.53,.71,a)*smoothstep(.01,.15,y));
      gl_FragColor=vec4(col,1.);}`}));o.add(rt);let ft=new Qe(new ie(350,350),new dn({uniforms:{t:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform float t;varying vec3 p;
    void main(){vec3 v=p-cameraPosition;float d=length(v);float q=sin(3.1*p.x+2.*sin(p.z*1.7)+t)*sin(14.*p.z+3.*sin(p.x*1.63)-t*1.7);
    float r=sin(p.z*4.+p.x*1.4+.48*t);
    vec3 blue=mix(vec3(.045,.72,.73),vec3(.045,.38,.74),smoothstep(7.,50.,d)+.12*r);
    blue+=.08*q+smoothstep(.83,1.,q)*vec3(1.,.91,.68);
    blue=mix(blue,vec3(.96,.87,.73),smoothstep(58.,183.,d)*.88);gl_FragColor=vec4(blue,1.);}`}));ft.rotation.x=-Hi/2,ft.position.y=-6.3,o.add(ft);function ct(z,$,Q,vt){g(f,F,z,$+vt*.13,Q,.16,vt*.26,.16);for(let kt=0;kt<3;kt++)A(f,[1790272,3170874,4748597][kt],z+kt*.07,$+vt*(.54+kt*.08),Q,vt*(.18-kt*.02),vt*.8,vt*.19)}function it(z,$,Q,vt=1){for(let kt=0;kt<21;kt++){let H=l()*av,At=vt*l()*.45,at=l()*.32*vt+.1;A(f,p([2186034,6329394,4550958]),z+Math.sin(H)*At,$+at*.4,Q+Math.cos(H)*At,.27*vt,at,.27*vt),A(f,p([12982596,16728695,16760362,X]),z+Math.sin(H)*At,$+at,Q+Math.cos(H)*At,.145*vt,.145*vt,.145*vt)}}function St(z,$,Q,vt,kt,H,At=!1){let at=p([16764035,16756836,16617565,16768920,16772542,15965556]);M(f,at,z,$+kt/2,Q,vt,kt,H),w("roof",f,at,z-vt/2,$+kt,Q,H,H*.234,vt,0,Hi/2);for(let Et of[-1,1]){if(M(f,O,z,$+kt+.23*H/2,Q+Et*H*.25,vt+.32,.22,H*.61,Et*.44),At)for(let It=-vt/2;It<vt/2;It+=.21)g(f,13984054,z+It,$+kt+.23*H/2+.1,Q+Et*H*.25,.145,H*.61,.145,Hi/2+Et*.44);for(let It=1;It<=Math.min(3,Math.floor(kt/2.2));It++){let gt=$+kt+1-It*2.25,Ft=z+Et*vt*.5;M(f,R,Ft,gt,Q,.15,1.38,.91),M(f,B,Ft+Et*.08,gt,Q,.09,1.21,.72);for(let Xt of[-1,1])M(f,N,Ft+Et*.09,gt,Q+Xt*.53,.07,1.19,.32)}for(let It=0;It<(At?3:2);It++){let gt=z+vt*(It/(At?3:2)-(At?.333:.25)),Ft=Q+Et*(H/2+.03);for(let Xt=1;Xt<=Math.min(3,Math.floor(kt/2.2));Xt++){let de=$+kt+1-Xt*2.25;M(f,R,gt,de,Ft,.91,1.38,.14),M(f,B,gt,de,Ft+Et*.09,.72,1.21,.09);for(let ye of[-1,1])M(f,N,gt+ye*.53,de,Ft+Et*.11,.32,1.19,.07);At&&(M(f,R,gt,de,Ft+Et*.15,.04,1.16,.05),M(f,R,gt,de+.11,Ft+Et*.15,.78,.04,.05),M(f,F,gt,de-.62,Ft+Et*.26,.94,.22,.35),it(gt,de-.55,Ft+Et*.25,.84))}}}}for(let z=0;z<49;z++){let $=z*2.4,Q=76+25*l(),vt=6+l()*18;A(f,4548249,Math.cos($)*Q,-6,Math.sin($)*Q,30+l()*27,vt,25)}for(let z=0;z<20;z++){let $=-27+l()*17,Q=-27-l()*16;A(f,13273184,$,-6,Q,10,5+l()*5,10),$<-16&&(St($,-4,Q,3,4+l()*4,3),ct($+1.6,-3,Q,6))}let ee=-9,zt=-36;g(f,R,ee,-3.2,zt,5,6,5);for(let z=0;z<5;z++)g(f,z%2?O:X,ee,.66+z*1.36,zt,2.55-z*.18,1.38,2.55-z*.18);g(f,F,ee,6.8,zt,2.74,.31,2.74),g(f,16768867,ee,7.46,zt,1.43,1.1,1.43);for(let z=0;z<8;z++)g(f,B,ee+.75*Math.sin(z*Hi/4),7.47,zt+.75*Math.cos(z*Hi/4),.07,1.2,.07);T(f,O,ee,8.49,zt,2.44,1.16,2.44),S(f,V,ee,9.12,zt,.3,.38,.3);for(let z=0;z<11;z++){let $=-7+l()*51,Q=-14-l()*45;S(f,F,$,-6.22,Q,3.6,.65,1.15),g(f,F,$,-4.67,Q,.055,3.45,.055),T(f,z%4===0?16225612:X,$+.45,-4.75,Q,1,2.6,.2,0,0,.28),T(f,R,$-.46,-5.1,Q,1.12,1.98,.18,0,0,-.42)}for(let z=0;z<4;z++)for(let $=0;$<9;$++){let Q=-36+$*4.55,vt=-13+z*6.05;Q>-9||(St(Q,-6.4,vt,4.24,(z>0?4+1.95*z:2.8)+1.4*l(),4.32),ct(Q-2,-5,vt+.6,9))}for(let z=0;z<7;z++)St(-14+z*6,-1,9+l(),5.94,6+l()*4,5,!0);for(let z=0;z<8;z++)St(16+z*4,-6.4,-10-l()*7,4,4+z*.28+3*l(),4.5);for(let z=0;z<18;z++){let $=9+3.55*z,Q=-53+Math.sin(z*.48)*2.4,vt=2.4+3*l();A(f,11827020,$,-6,Q,8,vt,10),St($,-6+vt*.37,Q,3.37,3+l()*3,3.5),z%3===0&&ct($+1.55,-5,Q+1.8,6.4),z>2&&z<14&&St($-2,-5,Q-5,3.6,6+l()*4,3.8)}M(f,R,31.5,3,-57,2.3,13,2.3),M(f,X,31.5,9.5,-57,2.65,.35,2.65),M(f,B,31.5,8.2,-55.84,1.08,1.72,.085),T(f,O,31.5,11,-57,3.4,3,3.4),S(f,V,31.5,12.6,-57,.44,.55,.44);let tt=Array.from({length:6},()=>{let z=_(u);return{gull:z,wings:[-1,1].map($=>{let Q=_(z);return S(Q,X,$*.51,0,0,1.1,.074,.24),S(Q,X,$*1.2,-.06,0,.5,.055,.17,0,0,-$*.27),Q})}}),yt=44.4,pt=t?yt:0,qt=t?26*.305:0;function re(z,$){M(f,14459760,z-1,$-5,0,14,9.91,10.5);for(let Q=0;Q<15;Q++)for(let vt=0;vt<20;vt++)M(f,p([14847073,15111266,15637349,15773308]),z-7.65+vt*.7,$-.048,-4.9+Q*.7,.684,.095,.684);for(let Q=0;Q<15;Q++){let vt=z-8+Q;g(f,R,vt,$+.5,-5,.22,1,.22),S(f,R,vt,$+.43,-5,.39,.51,.39),Q%7===0&&(M(f,R,vt,$+.7,-5,.5,1.4,.55),S(f,R,vt,$+1.62,-5,.46,.46,.46))}M(f,R,z-1,$+1.02,-5,14.2,.22,.46);for(let Q of[-7,5])for(let vt of[-4.35,4.28]){g(f,N,z+Q,$+2.1,vt,.21,4.2,.21);for(let kt of[.17,3.75,4.1])g(f,V,z+Q,$+kt,vt,.34,.16,.34);M(f,N,z+Q,$+4.23,0,.34,.29,9.15)}for(let Q=0;Q<10;Q++)M(f,F,z-1,$+4.38,Q-4.5,12.6,.22,.18);for(let Q=0;Q<76;Q++){let vt=l()*12.5-7.25,kt=-4.47+l()*.7,H=l()*.72;A(f,4682027,z+vt,$+3.97+H,kt,1.1,.84,1.4),Q%4===0&&S(f,16761113,z+vt,$+3.46+H,kt,.28,.4,.28),Q%3===0&&it(z+vt,$+3.5+H,kt+.45,1)}for(let Q of[-6.35,4.35,2.95,-4.98]){let vt=-4.25+l()*.5;g(f,12076838,z+Q,$+.38,vt,.74,.8,.74),g(f,15961418,z+Q,$+.72,vt,.88,.2,.88),it(z+Q,$+.8,vt,1.55)}for(let Q of[-7.35,5.36])ct(z+Q,$,-2.96,5.3),ct(z+Q,$,3.62,4.9);M(f,N,z-5.8,$+1.63,-2.1,.15,3.26,.15),M(f,N,z-5.5,$+3.12,-2.1,.99,.15,.15),g(f,V,z-5.14,$+2.74,-2.1,.15,.77,.15),T(f,V,z-5.14,$+2.2,-2.1,.8,.88,.8),g(f,V,z-5.14,$+1.83,-2.1,.9,.12,.9),S(f,F,z-5.14,$+1.71,-2.1,.19,.2,.19)}re(0,0),re(yt,26*.305);let oe=Math.atan(.305);for(let z of[-1.13,1.13])M(f,B,21,13*.305-.7,z,34,.2,.15,0,0,oe);for(let z=0;z<43;z++)M(f,F,5+z*.75,(z*.75-3)*.305-.87,0,.22,.23,3.1,0,0,oe);let ae=_(u,t?34:8,qt,0);M(ae,F,0,-.14,0,4.8,.3,3.4),M(ae,O,0,3.01,0,5.12,.31,3.75),M(ae,R,0,2.77,0,4.84,.25,3.48),g(ae,V,0,3.43,0,.53,.55,.53),S(ae,R,0,3.8,0,.44,.58,.44);for(let z of[-1,1]){M(ae,O,0,.52,z*1.6,4.8,1.04,.18);for(let $=0;$<=4;$++)M(ae,R,-2.34+$*1.17,1.86,z*1.6,.13,1.69,.16);M(ae,V,0,1.05,z*1.6,4.9,.1,.29);for(let $ of[-1,1])M(ae,O,z*2.33,.53,$*1.18,.15,1.03,.94),M(ae,R,z*2.33,1.37,$*.77,.17,2.71,.16),g(ae,V,z*2.46,.51,$*1.17,.4,.11,.4,0,0,Hi/2);M(ae,F,0,.45,z*1.22,4.45,.12,.53)}for(let{type:z,color:$,items:Q}of y.values()){let vt=new Ms(b[z],x.get($),Q.length);Q.forEach((kt,H)=>vt.setMatrixAt(H,kt)),vt.castShadow=vt.receiveShadow=!0,f.add(vt)}y.clear();let ne=_(u,pt,qt+.011,1),ut=_(ne),W=_(ut,0,1.38,0),Y=new Qe(new _n(1,32),new je({color:4397358,transparent:!0,opacity:.24,depthWrite:!1}));Y.rotation.x=-Hi/2,Y.scale.set(.32,.23,1),Y.position.set(0,-.006,.015),ne.add(Y);let bt=16101252,_t=4596258,Rt=14101789,nt=[],mt=[];S(ut,X,0,.92,0,.48,.56,.38),g(ut,N,0,.81,0,.5,.44,.4),T(ut,N,0,.846,0,.72,.64,.61),S(ut,N,0,.65,0,.622,.26,.51);for(let z of[-1,1]){let $=_(ut,z*.139,.615,0);g($,bt,0,-.24,0,.133,.48,.133),g($,X,0,-.416,0,.15,.187,.15),S($,F,0,-.525,.042,.18,.18,.293),nt.push($);let Q=_(ut,.25*z,1,0);S(Q,X,0,-.084,0,.177,.224,.185),g(Q,bt,0,-.26,0,.114,.27,.114),S(Q,bt,0,-.394,0,.132,.154,.127),mt.push(Q),S(W,bt,z*.345,-.02,0,.12,.165,.12),S(W,B,z*.129,-.033,.307,.071,.106,.031),S(W,X,z*.129+.012,-.006,.325,.026,.03,.012),S(W,15958632,z*.2,-.105,.251,.117,.059,.03,0,z*.7)}S(W,bt,0,0,0,.714,.668,.68),S(W,bt,0,-.078,.338,.062,.058,.052);for(let z of[-1,1])S(W,F,z*.023,-.144,.306,.058,.013,.013,0,0,z*.27);S(W,_t,0,.11,-.072,.825,.704,.772),S(W,5910056,-.154,.23,.208,.536,.218,.251,.26,-.1,.3);for(let z=0;z<13;z++){let $=-2.2+z*4.4/12;S(W,z%3===0?5711910:_t,Math.sin($)*.31,-.008,-.305*Math.cos($),.229,.64,.19,-.15,0,-.17*Math.sin($))}g(ut,Rt,0,1.125,0,.496,.121,.452);let Bt=[0,1].map(z=>{let $=_(ut,.1*z,1.11,-.19);return S($,Rt,0,-.02,-.34,.145,.069,.76),$});M(ut,14516761,.221,.685,-.17,.322,.264,.174,0,.24,-.12),M(ut,F,.225,.735,-.173,.33,.018,.2,0,.24,-.12),M(ut,F,.04,.938,-.194,.045,.61,.031,0,0,.647),M(ut,V,.225,.714,-.28,.079,.086,.032),ne.rotation.y=Hi;let k=t?.35:.04,Ht=.19,Nt=null,P=0,E=0,q=-1,K=!1,ot=!1,Lt=new Set(["arrowleft","arrowright","arrowup","arrowdown","a","d","w","s","q","e"]),Ot=new G,dt=document.getElementById("lookHint"),xt=matchMedia("(prefers-reduced-motion: reduce)").matches,Ut="WASD to walk \xB7 Q/E or drag to turn";n.onpointerdown=z=>{n.setPointerCapture(z.pointerId),Nt=[z.clientX,z.clientY]},n.onpointermove=z=>{Nt&&(k-=(z.clientX-Nt[0])*5/n.clientWidth,Ht=yf(Ht+(z.clientY-Nt[1])*3/n.clientHeight,-.09,.76),Nt=[z.clientX,z.clientY])},n.onlostpointercapture=()=>{Nt=null};let se={key:z=>Lt.has(z),get riding(){return q>=0},ride(){q=0,k=0,Ht=.19,ne.visible=!1},update(z,$){if(ot)return;P+=z,ft.material.uniforms.t.value=xt?0:P,tt.forEach(({gull:At,wings:at},Et)=>{let It=Et*.36+(xt?0:P*.103);At.position.set(14+29*Math.sin(It),4+Et*.71+Math.sin(It*4),-32+7*Math.cos(It+Et)),At.rotation.y=Math.atan2(7*Math.sin(It+Et),29*Math.cos(It)),at.forEach((gt,Ft)=>gt.rotation.z=(Ft?1:-1)*(.24+.25*Math.cos(It*38)))});let Q=(At,at)=>Number($.has(At))-Number($.has(at));k+=Q("q","e")*z*1.85;let vt=ne.position,kt=Math.cos(k),H=Math.sin(k);if(q<0){let At=Q("d","a")+Q("arrowright","arrowleft"),at=Q("s","w")+Q("arrowdown","arrowup"),Et=Math.max(1,Math.hypot(At,at)),It=(kt*At+H*at)/Et,gt=(kt*at-H*At)/Et,Ft=yf(vt.x+z*It*3.65,pt-6.96,pt+4.8),Xt=yf(vt.z+z*gt*3.65,-3.17,4.34),de=Math.hypot(Ft-vt.x,Xt-vt.z);if(de>1e-4){let Be=Math.atan2(It,gt)-ne.rotation.y;ne.rotation.y+=Math.atan2(Math.sin(Be),Math.cos(Be))*Math.min(1,z*15);let ii=Math.floor(E/Hi);E+=de*4.16,Math.floor(E/Hi)!==ii&&i(),vt.set(Ft,qt+.011,Xt)}let ye=de>1e-4?1:0;for(let Be=0;Be<2;Be++)nt[Be].rotation.x=ye*Math.sin(E+Be*Hi)*.55,mt[Be].rotation.x=-nt[Be].rotation.x*.77,Bt[Be].rotation.x=-.32+.14*Be+.19*ye+(xt?0:.092*Math.sin(P*4+Be)),Bt[Be].rotation.y=.43-.21*Be+(xt?0:.13*Math.sin(P*3));ut.position.y=Math.abs(Math.sin(E))*.055*ye+(xt?0:.009*Math.sin(P*2.6));let mn=Math.hypot(Ft-pt+5.14,Xt+2.1)<1.35;mn!==K&&(mn&&s(),dt.textContent=mn?"The bell carries all the way across Mirella Bay.":Ut,K=mn);let sn=Math.cos(Ht),We=5.15;!t&&H>.01&&(We=Math.min(We,(pt+5.25-Ft)/(sn*H))),t&&H<-.01&&(We=Math.min(We,(pt-7.74-Ft)/(sn*H))),Ht>.1&&(We=Math.min(We,2.57/Math.sin(Ht))),kt>.01&&(We=Math.min(We,(5.8-Xt)/(sn*kt))),We=Math.max(We,.39);let Si=1.16+Math.max(0,2.2-We)*.22;Ot.set(Ft,vt.y+Si,Xt),a.position.set(Ft+H*sn*We,vt.y+Si+Math.sin(Ht)*We,Xt+kt*sn*We),ne.visible=We>1.1}else{q+=z;let At=yf(q/7,0,1),at=At*At*(3-2*At),Et=(t?1-at:at)*26;if(ae.position.set(8+Et,Et*.305,0),a.position.set(ae.position.x+.585,ae.position.y+1.86,.02),Ot.set(a.position.x-H,a.position.y-Math.sin(Ht),a.position.z-kt),At===1){e();return}}a.lookAt(Ot),rt.position.copy(a.position),c.position.set(a.position.x+25,24+qt,10),c.target.position.set(a.position.x,qt,0),r.render(o,a)},stop(){ot=!0;for(let z of Object.values(b))z.dispose();for(let z of x.values())z.dispose();for(let z of[rt,ft])z.geometry.dispose(),z.material.dispose();f.children.forEach(z=>z.dispose()),Y.geometry.dispose(),Y.material.dispose(),c.dispose(),r.dispose(),r.forceContextLoss()}};return se.update(0,new Set),se}return J1(lv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
