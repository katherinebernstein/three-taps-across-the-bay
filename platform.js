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
var Platform=(()=>{var vf=Object.defineProperty;var U1=Object.getOwnPropertyDescriptor;var F1=Object.getOwnPropertyNames;var O1=Object.prototype.hasOwnProperty;var B1=(n,t)=>{for(var e in t)vf(n,e,{get:t[e],enumerable:!0})},z1=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of F1(t))!O1.call(n,s)&&s!==e&&vf(n,s,{get:()=>t[s],enumerable:!(i=U1(t,s))||i.enumerable});return n};var k1=n=>z1(vf({},"__esModule",{value:!0}),n);var qy={};B1(qy,{create:()=>Yy,loadArt:()=>gd,loggia:()=>V0,town:()=>C1});var ip=0,ou=1,sp=2;var ts=1,rp=2,Go=3,mi=0,Gn=1,Le=2,Ss=0,Xs=1,bs=2,au=3,cu=4,op=5;var pr=100,ap=101,cp=102,lp=103,hp=104,fp=200,up=201,dp=202,pp=203,ll=204,hl=205,mp=206,gp=207,xp=208,_p=209,yp=210,vp=211,Mp=212,Sp=213,bp=214,fl=0,ul=1,dl=2,zr=3,pl=4,ml=5,gl=6,xl=7,tc=0,wp=1,Tp=2,es=0,lu=1,hu=2,fu=3,uu=4,du=5,pu=6,mu=7;var gu=300,vr=301,Hr=302,Wl=303,Xl=304,ec=306,Ri=1e3,ms=1001,qn=1002,Nn=1003,Ap=1004;var nc=1005;var zn=1006,Yl=1007;var Mr=1008;var ci=1009,xu=1010,_u=1011,Vo=1012,ql=1013,ns=1014,Li=1015,ws=1016,Zl=1017,Jl=1018,Ho=1020,yu=35902,vu=35899,Mu=1021,Su=1022,Di=1023,_s=1026,Sr=1027,$l=1028,Kl=1029,br=1030,jl=1031;var Ql=1033,ic=33776,sc=33777,rc=33778,oc=33779,th=35840,eh=35841,nh=35842,ih=35843,sh=36196,rh=37492,oh=37496,ah=37488,ch=37489,ac=37490,lh=37491,hh=37808,fh=37809,uh=37810,dh=37811,ph=37812,mh=37813,gh=37814,xh=37815,_h=37816,yh=37817,vh=37818,Mh=37819,Sh=37820,bh=37821,wh=36492,Th=36494,Ah=36495,Eh=36283,Ch=36284,cc=36285,Rh=36286;var wa=2300,_l=2301,cl=2302,qf=2303,Zf=2400,Jf=2401,$f=2402;var Ep=3200;var Wo=0,Cp=1,Zs="",sn="srgb",Ta="srgb-linear",Aa="linear",ze="srgb";var Or=7680;var Kf=519,Rp=512,Pp=513,Ip=514,Ph=515,Lp=516,Dp=517,Ih=518,Np=519,yl=35044;var bu="300 es",Zi=2e3,Ao=2001;function G1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function V1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Up(){let n=Ea("canvas");return n.style.display="block",n}var wd={},Eo=null;function Ca(...n){let t="THREE."+n.shift();Eo?Eo("log",t,...n):console.log(t,...n)}function Fp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ue(...n){n=Fp(n);let t="THREE."+n.shift();if(Eo)Eo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=Fp(n);let t="THREE."+n.shift();if(Eo)Eo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Br(...n){let t=n.join(" ");t in wd||(wd[t]=!0,ue(...n))}function Op(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Bp={[fl]:ul,[dl]:gl,[pl]:xl,[zr]:ml,[ul]:fl,[gl]:dl,[xl]:pl,[ml]:zr},ys=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,va=Math.PI/180,Co=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[e&63|128]+Xn[e>>8&255]+"-"+Xn[e>>16&255]+Xn[e>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function wu(n,t){return(n%t+t)%t}function H1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function W1(n,t,e){return n!==t?(e-n)/(t-n):0}function Ma(n,t,e){return(1-e)*n+e*t}function X1(n,t,e,i){return Ma(n,t,1-Math.exp(-e*i))}function Y1(n,t=1){return t-Math.abs(wu(n,t*2)-t)}function q1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Z1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function J1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $1(n,t){return n+Math.random()*(t-n)}function K1(n){return n*(.5-Math.random())}function j1(n){n!==void 0&&(Td=n);let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Q1(n){return n*va}function tm(n){return n*Co}function em(n){return(n&n-1)===0&&n!==0}function nm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function im(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),d=o((t+i)/2),h=r((t-i)/2),p=o((t-i)/2),u=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":n.set(a*d,c*h,c*p,a*l);break;case"YZY":n.set(c*p,a*d,c*h,a*l);break;case"ZXZ":n.set(c*h,c*p,a*d,a*l);break;case"XZX":n.set(a*d,c*f,c*u,a*l);break;case"YXY":n.set(c*u,a*d,c*f,a*l);break;case"ZYZ":n.set(c*f,c*u,a*d,a*l);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ni={DEG2RAD:va,RAD2DEG:Co,generateUUID:xs,clamp:Ae,euclideanModulo:wu,mapLinear:H1,inverseLerp:W1,lerp:Ma,damp:X1,pingpong:Y1,smoothstep:q1,smootherstep:Z1,randInt:J1,randFloat:$1,randFloatSpread:K1,seededRandom:j1,degToRad:Q1,radToDeg:tm,isPowerOfTwo:em,ceilPowerOfTwo:nm,floorPowerOfTwo:im,setQuaternionFromProperEuler:sm,normalize:Ge,denormalize:qi},At=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],d=i[s+2],h=i[s+3],p=r[o+0],u=r[o+1],f=r[o+2],S=r[o+3];if(h!==S||c!==p||l!==u||d!==f){let g=c*p+l*u+d*f+h*S;g<0&&(p=-p,u=-u,f=-f,S=-S,g=-g);let x=1-a;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);x=Math.sin(x*y)/_,a=Math.sin(a*y)/_,c=c*x+p*a,l=l*x+u*a,d=d*x+f*a,h=h*x+S*a}else{c=c*x+p*a,l=l*x+u*a,d=d*x+f*a,h=h*x+S*a;let y=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=y,l*=y,d*=y,h*=y}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],d=i[s+3],h=r[o],p=r[o+1],u=r[o+2],f=r[o+3];return t[e]=a*f+d*h+c*u-l*p,t[e+1]=c*f+d*p+l*h-a*u,t[e+2]=l*f+d*u+a*p-c*h,t[e+3]=d*f-a*h-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(s/2),h=a(r/2),p=c(i/2),u=c(s/2),f=c(r/2);switch(o){case"XYZ":this._x=p*d*h+l*u*f,this._y=l*u*h-p*d*f,this._z=l*d*f+p*u*h,this._w=l*d*h-p*u*f;break;case"YXZ":this._x=p*d*h+l*u*f,this._y=l*u*h-p*d*f,this._z=l*d*f-p*u*h,this._w=l*d*h+p*u*f;break;case"ZXY":this._x=p*d*h-l*u*f,this._y=l*u*h+p*d*f,this._z=l*d*f+p*u*h,this._w=l*d*h-p*u*f;break;case"ZYX":this._x=p*d*h-l*u*f,this._y=l*u*h+p*d*f,this._z=l*d*f-p*u*h,this._w=l*d*h+p*u*f;break;case"YZX":this._x=p*d*h+l*u*f,this._y=l*u*h+p*d*f,this._z=l*d*f-p*u*h,this._w=l*d*h-p*u*f;break;case"XZY":this._x=p*d*h-l*u*f,this._y=l*u*h-p*d*f,this._z=l*d*f+p*u*h,this._w=l*d*h+p*u*f;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],p=i+a+h;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(d-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>h){let u=2*Math.sqrt(1+i-a-h);this._w=(d-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-i-h);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+d)/u}else{let u=2*Math.sqrt(1+h-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=i*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-i*l,this._z=r*d+o*l+i*c-s*a,this._w=o*d-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),d=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*d,this.y=i+c*d+a*l-r*h,this.z=s+c*h+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mf.copy(this).projectOnVector(t),this.sub(Mf)}reflect(t){return this.sub(Mf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mf=new k,Ad=new Pi,pe=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],h=i[7],p=i[2],u=i[5],f=i[8],S=s[0],g=s[3],x=s[6],y=s[1],_=s[4],v=s[7],w=s[2],M=s[5],b=s[8];return r[0]=o*S+a*y+c*w,r[3]=o*g+a*_+c*M,r[6]=o*x+a*v+c*b,r[1]=l*S+d*y+h*w,r[4]=l*g+d*_+h*M,r[7]=l*x+d*v+h*b,r[2]=p*S+u*y+f*w,r[5]=p*g+u*_+f*M,r[8]=p*x+u*v+f*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-i*r*d+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*o-a*l,p=a*c-d*r,u=l*r-o*c,f=e*h+i*p+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/f;return t[0]=h*S,t[1]=(s*l-d*i)*S,t[2]=(a*i-s*o)*S,t[3]=p*S,t[4]=(d*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=u*S,t[7]=(i*c-l*e)*S,t[8]=(o*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sf.makeScale(t,e)),this}rotate(t){return Br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sf.makeRotation(-t)),this}translate(t,e){return Br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sf=new pe,Ed=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){let n={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=To(s.r),s.g=To(s.g),s.b=To(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zs?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Br("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Br("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ta]:{primaries:t,whitePoint:i,transfer:Aa,toXYZ:Ed,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:Ed,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}var Re=rm();function Ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function To(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ao,vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ao===void 0&&(ao=Ea("canvas")),ao.width=t.width,ao.height=t.height;let s=ao.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ao}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ws(e[i]/255)*255):e[i]=Ws(e[i]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},om=0,Ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bf(s[o].image)):r.push(bf(s[o]))}else r=bf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function bf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var am=0,wf=new k,Pn=class n extends ys{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ms,s=ms,r=zn,o=Mr,a=Di,c=ci,l=n.DEFAULT_ANISOTROPY,d=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=xs(),this.name="",this.source=new Ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(wf).x}get height(){return this.source.getSize(wf).y}get depth(){return this.source.getSize(wf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case qn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case qn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=gu;Pn.DEFAULT_ANISOTROPY=1;var Ye=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],d=c[4],h=c[8],p=c[1],u=c[5],f=c[9],S=c[2],g=c[6],x=c[10];if(Math.abs(d-p)<.01&&Math.abs(h-S)<.01&&Math.abs(f-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+S)<.1&&Math.abs(f+g)<.1&&Math.abs(l+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(u+1)/2,w=(x+1)/2,M=(d+p)/4,b=(h+S)/4,m=(f+g)/4;return _>v&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=b/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=m/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=b/r,s=m/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-f)*(g-f)+(h-S)*(h-S)+(p-d)*(p-d));return Math.abs(y)<.001&&(y=1),this.x=(g-f)/y,this.y=(h-S)/y,this.z=(p-d)/y,this.w=Math.acos((l+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends ys{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Pn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ro(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Ml{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ra=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ve=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,d,h,p,u,f,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,d,h,p,u,f,S,g)}set(t,e,i,s,r,o,a,c,l,d,h,p,u,f,S,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=d,x[10]=h,x[14]=p,x[3]=u,x[7]=f,x[11]=S,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/co.setFromMatrixColumn(t,0).length(),r=1/co.setFromMatrixColumn(t,1).length(),o=1/co.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let p=o*d,u=o*h,f=a*d,S=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=u+f*l,e[5]=p-S*l,e[9]=-a*c,e[2]=S-p*l,e[6]=f+u*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*d,u=c*h,f=l*d,S=l*h;e[0]=p+S*a,e[4]=f*a-u,e[8]=o*l,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=u*a-f,e[6]=S+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*d,u=c*h,f=l*d,S=l*h;e[0]=p-S*a,e[4]=-o*h,e[8]=f+u*a,e[1]=u+f*a,e[5]=o*d,e[9]=S-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*d,u=o*h,f=a*d,S=a*h;e[0]=c*d,e[4]=f*l-u,e[8]=p*l+S,e[1]=c*h,e[5]=S*l+p,e[9]=u*l-f,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,u=o*l,f=a*c,S=a*l;e[0]=c*d,e[4]=S-p*h,e[8]=f*h+u,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=u*h+f,e[10]=p-S*h}else if(t.order==="XZY"){let p=o*c,u=o*l,f=a*c,S=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=p*h+S,e[5]=o*d,e[9]=u*h-f,e[2]=f*h-u,e[6]=a*d,e[10]=S*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,lm)}lookAt(t,e,i){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),cr.crossVectors(i,di),cr.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),cr.crossVectors(i,di)),cr.normalize(),Fc.crossVectors(di,cr),s[0]=cr.x,s[4]=Fc.x,s[8]=di.x,s[1]=cr.y,s[5]=Fc.y,s[9]=di.y,s[2]=cr.z,s[6]=Fc.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],h=i[5],p=i[9],u=i[13],f=i[2],S=i[6],g=i[10],x=i[14],y=i[3],_=i[7],v=i[11],w=i[15],M=s[0],b=s[4],m=s[8],T=s[12],A=s[1],C=s[5],R=s[9],N=s[13],O=s[2],F=s[6],V=s[10],G=s[14],X=s[3],rt=s[7],ft=s[11],ct=s[15];return r[0]=o*M+a*A+c*O+l*X,r[4]=o*b+a*C+c*F+l*rt,r[8]=o*m+a*R+c*V+l*ft,r[12]=o*T+a*N+c*G+l*ct,r[1]=d*M+h*A+p*O+u*X,r[5]=d*b+h*C+p*F+u*rt,r[9]=d*m+h*R+p*V+u*ft,r[13]=d*T+h*N+p*G+u*ct,r[2]=f*M+S*A+g*O+x*X,r[6]=f*b+S*C+g*F+x*rt,r[10]=f*m+S*R+g*V+x*ft,r[14]=f*T+S*N+g*G+x*ct,r[3]=y*M+_*A+v*O+w*X,r[7]=y*b+_*C+v*F+w*rt,r[11]=y*m+_*R+v*V+w*ft,r[15]=y*T+_*N+v*G+w*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],p=t[10],u=t[14],f=t[3],S=t[7],g=t[11],x=t[15],y=c*u-l*p,_=a*u-l*h,v=a*p-c*h,w=o*u-l*d,M=o*p-c*d,b=o*h-a*d;return e*(S*y-g*_+x*v)-i*(f*y-g*w+x*M)+s*(f*_-S*w+x*b)-r*(f*v-S*M+g*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],d=t[10];return e*(o*d-a*l)-i*(r*d-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],p=t[10],u=t[11],f=t[12],S=t[13],g=t[14],x=t[15],y=e*a-i*o,_=e*c-s*o,v=e*l-r*o,w=i*c-s*a,M=i*l-r*a,b=s*l-r*c,m=d*S-h*f,T=d*g-p*f,A=d*x-u*f,C=h*g-p*S,R=h*x-u*S,N=p*x-u*g,O=y*N-_*R+v*C+w*A-M*T+b*m;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=(a*N-c*R+l*C)*F,t[1]=(s*R-i*N-r*C)*F,t[2]=(S*b-g*M+x*w)*F,t[3]=(p*M-h*b-u*w)*F,t[4]=(c*A-o*N-l*T)*F,t[5]=(e*N-s*A+r*T)*F,t[6]=(g*v-f*b-x*_)*F,t[7]=(d*b-p*v+u*_)*F,t[8]=(o*R-a*A+l*m)*F,t[9]=(i*A-e*R-r*m)*F,t[10]=(f*M-S*v+x*y)*F,t[11]=(h*v-d*M-u*y)*F,t[12]=(a*T-o*C-c*m)*F,t[13]=(e*C-i*T+s*m)*F,t[14]=(S*_-f*w-g*y)*F,t[15]=(d*w-h*_+p*y)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+i,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,h=a+a,p=r*l,u=r*d,f=r*h,S=o*d,g=o*h,x=a*h,y=c*l,_=c*d,v=c*h,w=i.x,M=i.y,b=i.z;return s[0]=(1-(S+x))*w,s[1]=(u+v)*w,s[2]=(f-_)*w,s[3]=0,s[4]=(u-v)*M,s[5]=(1-(p+x))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(f+_)*b,s[9]=(g-y)*b,s[10]=(1-(p+S))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=co.set(s[0],s[1],s[2]).length(),a=co.set(s[4],s[5],s[6]).length(),c=co.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wi.copy(this);let l=1/o,d=1/a,h=1/c;return Wi.elements[0]*=l,Wi.elements[1]*=l,Wi.elements[2]*=l,Wi.elements[4]*=d,Wi.elements[5]*=d,Wi.elements[6]*=d,Wi.elements[8]*=h,Wi.elements[9]*=h,Wi.elements[10]*=h,e.setFromRotationMatrix(Wi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Zi,c=!1){let l=this.elements,d=2*r/(e-t),h=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),f,S;if(c)f=r/(o-r),S=o*r/(o-r);else if(a===Zi)f=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Ao)f=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Zi,c=!1){let l=this.elements,d=2/(e-t),h=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),f,S;if(c)f=1/(o-r),S=o/(o-r);else if(a===Zi)f=-2/(o-r),S=-(o+r)/(o-r);else if(a===Ao)f=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=f,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},co=new k,Wi=new ve,cm=new k(0,0,0),lm=new k(1,1,1),cr=new k,Fc=new k,di=new k,Rd=new ve,Pd=new Pi,Ji=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hm=0,Id=new k,lo=new Pi,Bs=new ve,Oc=new k,ha=new k,fm=new k,um=new Pi,Ld=new k(1,0,0),Dd=new k(0,1,0),Nd=new k(0,0,1),Ud={type:"added"},dm={type:"removed"},ho={type:"childadded",child:null},Tf={type:"childremoved",child:null},xn=class n extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Ji,i=new Pi,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new pe}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(Ld,t)}rotateY(t){return this.rotateOnAxis(Dd,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ld,t)}translateY(t){return this.translateOnAxis(Dd,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oc.copy(t):Oc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bs.lookAt(ha,Oc,this.up):Bs.lookAt(Oc,ha,this.up),this.quaternion.setFromRotationMatrix(Bs),s&&(Bs.extractRotation(s.matrixWorld),lo.setFromRotationMatrix(Bs),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ud),ho.child=t,this.dispatchEvent(ho),ho.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dm),Tf.child=t,this.dispatchEvent(Tf),Tf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ud),ho.child=t,this.dispatchEvent(ho),ho.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),h=o(t.shapes),p=o(t.skeletons),u=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};xn.DEFAULT_UP=new k(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,i),x=this._getHandJoint(l,S);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=d.position.distanceTo(h.position),u=.02,f=.005;l.inputState.pinching&&p>u+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},Bc={h:0,s:0,l:0};function Af(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=wu(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Af(o,r,t+1/3),this.g=Af(o,r,t),this.b=Af(o,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=zp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}copyLinearToSRGB(t){return this.r=To(t.r),this.g=To(t.g),this.b=To(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Re.workingToColorSpace(Yn.copy(this),t),Math.round(Ae(Yn.r*255,0,255))*65536+Math.round(Ae(Yn.g*255,0,255))*256+Math.round(Ae(Yn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(Yn.copy(this),e);let i=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=sn){Re.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,i=Yn.g,s=Yn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(lr),this.setHSL(lr.h+t,lr.s+e,lr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(lr),t.getHSL(Bc);let i=Ma(lr.h,Bc.h,e),s=Ma(lr.s,Bc.s,e),r=Ma(lr.l,Bc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Zt;Zt.NAMES=zp;var Pa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ia=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$i=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new k,zs=new k,Ef=new k,ks=new k,fo=new k,uo=new k,Fd=new k,Cf=new k,Rf=new k,Pf=new k,If=new Ye,Lf=new Ye,Df=new Ye,Hs=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xi.subVectors(t,e),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xi.subVectors(s,e),zs.subVectors(i,e),Ef.subVectors(t,e);let o=Xi.dot(Xi),a=Xi.dot(zs),c=Xi.dot(Ef),l=zs.dot(zs),d=zs.dot(Ef),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,u=(l*c-a*d)*p,f=(o*d-a*c)*p;return r.set(1-u-f,f,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ks)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ks.x),c.addScaledVector(o,ks.y),c.addScaledVector(a,ks.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return If.setScalar(0),Lf.setScalar(0),Df.setScalar(0),If.fromBufferAttribute(t,e),Lf.fromBufferAttribute(t,i),Df.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(If,r.x),o.addScaledVector(Lf,r.y),o.addScaledVector(Df,r.z),o}static isFrontFacing(t,e,i,s){return Xi.subVectors(i,e),zs.subVectors(t,e),Xi.cross(zs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),Xi.cross(zs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,i),uo.subVectors(r,i),Cf.subVectors(t,i);let c=fo.dot(Cf),l=uo.dot(Cf);if(c<=0&&l<=0)return e.copy(i);Rf.subVectors(t,s);let d=fo.dot(Rf),h=uo.dot(Rf);if(d>=0&&h<=d)return e.copy(s);let p=c*h-d*l;if(p<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(fo,o);Pf.subVectors(t,r);let u=fo.dot(Pf),f=uo.dot(Pf);if(f>=0&&u<=f)return e.copy(r);let S=u*l-c*f;if(S<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(i).addScaledVector(uo,a);let g=d*f-u*h;if(g<=0&&h-d>=0&&u-f>=0)return Fd.subVectors(r,s),a=(h-d)/(h-d+(u-f)),e.copy(s).addScaledVector(Fd,a);let x=1/(g+S+p);return o=S*x,a=p*x,e.copy(i).addScaledVector(fo,o).addScaledVector(uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vs=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yi):Yi.fromBufferAttribute(r,o),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zc.copy(i.boundingBox)),zc.applyMatrix4(t.matrixWorld),this.union(zc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),kc.subVectors(this.max,fa),po.subVectors(t.a,fa),mo.subVectors(t.b,fa),go.subVectors(t.c,fa),hr.subVectors(mo,po),fr.subVectors(go,mo),Dr.subVectors(po,go);let e=[0,-hr.z,hr.y,0,-fr.z,fr.y,0,-Dr.z,Dr.y,hr.z,0,-hr.x,fr.z,0,-fr.x,Dr.z,0,-Dr.x,-hr.y,hr.x,0,-fr.y,fr.x,0,-Dr.y,Dr.x,0];return!Nf(e,po,mo,go,kc)||(e=[1,0,0,0,1,0,0,0,1],!Nf(e,po,mo,go,kc))?!1:(Gc.crossVectors(hr,fr),e=[Gc.x,Gc.y,Gc.z],Nf(e,po,mo,go,kc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gs=[new k,new k,new k,new k,new k,new k,new k,new k],Yi=new k,zc=new vs,po=new k,mo=new k,go=new k,hr=new k,fr=new k,Dr=new k,fa=new k,kc=new k,Gc=new k,Nr=new k;function Nf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Nr.fromArray(n,r);let a=s.x*Math.abs(Nr.x)+s.y*Math.abs(Nr.y)+s.z*Math.abs(Nr.z),c=t.dot(Nr),l=e.dot(Nr),d=i.dot(Nr);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var bn=new k,Vc=new At,mm=0,gn=class extends ys{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yl,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vc.fromBufferAttribute(this,e),Vc.applyMatrix3(t),this.setXY(e,Vc.x,Vc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var La=class extends gn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Da=class extends gn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends gn{constructor(t,e,i){super(new Float32Array(t),e,i)}},gm=new vs,ua=new k,Uf=new k,mr=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):gm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ua,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(Uf)),this.expandByPoint(ua.copy(t.center).sub(Uf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xm=0,Ei=new ve,Ff=new xn,xo=new k,pi=new vs,da=new vs,Dn=new k,$e=class n extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G1(t)?Da:La)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,i){return Ei.makeTranslation(t,e,i),this.applyMatrix4(Ei),this}scale(t,e,i){return Ei.makeScale(t,e,i),this.applyMatrix4(Ei),this}lookAt(t){return Ff.lookAt(t),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];da.setFromBufferAttribute(a),this.morphTargetsRelative?(Dn.addVectors(pi.min,da.min),pi.expandByPoint(Dn),Dn.addVectors(pi.max,da.max),pi.expandByPoint(Dn)):(pi.expandByPoint(da.min),pi.expandByPoint(da.max))}pi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Dn.fromBufferAttribute(a,l),c&&(xo.fromBufferAttribute(t,l),Dn.add(xo)),s=Math.max(s,i.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let m=0;m<i.count;m++)a[m]=new k,c[m]=new k;let l=new k,d=new k,h=new k,p=new At,u=new At,f=new At,S=new k,g=new k;function x(m,T,A){l.fromBufferAttribute(i,m),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,A),p.fromBufferAttribute(r,m),u.fromBufferAttribute(r,T),f.fromBufferAttribute(r,A),d.sub(l),h.sub(l),u.sub(p),f.sub(p);let C=1/(u.x*f.y-f.x*u.y);isFinite(C)&&(S.copy(d).multiplyScalar(f.y).addScaledVector(h,-u.y).multiplyScalar(C),g.copy(h).multiplyScalar(u.x).addScaledVector(d,-f.x).multiplyScalar(C),a[m].add(S),a[T].add(S),a[A].add(S),c[m].add(g),c[T].add(g),c[A].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let m=0,T=y.length;m<T;++m){let A=y[m],C=A.start,R=A.count;for(let N=C,O=C+R;N<O;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new k,v=new k,w=new k,M=new k;function b(m){w.fromBufferAttribute(s,m),M.copy(w);let T=a[m];_.copy(T),_.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(M,T);let C=v.dot(c[m])<0?-1:1;o.setXYZW(m,_.x,_.y,_.z,C)}for(let m=0,T=y.length;m<T;++m){let A=y[m],C=A.start,R=A.count;for(let N=C,O=C+R;N<O;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,d=new k,h=new k;if(t)for(let p=0,u=t.count;p<u;p+=3){let f=t.getX(p+0),S=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,g),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(i,f),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,g),a.add(d),c.add(d),l.add(d),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,h=a.normalized,p=new l.constructor(c.length*d),u=0,f=0;for(let S=0,g=c.length;S<g;S++){a.isInterleavedBufferAttribute?u=c[S]*a.data.stride+a.offset:u=c[S]*d;for(let x=0;x<d;x++)p[f++]=l[u++]}return new gn(p,d,h)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,h=l.length;d<h;d++){let p=l[d],u=t(p,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,p=l.length;h<p;h++){let u=l[h];d.push(u.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],h=r[l];for(let p=0,u=h.length;p<u;p++)d.push(h[p].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yl,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$n=new k,Lo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=qi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_m=0,Ki=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=Xs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=hl,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==hl&&(i.blendDst=this.blendDst),this.blendEquation!==pr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ys=class extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_o,pa=new k,yo=new k,vo=new k,Mo=new At,ma=new At,kp=new ve,Hc=new k,ga=new k,Wc=new k,Od=new At,Of=new At,Bd=new At,gr=class extends xn{constructor(t=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",_o===void 0){_o=new $e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Na(e,5);_o.setIndex([0,1,2,0,2,3]),_o.setAttribute("position",new Lo(i,3,0,!1)),_o.setAttribute("uv",new Lo(i,2,3,!1))}this.geometry=_o,this.material=t,this.center=new At(.5,.5),this.count=1}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yo.setFromMatrixScale(this.matrixWorld),kp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yo.multiplyScalar(-vo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Xc(Hc.set(-.5,-.5,0),vo,o,yo,s,r),Xc(ga.set(.5,-.5,0),vo,o,yo,s,r),Xc(Wc.set(.5,.5,0),vo,o,yo,s,r),Od.set(0,0),Of.set(1,0),Bd.set(1,1);let a=t.ray.intersectTriangle(Hc,ga,Wc,!1,pa);if(a===null&&(Xc(ga.set(-.5,.5,0),vo,o,yo,s,r),Of.set(0,1),a=t.ray.intersectTriangle(Hc,Wc,ga,!1,pa),a===null))return;let c=t.ray.origin.distanceTo(pa);c<t.near||c>t.far||e.push({distance:c,point:pa.clone(),uv:Hs.getInterpolation(pa,Hc,ga,Wc,Od,Of,Bd,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Xc(n,t,e,i,s,r){Mo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ma.x=r*Mo.x-s*Mo.y,ma.y=s*Mo.x+r*Mo.y):ma.copy(Mo),n.copy(t),n.x+=ma.x,n.y+=ma.y,n.applyMatrix4(kp)}var Vs=new k,Bf=new k,Yc=new k,ur=new k,zf=new k,qc=new k,kf=new k,Ua=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vs.copy(this.origin).addScaledVector(this.direction,e),Vs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bf.copy(t).add(e).multiplyScalar(.5),Yc.copy(e).sub(t).normalize(),ur.copy(this.origin).sub(Bf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yc),a=ur.dot(this.direction),c=-ur.dot(Yc),l=ur.lengthSq(),d=Math.abs(1-o*o),h,p,u,f;if(d>0)if(h=o*c-a,p=o*a-c,f=r*d,h>=0)if(p>=-f)if(p<=f){let S=1/d;h*=S,p*=S,u=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),u=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),u=-h*h+p*(p+2*c)+l;else p<=-f?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+p*(p+2*c)+l):p<=f?(h=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),u=-h*h+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bf).addScaledVector(Yc,p),u}intersectSphere(t,e){Vs.subVectors(t.center,this.origin);let i=Vs.dot(this.direction),s=Vs.dot(Vs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),d>=0?(r=(t.min.y-p.y)*d,o=(t.max.y-p.y)*d):(r=(t.max.y-p.y)*d,o=(t.min.y-p.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-p.z)*h,c=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,c=(t.min.z-p.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vs)!==null}intersectTriangle(t,e,i,s,r){zf.subVectors(e,t),qc.subVectors(i,t),kf.crossVectors(zf,qc);let o=this.direction.dot(kf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ur.subVectors(this.origin,t);let c=a*this.direction.dot(qc.crossVectors(ur,qc));if(c<0)return null;let l=a*this.direction.dot(zf.cross(ur));if(l<0||c+l>o)return null;let d=-a*ur.dot(kf);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zd=new ve,Ur=new Ua,Zc=new mr,kd=new k,Jc=new k,$c=new k,Kc=new k,Gf=new k,jc=new k,Gd=new k,Qc=new k,je=class extends xn{constructor(t=new $e,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){jc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],h=r[c];d!==0&&(Gf.fromBufferAttribute(h,t),o?jc.addScaledVector(Gf,d):jc.addScaledVector(Gf.sub(e),d))}e.add(jc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zc.copy(i.boundingSphere),Zc.applyMatrix4(r),Ur.copy(t.ray).recast(t.near),!(Zc.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(Zc,kd)===null||Ur.origin.distanceToSquared(kd)>(t.far-t.near)**2))&&(zd.copy(r).invert(),Ur.copy(t.ray).applyMatrix4(zd),!(i.boundingBox!==null&&Ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ur)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,S=p.length;f<S;f++){let g=p[f],x=o[g.materialIndex],y=Math.max(g.start,u.start),_=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,w=_;v<w;v+=3){let M=a.getX(v),b=a.getX(v+1),m=a.getX(v+2);s=tl(this,x,t,i,l,d,h,M,b,m),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),S=Math.min(a.count,u.start+u.count);for(let g=f,x=S;g<x;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=tl(this,o,t,i,l,d,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,S=p.length;f<S;f++){let g=p[f],x=o[g.materialIndex],y=Math.max(g.start,u.start),_=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,w=_;v<w;v+=3){let M=v,b=v+1,m=v+2;s=tl(this,x,t,i,l,d,h,M,b,m),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),S=Math.min(c.count,u.start+u.count);for(let g=f,x=S;g<x;g+=3){let y=g,_=g+1,v=g+2;s=tl(this,o,t,i,l,d,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ym(n,t,e,i,s,r,o,a){let c;if(t.side===Gn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===mi,a),c===null)return null;Qc.copy(a),Qc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Qc);return l<e.near||l>e.far?null:{distance:l,point:Qc.clone(),object:n}}function tl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Jc),n.getVertexPosition(c,$c),n.getVertexPosition(l,Kc);let d=ym(n,t,e,i,Jc,$c,Kc,Gd);if(d){let h=new k;Hs.getBarycoord(Gd,Jc,$c,Kc,h),s&&(d.uv=Hs.getInterpolatedAttribute(s,a,c,l,h,new At)),r&&(d.uv1=Hs.getInterpolatedAttribute(r,a,c,l,h,new At)),o&&(d.normal=Hs.getInterpolatedAttribute(o,a,c,l,h,new k),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new k,materialIndex:0};Hs.getNormal(Jc,$c,Kc,p.normal),d.face=p,d.barycoord=h}return d}var Fa=class extends Pn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Nn,d=Nn,h,p){super(null,o,a,c,l,d,s,r,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Do=class extends gn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},So=new ve,Vd=new ve,el=[],Hd=new vs,vm=new ve,xa=new je,_a=new mr,Ms=class extends je{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Do(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,So),Hd.copy(t.boundingBox).applyMatrix4(So),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,So),_a.copy(t.boundingSphere).applyMatrix4(So),this.boundingSphere.union(_a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),t.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,So),Vd.multiplyMatrices(i,So),xa.matrixWorld=Vd,xa.raycast(t,el);for(let o=0,a=el.length;o<a;o++){let c=el[o];c.instanceId=r,c.object=this,e.push(c)}el.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Do(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(s*this.count),s,this.count,$l,Li));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vf=new k,Mm=new k,Sm=new pe,Ci=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Vf.subVectors(i,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Vf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Sm.getNormalMatrix(t),s=this.coplanarPoint(Vf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fr=new mr,bm=new At(.5,.5),nl=new k,No=class{constructor(t=new Ci,e=new Ci,i=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],h=r[5],p=r[6],u=r[7],f=r[8],S=r[9],g=r[10],x=r[11],y=r[12],_=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-o,u-d,x-f,w-y).normalize(),s[1].setComponents(l+o,u+d,x+f,w+y).normalize(),s[2].setComponents(l+a,u+h,x+S,w+_).normalize(),s[3].setComponents(l-a,u-h,x-S,w-_).normalize(),i)s[4].setComponents(c,p,g,v).normalize(),s[5].setComponents(l-c,u-p,x-g,w-v).normalize();else if(s[4].setComponents(l-c,u-p,x-g,w-v).normalize(),e===Zi)s[5].setComponents(l+c,u+p,x+g,w+v).normalize();else if(e===Ao)s[5].setComponents(c,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(t){Fr.center.set(0,0,0);let e=bm.distanceTo(t.center);return Fr.radius=.7071067811865476+e,Fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(nl.x=s.normal.x>0?t.max.x:t.min.x,nl.y=s.normal.y>0?t.max.y:t.min.y,nl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Oa=class extends Pn{constructor(t=[],e=vr,i,s,r,o,a,c,l,d){super(t,e,i,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kn=class extends Pn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qs=class extends Pn{constructor(t,e,i=ns,s,r,o,a=Nn,c=Nn,l,d=_s,h=1){if(d!==_s&&d!==Sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:h};super(p,s,r,o,a,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bl=class extends qs{constructor(t,e=ns,i=vr,s,r,o=Nn,a=Nn,c,l=_s){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ba=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},we=class n extends $e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],h=[],p=0,u=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,s,o,2),f("x","z","y",1,-1,t,i,-e,s,o,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(h,2));function f(S,g,x,y,_,v,w,M,b,m,T){let A=v/b,C=w/m,R=v/2,N=w/2,O=M/2,F=b+1,V=m+1,G=0,X=0,rt=new k;for(let ft=0;ft<V;ft++){let ct=ft*C-N;for(let st=0;st<F;st++){let St=st*A-R;rt[S]=St*y,rt[g]=ct*_,rt[x]=O,l.push(rt.x,rt.y,rt.z),rt[S]=0,rt[g]=0,rt[x]=M>0?1:-1,d.push(rt.x,rt.y,rt.z),h.push(st/b),h.push(1-ft/m),G+=1}}for(let ft=0;ft<m;ft++)for(let ct=0;ct<b;ct++){let st=p+ct+F*ft,St=p+ct+F*(ft+1),qt=p+(ct+1)+F*(ft+1),zt=p+(ct+1)+F*ft;c.push(st,St,zt),c.push(St,qt,zt),X+=6}a.addGroup(u,X,T),u+=X,p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _n=class n extends $e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,d=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=e;h++,p+=3){let u=i+h/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[p]/t+1)/2,d.y=(o[p+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ht=class n extends $e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],p=[],u=[],f=0,S=[],g=i/2,x=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(u,2));function y(){let v=new k,w=new k,M=0,b=(e-t)/i;for(let m=0;m<=r;m++){let T=[],A=m/r,C=A*(e-t)+t;for(let R=0;R<=s;R++){let N=R/s,O=N*c+a,F=Math.sin(O),V=Math.cos(O);w.x=C*F,w.y=-A*i+g,w.z=C*V,h.push(w.x,w.y,w.z),v.set(F,b,V).normalize(),p.push(v.x,v.y,v.z),u.push(N,1-A),T.push(f++)}S.push(T)}for(let m=0;m<s;m++)for(let T=0;T<r;T++){let A=S[T][m],C=S[T+1][m],R=S[T+1][m+1],N=S[T][m+1];(t>0||T!==0)&&(d.push(A,C,N),M+=3),(e>0||T!==r-1)&&(d.push(C,R,N),M+=3)}l.addGroup(x,M,0),x+=M}function _(v){let w=f,M=new At,b=new k,m=0,T=v===!0?t:e,A=v===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,g*A,0),p.push(0,A,0),u.push(.5,.5),f++;let C=f;for(let R=0;R<=s;R++){let O=R/s*c+a,F=Math.cos(O),V=Math.sin(O);b.x=T*V,b.y=g*A,b.z=T*F,h.push(b.x,b.y,b.z),p.push(0,A,0),M.x=F*.5+.5,M.y=V*.5*A+.5,u.push(M.x,M.y),f++}for(let R=0;R<s;R++){let N=w+R,O=C+R;v===!0?d.push(O,O+1,N):d.push(O+1,O,N),m+=3}l.addGroup(x,m,v===!0?1:2),x+=m}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zn=class n extends Ht{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},za=class n extends $e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),d(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new k,v=new k,w=new k;for(let M=0;M<e.length;M+=3)u(e[M+0],_),u(e[M+1],v),u(e[M+2],w),c(_,v,w,y)}function c(y,_,v,w){let M=w+1,b=[];for(let m=0;m<=M;m++){b[m]=[];let T=y.clone().lerp(v,m/M),A=_.clone().lerp(v,m/M),C=M-m;for(let R=0;R<=C;R++)R===0&&m===M?b[m][R]=T:b[m][R]=T.clone().lerp(A,R/C)}for(let m=0;m<M;m++)for(let T=0;T<2*(M-m)-1;T++){let A=Math.floor(T/2);T%2===0?(p(b[m][A+1]),p(b[m+1][A]),p(b[m][A])):(p(b[m][A+1]),p(b[m+1][A+1]),p(b[m+1][A]))}}function l(y){let _=new k;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function d(){let y=new k;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;o.push(v,1-w)}f(),h()}function h(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],w=o[y+4],M=Math.max(_,v,w),b=Math.min(_,v,w);M>.9&&b<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function u(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function f(){let y=new k,_=new k,v=new k,w=new k,M=new At,b=new At,m=new At;for(let T=0,A=0;T<r.length;T+=9,A+=6){y.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),M.set(o[A+0],o[A+1]),b.set(o[A+2],o[A+3]),m.set(o[A+4],o[A+5]),w.copy(y).add(_).add(v).divideScalar(3);let C=g(w);S(M,A+0,y,C),S(b,A+2,_,C),S(m,A+4,v,C)}}function S(y,_,v,w){w<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},ka=class n extends za{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let d=i[s],p=i[s+1]-d,u=(o-d)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new At:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],o=[],a=new k,c=new ve;for(let u=0;u<=t;u++){let f=u/t;s[u]=this.getTangentAt(f,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=l&&(l=d,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ae(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,f))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ae(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],u*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Uo=class extends xi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*d-u*h+this.aX,l=p*h+u*d+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wl=class extends Uo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,d,h){let p=(o-r)/l-(a-r)/(l+d)+(a-o)/d,u=(a-o)/d-(c-o)/(d+h)+(c-a)/h;p*=d,u*=d,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Wd=new k,Xd=new k,Hf=new Tu,Wf=new Tu,Xf=new Tu,oi=class extends xi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:(Xd.subVectors(s[0],s[1]).add(s[0]),l=Xd);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Wd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),u),S=Math.pow(h.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(d),u);S<1e-4&&(S=1),f<1e-4&&(f=S),g<1e-4&&(g=S),Hf.initNonuniformCatmullRom(l.x,h.x,p.x,d.x,f,S,g),Wf.initNonuniformCatmullRom(l.y,h.y,p.y,d.y,f,S,g),Xf.initNonuniformCatmullRom(l.z,h.z,p.z,d.z,f,S,g)}else this.curveType==="catmullrom"&&(Hf.initCatmullRom(l.x,h.x,p.x,d.x,this.tension),Wf.initCatmullRom(l.y,h.y,p.y,d.y,this.tension),Xf.initCatmullRom(l.z,h.z,p.z,d.z,this.tension));return i.set(Hf.calc(c),Wf.calc(c),Xf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function wm(n,t){let e=1-n;return e*e*t}function Tm(n,t){return 2*(1-n)*n*t}function Am(n,t){return n*n*t}function Sa(n,t,e,i){return wm(n,t)+Tm(n,e)+Am(n,i)}function Em(n,t){let e=1-n;return e*e*e*t}function Cm(n,t){let e=1-n;return 3*e*e*n*t}function Rm(n,t){return 3*(1-n)*n*n*t}function Pm(n,t){return n*n*n*t}function ba(n,t,e,i,s){return Em(n,t)+Cm(n,e)+Rm(n,i)+Pm(n,s)}var Ga=class extends xi{constructor(t=new At,e=new At,i=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new At){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ba(t,s.x,r.x,o.x,a.x),ba(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends xi{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ba(t,s.x,r.x,o.x,a.x),ba(t,s.y,r.y,o.y,a.y),ba(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends xi{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends xi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends xi{constructor(t=new At,e=new At,i=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new At){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Sa(t,s.x,r.x,o.x),Sa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends xi{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Sa(t,s.x,r.x,o.x),Sa(t,s.y,r.y,o.y),Sa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],d=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Yd(a,c.x,l.x,d.x,h.x),Yd(a,c.y,l.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:oi,CubicBezierCurve:Ga,CubicBezierCurve3:Tl,EllipseCurve:Uo,LineCurve:Va,LineCurve3:Fo,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:Wa,SplineCurve:Xa}),El=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let d=c[l];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Al[s.type]().fromJSON(s))}return this}},Ya=class extends El{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Va(this.currentPoint.clone(),new At(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ha(this.currentPoint.clone(),new At(t,e),new At(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ga(this.currentPoint.clone(),new At(t,e),new At(i,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Xa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Uo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},un=class extends Ya{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ya().fromJSON(s))}return this}};function Im(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Gp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Fm(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let d=a,h=c;for(let p=e;p<s;p+=e){let u=n[p],f=n[p+1];u<a&&(a=u),f<c&&(c=f),u>d&&(d=u),f>h&&(h=f)}l=Math.max(d-a,h-c),l=l!==0?32767/l:0}return qa(r,o,e,a,c,l,0),o}function Gp(n,t,e,i,s){let r;if(s===qm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=qd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=qd(o/i|0,n[o],n[o+1],r);return r&&Oo(r,r.next)&&(Ja(r),r=r.next),r}function kr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Oo(e,e.next)||hn(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function qa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Gm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Dm(n,i,s,r):Lm(n)){t.push(c.i,n.i,l.i),Ja(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Nm(kr(n),t),qa(n,t,e,i,s,r,2)):o===2&&Um(n,t,e,i,s,r):qa(kr(n),t,e,i,s,r,1);break}}}function Lm(n){let t=n.prev,e=n,i=n.next;if(hn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,d=Math.min(s,r,o),h=Math.min(a,c,l),p=Math.max(s,r,o),u=Math.max(a,c,l),f=i.next;for(;f!==t;){if(f.x>=d&&f.x<=p&&f.y>=h&&f.y<=u&&ya(s,a,r,c,o,l,f.x,f.y)&&hn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Dm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(hn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,d=s.y,h=r.y,p=o.y,u=Math.min(a,c,l),f=Math.min(d,h,p),S=Math.max(a,c,l),g=Math.max(d,h,p),x=jf(u,f,t,e,i),y=jf(S,g,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=x&&v&&v.z<=y;){if(_.x>=u&&_.x<=S&&_.y>=f&&_.y<=g&&_!==s&&_!==o&&ya(a,d,c,h,l,p,_.x,_.y)&&hn(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=u&&v.x<=S&&v.y>=f&&v.y<=g&&v!==s&&v!==o&&ya(a,d,c,h,l,p,v.x,v.y)&&hn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=x;){if(_.x>=u&&_.x<=S&&_.y>=f&&_.y<=g&&_!==s&&_!==o&&ya(a,d,c,h,l,p,_.x,_.y)&&hn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=S&&v.y>=f&&v.y<=g&&v!==s&&v!==o&&ya(a,d,c,h,l,p,v.x,v.y)&&hn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Nm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Oo(i,s)&&Hp(i,e,e.next,s)&&Za(i,s)&&Za(s,i)&&(t.push(i.i,e.i,s.i),Ja(e),Ja(e.next),e=n=s),e=e.next}while(e!==n);return kr(e)}function Um(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wm(o,a)){let c=Wp(o,a);o=kr(o,o.next),c=kr(c,c.next),qa(o,t,e,i,s,r,0),qa(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Fm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Gp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Hm(l))}s.sort(Om);for(let r=0;r<s.length;r++)e=Bm(s[r],e);return e}function Om(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Bm(n,t){let e=zm(n,t);if(!e)return t;let i=Wp(e,n);return kr(i,i.next),kr(e,e.next)}function zm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Oo(n,e))return e;do{if(Oo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,d=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Vp(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Za(e,n)&&(h<d||h===d&&(e.x>o.x||e.x===o.x&&km(o,e)))&&(o=e,d=h)}e=e.next}while(e!==a);return o}function km(n,t){return hn(n.prev,n,t.prev)<0&&hn(t.next,n,n.next)<0}function Gm(n,t,e,i){let s=n;do s.z===0&&(s.z=jf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Vm(s)}function Vm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function jf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Hm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ya(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Vp(n,t,e,i,s,r,o,a)}function Wm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Xm(n,t)&&(Za(n,t)&&Za(t,n)&&Ym(n,t)&&(hn(n.prev,n,t.prev)||hn(n,t.prev,t))||Oo(n,t)&&hn(n.prev,n,n.next)>0&&hn(t.prev,t,t.next)>0)}function hn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Oo(n,t){return n.x===t.x&&n.y===t.y}function Hp(n,t,e,i){let s=sl(hn(n,t,e)),r=sl(hn(n,t,i)),o=sl(hn(e,i,n)),a=sl(hn(e,i,t));return!!(s!==r&&o!==a||s===0&&il(n,e,t)||r===0&&il(n,i,t)||o===0&&il(e,n,i)||a===0&&il(e,t,i))}function il(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sl(n){return n>0?1:n<0?-1:0}function Xm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Hp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Za(n,t){return hn(n.prev,n,n.next)<0?hn(n,t,n.next)>=0&&hn(n,n.prev,t)>=0:hn(n,t,n.prev)<0||hn(n,n.next,t)<0}function Ym(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Wp(n,t){let e=Qf(n.i,n.x,n.y),i=Qf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function qd(n,t,e,i){let s=Qf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ja(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var tu=class{static triangulate(t,e,i=2){return Im(t,e,i)}},gs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Zd(t),Jd(i,t);let o=t.length;e.forEach(Zd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Jd(i,e[c]);let a=tu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Zd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Jd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Un=class n extends $e{constructor(t=new un([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Zm,_,v=!1,w,M,b,m;if(x){_=x.getSpacedPoints(d),v=!0,p=!1;let ut=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(d,ut),M=new k,b=new k,m=new k}p||(g=0,u=0,f=0,S=0);let T=a.extractPoints(l),A=T.shape,C=T.holes;if(!gs.isClockWise(A)){A=A.reverse();for(let ut=0,mt=C.length;ut<mt;ut++){let W=C[ut];gs.isClockWise(W)&&(C[ut]=W.reverse())}}function N(ut){let W=10000000000000001e-36,K=ut[0];for(let wt=1;wt<=ut.length;wt++){let bt=wt%ut.length,tt=ut[bt],_t=tt.x-K.x,Ft=tt.y-K.y,z=_t*_t+Ft*Ft,ne=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(K.x),Math.abs(K.y)),Nt=W*ne*ne;if(z<=Nt){ut.splice(bt,1),wt--;continue}K=tt}}N(A),C.forEach(N);let O=C.length,F=A;for(let ut=0;ut<O;ut++){let mt=C[ut];A=A.concat(mt)}function V(ut,mt,W){return mt||fe("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(mt,W)}let G=A.length;function X(ut,mt,W){let K,wt,bt,tt=ut.x-mt.x,_t=ut.y-mt.y,Ft=W.x-ut.x,z=W.y-ut.y,ne=tt*tt+_t*_t,Nt=tt*z-_t*Ft;if(Math.abs(Nt)>Number.EPSILON){let P=Math.sqrt(ne),E=Math.sqrt(Ft*Ft+z*z),Y=mt.x-_t/P,$=mt.y+tt/P,ot=W.x-z/E,Pt=W.y+Ft/E,Bt=((ot-Y)*z-(Pt-$)*Ft)/(tt*z-_t*Ft);K=Y+tt*Bt-ut.x,wt=$+_t*Bt-ut.y;let dt=K*K+wt*wt;if(dt<=2)return new At(K,wt);bt=Math.sqrt(dt/2)}else{let P=!1;tt>Number.EPSILON?Ft>Number.EPSILON&&(P=!0):tt<-Number.EPSILON?Ft<-Number.EPSILON&&(P=!0):Math.sign(_t)===Math.sign(z)&&(P=!0),P?(K=-_t,wt=tt,bt=Math.sqrt(ne)):(K=tt,wt=_t,bt=Math.sqrt(ne/2))}return new At(K/bt,wt/bt)}let rt=[];for(let ut=0,mt=F.length,W=mt-1,K=ut+1;ut<mt;ut++,W++,K++)W===mt&&(W=0),K===mt&&(K=0),rt[ut]=X(F[ut],F[W],F[K]);let ft=[],ct,st=rt.concat();for(let ut=0,mt=O;ut<mt;ut++){let W=C[ut];ct=[];for(let K=0,wt=W.length,bt=wt-1,tt=K+1;K<wt;K++,bt++,tt++)bt===wt&&(bt=0),tt===wt&&(tt=0),ct[K]=X(W[K],W[bt],W[tt]);ft.push(ct),st=st.concat(ct)}let St;if(g===0)St=gs.triangulateShape(F,C);else{let ut=[],mt=[];for(let W=0;W<g;W++){let K=W/g,wt=u*Math.cos(K*Math.PI/2),bt=f*Math.sin(K*Math.PI/2)+S;for(let tt=0,_t=F.length;tt<_t;tt++){let Ft=V(F[tt],rt[tt],bt);Xt(Ft.x,Ft.y,-wt),K===0&&ut.push(Ft)}for(let tt=0,_t=O;tt<_t;tt++){let Ft=C[tt];ct=ft[tt];let z=[];for(let ne=0,Nt=Ft.length;ne<Nt;ne++){let P=V(Ft[ne],ct[ne],bt);Xt(P.x,P.y,-wt),K===0&&z.push(P)}K===0&&mt.push(z)}}St=gs.triangulateShape(ut,mt)}let qt=St.length,zt=f+S;for(let ut=0;ut<G;ut++){let mt=p?V(A[ut],st[ut],zt):A[ut];v?(b.copy(w.normals[0]).multiplyScalar(mt.x),M.copy(w.binormals[0]).multiplyScalar(mt.y),m.copy(_[0]).add(b).add(M),Xt(m.x,m.y,m.z)):Xt(mt.x,mt.y,0)}for(let ut=1;ut<=d;ut++)for(let mt=0;mt<G;mt++){let W=p?V(A[mt],st[mt],zt):A[mt];v?(b.copy(w.normals[ut]).multiplyScalar(W.x),M.copy(w.binormals[ut]).multiplyScalar(W.y),m.copy(_[ut]).add(b).add(M),Xt(m.x,m.y,m.z)):Xt(W.x,W.y,h/d*ut)}for(let ut=g-1;ut>=0;ut--){let mt=ut/g,W=u*Math.cos(mt*Math.PI/2),K=f*Math.sin(mt*Math.PI/2)+S;for(let wt=0,bt=F.length;wt<bt;wt++){let tt=V(F[wt],rt[wt],K);Xt(tt.x,tt.y,h+W)}for(let wt=0,bt=C.length;wt<bt;wt++){let tt=C[wt];ct=ft[wt];for(let _t=0,Ft=tt.length;_t<Ft;_t++){let z=V(tt[_t],ct[_t],K);v?Xt(z.x,z.y+_[d-1].y,_[d-1].x+W):Xt(z.x,z.y,h+W)}}}et(),vt();function et(){let ut=s.length/3;if(p){let mt=0,W=G*mt;for(let K=0;K<qt;K++){let wt=St[K];re(wt[2]+W,wt[1]+W,wt[0]+W)}mt=d+g*2,W=G*mt;for(let K=0;K<qt;K++){let wt=St[K];re(wt[0]+W,wt[1]+W,wt[2]+W)}}else{for(let mt=0;mt<qt;mt++){let W=St[mt];re(W[2],W[1],W[0])}for(let mt=0;mt<qt;mt++){let W=St[mt];re(W[0]+G*d,W[1]+G*d,W[2]+G*d)}}i.addGroup(ut,s.length/3-ut,0)}function vt(){let ut=s.length/3,mt=0;pt(F,mt),mt+=F.length;for(let W=0,K=C.length;W<K;W++){let wt=C[W];pt(wt,mt),mt+=wt.length}i.addGroup(ut,s.length/3-ut,1)}function pt(ut,mt){let W=ut.length;for(;--W>=0;){let K=W,wt=W-1;wt<0&&(wt=ut.length-1);for(let bt=0,tt=d+g*2;bt<tt;bt++){let _t=G*bt,Ft=G*(bt+1),z=mt+K+_t,ne=mt+wt+_t,Nt=mt+wt+Ft,P=mt+K+Ft;oe(z,ne,Nt,P)}}}function Xt(ut,mt,W){c.push(ut),c.push(mt),c.push(W)}function re(ut,mt,W){ce(ut),ce(mt),ce(W);let K=s.length/3,wt=y.generateTopUV(i,s,K-3,K-2,K-1);Qt(wt[0]),Qt(wt[1]),Qt(wt[2])}function oe(ut,mt,W,K){ce(ut),ce(mt),ce(K),ce(mt),ce(W),ce(K);let wt=s.length/3,bt=y.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);Qt(bt[0]),Qt(bt[1]),Qt(bt[3]),Qt(bt[1]),Qt(bt[2]),Qt(bt[3])}function ce(ut){s.push(c[ut*3+0]),s.push(c[ut*3+1]),s.push(c[ut*3+2])}function Qt(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Jm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Al[s.type]().fromJSON(s)),new n(i,t.options)}},Zm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],d=t[s*3+1];return[new At(r,o),new At(a,c),new At(l,d)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],d=t[i*3+1],h=t[i*3+2],p=t[s*3],u=t[s*3+1],f=t[s*3+2],S=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-d)<Math.abs(o-l)?[new At(o,1-c),new At(l,1-h),new At(p,1-f),new At(S,1-x)]:[new At(a,1-c),new At(d,1-h),new At(u,1-f),new At(g,1-x)]}};function Jm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gr=class n extends za{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Fn=class n extends $e{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],d=1/e,h=new k,p=new At,u=new k,f=new k,S=new k,g=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,u.x=x*1,u.y=-g,u.z=x*0,S.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(S.x,S.y,S.z);break;default:g=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,u.x=x*1,u.y=-g,u.z=x*0,f.copy(u),u.x+=S.x,u.y+=S.y,u.z+=S.z,u.normalize(),c.push(u.x,u.y,u.z),S.copy(f)}for(let y=0;y<=e;y++){let _=i+y*d*s,v=Math.sin(_),w=Math.cos(_);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*v,h.y=t[M].y,h.z=t[M].x*w,o.push(h.x,h.y,h.z),p.x=y/e,p.y=M/(t.length-1),a.push(p.x,p.y);let b=c[3*M+0]*v,m=c[3*M+1],T=c[3*M+0]*w;l.push(b,m,T)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,w=v,M=v+t.length,b=v+t.length+1,m=v+1;r.push(w,M,m),r.push(b,m,M)}this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("uv",new xe(a,2)),this.setAttribute("normal",new xe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ie=class n extends $e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,d=c+1,h=t/a,p=e/c,u=[],f=[],S=[],g=[];for(let x=0;x<d;x++){let y=x*p-o;for(let _=0;_<l;_++){let v=_*h-r;f.push(v,-y,0),S.push(0,0,1),g.push(_/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<a;y++){let _=y+l*x,v=y+l*(x+1),w=y+1+l*(x+1),M=y+1+l*x;u.push(_,v,M),u.push(v,w,M)}this.setIndex(u),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(S,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ji=class n extends $e{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],d=[],h=t,p=(e-t)/s,u=new k,f=new At;for(let S=0;S<=s;S++){for(let g=0;g<=i;g++){let x=r+g/i*o;u.x=h*Math.cos(x),u.y=h*Math.sin(x),c.push(u.x,u.y,u.z),l.push(0,0,1),f.x=(u.x/e+1)/2,f.y=(u.y/e+1)/2,d.push(f.x,f.y)}h+=p}for(let S=0;S<s;S++){let g=S*(i+1);for(let x=0;x<i;x++){let y=x+g,_=y,v=y+i+1,w=y+i+2,M=y+1;a.push(_,v,M),a.push(v,w,M)}}this.setIndex(a),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Bo=class n extends $e{constructor(t=new un([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let d=0;d<t.length;d++)l(t[d]),this.addGroup(a,c,d),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(o,2));function l(d){let h=s.length/3,p=d.extractPoints(e),u=p.shape,f=p.holes;gs.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=f.length;g<x;g++){let y=f[g];gs.isClockWise(y)===!0&&(f[g]=y.reverse())}let S=gs.triangulateShape(u,f);for(let g=0,x=f.length;g<x;g++){let y=f[g];u=u.concat(y)}for(let g=0,x=u.length;g<x;g++){let y=u[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,x=S.length;g<x;g++){let y=S[g],_=y[0]+h,v=y[1]+h,w=y[2]+h;i.push(_,v,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return $m(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function $m(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ue=class n extends $e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,d=[],h=new k,p=new k,u=[],f=[],S=[],g=[];for(let x=0;x<=i;x++){let y=[],_=x/i,v=o+_*a,w=t*Math.cos(v),M=Math.sqrt(t*t-w*w),b=0;x===0&&o===0?b=.5/e:x===i&&c===Math.PI&&(b=-.5/e);for(let m=0;m<=e;m++){let T=m/e,A=s+T*r;h.x=-M*Math.cos(A),h.y=w,h.z=M*Math.sin(A),f.push(h.x,h.y,h.z),p.copy(h).normalize(),S.push(p.x,p.y,p.z),g.push(T+b,1-_),y.push(l++)}d.push(y)}for(let x=0;x<i;x++)for(let y=0;y<e;y++){let _=d[x][y+1],v=d[x][y],w=d[x+1][y],M=d[x+1][y+1];(x!==0||o>0)&&u.push(_,v,M),(x!==i-1||c<Math.PI)&&u.push(v,w,M)}this.setIndex(u),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(S,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jt=class n extends $e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],d=[],h=[],p=new k,u=new k,f=new k;for(let S=0;S<=i;S++){let g=o+S/i*a;for(let x=0;x<=s;x++){let y=x/s*r;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),l.push(u.x,u.y,u.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),f.subVectors(u,p).normalize(),d.push(f.x,f.y,f.z),h.push(x/s),h.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=s;g++){let x=(s+1)*S+g-1,y=(s+1)*(S-1)+g-1,_=(s+1)*(S-1)+g,v=(s+1)*S+g;c.push(x,y,v),c.push(y,_,v)}this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ai=class n extends $e{constructor(t=new Wa(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new At,d=new k,h=[],p=[],u=[],f=[];S(),this.setIndex(f),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(u,2));function S(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),x()}function g(_){d=t.getPointAt(_/e,d);let v=o.normals[_],w=o.binormals[_];for(let M=0;M<=s;M++){let b=M/s*Math.PI*2,m=Math.sin(b),T=-Math.cos(b);c.x=T*v.x+m*w.x,c.y=T*v.y+m*w.y,c.z=T*v.z+m*w.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=d.x+i*c.x,a.y=d.y+i*c.y,a.z=d.z+i*c.z,h.push(a.x,a.y,a.z)}}function x(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),M=(s+1)*_+(v-1),b=(s+1)*_+v,m=(s+1)*(_-1)+v;f.push(w,M,m),f.push(M,b,m)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)l.x=_/e,l.y=v/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Wr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if($d(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if($d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Jn(n){let t={};for(let e=0;e<n.length;e++){let i=Wr(n[e]);for(let s in i)t[s]=i[s]}return t}function $d(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Km(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Au(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var Xp={clone:Wr,merge:Jn},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=Km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new At().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$a=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var On=class extends Ki{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Zt(16777215),this.specular=new Zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _i=class extends Ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rl=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}var xr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Il=class extends xr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jf:r=t,a=2*e-i;break;case $f:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Jf:o=t,c=2*i-e;break;case $f:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(i-e)/(s-e),S=f*f,g=S*f,x=-p*g+2*p*S-p*f,y=(1+p)*g+(-1.5-2*p)*S+(-.5+p)*f+1,_=(-1-u)*g+(1.5+u)*S+.5*f,v=u*g-u*S;for(let w=0;w!==a;++w)r[w]=x*o[d+w]+y*o[l+w]+_*o[c+w]+v*o[h+w];return r}},Ll=class extends xr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(i-e)/(s-e),h=1-d;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*d;return r}},Dl=class extends xr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nl=class extends xr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this.inTangents,h=this.outTangents;if(!d||!h){let f=(i-e)/(s-e),S=1-f;for(let g=0;g!==a;++g)r[g]=o[l+g]*S+o[c+g]*f;return r}let p=a*2,u=t-1;for(let f=0;f!==a;++f){let S=o[l+f],g=o[c+f],x=u*p+f*2,y=h[x],_=h[x+1],v=t*p+f*2,w=d[v],M=d[v+1],b=(i-e)/(s-e),m,T,A,C,R;for(let N=0;N<8;N++){m=b*b,T=m*b,A=1-b,C=A*A,R=C*A;let F=R*e+3*C*b*y+3*A*m*w+T*s-i;if(Math.abs(F)<1e-10)break;let V=3*C*(y-e)+6*A*b*(w-y)+3*m*(s-w);if(Math.abs(V)<1e-10)break;b=b-F/V,b=Math.max(0,Math.min(1,b))}r[f]=R*S+3*C*b*_+3*A*m*M+T*g}return r}},yi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rl(e,this.TimeBufferType),this.values=rl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rl(t.times,Array),values:rl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wa:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case qf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ue("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return qf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){fe("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){fe("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&V1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){fe("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,p=h-i,u=h+i;for(let f=0;f!==i;++f){let S=e[h+f];if(S!==e[p+f]||S!==e[u+f]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[h+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=_l;var _r=class extends yi{constructor(t,e,i){super(t,e,i)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=wa;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};Ul.prototype.ValueTypeName="color";var Fl=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="number";var Ol=class extends xr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let d=l+a;l!==d;l+=4)Pi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ka=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends yi{constructor(t,e,i){super(t,e,i)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=wa;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=l.length;h<p;h+=2){let u=l[h],f=l[h+1];if(u.global&&(u.lastIndex=0),u.test(d))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yp=new zl,kl=class{constructor(t){this.manager=t!==void 0?t:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=class extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qi=class extends zo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yf=new ve,Kd=new k,jd=new k,Gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),Yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Ao||e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new k,al=new Pi,ps=new k,ja=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,al,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,ps.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ol,al,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},dr=new k,Qd=new At,tp=new At,ln=class extends ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(dr.x,dr.y).multiplyScalar(-t/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-t/dr.z)}getViewSize(t,e){return this.getViewBounds(t,Qd,tp),e.subVectors(tp,Qd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(va*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var eu=class extends Gl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Qa=class extends zo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ko=class extends ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nu=class extends Gl{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ii=class extends zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bo=-90,wo=1,Vl=class extends xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(bo,wo,t,e);s.layers=this.layers,this.add(s);let r=new ln(bo,wo,t,e);r.layers=this.layers,this.add(r);let o=new ln(bo,wo,t,e);o.layers=this.layers,this.add(o);let a=new ln(bo,wo,t,e);a.layers=this.layers,this.add(a);let c=new ln(bo,wo,t,e);c.layers=this.layers,this.add(c);let l=new ln(bo,wo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,p,u),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Hl=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Eu="\\[\\]\\.:\\/",tg=new RegExp("["+Eu+"]","g"),Cu="[^"+Eu+"]",eg="[^"+Eu.replace("\\.","")+"]",ng=/((?:WC+[\/:])*)/.source.replace("WC",Cu),ig=/(WCOD+)?/.source.replace("WCOD",eg),sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),og=new RegExp("^"+ng+ig+sg+rg+"$"),ag=["material","materials","bones","map"],iu=class{constructor(t,e,i){let s=i||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tg,"")}static parseTrackName(t){let e=og.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ag.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=iu;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);var ep=new ve,Vr=class{constructor(t,e,i=0,s=1/0){this.ray=new Ua(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ep.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ep),this}intersectObject(t,e=!0,i=[]){return su(t,this,i,e),i.sort(np),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)su(t[s],this,i,e);return i.sort(np),i}};function np(n,t){return n.distance-t.distance}function su(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)su(r[o],t,e,!0)}}var ru=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Ru(n,t,e,i){let s=cg(i);switch(e){case Mu:return n*t;case $l:return n*t/s.components*s.byteLength;case Kl:return n*t/s.components*s.byteLength;case br:return n*t*2/s.components*s.byteLength;case jl:return n*t*2/s.components*s.byteLength;case Su:return n*t*3/s.components*s.byteLength;case Di:return n*t*4/s.components*s.byteLength;case Ql:return n*t*4/s.components*s.byteLength;case ic:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eh:case ih:return Math.max(n,16)*Math.max(t,8)/4;case th:case nh:return Math.max(n,8)*Math.max(t,8)/2;case sh:case rh:case ah:case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oh:case ac:case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wh:case Th:case Ah:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Eh:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cc:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cg(n){switch(n){case ci:case xu:return{byteLength:1,components:1};case Vo:case _u:case ws:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case ns:case ql:case Li:return{byteLength:4,components:1};case yu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function m0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dg(n){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,h=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,d),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let d=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,d);else{h.sort((u,f)=>u.start-f.start);let p=0;for(let u=1;u<h.length;u++){let f=h[p],S=h[u];S.start<=f.start+f.count+1?f.count=Math.max(f.count,S.start+S.count-f.start):(++p,h[p]=S)}h.length=p+1;for(let u=0,f=h.length;u<f;u++){let S=h[u];n.bufferSubData(l,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sg=`#ifdef USE_BATCHING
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
#endif`,bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e2=`#ifdef USE_GRADIENTMAP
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
}`,n2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o2=`#ifdef USE_ENVMAP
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
#endif`,a2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f2=`PhysicalMaterial material;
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
#endif`,u2=`uniform sampler2D dfgLUT;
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
}`,d2=`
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
#endif`,p2=`#if defined( RE_IndirectDiffuse )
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
#endif`,m2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g2=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,x2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w2=`#if defined( USE_POINTS_UV )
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
#endif`,T2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P2=`#ifdef USE_MORPHTARGETS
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
#endif`,I2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O2=`#ifdef USE_NORMALMAP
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
#endif`,B2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q2=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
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
}`,Mx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Px=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define STANDARD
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
}`,kx=`#define TOON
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
}`,Gx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:xg,alphatest_fragment:_g,alphatest_pars_fragment:yg,aomap_fragment:vg,aomap_pars_fragment:Mg,batching_pars_vertex:Sg,batching_vertex:bg,begin_vertex:wg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Eg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Lg,color_fragment:Dg,color_pars_fragment:Ng,color_pars_vertex:Ug,color_vertex:Fg,common:Og,cube_uv_reflection_fragment:Bg,defaultnormal_vertex:zg,displacementmap_pars_vertex:kg,displacementmap_vertex:Gg,emissivemap_fragment:Vg,emissivemap_pars_fragment:Hg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:Yg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Zg,envmap_pars_vertex:Jg,envmap_physical_pars_fragment:o2,envmap_vertex:$g,fog_vertex:Kg,fog_pars_vertex:jg,fog_fragment:Qg,fog_pars_fragment:t2,gradientmap_pars_fragment:e2,lightmap_pars_fragment:n2,lights_lambert_fragment:i2,lights_lambert_pars_fragment:s2,lights_pars_begin:r2,lights_toon_fragment:a2,lights_toon_pars_fragment:c2,lights_phong_fragment:l2,lights_phong_pars_fragment:h2,lights_physical_fragment:f2,lights_physical_pars_fragment:u2,lights_fragment_begin:d2,lights_fragment_maps:p2,lights_fragment_end:m2,lightprobes_pars_fragment:g2,logdepthbuf_fragment:x2,logdepthbuf_pars_fragment:_2,logdepthbuf_pars_vertex:y2,logdepthbuf_vertex:v2,map_fragment:M2,map_pars_fragment:S2,map_particle_fragment:b2,map_particle_pars_fragment:w2,metalnessmap_fragment:T2,metalnessmap_pars_fragment:A2,morphinstance_vertex:E2,morphcolor_vertex:C2,morphnormal_vertex:R2,morphtarget_pars_vertex:P2,morphtarget_vertex:I2,normal_fragment_begin:L2,normal_fragment_maps:D2,normal_pars_fragment:N2,normal_pars_vertex:U2,normal_vertex:F2,normalmap_pars_fragment:O2,clearcoat_normal_fragment_begin:B2,clearcoat_normal_fragment_maps:z2,clearcoat_pars_fragment:k2,iridescence_pars_fragment:G2,opaque_fragment:V2,packing:H2,premultiplied_alpha_fragment:W2,project_vertex:X2,dithering_fragment:Y2,dithering_pars_fragment:q2,roughnessmap_fragment:Z2,roughnessmap_pars_fragment:J2,shadowmap_pars_fragment:$2,shadowmap_pars_vertex:K2,shadowmap_vertex:j2,shadowmask_pars_fragment:Q2,skinbase_vertex:tx,skinning_pars_vertex:ex,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ox,tonemapping_pars_fragment:ax,transmission_fragment:cx,transmission_pars_fragment:lx,uv_pars_fragment:hx,uv_pars_vertex:fx,uv_vertex:ux,worldpos_vertex:dx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:xx,cube_vert:_x,cube_frag:yx,depth_vert:vx,depth_frag:Mx,distance_vert:Sx,distance_frag:bx,equirect_vert:wx,equirect_frag:Tx,linedashed_vert:Ax,linedashed_frag:Ex,meshbasic_vert:Cx,meshbasic_frag:Rx,meshlambert_vert:Px,meshlambert_frag:Ix,meshmatcap_vert:Lx,meshmatcap_frag:Dx,meshnormal_vert:Nx,meshnormal_frag:Ux,meshphong_vert:Fx,meshphong_frag:Ox,meshphysical_vert:Bx,meshphysical_frag:zx,meshtoon_vert:kx,meshtoon_frag:Gx,points_vert:Vx,points_frag:Hx,shadow_vert:Wx,shadow_frag:Xx,sprite_vert:Yx,sprite_frag:qx},jt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},As={basic:{uniforms:Jn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Jn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Jn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Jn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Jn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Jn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Jn([jt.points,jt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Jn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Jn([jt.common,jt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Jn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Jn([jt.sprite,jt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Jn([jt.common,jt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Jn([jt.lights,jt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};As.physical={uniforms:Jn([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var Lh={r:0,b:0,g:0},Zx=new ve,g0=new pe;g0.set(-1,0,0,0,1,0,0,0,1);function Jx(n,t,e,i,s,r){let o=new Zt(0),a=s===!0?0:1,c,l,d=null,h=0,p=null;function u(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=t.get(_,v)}return _}function f(y){let _=!1,v=u(y);v===null?g(o,a):v&&v.isColor&&(g(v,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(y,_){let v=u(_);v&&(v.isCubeTexture||v.mapping===ec)?(l===void 0&&(l=new je(new we(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Wr(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(g0),l.material.toneMapped=Re.getTransfer(v.colorSpace)!==ze,(d!==v||h!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,h=v.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new je(new ie(2,2),new dn({name:"BackgroundMaterial",uniforms:Wr(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Re.getTransfer(v.colorSpace)!==ze,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,_){y.getRGB(Lh,Au(n)),e.buffers.color.setClear(Lh.r,Lh.g,Lh.b,_,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:f,addToRenderList:S,dispose:x}}function $x(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(C,R,N,O,F){let V=!1,G=h(C,O,N,R);r!==G&&(r=G,l(r.object)),V=u(C,O,N,F),V&&f(C,O,N,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(C,R,N,O),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(C){return n.bindVertexArray(C)}function d(C){return n.deleteVertexArray(C)}function h(C,R,N,O){let F=O.wireframe===!0,V=i[R.id];V===void 0&&(V={},i[R.id]=V);let G=C.isInstancedMesh===!0?C.id:0,X=V[G];X===void 0&&(X={},V[G]=X);let rt=X[N.id];rt===void 0&&(rt={},X[N.id]=rt);let ft=rt[F];return ft===void 0&&(ft=p(c()),rt[F]=ft),ft}function p(C){let R=[],N=[],O=[];for(let F=0;F<e;F++)R[F]=0,N[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:O,object:C,attributes:{},index:null}}function u(C,R,N,O){let F=r.attributes,V=R.attributes,G=0,X=N.getAttributes();for(let rt in X)if(X[rt].location>=0){let ct=F[rt],st=V[rt];if(st===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(st=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(st=C.instanceColor)),ct===void 0||ct.attribute!==st||st&&ct.data!==st.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function f(C,R,N,O){let F={},V=R.attributes,G=0,X=N.getAttributes();for(let rt in X)if(X[rt].location>=0){let ct=V[rt];ct===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor));let st={};st.attribute=ct,ct&&ct.data&&(st.data=ct.data),F[rt]=st,G++}r.attributes=F,r.attributesNum=G,r.index=O}function S(){let C=r.newAttributes;for(let R=0,N=C.length;R<N;R++)C[R]=0}function g(C){x(C,0)}function x(C,R){let N=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;N[C]=1,O[C]===0&&(n.enableVertexAttribArray(C),O[C]=1),F[C]!==R&&(n.vertexAttribDivisor(C,R),F[C]=R)}function y(){let C=r.newAttributes,R=r.enabledAttributes;for(let N=0,O=R.length;N<O;N++)R[N]!==C[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function _(C,R,N,O,F,V,G){G===!0?n.vertexAttribIPointer(C,R,N,F,V):n.vertexAttribPointer(C,R,N,O,F,V)}function v(C,R,N,O){S();let F=O.attributes,V=N.getAttributes(),G=R.defaultAttributeValues;for(let X in V){let rt=V[X];if(rt.location>=0){let ft=F[X];if(ft===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ft=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ft=C.instanceColor)),ft!==void 0){let ct=ft.normalized,st=ft.itemSize,St=t.get(ft);if(St===void 0)continue;let qt=St.buffer,zt=St.type,et=St.bytesPerElement,vt=zt===n.INT||zt===n.UNSIGNED_INT||ft.gpuType===ql;if(ft.isInterleavedBufferAttribute){let pt=ft.data,Xt=pt.stride,re=ft.offset;if(pt.isInstancedInterleavedBuffer){for(let oe=0;oe<rt.locationSize;oe++)x(rt.location+oe,pt.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let oe=0;oe<rt.locationSize;oe++)g(rt.location+oe);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let oe=0;oe<rt.locationSize;oe++)_(rt.location+oe,st/rt.locationSize,zt,ct,Xt*et,(re+st/rt.locationSize*oe)*et,vt)}else{if(ft.isInstancedBufferAttribute){for(let pt=0;pt<rt.locationSize;pt++)x(rt.location+pt,ft.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let pt=0;pt<rt.locationSize;pt++)g(rt.location+pt);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let pt=0;pt<rt.locationSize;pt++)_(rt.location+pt,st/rt.locationSize,zt,ct,st*et,st/rt.locationSize*pt*et,vt)}}else if(G!==void 0){let ct=G[X];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(rt.location,ct);break;case 3:n.vertexAttrib3fv(rt.location,ct);break;case 4:n.vertexAttrib4fv(rt.location,ct);break;default:n.vertexAttrib1fv(rt.location,ct)}}}}y()}function w(){T();for(let C in i){let R=i[C];for(let N in R){let O=R[N];for(let F in O){let V=O[F];for(let G in V)d(V[G].object),delete V[G];delete O[F]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let R=i[C.id];for(let N in R){let O=R[N];for(let F in O){let V=O[F];for(let G in V)d(V[G].object),delete V[G];delete O[F]}}delete i[C.id]}function b(C){for(let R in i){let N=i[R];for(let O in N){let F=N[O];if(F[C.id]===void 0)continue;let V=F[C.id];for(let G in V)d(V[G].object),delete V[G];delete F[C.id]}}}function m(C){for(let R in i){let N=i[R],O=C.isInstancedMesh===!0?C.id:0,F=N[O];if(F!==void 0){for(let V in F){let G=F[V];for(let X in G)d(G[X].object),delete G[X];delete F[V]}delete N[O],Object.keys(N).length===0&&delete i[R]}}}function T(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:m,releaseStatesOfProgram:b,initAttributes:S,enableAttribute:g,disableUnusedAttributes:y}}function Kx(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),e.update(l,i,d))}function a(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let p=0;for(let u=0;u<d;u++)p+=l[u];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function jx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Di&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let m=b===ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ci&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Li&&!m)}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(ue("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&p===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:f,maxTextureSize:S,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:w,samples:M}}function Qx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ci,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let u=h.length!==0||p||i!==0||s;return s=p,i=h.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){e=d(h,p,0)},this.setState=function(h,p,u){let f=h.clippingPlanes,S=h.clipIntersection,g=h.clipShadows,x=n.get(h);if(!s||f===null||f.length===0||r&&!g)r?d(null):l();else{let y=r?0:i,_=y*4,v=x.clippingState||null;c.value=v,v=d(f,p,_,u);for(let w=0;w!==_;++w)v[w]=e[w];x.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,p,u,f){let S=h!==null?h.length:0,g=null;if(S!==0){if(g=c.value,f!==!0||g===null){let x=u+S*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let _=0,v=u;_!==S;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var wr=4,qp=[.125,.215,.35,.446,.526,.582],Xr=20,t3=256,lc=new ko,Zp=new Zt,Pu=null,Iu=0,Lu=0,Du=!1,e3=new k,Nh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=e3}=r;Pu=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),Du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Pu,Iu,Lu),this._renderer.xr.enabled=Du,t.scissorTest=!1,Xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vr||t.mapping===Hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pu=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),Du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:ws,format:Di,colorSpace:Ta,depthBuffer:!1},s=Jp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jp(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=n3(r)),this._blurMaterial=s3(r,t,e),this._ggxMaterial=i3(r,t,e)}return s}_compileMaterial(t){let e=new je(new $e,t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,i,s,r){let c=new ln(90,1,e,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(Zp),h.toneMapping=es,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new je(new we,new Ke({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,g=S.material,x=!1,y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,x=!0):(g.color.copy(Zp),x=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[_]));let w=this._cubeSize;Xo(s,v*w,_>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(S,c),h.render(t,c)}h.toneMapping=u,h.autoClear=p,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===vr||t.mapping===Hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$p());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Xo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,lc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),h=Math.sqrt(l*l-d*d),p=0+l*1.25,u=h*p,{_lodMax:f}=this,S=this._sizeLods[i],g=3*S*(i>f-wr?i-f+wr:0),x=4*(this._cubeSize-S);c.envMap.value=t.texture,c.roughness.value=u,c.mipInt.value=f-e,Xo(r,g,x,3*S,2*S),s.setRenderTarget(r),s.render(a,lc),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=f-i,Xo(t,g,x,3*S,2*S),s.setRenderTarget(t),s.render(a,lc)}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&fe("blur direction must be either latitudinal or longitudinal!");let d=3,h=this._lodMeshes[s];h.material=l;let p=l.uniforms,u=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Xr-1),S=r/f,g=isFinite(r)?1+Math.floor(d*S):Xr;g>Xr&&ue(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xr}`);let x=[],y=0;for(let b=0;b<Xr;++b){let m=b/S,T=Math.exp(-m*m/2);x.push(T),b===0?y+=T:b<g&&(y+=2*T)}for(let b=0;b<x.length;b++)x[b]=x[b]/y;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=x,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=f,p.mipInt.value=_-i;let v=this._sizeLods[s],w=3*v*(s>_-wr?s-_+wr:0),M=4*(this._cubeSize-v);Xo(e,w,M,3*v,2*v),c.setRenderTarget(e),c.render(h,lc)}};function n3(n){let t=[],e=[],i=[],s=n,r=n-wr+1+qp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-wr?c=qp[o-n+wr-1]:o===0&&(c=0),e.push(c);let l=1/(a-2),d=-l,h=1+l,p=[d,d,h,d,h,h,d,d,h,h,d,h],u=6,f=6,S=3,g=2,x=1,y=new Float32Array(S*f*u),_=new Float32Array(g*f*u),v=new Float32Array(x*f*u);for(let M=0;M<u;M++){let b=M%3*2/3-1,m=M>2?0:-1,T=[b,m,0,b+2/3,m,0,b+2/3,m+1,0,b,m,0,b+2/3,m+1,0,b,m+1,0];y.set(T,S*f*M),_.set(p,g*f*M);let A=[M,M,M,M,M,M];v.set(A,x*f*M)}let w=new $e;w.setAttribute("position",new gn(y,S)),w.setAttribute("uv",new gn(_,g)),w.setAttribute("faceIndex",new gn(v,x)),i.push(new je(w,null)),s>wr&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function Jp(n,t,e){let i=new gi(n,t,e);return i.texture.mapping=ec,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function i3(n,t,e){return new dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:t3,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function s3(n,t,e){let i=new Float32Array(Xr),s=new k(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function $p(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Kp(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}var Uh=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:Ss});r.uniforms.tEquirect.value=e;let o=new je(s,r),a=e.minFilter;return e.minFilter===Mr&&(e.minFilter=zn),new Vl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function r3(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Wl||u===Xl)if(t.has(p)){let f=t.get(p).texture;return a(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let S=new Uh(f.height);return S.fromEquirectangularTexture(n,p),t.set(p,S),p.addEventListener("dispose",l),a(S.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){let u=p.mapping,f=u===Wl||u===Xl,S=u===vr||u===Hr;if(f||S){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new Nh(n)),g=f?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let y=p.image;return f&&y&&y.height>0||S&&y&&c(y)?(i===null&&(i=new Nh(n)),g=f?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",d),g.texture):null}}}return p}function a(p,u){return u===Wl?p.mapping=vr:u===Xl&&(p.mapping=Hr),p}function c(p){let u=0,f=6;for(let S=0;S<f;S++)p[S]!==void 0&&u++;return u===f}function l(p){let u=p.target;u.removeEventListener("dispose",l);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function d(p){let u=p.target;u.removeEventListener("dispose",d);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function o3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Br("WebGLRenderer: "+i+" extension not supported."),s}}}function a3(n,t,e,i){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(h){let p=h.attributes;for(let u in p)t.update(p[u],n.ARRAY_BUFFER)}function l(h){let p=[],u=h.index,f=h.attributes.position,S=0;if(f===void 0)return;if(u!==null){let y=u.array;S=u.version;for(let _=0,v=y.length;_<v;_+=3){let w=y[_+0],M=y[_+1],b=y[_+2];p.push(w,M,M,b,b,w)}}else{let y=f.array;S=f.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let w=_+0,M=_+1,b=_+2;p.push(w,M,M,b,b,w)}}let g=new(f.count>=65535?Da:La)(p,1);g.version=S;let x=r.get(h);x&&t.remove(x),r.set(h,g)}function d(h){let p=r.get(h);if(p){let u=h.index;u!==null&&p.version<u.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function c3(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){n.drawElements(i,p,r,h*o),e.update(p,i,1)}function l(h,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,h*o,u),e.update(p,i,u))}function d(h,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,u);let S=0;for(let g=0;g<u;g++)S+=p[g];e.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function l3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function h3(n,t,e){let i=new WeakMap,s=new Ye;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,p=i.get(a);if(p===void 0||p.count!==h){let T=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;u===!0&&(_=1),f===!0&&(_=2),S===!0&&(_=3);let v=a.attributes.position.count*_,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*w*4*h),b=new Ra(M,v,w,h);b.type=Li,b.needsUpdate=!0;let m=_*4;for(let A=0;A<h;A++){let C=g[A],R=x[A],N=y[A],O=v*w*4*A;for(let F=0;F<C.count;F++){let V=F*m;u===!0&&(s.fromBufferAttribute(C,F),M[O+V+0]=s.x,M[O+V+1]=s.y,M[O+V+2]=s.z,M[O+V+3]=0),f===!0&&(s.fromBufferAttribute(R,F),M[O+V+4]=s.x,M[O+V+5]=s.y,M[O+V+6]=s.z,M[O+V+7]=0),S===!0&&(s.fromBufferAttribute(N,F),M[O+V+8]=s.x,M[O+V+9]=s.y,M[O+V+10]=s.z,M[O+V+11]=N.itemSize===4?s.w:1)}}p={count:h,texture:b,size:new At(v,w)},i.set(a,p),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let S=0;S<l.length;S++)u+=l[S];let f=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",f),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function f3(n,t,e,i,s){let r=new WeakMap;function o(l){let d=s.render.frame,h=l.geometry,p=t.get(l,h);if(r.get(p)!==d&&(t.update(p),r.set(p,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return p}function a(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var u3={[lu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[uu]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function d3(n,t,e,i,s,r){let o=new gi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new qs(t,e):void 0}),a=new gi(t,e,{type:ws,depthBuffer:!1,stencilBuffer:!1}),c=new $e;c.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new xe([0,2,0,0,2,0],2));let l=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(c,l),h=new ko(-1,1,1,-1,0,1),p=null,u=null,f=!1,S,g=null,x=[],y=!1;this.setSize=function(_,v){o.setSize(_,v),a.setSize(_,v);for(let w=0;w<x.length;w++){let M=x[w];M.setSize&&M.setSize(_,v)}},this.setEffects=function(_){x=_,y=x.length>0&&x[0].isRenderPass===!0;let v=o.width,w=o.height;for(let M=0;M<x.length;M++){let b=x[M];b.setSize&&b.setSize(v,w)}},this.begin=function(_,v){if(f||_.toneMapping===es&&x.length===0)return!1;if(g=v,v!==null){let w=v.width,M=v.height;(o.width!==w||o.height!==M)&&this.setSize(w,M)}return y===!1&&_.setRenderTarget(o),S=_.toneMapping,_.toneMapping=es,!0},this.hasRenderPass=function(){return y},this.end=function(_,v){_.toneMapping=S,f=!0;let w=o,M=a;for(let b=0;b<x.length;b++){let m=x[b];if(m.enabled!==!1&&(m.render(_,M,w,v),m.needsSwap!==!1)){let T=w;w=M,M=T}}if(p!==_.outputColorSpace||u!==_.toneMapping){p=_.outputColorSpace,u=_.toneMapping,l.defines={},Re.getTransfer(p)===ze&&(l.defines.SRGB_TRANSFER="");let b=u3[u];b&&(l.defines[b]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(g),_.render(d,h),g=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),c.dispose(),l.dispose()}}var x0=new Pn,Fu=new qs(1,1),_0=new Ra,y0=new Sl,v0=new Oa,jp=[],Qp=[],t0=new Float32Array(16),e0=new Float32Array(9),n0=new Float32Array(4);function qo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=jp[s];if(r===void 0&&(r=new Float32Array(s),jp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function In(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Oh(n,t){let e=Qp[t];e===void 0&&(e=new Int32Array(t),Qp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function p3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function m3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2fv(this.addr,t),Ln(e,t)}}function g3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;n.uniform3fv(this.addr,t),Ln(e,t)}}function x3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4fv(this.addr,t),Ln(e,t)}}function _3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,i))return;n0.set(i),n.uniformMatrix2fv(this.addr,!1,n0),Ln(e,i)}}function y3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,i))return;e0.set(i),n.uniformMatrix3fv(this.addr,!1,e0),Ln(e,i)}}function v3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,i))return;t0.set(i),n.uniformMatrix4fv(this.addr,!1,t0),Ln(e,i)}}function M3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function S3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2iv(this.addr,t),Ln(e,t)}}function b3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;n.uniform3iv(this.addr,t),Ln(e,t)}}function w3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4iv(this.addr,t),Ln(e,t)}}function T3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function A3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2uiv(this.addr,t),Ln(e,t)}}function E3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;n.uniform3uiv(this.addr,t),Ln(e,t)}}function C3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4uiv(this.addr,t),Ln(e,t)}}function R3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fu.compareFunction=e.isReversedDepthBuffer()?Ih:Ph,r=Fu):r=x0,e.setTexture2D(t||r,s)}function P3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||y0,s)}function I3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||v0,s)}function L3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_0,s)}function D3(n){switch(n){case 5126:return p3;case 35664:return m3;case 35665:return g3;case 35666:return x3;case 35674:return _3;case 35675:return y3;case 35676:return v3;case 5124:case 35670:return M3;case 35667:case 35671:return S3;case 35668:case 35672:return b3;case 35669:case 35673:return w3;case 5125:return T3;case 36294:return A3;case 36295:return E3;case 36296:return C3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return P3;case 35680:case 36300:case 36308:case 36293:return I3;case 36289:case 36303:case 36311:case 36292:return L3}}function N3(n,t){n.uniform1fv(this.addr,t)}function U3(n,t){let e=qo(t,this.size,2);n.uniform2fv(this.addr,e)}function F3(n,t){let e=qo(t,this.size,3);n.uniform3fv(this.addr,e)}function O3(n,t){let e=qo(t,this.size,4);n.uniform4fv(this.addr,e)}function B3(n,t){let e=qo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function z3(n,t){let e=qo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function k3(n,t){let e=qo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function G3(n,t){n.uniform1iv(this.addr,t)}function V3(n,t){n.uniform2iv(this.addr,t)}function H3(n,t){n.uniform3iv(this.addr,t)}function W3(n,t){n.uniform4iv(this.addr,t)}function X3(n,t){n.uniform1uiv(this.addr,t)}function Y3(n,t){n.uniform2uiv(this.addr,t)}function q3(n,t){n.uniform3uiv(this.addr,t)}function Z3(n,t){n.uniform4uiv(this.addr,t)}function J3(n,t,e){let i=this.cache,s=t.length,r=Oh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Fu:o=x0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $3(n,t,e){let i=this.cache,s=t.length,r=Oh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||y0,r[o])}function K3(n,t,e){let i=this.cache,s=t.length,r=Oh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||v0,r[o])}function j3(n,t,e){let i=this.cache,s=t.length,r=Oh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_0,r[o])}function Q3(n){switch(n){case 5126:return N3;case 35664:return U3;case 35665:return F3;case 35666:return O3;case 35674:return B3;case 35675:return z3;case 35676:return k3;case 5124:case 35670:return G3;case 35667:case 35671:return V3;case 35668:case 35672:return H3;case 35669:case 35673:return W3;case 5125:return X3;case 36294:return Y3;case 36295:return q3;case 36296:return Z3;case 35678:case 36198:case 36298:case 36306:case 35682:return J3;case 35679:case 36299:case 36307:return $3;case 35680:case 36300:case 36308:case 36293:return K3;case 36289:case 36303:case 36311:case 36292:return j3}}var Ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=D3(e.type)}},Bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q3(e.type)}},zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function i0(n,t){n.seq.push(t),n.map[t.id]=t}function t_(n,t,e){let i=n.name,s=i.length;for(Nu.lastIndex=0;;){let r=Nu.exec(i),o=Nu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){i0(e,l===void 0?new Ou(a,n,t):new Bu(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new zu(a),i0(e,h)),e=h}}}var Yo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);t_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function s0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var e_=37297,n_=0;function i_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var r0=new pe;function s_(n){Re._getMatrix(r0,Re.workingColorSpace,n);let t=`mat3( ${r0.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case Aa:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function o0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+i_(n.getShaderSource(t),a)}else return r}function r_(n,t){let e=s_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var o_={[lu]:"Linear",[hu]:"Reinhard",[fu]:"Cineon",[uu]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[du]:"Custom"};function a_(n,t){let e=o_[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dh=new k;function c_(){Re.getLuminanceCoefficients(Dh);let n=Dh.x.toFixed(4),t=Dh.y.toFixed(4),e=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fc).join(`
`)}function h_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function f_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function fc(n){return n!==""}function a0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function c0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(n){return n.replace(u_,p_)}var d_=new Map;function p_(n,t){let e=Te[t];if(e===void 0){let i=d_.get(t);if(i!==void 0)e=Te[i],ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ku(e)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(n){return n.replace(m_,g_)}function g_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function h0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var x_={[ts]:"SHADOWMAP_TYPE_PCF",[Go]:"SHADOWMAP_TYPE_VSM"};function __(n){return x_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y_={[vr]:"ENVMAP_TYPE_CUBE",[Hr]:"ENVMAP_TYPE_CUBE",[ec]:"ENVMAP_TYPE_CUBE_UV"};function v_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":y_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var M_={[Hr]:"ENVMAP_MODE_REFRACTION"};function S_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":M_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b_={[tc]:"ENVMAP_BLENDING_MULTIPLY",[wp]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function w_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b_[n.combine]||"ENVMAP_BLENDING_NONE"}function T_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function A_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=__(e),l=v_(e),d=S_(e),h=w_(e),p=T_(e),u=l_(e),f=h_(r),S=s.createProgram(),g,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fc).join(`
`),g.length>0&&(g+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fc).join(`
`),x.length>0&&(x+=`
`)):(g=[h0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fc).join(`
`),x=[h0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?Te.tonemapping_pars_fragment:"",e.toneMapping!==es?a_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,r_("linearToOutputTexel",e.outputColorSpace),c_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fc).join(`
`)),o=ku(o),o=a0(o,e),o=c0(o,e),a=ku(a),a=a0(a,e),a=c0(a,e),o=l0(o),a=l0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",e.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=y+g+o,v=y+x+a,w=s0(s,s.VERTEX_SHADER,_),M=s0(s,s.FRAGMENT_SHADER,v);s.attachShader(S,w),s.attachShader(S,M),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function b(C){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(S)||"",N=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(M)||"",F=R.trim(),V=N.trim(),G=O.trim(),X=!0,rt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,S,w,M);else{let ft=o0(s,w,"vertex"),ct=o0(s,M,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+ft+`
`+ct)}else F!==""?ue("WebGLProgram: Program Info Log:",F):(V===""||G==="")&&(rt=!1);rt&&(C.diagnostics={runnable:X,programLog:F,vertexShader:{log:V,prefix:g},fragmentShader:{log:G,prefix:x}})}s.deleteShader(w),s.deleteShader(M),m=new Yo(s,S),T=f_(s,S)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(S,e_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n_++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=w,this.fragmentShader=M,this}var E_=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vu(t),e.set(t,i)),i}},Vu=class{constructor(t){this.id=E_++,this.code=t,this.usedTimes=0}};function C_(n){return n===br||n===ac||n===cc}function R_(n,t,e,i,s,r){let o=new Po,a=new Gu,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer,p=i.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function S(m,T,A,C,R,N){let O=C.fog,F=R.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,X=t.get(m.envMap||V,G),rt=X&&X.mapping===ec?X.image.height:null,ft=u[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&ue("WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let ct=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,st=ct!==void 0?ct.length:0,St=0;F.morphAttributes.position!==void 0&&(St=1),F.morphAttributes.normal!==void 0&&(St=2),F.morphAttributes.color!==void 0&&(St=3);let qt,zt,et,vt;if(ft){let Wt=As[ft];qt=Wt.vertexShader,zt=Wt.fragmentShader}else{qt=m.vertexShader,zt=m.fragmentShader;let Wt=a.getVertexShaderStage(m),de=a.getFragmentShaderStage(m);a.update(m,Wt,de),et=Wt.id,vt=de.id}let pt=n.getRenderTarget(),Xt=n.state.buffers.depth.getReversed(),re=R.isInstancedMesh===!0,oe=R.isBatchedMesh===!0,ce=!!m.map,Qt=!!m.matcap,ut=!!X,mt=!!m.aoMap,W=!!m.lightMap,K=!!m.bumpMap&&m.wireframe===!1,wt=!!m.normalMap,bt=!!m.displacementMap,tt=!!m.emissiveMap,_t=!!m.metalnessMap,Ft=!!m.roughnessMap,z=m.anisotropy>0,ne=m.clearcoat>0,Nt=m.dispersion>0,P=m.iridescence>0,E=m.sheen>0,Y=m.transmission>0,$=z&&!!m.anisotropyMap,ot=ne&&!!m.clearcoatMap,Pt=ne&&!!m.clearcoatNormalMap,Bt=ne&&!!m.clearcoatRoughnessMap,dt=P&&!!m.iridescenceMap,xt=P&&!!m.iridescenceThicknessMap,Ut=E&&!!m.sheenColorMap,se=E&&!!m.sheenRoughnessMap,B=!!m.specularMap,J=!!m.specularColorMap,Q=!!m.specularIntensityMap,yt=Y&&!!m.transmissionMap,kt=Y&&!!m.thicknessMap,H=!!m.gradientMap,Et=!!m.alphaMap,at=m.alphaTest>0,Ct=!!m.alphaHash,Lt=!!m.extensions,gt=es;m.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let Ot={shaderID:ft,shaderType:m.type,shaderName:m.name,vertexShader:qt,fragmentShader:zt,defines:m.defines,customVertexShaderID:et,customFragmentShaderID:vt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:oe,batchingColor:oe&&R._colorsTexture!==null,instancing:re,instancingColor:re&&R.instanceColor!==null,instancingMorph:re&&R.morphTexture!==null,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ce,matcap:Qt,envMap:ut,envMapMode:ut&&X.mapping,envMapCubeUVHeight:rt,aoMap:mt,lightMap:W,bumpMap:K,normalMap:wt,displacementMap:bt,emissiveMap:tt,normalMapObjectSpace:wt&&m.normalMapType===Cp,normalMapTangentSpace:wt&&m.normalMapType===Wo,packedNormalMap:wt&&m.normalMapType===Wo&&C_(m.normalMap.format),metalnessMap:_t,roughnessMap:Ft,anisotropy:z,anisotropyMap:$,clearcoat:ne,clearcoatMap:ot,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Bt,dispersion:Nt,iridescence:P,iridescenceMap:dt,iridescenceThicknessMap:xt,sheen:E,sheenColorMap:Ut,sheenRoughnessMap:se,specularMap:B,specularColorMap:J,specularIntensityMap:Q,transmission:Y,transmissionMap:yt,thicknessMap:kt,gradientMap:H,opaque:m.transparent===!1&&m.blending===Xs&&m.alphaToCoverage===!1,alphaMap:Et,alphaTest:at,alphaHash:Ct,combine:m.combine,mapUv:ce&&f(m.map.channel),aoMapUv:mt&&f(m.aoMap.channel),lightMapUv:W&&f(m.lightMap.channel),bumpMapUv:K&&f(m.bumpMap.channel),normalMapUv:wt&&f(m.normalMap.channel),displacementMapUv:bt&&f(m.displacementMap.channel),emissiveMapUv:tt&&f(m.emissiveMap.channel),metalnessMapUv:_t&&f(m.metalnessMap.channel),roughnessMapUv:Ft&&f(m.roughnessMap.channel),anisotropyMapUv:$&&f(m.anisotropyMap.channel),clearcoatMapUv:ot&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&f(m.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(m.sheenRoughnessMap.channel),specularMapUv:B&&f(m.specularMap.channel),specularColorMapUv:J&&f(m.specularColorMap.channel),specularIntensityMapUv:Q&&f(m.specularIntensityMap.channel),transmissionMapUv:yt&&f(m.transmissionMap.channel),thicknessMapUv:kt&&f(m.thicknessMap.channel),alphaMapUv:Et&&f(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(wt||z),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(ce||Et),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&wt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Xt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:St,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:ce&&m.map.isVideoTexture===!0&&Re.getTransfer(m.map.colorSpace)===ze,decodeVideoTextureEmissive:tt&&m.emissiveMap.isVideoTexture===!0&&Re.getTransfer(m.emissiveMap.colorSpace)===ze,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Le,flipSided:m.side===Gn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Lt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&m.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function g(m){let T=[];if(m.shaderID?T.push(m.shaderID):(T.push(m.customVertexShaderID),T.push(m.customFragmentShaderID)),m.defines!==void 0)for(let A in m.defines)T.push(A),T.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(x(T,m),y(T,m),T.push(n.outputColorSpace)),T.push(m.customProgramCacheKey),T.join()}function x(m,T){m.push(T.precision),m.push(T.outputColorSpace),m.push(T.envMapMode),m.push(T.envMapCubeUVHeight),m.push(T.mapUv),m.push(T.alphaMapUv),m.push(T.lightMapUv),m.push(T.aoMapUv),m.push(T.bumpMapUv),m.push(T.normalMapUv),m.push(T.displacementMapUv),m.push(T.emissiveMapUv),m.push(T.metalnessMapUv),m.push(T.roughnessMapUv),m.push(T.anisotropyMapUv),m.push(T.clearcoatMapUv),m.push(T.clearcoatNormalMapUv),m.push(T.clearcoatRoughnessMapUv),m.push(T.iridescenceMapUv),m.push(T.iridescenceThicknessMapUv),m.push(T.sheenColorMapUv),m.push(T.sheenRoughnessMapUv),m.push(T.specularMapUv),m.push(T.specularColorMapUv),m.push(T.specularIntensityMapUv),m.push(T.transmissionMapUv),m.push(T.thicknessMapUv),m.push(T.combine),m.push(T.fogExp2),m.push(T.sizeAttenuation),m.push(T.morphTargetsCount),m.push(T.morphAttributeCount),m.push(T.numDirLights),m.push(T.numPointLights),m.push(T.numSpotLights),m.push(T.numSpotLightMaps),m.push(T.numHemiLights),m.push(T.numRectAreaLights),m.push(T.numDirLightShadows),m.push(T.numPointLightShadows),m.push(T.numSpotLightShadows),m.push(T.numSpotLightShadowsWithMaps),m.push(T.numLightProbes),m.push(T.shadowMapType),m.push(T.toneMapping),m.push(T.numClippingPlanes),m.push(T.numClipIntersection),m.push(T.depthPacking)}function y(m,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let T=u[m.type],A;if(T){let C=As[T];A=Xp.clone(C.uniforms)}else A=m.uniforms;return A}function v(m,T){let A=d.get(T);return A!==void 0?++A.usedTimes:(A=new A_(n,T,m,s),l.push(A),d.set(T,A)),A}function w(m){if(--m.usedTimes===0){let T=l.indexOf(m);l[T]=l[l.length-1],l.pop(),d.delete(m.cacheKey),m.destroy()}}function M(m){a.remove(m)}function b(){a.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:_,acquireProgram:v,releaseProgram:w,releaseShaderCache:M,programs:l,dispose:b}}function P_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function I_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function f0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function u0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,f,S,g,x){let y=n[t];return y===void 0?(y={id:p.id,object:p,geometry:u,material:f,materialVariant:o(p),groupOrder:S,renderOrder:p.renderOrder,z:g,group:x},n[t]=y):(y.id=p.id,y.object=p,y.geometry=u,y.material=f,y.materialVariant=o(p),y.groupOrder=S,y.renderOrder=p.renderOrder,y.z=g,y.group=x),t++,y}function c(p,u,f,S,g,x){let y=a(p,u,f,S,g,x);f.transmission>0?i.push(y):f.transparent===!0?s.push(y):e.push(y)}function l(p,u,f,S,g,x){let y=a(p,u,f,S,g,x);f.transmission>0?i.unshift(y):f.transparent===!0?s.unshift(y):e.unshift(y)}function d(p,u,f){e.length>1&&e.sort(p||I_),i.length>1&&i.sort(u||f0),s.length>1&&s.sort(u||f0),f&&(e.reverse(),i.reverse(),s.reverse())}function h(){for(let p=t,u=n.length;p<u;p++){let f=n[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:d}}function L_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new u0,n.set(i,[o])):s>=r.length?(o=new u0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function D_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Zt};break;case"SpotLight":e={position:new k,direction:new k,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function N_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var U_=0;function F_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function O_(n){let t=new D_,e=N_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new ve,o=new ve;function a(l){let d=0,h=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let u=0,f=0,S=0,g=0,x=0,y=0,_=0,v=0,w=0,M=0,b=0;l.sort(F_);for(let T=0,A=l.length;T<A;T++){let C=l[T],R=C.color,N=C.intensity,O=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===br?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)d+=R.r*N,h+=R.g*N,p+=R.b*N;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],N);b++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,X=e.get(C);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[u]=X,i.directionalShadowMap[u]=F,i.directionalShadowMatrix[u]=C.shadow.matrix,y++}i.directional[u]=V,u++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(R).multiplyScalar(N),V.distance=O,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[S]=V;let G=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,G.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[S]=G.matrix,C.castShadow){let X=e.get(C);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[S]=X,i.spotShadowMap[S]=F,v++}S++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(R).multiplyScalar(N),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let G=C.shadow,X=e.get(C);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[f]=X,i.pointShadowMap[f]=F,i.pointShadowMatrix[f]=C.shadow.matrix,_++}i.point[f]=V,f++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(N),V.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[x]=V,x++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=jt.LTC_FLOAT_1,i.rectAreaLTC2=jt.LTC_FLOAT_2):(i.rectAreaLTC1=jt.LTC_HALF_1,i.rectAreaLTC2=jt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=p;let m=i.hash;(m.directionalLength!==u||m.pointLength!==f||m.spotLength!==S||m.rectAreaLength!==g||m.hemiLength!==x||m.numDirectionalShadows!==y||m.numPointShadows!==_||m.numSpotShadows!==v||m.numSpotMaps!==w||m.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=S,i.rectArea.length=g,i.point.length=f,i.hemi.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=b,m.directionalLength=u,m.pointLength=f,m.spotLength=S,m.rectAreaLength=g,m.hemiLength=x,m.numDirectionalShadows=y,m.numPointShadows=_,m.numSpotShadows=v,m.numSpotMaps=w,m.numLightProbes=b,i.version=U_++)}function c(l,d){let h=0,p=0,u=0,f=0,S=0,g=d.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let _=l[x];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let v=i.rectArea[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),f++}else if(_.isPointLight){let v=i.point[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let v=i.hemi[S];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),S++}}}return{setup:a,setupView:c,state:i}}function d0(n){let t=new O_(n),e=[],i=[],s=[];function r(p){h.camera=p,e.length=0,i.length=0,s.length=0}function o(p){e.push(p)}function a(p){i.push(p)}function c(p){s.push(p)}function l(){t.setup(e)}function d(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:d,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function B_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new d0(n),t.set(s,[a])):r>=o.length?(a=new d0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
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
}`,G_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],V_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],p0=new ve,hc=new k,Uu=new k;function H_(n,t,e){let i=new No,s=new At,r=new At,o=new Ye,a=new Rl,c=new Pl,l={},d=e.maxTextureSize,h={[mi]:Gn,[Gn]:mi,[Le]:Le},p=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:z_,fragmentShader:k_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new $e;f.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new je(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let x=this.type;this.render=function(M,b,m){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===rp&&(ue("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ts);let T=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ss),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=x!==this.type;N&&b.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(F=>F.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,F=M.length;O<F;O++){let V=M[O],G=V.shadow;if(G===void 0){ue("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let X=G.getFrameExtents();s.multiply(X),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/X.x),s.x=r.x*X.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/X.y),s.y=r.y*X.y,G.mapSize.y=r.y));let rt=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=rt,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Go){if(V.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new gi(s.x,s.y,{format:br,type:ws,minFilter:zn,magFilter:zn,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new qs(s.x,s.y,Li),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=_s,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Nn,G.map.depthTexture.magFilter=Nn}else V.isPointLight?(G.map=new Uh(s.x),G.map.depthTexture=new bl(s.x,ns)):(G.map=new gi(s.x,s.y),G.map.depthTexture=new qs(s.x,s.y,ns)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=_s,this.type===ts?(G.map.depthTexture.compareFunction=rt?Ih:Ph,G.map.depthTexture.minFilter=zn,G.map.depthTexture.magFilter=zn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Nn,G.map.depthTexture.magFilter=Nn);G.camera.updateProjectionMatrix()}let ft=G.map.isWebGLCubeRenderTarget?6:1;for(let ct=0;ct<ft;ct++){if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,ct),n.clear();else{ct===0&&(n.setRenderTarget(G.map),n.clear());let st=G.getViewport(ct);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),R.viewport(o)}if(V.isPointLight){let st=G.camera,St=G.matrix,qt=V.distance||st.far;qt!==st.far&&(st.far=qt,st.updateProjectionMatrix()),hc.setFromMatrixPosition(V.matrixWorld),st.position.copy(hc),Uu.copy(st.position),Uu.add(G_[ct]),st.up.copy(V_[ct]),st.lookAt(Uu),st.updateMatrixWorld(),St.makeTranslation(-hc.x,-hc.y,-hc.z),p0.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),G._frustum.setFromProjectionMatrix(p0,st.coordinateSystem,st.reversedDepth)}else G.updateMatrices(V);i=G.getFrustum(),v(b,m,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===Go&&y(G,m),G.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(T,A,C)};function y(M,b){let m=t.update(S);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new gi(s.x,s.y,{format:br,type:ws})),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(b,null,m,p,S,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(b,null,m,u,S,null)}function _(M,b,m,T){let A=null,C=m.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)A=C;else if(A=m.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let R=A.uuid,N=b.uuid,O=l[R];O===void 0&&(O={},l[R]=O);let F=O[N];F===void 0&&(F=A.clone(),O[N]=F,b.addEventListener("dispose",w)),A=F}if(A.visible=b.visible,A.wireframe=b.wireframe,T===Go?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:h[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,m.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=n.properties.get(A);R.light=m}return A}function v(M,b,m,T,A){if(M.visible===!1)return;if(M.layers.test(b.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Go)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,M.matrixWorld);let N=t.update(M),O=M.material;if(Array.isArray(O)){let F=N.groups;for(let V=0,G=F.length;V<G;V++){let X=F[V],rt=O[X.materialIndex];if(rt&&rt.visible){let ft=_(M,rt,T,A);M.onBeforeShadow(n,M,b,m,N,ft,X),n.renderBufferDirect(m,null,N,ft,M,X),M.onAfterShadow(n,M,b,m,N,ft,X)}}}else if(O.visible){let F=_(M,O,T,A);M.onBeforeShadow(n,M,b,m,N,F,null),n.renderBufferDirect(m,null,N,F,M,null),M.onAfterShadow(n,M,b,m,N,F,null)}}let R=M.children;for(let N=0,O=R.length;N<O;N++)v(R[N],b,m,T,A)}function w(M){M.target.removeEventListener("dispose",w);for(let m in l){let T=l[m],A=M.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function W_(n,t){function e(){let H=!1,Et=new Ye,at=null,Ct=new Ye(0,0,0,0);return{setMask:function(Lt){at!==Lt&&!H&&(n.colorMask(Lt,Lt,Lt,Lt),at=Lt)},setLocked:function(Lt){H=Lt},setClear:function(Lt,gt,Ot,Wt,de){de===!0&&(Lt*=Wt,gt*=Wt,Ot*=Wt),Et.set(Lt,gt,Ot,Wt),Ct.equals(Et)===!1&&(n.clearColor(Lt,gt,Ot,Wt),Ct.copy(Et))},reset:function(){H=!1,at=null,Ct.set(-1,0,0,0)}}}function i(){let H=!1,Et=!1,at=null,Ct=null,Lt=null;return{setReversed:function(gt){if(Et!==gt){let Ot=t.get("EXT_clip_control");gt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Et=gt;let Wt=Lt;Lt=null,this.setClear(Wt)}},getReversed:function(){return Et},setTest:function(gt){gt?pt(n.DEPTH_TEST):Xt(n.DEPTH_TEST)},setMask:function(gt){at!==gt&&!H&&(n.depthMask(gt),at=gt)},setFunc:function(gt){if(Et&&(gt=Bp[gt]),Ct!==gt){switch(gt){case fl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case dl:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case pl:n.depthFunc(n.EQUAL);break;case ml:n.depthFunc(n.GEQUAL);break;case gl:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ct=gt}},setLocked:function(gt){H=gt},setClear:function(gt){Lt!==gt&&(Lt=gt,Et&&(gt=1-gt),n.clearDepth(gt))},reset:function(){H=!1,at=null,Ct=null,Lt=null,Et=!1}}}function s(){let H=!1,Et=null,at=null,Ct=null,Lt=null,gt=null,Ot=null,Wt=null,de=null;return{setTest:function(_e){H||(_e?pt(n.STENCIL_TEST):Xt(n.STENCIL_TEST))},setMask:function(_e){Et!==_e&&!H&&(n.stencilMask(_e),Et=_e)},setFunc:function(_e,mn,nn){(at!==_e||Ct!==mn||Lt!==nn)&&(n.stencilFunc(_e,mn,nn),at=_e,Ct=mn,Lt=nn)},setOp:function(_e,mn,nn){(gt!==_e||Ot!==mn||Wt!==nn)&&(n.stencilOp(_e,mn,nn),gt=_e,Ot=mn,Wt=nn)},setLocked:function(_e){H=_e},setClear:function(_e){de!==_e&&(n.clearStencil(_e),de=_e)},reset:function(){H=!1,Et=null,at=null,Ct=null,Lt=null,gt=null,Ot=null,Wt=null,de=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,d={},h={},p={},u=new WeakMap,f=[],S=null,g=!1,x=null,y=null,_=null,v=null,w=null,M=null,b=null,m=new Zt(0,0,0),T=0,A=!1,C=null,R=null,N=null,O=null,F=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,X=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(rt)[1]),G=X>=1):rt.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),G=X>=2);let ft=null,ct={},st=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),qt=new Ye().fromArray(st),zt=new Ye().fromArray(St);function et(H,Et,at,Ct){let Lt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(H,gt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<at;Ot++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,Ct,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(Et+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return gt}let vt={};vt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(zr),K(!1),wt(ou),pt(n.CULL_FACE),mt(Ss);function pt(H){d[H]!==!0&&(n.enable(H),d[H]=!0)}function Xt(H){d[H]!==!1&&(n.disable(H),d[H]=!1)}function re(H,Et){return p[H]!==Et?(n.bindFramebuffer(H,Et),p[H]=Et,H===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Et),H===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function oe(H,Et){let at=f,Ct=!1;if(H){at=u.get(Et),at===void 0&&(at=[],u.set(Et,at));let Lt=H.textures;if(at.length!==Lt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Ot=Lt.length;gt<Ot;gt++)at[gt]=n.COLOR_ATTACHMENT0+gt;at.length=Lt.length,Ct=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,Ct=!0);Ct&&n.drawBuffers(at)}function ce(H){return S!==H?(n.useProgram(H),S=H,!0):!1}let Qt={[pr]:n.FUNC_ADD,[ap]:n.FUNC_SUBTRACT,[cp]:n.FUNC_REVERSE_SUBTRACT};Qt[lp]=n.MIN,Qt[hp]=n.MAX;let ut={[fp]:n.ZERO,[up]:n.ONE,[dp]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[yp]:n.SRC_ALPHA_SATURATE,[xp]:n.DST_COLOR,[mp]:n.DST_ALPHA,[pp]:n.ONE_MINUS_SRC_COLOR,[hl]:n.ONE_MINUS_SRC_ALPHA,[_p]:n.ONE_MINUS_DST_COLOR,[gp]:n.ONE_MINUS_DST_ALPHA,[vp]:n.CONSTANT_COLOR,[Mp]:n.ONE_MINUS_CONSTANT_COLOR,[Sp]:n.CONSTANT_ALPHA,[bp]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(H,Et,at,Ct,Lt,gt,Ot,Wt,de,_e){if(H===Ss){g===!0&&(Xt(n.BLEND),g=!1);return}if(g===!1&&(pt(n.BLEND),g=!0),H!==op){if(H!==x||_e!==A){if((y!==pr||w!==pr)&&(n.blendEquation(n.FUNC_ADD),y=pr,w=pr),_e)switch(H){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bs:n.blendFunc(n.ONE,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",H);break}else switch(H){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case au:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",H);break}_=null,v=null,M=null,b=null,m.set(0,0,0),T=0,x=H,A=_e}return}Lt=Lt||Et,gt=gt||at,Ot=Ot||Ct,(Et!==y||Lt!==w)&&(n.blendEquationSeparate(Qt[Et],Qt[Lt]),y=Et,w=Lt),(at!==_||Ct!==v||gt!==M||Ot!==b)&&(n.blendFuncSeparate(ut[at],ut[Ct],ut[gt],ut[Ot]),_=at,v=Ct,M=gt,b=Ot),(Wt.equals(m)===!1||de!==T)&&(n.blendColor(Wt.r,Wt.g,Wt.b,de),m.copy(Wt),T=de),x=H,A=!1}function W(H,Et){H.side===Le?Xt(n.CULL_FACE):pt(n.CULL_FACE);let at=H.side===Gn;Et&&(at=!at),K(at),H.blending===Xs&&H.transparent===!1?mt(Ss):mt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ct=H.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),tt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(H){C!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),C=H)}function wt(H){H!==ip?(pt(n.CULL_FACE),H!==R&&(H===ou?n.cullFace(n.BACK):H===sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xt(n.CULL_FACE),R=H}function bt(H){H!==N&&(G&&n.lineWidth(H),N=H)}function tt(H,Et,at){H?(pt(n.POLYGON_OFFSET_FILL),(O!==Et||F!==at)&&(O=Et,F=at,o.getReversed()&&(Et=-Et),n.polygonOffset(Et,at))):Xt(n.POLYGON_OFFSET_FILL)}function _t(H){H?pt(n.SCISSOR_TEST):Xt(n.SCISSOR_TEST)}function Ft(H){H===void 0&&(H=n.TEXTURE0+V-1),ft!==H&&(n.activeTexture(H),ft=H)}function z(H,Et,at){at===void 0&&(ft===null?at=n.TEXTURE0+V-1:at=ft);let Ct=ct[at];Ct===void 0&&(Ct={type:void 0,texture:void 0},ct[at]=Ct),(Ct.type!==H||Ct.texture!==Et)&&(ft!==at&&(n.activeTexture(at),ft=at),n.bindTexture(H,Et||vt[H]),Ct.type=H,Ct.texture=Et)}function ne(){let H=ct[ft];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Nt(){try{n.compressedTexImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function E(){try{n.texSubImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function Y(){try{n.texSubImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function Pt(){try{n.texStorage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function Bt(){try{n.texStorage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function dt(){try{n.texImage2D(...arguments)}catch(H){fe("WebGLState:",H)}}function xt(){try{n.texImage3D(...arguments)}catch(H){fe("WebGLState:",H)}}function Ut(H){return h[H]!==void 0?h[H]:n.getParameter(H)}function se(H,Et){h[H]!==Et&&(n.pixelStorei(H,Et),h[H]=Et)}function B(H){qt.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),qt.copy(H))}function J(H){zt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),zt.copy(H))}function Q(H,Et){let at=l.get(Et);at===void 0&&(at=new WeakMap,l.set(Et,at));let Ct=at.get(H);Ct===void 0&&(Ct=n.getUniformBlockIndex(Et,H.name),at.set(H,Ct))}function yt(H,Et){let Ct=l.get(Et).get(H);c.get(Et)!==Ct&&(n.uniformBlockBinding(Et,Ct,H.__bindingPointIndex),c.set(Et,Ct))}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},ft=null,ct={},p={},u=new WeakMap,f=[],S=null,g=!1,x=null,y=null,_=null,v=null,w=null,M=null,b=null,m=new Zt(0,0,0),T=0,A=!1,C=null,R=null,N=null,O=null,F=null,qt.set(0,0,n.canvas.width,n.canvas.height),zt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Xt,bindFramebuffer:re,drawBuffers:oe,useProgram:ce,setBlending:mt,setMaterial:W,setFlipSided:K,setCullFace:wt,setLineWidth:bt,setPolygonOffset:tt,setScissorTest:_t,activeTexture:Ft,bindTexture:z,unbindTexture:ne,compressedTexImage2D:Nt,compressedTexImage3D:P,texImage2D:dt,texImage3D:xt,pixelStorei:se,getParameter:Ut,updateUBOMapping:Q,uniformBlockBinding:yt,texStorage2D:Pt,texStorage3D:Bt,texSubImage2D:E,texSubImage3D:Y,compressedTexSubImage2D:$,compressedTexSubImage3D:ot,scissor:B,viewport:J,reset:kt}}function X_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,d=new WeakMap,h=new Set,p,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(P,E){return f?new OffscreenCanvas(P,E):Ea("canvas")}function g(P,E,Y){let $=1,ot=Nt(P);if((ot.width>Y||ot.height>Y)&&($=Y/Math.max(ot.width,ot.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Pt=Math.floor($*ot.width),Bt=Math.floor($*ot.height);p===void 0&&(p=S(Pt,Bt));let dt=E?S(Pt,Bt):p;return dt.width=Pt,dt.height=Bt,dt.getContext("2d").drawImage(P,0,0,Pt,Bt),ue("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Pt+"x"+Bt+")."),dt}else return"data"in P&&ue("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function x(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,E,Y,$,ot,Pt=!1){if(P!==null){if(n[P]!==void 0)return n[P];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Bt;$&&(Bt=t.get("EXT_texture_norm16"),Bt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=E;if(E===n.RED&&(Y===n.FLOAT&&(dt=n.R32F),Y===n.HALF_FLOAT&&(dt=n.R16F),Y===n.UNSIGNED_BYTE&&(dt=n.R8),Y===n.UNSIGNED_SHORT&&Bt&&(dt=Bt.R16_EXT),Y===n.SHORT&&Bt&&(dt=Bt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(dt=n.R8UI),Y===n.UNSIGNED_SHORT&&(dt=n.R16UI),Y===n.UNSIGNED_INT&&(dt=n.R32UI),Y===n.BYTE&&(dt=n.R8I),Y===n.SHORT&&(dt=n.R16I),Y===n.INT&&(dt=n.R32I)),E===n.RG&&(Y===n.FLOAT&&(dt=n.RG32F),Y===n.HALF_FLOAT&&(dt=n.RG16F),Y===n.UNSIGNED_BYTE&&(dt=n.RG8),Y===n.UNSIGNED_SHORT&&Bt&&(dt=Bt.RG16_EXT),Y===n.SHORT&&Bt&&(dt=Bt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(dt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(dt=n.RG16UI),Y===n.UNSIGNED_INT&&(dt=n.RG32UI),Y===n.BYTE&&(dt=n.RG8I),Y===n.SHORT&&(dt=n.RG16I),Y===n.INT&&(dt=n.RG32I)),E===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),Y===n.UNSIGNED_INT&&(dt=n.RGB32UI),Y===n.BYTE&&(dt=n.RGB8I),Y===n.SHORT&&(dt=n.RGB16I),Y===n.INT&&(dt=n.RGB32I)),E===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(dt=n.RGBA32UI),Y===n.BYTE&&(dt=n.RGBA8I),Y===n.SHORT&&(dt=n.RGBA16I),Y===n.INT&&(dt=n.RGBA32I)),E===n.RGB&&(Y===n.UNSIGNED_SHORT&&Bt&&(dt=Bt.RGB16_EXT),Y===n.SHORT&&Bt&&(dt=Bt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),E===n.RGBA){let xt=Pt?Aa:Re.getTransfer(ot);Y===n.FLOAT&&(dt=n.RGBA32F),Y===n.HALF_FLOAT&&(dt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(dt=xt===ze?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Bt&&(dt=Bt.RGBA16_EXT),Y===n.SHORT&&Bt&&(dt=Bt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function w(P,E){let Y;return P?E===null||E===ns||E===Ho?Y=n.DEPTH24_STENCIL8:E===Li?Y=n.DEPTH32F_STENCIL8:E===Vo&&(Y=n.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ns||E===Ho?Y=n.DEPTH_COMPONENT24:E===Li?Y=n.DEPTH_COMPONENT32F:E===Vo&&(Y=n.DEPTH_COMPONENT16),Y}function M(P,E){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nn&&P.minFilter!==zn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function b(P){let E=P.target;E.removeEventListener("dispose",b),T(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&h.delete(E)}function m(P){let E=P.target;E.removeEventListener("dispose",m),C(E)}function T(P){let E=i.get(P);if(E.__webglInit===void 0)return;let Y=P.source,$=u.get(Y);if($){let ot=$[E.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&A(P),Object.keys($).length===0&&u.delete(Y)}i.remove(P)}function A(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let Y=P.source,$=u.get(Y);delete $[E.__cacheKey],o.memory.textures--}function C(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let ot=0;ot<E.__webglFramebuffer[$].length;ot++)n.deleteFramebuffer(E.__webglFramebuffer[$][ot]);else n.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)n.deleteFramebuffer(E.__webglFramebuffer[$]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Y=P.textures;for(let $=0,ot=Y.length;$<ot;$++){let Pt=i.get(Y[$]);Pt.__webglTexture&&(n.deleteTexture(Pt.__webglTexture),o.memory.textures--),i.remove(Y[$])}i.remove(P)}let R=0;function N(){R=0}function O(){return R}function F(P){R=P}function V(){let P=R;return P>=s.maxTextures&&ue("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function G(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function X(P,E){let Y=i.get(P);if(P.isVideoTexture&&z(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let $=P.image;if($===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(Y,P,E);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+E)}function rt(P,E){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Xt(Y,P,E);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+E)}function ft(P,E){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Xt(Y,P,E);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+E)}function ct(P,E){let Y=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&Y.__version!==P.version){re(Y,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+E)}let st={[Ri]:n.REPEAT,[ms]:n.CLAMP_TO_EDGE,[qn]:n.MIRRORED_REPEAT},St={[Nn]:n.NEAREST,[Ap]:n.NEAREST_MIPMAP_NEAREST,[nc]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Yl]:n.LINEAR_MIPMAP_NEAREST,[Mr]:n.LINEAR_MIPMAP_LINEAR},qt={[Rp]:n.NEVER,[Np]:n.ALWAYS,[Pp]:n.LESS,[Ph]:n.LEQUAL,[Ip]:n.EQUAL,[Ih]:n.GEQUAL,[Lp]:n.GREATER,[Dp]:n.NOTEQUAL};function zt(P,E){if(E.type===Li&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===zn||E.magFilter===Yl||E.magFilter===nc||E.magFilter===Mr||E.minFilter===zn||E.minFilter===Yl||E.minFilter===nc||E.minFilter===Mr)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,st[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,st[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,st[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,St[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,St[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,qt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Nn||E.minFilter!==nc&&E.minFilter!==Mr||E.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function et(P,E){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",b));let $=E.source,ot=u.get($);ot===void 0&&(ot={},u.set($,ot));let Pt=G(E);if(Pt!==P.__cacheKey){ot[Pt]===void 0&&(ot[Pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ot[Pt].usedTimes++;let Bt=ot[P.__cacheKey];Bt!==void 0&&(ot[P.__cacheKey].usedTimes--,Bt.usedTimes===0&&A(E)),P.__cacheKey=Pt,P.__webglTexture=ot[Pt].texture}return Y}function vt(P,E,Y){return Math.floor(Math.floor(P/Y)/E)}function pt(P,E,Y,$){let Pt=P.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Y,$,E.data);else{Pt.sort((se,B)=>se.start-B.start);let Bt=0;for(let se=1;se<Pt.length;se++){let B=Pt[Bt],J=Pt[se],Q=B.start+B.count,yt=vt(J.start,E.width,4),kt=vt(B.start,E.width,4);J.start<=Q+1&&yt===kt&&vt(J.start+J.count-1,E.width,4)===yt?B.count=Math.max(B.count,J.start+J.count-B.start):(++Bt,Pt[Bt]=J)}Pt.length=Bt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),xt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let se=0,B=Pt.length;se<B;se++){let J=Pt[se],Q=Math.floor(J.start/4),yt=Math.ceil(J.count/4),kt=Q%E.width,H=Math.floor(Q/E.width),Et=yt,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,kt,H,Et,at,Y,$,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function Xt(P,E,Y){let $=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=n.TEXTURE_3D);let ot=et(P,E),Pt=E.source;e.bindTexture($,P.__webglTexture,n.TEXTURE0+Y);let Bt=i.get(Pt);if(Pt.version!==Bt.__version||ot===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let at=Re.getPrimaries(Re.workingColorSpace),Ct=E.colorSpace===Zs?null:Re.getPrimaries(E.colorSpace),Lt=E.colorSpace===Zs||at===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let xt=g(E.image,!1,s.maxTextureSize);xt=ne(E,xt);let Ut=r.convert(E.format,E.colorSpace),se=r.convert(E.type),B=v(E.internalFormat,Ut,se,E.normalized,E.colorSpace,E.isVideoTexture);zt($,E);let J,Q=E.mipmaps,yt=E.isVideoTexture!==!0,kt=Bt.__version===void 0||ot===!0,H=Pt.dataReady,Et=M(E,xt);if(E.isDepthTexture)B=w(E.format===Sr,E.type),kt&&(yt?e.texStorage2D(n.TEXTURE_2D,1,B,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,B,xt.width,xt.height,0,Ut,se,null));else if(E.isDataTexture)if(Q.length>0){yt&&kt&&e.texStorage2D(n.TEXTURE_2D,Et,B,Q[0].width,Q[0].height);for(let at=0,Ct=Q.length;at<Ct;at++)J=Q[at],yt?H&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,Ut,se,J.data):e.texImage2D(n.TEXTURE_2D,at,B,J.width,J.height,0,Ut,se,J.data);E.generateMipmaps=!1}else yt?(kt&&e.texStorage2D(n.TEXTURE_2D,Et,B,xt.width,xt.height),H&&pt(E,xt,Ut,se)):e.texImage2D(n.TEXTURE_2D,0,B,xt.width,xt.height,0,Ut,se,xt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){yt&&kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,B,Q[0].width,Q[0].height,xt.depth);for(let at=0,Ct=Q.length;at<Ct;at++)if(J=Q[at],E.format!==Di)if(Ut!==null)if(yt){if(H)if(E.layerUpdates.size>0){let Lt=Ru(J.width,J.height,E.format,E.type);for(let gt of E.layerUpdates){let Ot=J.data.subarray(gt*Lt/J.data.BYTES_PER_ELEMENT,(gt+1)*Lt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,gt,J.width,J.height,1,Ut,Ot)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,xt.depth,Ut,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,B,J.width,J.height,xt.depth,0,J.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,xt.depth,Ut,se,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,B,J.width,J.height,xt.depth,0,Ut,se,J.data)}else{yt&&kt&&e.texStorage2D(n.TEXTURE_2D,Et,B,Q[0].width,Q[0].height);for(let at=0,Ct=Q.length;at<Ct;at++)J=Q[at],E.format!==Di?Ut!==null?yt?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,Ut,J.data):e.compressedTexImage2D(n.TEXTURE_2D,at,B,J.width,J.height,0,J.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?H&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,Ut,se,J.data):e.texImage2D(n.TEXTURE_2D,at,B,J.width,J.height,0,Ut,se,J.data)}else if(E.isDataArrayTexture)if(yt){if(kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,B,xt.width,xt.height,xt.depth),H)if(E.layerUpdates.size>0){let at=Ru(xt.width,xt.height,E.format,E.type);for(let Ct of E.layerUpdates){let Lt=xt.data.subarray(Ct*at/xt.data.BYTES_PER_ELEMENT,(Ct+1)*at/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ct,xt.width,xt.height,1,Ut,se,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ut,se,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,B,xt.width,xt.height,xt.depth,0,Ut,se,xt.data);else if(E.isData3DTexture)yt?(kt&&e.texStorage3D(n.TEXTURE_3D,Et,B,xt.width,xt.height,xt.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ut,se,xt.data)):e.texImage3D(n.TEXTURE_3D,0,B,xt.width,xt.height,xt.depth,0,Ut,se,xt.data);else if(E.isFramebufferTexture){if(kt)if(yt)e.texStorage2D(n.TEXTURE_2D,Et,B,xt.width,xt.height);else{let at=xt.width,Ct=xt.height;for(let Lt=0;Lt<Et;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,B,at,Ct,0,Ut,se,null),at>>=1,Ct>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),xt.parentNode!==at){at.appendChild(xt),h.add(E),at.onpaint=Ct=>{let Lt=Ct.changedElements;for(let gt of h)Lt.includes(gt.image)&&(gt.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xt);else{let Lt=n.RGBA,gt=n.RGBA,Ot=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Lt,gt,Ot,xt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Q.length>0){if(yt&&kt){let at=Nt(Q[0]);e.texStorage2D(n.TEXTURE_2D,Et,B,at.width,at.height)}for(let at=0,Ct=Q.length;at<Ct;at++)J=Q[at],yt?H&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Ut,se,J):e.texImage2D(n.TEXTURE_2D,at,B,Ut,se,J);E.generateMipmaps=!1}else if(yt){if(kt){let at=Nt(xt);e.texStorage2D(n.TEXTURE_2D,Et,B,at.width,at.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,se,xt)}else e.texImage2D(n.TEXTURE_2D,0,B,Ut,se,xt);x(E)&&y($),Bt.__version=Pt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function re(P,E,Y){if(E.image.length!==6)return;let $=et(P,E),ot=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let Pt=i.get(ot);if(ot.version!==Pt.__version||$===!0){e.activeTexture(n.TEXTURE0+Y);let Bt=Re.getPrimaries(Re.workingColorSpace),dt=E.colorSpace===Zs?null:Re.getPrimaries(E.colorSpace),xt=E.colorSpace===Zs||Bt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ut=E.isCompressedTexture||E.image[0].isCompressedTexture,se=E.image[0]&&E.image[0].isDataTexture,B=[];for(let gt=0;gt<6;gt++)!Ut&&!se?B[gt]=g(E.image[gt],!0,s.maxCubemapSize):B[gt]=se?E.image[gt].image:E.image[gt],B[gt]=ne(E,B[gt]);let J=B[0],Q=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),kt=v(E.internalFormat,Q,yt,E.normalized,E.colorSpace),H=E.isVideoTexture!==!0,Et=Pt.__version===void 0||$===!0,at=ot.dataReady,Ct=M(E,J);zt(n.TEXTURE_CUBE_MAP,E);let Lt;if(Ut){H&&Et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,kt,J.width,J.height);for(let gt=0;gt<6;gt++){Lt=B[gt].mipmaps;for(let Ot=0;Ot<Lt.length;Ot++){let Wt=Lt[Ot];E.format!==Di?Q!==null?H?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot,0,0,Wt.width,Wt.height,Q,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot,kt,Wt.width,Wt.height,0,Wt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot,0,0,Wt.width,Wt.height,Q,yt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot,kt,Wt.width,Wt.height,0,Q,yt,Wt.data)}}}else{if(Lt=E.mipmaps,H&&Et){Lt.length>0&&Ct++;let gt=Nt(B[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,kt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(se){H?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,B[gt].width,B[gt].height,Q,yt,B[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,kt,B[gt].width,B[gt].height,0,Q,yt,B[gt].data);for(let Ot=0;Ot<Lt.length;Ot++){let de=Lt[Ot].image[gt].image;H?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot+1,0,0,de.width,de.height,Q,yt,de.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot+1,kt,de.width,de.height,0,Q,yt,de.data)}}else{H?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Q,yt,B[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,kt,Q,yt,B[gt]);for(let Ot=0;Ot<Lt.length;Ot++){let Wt=Lt[Ot];H?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot+1,0,0,Q,yt,Wt.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot+1,kt,Q,yt,Wt.image[gt])}}}x(E)&&y(n.TEXTURE_CUBE_MAP),Pt.__version=ot.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function oe(P,E,Y,$,ot,Pt){let Bt=r.convert(Y.format,Y.colorSpace),dt=r.convert(Y.type),xt=v(Y.internalFormat,Bt,dt,Y.normalized,Y.colorSpace),Ut=i.get(E),se=i.get(Y);if(se.__renderTarget=E,!Ut.__hasExternalTextures){let B=Math.max(1,E.width>>Pt),J=Math.max(1,E.height>>Pt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,Pt,xt,B,J,E.depth,0,Bt,dt,null):e.texImage2D(ot,Pt,xt,B,J,0,Bt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Ft(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,ot,se.__webglTexture,0,_t(E)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,ot,se.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(P,E,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let $=E.depthTexture,ot=$&&$.isDepthTexture?$.type:null,Pt=w(E.stencilBuffer,ot),Bt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ft(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(E),Pt,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(E),Pt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,P)}else{let $=E.textures;for(let ot=0;ot<$.length;ot++){let Pt=$[ot],Bt=r.convert(Pt.format,Pt.colorSpace),dt=r.convert(Pt.type),xt=v(Pt.internalFormat,Bt,dt,Pt.normalized,Pt.colorSpace);Ft(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(E),xt,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(E),xt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,xt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(P,E,Y){let $=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(E.depthTexture);if(ot.__renderTarget=E,(!ot.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),$){if(ot.__webglInit===void 0&&(ot.__webglInit=!0,E.depthTexture.addEventListener("dispose",b)),ot.__webglTexture===void 0){ot.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),zt(n.TEXTURE_CUBE_MAP,E.depthTexture);let Ut=r.convert(E.depthTexture.format),se=r.convert(E.depthTexture.type),B;E.depthTexture.format===_s?B=n.DEPTH_COMPONENT24:E.depthTexture.format===Sr&&(B=n.DEPTH24_STENCIL8);for(let J=0;J<6;J++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,B,E.width,E.height,0,Ut,se,null)}}else X(E.depthTexture,0);let Pt=ot.__webglTexture,Bt=_t(E),dt=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,xt=E.depthTexture.format===Sr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===_s)Ft(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,dt,Pt,0,Bt):n.framebufferTexture2D(n.FRAMEBUFFER,xt,dt,Pt,0);else if(E.depthTexture.format===Sr)Ft(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,dt,Pt,0,Bt):n.framebufferTexture2D(n.FRAMEBUFFER,xt,dt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(P){let E=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){let ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",ot)};$.addEventListener("dispose",ot),E.__depthDisposeCallback=ot}E.__boundDepthTexture=$}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let $=0;$<6;$++)Qt(E.__webglFramebuffer[$],P,$);else{let $=P.texture.mipmaps;$&&$.length>0?Qt(E.__webglFramebuffer[0],P,0):Qt(E.__webglFramebuffer,P,0)}else if(Y){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=n.createRenderbuffer(),ce(E.__webglDepthbuffer[$],P,!1);else{let ot=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=E.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Pt)}}else{let $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ce(E.__webglDepthbuffer,P,!1);else{let ot=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Pt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(P,E,Y){let $=i.get(P);E!==void 0&&oe($.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ut(P)}function W(P){let E=P.texture,Y=i.get(P),$=i.get(E);P.addEventListener("dispose",m);let ot=P.textures,Pt=P.isWebGLCubeRenderTarget===!0,Bt=ot.length>1;if(Bt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=E.version,o.memory.textures++),Pt){Y.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[dt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)Y.__webglFramebuffer[dt][xt]=n.createFramebuffer()}else Y.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)Y.__webglFramebuffer[dt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let dt=0,xt=ot.length;dt<xt;dt++){let Ut=i.get(ot[dt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ft(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let dt=0;dt<ot.length;dt++){let xt=ot[dt];Y.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[dt]);let Ut=r.convert(xt.format,xt.colorSpace),se=r.convert(xt.type),B=v(xt.internalFormat,Ut,se,xt.normalized,xt.colorSpace,P.isXRRenderTarget===!0),J=_t(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,B,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),zt(n.TEXTURE_CUBE_MAP,E);for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)oe(Y.__webglFramebuffer[dt][xt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else oe(Y.__webglFramebuffer[dt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);x(E)&&y(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let dt=0,xt=ot.length;dt<xt;dt++){let Ut=ot[dt],se=i.get(Ut),B=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(B=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(B,se.__webglTexture),zt(B,Ut),oe(Y.__webglFramebuffer,P,Ut,n.COLOR_ATTACHMENT0+dt,B,0),x(Ut)&&y(B)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,$.__webglTexture),zt(dt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)oe(Y.__webglFramebuffer[xt],P,E,n.COLOR_ATTACHMENT0,dt,xt);else oe(Y.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,dt,0);x(E)&&y(dt),e.unbindTexture()}P.depthBuffer&&ut(P)}function K(P){let E=P.textures;for(let Y=0,$=E.length;Y<$;Y++){let ot=E[Y];if(x(ot)){let Pt=_(P),Bt=i.get(ot).__webglTexture;e.bindTexture(Pt,Bt),y(Pt),e.unbindTexture()}}}let wt=[],bt=[];function tt(P){if(P.samples>0){if(Ft(P)===!1){let E=P.textures,Y=P.width,$=P.height,ot=n.COLOR_BUFFER_BIT,Pt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(P),dt=E.length>1;if(dt)for(let Ut=0;Ut<E.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);let xt=P.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ut=0;Ut<E.length;Ut++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ut]);let se=i.get(E[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,Y,$,0,0,Y,$,ot,n.NEAREST),c===!0&&(wt.length=0,bt.length=0,wt.push(n.COLOR_ATTACHMENT0+Ut),P.depthBuffer&&P.resolveDepthBuffer===!1&&(wt.push(Pt),bt.push(Pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,bt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Ut=0;Ut<E.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ut]);let se=i.get(E[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,se,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function _t(P){return Math.min(s.maxSamples,P.samples)}function Ft(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function z(P){let E=o.render.frame;d.get(P)!==E&&(d.set(P,E),P.update())}function ne(P,E){let Y=P.colorSpace,$=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Ta&&Y!==Zs&&(Re.getTransfer(Y)===ze?($!==Di||ot!==ci)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",Y)),E}function Nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.getTextureUnits=O,this.setTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=rt,this.setTexture3D=ft,this.setTextureCube=ct,this.rebindTextures=mt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Ft,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Y_(n,t){function e(i,s=Zs){let r,o=Re.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===Zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xu)return n.BYTE;if(i===_u)return n.SHORT;if(i===Vo)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===ws)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===Su)return n.RGB;if(i===Di)return n.RGBA;if(i===_s)return n.DEPTH_COMPONENT;if(i===Sr)return n.DEPTH_STENCIL;if(i===$l)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===br)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===ic||i===sc||i===rc||i===oc)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ic)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ic)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===eh||i===nh||i===ih)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===rh||i===oh||i===ah||i===ch||i===ac||i===lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sh||i===rh)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ah)return r.COMPRESSED_R11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ac)return r.COMPRESSED_RG11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hh||i===fh||i===uh||i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===yh||i===vh||i===Mh||i===Sh||i===bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Th||i===Ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wh)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eh||i===Ch||i===cc||i===Rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ho?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z_=`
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

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new dn({vertexShader:q_,fragmentShader:Z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new ie(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends ys{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,p=null,u=null,f=null,S=typeof XRWebGLBinding<"u",g=new Hu,x={},y=e.getContextAttributes(),_=null,v=null,w=[],M=[],b=new At,m=null,T=new ln;T.viewport=new Ye;let A=new ln;A.viewport=new Ye;let C=[T,A],R=new Hl,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let vt=w[et];return vt===void 0&&(vt=new Io,w[et]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(et){let vt=w[et];return vt===void 0&&(vt=new Io,w[et]=vt),vt.getGripSpace()},this.getHand=function(et){let vt=w[et];return vt===void 0&&(vt=new Io,w[et]=vt),vt.getHandSpace()};function F(et){let vt=M.indexOf(et.inputSource);if(vt===-1)return;let pt=w[vt];pt!==void 0&&(pt.update(et.inputSource,et.frame,l||o),pt.dispatchEvent({type:et.type,data:et.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",G);for(let et=0;et<w.length;et++){let vt=M[et];vt!==null&&(M[et]=null,w[et].disconnect(vt))}N=null,O=null,g.reset();for(let et in x)delete x[et];t.setRenderTarget(_),u=null,p=null,h=null,s=null,v=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(m),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,i.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),m=t.getPixelRatio(),t.getSize(b),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Xt=null,re=null;y.depth&&(re=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?Sr:_s,Xt=y.stencil?Ho:ns);let oe={colorFormat:e.RGBA8,depthFormat:re,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(oe),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new gi(p.textureWidth,p.textureHeight,{format:Di,type:ci,depthTexture:new qs(p.textureWidth,p.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new gi(u.framebufferWidth,u.framebufferHeight,{format:Di,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(et){for(let vt=0;vt<et.removed.length;vt++){let pt=et.removed[vt],Xt=M.indexOf(pt);Xt>=0&&(M[Xt]=null,w[Xt].disconnect(pt))}for(let vt=0;vt<et.added.length;vt++){let pt=et.added[vt],Xt=M.indexOf(pt);if(Xt===-1){for(let oe=0;oe<w.length;oe++)if(oe>=M.length){M.push(pt),Xt=oe;break}else if(M[oe]===null){M[oe]=pt,Xt=oe;break}if(Xt===-1)break}let re=w[Xt];re&&re.connect(pt)}}let X=new k,rt=new k;function ft(et,vt,pt){X.setFromMatrixPosition(vt.matrixWorld),rt.setFromMatrixPosition(pt.matrixWorld);let Xt=X.distanceTo(rt),re=vt.projectionMatrix.elements,oe=pt.projectionMatrix.elements,ce=re[14]/(re[10]-1),Qt=re[14]/(re[10]+1),ut=(re[9]+1)/re[5],mt=(re[9]-1)/re[5],W=(re[8]-1)/re[0],K=(oe[8]+1)/oe[0],wt=ce*W,bt=ce*K,tt=Xt/(-W+K),_t=tt*-W;if(vt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(_t),et.translateZ(tt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),re[10]===-1)et.projectionMatrix.copy(vt.projectionMatrix),et.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{let Ft=ce+tt,z=Qt+tt,ne=wt-_t,Nt=bt+(Xt-_t),P=ut*Qt/z*Ft,E=mt*Qt/z*Ft;et.projectionMatrix.makePerspective(ne,Nt,P,E,Ft,z),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function ct(et,vt){vt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(vt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let vt=et.near,pt=et.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),R.near=A.near=T.near=vt,R.far=A.far=T.far=pt,(N!==R.near||O!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,O=R.far),R.layers.mask=et.layers.mask|6,T.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let Xt=et.parent,re=R.cameras;ct(R,Xt);for(let oe=0;oe<re.length;oe++)ct(re[oe],Xt);re.length===2?ft(R,T,A):R.projectionMatrix.copy(T.projectionMatrix),st(et,R,Xt)};function st(et,vt,pt){pt===null?et.matrix.copy(vt.matrixWorld):(et.matrix.copy(pt.matrixWorld),et.matrix.invert(),et.matrix.multiply(vt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(vt.projectionMatrix),et.projectionMatrixInverse.copy(vt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Co*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(et){c=et,p!==null&&(p.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(et){return x[et]};let St=null;function qt(et,vt){if(d=vt.getViewerPose(l||o),f=vt,d!==null){let pt=d.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Xt=!1;pt.length!==R.cameras.length&&(R.cameras.length=0,Xt=!0);for(let Qt=0;Qt<pt.length;Qt++){let ut=pt[Qt],mt=null;if(u!==null)mt=u.getViewport(ut);else{let K=h.getViewSubImage(p,ut);mt=K.viewport,Qt===0&&(t.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(v))}let W=C[Qt];W===void 0&&(W=new ln,W.layers.enable(Qt),W.viewport=new Ye,C[Qt]=W),W.matrix.fromArray(ut.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(ut.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(mt.x,mt.y,mt.width,mt.height),Qt===0&&(R.matrix.copy(W.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Xt===!0&&R.cameras.push(W)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){h=i.getBinding();let Qt=h.getDepthInformation(pt[0]);Qt&&Qt.isValid&&Qt.texture&&g.init(Qt,s.renderState)}if(re&&re.includes("camera-access")&&S){t.state.unbindTexture(),h=i.getBinding();for(let Qt=0;Qt<pt.length;Qt++){let ut=pt[Qt].camera;if(ut){let mt=x[ut];mt||(mt=new Ba,x[ut]=mt);let W=h.getCameraImage(ut);mt.sourceTexture=W}}}}for(let pt=0;pt<w.length;pt++){let Xt=M[pt],re=w[pt];Xt!==null&&re!==void 0&&re.update(Xt,vt,l||o)}St&&St(et,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),f=null}let zt=new m0;zt.setAnimationLoop(qt),this.setAnimationLoop=function(et){St=et},this.dispose=function(){}}},J_=new ve,M0=new pe;M0.set(-1,0,0,0,1,0,0,0,1);function $_(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Au(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,_,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),d(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&u(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),f(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),S(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?c(g,x,y,_):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Gn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Gn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=t.get(x),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(M0),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,y,_){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=_*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function d(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,y){g.ior.value=x.ior,x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Gn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,x){x.matcap&&(g.matcap.value=x.matcap)}function S(g,x){let y=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function K_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let M=w.program;i.uniformBlockBinding(v,M)}function l(v,w){let M=s[v.id];M===void 0&&(g(v),M=d(v),s[v.id]=M,v.addEventListener("dispose",y));let b=w.program;i.updateUBOMapping(v,b);let m=t.render.frame;r[v.id]!==m&&(p(v),r[v.id]=m)}function d(v){let w=h();v.__bindingPointIndex=w;let M=n.createBuffer(),b=v.__size,m=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,m),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return fe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let w=s[v.id],M=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let m=0,T=M.length;m<T;m++){let A=M[m];if(Array.isArray(A))for(let C=0,R=A.length;C<R;C++)u(A[C],m,C,b);else u(A,m,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,w,M,b){if(S(v,w,M,b)===!0){let m=v.__offset,T=v.value;if(Array.isArray(T)){let A=0;for(let C=0;C<T.length;C++){let R=T[C],N=x(R);f(R,v.__data,A),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(A+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(T,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,m,v.__data)}}function f(v,w,M){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,M)}function S(v,w,M,b){let m=v.value,T=w+"_"+M;if(b[T]===void 0)return typeof m=="number"||typeof m=="boolean"?b[T]=m:ArrayBuffer.isView(m)?b[T]=m.slice():b[T]=m.clone(),!0;{let A=b[T];if(typeof m=="number"||typeof m=="boolean"){if(A!==m)return b[T]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(A.equals(m)===!1)return A.copy(m),!0}}return!1}function g(v){let w=v.uniforms,M=0,b=16;for(let T=0,A=w.length;T<A;T++){let C=Array.isArray(w[T])?w[T]:[w[T]];for(let R=0,N=C.length;R<N;R++){let O=C[R],F=Array.isArray(O.value)?O.value:[O.value];for(let V=0,G=F.length;V<G;V++){let X=F[V],rt=x(X),ft=M%b,ct=ft%rt.boundary,st=ft+ct;M+=ct,st!==0&&b-st<rt.storage&&(M+=b-st),O.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=rt.storage}}}let m=M%b;return m>0&&(M+=b-m),v.__size=M,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",v),w}function y(v){let w=v.target;w.removeEventListener("dispose",y);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function _(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:_}}var j_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;function Q_(){return Ts===null&&(Ts=new Fa(j_,16,16,br,ws),Ts.name="DFG_LUT",Ts.minFilter=zn,Ts.magFilter=zn,Ts.wrapS=ms,Ts.wrapT=ms,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var Tr=class{constructor(t={}){let{canvas:e=Up(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:u=ci}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let S=u,g=new Set([Ql,jl,Kl]),x=new Set([ci,ns,Vo,Ho,Zl,Jl]),y=new Uint32Array(4),_=new Int32Array(4),v=new k,w=null,M=null,b=[],m=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,R=null,N=null,O=null,F=null;this._outputColorSpace=sn;let V=0,G=0,X=null,rt=-1,ft=null,ct=new Ye,st=new Ye,St=null,qt=new Zt(0),zt=0,et=e.width,vt=e.height,pt=1,Xt=null,re=null,oe=new Ye(0,0,et,vt),ce=new Ye(0,0,et,vt),Qt=!1,ut=new No,mt=!1,W=!1,K=new ve,wt=new k,bt=new Ye,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Ft(){return X===null?pt:1}let z=i;function ne(I,q){return e.getContext(I,q)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",_e,!1),e.addEventListener("webglcontextcreationerror",mn,!1),z===null){let q="webgl2";if(z=ne(q,I),z===null)throw ne(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(I){throw fe("WebGLRenderer: "+I.message),I}let Nt,P,E,Y,$,ot,Pt,Bt,dt,xt,Ut,se,B,J,Q,yt,kt,H,Et,at,Ct,Lt,gt;function Ot(){Nt=new o3(z),Nt.init(),Ct=new Y_(z,Nt),P=new jx(z,Nt,t,Ct),E=new W_(z,Nt),P.reversedDepthBuffer&&p&&E.buffers.depth.setReversed(!0),N=z.createFramebuffer(),O=z.createFramebuffer(),F=z.createFramebuffer(),Y=new l3(z),$=new P_,ot=new X_(z,Nt,E,$,P,Ct,Y),Pt=new r3(A),Bt=new dg(z),Lt=new $x(z,Bt),dt=new a3(z,Bt,Y,Lt),xt=new f3(z,dt,Bt,Lt,Y),H=new h3(z,P,ot),Q=new Qx($),Ut=new R_(A,Pt,Nt,P,Lt,Q),se=new $_(A,$),B=new L_,J=new B_(Nt),kt=new Jx(A,Pt,E,xt,f,c),yt=new H_(A,xt,P),gt=new K_(z,Y,P,E),Et=new Kx(z,Nt,Y),at=new c3(z,Nt,Y),Y.programs=Ut.programs,A.capabilities=P,A.extensions=Nt,A.properties=$,A.renderLists=B,A.shadowMap=yt,A.state=E,A.info=Y}Ot(),S!==ci&&(T=new d3(S,e.width,e.height,a,s,r));let Wt=new Wu(A,z);this.xr=Wt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=Nt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Nt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(I){I!==void 0&&(pt=I,this.setSize(et,vt,!1))},this.getSize=function(I){return I.set(et,vt)},this.setSize=function(I,q,lt=!0){if(Wt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}et=I,vt=q,e.width=Math.floor(I*pt),e.height=Math.floor(q*pt),lt===!0&&(e.style.width=I+"px",e.style.height=q+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(et*pt,vt*pt).floor()},this.setDrawingBufferSize=function(I,q,lt){et=I,vt=q,pt=lt,e.width=Math.floor(I*lt),e.height=Math.floor(q*lt),this.setViewport(0,0,I,q)},this.setEffects=function(I){if(S===ci){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let q=0;q<I.length;q++)if(I[q].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ct)},this.getViewport=function(I){return I.copy(oe)},this.setViewport=function(I,q,lt,L){I.isVector4?oe.set(I.x,I.y,I.z,I.w):oe.set(I,q,lt,L),E.viewport(ct.copy(oe).multiplyScalar(pt).round())},this.getScissor=function(I){return I.copy(ce)},this.setScissor=function(I,q,lt,L){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,q,lt,L),E.scissor(st.copy(ce).multiplyScalar(pt).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(I){E.setScissorTest(Qt=I)},this.setOpaqueSort=function(I){Xt=I},this.setTransparentSort=function(I){re=I},this.getClearColor=function(I){return I.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,lt=!0){let L=0;if(I){let U=!1;if(X!==null){let Z=X.texture.format;U=g.has(Z)}if(U){let Z=X.texture.type,nt=x.has(Z),ht=kt.getClearColor(),Rt=kt.getClearAlpha(),Mt=ht.r,Vt=ht.g,It=ht.b;nt?(y[0]=Mt,y[1]=Vt,y[2]=It,y[3]=Rt,z.clearBufferuiv(z.COLOR,0,y)):(_[0]=Mt,_[1]=Vt,_[2]=It,_[3]=Rt,z.clearBufferiv(z.COLOR,0,_))}else L|=z.COLOR_BUFFER_BIT}q&&(L|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(L|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&z.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",_e,!1),e.removeEventListener("webglcontextcreationerror",mn,!1),kt.dispose(),B.dispose(),J.dispose(),$.dispose(),Pt.dispose(),xt.dispose(),Lt.dispose(),gt.dispose(),Ut.dispose(),Wt.dispose(),Wt.removeEventListener("sessionstart",ro),Wt.removeEventListener("sessionend",oo),bi.stop()};function de(I){I.preventDefault(),Ca("WebGLRenderer: Context Lost."),C=!0}function _e(){Ca("WebGLRenderer: Context Restored."),C=!1;let I=Y.autoReset,q=yt.enabled,lt=yt.autoUpdate,L=yt.needsUpdate,U=yt.type;Ot(),Y.autoReset=I,yt.enabled=q,yt.autoUpdate=lt,yt.needsUpdate=L,yt.type=U}function mn(I){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function nn(I){let q=I.target;q.removeEventListener("dispose",nn),We(q)}function We(I){Si(I),$.remove(I)}function Si(I){let q=$.get(I).programs;q!==void 0&&(q.forEach(function(lt){Ut.releaseProgram(lt)}),I.isShaderMaterial&&Ut.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,lt,L,U,Z){q===null&&(q=tt);let nt=U.isMesh&&U.matrixWorld.determinantAffine()<0,ht=ir(I,q,lt,L,U);E.setMaterial(L,nt);let Rt=lt.index,Mt=1;if(L.wireframe===!0){if(Rt=dt.getWireframeAttribute(lt),Rt===void 0)return;Mt=2}let Vt=lt.drawRange,It=lt.attributes.position,Dt=Vt.start*Mt,ae=(Vt.start+Vt.count)*Mt;Z!==null&&(Dt=Math.max(Dt,Z.start*Mt),ae=Math.min(ae,(Z.start+Z.count)*Mt)),Rt!==null?(Dt=Math.max(Dt,0),ae=Math.min(ae,Rt.count)):It!=null&&(Dt=Math.max(Dt,0),ae=Math.min(ae,It.count));let be=ae-Dt;if(be<0||be===1/0)return;Lt.setup(U,L,ht,lt,Rt);let Se,me=Et;if(Rt!==null&&(Se=Bt.get(Rt),me=at,me.setIndex(Se)),U.isMesh)L.wireframe===!0?(E.setLineWidth(L.wireframeLinewidth*Ft()),me.setMode(z.LINES)):me.setMode(z.TRIANGLES);else if(U.isLine){let De=L.linewidth;De===void 0&&(De=1),E.setLineWidth(De*Ft()),U.isLineSegments?me.setMode(z.LINES):U.isLineLoop?me.setMode(z.LINE_LOOP):me.setMode(z.LINE_STRIP)}else U.isPoints?me.setMode(z.POINTS):U.isSprite&&me.setMode(z.TRIANGLES);if(U.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))me.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let De=U._multiDrawStarts,$t=U._multiDrawCounts,En=U._multiDrawCount,ye=Rt?Bt.get(Rt).bytesPerElement:1,Sn=$.get(L).currentProgram.getUniforms();for(let si=0;si<En;si++)Sn.setValue(z,"_gl_DrawID",si),me.render(De[si]/ye,$t[si])}else if(U.isInstancedMesh)me.renderInstances(Dt,be,U.count);else if(lt.isInstancedBufferGeometry){let De=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,$t=Math.min(lt.instanceCount,De);me.renderInstances(Dt,be,$t)}else me.render(Dt,be)};function Be(I,q,lt){I.transparent===!0&&I.side===Le&&I.forceSinglePass===!1?(I.side=Gn,I.needsUpdate=!0,nr(I,q,lt),I.side=mi,I.needsUpdate=!0,nr(I,q,lt),I.side=Le):nr(I,q,lt)}this.compile=function(I,q,lt=null){lt===null&&(lt=I),M=J.get(lt),M.init(q),m.push(M),lt.traverseVisible(function(U){U.isLight&&U.layers.test(q.layers)&&(M.pushLight(U),U.castShadow&&M.pushShadow(U))}),I!==lt&&I.traverseVisible(function(U){U.isLight&&U.layers.test(q.layers)&&(M.pushLight(U),U.castShadow&&M.pushShadow(U))}),M.setupLights();let L=new Set;return I.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let Z=U.material;if(Z)if(Array.isArray(Z))for(let nt=0;nt<Z.length;nt++){let ht=Z[nt];Be(ht,lt,U),L.add(ht)}else Be(Z,lt,U),L.add(Z)}),M=m.pop(),L},this.compileAsync=function(I,q,lt=null){let L=this.compile(I,q,lt);return new Promise(U=>{function Z(){if(L.forEach(function(nt){$.get(nt).currentProgram.isReady()&&L.delete(nt)}),L.size===0){U(I);return}setTimeout(Z,10)}Nt.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let ii=null;function ia(I){ii&&ii(I)}function ro(){bi.stop()}function oo(){bi.start()}let bi=new m0;bi.setAnimationLoop(ia),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(I){ii=I,Wt.setAnimationLoop(I),I===null?bi.stop():bi.start()},Wt.addEventListener("sessionstart",ro),Wt.addEventListener("sessionend",oo),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(I,q);let lt=Wt.enabled===!0&&Wt.isPresenting===!0,L=T!==null&&(X===null||lt)&&T.begin(A,X);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Wt.enabled===!0&&Wt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Wt.cameraAutoUpdate===!0&&Wt.updateCamera(q),q=Wt.getCamera()),I.isScene===!0&&I.onBeforeRender(A,I,q,X),M=J.get(I,m.length),M.init(q),M.state.textureUnits=ot.getTextureUnits(),m.push(M),K.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ut.setFromProjectionMatrix(K,Zi,q.reversedDepth),W=this.localClippingEnabled,mt=Q.init(this.clippingPlanes,W),w=B.get(I,b.length),w.init(),b.push(w),Wt.enabled===!0&&Wt.isPresenting===!0){let nt=A.xr.getDepthSensingMesh();nt!==null&&Lr(nt,q,-1/0,A.sortObjects)}Lr(I,q,0,A.sortObjects),w.finish(),A.sortObjects===!0&&w.sort(Xt,re,q.reversedDepth),_t=Wt.enabled===!1||Wt.isPresenting===!1||Wt.hasDepthSensing()===!1,_t&&kt.addToRenderList(w,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),mt===!0&&Q.beginShadows();let U=M.state.shadowsArray;if(yt.render(U,I,q),mt===!0&&Q.endShadows(),(L&&T.hasRenderPass())===!1){let nt=w.opaque,ht=w.transmissive;if(M.setupLights(),q.isArrayCamera){let Rt=q.cameras;if(ht.length>0)for(let Mt=0,Vt=Rt.length;Mt<Vt;Mt++){let It=Rt[Mt];ls(nt,ht,I,It)}_t&&kt.render(I);for(let Mt=0,Vt=Rt.length;Mt<Vt;Mt++){let It=Rt[Mt];er(w,I,It,It.viewport)}}else ht.length>0&&ls(nt,ht,I,q),_t&&kt.render(I),er(w,I,q)}X!==null&&G===0&&(ot.updateMultisampleRenderTarget(X),ot.updateRenderTargetMipmap(X)),L&&T.end(A),I.isScene===!0&&I.onAfterRender(A,I,q),Lt.resetDefaultState(),rt=-1,ft=null,m.pop(),m.length>0?(M=m[m.length-1],ot.setTextureUnits(M.state.textureUnits),mt===!0&&Q.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,R!==null&&R.renderEnd()};function Lr(I,q,lt,L){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)lt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLightProbeGrid)M.pushLightProbeGrid(I);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ut.intersectsSprite(I)){L&&bt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);let nt=xt.update(I),ht=I.material;ht.visible&&w.push(I,nt,ht,lt,bt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ut.intersectsObject(I))){let nt=xt.update(I),ht=I.material;if(L&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),bt.copy(I.boundingSphere.center)):(nt.boundingSphere===null&&nt.computeBoundingSphere(),bt.copy(nt.boundingSphere.center)),bt.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(ht)){let Rt=nt.groups;for(let Mt=0,Vt=Rt.length;Mt<Vt;Mt++){let It=Rt[Mt],Dt=ht[It.materialIndex];Dt&&Dt.visible&&w.push(I,nt,Dt,lt,bt.z,It)}}else ht.visible&&w.push(I,nt,ht,lt,bt.z,null)}}let Z=I.children;for(let nt=0,ht=Z.length;nt<ht;nt++)Lr(Z[nt],q,lt,L)}function er(I,q,lt,L){let{opaque:U,transmissive:Z,transparent:nt}=I;M.setupLightsView(lt),mt===!0&&Q.setGlobalState(A.clippingPlanes,lt),L&&E.viewport(ct.copy(L)),U.length>0&&wi(U,q,lt),Z.length>0&&wi(Z,q,lt),nt.length>0&&wi(nt,q,lt),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function ls(I,q,lt,L){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[L.id]===void 0){let Dt=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[L.id]=new gi(1,1,{generateMipmaps:!0,type:Dt?ws:ci,minFilter:Mr,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace})}let Z=M.state.transmissionRenderTarget[L.id],nt=L.viewport||ct;Z.setSize(nt.z*A.transmissionResolutionScale,nt.w*A.transmissionResolutionScale);let ht=A.getRenderTarget(),Rt=A.getActiveCubeFace(),Mt=A.getActiveMipmapLevel();A.setRenderTarget(Z),A.getClearColor(qt),zt=A.getClearAlpha(),zt<1&&A.setClearColor(16777215,.5),A.clear(),_t&&kt.render(lt);let Vt=A.toneMapping;A.toneMapping=es;let It=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),M.setupLightsView(L),mt===!0&&Q.setGlobalState(A.clippingPlanes,L),wi(I,lt,L),ot.updateMultisampleRenderTarget(Z),ot.updateRenderTargetMipmap(Z),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ae=0,be=q.length;ae<be;ae++){let Se=q[ae],{object:me,geometry:De,material:$t,group:En}=Se;if($t.side===Le&&me.layers.test(L.layers)){let ye=$t.side;$t.side=Gn,$t.needsUpdate=!0,Ti(me,lt,L,De,$t,En),$t.side=ye,$t.needsUpdate=!0,Dt=!0}}Dt===!0&&(ot.updateMultisampleRenderTarget(Z),ot.updateRenderTargetMipmap(Z))}A.setRenderTarget(ht,Rt,Mt),A.setClearColor(qt,zt),It!==void 0&&(L.viewport=It),A.toneMapping=Vt}function wi(I,q,lt){let L=q.isScene===!0?q.overrideMaterial:null;for(let U=0,Z=I.length;U<Z;U++){let nt=I[U],{object:ht,geometry:Rt,group:Mt}=nt,Vt=nt.material;Vt.allowOverride===!0&&L!==null&&(Vt=L),ht.layers.test(lt.layers)&&Ti(ht,q,lt,Rt,Vt,Mt)}}function Ti(I,q,lt,L,U,Z){I.onBeforeRender(A,q,lt,L,U,Z),I.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),U.onBeforeRender(A,q,lt,L,I,Z),U.transparent===!0&&U.side===Le&&U.forceSinglePass===!1?(U.side=Gn,U.needsUpdate=!0,A.renderBufferDirect(lt,q,L,U,I,Z),U.side=mi,U.needsUpdate=!0,A.renderBufferDirect(lt,q,L,U,I,Z),U.side=Le):A.renderBufferDirect(lt,q,L,U,I,Z),I.onAfterRender(A,q,lt,L,U,Z)}function nr(I,q,lt){q.isScene!==!0&&(q=tt);let L=$.get(I),U=M.state.lights,Z=M.state.shadowsArray,nt=U.state.version,ht=Ut.getParameters(I,U.state,Z,q,lt,M.state.lightProbeGridArray),Rt=Ut.getProgramCacheKey(ht),Mt=L.programs;L.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?q.environment:null,L.fog=q.fog;let Vt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;L.envMap=Pt.get(I.envMap||L.environment,Vt),L.envMapRotation=L.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,Mt===void 0&&(I.addEventListener("dispose",nn),Mt=new Map,L.programs=Mt);let It=Mt.get(Rt);if(It!==void 0){if(L.currentProgram===It&&L.lightsStateVersion===nt)return Fs(I,ht),It}else ht.uniforms=Ut.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,lt,ht),I.onBeforeCompile(ht,A),It=Ut.acquireProgram(ht,Rt),Mt.set(Rt,It),L.uniforms=ht.uniforms;let Dt=L.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Dt.clippingPlanes=Q.uniform),Fs(I,ht),L.needsLights=Pc(I),L.lightsStateVersion=nt,L.needsLights&&(Dt.ambientLightColor.value=U.state.ambient,Dt.lightProbe.value=U.state.probe,Dt.directionalLights.value=U.state.directional,Dt.directionalLightShadows.value=U.state.directionalShadow,Dt.spotLights.value=U.state.spot,Dt.spotLightShadows.value=U.state.spotShadow,Dt.rectAreaLights.value=U.state.rectArea,Dt.ltc_1.value=U.state.rectAreaLTC1,Dt.ltc_2.value=U.state.rectAreaLTC2,Dt.pointLights.value=U.state.point,Dt.pointLightShadows.value=U.state.pointShadow,Dt.hemisphereLights.value=U.state.hemi,Dt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Dt.spotLightMatrix.value=U.state.spotLightMatrix,Dt.spotLightMap.value=U.state.spotLightMap,Dt.pointShadowMatrix.value=U.state.pointShadowMatrix),L.lightProbeGrid=M.state.lightProbeGridArray.length>0,L.currentProgram=It,L.uniformsList=null,It}function Us(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=Yo.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function Fs(I,q){let lt=$.get(I);lt.outputColorSpace=q.outputColorSpace,lt.batching=q.batching,lt.batchingColor=q.batchingColor,lt.instancing=q.instancing,lt.instancingColor=q.instancingColor,lt.instancingMorph=q.instancingMorph,lt.skinning=q.skinning,lt.morphTargets=q.morphTargets,lt.morphNormals=q.morphNormals,lt.morphColors=q.morphColors,lt.morphTargetsCount=q.morphTargetsCount,lt.numClippingPlanes=q.numClippingPlanes,lt.numIntersection=q.numClipIntersection,lt.vertexAlphas=q.vertexAlphas,lt.vertexTangents=q.vertexTangents,lt.toneMapping=q.toneMapping}function Ai(I,q){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;v.setFromMatrixPosition(q.matrixWorld);for(let lt=0,L=I.length;lt<L;lt++){let U=I[lt];if(U.texture!==null&&U.boundingBox.containsPoint(v))return U}return null}function ir(I,q,lt,L,U){q.isScene!==!0&&(q=tt),ot.resetTextureUnits();let Z=q.fog,nt=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?q.environment:null,ht=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Re.workingColorSpace,Rt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,Mt=Pt.get(L.envMap||nt,Rt),Vt=L.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,It=!!lt.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),Dt=!!lt.morphAttributes.position,ae=!!lt.morphAttributes.normal,be=!!lt.morphAttributes.color,Se=es;L.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Se=A.toneMapping);let me=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,De=me!==void 0?me.length:0,$t=$.get(L),En=M.state.lights;if(mt===!0&&(W===!0||I!==ft)){let Ve=I===ft&&L.id===rt;Q.setState(L,I,Ve)}let ye=!1;L.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==En.state.version||$t.outputColorSpace!==ht||U.isBatchedMesh&&$t.batching===!1||!U.isBatchedMesh&&$t.batching===!0||U.isBatchedMesh&&$t.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&$t.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&$t.instancing===!1||!U.isInstancedMesh&&$t.instancing===!0||U.isSkinnedMesh&&$t.skinning===!1||!U.isSkinnedMesh&&$t.skinning===!0||U.isInstancedMesh&&$t.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&$t.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&$t.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&$t.instancingMorph===!1&&U.morphTexture!==null||$t.envMap!==Mt||L.fog===!0&&$t.fog!==Z||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Q.numPlanes||$t.numIntersection!==Q.numIntersection)||$t.vertexAlphas!==Vt||$t.vertexTangents!==It||$t.morphTargets!==Dt||$t.morphNormals!==ae||$t.morphColors!==be||$t.toneMapping!==Se||$t.morphTargetsCount!==De||!!$t.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(ye=!0):(ye=!0,$t.__version=L.version);let Sn=$t.currentProgram;ye===!0&&(Sn=nr(L,q,U),R&&L.isNodeMaterial&&R.onUpdateProgram(L,Sn,$t));let si=!1,hs=!1,sr=!1,ke=Sn.getUniforms(),on=$t.uniforms;if(E.useProgram(Sn.program)&&(si=!0,hs=!0,sr=!0),L.id!==rt&&(rt=L.id,hs=!0),$t.needsLights){let Ve=Ai(M.state.lightProbeGridArray,U);$t.lightProbeGrid!==Ve&&($t.lightProbeGrid=Ve,hs=!0)}if(si||ft!==I){E.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ke.setValue(z,"projectionMatrix",I.projectionMatrix),ke.setValue(z,"viewMatrix",I.matrixWorldInverse);let us=ke.map.cameraPosition;us!==void 0&&us.setValue(z,wt.setFromMatrixPosition(I.matrixWorld)),P.logarithmicDepthBuffer&&ke.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&ke.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),ft!==I&&(ft=I,hs=!0,sr=!0)}if($t.needsLights&&(En.state.directionalShadowMap.length>0&&ke.setValue(z,"directionalShadowMap",En.state.directionalShadowMap,ot),En.state.spotShadowMap.length>0&&ke.setValue(z,"spotShadowMap",En.state.spotShadowMap,ot),En.state.pointShadowMap.length>0&&ke.setValue(z,"pointShadowMap",En.state.pointShadowMap,ot)),U.isSkinnedMesh){ke.setOptional(z,U,"bindMatrix"),ke.setOptional(z,U,"bindMatrixInverse");let Ve=U.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ke.setValue(z,"boneTexture",Ve.boneTexture,ot))}U.isBatchedMesh&&(ke.setOptional(z,U,"batchingTexture"),ke.setValue(z,"batchingTexture",U._matricesTexture,ot),ke.setOptional(z,U,"batchingIdTexture"),ke.setValue(z,"batchingIdTexture",U._indirectTexture,ot),ke.setOptional(z,U,"batchingColorTexture"),U._colorsTexture!==null&&ke.setValue(z,"batchingColorTexture",U._colorsTexture,ot));let fs=lt.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&H.update(U,lt,Sn),(hs||$t.receiveShadow!==U.receiveShadow)&&($t.receiveShadow=U.receiveShadow,ke.setValue(z,"receiveShadow",U.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&q.environment!==null&&(on.envMapIntensity.value=q.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Q_()),hs){if(ke.setValue(z,"toneMappingExposure",A.toneMappingExposure),$t.needsLights&&sa(on,sr),Z&&L.fog===!0&&se.refreshFogUniforms(on,Z),se.refreshMaterialUniforms(on,L,pt,vt,M.state.transmissionRenderTarget[I.id]),$t.needsLights&&$t.lightProbeGrid){let Ve=$t.lightProbeGrid;on.probesSH.value=Ve.texture,on.probesMin.value.copy(Ve.boundingBox.min),on.probesMax.value.copy(Ve.boundingBox.max),on.probesResolution.value.copy(Ve.resolution)}Yo.upload(z,Us($t),on,ot)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(Yo.upload(z,Us($t),on,ot),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&ke.setValue(z,"center",U.center),ke.setValue(z,"modelViewMatrix",U.modelViewMatrix),ke.setValue(z,"normalMatrix",U.normalMatrix),ke.setValue(z,"modelMatrix",U.matrixWorld),L.uniformsGroups!==void 0){let Ve=L.uniformsGroups;for(let us=0,rr=Ve.length;us<rr;us++){let Ic=Ve[us];gt.update(Ic,Sn),gt.bind(Ic,Sn)}}return Sn}function sa(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function Pc(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(I,q,lt){let L=$.get(I);L.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),$.get(I.texture).__webglTexture=q,$.get(I.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:lt,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){let lt=$.get(I);lt.__webglFramebuffer=q,lt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,lt=0){X=I,V=q,G=lt;let L=null,U=!1,Z=!1;if(I){let ht=$.get(I);if(ht.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(z.FRAMEBUFFER,ht.__webglFramebuffer),ct.copy(I.viewport),st.copy(I.scissor),St=I.scissorTest,E.viewport(ct),E.scissor(st),E.setScissorTest(St),rt=-1;return}else if(ht.__webglFramebuffer===void 0)ot.setupRenderTarget(I);else if(ht.__hasExternalTextures)ot.rebindTextures(I,$.get(I.texture).__webglTexture,$.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Vt=I.depthTexture;if(ht.__boundDepthTexture!==Vt){if(Vt!==null&&$.has(Vt)&&(I.width!==Vt.image.width||I.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(I)}}let Rt=I.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Z=!0);let Mt=$.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Mt[q])?L=Mt[q][lt]:L=Mt[q],U=!0):I.samples>0&&ot.useMultisampledRTT(I)===!1?L=$.get(I).__webglMultisampledFramebuffer:Array.isArray(Mt)?L=Mt[lt]:L=Mt,ct.copy(I.viewport),st.copy(I.scissor),St=I.scissorTest}else ct.copy(oe).multiplyScalar(pt).floor(),st.copy(ce).multiplyScalar(pt).floor(),St=Qt;if(lt!==0&&(L=N),E.bindFramebuffer(z.FRAMEBUFFER,L)&&E.drawBuffers(I,L),E.viewport(ct),E.scissor(st),E.setScissorTest(St),U){let ht=$.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,ht.__webglTexture,lt)}else if(Z){let ht=q;for(let Rt=0;Rt<I.textures.length;Rt++){let Mt=$.get(I.textures[Rt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Rt,Mt.__webglTexture,lt,ht)}}else if(I!==null&&lt!==0){let ht=$.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ht.__webglTexture,lt)}rt=-1},this.readRenderTargetPixels=function(I,q,lt,L,U,Z,nt,ht=0){if(!(I&&I.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=$.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&nt!==void 0&&(Rt=Rt[nt]),Rt){E.bindFramebuffer(z.FRAMEBUFFER,Rt);try{let Mt=I.textures[ht],Vt=Mt.format,It=Mt.type;if(I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ht),!P.textureFormatReadable(Vt)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(It)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-L&&lt>=0&&lt<=I.height-U&&z.readPixels(q,lt,L,U,Ct.convert(Vt),Ct.convert(It),Z)}finally{let Mt=X!==null?$.get(X).__webglFramebuffer:null;E.bindFramebuffer(z.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(I,q,lt,L,U,Z,nt,ht=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=$.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&nt!==void 0&&(Rt=Rt[nt]),Rt)if(q>=0&&q<=I.width-L&&lt>=0&&lt<=I.height-U){E.bindFramebuffer(z.FRAMEBUFFER,Rt);let Mt=I.textures[ht],Vt=Mt.format,It=Mt.type;if(I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ht),!P.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Dt),z.bufferData(z.PIXEL_PACK_BUFFER,Z.byteLength,z.STREAM_READ),z.readPixels(q,lt,L,U,Ct.convert(Vt),Ct.convert(It),0);let ae=X!==null?$.get(X).__webglFramebuffer:null;E.bindFramebuffer(z.FRAMEBUFFER,ae);let be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Op(z,be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Dt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Z),z.deleteBuffer(Dt),z.deleteSync(be),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,lt=0){let L=Math.pow(2,-lt),U=Math.floor(I.image.width*L),Z=Math.floor(I.image.height*L),nt=q!==null?q.x:0,ht=q!==null?q.y:0;ot.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,lt,0,0,nt,ht,U,Z),E.unbindTexture()},this.copyTextureToTexture=function(I,q,lt=null,L=null,U=0,Z=0){let nt,ht,Rt,Mt,Vt,It,Dt,ae,be,Se=I.isCompressedTexture?I.mipmaps[Z]:I.image;if(lt!==null)nt=lt.max.x-lt.min.x,ht=lt.max.y-lt.min.y,Rt=lt.isBox3?lt.max.z-lt.min.z:1,Mt=lt.min.x,Vt=lt.min.y,It=lt.isBox3?lt.min.z:0;else{let on=Math.pow(2,-U);nt=Math.floor(Se.width*on),ht=Math.floor(Se.height*on),I.isDataArrayTexture?Rt=Se.depth:I.isData3DTexture?Rt=Math.floor(Se.depth*on):Rt=1,Mt=0,Vt=0,It=0}L!==null?(Dt=L.x,ae=L.y,be=L.z):(Dt=0,ae=0,be=0);let me=Ct.convert(q.format),De=Ct.convert(q.type),$t;q.isData3DTexture?(ot.setTexture3D(q,0),$t=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ot.setTexture2DArray(q,0),$t=z.TEXTURE_2D_ARRAY):(ot.setTexture2D(q,0),$t=z.TEXTURE_2D),E.activeTexture(z.TEXTURE0),E.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),E.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),E.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let En=E.getParameter(z.UNPACK_ROW_LENGTH),ye=E.getParameter(z.UNPACK_IMAGE_HEIGHT),Sn=E.getParameter(z.UNPACK_SKIP_PIXELS),si=E.getParameter(z.UNPACK_SKIP_ROWS),hs=E.getParameter(z.UNPACK_SKIP_IMAGES);E.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),E.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),E.pixelStorei(z.UNPACK_SKIP_PIXELS,Mt),E.pixelStorei(z.UNPACK_SKIP_ROWS,Vt),E.pixelStorei(z.UNPACK_SKIP_IMAGES,It);let sr=I.isDataArrayTexture||I.isData3DTexture,ke=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){let on=$.get(I),fs=$.get(q),Ve=$.get(on.__renderTarget),us=$.get(fs.__renderTarget);E.bindFramebuffer(z.READ_FRAMEBUFFER,Ve.__webglFramebuffer),E.bindFramebuffer(z.DRAW_FRAMEBUFFER,us.__webglFramebuffer);for(let rr=0;rr<Rt;rr++)sr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$.get(I).__webglTexture,U,It+rr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$.get(q).__webglTexture,Z,be+rr)),z.blitFramebuffer(Mt,Vt,nt,ht,Dt,ae,nt,ht,z.DEPTH_BUFFER_BIT,z.NEAREST);E.bindFramebuffer(z.READ_FRAMEBUFFER,null),E.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(U!==0||I.isRenderTargetTexture||$.has(I)){let on=$.get(I),fs=$.get(q);E.bindFramebuffer(z.READ_FRAMEBUFFER,O),E.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Ve=0;Ve<Rt;Ve++)sr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,on.__webglTexture,U,It+Ve):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,on.__webglTexture,U),ke?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fs.__webglTexture,Z,be+Ve):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fs.__webglTexture,Z),U!==0?z.blitFramebuffer(Mt,Vt,nt,ht,Dt,ae,nt,ht,z.COLOR_BUFFER_BIT,z.NEAREST):ke?z.copyTexSubImage3D($t,Z,Dt,ae,be+Ve,Mt,Vt,nt,ht):z.copyTexSubImage2D($t,Z,Dt,ae,Mt,Vt,nt,ht);E.bindFramebuffer(z.READ_FRAMEBUFFER,null),E.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ke?I.isDataTexture||I.isData3DTexture?z.texSubImage3D($t,Z,Dt,ae,be,nt,ht,Rt,me,De,Se.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D($t,Z,Dt,ae,be,nt,ht,Rt,me,Se.data):z.texSubImage3D($t,Z,Dt,ae,be,nt,ht,Rt,me,De,Se):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Z,Dt,ae,nt,ht,me,De,Se.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Z,Dt,ae,Se.width,Se.height,me,Se.data):z.texSubImage2D(z.TEXTURE_2D,Z,Dt,ae,nt,ht,me,De,Se);E.pixelStorei(z.UNPACK_ROW_LENGTH,En),E.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ye),E.pixelStorei(z.UNPACK_SKIP_PIXELS,Sn),E.pixelStorei(z.UNPACK_SKIP_ROWS,si),E.pixelStorei(z.UNPACK_SKIP_IMAGES,hs),Z===0&&q.generateMipmaps&&z.generateMipmap($t),E.unbindTexture()},this.initRenderTarget=function(I){$.get(I).__webglFramebuffer===void 0&&ot.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ot.setTextureCube(I,0):I.isData3DTexture?ot.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ot.setTexture2DArray(I,0):ot.setTexture2D(I,0),E.unbindTexture()},this.resetState=function(){V=0,G=0,X=null,E.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var Bh=(n,t,e)=>Math.min(e,Math.max(t,n)),rn={x:.92,z:1.84},Xu={x:-6.13,z:2.75},Tn={x:2.58,z:.66},is={x:.28,y:2.24,z:.2},b0=()=>({x:-1.23,z:2.26,yaw:-.074,heading:Math.PI/2}),Es=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),uc=n=>Es(n,rn)<.013,Qe=n=>Math.atan2(Math.sin(n),Math.cos(n)),zh=(n,t)=>({x:Bh(n,-6.13,4.69),z:Bh(t,.39,5.16)}),w0={front:-1.18,back:6.68,edge:6.91},T0=.202,A0=43;function E0(n,t,e,i){let s=Math.cos(n.yaw),r=Math.sin(n.yaw),o=i/Math.hypot(t,e),a=n.x+o*(t*s-e*r),c=n.z-o*(t*r+e*s),l=zh(a,c);return a!==l.x&&Math.abs(c-n.z)<i*.35&&(l.z=n.z),c!==l.z&&Math.abs(a-n.x)<i*.35&&(l.x=n.x),l}var Yr=(n,t)=>Math.atan2(t.x-n.x,n.z-t.z);function C0(n){let t=Math.round(Qe(n.heading+n.yaw)/(Math.PI/4));return{direction:Math.abs(t),side:t<0&&t>-4?-1:1}}function Yu({x:n,z:t,yaw:e}){let i=Math.sin(e),s=Math.cos(e),r=.48*n+.24,o=.48*(t-rn.z)+.06,a=Bh(5.48-r*i-o*s,4.97,5.63),c=Bh(r*s-o*i,-1.52,1.52);return{x:n+a*i-c*s,y:2.47,z:t+a*s+c*i}}var kh=1.62,Js=.55,S0=Yu({...rn,yaw:Js}),qu=Object.fromEntries(Object.keys(is).map(n=>[n,S0[n]+(is[n]-S0[n])*kh]));function R0(n,t,e){let i=Qe(n.yaw+t);if(e||!uc(n))return{yaw:i,rang:!1};let s=Qe(Js-n.yaw)*Math.sign(t),o=(s<0?s+2*Math.PI:s)<=Math.abs(t)||Math.abs(Qe(Js-i))<.046;return{yaw:o?Js:i,rang:o}}function Zu(n){return n.found&&!n.read?"print":Es(n,Tn)<1.12?"kitty":Es(n,Xu)<1.71?"door":n.won&&!n.found?"kitty":n.centered||Es(n,is)<1?"sun":n.found?"print":"tile"}function Ju(n){let t=Math.sin(n)<-.45?-1:1,e=Tn.x-t*.59*Math.cos(n),i=Tn.z+t*.59*Math.sin(n);return{x:e,z:i,side:t}}function P0(n,t,e){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s);return r<=e?{...t,arrived:!0}:{x:n.x+e*i/r,z:n.z+e*s/r,arrived:!1}}function qr(n){let t=n.domElement,e=Math.round(Math.min(3456,Math.max(1672,t.clientWidth*window.devicePixelRatio)));t.width!==e&&n.setSize(e,Math.round(e*941/1672),!1)}function I0({width:n,height:t}){let e=n/(Math.PI/2+.19);return{x:e/n,y:e/t}}var L0={day:"marina",night:"indigo",town:"campanile",lamps:"campanilenight",port:"porto",boats:"portonight",grove:"limonaia",villa:"limonaianight",cape:"headland",trees:"cypress"},Gh=Object.values(L0);function Vh(n,t,e=!1){let i={late:{value:0},dusk:{value:0},time:{value:0}};for(let[r,o]of Object.entries(L0))i[r]={value:t(o)};i.scale={value:I0(i.day.value.image)};let s=n(new ie(2,2),new dn({uniforms:i,depthWrite:!1,defines:e?{LOGGIA:1}:{},vertexShader:`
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
      }`,fragmentShader:ty}),0,0,0);return s.frustumCulled=!1,s.renderOrder=-5,s}var ty=`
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
  }`;var Hh=["nina","stroll","amble","skip","stride","marching","backswing","descent"];function Wh(n){let t=(p,u,f,S,g,x,y,_)=>({sheet:p,x:u,y:f,w:S,h:g,px:x,py:y,size:1.48/_}),e=[[314,483],[769,484],[1218,484],[324,998],[778,997],[1192,996]].map(([p,u],f)=>{let S=f%3*512,g=f<3?0:512;return t("nina",S,g,512,512,p-S,u-g,f<3?468:479)}),i=(p,u,f,S,g)=>S.map((x,y)=>{let _=Math.floor(y*443.5);return t(p,_,u,443,443,x-_,g[y]-u,f)}),s=[i("stroll",0,395,[260,683,1104,1529],[411,410,410,410]),i("amble",0,409,[238,673,1113,1559],[433,428,429,427]),i("skip",0,414,[246,691,1125,1582],[430,430,429,429]),i("amble",444,404,[247,682,1128,1551],[861,865,857,865]),i("stroll",444,402,[257,678,1099,1524],[861,861,861,861])],[r,,o,a]=i("skip",444,415,[261,668,1061,1507],[868,868,831,833]),c=i("stride",0,394,[237,686,1124,1580],[427,402,421,394]),l=i("stride",444,394,[216,684,1131,1572],[856,854,854,868]),d=(p,u,f)=>{let S=p%3*512,g=p<3?0:512;return t("backswing",S,g,512,512,u-S,f-g,483)},h=(p,u)=>{let f=Math.floor(p*443.5);return t("marching",f,0,443,887,u-f,830,791)};s[0][2]=h(2,1148),s[0][3]=h(3,1587),s[4][2]=h(0,262),s[4][3]=h(1,712),s[1][2]=d(2,1270,506),s[2][2]=d(0,276,498),s[2][3]=d(3,283,1009),s[3][2]=d(5,1254,1008),c[2]=d(1,767,506),l[2]=t("descent",0,0,887,887,365,861,884),l[3]=t("descent",887,0,887,887,346,881,884);for(let p of[...e,...s.flat(),r,o,a,...c,...l])p.map=n(p.sheet,[p.x,p.y,p.w,p.h]);return(p,u,f,S,g=!1)=>{let{direction:x,side:y}=C0({...u,yaw:S}),_=u.slope&&x===2?u.slope>0?c:l:s[x],v=u.walking?_[Math.floor(u.distance/.238)%4]:e[x],w=v;u.tentative?w=e[5]:(u.lookingUp||u.centered&&x===2&&!u.walking)&&(w=r),g&&(w=u.stroke===0?o:a);let M=g?u.petSide:y,b=(w.w/2-w.px)*M*w.size;return p.material.map=w.map,p.scale.set(w.w*w.size*M,w.h*w.size,1),p.position.set(u.x+b*Math.cos(S),f+(w.py-w.h/2)*w.size+.009,u.z-b*Math.sin(S)),p.rotation.y=S,u.walking&&x===2&&v===w&&!u.slope&&(w===_[0]||w===_[2])}}function Kn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new $e,l=0;for(let d=0;d<n.length;++d){let h=n[d],p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(t){let u;if(e)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,d),l+=u}}if(e){let d=0,h=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let f=0;f<u.count;++f)h.push(u.getX(f)+d);d+=n[p].attributes.position.count}c.setIndex(h)}for(let d in r){let h=D0(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(let d in o){let h=o[d][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let p=0;p<h;++p){let u=[];for(let S=0;S<o[d].length;++S)u.push(o[d][S][p]);let f=D0(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(f)}}}return c}function D0(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let d=n[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let o=new t(r),a=new gn(o,e,i),c=0;for(let l=0;l<n.length;++l){let d=n[l];if(d.isInterleavedBufferAttribute){let h=c/e;for(let p=0,u=d.count;p<u;p++)for(let f=0;f<e;f++){let S=d.getComponent(p,f);a.setComponent(p+h,f,S)}}else o.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}function N0(n){let t=new ie(8.21,4.95,180,120),e=t.attributes.position,i=t.attributes.uv;for(let s=0;s<e.count;s++){let r=Math.abs(i.getX(s)*720-360),o=(1-i.getY(s))*480,a=0;if(n){let c=Math.hypot(r,Math.min(o-172,0));c<110&&(a=-.09),c>=110&&c<145&&(a=.14),r>=102&&r<=152&&(o>=162&&o<=178||o>=429)&&(a=.19),r>238&&r<337&&o>=253&&o<=267&&(a=.15),r>175&&r<225&&o>121&&o<180&&(a=.2);let l=Math.abs(r-192)/40;l<1&&o>368&&(a=.37*Math.sqrt(1-l*l))}else for(let c of[0,230]){let l=Math.abs(r-c);l<65&&o>357&&o<375&&(a=.22),o>175&&o<357&&((c&&r>176&&r<288||!c&&l<55)&&(a=-.07),(c&&r>243&&r<288||!c&&l>55&&l<90)&&(a=.14))}e.setZ(s,a)}return t.computeVertexNormals(),t}function U0(n){let t=n===1,e=t?[[.117,0],[.138,.02],[.131,.037],[.19,.115],[.202,.205],[.185,.265],[.146,.29],[.159,.329],[.124,.332],[.117,.29],[0,.28]]:[[.143,0],[.172,.026],[.17,.056],[.253,.166],[.26,.277],[.183,.376],[.202,.405],[.145,.411],[.133,.337],[0,.327]],i=new Fn(e.map(f=>new At(...f)),28),s=i.attributes.position,r=i.attributes.uv,o=t?.329:.405;for(let f=0;f<s.count;f++)r.setY(f,Math.min(1,s.getY(f)/o));let a=[];for(let[f,S,g,x]of[[o,t?.154:.194,.012,n===2?2443128:14055491],[o-.025,t?.15:.188,.005,16036704],[.025,t?.137:.17,.009,n===2?2312077:12082226]])a.push(ss(new Jt(S,g,6,28).rotateX(Math.PI/2).translate(0,f,0),x));let c=new Ht(t?.115:.14,.11,.016,24).translate(0,o-.036,0);a.push(ss(c,4796204));let l=[];for(let f=0;f<4;f++){let S=new ie(t?.78:.89,t?.526:.53,8,5),g=S.attributes.position;for(let x=0;x<g.count;x++){let y=g.getX(x),_=g.getY(x);g.setZ(x,.27-y*y*.94-_*_*1.41)}S.rotateY(f*Math.PI/2+.21).translate(0,t?.738:.608,0),l.push(S)}l.push(new ie(.68,.57).rotateX(-Math.PI/2).translate(0,t?.79:.666,0));let d=Kn(a),h=d.attributes.uv;for(let f=0;f<h.count;f++)h.setXY(f,(1272+h.getX(f)*21)/1536,1-(300+h.getY(f)*13)/1024);let p=[d],u;if(t){let f=new ai(new oi([[0,.267,0],[.007,.37,-.009],[-.025,.443,-.006],[-.016,.527,.004],[0,.58,.009]].map(y=>new k(...y))),14,.029,10),S=new Ht(.014,.027,.24,9).rotateZ(-.68).translate(.071,.481,0),g=new Ht(.01,.021,.205,8).rotateZ(.82).translate(-.094,.505,.01);for(let y of[f,S,g]){let _=y.attributes.uv;for(let v=0;v<_.count;v++){let w=_.getX(v),M=_.getY(v),b=y===f?M:w,m=y===f?w:M;_.setXY(v,(752+b*14)/1536,1-(277+m*42)/1024)}p.push(ss(y,16774351))}let x=[];for(let y=0;y<5;y++){let _=new ie(.168,.151).rotateX(-.42);_.translate(0,.339,.147).rotateY(y*1.256),x.push(_)}u=Kn(x)}return{pot:i,trim:Kn(p),crown:Kn(l),sprouts:u}}function F0(n,t){let e=document.createElement("canvas"),i=e.width=160,s=e.height=320,r=e.getContext("2d");r.drawImage(n,0,0,i,s);let o=r.getImageData(0,0,i,s).data,a=(p,u)=>p<i&&u<s&&o[(p+u*i)*4+3]>110,c=[],l=.66/i;function d(p,u,f,S){c.push(p,u,0,f,S,0,f,S,-t,p,u,0,f,S,-t,p,u,-t)}for(let p=0;p<=s;p++)for(let u=0;u<=i;u++){let f=u*l-.33,S=.66-p*l,g=a(u,p);g!==(u>0&&a(u-1,p))&&d(f,S,f,S-l),g!==(p>0&&a(u,p-1))&&d(f,S,f+l,S)}let h=new $e;return h.setAttribute("position",new xe(c,3)),h.computeVertexNormals(),h}function Zo(n,t=0){let{position:e,normal:i,uv:s}=n.attributes;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),c=e.getZ(r),l=Math.abs(i.getZ(r))>.72;s.setXY(r,(l?o:c)/1.17+t,(l?a:a*i.getX(r)-o*i.getY(r))/1.17+.35*t)}return n}function ss(n,t){let{position:e}=n.attributes,i=new Float32Array(e.count*3),s=new Zt(t);for(let r=0;r<e.count;r++)s.toArray(i,r*3);return n.setAttribute("color",new gn(i,3)),n}function O0(){let n=[];function i(l,d,h,p,u,f=6){let S=new Ht(l,d,h,f).translate(0,p,0);n.push(ss(S,u))}i(.042,.165,.087,.213,2437697),i(.162,.164,.022,.16,16168540),i(.158,.145,.017,.14,2437697),i(.112,.132,.016,-.137,16168540),i(.132,.082,.052,-.17,2437697),i(.065,.041,.038,-.21,16168540);for(let[l,d,h]of[[.262,.033,16168540],[.288,.022,2437697],[-.239,.031,2437697],[-.266,.015,16168540]])n.push(ss(new Ue(d,12,8).translate(0,l,0),h));for(let l=0;l<6;l++){let d=l*Math.PI/3,h=new Ht(.012,.009,.28,7).rotateX(.14).translate(0,0,.126).rotateY(d);n.push(ss(h,2437697)),n.push(ss(new Ue(.016,8,5).translate(0,.16,.167).rotateY(d),16168540))}for(let l of[[[0,.284],[.024,.36],[.134,.37],[.296,.24],[.312,.21]],[[.312,-.285],[.312,.32]],[[.315,.19],[.241,.035],[.187,.019],[.16,.072],[.193,.097],[.202,.076]],[[.31,.13],[.298,-.123],[.197,-.25],[.09,-.233],[.078,-.181],[.106,-.175]]]){let d=new oi(l.map(([h,p])=>new k(0,p,-h)));n.push(ss(new ai(d,22,.012,6,!1),2437697))}let s=new Ht(.143,.104,.27,6,1,!0),r=s.attributes.uv;for(let l=0;l<r.count;l++)r.setX(l,6*r.getX(l));let o=document.createElement("canvas");o.width=64,o.height=128;let a=o.getContext("2d"),c=a.createRadialGradient(31,72,3,31,67,75);for(let[l,d]of[[0,"#fffde6"],[.17,"#fff0b3"],[.43,"#ffd679"],[.72,"#ee933b"],[1,"#853c20"]])c.addColorStop(l,d);return a.fillStyle=c,a.fillRect(0,0,64,128),a.fillStyle="#fffbea88",a.fillRect(6,11,4,89),a.fillRect(11,14,17,3),a.fillStyle="#84401366",a.fillRect(55,0,9,128),{frame:Kn(n),glass:s,panel:o}}function $u(n){let t=[],e=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296;function i(l,d,h,p,u,f=16777215){let S=l.attributes.uv;for(let g=0;g<S.count;g++)S.setXY(g,(d+S.getX(g)*p)/1254,1-(h+(1-S.getY(g))*u)/1254);return ss(l,f)}let s=new oi([[0,0,0],[.38,-.065,.1],[.83,-.17,.035],[1.29,-.135,.15],[1.73,-.33,.23],[2.02,-.49,.21]].map(l=>new k(...l)));t.push(i(new ai(s,28,.021,7),1025,747,28,22,8409131));let r=new ie(1,1,2,6),o=r.attributes.position;for(let l=0;l<o.count;l++){let d=o.getX(l),h=o.getY(l)+.5,p=Math.sin(h*Math.PI);o.setXYZ(l,.43*d*p+.06*h*h,-.31*h*h-Math.abs(d)*p*.15,h)}r.computeVertexNormals();let a=new Fn([[0,-.107],[.018,-.1],[.024,-.085],[.052,-.065],[.07,-.024],[.069,.018],[.055,.049],[.023,.074],[0,.081]].map(l=>new At(...l)),14),c=[16771218,16773070,10078390,16772260,16771682,12049021];for(let l=0;l<24;l++){let d=s.getPoint((l+.4)/24),h=l*2.4,p=new k(.083+.064*e(),.11*Math.cos(h)-.084,.21*Math.sin(h)).add(d),u=new Fo(d,p);t.push(i(new ai(u,1,.007,5),1025,747,28,22,9468198));for(let f=0;f<5;f++){let S=.15+e()*.16,g=r.clone().scale(S,S,S);g.rotateZ(e()-.5).rotateX(e()-.54).rotateY(h+1.27*f),g.translate(p.x,p.y,p.z);let x=i(g,109,222,29,76,c[Math.floor(e()*c.length)]),y=x.attributes.color;for(let _=1;_<y.count;_+=3)y.setXYZ(_,y.getX(_)*1.36,y.getY(_)*1.2,y.getZ(_)*1.09);t.push(x)}if(l%6===2)t.push(i(a.clone().rotateZ(e()*.8-.4).translate(p.x,p.y-.069,p.z),319,442,49,65));else if(l%4===0){for(let f=0;f<5;f++){let S=new Ue(1,6,4).scale(.016,.034,.009);S.translate(0,.027,0).rotateZ(1.257*f).rotateX(-.67).translate(p.x,p.y,p.z),t.push(i(S,905,701,15,12))}t.push(i(new Ue(.014,8,5).translate(p.x,p.y-.009,p.z+.007),330,442,32,34))}}return Kn(t)}function B0(){let n=[];for(let t=0;t<4;t++){let e=t*Math.PI/2;n.push(ss(new we(1,.006,.008).translate(0,.018,.511).rotateY(e),16763239));for(let i=-3;i<=4;i++){let s=new Ue(i===4?.024:.011,10,6);s.scale(1,.4,1).translate(i*.125,.019,.497).rotateY(e),n.push(ss(s,i===4?16765299:16431441))}}return Kn(n)}var Cs=Math.PI;async function z0(n){let t={},e=["lemon","bloom","stone","pavers",...Gh,"meridian","vespers","props","shutters","doorway",...Hh];return await Promise.all(e.map(async i=>{t[i]=await n(i)})),t}function k0(n,t,e){let i=new Tr({canvas:n,antialias:!0,alpha:!1});qr(i),i.shadowMap.enabled=!0,i.shadowMap.type=ts;let s=new $i,r=new ln(A0,1672/941,1,100),o=new Ii(16773083,2.5);o.position.set(7,8.5,-5.9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-9,right:9,top:8,bottom:-8,far:38}),o.shadow.bias=-16e-5,o.shadow.radius=1.45,o.shadow.normalBias=.012;let a=new Qi(12504063,16163207,1.59),c=new Ii(16770472,.53);c.position.set(-3,.3,5),s.add(c),s.add(o,a,o.target);let l=new Set,d=L=>(l.add(L),L);function h(L,U){let Z=t[L];if(U){let[ht,Rt,Mt,Vt]=U,It=document.createElement("canvas");It.width=Mt,It.height=Vt;let Dt=It.getContext("2d");L==="meridian"?(Dt.translate(627-ht,627),Dt.rotate(Math.PI/12),Dt.drawImage(Z,-627,-627)):Dt.drawImage(Z,ht,Rt,Mt,Vt,0,0,Mt,Vt),Z=It}let nt=d(new Pn(Z));return nt.colorSpace=sn,nt.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),nt.needsUpdate=!0,nt}function p(L,U,Z,nt,ht,Rt=s){let Mt=new je(d(L),d(U));return Mt.position.set(Z,nt,ht),Rt.add(Mt),Mt}function u(L,U={}){return d(new Ke({map:L,...U}))}function f(L,U=16777215){return d(new _i({map:L,color:U}))}let S=new Map;function g(L){return S.has(L)||S.set(L,f(null,L)),S.get(L)}let x=Vh(p,h,!0),y=f(h("stone",[631,4,619,618]));y.color.setRGB(1.45,1.83,2.22),y.map.wrapS=y.map.wrapT=qn;let _=f(h("stone",[4,632,618,618]));_.map.wrapS=_.map.wrapT=qn;let{front:v,back:w,edge:M}=w0,b=h("pavers"),m=3.84;b.wrapS=b.wrapT=Ri;let T=p(new ie(1,1),f(b,16775930),0,0,0);T.rotation.x=-Cs/2,T.receiveShadow=!0;function A(){let Z=mt.visible?v:-18,nt=ut.visible?w:22;T.position.set(0/2,0,(Z+nt)/2),T.scale.set(36,nt-Z,1),b.repeat.set(36/m,(nt-Z)/m),b.offset.set(.5+-18/m,(3.3-nt)/m)}let C=h("stone",[629,629,623,623]),R=p(new ie(.962,.962),f(C),rn.x,.009,rn.z);R.rotation.x=-Cs/2,R.receiveShadow=!0,R.material.emissiveMap=C;let N=new we,O=new Map;function F(L,U,Z,nt,ht,Rt,Mt){if(L===y||L===_){let It=[ht,Rt,Mt,Math.floor(5*Math.abs(Math.sin(U+Z)))].join("/");O.has(It)||O.set(It,Zo(new we(ht,Rt,Mt),U+Z));let Dt=p(O.get(It),L,U,Z,nt);return Dt.receiveShadow=Dt.castShadow=!0,Dt}let Vt=p(N,typeof L=="number"?g(L):L,U,Z,nt);return Vt.scale.set(ht,Rt,Mt),Vt.receiveShadow=Vt.castShadow=!0,Vt}let V=11035944,G=16760651,X=f(C);X.emissive.setRGB(.055,.025,.008);for(let L of[-1,1])F(V,rn.x+L*.5,.009,rn.z,.04,.018,1.04),F(V,rn.x,.009,rn.z+L*.5,.99,.018,.04);let rt=new On({vertexColors:!0,shininess:23,specular:11769711}),ft=p(B0(),rt,rn.x,0,rn.z);ft.receiveShadow=!0;let ct=3.32,st=s.children.length;function St(L){let U=(Mt,Vt,It)=>[L+Vt*Math.cos(Mt),2.65+It*Math.sin(Mt)],Z=new un;Z.moveTo(L-3.32,2.62);for(let Mt=48;Mt>=0;Mt--)Z.lineTo(...U(Mt*Cs/48,3.1,1.36));Z.lineTo(L+3.32,2.62),Z.lineTo(L+3.32,6.8),Z.lineTo(L-3.32,6.8);let nt=p(Zo(new Un(Z,{depth:.4,bevelEnabled:!1})),_,0,0,v-.2);nt.receiveShadow=!0;let ht=[];for(let Mt=0;Mt<23;Mt++){let Vt=Cs*(Mt+.025)/23,It=Cs*(Mt+.975)/23,Dt=new un;Dt.moveTo(...U(Vt,3.09,1.34)),Dt.lineTo(...U(It,3.09,1.34));let ae=Mt===11?1.75:1.64;Dt.lineTo(...U(It,3.32,ae)),Dt.lineTo(...U(Vt,3.32,ae));let be=new Un(Dt,{depth:.53,bevelThickness:.006,bevelSize:.005,bevelSegments:1});ht.push(Zo(be,.271*Mt))}let Rt=p(Kn(ht),y,0,0,v-.26);Rt.receiveShadow=!0}for(let L of[-6.64,0,6.64])St(L);for(let L of[-1,1])F(_,L*14,3.4,v,8.16,6.8,.4),F(y,L*9.91,1.38,v,.46,2.76,.48);let qt=new Fn([[.085,.027],[.085,.054],[.068,.056],[.059,.077],[.052,.11],[.064,.142],[.094,.19],[.105,.225],[.104,.249],[.095,.278],[.058,.339],[.039,.382],[.037,.413],[.046,.438],[.062,.447],[.062,.466]].map(([L,U])=>new At(L,U)),12),zt=Kn([qt,Zo(new we(.17,.034,.17).translate(0,.017,0)),Zo(new we(.14,.039,.14).translate(0,.48,0))]),et=d(new Ms(d(zt),y,51)),vt=0;for(let L of[-6.64,0,6.64]){F(_,L,.11,v,6.64,.22,.36),F(y,L,.23,v,6.64,.1,.43),F(y,L,.851,v,6.64,.078,.405),F(y,L,.795,v,6.64,.041,.339);for(let U=-8;U<=8;U++)et.setMatrixAt(vt++,new ve().makeTranslation(L+U*.359,.275,v))}s.add(et),et.castShadow=et.receiveShadow=!0;let pt=[],Xt=O0(),re=d(new kn(Xt.panel));re.colorSpace=sn,re.wrapS=Ri;let oe=u(re);function ce(L,U,Z){let nt=p(Xt.frame,rt,L,U,Z);nt.castShadow=nt.receiveShadow=!0,pt.push({glass:p(Xt.glass,oe,L,U,Z)})}function Qt(L,U){let{x:Z,y:nt,z:ht}=L.position,Rt=new Qa(16751932,0,4.7,1.42);Rt.position.set(Z,nt,U?w+v-ht-.25:ht+.25),s.add(Rt);let Mt=z(1.23,U?ut:mt);return Mt.position.set(Z,nt,ht+.168),{halo:Mt,warmth:Rt}}for(let L of[-1,1]){let U=L*ct;for(let nt=0;nt<8;nt++)F(y,U,.18+nt*.335,v,.512,.332,.53);for(let[nt,ht,Rt]of[[.22,.72,.44],[.49,.79,.095],[.59,.62,.11],[2.43,.59,.12],[2.56,.69,.16],[2.68,.82,.09]])F(y,U,nt,v,ht,Rt,ht);ce(U,1.895,v+.571);let Z=p(new ie(.36,.36),X,U,1.16,v+.268);Z.rotation.z=Cs/4,Z.receiveShadow=!0}for(let L of[y,_]){let U=s.children.slice(st).filter(ht=>ht.material===L&&ht.castShadow&&!ht.isInstancedMesh),Z=U.map(ht=>ht.geometry.clone().translate(ht.position.x,ht.position.y,ht.position.z));s.remove(...U);let nt=p(Kn(Z),L,0,0,0);nt.castShadow=nt.receiveShadow=!0}let ut=new Xe,mt=new Xe;ut.position.z=w+v,ut.rotation.y=Cs;for(let L of s.children.slice(st)){if(L.isLight)continue;let U=L.clone();U.isInstancedMesh&&d(U),ut.add(U),mt.add(L)}s.add(ut,mt);let W=[],K=h("stone",[4,632,618,618]);K.wrapT=K.wrapS=Ri,K.repeat.y=1.24;for(let L of[-1,1]){let U=L*M,Z=p(N0(L<0),u(h(L<0?"doorway":"shutters")),U,2.475,(v+w)/2),nt=new Xe;s.add(nt),nt.position.set(U,0,(v+w)/2),nt.rotation.y=Z.rotation.y=-L*Cs/2,Z.userData.trim=nt,p(new ie(8.21,6.84),f(K),0,3.42,-.112,nt);let ht=[];Z.userData.wings=ht;for(let Rt of[-1,1]){let Mt=new Xe;nt.add(Mt),p(new ie(16,6.84),f(K),Rt*12.1,3.42,-.112,Mt);for(let[Vt,It,Dt,ae]of[[2.57,.41,5.2,.38],[.165,.56,.33,.47],[.41,.49,.16,.44],[2.59,.46,.084,.41]])Mt.add(F(y,Rt*4.13,Vt,-.038,It,Dt,ae));Mt.add(F(y,Rt*12.1,.11,-.01,16,.22,.21)),ht.push({wing:Mt,arcade:Rt===L?ut:mt})}W.push(Z),Z.userData.sill=L>0?F(y,U-.03,.11,2.75,.16,.22,8):F(y,U+.19,.05,2.75,.4,.1,2.93)}let wt=d(new ie),bt=[];function tt(L,U,Z,nt,ht,Rt,Mt=!1){let Vt=Mt?f(L):u(L);Vt.alphaTest=.43,Vt.side=Le;let It=p(wt,Vt,U,Z,nt);return It.scale.set(ht,Rt,1),It.castShadow=!0,It.receiveShadow=Mt,Mt||bt.push(Vt),It}function _t(){let L=document.createElement("canvas");L.width=L.height=128;let U=L.getContext("2d"),Z=U.createRadialGradient(64,64,0,64,64,64);return Z.addColorStop(0,"#fff"),Z.addColorStop(.36,"#ffffff99"),Z.addColorStop(1,"#ffffff00"),U.fillStyle=Z,U.fillRect(0,0,128,128),d(new kn(L))}let Ft=_t();function z(L,U=s){let Z=new gr(d(new Ys({map:Ft,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:bs})));return Z.scale.set(L,L,1),U.add(Z),Z}function ne(L,U,Z,nt){let ht=p(wt,u(Ft,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),L,.027,U);return ht.rotation.x=-Cs/2,ht.scale.set(Z,nt,1),ht}let Nt=pt.flatMap(({glass:L})=>[Qt(L,!1),Qt(L,!0)]),P=[[0,70,618,500],[625,0,629,617],[625,628,629,626]].map(L=>h("bloom",L)),E=d(new ie(1,1,9,6)),Y=E.attributes.position;for(let L=0;L<Y.count;L++)Y.setZ(L,.16-.43*Y.getX(L)**2-.14*Y.getY(L));E.computeVertexNormals();let $=[],ot=[0,1,2].map(U0),Pt=[[258,344,106,111],[734,380,104,92],[1217,293,133,154]].map(L=>{let U=h("lemon",L);return U.wrapS=qn,U.repeat.x=4,U}),Bt=[h("bloom",[0,630,619,624]),h("lemon",[516,2,503,266]),h("lemon",[1043,16,477,249])],dt=h("lemon"),xt=h("lemon",[627,304,119,100]);function Ut(L,U,Z,nt){let{pot:ht,crown:Rt,trim:Mt,sprouts:Vt}=ot[L],It=p(ht,f(Pt[L]),U,.008,Z),Dt=p(Mt,new _i({vertexColors:!0,map:dt}),U,.008,Z),ae=p(Rt,u(Bt[L],{alphaTest:.37,side:Le}),U,0,Z);bt.push(ae.material),ae.rotation.y=U*1.7+Z;let be=[It,ae,Dt];if(Vt){let Se=p(Vt,u(xt,{alphaTest:.4,side:Le}),U,.008,Z);bt.push(Se.material),be.push(Se)}for(let Se of be)Se.scale.setScalar(nt),Se.material.transparent=!0,Se.castShadow=!0;It.material.color.setRGB(1.34,1.25,1.18),It.rotation.y=U*.83+Z,It.receiveShadow=Dt.receiveShadow=!0,$.push({body:It,pieces:be,w:nt,base:ne(U,Z,nt*1.12,nt*1.05)})}let se=new Xe;s.add(se);let B=(L,U)=>(U<0?mt:se).add(L);function J(L){let U=u(L.material.map,{alphaTest:.43,side:Le,colorWrite:!1,depthWrite:!1}),Z=p(wt,U,0,0,0);return Z.scale.copy(L.scale),Z.position.copy(L.position),Z.rotation.y=Math.atan2(o.position.x,-o.position.z)*-1,Z.castShadow=!0,L.castShadow=!1,Z}function Q(L,U,Z,nt,ht,Rt=0,Mt=!1){let Vt=P[L-3],It=ht*Vt.image.height/Vt.image.width,Dt=tt(Vt,U,Z+It/2,nt,ht,It);return Dt.geometry=E,Dt.scale.z=ht,Dt.rotation.y=Rt,Mt&&(Dt.scale.x=-ht),(nt<v+.79||nt>w-.79)&&B(Dt,nt),Dt}let yt=f(Pt[0],16435608);function kt(L,U){B(F(yt,L,.956,U,.717,.146,.312),U),B(F(14513480,L,1.03,U,.76,.04,.358),U),B(F(9782060,L,.898,U,.729,.028,.32),U);let Z=U===w?Math.PI:0,nt=p(ot[0].crown,u(Bt[0],{alphaTest:.4,side:Le}),L,.812,U);B(nt,U),nt.scale.set(.767,.468,.47),nt.rotation.y=Z,bt.push(nt.material)}for(let L of[-1,1]){Ut(1,L*4.35,-.51,2.22-.125*L),Ut(L===1?0:2,L*3.41,-.27,.97),Ut(L===1?2:0,L*5.11,-.21,.76),Q(4,L*3.32,2.26+.025*L,v+.47,1.86+.14*L,L*.08,L<0),Q(5,L*4.52,2.6,v+.1,1.57,L*.14),Q(4,L*4.6,.44,v+.04,1.21),Q(3,L*4.68,2.46,1.25,3.3,-L*.54,L>0),Ut(1,L*4.31,6.03,1.85+.21*L),Ut(0,L*3.5,5.91,.9),Ut(2,L*5.73,5.87,1.21),Q(5,L*3.32,2.09,w-.42,2.21,0,L===1),Q(4,L*4.96,2.25,w-.61,2.77,0,L===-1),Q(3,L*2.38,2.79,5.39,2.81,L*.13,L===1);let U=L*2.18;kt(U,w),Q(L===1?4:5,U,.31,w-.07,1.13,Math.PI)}Ut(1,6.11,3.87,2.11),Ut(0,5.72,3.53,.81),Ut(2,6.23,2.51,1.08),Q(3,-2.46,2.74,.78,2.93,.13),Q(4,2.8,2.55,.58,2.33,-.4),Q(5,1.63,3.12,-.44,1.4);for(let L of[-1.84,1.96])kt(L,v);Q(4,-1.84,.29,v+.18,1.12,.23),Q(5,1.96,.28,v+.22,1.14,-.15),Ut(0,-2.7,-.23,.63),Ut(2,-5.88,-.23,1.12),Ut(0,5.65,1.35,1.24);let H=f(h("bloom"));H.vertexColors=!0,H.side=Le,H.color.setRGB(1.72,1.65,1.55);let Et=[$u(718),$u(2003)];for(let[L,U,Z,nt,ht,Rt,Mt]of[[-4.56,3.42,-.7,.88,-.26,-.06,0],[4.54,3.58,-.56,.84,3.29,.12,1],[5.26,3.94,1.92,1.13,2.49,.03,0],[3.46,4.39,.78,1.06,-.28,-.025,1],[-3.2,3.78,5.92,.97,.13,.01,1],[3.84,3.91,5.73,.87,3.04,-.09,0],[6.35,4.11,2.32,.97,-1.45,.04,0],[-5.74,3.88,1.45,.87,.68,-.19,1]]){let Vt=p(Et[Mt],H,L,U,Z);Vt.rotation.set(0,ht,Rt,"YXZ"),Vt.scale.setScalar(nt),Vt.castShadow=Vt.receiveShadow=!0}let at=[];function Ct(L,U,Z){let nt=new Xe;s.add(nt),nt.position.set(L.x,L.y,L.z),nt.scale.setScalar(Z),nt.rotation.y=.095;let ht=tt(h("meridian",[U?0:626,0,628,1254]),0,0,0,.66,1.32);nt.add(ht),ht.position.x=U?-.329:.329;let Rt=.049,Mt=ht.clone();Mt.position.z=-Rt,nt.add(Mt);let Vt=d(new On({color:14061616,shininess:34,specular:16765049,side:Le}));p(F0(ht.material.map.image,Rt),Vt,ht.position.x,0,0,nt);let It=U?-.185:.185,Dt=f(null,V),ae=d(new On({color:G,specular:16769679,shininess:23}));p(new Ht(.008,.008,3.6,8),Dt,It,2.13,-.015,nt);let be=[];for(let De=0;De<7;De++){let $t=new Jt(.018,.005,6,12);be.push($t.scale(1,1.65,1).translate(It,.616+De*.063,-.015))}for(let De=0;De<4;De++)be.push(new Ue(.021,12,8).translate(It,.58+De*.126,-.015));p(Kn(be),ae,0,0,0,nt);let Se=[Dt,ae,Vt,ht.material];for(let De of Se)De.transparent=!0;let me=z(1.3,nt);me.position.set(It,0,.016),at.push({group:nt,face:ht,halo:me,finishes:Se})}Ct(is,!1,1),Ct(qu,!0,kh);let Lt=z(.68);Lt.position.set(is.x,is.y,is.z+.024);let gt=h("props",[1200,510,270,328]),Ot=tt(gt,Tn.x,.244,Tn.z,.448,.54);ne(Tn.x,Tn.z,.49,.27);let Wt=p(wt,u(h("vespers")),Tn.x-.11,.023,Tn.z+.077);Wt.scale.set(.33,.22,1),Wt.rotation.set(-Cs/2,0,.33);let de=Wh(h),_e=tt(gt,0,0,0,1,1),mn=J(_e),nn=ne(0,0,.64,.32),We=z(.42),Si=d(new Ms(d(new Gr(1,0)),g(16777215),61)),Be=new xn;Be.scale.set(.037,.009,.019),s.add(Si);let ii=Array.from({length:61},(L,U)=>{let Z=Math.sin(U*76.43)*5,nt=1.92+2.12*Math.cos(U*11.2);return Si.setColorAt(U,new Zt([14291274,16735867,16772044,15612010][U%4])),Be.position.set(Z,.017,nt),Be.rotation.y=U,Be.updateMatrix(),Si.setMatrixAt(U,Be.matrix),{x:Z,z:nt}}).slice(0,17),ia=Array.from({length:44},(L,U)=>{let Z=z(.12+.09*Math.sin(U));return Z.position.set(5.54*Math.sin(U*89),1.83+1.65*Math.sin(U*.56),-4.9),Z}),ro=new Zt(10135515),oo=new Zt(16777215),bi=new Zt(12504063),Lr=new Zt(7900408),er=new Zt(15971214),ls=new Zt(8741804),wi=new Zt(16769716),Ti=new Zt(10796799),nr=new Zt(16775930),Us=new Zt(13032703),Fs=new Zt,Ai=new k,ir=new Vr,sa=new Ci(new k(0,1,0),0);function Pc(L,U){ir.setFromCamera({x:L,y:U},r);let Z=ir.intersectObjects([Ot,...at.map(Rt=>Rt.face)],!1).find(Rt=>Rt.object.visible&&Rt.object.parent.visible);if(Z)return Z.object===Ot?"cat":"sun";let nt=ir.intersectObject(W[0],!1)[0]?.point;if(W[0].visible&&nt&&Math.abs(nt.z-2.75)<1.4&&nt.y<3.75&&nt.project(r).z>=-1)return"door";let ht=ir.ray.intersectPlane(sa,Ai);return!ht||ht.z<-1.45||ht.z>w||Math.abs(ht.x)>7?null:Math.hypot(ht.x-Tn.x,ht.z-Tn.z)<.51?"cat":Math.abs(ht.x-rn.x)<.61&&Math.abs(ht.z-rn.z)<.61?"tile":{x:ht.x,z:ht.z}}function I(L,U,Z){return Ai.set(L,U,Z).project(r),{x:(Ai.x+1)*50,y:(1-Ai.y)*50,visible:Ai.z>=-1&&Ai.z<=1}}function q(L){qr(i);let U=e?0:L.time,Z=L.dusk,nt=Yu(L);mt.visible=nt.z>v+.4,se.visible=ut.visible=nt.z<w-.4,A();for(let It of W){It.visible=It.userData.sill.visible=It.userData.trim.visible=Math.sign(It.position.x)*nt.x<M-.22;for(let{wing:Dt,arcade:ae}of It.userData.wings)Dt.visible=!ae.visible}r.position.set(nt.x,nt.y,nt.z),r.rotation.set(-T0,L.yaw,0,"YXZ"),r.updateMatrixWorld(),x.material.uniforms.time.value=U,x.material.uniforms.dusk.value=Z,a.color.lerpColors(bi,Lr,Z),a.intensity=1.58-.42*Z,a.groundColor.lerpColors(er,ls,Z),c.intensity=.48*(1-Z),o.color.lerpColors(wi,Ti,Z),o.intensity=3.21-2.47*Z,T.material.color.lerpColors(nr,Us,Z),Fs.lerpColors(oo,ro,Z);for(let It of bt)It.color.copy(Fs);_e.material.color.setRGB(1-.34*Z,1-.43*Z,1-.29*Z),oe.color.setRGB(.83+.24*Z,.68+.39*Z,.55+.42*Z);for(let It of W)It.material.color.copy(Fs);let ht=Math.hypot(nt.x-L.x,nt.z-L.z),Rt=(nt.x-L.x)/ht,Mt=(nt.z-L.z)/ht;for(let{body:It,pieces:Dt,w:ae,base:be}of $){let Se=It.position.x-L.x,me=It.position.z-L.z,De=-(Se*Rt+me*Mt),$t=Math.abs(Se*Mt-me*Rt),En=Ni.smoothstep($t,ae*.21+.08,ae*.39+.21),ye=Ni.smoothstep(-De*nt.y/ht,ae*.76,ae),Sn=Math.max(Ni.smoothstep(De,-.36,.08),En,ye);for(let si of Dt)si.material.opacity=Sn;be.material.opacity=.48*Sn}let Vt=at[1].group;Vt.position.copy(L.won?is:qu),Vt.scale.setScalar(L.won?1:kh);for(let{group:It,face:Dt,halo:ae,finishes:be}of at){let Se=It.position.x-L.x,me=It.position.z-L.z,De=Se*Rt+me*Mt,$t=Math.abs(Se*Mt-me*Rt),ye=Math.max(1-Ni.smoothstep(De,.28,1.49),Ni.smoothstep($t,.6,1.35))*Ni.smoothstep(ht-De,1.8,3.25);It.visible=ye>0;for(let Sn of be)Sn.opacity=ye;Dt.material.alphaTest=.43*ye,Dt.material.color.setRGB(1,.97,.91),ae.material.opacity=(L.flare*.48+.1*Z)*ye}Lt.visible=at[0].group.visible,Lt.material.opacity=L.flare,R.material.emissive.setRGB(.49,.42,.32).multiplyScalar(L.centered?.78:.58+.15*Math.sin(U*2.6));for(let It of Nt)It.warmth.intensity=.22+Z*2.87,It.halo.material.opacity=.07+Z*.44;ii.forEach(({x:It,z:Dt},ae)=>{let be=(U*.113+ae*.37)%1;Be.position.set(It-be+.28*Math.sin(ae+U*2),3.92*(1-be),Dt+.3*Math.sin(ae+U*1.1)),Be.rotation.set(U*2+ae,ae+U*1.6,U*2),Be.updateMatrix(),Si.setMatrixAt(ae,Be.matrix)}),Si.instanceMatrix.needsUpdate=!0,ia.forEach((It,Dt)=>{It.material.opacity=Z*Math.max(0,Math.sin(U*1.5+Dt*33))*.77}),L.stroke=Math.round(1+Math.sin(U*7.2)),de(_e,L,0,L.yaw,L.pet),de(mn,L,0,mn.rotation.y,L.pet),nn.position.set(L.x,.03,L.z),Ot.rotation.y=L.yaw,Ot.scale.x=(L.x-Tn.x)*Math.cos(L.yaw)-(L.z-Tn.z)*Math.sin(L.yaw)>0?-.448:.448,Wt.visible=L.won&&!L.found,We.position.set(Tn.x-.135,.101+.031*Math.sin(2.2*U),Tn.z+.092),We.material.opacity=L.won&&!L.found?Z*(.7+.25*Math.sin(4*U)):0,i.render(s,r)}function lt(){for(let L of l)L.dispose();o.dispose(),i.dispose(),i.forceContextLoss()}return{pick:Pc,project:I,draw:q,dispose:lt}}var ey=["arrowleft","arrowright","arrowup","arrowdown","w","a","s","d","q","e"],G0=matchMedia("(prefers-reduced-motion: reduce)").matches,Ku;function V0({image:n,picture:t,sound:e,panel:i,button:s,exit:r,keys:o,story:a=!1,foundCard:c,resume:l,save:d}){let h,p,u,f,S,g,x,y=!1,_=!1,v=!1,w=tt=>document.getElementById(tt);function M(){h={...b0(),time:0,distance:0,walking:!1,centered:!1,pet:!1,dusk:0,flare:0,sky:0,won:!1,found:!1,read:!1},u=f=g=null,x="",S=0,v=!1,o.clear()}if(M(),l){let{x:tt,z:_t,heading:Ft,yaw:z,won:ne,found:Nt}=l;Object.assign(h,zh(tt,_t),{yaw:Qe(z),heading:Qe(Ft),won:ne,found:Nt,sky:+ne,dusk:+ne}),h.centered=uc(h)}function b(){let{x:tt,z:_t,yaw:Ft,heading:z,won:ne,found:Nt}=h;return{x:tt,z:_t,yaw:Ft,heading:z,won:ne,found:Nt,inside:!_}}function m(){y||(y=!0,e.start(!1),e.coast(.9),e.water(0),e.song(h.sky?"nocturne":"terrace",.63,.25))}function T(tt,_t=4){x=tt,S=h.time+_t}function A(tt,_t){h.pet=!1,u=tt,g=_t,o.clear()}function C(){if(m(),h.centered){X();return}A(rn,"tile")}function R(){m(),A(Ju(h.yaw),"cat")}function N(){m(),A(Xu,"door")}function O(){h.heading=-Math.PI/2;for(let tt=0;tt<3;tt++)e.note(0,tt*.24,.42);for(let tt=0;tt<3;tt++)e.note(3,1.42+tt*.24,.24);T("Three little knocks. Three more from inside.",3.8)}function F(tt){h.pet=!0,h.petSide=tt,h.heading=Yr(h,Tn),h.petUntil=h.time+1.7,e.purr(),h.won&&!h.found?(h.found=!0,d?.(),S=0,e.note(4,.5,.41),e.note(2,.91,.38)):T(h.won?"She purrs in time with the waves.":"She\u2019s watching those two pieces of brass.",3.2)}function V(){h.won=!0,h.sky=1,h.flare=1,d?.(),o.clear(),f=null,e.fade(.55),[0,1,2].forEach((tt,_t)=>e.note(tt,_t*.34,.6)),e.song("nocturne",.69,1.43),T("The lighthouse is lit. Something glitters by the cat\u2019s paw.",5)}function G(tt){if(!tt)return;g==="cat"&&(u=Ju(Qe(h.yaw+tt))),h.pet=!1;let _t=R0(h,tt,h.won);h.yaw=_t.yaw,_t.rang?V():h.centered&&!h.won&&(S=0)}function X(){if(m(),h.found){ft();return}if(h.won){R();return}if(!h.centered&&w("onLemon").hidden){C();return}if(!h.centered){T("Look for the yellow lemon on a blue tile. Click it to walk there.",6);return}T("Stay on the tile. Turn "+(Qe(Js-h.yaw)>0?"left":"right")+" until the two halves touch.",6)}function rt(){if(h.won&&!h.found){R();return}if(h.found){h.sky=1-h.sky,e.note(h.sky?2:0,0,.65),e.song(h.sky?"nocturne":"terrace",.62,.8),S=0;return}if(!h.centered){T("Two halves of a sun. The lemon tile marks the spot to stand.",5);return}X()}function ft(){h.read||c?.(),v=!0,h.read=!0,f=null,e.page(),o.clear(),w("arcadePage").hidden=!1,w("arcadeView").inert=!0,w("foldCard").focus({preventScroll:!0})}function ct(){if(v=!1,S=0,a){St();return}w("arcadePage").hidden=!0,w("arcadeView").inert=!1,bt.focus({preventScroll:!0})}function st(){if(v){ct();return}m(),ce[Zu(h)]()}function St(){if(v){ct();return}_=!0,d?.(),p?.dispose(),o.clear(),y&&e.fade(.66),r()}function qt(tt){return tt==="escape"?(St(),!0):!p&&!v?!0:tt==="f"||tt===" "||tt==="enter"?(st(),!0):v?!0:ey.includes(tt)?(m(),document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),o.add(tt),tt==="q"||tt==="e"?G((tt==="q"?1:-1)*.07):(u=g=null,h.pet=!1,S=0),!0):!1}function zt(tt){let _t=bt.getBoundingClientRect();return p.pick((tt.clientX-_t.left)/_t.width*2-1,1-(tt.clientY-_t.top)/_t.height*2)}function et(tt){tt==="tile"?C():tt==="cat"?R():tt==="sun"?rt():tt==="door"?N():tt?A(zh(tt.x,tt.z)):X()}function vt(tt){let _t=(P,E)=>+o.has(P)-o.has(E),Ft=_t("d","a")+_t("arrowright","arrowleft"),z=_t("w","s")+_t("arrowup","arrowdown"),ne=tt*2.57,Nt;if(Ft||z){h.heading=Math.atan2(Ft,z)-h.yaw;let P=E0(h,Ft,z,ne);!h.won&&!h.centered&&Es(rn,P)<.205&&Es(rn,P)<Es(rn,h)?(o.clear(),u=rn):Nt=P}if(u&&(Nt=P0(h,u,ne)),h.walking=Nt&&Es(h,Nt)>1e-5,h.walking){let P=Math.floor(h.distance/.476);h.distance+=Es(h,Nt),Math.floor(h.distance/.476)!==P&&e.step(!1),h.heading=Yr(h,Nt),h.x=Nt.x,h.z=Nt.z}Nt?.arrived&&(u=null,h.walking=!1,g==="cat"&&F(Nt.side),g==="door"&&O(),g=null),!h.walking&&!h.centered&&uc(h)&&!h.won&&(h.x=rn.x,h.z=rn.z,e.note(0,0,.47),S=0,h.heading=Yr(h,is),Math.abs(Qe(h.yaw-Js))<.046&&(h.yaw=Js,V())),h.centered=!h.walking&&uc(h),G(tt*_t("q","e")*1.68),h.pet&&h.time>=h.petUntil&&(h.pet=!1)}function pt(tt,_t){let Ft=w(tt);Ft.style.left=_t.x+"%",Ft.style.top=_t.y+"%",Ft.hidden=!_t.visible||_t.x<3||_t.x>97||_t.y<7||_t.y>92}function Xt(tt,_t){w(tt).textContent!==_t&&(w(tt).textContent=_t)}function re(){p.draw(h);let tt=h.won&&!h.found;w("onKitten").setAttribute("aria-label",tt?"Check her paw":"Pet the cat");let _t=h.found?"The cat\u2019s postcard":tt?"Look under the cat\u2019s paw":h.centered?"Make the sun whole":"Stand on the lemon tile";Xt("arcadeGoal",_t);let Ft=Zu(h),z={print:"Read the postcard",sun:h.found?h.sky?"Bring back daylight":"Bring back moonlight":"Study the sun",kitty:tt?"Check her paw":"Pet the cat",tile:"Walk to the tile",door:"Knock on the door"},ne="WASD or arrows to walk  \xB7  Q/E or drag to turn";h.found&&!h.read?ne="A postcard under her paw!":h.centered&&!h.won&&(ne=Math.abs(Qe(Js-h.yaw))>1.35?"Turn back toward the bay":"Turn until the halves meet"),Xt("arcadeHint",h.time<S?x:ne),Xt("arcadeVerb",z[Ft]),w("tinyPrint").hidden=Ft!=="print",w("arcadeUse").classList.toggle("discovery",h.found&&!h.read);let Nt=p.project(rn.x,.11,rn.z);!h.centered&&!h.won?pt("onLemon",Nt):w("onLemon").hidden=!0;let P=p.project(Tn.x,.69,Tn.z),E=p.project(h.x,1.51,h.z),Y=Math.abs(P.x-E.x)<4.4&&P.y>=E.y,$=!w("onLemon").hidden&&Math.hypot(P.x-Nt.x,P.y-Nt.y)<4.2;!h.pet&&!h.found&&!$&&!Y?pt("onKitten",P):w("onKitten").hidden=!0,w("onKitten").classList.toggle("beckon",tt),w("swapSky").hidden=!h.found,Xt("swapSky",h.sky?"Daylight":"Moonlight")}function oe(tt){!p||v||(h.time+=tt,vt(tt),h.dusk+=Math.sign(h.sky-h.dusk)*Math.min(Math.abs(h.sky-h.dusk),tt*(G0?3:.54)),h.flare=Math.max(0,h.flare-tt*.86),re())}let ce={tick:oe,key:qt,checkpoint:a?b:null,close:St,help:X,use:st,sun:rt,door:N,tile:C,kitty:R,print:ft,fold:ct,sky:rt,left:()=>{m(),G(.196)},right:()=>{m(),G(-.196)},reset:()=>{m(),M(),d?.(),w("arcade").focus({preventScroll:!0}),e.song("terrace",.63),re()}},Qt=w("turnL").querySelector("svg").outerHTML,ut=s("reset","\u21BB","round",'aria-label="Reset scene" title="Reset scene"')+s("close","\xD7","round",'aria-label="Leave the loggia" title="Leave the loggia"'),mt=s("help",w("journal").querySelector("svg").outerHTML+'<span id="arcadeGoal">The Lemon Loggia</span>',"arcadeRibbon",'title="A clue"'),W=s("use",'<img id="tinyPrint" src="'+n("vespers")+'" alt="" hidden><kbd>F</kbd><span id="arcadeVerb"></span>',"arcadeUse",'id="arcadeUse"'),K=s("left",Qt+"<b>Q</b>","arcadeTurn",'id="lookLeft" aria-label="Turn left"')+'<span role="status" id="arcadeHint"></span>'+W+s("right","<b>E</b>"+Qt,"arcadeTurn",'id="lookRight" aria-label="Turn right"'),wt='<div id="arcadePage" class="veil" hidden><article class="paper postcard"><img alt="A black cat beneath the golden sun" src="'+n("vespers")+'"><div><div class="tag">The Lemon Loggia</div><h2>Wish you were here</h2><p>On the back, in Lina\u2019s handwriting</p><p><i>\u201CRosa! I left a parcel on the blue awning in the piazza. Ride the red car\u2019s shadow to the lemon tile. Hold our ticket to the sun. I\u2019ll lend you my moon.\u201D</i></p><div class="actions">'+s("fold",a?"Take it back to the terrace":"Put away","pill",'id="foldCard"')+"</div></div></article></div>";i("loggia",'<div id="arcadeView"><canvas id="arcade" tabindex="-1" aria-label="The Lemon Loggia overlooking the bay"></canvas><div id="arcadeLoad">Opening the shutters\u2026</div><div id="arcadeUI" hidden>'+mt+'<div class="arcadeTools">'+s("sky","Daylight","sunTime",'id="swapSky" hidden')+ut+"</div>"+s("tile","","arcadePoint beckon",'id="onLemon" aria-label="Walk to the lemon tile"')+s("kitty","","arcadePoint",'id="onKitten" aria-label="Pet the cat"')+'<div class="arcadeControls">'+K+"</div></div></div>"+wt,ce);let bt=w("arcade");d?.(),l&&m(),Ku||(Ku=z0(t)),Ku.then(tt=>{_||(p=k0(bt,tt,G0),w("arcadeLoad").hidden=!0,w("arcadeUI").hidden=!1,bt.onpointerdown=_t=>{_t.isPrimary&&(m(),bt.setPointerCapture(_t.pointerId),f={x:_t.clientX,y:_t.clientY,moved:!1})},bt.onpointermove=_t=>{if(!f){let z=zt(_t);bt.style.cursor=typeof z=="string"?"pointer":"grab";return}if(!_t.isPrimary||!f.moved&&Math.hypot(_t.clientX-f.x,_t.clientY-f.y)<5)return;f.moved=!0;let Ft=_t.clientX-f.x;f.x=_t.clientX,G(Ft*3.85/bt.clientWidth)},bt.onpointerup=_t=>{f&&!f.moved&&et(zt(_t)),f=null},bt.onlostpointercapture=()=>{f=null},re())}).catch(tt=>{if(!_){if(console.error(tt),a){ft();return}w("arcadeLoad").innerHTML='<article class="paper">This view needs WebGL 2 and the village paintings. Try opening the full game in another browser.<div class="actions">'+s("close","Go back")+"</div></article>"}})}var Me=(n,t,e)=>Math.max(t,Math.min(e,n));var rs=n=>n.concert||n.trio&&n.levels.every(t=>t===0),dc=n=>n.room||(n.x<8?"home":n.x<22?"wall":n.x<44?"piazza":"band"),Ps=n=>!n.room&&n.x>Ne[0]&&n.x<Ne[1],Yh=n=>!!n.path||Ps(n);function qh(n,t){let e=n.path==="car"?.54:.99;return Yh(n)?Me(t,-e,e):Qe(t)}function Zh(n,t,e,i,s,r,o,a,c=""){let l=Math.sin(i),d=Math.cos(i),h=a?l*Math.max(0,r*Me(.36-.65*d,0,.69)-e):0;if(a&&l<-.4){let _=n+r*l,v=Me(Math.min(49-n,n-40,46-_)/2.8,0,1),w=Me((2.78-e-r*d-h*l)/-l,0,1.55);h-=v*w*Me((-l-.4)*3,0,1)}let p=r*l-h*d,u=r*d+h*l,f=1;function S(_,v){v>_&&(f=Math.min(f,Math.max(0,_/v)))}if(a){S(e-.2,-u),S(n+4.9,-p);let _=Math.hypot(p,u);if(n+_>32&&n-_<45&&Math.min(e,e+u)<3.6){let v=Math.ceil(_/.075);for(let w=0;w<v&&w/v<f;w++){let M=w/v,b=n+M*p,m=Math.max(33.46-b,b-43.29,e+M*u-1.99);f=Math.min(f,M+Math.max(0,m)/(.34+1.24*M))}}}else(c==="shop"||c==="station"||c==="night")&&(S(e-.2,-u),c==="shop"&&(S(n-.2,-p),S(13.8-n,p),S(6.8-e,u)));let g=n+p*f,x=e+u*f,y=r*f;if(f<1&&(o=1.29+(o-1.29)*f+.39*Me((2.55-y)/1.25,0,1)*Me((y-.38)/.94,0,1),s+=Math.min(.191,.278*(1-f))),a){let v=Me(Math.min(g-13,20-g,4-x,x+2)/1.5,0,1)*Math.max(0,t+o-2.48);o-=v,s-=Math.atan2(v,y)}return{x:g,y:t+o,z:x,yaw:i,pitch:s}}var pc=n=>Me((n-10)*.4,-1.6,0)+Me((n-42)*.4,0,1.6),Ne=[49,56.2],vn=5.31,yn={x:2.5,y:1.6,z:1},Gt={foot:30,length:3.6,rise:.32,travel:5,depth:1.65},mc=Gt.foot+Gt.travel+Gt.length,jn=n=>(n-Gt.foot)*Gt.rise,Rs=mc-Gt.length/2,Er=32.9,Zr=18.1,li=Zr-7.5,td=(yn.y+.17)/yn.x,Ui=n=>(n-li)*td,An=15.83,ed=.28,Xh=n=>(An-li)/yn.x-(8-n)*.15-Math.min(1,8-n)*.18,nd=(n,t,e,i=!1)=>({x:n+(i?1:-1)*e*yn.x,y:t-e*yn.y}),Jh=n=>nd(An,Ui(An)-Xh(n)*.17,Xh(n));function Jr([n,t]){let e=Zr+n*.55,i=(Zr-An)/yn.x+t*.182,s=nd(e,vn-i*.17,i);return{x:e,depth:i,end:s,joined:Math.hypot(s.x-An,s.y-Ui(An))<.01}}var ju=[Rs,Rs-2.24,Rs,Er],Ar=["silk","gold","moon"].map((n,t)=>{let e=ju[t+1],i=ju[t],s=t!==1,r=Math.abs(e-i)/yn.x,o=jn(Rs)+t*(Rs-ju[1])*td;return{path:n,from:i,x:e,night:s,depth:r,bottom:o,y:o+r*(yn.y+.17)}}),Qn=n=>Ar.find(t=>t.path===n.path),Cr=n=>!!n.preview||!!Qn(n)?.night,id=n=>n*.96,sd=(n,t,e=0)=>nd(n.x+e,n.y+e*Gt.rise-n.depth*.17,n.depth,t);function Jo(n){let t=Ar.at(-1),e=sd(t,!0,id(n.runner??0));return Math.hypot(e.x-t.from,e.y-t.bottom)<.01?0:e.x-t.from}var ny=(n,t)=>n.bottom+Math.abs(t-n.from)*td;function $h(n){let t=Gt.foot+Gt.travel*n;return{x:t+yn.x*Gt.depth,y:jn(t)+yn.y*Gt.depth,z:Gt.depth}}function gc(n){if(n.path==="linen")return[li,n.joined?Zr:An];let t=Qn(n);if(t)return[Math.min(t.x,t.from),Math.max(t.x,t.from)];if(n.path==="car"){let e=Gt.foot+Gt.travel*n.lift;return[e,e+Gt.length]}}var $r=n=>n.room==="garden"?vn:n.room?0:n.path==="linen"?Ui(n.x):n.path==="car"?jn(n.x):n.path?ny(Qn(n),n.x):pc(n.x);function H0(n,t){if(!t.loggia||n.lift!==1)return!1;let e=Qn(n);if(!e&&n.path!=="car")return!1;let i=e?Ar.indexOf(e):-1,s=!e||Math.abs(n.x-e.x)<.27;if(s&&e?.path==="gold"&&Jo(t))return!1;let r=s?e?.x??Rs:e.from;return Math.abs(n.x-r)>=.27||s&&i===Ar.length-1?!1:(n.path=Ar[i+(s?1:-1)]?.path??"car",n.x=r,!0)}function Kh(n,t){let e=Me(n.lift+t,0,1);n.path==="car"&&(n.x+=Gt.travel*(e-n.lift)),n.lift=e}var Qu={street:[[-4.25,-3.84,null,5.94],[-3.1,.59,null,4.94],[3.02,3.89,1.69,null],[3.17,4.62,null,6.18],[10.31,11.95,null,6.07],[20.1,21.83,1.32,null],[22.04,25.28,null,5.01],[23.56,25.49,1.12,null],[28.29,29.02,1.02,null],[29.54,30.39,null,6.05],[33.44,43.31,2.63,null],[35.21,36.45,null,6.01],[41.32,42.07,null,6.06],[45.42,46.21,null,6.09],[47.99,48.82,null,6.09],[56.2,57,null,6.09],[61.14,62.23,null,6.09],[57.93,60.69,2.49,null]],shop:[[3.15,4.46,1.29,null],[5.54,8.45,1.86,null],[9.36,12.79,1.72,null]],garden:[[10.65,11.84,-3.95,null],[12.5,14.3,-4.21,null],[17.69,18.93,-4.6,null],[19.19,21.45,-4.86,null]],station:[[5.91,8.09,1.6,null]]};Qu.night=[...Qu.station,[10.29,11.09,2.78,null]];function iy(n,t){if(!t&&n>6&&n<10)return[1.4,6.65];let[,,e,i]=W0({room:t}),s=!t&&n<6?1:e,r=!t&&n<6?6.75:i;for(let[o,a,c,l]of Qu[t||"street"]){let d=Math.max(0,o-n,n-a);c!==null&&(s=Math.max(s,c-d)),l!==null&&(r=Math.min(r,l+d))}return[s,r]}var sy=3.92,ry=["shop","station","night","garden"];function W0(n,t){return n.room==="garden"?[10.65,21.45,-6.14,-.92]:n.room?[.7,13.3,.91,6.25]:[-4.25,t?61.3:Ne[0]-.23,.82,7.1]}function jh(n,t,e,i){let[s,r]=W0(n,i);if(t=Me(t,s,r),!n.room&&t>Ne[0]&&t<Ne[1])e=.33;else{if(!n.room&&e>3.68){let o=Me(e-3.68,0,.59);t<=Ne[0]&&(t=Math.min(t,Ne[0]-o)),t>=Ne[1]&&(t=Math.max(t,Ne[1]+o))}e=Me(e,...iy(t,n.room))}return{x:t,z:e}}function $o(n,t,e,i){if(n.path){let[s,r]=gc(n);n.x=Me(t,s,r),n.z=.28;return}!n.room&&i&&n.z>1.02&&(n.x<=Ne[0]&&t>Ne[0]&&(t=Ne[0]),n.x>=Ne[1]&&t<Ne[1]&&(t=Ne[1])),Object.assign(n,jh(n,t,e,i))}function X0(n,t,e,i,s){let r=Ps(n);if(r&&n.crossing&&n.crossing.dx===-t&&n.crossing.df===-e&&(n.crossing={dx:t,df:e,dir:-n.crossing.dir}),n.crossing&&(n.crossing.dx!==t||n.crossing.df!==e)&&(n.crossing=null),!t&&!e)return;let o=Math.cos(n.yaw),a=Math.sin(n.yaw),c=t*o-e*a,l=-e*o-t*a;if(n.crossing)c=n.crossing.dir,l=0;else if(n.path||r){if(e&&!t){let p=Qn(n);c=e*(p?Math.sign(p.x-p.from):r&&a>.4?-1:1)}l=0}let d=Math.hypot(c,l);if(!d)return;let h=n.x;$o(n,h+c*i/d,n.z+l*i/d,s),(r||Ps(n))&&!n.crossing&&n.x!==h&&(n.crossing={dx:t,df:e,dir:Math.sign(n.x-h)})}function Qh(n){let t=ry.includes(n.area)?n.area:"",e={shop:2,station:n.x>1200?11.61:3.8,night:2.33,garden:n.x>1400?20:n.x<200?17.9:14,band:n.concert?59.36:46.7}[n.area]??(n.area==="home"?.7:n.area==="wall"?n.high?n.cloth?17.37:An:n.x>1300?21:11.2:n.x<350?23.2:n.x>1400?42:n.x>=1e3?n.x===1078?27.45:31.3:25.2),i={room:t,x:e,joined:n.cloth||Jr(n.line||[2,-2]).joined,z:t==="garden"?-2.21:n.high?.28:sy,yaw:n.area==="home"?Math.PI:0,heading:n.area==="home"?-Math.PI/2:0,lift:1,path:n.high?"linen":"",distance:0,walking:!1},s=n.position;if(!s||![s.x,s.z,s.yaw,s.heading].every(Number.isFinite)||dc(s)!==n.area||s.room!==t)return i;let r=s.path,o=s.lift===0?0:1;if(!(r==="linen"?n.high&&n.crank===8:r==="car"?n.area==="piazza"&&n.mirrors===4:Qn(s)?n.area==="piazza"&&n.loggia&&o===1:r===""&&!n.high)||r==="moon"&&Jo(n))return i;let c={...i,lift:o,path:r,yaw:Qe(s.yaw),heading:Qe(s.heading)};return r?$o(c,s.x,s.z,rs(n)):Object.assign(c,jh(c,s.x,s.z,rs(n))),c.yaw=qh(c,c.yaw),c}function Y0(n,t){let e={room:n.room,x:n.x,z:n.z,yaw:n.yaw,heading:n.heading,path:n.path,lift:n.lift};return t!=null&&Kh(e,t-n.lift),e}function q0(n,t,e){if(n.path)return!1;let i=e==="linen",s=i?li:Gt.foot;return Math.hypot(n.x-s,n.z-.82)>.4||(i?t.crank!==8:t.mirrors!==4||n.lift!==0)?!1:(n.path=e,n.x=s,n.z=.28,!0)}function Z0(n){return!n.path||Qn(n)||n.path==="car"&&n.lift!==0||n.x>gc(n)[0]+.16?!1:(n.path="",n.z=.88,!0)}function J0(n,t,e,i,s){let r=Qh({area:"station",x:400});Object.assign(r,{x:5.72,z:4.45,yaw:.284,dusk:0});let o={...s,supper:!1,area:"station"},a=document.getElementById("lookHint"),c=a.textContent,l,d,h=!1,p=0;return t.onpointerdown=u=>{t.setPointerCapture(u.pointerId),d=u.clientX},t.onlostpointercapture=()=>{d=null},t.onpointermove=u=>{d!=null&&(r.yaw=Qe(r.yaw+(u.clientX-d)*4.22/t.clientWidth),d=u.clientX)},{key:u=>["q","e","w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(u),get riding(){return!!l},ride(){l=n.ride(t,!0,e),l.ride()},update(u,f){if(l)return l.update(u,f);p+=u;let S=(T,A)=>Number(f.has(T))-Number(f.has(A));r.yaw=Qe(r.yaw+u*1.85*S("q","e"));let g=S("d","a")+S("arrowright","arrowleft"),x=S("w","s")+S("arrowup","arrowdown"),{x:y,z:_}=r,v=Math.sin(r.yaw),w=Math.cos(r.yaw),M=u*3.65/Math.max(1,Math.hypot(g,x));$o(r,y+M*(w*g-v*x),_-M*(v*g+w*x));let b=Math.hypot(r.x-y,r.z-_);r.walking=b>1e-4,r.walking&&(r.heading=Math.atan2(g,x)-r.yaw,Math.floor((r.distance+b)/.476)!==Math.floor(r.distance/.476)&&i.step(!1),r.distance+=b);let m=Math.hypot(r.x-4.54,r.z-.171)<1.6;h!==m&&(h=m,h&&i.note(4,0,.44),a.textContent=h?"The bell carries all the way across the bay.":c),r.camera=Zh(r.x,0,r.z,r.yaw,.218,5.72,2.87,!1,r.room),n.draw(r,o,{},p,"platform")},stop(){l?.stop()}}}function $0(n,t,e,i,s){let r=new Ye,o=new k,a=new Set,c=[],l=new Set(i);n.traverse(f=>{f.userData.solid&&l.add(f)});function d(f){f.uniforms.focusWindow={value:r},f.fragmentShader=`uniform vec4 focusWindow;
`+f.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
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
        #endif`)}n.traverse(f=>{if(f.userData.whole){c.push(f.userData.whole);return}let S=f.material;!f.isMesh||f.userData.figure||l.has(f)||!S.colorWrite||a.has(S)||S.isShaderMaterial&&!S.fragmentShader.includes("#include <clipping_planes_fragment>")||(a.add(S),S.onBeforeCompile=d)});let h=new Map;for(let f of l){let S=f.material;a.has(S)&&(h.has(S)||h.set(S,s(S.clone())),f.material=h.get(S))}function p(f,S,g,x){for(let{parts:_,cx:v,cy:w,cz:M,radius:b,shade:m}of c){if(!_[0].parent.visible)continue;let T=e.position.x-f,A=e.position.z-g,C=((v-f)*T+(M-g)*A)/Math.max(.01,T*T+A*A),R=Math.hypot(v-f-C*T,M-g-C*A)-b,N=S+.75+(e.position.y-S-.75)*C-w,O=Math.max(R,N-.46,.48-C*Math.hypot(T,A)),F=x&&C<1.2?Ni.smoothstep(O,-.15,.33):1;for(let V of _)V.visible=F>.028,V.material.opacity=F,V.material.alphaTest=F*V.userData.cut,V.material.transparent=F<1;m&&(m.material.opacity=.48*F)}if(!x){r.w=0;return}o.set(f,S+.759,g).applyMatrix4(e.matrixWorldInverse);let y=-o.z;o.applyMatrix4(e.projectionMatrix),r.set((1+o.x)*t.width/2,(1+o.y)*t.height/2,t.height*e.projectionMatrix.elements[5]/(2*Math.max(.1,y)),y-.115)}function u(f,S,g){if(!r.w||(o.copy(f.point).applyMatrix4(e.matrixWorldInverse),-o.z>=r.w))return!1;let x=((S+1)*t.width/2-r.x)*1.29,y=((g+1)*t.height/2-r.y)*.79;return-o.z<1.05||Math.hypot(x,y)<r.z*(1+2.9*(1+o.z/r.w)**2)}return{frame:p,cleared:u}}var K0=10556434,j0=15158564,Rr=16769959,Fi=13928239,ef=7615259,Kr=1517619,jr=16765543,tf=16774341,oy=4333859,xc=Math.PI,$s=Math.atan(Gt.rise),rd=Math.hypot(1,Gt.rise),od=new WeakMap;function ti(n){if(od.has(n))return od.get(n);let{own:t,map:e}=n;function i(a,c,l){let d=document.createElement("canvas");d.width=a,d.height=c,l(d.getContext("2d"),a,c);let h=t(new kn(d));return h.colorSpace=sn,h.anisotropy=4,h}let s={};for(let[a,c]of Object.entries({lacquer:["#6d0e13","#dd321a","#b51413","#a60f12","#841117","#7b0d12"],chestnut:["#6d321a","#d88438","#954617","#853414","#b15b1e","#5e2616"],mahogany:["#39151a","#934421","#662118","#823722","#531c16","#301620"],bronze:["#815020","#ffdb76","#fff4c3","#e1922d","#9e5224","#edb646"],steel:["#171a27","#688187","#313d48","#18232e","#263441","#151924"]})){let l=a==="chestnut"||a==="mahogany",d=i(512,192,(h,p,u)=>{let f=h.createLinearGradient(0,0,0,u);c.forEach((x,y)=>f.addColorStop(y/(c.length-1),x)),h.fillStyle=f,h.fillRect(0,0,p,u);let S=837,g=()=>(S=S*16807%2147483647)/2147483647;for(let x=0;x<(l?1060:3500);x++){let y=g()*p,_=g()*u;h.strokeStyle=g()>.48?"#ffe0a8":"#321214",h.globalAlpha=(.032+g()*.112)*(l?1:.68),h.lineWidth=g()*2+.38;let v=l?g()*254:g()*20;h.beginPath(),h.moveTo(y-v,_),h.bezierCurveTo(y-v*.32,_+Math.sin(_*.19+y*.008)*8,y,_+1,y+v,_+g()*3),h.stroke()}h.globalAlpha=1});s[a]=t(new On({map:d,specular:l?3216904:6108448,shininess:l?28:62}))}let r=i(192,192,a=>{let c=a.createRadialGradient(96,96,0,96,96,96);for(let[l,d]of[[0,"#fffac9"],[.086,"#ffcf7bc0"],[.28,"#ff983942"],[.62,"#ff812014"],[1,"#ff6d0000"]])c.addColorStop(l,d);a.fillStyle=c,a.fillRect(0,0,192,192)});s.halo=t(new Ke({map:r,transparent:!0,depthWrite:!1,blending:bs,side:Le})),s.bulb=t(new Ke({color:16773033}));let o=new Map;return s.glass=(a=!1,c=!1)=>{let l=a?"night":c?"inside":"outside";if(o.has(l))return o.get(l);let d=t(new dn({side:Le,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{water:{value:e(a?"indigo":"marina")},inside:{value:+c},dusk:{value:+a}},vertexShader:`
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
        }`}));return o.set(l,d),d},od.set(n,s),s}function vi(n){return(t,e,i,s,r,o=r,a=r)=>{let c=Math.max(r,o,a)<.075;n(t,new Ue(1,c?6:12,c?4:8).scale(r,o,a),e,i,s)}}function Q0(n){let t=$h(0),{chestnut:e,mahogany:i,steel:s,bronze:r}=ti(n);n.model(t.x,t.y,Gt.depth-.65,"",({box:o,add:a})=>{let c=vi(a);for(let l of[-.45,.45])for(let[d,h,p,u]of[[-2.32,s,.16,.105],[-2.38,Kr,.038,.192],[-2.215,r,.055,.17],[-2.188,16768912,.01,.161]])o(h,4.3,d+4.3*Gt.rise,l,9.16*rd,p,u,$s);o(i,4.3,4.3*Gt.rise-2.505,.513,9.126*rd,.173,.127,$s),o(Kr,4.3,4.3*Gt.rise-2.255,0,9.05*rd,.038,.034,$s);for(let l=0;l<13;l++){let d=.1+.7*l,h=d*Gt.rise-2.46;o(e,d,h,-.04,.147,.14,1.4,$s),o(r,d,h,.677,.157,.145,.041,$s),a(Kr,new Ht(.034,.034,.028,6).rotateX(xc/2),d,h,.708),o(jr,d,h+.047,.705,.044,.011,.019,$s);for(let p of[-.45,.45])o(Kr,d,h+.088,p,.178,.04,.245,$s);if(!(l%2)){o(s,d,h-.13,-.18,.125,.13,1.61,$s),o(s,d,h-.49,-.23,.095,.1,1.56,0,-.47),o(i,d,h-.43,-.93,.22,1.12,.14);for(let p of[.02,-.85]){o(r,d,h+p,-.834,.199,.161,.044);for(let u of[-.063,.063])c(jr,d+u,h+p,-.806,.024)}}}},!1)}function ay(n,t,e,i,s){let r=new un;r.moveTo(-.322,-.52),r.bezierCurveTo(-.319,-.193,.319,-.193,.322,-.52),r.lineTo(.322,-.185),r.lineTo(-.322,-.185),r.closePath();let o=new Un(r,{depth:.048,bevelEnabled:!1,curveSegments:11});o.applyMatrix4(new ve().makeShear(Gt.rise,0,0,0,0,0)),n.add(Rr,o,t,e,i-.024);let a=[[-.318,-.527],[-.277,-.396],[-.163,-.319],[0,-.29],[.163,-.319],[.277,-.396],[.318,-.527]];for(let[c,l,d]of[[ef,.025,0],[jr,.01,.014]])n.curve(c,l,a.map(([h,p])=>[t+h,e+p+h*Gt.rise+d,i+s*(d?.053:.032)]),14)}function nf(n,t,e,i,s,r=1){let{steel:o,bronze:a,lacquer:c,chestnut:l,mahogany:d,glass:h,bulb:p,halo:u}=ti(n),f=h(t==="nightcar"),S=n.model(e,i,s,t,g=>{let{add:x,box:y,curve:_,panel:v}=g,w=vi(x);function M(b,m,T,A,C,R,N){let O=new we(C,R,N);return O.applyMatrix4(new ve().makeShear(Gt.rise,0,0,0,0,0)),x(b,O,m,T+m*Gt.rise,A)}M(o,0,-2.01,0,3.55,.135,1.28),M(d,0,-1.91,0,3.55,.105,1.28);for(let b of[-1,1]){let m=b*.626;M(c,0,-1.541,m,3.57,.69,.062),M(ef,0,-1.218,m,3.61,.045,.085),M(Rr,0,-1.164,m,3.6,.089,.092),M(jr,0,-1.112,m,3.6,.015,.101),M(oy,0,-1.875,m,3.62,.079,.081),M(j0,0,-1.887,m,3.62,.043,.09),M(Rr,0,-.18,m,3.54,.143,.083),M(a,0,-.574,m,3.54,.034,.052),M(d,0,-.605,m,3.54,.031,.051);for(let C=-2;C<=2;C++){let R=C*.7,N=R*Gt.rise;ay(g,R,N,m,b);let O=new ie(.645,.873);O.applyMatrix4(new ve().makeShear(Gt.rise,0,0,0,0,0)),x(f,O,R,N-.687,m);for(let F of[-1,1]){y(Fi,R+F*.28,N-1.534+F*.28*Gt.rise,m*1.062,.013,.483,.019),M(Fi,R,-1.534+F*.241,m*1.062,.567,.015,.016),y(ef,R+F*.306,N-.823+F*.306*Gt.rise,m,.021,.583,.049);for(let V of[-1,1]){let G=R+F*.276;x(jr,new Ht(.023,.023,.021,8).rotateX(xc/2),G,G*Gt.rise-1.534+V*.232,m*1.079)}}C!==0&&(w(Fi,R,N-1.54,b*.673,.054,.055,.029),w(tf,R-.011,N-1.519,b*.699,.019,.015,.009)),y(Kr,R,N-2.036,b*.601,.155,.213,.075,$s),w(Fi,R,N-2.095,b*.641,.022),b===1&&C%2===0&&(y(Fi,R,N-.377,0,.016,.562,.016),x(a,new Zn(.102,.088,12),R,N-.628,0),w(p,R,N-.684,0,.069,.054,.069),v(u,R,N-.68,.008,.59,.59))}for(let C=0;C<=5;C++){let R=-1.75+C*.7,N=R*Gt.rise;y(Rr,R,N-1.02,m,.076,1.8,.1),y(Fi,R,N-1.534,m*1.078,.019,.634,.017),y(tf,R-.013,N-.641,m*1.082,.015,.907,.012);for(let O of[-1.87,-1.169,-.561,-.189])y(Rr,R,N+O,m,.092,.041,.112),w(Fi,R,N+O,b*.686,.014)}w(15435792,0,-1.56,b*.678,.113,.152,.041),w(16759305,-.012,-1.541,b*.704,.094,.126,.038),w(tf,-.043,-1.487,b*.739,.017,.033,.008);for(let C of[-1,1])w(3893546,C*.093,-1.384,b*.68,.078,.041,.023),_(10598465,.007,[[0,-1.424,b*.704],[C*.089,-1.38,b*.704],[C*.152,-1.398,b*.7]],5);for(let C of[-1.14,1.14]){let R=C*Gt.rise-2.047;x(Kr,new Ht(.142,.142,.118,24).rotateX(xc/2),C,R,b*.45),x(jr,new Jt(.126,.015,5,20),C,R,b*.514);for(let N=0;N<4;N++)y(8672820,C,R,b*.518,.231,.021,.016,N*xc/4);w(Fi,C,R,b*.527,.06,.06,.025),w(jr,C,R,b*.55,.027,.027,.025)}let T=b*1.76,A=T*Gt.rise;y(c,T,A-1.53,0,.067,.72,1.23),v(f,T,A-.67,0,1.18,.89,b*xc/2);for(let C of[-.205,.205])y(Rr,T,A-.65,C,.076,1.05,.048);for(let C of[-1.87,-1.16,-.22])y(Rr,T,A+C,0,.079,.084,1.31);y(a,T+b*.035,A-.794,0,.045,.047,1.27);for(let C of[-.43,.43])w(Fi,T+b*.044,A-1.51,C,.055,.092,.092),w(tf,T+b*.089,A-1.473,C-.019,.014,.033,.032);w(Kr,b*1.85,A-1.976,0,.1,.097,.196),M(Rr,0,-.093,b*.64,3.72,.133,.125),M(a,0,-.049,b*.698,3.709,.025,.032)}for(let b=0;b<5;b++){let m=(b-2)*.68,T=m*Gt.rise;y(d,m,T-1.82,0,.68,.24,1.16),y(l,m,T-1.51,0,.35,.105,1.09);for(let A=0;A<5;A++)y(A%2?d:l,m+.184+A*.009,T-1.43+A*.117,0,.064,.109,1.08,-.07);y(a,m+.227,T-.895,0,.076,.036,1.11);for(let A of[-.51,.51])_(Fi,.016,[[m-.144,T-1.5,A],[m-.113,T-1.3,A],[m+.19,T-1.29,A]],6)}M(c,0,-.027,0,3.74,.089,1.367),M(K0,0,.026,0,3.49,.058,1.056),M(j0,0,.053,0,3.23,.052,.92);for(let b of[-.36,-.18,0,.18,.36])M(K0,0,.089,b,3.08,.038,.042);y(ef,0,.115,0,.29,.078,.26),y(p,0,.251,0,.172,.223,.172);for(let b of[-.087,.087])for(let m of[-.087,.087])y(Fi,b,.258,m,.015,.231,.015);x(a,new Zn(.176,.13,8),0,.411,0),w(Fi,0,.48,0,.041),v(u,0,.253,.099,.54,.54)},!1);for(let g of S)g.scale.x=r;return(g,x)=>{for(let y of S)y.position.x=g,y.position.y=x}}var vc=Math.PI*2;function os(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,vc),n.fillStyle=s,n.fill()}function _c(n,t,e,i,s,r,o,a){n.beginPath(),n.arc(t,e,i,s,r),n.lineWidth=a,n.strokeStyle=o,n.stroke()}function yc(n,t,e){n.save();for(let i=0;i<t;i++)e(i),n.rotate(vc/t);n.restore()}function t1(n,t){n.translate(256,256);let e=n.createLinearGradient(-175,-215,185,205);for(let[o,a]of[[0,"#9c4719"],[.13,"#ffd464"],[.23,"#fff8c4"],[.39,"#cf7619"],[.6,"#ffe99b"],[.81,"#bb5c1e"],[1,"#ffe591"]])e.addColorStop(o,a);let i=n.createRadialGradient(-20,80,50,0,0,210);i.addColorStop(0,"#fff9da"),i.addColorStop(.77,"#ffedbb"),i.addColorStop(1,"#c48236");let s=n.createRadialGradient(0,66,0,0,0,212);s.addColorStop(0,"#216387"),s.addColorStop(1,"#0a2145");let r=t==="clock";if(os(n,0,0,256,"#673016"),os(n,0,0,250,e),os(n,0,0,233,"#773714"),os(n,0,0,225,e),os(n,0,0,211,r?i:s),yc(n,48,()=>os(n,0,-241,3.6,"#fff1bb")),_c(n,0,0,206,0,vc,"#773714",5),r){let o="#1f3842";n.textAlign="center",n.textBaseline="middle",n.font="bold 43px Georgia,serif",_c(n,0,0,117,0,vc,"#bf752b",2),_c(n,0,0,109,0,vc,"#dcaa5b",3),yc(n,60,a=>{n.fillStyle=o,a%5===0?n.fillRect(-4,-198,8,19):n.fillRect(-1.8,-197,3.6,10)}),yc(n,12,a=>{n.fillStyle=o,n.fillText(["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"][a],0,-148),n.beginPath(),n.moveTo(0,-95),n.lineTo(14,-18),n.lineTo(-14,-18),n.fillStyle="#e6b968",n.fill()}),os(n,0,0,32,e)}else if(t==="sun")yc(n,16,o=>{n.beginPath(),n.moveTo(-24,-77),n.quadraticCurveTo(17,-122,0,o%2?-154:-188),n.quadraticCurveTo(21,-137,21,-78),n.fillStyle=e,n.fill()}),os(n,0,0,96,"#97431d"),os(n,0,0,88,e),os(n,0,0,66,"#ffbb31"),os(n,0,0,55,i);else{n.beginPath(),n.moveTo(-4,-162),n.bezierCurveTo(-226,-126,-171,195,37,155),n.quadraticCurveTo(118,142,153,68),n.bezierCurveTo(42,140,-95,-38,-4,-162),n.fillStyle=e,n.fill();for(let[o,a,c]of[[79,-60,58],[133,18,20],[11,3,16],[0,-95,13]])n.save(),n.translate(o,a),yc(n,4,()=>{n.beginPath(),n.moveTo(-c*.21,0),n.lineTo(0,c),n.lineTo(c*.21,0),n.fillStyle="#ffedac",n.fill()}),n.restore()}_c(n,0,0,245,3.7,5.2,"#fff7ca",3),_c(n,0,0,235,.4,1.8,"#9b4913",4)}var Ee=Math.PI,Pe=15048764,Mn=16766836,qe=1788234,as=7551263,Is=16769699;function ad(n,t,e,i,s,r=""){let{model:o}=n,{bronze:a}=ti(n);o(t,e,i,r,({box:c,bead:l,curve:d,turn:h,add:p})=>{let u=-s*.455;c(qe,u,.172,0,.07,.58,.137),c(Pe,u/2,.413,0,.587,.057,.088),d(Pe,.03,[[u,-.034,0],[u*.77,.167,0],[0,.401,0],[0,.26,0]]),p(Pe,new Jt(.112,.018,6,24),u*.671,.275,0),l(Mn,0,.252,0,.062);for(let f of[-.049,.389])c(a,u,f,0,.109,.078,.141),l(Mn,u,f,.072,.021);for(let f of[-1,1])d(Pe,.013,[[u,.188,f*.035],[u*.85,.212,f*.035],[u*.85,.281,f*.035],[u,.316,f*.035]]),d(16772249,.007,[[.062*f,.175,.062*f],[.073*f,.061,.108*f],[.098*f,-.072,.13*f]],7);h(a,[[.199,-.169],[.218,-.18],[.221,-.14],[.177,-.1],[.13,.096],[.111,.163],[.047,.213],[0,.222]],0,0,0);for(let[f,S]of[[.207,-.133],[.147,.049],[.126,.137]])p(Mn,new Jt(f,.012,6,24).rotateX(Ee/2),0,S,0);l(as,0,-.142,0,.198,.029,.198),l(Pe,0,-.19,0,.058),c(Is,0,-.383,0,.024,.36,.024),l(Pe,0,-.555,0,.043),h(Mn,[[0,-.718],[.059,-.716],[.031,-.602],[0,-.57]],0,0,0)})}function cy(n){let{model:t,map:e,paint:i,contact:s}=n,{mahogany:r,bronze:o,steel:a}=ti(n);s(7,.71,2.9,1.56,0),t(7,0,.71,"chart",({add:c,box:l,panel:d,turn:h,curve:p})=>{let u=vi(c);for(let y of[-.91,.91])for(let _ of[-.383,.383]){h(o,[[.108,0],[.108,.053],[.069,.084],[.077,.128],[.054,.165],[.081,.212],[.05,.266],[.06,.506],[.091,.54],[.091,.607]],y,0,_);for(let v of[.042,.213,.552])u(Mn,y,v,_,.101,.022,.101)}l(r,0,.429,0,1.991,.306,.746),l(Pe,0,.294,0,1.998,.021,.756),l(r,0,.438,.407,1.442,.284,.087),d(i(e("porters",[195,818,383,82])),0,.438,.452,1.427,.271);for(let y of[-.46,.46])u(Mn,y,.44,.466,.043);c(Pe,new Jt(.116,.015,6,32),0,.43,.476),l(r,0,.608,0,2.21,.095,1.082),l(o,0,.653,0,2.244,.052,1.115);let f=new ie(2.16,1.04),S=f.attributes.uv;for(let y=0;y<S.count;y++){let _=S.getY(y)*.099;S.setX(y,_+S.getX(y)*(1-2*_))}c(i(e("porters",[115,704,548,88])),f.rotateX(-Ee/2),0,.681,0);for(let y of[-.822,.822])h(Pe,[[.112,.678],[.112,.717],[.067,.734],[.033,.81],[.043,.892],[.02,.935],[0,.94]],y,0,-.27);for(let y of[-1,1]){for(let _ of[-.461,.461])c(o,new Ht(.089,.096,.058,8),y,.697,_),u(Mn,y,.732,_,.042,.023,.042);for(let _ of[-1,1])p(Pe,.018,[[y*.755,.599,_*.382],[y*.751,.397,_*.382],[y*.656,.329,_*.382],[y*.568,.389,_*.382]]);for(let _=0;_<5;_++)u(Pe,y*(.225+_*.09),.592,.447,.014)}for(let y of[-.51,.51])l(Pe,0,.687,y,2.114,.022,.023);for(let y of[-1.057,1.057])l(Pe,y,.687,0,.023,.022,1.036);c(o,new Jt(.132,.012,5,24),0,.434,.473);for(let y=0;y<8;y++){let _=y*Ee/4;l(Mn,.091*Math.sin(_),.434+.091*Math.cos(_),.483,.021,.081,.024,-_)}let g=-.822,x=Ee/2-.31;c(Pe,new Ht(.062,.031,.44,16).rotateZ(x),g,.95,-.27);for(let y of[-.217,-.11,.139,.213]){let _=y>0?.074:.048;c(Mn,new Ht(_,_,.023,16).rotateZ(x),g-y*Math.sin(x),.95+y*Math.cos(x),-.27)}u(qe,-1.033,1.017,-.27,.029,.056,.056);for(let[y,_]of[[0,0],[0,Ee/2],[Ee/2,.34],[-.417,.825]])c(Pe,new Jt(.164,.014,6,26).rotateY(_).rotateX(y),.822,1.067,-.27);u(a,.822,1.067,-.27,.103),c(Mn,new Jt(.104,.01,5,26).rotateX(Ee/2-.264),.822,1.067,-.27),u(Mn,.822,1.24,-.27,.027),l(Pe,0,.71,-.146,.426,.058,.19),l(as,0,.785,-.146,.158,.119,.098);for(let[y,_,v,w]of[[12397850,.867,.307,.096],[Is,.901,.334,.062],[qe,.939,.351,.031]])u(y,0,_,-.146,v,w,.114);l(as,.026,1.227,-.146,.021,.594,.021),u(Pe,.026,1.53,-.146,.021),l(13775900,.097,1.486,-.146,.135,.062,.008);for(let y of[-1,1]){let _=y*.32;p(as,.006,[[_,.945,-.146],[_*.55,1.19,-.146],[.026,1.484,-.146]]);let v=new un;v.moveTo(.026+y*.019,.979),v.quadraticCurveTo(_*.63,.944,_*.862,.986),v.quadraticCurveTo(_*.37,1.188,.026+y*.019,1.406),v.closePath(),c(Is,new Un(v,{depth:.013,bevelEnabled:!1}),0,0,-.151)}})}function ly(n,t){let{model:e}=n,{bronze:i}=ti(n),s=e(7,.009,3.619,"",({box:r,add:o})=>{for(let[l,d,h]of[[1.535,3691608,.028],[1.482,11358515,.067],[1.419,i,.024],[.966,11358515,.016],[.294,i,.042]])o(d,new ji(l,l+h,80).rotateX(-Ee/2));for(let l=0;l<16;l++){let d=l*Ee/8,h=l%2?.968:1.364;for(let u of[-1,1]){let f=new un;f.moveTo(0,.336),f.lineTo(.121*u,.536),f.lineTo(0,h),f.closePath(),o(u>0?Is:3691608,new Bo(f).rotateX(-Ee/2).rotateY(d),0,.001,0)}let p=l*Ee/8+Ee/16;r(11358515,1.319*Math.sin(p),.001,1.319*Math.cos(p),.066,.006,.066)}o(n.paint(n.map("stone",[629,629,623,623])),new _n(.294,48).rotateX(-Ee/2));for(let l of[-1,1])for(let[d,h,p]of[[0,11358515,.104],[.112,3691608,.037]])r(h,0,0,l*2.911-.1+l*d,12.614,.009,p),r(h,l*(6.26+d),0,-.1,p,.009,5.936)},!1);for(let r of s)r.material=n.own(r.material.clone()),r.userData.figure=!0;e(7,0,3.5,"",({box:r,add:o})=>{r(t,0,-.235,0,14.27,.46,7.34),r(11952963,0,-.485,0,14.18,.082,7.28),r(t,0,-.55,0,14.13,.101,7.24),r(13600344,0,-6.57,0,13.92,12,6.98);for(let c of[-6.78,-3.4,0,3.4,6.78])r(t,c,-6.57,0,.326,12,7.184);function a(c,l,d,h,p=!1){let u=(f,S,g,x,y)=>r(t,c+(p?0:f),S,l+(p?f:0),p?y:g,x,p?g:y);u(0,.115,d,.23,.31),u(0,.81,d,.135,.344),u(0,.755,d,.037,.368),u(0,.901,d,.042,.377);for(let f of[-d/2,0,d/2])u(f,.463,.375,.924,.375),u(f,.922,.451,.094,.451),u(f,.991,.383,.067,.383);for(let f=1;f<h;f++){if(f===h/2)continue;let S=d*(f/h-.5),g=[[.095,.221],[.093,.281],[.055,.332],[.095,.458],[.08,.521],[.039,.61],[.04,.682],[.07,.712],[.07,.75]];o(t,new Fn(g.map(([x,y])=>new At(x,y)),10),c+(p?0:S),0,l+(p?S:0))}}a(0,3.482,13.91,36),a(0,-3.418,5.832,16);for(let c of[-6.953,6.953])a(c,-.146,6.89,18,!0)})}function hy(n,t,e,i){let{model:s}=n,{bronze:r,chestnut:o,steel:a}=ti(n),c=Math.atan(Gt.rise)*e,l=Math.hypot(1,Gt.rise);s(t,0,-.98,"",({box:d,add:h})=>{let p=vi(h),u=2.351,f=-16.5,S=(f+u)/2,g=(u-f)*l,x=2.765-2.188,y=x+S*Gt.rise,_=Gt.rise*e;d(11364672,e*(u-1.98)/2,-4.609,0,u+1.98,8.86,1.98).applyMatrix4(new ve().makeShear(_,0,0,0,0,0)).translate(0,x,0);for(let m=0;m<4;m++){let T=e*(-3.711-m*3.5),A=x+T*_,C=new un;C.moveTo(-1.766,-.272-1.766*_),C.lineTo(1.766,-.272+1.766*_),C.lineTo(1.766,-2.417),C.lineTo(1.486,-2.417),C.absarc(0,-2.417,1.486,0,Ee),C.lineTo(-1.766,-2.417),C.closePath(),h(13994580,new Un(C,{depth:1.862,bevelEnabled:!1}),T,A,-.931);for(let O of[-1,1])h(Is,new ji(1.455,1.642,32,1,0,Ee).rotateY(O>0?0:Ee),T,A-2.417,O*.937);let R=T-e*1.747,N=x+R*_;d(13005900,R,N-6.569,0,.637,12.47,1.875),d(i,R,N-2.417,0,.786,.21,2.007)}let w=e*(f+1.651),M=x+w*_;d(13068613,w,M-6.688,0,5.64,12.126,3.99),d(i,w,M-.608,0,5.827,.248,4.12);for(let m of[-2.178,2.178]){for(let T of[-1.551,1.551])d(i,w+m,M+1.176,T,.342,3.491,.331),d(Is,w+m,M+2.653,T,.511,.196,.521);d(qe,w+m,M+2.807,0,.288,.197,4.034)}d(as,w,M+2.922,0,5.513,.148,4.24);for(let m of[-1,1]){d(14047794,w,M+3.184,m*1.075,5.711,.166,2.238,0,m*.209);for(let T of[-2.521,-.879,.879,2.521])d(i,w+T,M-6.657,m*1.958,.343,12,.282);d(qe,w,M+.333,m*1.901,5.604,.034,.064);for(let T=-8;T<=8;T++)d(qe,w+T*.335,M-.075,m*1.901,.037,.837,.037)}d(i,e*S,y-.3,0,g,.173,1.977,c);for(let m=-16.25;m<u;m+=.48)d(as,m*e,x+m*Gt.rise-.193,0,.124,.124,1.619,c);for(let m of[-.45,.45])d(a,e*S,y-.085,m,g,.114,.134,c),d(r,e*S,y-.024,m,g,.044,.162,c),d(qe,e*2.117,x+.874,m,.16,.52,.14),d(as,e*2.036,x+1.115,m,.166,.203,.39),p(Pe,e*2.119,x+1.237,m,.075);d(qe,e*2.093,x+1.115,0,.11,.17,1.434);let b=e*(u+.026);d(i,b,.882,0,.134,.196,2.093);for(let m of[-.821,.821])d(i,b,-3.461,m,.167,8.676,.206);for(let m of[-1.238,1.238]){for(let A of[-1,1]){let C=m+A*1.265*.5;d(qe,C,.477,1.224,.075,.954,.075),p(Pe,C,.976,1.224,.057)}for(let A of[.16,.837])d(qe,m,A,1.224,1.265,.048,.052);for(let A=-2;A<=2;A++){let C=m+A*.211;d(qe,C,.477,1.224,.027,.69,.031),p(Pe,C,.731,1.224,.041,.057,.041),A<2&&h(qe,new Jt(.097,.012,5,13),C+.106,.301,1.224)}d(Mn,m,.872,1.224,1.265,.022,.046),d(Pe,m,.114,1.224,1.265,.021,.047)}for(let m=0;m<4;m++){let T=(m+1)*.213,A=1.333-m*.156;d(o,0,T/2,A,1.086,T,.168),d(a,0,T-.055,A+.083,1.113,.036,.019);for(let C of[-.456,.456])p(Mn,C,T-.055,A+.099,.013);d(Pe,0,T,A+.065,1.113,.024,.055)}})}function fy(n,t,e,i,s,r){let{model:o,map:a,paint:c}=n,{bronze:l,steel:d,mahogany:h,halo:p}=ti(n);n.contact(t,.236,4.41,1.21,0),hy(n,t,e,i),nf(n,e<0?"nightcar":"car",t,2.765,-.98,e),o(t,0,-.88,"",({box:u,curve:f,add:S,panel:g})=>{let x=vi(S);for(let y of[-2.04,2.04]){for(let _ of[-1.023,.973]){let v=_>0?0:-.093+y*e*Gt.rise;u(i,y,(3.36+v)/2,_,.278,3.36-v,.278);for(let[b,m,T]of[[v+.116,.378,.239],[2.976,.376,.106],[3.068,.453,.111]])u(i,y,b,_,m,T,m);u(d,y,3.357,_,.198,.555,.201);for(let b of[v+.269,2.889,3.117])u(l,y,b,_,.326,.031,.327);for(let b of[-.101,.101])u(Is,y+b,(2.54+v)/2,_,.026,2.026-v,.306);let w=-Math.sign(y);f(qe,.044,[[y,3.041,_],[y+w*.19,3.394,_],[y+w*.861,3.614,_]]),S(Pe,new Jt(.098,.023,6,20),y+w*.169,3.488,_),x(Pe,y,3.078,_,.075),f(qe,.026,[[y,2.891,_],[y+w*.081,3.109,_],[y+w*.306,3.292,_],[y+w*.888,3.586,_]]);let M=_+Math.sign(_)*.084;for(let b=0;b<6;b++){let m=b*Ee/3,T=y+w*.169+.064*Math.cos(m),A=3.488+.064*Math.sin(m);u(Mn,T,A,M,.082,.015,.025,m)}x(Mn,y+w*.169,3.488,M,.034),u(qe,y,2.744,_+Math.sign(_)*.129,.266,.266,.019),g(c(a("stone",[629,629,623,623])),y,2.74,_+Math.sign(_)*.141,.229,.229,_>0?0:Ee)}u(qe,y,3.64,0,.201,.162,2.457)}for(let y of[-1.031,.989]){u(d,0,3.661,y,4.667,.176,.186);let _=Math.sign(y);for(let v=-8;v<=8;v++){let w=.242*v,M=y+_*.106;u(Pe,w,3.672,M,.056,.056,.013,Ee/4),x(Is,w,3.672,M+_*.01,.013)}u(Pe,0,3.744,y,4.695,.024,.204),u(Pe,0,3.592,y,4.683,.038,.199);for(let v of[-1.29,1.29]){u(qe,v,3.47,y,.032,.295,.033),S(s,new Ht(.116,.076,.244,8),v,3.285,y),S(l,new Zn(.152,.087,8),v,3.435,y);for(let w of[-1,1])u(qe,v+w*.079,3.286,y+_*.049,.016,.253,.017,-w*.118);e<0&&g(p,v,3.279,y+_*.115,.978,.978),x(Mn,v,3.123,y,.044),x(Pe,v,3.423,y,.121,.041,.121),x(Pe,v,3.152,y,.069,.026,.069)}}u(h,0,3.83,.018,4.819,.221,2.55);for(let y=-8;y<=8;y++)u(as,y*.265,3.719,.018,.091,.131,2.763);for(let y of[-1,1]){u(11681832,0,4.036,.018+y*.678,4.96,.129,1.442,0,.216*y);for(let _=-11;_<=11;_++){let v=new Ht(.112,.112,1.477,10).rotateX(Ee/2+y*.216);S([13193519,14576951,12140834,15367236,13325616][(_+11)%5],v,_*.215,4.1,.018+y*.685);let w=new _n(.079,10,0,Ee).rotateY(y>0?0:Ee).rotateX(y*.216);S(7746081,w,_*.215,3.941,.018+y*1.409);let M=new ji(.08,.104,10,1,0,Ee).rotateY(y>0?0:Ee).rotateX(y*.216);S(14778952,M,_*.215,3.941,.018+y*1.412)}for(let _ of[-1,1]){let v=_===-e,w=v?1.764:1.283,M=new ie(w,w*.844,10,4),{position:b}=M.attributes;for(let m=0;m<b.count;m++){let T=b.getX(m),A=b.getY(m),C=Math.max(0,_*T-.193);b.setXYZ(m,T-_*C*.57,A,y*(.077*Math.cos(T*5)+.041*Math.sin(A*6)-C*.967))}M.computeVertexNormals(),S(c(r[v?4:3],16777215,!0),M,2.03*_,4.117-w*.422,1.421*y)}}S(13984817,new Ht(.136,.136,5.037,12).rotateZ(Ee/2),0,4.239,0);for(let y of[-1,1]){x(15104057,y*2.51,4.239,0,.051,.125,.125),f(6443306,.031,[[y*2.07,.306,1.092],[y*2.158,1.943,1.103],[y*2.041,3.378,1.127],[y*1.781,3.924,1.312],[y*1.588,4.023,1.021]]);for(let _=0;_<4;_++){let v=2.49+_*.382,w=y*(2.116+.088*Math.cos(_*4)),M=new ie(.664,.87).rotateY(y*(_%2?.569:-.284)).rotateZ(.094*_);S(c(r[y===e?3:4],16777215,!0),M,w,v,1.219)}}})}function uy({kit:n,plaster:t,bushes:e,block:i},s,r,o,a){let{model:c,map:l,paint:d}=n,h=d(l("stone",[4,632,618,618]),16776690),{bronze:p,mahogany:u,halo:f}=ti(n);n.contact(s,.093,3.914,1.607,0);let S=d(l("bottega",[645,209,378,726])),g=d(l("shutters",[140,358,259,432])),x=3.814;c(s,0,-.947,"",({box:_,add:v,panel:w})=>{_(13467731,0,-4.091,0,3.97,8.18,1.931),_(h,0,2.486,0,3.97,4.972,1.931);for(let M of[-1.931,1.931]){_(t,M,2.434,0,.169,4.875,2.019);for(let m of[-.761,.761])_(t,M,-4.88,m,.169,9.761,.36);let b=Math.sign(M);w(d(l("stone",[629,629,623,623])),M*1.045,3.721,0,.677,.677,b*Ee/2),_(as,b*2.024,1.995,0,.115,1.527,.887),w(g,b*2.085,1.995,0,.824,1.409,b*Ee/2);for(let m of[1.211,2.779])_(t,b*2.045,m,0,.264,.126,1.12)}for(let[M,b,m]of[[4.738,4.074,2.13],[4.844,4.213,2.24],[4.943,4.356,2.362]])_(t,0,M,0,b,.128,m);for(let M of[-1,1]){_(as,M*1.071,5.235,0,2.332,.194,2.449,-M*.265);for(let b=-5;b<=5;b++){let m=new Ht(.122,.122,2.342,12).rotateZ(Ee/2-M*.265);v([14310192,13517862,15170618][(b+5)%3],m,M*1.083,5.349,b*.223)}}v(11549734,new Ht(.144,.144,2.543,14).rotateX(Ee/2),0,5.662,0)});let y=[];for(let _ of[-1,1]){let M=function(m,T){return new Ht(m,m,T,48).rotateX(Ee/2)},b=function({add:m},T,A,C){m(as,M(C,.179),0,A,.074*_),m(Pe,M(C*.993,.066),0,A,.163*_),m(T,new _n(C*.979,64).rotateY(w),0,A,.199*_),m(Mn,new Jt(C*.966,C*.029,7,54),0,A,.193*_)},v=-.947+_*.974,w=_>0?0:Ee;c(s,0,v,"passage",m=>{let{box:T,curve:A,add:C,panel:R}=m,N=vi(C),O=new un;O.moveTo(-.949,0),O.lineTo(.949,0),O.lineTo(.949,1.977),O.absellipse(0,1.977,.949,.748,0,Ee),O.closePath();let F=new Bo(O,24),{position:V,uv:G}=F.attributes;for(let X=0;X<G.count;X++)G.setXY(X,V.getX(X)/1.898+.5,V.getY(X)/2.725);C(S,F.rotateY(w)),T(qe,0,1.357,_*.018,.027,2.71,.037),T(6570785,0,1.897,_*.019,1.849,.06,.04),T(p,0,1.922,_*.052,1.849,.016,.024);for(let X=1;X<10;X++){let rt=X*Ee/10,ft=.888*Math.cos(rt),ct=.719*Math.sin(rt),st=Math.hypot(ft,ct);T(Pe,ft/2,1.95+ct/2,_*.035,st,.018,.028,Math.atan2(ct,ft))}for(let X of[-1,1]){let rt=1.077*X;T(t,rt,.992,_*.055,.316,1.989,.206),T(t,rt,1.995,_*.069,.415,.106,.255);for(let St of[.047,.482,.972,1.453,1.937])T(Is,rt,St,_*.063,.325,.026,.227);let ft=X*.093,ct=2446154;for(let St of[.043,.818])T(ct,St*X,.936,_*.036,.059,1.826,.058);for(let St of[.139,.767,1.777])T(ct,X*.439,St,_*.035,.773,.058,.058);for(let St of[.172,.724])for(let[qt,zt]of[[.454,.482],[1.295,.804]])T(ct,X*St,qt,_*.022,.043,zt,.036),T(7636566,X*St,qt,_*.046,.011,zt,.011);T(u,ft,1.09,_*.052,.099,.438,.031);for(let St of[.304,1.541])T(qe,X*.764,St,_*.062,.204,.044,.031),N(Mn,X*.718,St,_*.079,.019);A(Pe,.023,[[ft,.932,0],[ft,.975,_*.101],[ft,1.2,_*.101],[ft,1.237,0]]);for(let St of[.926,1.247])N(Mn,ft,St,.035*_,.043);let st=1.509*X;A(qe,.024,[[st,2.382,0],[st,2.637,.15*_],[st,2.603,.302*_],[st,2.497,.303*_]]),C(qe,new Zn(.158,.143,6),st,2.436,.303*_),C(o,new Ht(.112,.072,.216,6),st,2.263,.303*_),N(Pe,st,2.149,.303*_,.091,.055,.091),N(qe,st,2.084,.303*_,.036);for(let St of[-.078,.078])T(qe,st+St,2.275,_*.345,.019,.251,.019);r&&(R(f,st,2.263,_*.426,1.411,1.411,w),R(f,st,2.259,_*.029,2.789,3.88,w))}for(let X=0;X<13;X++){let rt=new un,ft=X*Ee/13,ct=(X+1)*Ee/13;rt.absellipse(0,1.977,1.243,1.02,ft,ct),rt.absellipse(0,1.977,.915,.716,ct,ft,!0),rt.closePath();let st=X===6?.242:.186,St=new Un(rt,{depth:st,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:24}),{position:qt,uv:zt}=St.attributes;for(let et=0;et<zt.count;et++){let vt=(qt.getX(et)+1.32)/2.661,pt=(qt.getY(et)-1.88)/1.206;zt.setXY(et,vt,pt)}C(X===6?Is:t,St.rotateY(w),0,0,-_*.018)}b(m,a[r?"sun":"moon"],2.134,.361)}),c(s,x,v,"stationClock",m=>{let{add:T,box:A}=m,C=vi(T);b(m,a.clock,0,.758),T(p,new Jt(.764,.036,6,54),0,0,_*.125);for(let R=0;R<2;R++){let N=R*Ee+.613;T(16774853,new Jt(.713,.008,4,16,.615).rotateZ(N),0,0,_*.234)}for(let R of[-.532,.532]){T(qe,M(.101,.088),R,-.792,.064*_),A(Pe,R,-.792,.178*_,.047,.05,.23);for(let N of[-.062,.062])T(Mn,new Jt(.058,.023,7,18),R+N,-.792,.302*_)}for(let R=0;R<12;R++){let N=R*Ee/6;C(Pe,.76*Math.sin(N),.76*Math.cos(N),_*.08,.057)}C(Pe,0,0,.259*_,.059),C(Mn,0,0,.307*_,.025)});for(let[m,T]of[.323,.515].entries()){let A=i(qe,s,x,v+(.226+m*.021)*_,.053-m*.018,T,.014,!1);y.push({hand:A,s:_,i:m,len:T})}c(s,0,v,"",({panel:m,curve:T,add:A})=>{for(let C of[-1,1]){let R=d(e[C>0?3:5],16777215,!0),N=new ie(1.46,1.934,10,5),O=N.attributes.position;for(let F=0;F<O.count;F++){let V=O.getX(F),G=O.getY(F);O.setZ(F,_*(.061*Math.sin(11*V+G)-Math.max(0,C*V-.433)*.627))}N.computeVertexNormals(),A(R,N,1.453*C,3.977,_*.223),T(6373922,.023,[[C*1.817,.4,_*.173],[C*1.815,2.459,_*.159],[C*1.234,3.156,_*.26],[C*.992,4.607,_*.126]]);for(let F=0;F<3;F++){let V=C*(1.825-.188*F),G=2.934+F*.205;A(R,new ie(.722,.942).rotateY(C*.41).rotateZ(C*.35),V,G,_*.302)}m(d(l("stone",[629,629,623,623])),1.077*C,1.712,_*.173,.219,.219,w)}})}return _=>{let v=240+_.clocks[r?1:0]*5;for(let{hand:w,s:M,i:b,len:m}of y){let T=v*Ee/(b?30:360)*M;w.position.x=s+Math.sin(T)*m/2,w.position.y=x+Math.cos(T)*m/2,w.rotation.z=-T}}}function e1(n){let{kit:t,zone:e,ground:i,pietra:s,plaster:r,flat:o,silhouette:a,sprite:c,girl:l,bushes:d,pot:h}=n;e("station"),i(-.135,14.135,-.17,7.17,0,s),ly(t,r),cy(t);for(let f of[.047,13.953])h(f,6.982,.969,0,.891);h(4.946,.359,0,2,.783),h(8.862,.377,0,0,.845);let p={};for(let f of["clock","sun","moon"]){let S=a(512,512,g=>t1(g,f));S.colorSpace=sn,p[f]=o(S)}let u=[];for(let f of[!0,!1]){e(f?"night":"day");let S=f?2:12,g=14-S,x=f?-1:1,y=o(null,{color:f?16772767:16769698});if(f){let _=t.own(ti(t).halo.clone());_.opacity=.23,t.model(0,0,0,"",({add:v})=>{for(let[w,M,b,m]of[[S,1.388,6.612,4.895],[g,1.39,6.322,4.887],[7,.734,4.936,3.87]])v(_,new ie(b,m).rotateX(-Ee/2),w,.013,M)},!1)}u.push(uy(n,S,f,y,p)),fy(t,g,x,r,y,d),ad(t,g+x*2.54,1.907,.171,x,"bell");for(let _ of[-1,1])h(S+_*1.588,.413,0,1,1.264);f&&c(l,10.67,0,2.11,1.48,"lina")}return u}var Oe=Math.PI,Vn=13074734,ei=16763491,Oi=1591363,Pr=2651498,dy=8865315;function n1({kit:n,ground:t,plaster:e,mural:i,tile:s,roof:r}){let{map:o,model:a,paint:c,contact:l}=n,d=o("corte");for(let[g,x,y]of[[10,19.45,-7],[19.45,21.65,-5.4],[21.65,22,-7]]){let _=t(g,x,y,0,r,d);_.material.map.offset.x=(g-10)/3}let h=i(s,18,r+.019,-.46,.81,.81);h.rotation.x=-Oe/2,h.position.y=r+.019,py(n,r),my(n,e,r),vy(n,r),l(13.3,-4.91,2.55,1.05,r);for(let g of[12.51,14.14])for(let x of[-4.64,-5.16])l(g,x,.342,.226,r);let p=c(o("orchard",[1030,311,268,11]));for(let g of a(13.3,r,-4.91,"bench",x=>xy(x,p)))g.rotation.y=.114;l(18.34,-5.28,1.64,1.57,r);for(let[g,x]of[[18.46,-4.74],[18.75,-5.65],[17.81,-5.44]])l(g,x,.344,.222,r);let u=c(o("orchard",[1206,539,7,38]));a(18.34,r,-5.28,"lens",g=>_y(g,u)),l(11.15,-4.99,2.61,2.03,r),a(11.15,r,-4.99,"rooflight",g=>yy(g,c(o("orchard",[170,640,550,240])),p));let f=c(o("lemon",[701,367,133,117])),S=c(o("lemon",[1191,308,185,150]));for(let[g,x,y,_,v,w]of[[10,-.12,.98,.94,f,2],[22,-.12,.98,.94,f,2],[16.71,-6.18,0,1.36,S,3],[17.22,-6.02,0,.76,f,2],[10.53,-6.35,0,1.13,S,2],[21.44,-1.05,0,1.04,S,3]]){l(g,x,y?.48:1.34,y?.48:1.21,r+y);let M=c(n.sprigs[w],16777215,!0);for(let b of a(g,r+y,x,"",m=>gy(m,v,M)))b.scale.setScalar(_)}}function py({own:n,part:t,model:e},i){let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d"),o=421,a=()=>(o=o*16807%2147483647)/2147483647;function c(h,p,u,f,S,g){r.globalAlpha=g,r.beginPath(),r.ellipse(h,p,u,f,S,0,2*Oe),r.fill()}r.fillStyle="white";for(let[h,p,u,f]of[[130,240,195,230],[283,334,216,183],[422,264,226,166],[616,207,135,174],[641,392,127,131],[354,572,128,95],[126,492,115,101]])for(let S=0;S<47;S++){let g=a()*2*Oe,x=Math.sqrt(a()),y=h+u*x*Math.cos(g),_=p+f*x*Math.sin(g);for(let v=0;v<28;v++){let w=a()*2*Oe,M=a()*75;c(y+M*Math.cos(w),_+M*Math.sin(w),7+a()*13,3+a()*6,w,.25+a()*.64)}}r.globalCompositeOperation="destination-out";for(let h=0;h<224;h++){let p=a()*750,u=a()*670;for(let f=0;f<7;f++)c(p+a()*44,u+a()*36,8+a()*12,4+a()*8,a()*Oe,.66)}r.globalCompositeOperation="destination-in",r.globalAlpha=1;for(let[h,p]of[[1024,0],[0,768]]){let u=r.createLinearGradient(0,0,h,p);for(let[f,S]of[[0,0],[.055,1],[.845,1],[1,0]])u.addColorStop(f,"rgba(255,255,255,"+S+")");r.fillStyle=u,r.fillRect(0,0,1024,768)}let l=n(new Ke({map:n(new kn(s)),color:2563134,transparent:!0,opacity:.492,depthWrite:!1})),d=t(new ie(8.93,6.7).rotateX(-Oe/2),l,14.55,i+.012,-3.5,1,1);d.userData.figure=!0,e(0,i+.018,0,"",({add:h})=>{for(let[p,u,f]of[[11.88,-4.186,7],[14.112,-3.419,6],[15.213,-5.18,9],[16.536,-5.62,6],[12.39,-1.217,4],[18.974,-4.81,12],[21.681,-3.46,7],[10.764,-1.792,7]])for(let S=0;S<f*3;S++){let g=a()*2*Oe,x=.14+a()*1.12,y=p+Math.cos(g)*x,_=u+Math.sin(g)*x;if(y<10.36||y>21.64||_>-.38)continue;let v=new Ue(1,5,3).scale(.033,.009,.057).rotateX(.131).rotateY(g);h(p>18||a()<.46?14420568:a()>.39?15181593:9605924,v,y,.002*a(),_)}},!1)}function my({model:n,map:t,paint:e,sprigs:i},s,r){let o=e(i[1],16777215,!0),a=e(t("stone",[650,52,581,124]));n(0,r,0,"",({add:c,box:l,bead:d})=>{let h=[[.082,0],[.08,.05],[.05,.09],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]],p=new Fn(h.map(f=>new At(...f)),8);function u(f,S,g,x){let y=g-f,_=x-S,v=Math.abs(y||_),w=Math.floor(v/.38),M=Math.ceil(v/1.4);for(let b=0;b<M;b++){let m=(b+.5)/M;for(let[T,A,C]of[[.12,.24,.31],[.81,.14,.36]])c(a,new we(v/M,A,C).rotateY(y?0:Oe/2),f+m*y,T,S+m*_)}for(let b=1;b<w;b++)c(s,p.clone(),f+y*b/w,.24,S+_*b/w)}for(let[f,S]of[[10,17],[19,22]])u(f,-.12,S,-.12);u(10,-6.95,19.45,-6.95);for(let f of[10,22])u(f,-6.95,f,-.12);for(let[f,S]of[[10,-.12],[13.52,-.12],[17,-.12],[19,-.12],[22,-.12],[10,-6.95],[16.61,-6.95],[19.45,-6.95],[22,-6.95]])l(s,f,.45,S,.38,.9,.38),l(s,f,.92,S,.47,.12,.47);for(let f of[10,13.52,17,19,22])c(o,Ir(1.04,.99,0,.16),f,.54,.114),c(o,Ir(.86,.74,Oe,.18),f,.62,-.34);for(let f of[-1,1]){let S=20.55+f*1.156,g=20.55+f*.89;l(s,S,-.845,-6.21,.242,2,1.62),l(s,S,-1.364,-7.866,.242,1.054,1.793),l(s,S,-.476,-7.866,.242,.951,2.192,0,-Math.atan(.5)),l(Oi,g,-.197,-7.636,.073,.071,2.69,0,-Math.atan(.5));for(let x=0;x<=4;x++){let y=.391-.291*x,_=-6.46-.582*x;l(Oi,g,y-.427,_,.045,.871,.045),d(Vn,g,y,_,.057)}}l(s,20.55,-1.74,-9.41,2.47,.41,1.34),l(s,19.394,-1.36,-9.41,.242,1.16,1.34),l(s,20.55,-1.604,-10.08,2.47,.661,.25),l(Vn,20.55,-.655,-10.08,2.47,.073,.093);for(let f=-5;f<=5;f++)l(Oi,20.55+f*.23,-.967,-10.08,.041,.662,.041);for(let f=0;f<10;f++){let S=-.17*f,g=-5.57-.34*f;l(12413511,20.55,S-.21,g,2.11,.42,.34),l(a,20.55,S-.025,g,2.11,.058,.337),l(16569496,20.55,S-.022,g-.155,2.01,.047,.048)}})}function Ir(n,t,e,i,s=0){let r=new ie(n,t,6,4),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)*2/n,l=o.getY(a)*2/t;o.setZ(a,i*(1-c*c-l*l*.64))}return r.computeVertexNormals(),r.rotateX(s).rotateY(e)}function gy({turn:n,add:t},e,i){for(let[a,c]of[[.046,.187],[.356,.276],[.461,.22]])t(Vn,new Jt(c,.012,6,24).rotateX(Oe/2),0,a,0);let s=n(e,[[.155,0],[.19,.025],[.19,.067],[.273,.18],[.292,.29],[.268,.385],[.214,.43],[.216,.49],[.186,.49],[.181,.43],[0,.43]],0,0,0),{position:r,uv:o}=s.attributes;for(let a=0;a<o.count;a++)o.setXY(a,.5+.473*r.getX(a)/.292,r.getY(a)/.49);for(let a=0;a<4;a++){let c=Oe*a/2+.21;t(i,Ir(.87,.668,c,.174,-.26),.146*Math.sin(c),.683+.056*(a%2),.146*Math.cos(c))}t(i,Ir(.81,.65,.24,.12).rotateX(-1.28),0,.819,0)}function xy({box:n,curve:t,bead:e,turn:i},s){for(let r of[-1,1]){let o=.82*r;for(let a of[-.24,.24])i(Oi,[[.068,0],[.064,.044],[.04,.07],[.028,.29],[.051,.4],[.045,.48]],o,0,a),i(Vn,[[.066,.027],[.066,.055],[.046,.075]],o,0,a),e(ei,o,.468,1.29*a,.027);n(Oi,o,.45,0,.103,.1,.61),t(Pr,.033,[[o,.48,.239],[o,.72,.218],[o,.732,-.14],[o,.92,-.26],[o,.77,-.27],[o,.48,-.25]]),t(Oi,.033,[[o,.49,-.25],[o,.959,-.27],[o*.67,1.056,-.27],[o*.31,1.226,-.27],[0,1.29,-.27]]);for(let[a,c]of[[0,1],[1,.76],[2,.57]]){let l=r*(.234+a*.235),d=.919-.053*a;t(Pr,.022,Array.from({length:24},(h,p)=>{let u=.276*(1-p/30)*c,f=p*.32-Oe/2;return[l+Math.cos(f)*u*r,d+Math.sin(f)*u,-.27]}),24),e(Vn,l,d,-.27,.035)}e(ei,o,.731,.213,.044),t(Pr,.017,[[o,.413,-.174],[o,.217,.032],[o,.293,.143],[o,.407,.078]]),t(Pr,.014,[[0,.861,-.27],[r*.074,.943,-.27],[r*.071,.885,-.27]]);for(let a of[-.243,.243])i(Pr,[[.03,.136],[.052,.162],[.045,.185],[.03,.204]],o,0,a),i(ei,[[.052,.16],[.052,.174]],o,0,a);t(Oi,.017,[[o,.492,.021],[o,.644,.086],[o,.69,.178],[o,.633,.198],[o,.628,.17]]),t(Pr,.021,[[o,.112,.239],[o*.871,.271,.239],[o*.67,.394,.239],[o*.618,.311,.239],[o*.722,.301,.239]]),t(Pr,.019,[[0,.741,-.27],[r*.13,.952,-.27],[r*.104,1.115,-.27],[0,1.172,-.27]]),t(Vn,.012,[[o,.961,-.269],[o*.654,1.08,-.269],[o*.3,1.249,-.269],[0,1.312,-.269]])}n(s,0,.423,0,1.78,.074,.55);for(let r=-2;r<=2;r++)n(s,0,.497,.115*r,1.78,.07,.098);n(Vn,0,.493,.282,1.78,.023,.016),n(Oi,0,.666,-.26,1.69,.052,.052),n(Oi,0,.94,-.27,.035,.66,.04),e(ei,0,1.287,-.27,.044),e(Vn,0,1.131,-.267,.041,.075,.051),n(14987628,.27,.632,.018,.43,.252,.031,0,-.786),n(16774356,.27,.643,.029,.43,.252,.022,0,-.786);for(let r of[-1,1])t(10966555,.007,[[.27+.21*r,.739,-.049],[.27,.632,.057]],2),t(13866590,.004,[[.27+.21*r,.565,.127],[.27+.074*r,.665,.023]],2);e(11215120,.27,.633,.062,.037,.032,.028),e(15697197,.27,.649,.082,.015,.012,.01)}function _y({add:n,turn:t,curve:e,bead:i},s){let r=[];for(let a=0;a<3;a++){let c=2*Oe*a/3+.22,l=.553*Math.sin(c),d=.553*Math.cos(c),h=f=>new k(l*(1-.86*f),.016+1.252*f,d*(1-.86*f)),p=h(1).sub(h(0)),u=new Pi().setFromUnitVectors(new k(0,1,0),p.clone().normalize());for(let[f,S,g,x]of[[dy,0,1,.037],[Vn,0,.071,.044],[ei,.32,.386,.052],[Vn,.9,1,.049]])n(f,new Ht(x,x*.91,(g-S)*p.length(),10).applyQuaternion(u),...h((S+g)*.5));i(Vn,l,.025,d,.06,.025,.06);for(let[f,S,g]of[[.092,.04,.019],[.338,.055,.013],[.87,.046,.039],[.94,.054,.019]])n(f<.14?ei:9194005,new Ht(S,S,g,12).applyQuaternion(u),...h(f));r.push([...h(.35)])}for(let a=0;a<3;a++)e(Vn,.015,[r[a],r[(a+1)%3]],2),e(Vn,.012,[r[a],[0,.482,0]],2);t(Oi,[[.041,.407],[.056,.445],[.056,.48],[.026,.5],[.025,1.237]],0,0,0);for(let a of[-1,1])e(Vn,.022,[[0,1.274,0],[0,1.345,a*.147],[0,1.556,a*.145]]),i(ei,0,1.553,a*.151,.045);t(Vn,[[.124,1.209],[.124,1.287],[.074,1.308],[.074,1.44],[.107,1.45],[.107,1.49]],0,0,0);for(let a of[-.092,.092])i(ei,0,1.375,a,.058);function o(a,c,l,d){let h=new Ht(d,d,l-c,28),p=h.attributes.uv;if(a===s)for(let u=0;u<p.count;u++){let f=.49-.43*Math.sin(p.getX(u)*2*Oe);p.setXY(u,p.getY(u),f)}n(a,h.translate(0,(c+l)/2,0).rotateZ(-1.27).rotateY(-.61),0,1.565,0)}o(s,-.68,.66,.091),o(s,-.32,.649,.122),o(ei,-.603,-.59,.101),o(ei,.56,.576,.132),o(Oi,-.759,-.64,.063);for(let[a,c]of[[-.676,.105],[-.338,.137],[-.119,.139],[.217,.138],[.624,.156]])o(8208660,a-.026,a+.027,c),o(ei,a-.018,a+.013,c+.009);o(Vn,.65,.713,.157),o(1256770,.712,.717,.132),o(3700370,.718,.722,.104),i(16772557,.541,1.823,.411,.021),o(ei,-.784,-.746,.078),o(1126728,-.789,-.781,.059)}function yy({add:n,box:t,bead:e},i,s){let r=Math.atan2(.56,.64),o=Math.hypot(.56,.64);t(10306598,0,.111,0,1.665,.222,1.472);for(let a of[-1,1])for(let c=-3;c<=3;c++)t(c%2?10505264:12804153,c*.238,.118,a*.74,.234,.208,.032);for(let a=-5;a<=5;a++){let c=a*.151;n(14574373,new Ht(.075,.075,1.49,9,1,!0,Oe/2,Oe).rotateX(Oe/2),c,.221,0);for(let l of[-1,1]){let d=new ji(.056,.075,9,1,0,Oe);n(16750929,d.rotateY(l<0?Oe:0),c,.221,.747*l),n(6563608,new _n(.056,9,0,Oe).rotateY(l<0?Oe:0),c,.221,.748*l)}}t(s,0,.308,0,1.55,.072,1.28),t(s,0,.865,0,1.6,.08,.096);for(let a of[-1,1]){for(let d=0;d<4;d++){let h=new ie(.366,o),p=h.attributes.uv;for(let u=0;u<4;u++){let f=(d+.085+.83*p.getX(u))/4,S=p.getY(u);p.setXY(u,S?.052+.588*f:.387+.545*f,S?.819+.115*f:.049+.19*f)}n(i,h.rotateX(r-Oe/2).rotateY(a<0?Oe:0),a*(d-1.5)*.374,.594,.32*a)}for(let d=-2;d<=2;d++){let h=d*.374;t(Oi,h,.596,.32*a,.053,.09,o+.04,0,r*a),t(ei,h,.632,.354*a,.017,.027,o+.01,0,r*a)}t(Pr,0,.613,.342*a,1.543,.041,.047,0,r*a),t(ei,0,.338,.641*a,1.536,.017,.012);for(let d of[-.64,0,.64]){let h=d?.394:.971;t(Vn,a*.751,h-.07,d,.086,.113,.086),e(ei,a*.751,h,d,.063)}let c=new _n(1,3,Oe/2).scale(.74,.373,1),l=c.attributes.uv;for(let d=0;d<l.count;d++)l.setXY(d,.435+.085*l.getX(d),.273+.25*l.getY(d));n(i,c.rotateY(a*Oe/2),a*.74,.494,0)}}function vy({model:n,contact:t,map:e,paint:i,intact:s,sprigs:r,own:o},a){let c=e("orchard",[297,348,61,93]);c.wrapS=c.wrapT=qn;let l=i(c),d=i(r[0],16777215,!0),h=i(r[0],10204316,!0),p=i(r[3],16777215,!0),u=i(e("bloom",[435,345,77,88])),f=i(e("bloom",[74,260,53,67]));t(13.36,-5.96,2.82,1.84,a),t(15.02,-5.69,1.16,.54,a);let S=n(13.36,a,-5.97,"swing",({add:y,curve:_,turn:v})=>{v(12015928,[[.75,0],[.78,.113],[.8,.123],[.8,.17],[.695,.17],[.69,.1]],-.227,0,0),v(6633766,[[.699,.099],[0,.099]],-.227,0,0);function w(M,b,m){let T=new oi(m.map(V=>new k(...V))),A=m.length*3,C=10,R=new ai(T,A,1,C),N=R.attributes.position,O=new k,F=T.getLength();for(let V=0;V<=A;V++){let G=V/A,X=T.getPointAt(G);for(let rt=0;rt<=C;rt++){let ft=V*(C+1)+rt,ct=(M+(b-M)*G)*(1+.11*Math.sin(rt*Oe*.8+5*G));R.attributes.uv.setXY(ft,Math.ceil(M*9)*rt/C,G*F),O.fromBufferAttribute(N,ft).sub(X).multiplyScalar(ct).add(X),N.setXYZ(ft,O.x,O.y,O.z)}}R.computeVertexNormals(),y(l,R)}for(let M=0;M<8;M++){let b=Math.cos(M*.785),m=Math.sin(M*.785)*.72;w(.166,.022,[[b*.25-.176,.68,m*.25],[b*.373-.259,.217,m*.38],[b*.73-.227,-.023,m*.8]])}w(.443,.119,[[-.302,0,0],[-.192,.741,.004],[.33,1.602,.054],[.865,2.294,.121],[1.317,3.594,.196]]),w(.118,.031,[[-.417,.217,.231],[-.442,.613,.161],[-.174,1.14,.199],[.017,1.45,.173]]),w(.118,.051,[[-.081,.261,.373],[.038,.621,.211],[.105,.939,.194],[.371,1.381,.108]]),w(.106,.017,[[.813,2.18,.347],[1.114,2.259,.347],[1.348,2.21,.328]]),w(.236,.049,[[.19,1.56,0],[-.293,2.177,.025],[-1.45,2.596,.11],[-2.104,2.83,.095]]),w(.17,.06,[[-.27,2.187,.02],[-.66,2.747,.51],[-.633,3.14,.89]]),w(.21,.047,[[.52,1.872,.13],[1.24,2.164,.26],[1.77,2.202,.28],[2.58,2.623,.346],[2.855,3.339,.41]]),w(.119,.042,[[1.937,2.288,.28],[2.01,2.82,-.46],[2.38,3.097,-.67]]),w(.164,.044,[[.72,2.142,.12],[.45,2.816,-.62],[.183,3.316,-1.01]]),w(.103,.021,[[2.55,2.631,.342],[3.12,2.814,.146],[3.614,3.221,.133]]),w(.114,.027,[[.954,2.724,.131],[1.593,3.031,.287],[2.137,3.606,.519]]),w(.118,.023,[[-.91,2.417,.097],[-1.14,2.984,-.26],[-1.779,3.273,-.61]]),w(.097,.021,[[-1.439,2.595,.11],[-1.672,2.481,.461],[-2.159,2.566,.936]]),w(.096,.035,[[-.788,2.394,.013],[-.562,2.958,-.368],[-.724,3.511,-.388]]);for(let M of[[[.06,1.391,.328],[.095,1.489,.305],[.135,1.561,.295],[.2,1.561,.33],[.217,1.521,.357],[.167,1.485,.345],[.101,1.485,.309]],[[.136,1.485,.329],[.166,1.391,.386]],[[.239,1.476,.388],[.274,1.476,.382],[.309,1.476,.365]],[[.292,1.515,.384],[.258,1.438,.376]],[[.482,1.561,.31],[.448,1.464,.291],[.407,1.391,.278],[.32,1.391,.328]]])_(6434839,.019,M,M.length*2),_(16765065,.013,M.map(([b,m,T])=>[b,m,T+.012]),M.length*2)}),g=n(13.36,a,-5.97,"swing",My);s(g,15.02,a+2.21,-5.69,1.13);for(let y of g)y.renderOrder=3;let x=n(13.36,a,-5.97,"",({add:y})=>{for(let _=0;_<8;_++){let v=_*Oe/4;y(p,Ir(.684,.461,v,.12,-.294),-.227+.608*Math.sin(v),.243,.615*Math.cos(v))}for(let[_,v,w,M,b,m]of[[-2.114,2.673,.53,.781,.649,.795],[-1.856,3.016,-.368,.992,.684,.781],[-1.119,3.28,-.617,.987,.733,.92],[-.687,3.165,.769,.87,.719,.78],[-.209,3.583,-.326,1.226,.827,1.116],[.472,3.247,-1.03,1.077,.641,.966],[.751,3.663,.731,1.078,.795,1.021],[1.525,3.781,-.347,.994,.934,.938],[2.078,3.259,-.95,.864,.788,.927],[2.413,3.996,.517,.947,.858,.956],[3.087,3.763,-.26,1.06,.889,1.04],[3.558,3.031,.407,.841,.649,.864]]){let T=Math.atan2(_-.47,w*2);for(let A=0;A<5;A++){let C=T+A*2*Oe/5,R=.153*Math.sin(6*_+4*A);y(A===3?h:d,Ir(1.469*M,1.886*b,C,.288,-.248+R),_+.46*M*Math.sin(C),v+R,w+.464*m*Math.cos(C))}y(h,Ir(1.627*M,1.492*m,T,.26,.859),_,v-.346*b,w),y(d,Ir(1.626*M,1.477*m,T,.33,-1.139),_,v+.422*b,w)}for(let[_,v,w,M]of[[-2.567,2.382,.861,.103],[-2.143,2.571,1.135,.138],[-1.59,2.422,.688,.12],[-1.452,3.181,.517,.114],[-1.014,2.782,1.174,.129],[-.737,2.969,1.363,.111],[-.352,2.683,1.131,.119],[-.217,3.537,.744,.135],[.419,3.199,1.303,.129],[.752,3.272,1.592,.097],[1.092,3.393,1.528,.124],[1.621,3.154,.947,.118],[2.166,3.485,1.069,.124],[2.399,3.624,1.186,.106],[2.978,2.991,.763,.117],[3.276,2.786,.943,.128],[3.51,2.723,1.076,.111],[3.92,2.836,.813,.119],[-1.61,2.641,-.933,.132],[-.736,2.91,-1.351,.111],[.648,2.834,-1.702,.128],[1.609,2.945,-1.357,.117],[2.47,2.863,-1.476,.11],[3.245,2.881,-.903,.137]]){let b=.48*Math.sin(29*_),m=new Ue(1,10,8),T=m.attributes.position;for(let A=0;A<T.count;A++){let C=T.getY(A);m.attributes.uv.setXY(A,.502+.438*T.getX(A),.536+.444*C),T.setY(A,1.234*C+.191*C**11)}m.computeVertexNormals(),y(u,m.scale(.93*M,.93*M,.93*M).rotateZ(b),_,v,w);for(let A of[-1,1]){let C=new Ue(1,6,4).scale(1.17*M,.462*M,.169*M).rotateZ(A*.36).rotateX(.533*A);y(f,C,_+M*(A-Math.sin(b)),v+M*1.619,w)}}});for(let y of[...S,...x]){let _=y.material=o(y.material.clone());_.transparent=!0,_.forceSinglePass=!0,_.defines={..._.defines,CANOPY:1},y.renderOrder=2}}function My({add:n,curve:t}){t(13142599,.028,[[1.66,2.16,.28],[1.66,1.081,.28]]),t(16762467,.012,Array.from({length:61},(r,o)=>[1.66+.025*Math.cos(o),1.242+o*.013,.28+.025*Math.sin(o)]),60);for(let r=-1;r<=1;r++)n(r?13142599:16762467,new Jt(.152,.027,6,16).rotateY(Oe/2),1.66+r*.054,2.201,.28),n(13142599,new Jt(.046,.016,6,12).rotateX(Oe/2),1.66,1.2+r*.041,.28);n(2564135,new Jt(.356,.108,10,32).rotateY(.43),1.66,.667,.28);for(let r of[-1,1])n(5128513,new Jt(.327,.009,6,30).translate(0,0,.105*r).rotateY(.43),1.66,.667,.28);for(let r=0;r<34;r++){let o=r*Oe/17;for(let a of[-1,1])n(4470581,new we(.06,.024,.069).rotateY(a*.233).translate(0,.456,a*.034).rotateZ(o).rotateY(.43),1.66,.667,.28)}n(13142599,new Jt(.128,.031,6,20).rotateY(Oe/2+.43),1.66,1.025,.28)}var pn=Math.PI,jo=25,fn=1522492,Mi=13667121,Ks=16763497,Ko=7812639,Qr=16769703;function Sy(n){let{model:t}=n,{mahogany:e,chestnut:i,bronze:s,steel:r,glass:o,halo:a,bulb:c}=ti(n),l=o(!1,!0),d=new Xe,h=t(0,0,0,"",({box:p,add:u,panel:f,curve:S,turn:g})=>{let x=vi(u);p(Ko,0,-.08,0,4.65,.14,2.54),p(Ko,0,2.47,0,4.65,.14,2.54);for(let y=-6;y<=6;y++)p(y%2?i:e,0,-.009,y*.187,4.61,.028,.179),p(i,0,2.405,y*.187,4.61,.042,.185);for(let y of[-1,1]){let _=y*1.21;for(let[M,b,m]of[[.724,.018,1.327],[.79,.031,1.367],[.857,.013,1.402],[2.092,.014,1.316]])p(s,0,M,_,4.61,b,2*(m-1.21));p(i,0,.423,_,4.61,.853,.12),p(e,0,.82,_,4.61,.065,.317),p(Ko,0,.766,_,4.61,.041,.163),p(i,0,2.31,_,4.61,.26,.17),p(s,0,2.17,_,4.61,.044,.188),p(e,0,2.087,_,4.61,.133,.152);for(let M of[-2.21,-.866,.866,2.21]){p(e,M,1.531,_,.116,1.43,.14),p(i,M,1.53,_,.083,1.34,.16);for(let b of[-1,1])p(s,M+b*.033,1.526,_,.012,1.35,.171),p(Ko,M+b*.063,1.54,_,.015,1.297,.125);for(let b of[.908,2.035]){p(s,M,b,_,.154,.063,.184),p(e,M,b+.044,_,.139,.028,.176);for(let m of[-1,1])x(Ks,M+m*.047,b,y*1.112,.011),x(Qr,M+m*.044,b+.004,y*1.102,.004)}p(e,M,.882,_,.142,.046,.235),p(s,M,.879,_,.162,.019,.245),p(fn,M,1.197,y*1.122,.052,.192,.018);for(let b of[1.128,1.269])x(Mi,M,b,y*1.108,.011);S(s,.01,[[M,1.137,y*1.11],[M,1.157,y*1.057],[M,1.227,y*1.057],[M,1.26,y*1.11]],10)}for(let M=-2;M<=2;M++){let b=M*.856;p(e,b,.391,y*1.146,.786,.539,.033),p(i,b,.391,y*1.119,.739,.49,.021);for(let m of[-1,1]){p(Mi,b+m*.365,.392,y*1.104,.012,.496,.016),p(s,b,.392+m*.243,y*1.104,.729,.012,.017);for(let T of[-1,1])S(Mi,.008,[[.181,.239],[.236,.201],[.242,.145],[.294,.157],[.362,.114]].map(([C,R])=>[b+m*C,.391+T*R,y*1.096]),6)}u(s,new Jt(.097,.009,5,18),b,.391,y*1.092);for(let m=0;m<8;m++){let T=m*pn/4;p(Ks,b+.051*Math.cos(T),.391+.051*Math.sin(T),y*1.09,.074,.011,.014,T)}}for(let M of[-1.534,0,1.534]){let b=M===0?.853:.651;f(l,M,1.447,_,2*b,1.183,y===1?pn:0);let m=new un;m.moveTo(-b,1.712),m.bezierCurveTo(-.946*b,2.094,.946*b,2.094,b,1.712),m.lineTo(b,2.106),m.lineTo(-b,2.106),m.closePath(),u(e,new Un(m,{depth:.091,bevelEnabled:!1,curveSegments:18}),M,0,_-.046);for(let[T,A,C]of[[i,.041,0],[s,.011,-.028],[Ks,.005,-.017]])S(T,A,[[-1,1.701],[-.966,1.78],[-.788,1.89],[-.475,1.956],[0,1.981],[.475,1.956],[.788,1.89],[.966,1.78],[1,1.701]].map(([N,O])=>[M+N*b,O+C,_-y*(.041-C)]),28);for(let T of[-1,1]){let A=M+T*(b-.094);u(s,new Jt(.046,.007,5,18),A,1.953,y*1.148),x(Ks,A,1.953,y*1.144,.027,.027,.016)}}let v=y*2.23;p(i,v,.42,0,.13,.84,2.42),p(e,v,2.31,0,.14,.28,2.44);for(let M of[-.896,0,.896])f(l,v,1.53,M,M===0?1.199:.55,1.285,pn/2);for(let M of[-.61,.61]){p(e,v,1.53,M,.13,1.41,.113),p(s,v,1.53,M,.15,1.43,.019);for(let b of[.941,2.099])p(s,v,b,M,.158,.062,.156),x(Ks,v-y*.083,b,M,.014);for(let b of[-1,1])S(s,.016,[[v,1.944,M],[v,2.061,M+.048*b],[v,2.139,M+.206*b]])}p(e,v,.863,0,.229,.098,2.38),p(s,v,.912,0,.239,.019,2.391),p(s,v-y*.367,.387,0,.571,.022,2.24),p(Mi,v,2.17,0,.18,.052,2.43);for(let M=0;M<5;M++){let b=M%2?i:e,m=v-y*(.181-M*.01);u(b,new we(2.228,.072,.084).rotateY(pn/2),m,.517+M*.08,0),u(i,new we(2.221,.05,.1).rotateY(pn/2),v-y*(.172+M*.106),.451,0);for(let T of[-.936,.936])x(Mi,m-y*.045,.517+M*.08,T,.009,.017,.017),x(Ks,v-y*(.172+M*.106),.478,T,.013,.004,.013)}p(e,v-y*.367,.398,0,.566,.068,2.23);for(let M of[-.963,.963])p(r,v-y*.31,.194,M,.15,.39,.15),p(fn,v-y*.118,.642,M,.056,.368,.105),S(s,.024,[[v-y*.167,.731,M],[v-y*.522,.724,M],[v-y*.571,.655,M],[v-y*.563,.461,M]],12),p(i,v-y*.344,.745,M,.377,.044,.077);p(e,y*1.348,2.325,0,.111,.14,2.361);for(let M of[-.84,.84]){for(let b of[2.081,2.266])p(s,y*1.348,b,M,.072,.03,.064);p(Ko,y*1.348,2.183,M,.047,.231,.045),u(s,new Jt(.079,.014,7,24),y*1.348,2.001,M),u(Ks,new Jt(.078,.005,6,24),y*1.348,2.001,M-Math.sign(M)*.013)}let w=y*1.543;g(s,[[0,2.398],[.131,2.366],[.118,2.31],[.044,2.287],[.032,2.172],[.126,2.134],[.142,2.079],[0,2.079]],w,0,0),x(c,w,2.035,0,.099,.103,.099),f(a,w-y*.11,2.054,0,.761,.761,y*pn/2)}},!1);for(let p of h)p.castShadow=p.material===e||p.material===i;return d.add(...h),d}function by({kit:n,plaster:t}){let{steel:e,bronze:i,mahogany:s}=ti(n),r=Math.atan(Gt.rise),o=Math.hypot(1,Gt.rise),a=jo+9.61,c=jo/2,l=c*Gt.rise;n.model(c,l,0,"",({box:d,add:h})=>{let p=vi(h);function u(f,S,g,x,y){d(f,0,S,g,a*o,x,y,r)}d(10706758,0,-8.13,0,a,12.98,3.13).applyMatrix4(new ve().makeShear(Gt.rise,0,0,0,0,0)),u(t,-1.676,0,.244,3.262),u(s,-1.452,0,.206,3.11);for(let f of[-1,1])u(e,-1.244,f*.132,.066,.068),u(Mi,-1.2,f*.132,.024,.051);u(fn,-1.17,0,.049,.055);for(let f of[-1,1]){u(e,-1.187,f*.87,.33,.21),u(i,-1.007,f*.87,.073,.25),u(16769960,-.965,f*.921,.011,.112),u(t,-1.432,f*1.541,.246,.187);for(let S of[-14,-10,-6,-2,2,6,10,14])d(t,S,S*Gt.rise-8.125,f*1.494,.373,12.979,.173)}for(let f=-24;f<=24;f++){let S=f*.699,g=S*Gt.rise;d(s,S,g-1.309,0,.215,.165,2.816,r);for(let x of[-1.078,1.078])d(fn,S,g-1.227,x,.105,.055,.117,r);f%4===0&&h(fn,new Ht(.087,.087,.145,12).rotateX(pn/2),S,g-1.259,0)}for(let f of[-1,1]){let S=(a/2-.739)*f,g=S*Gt.rise-.999;for(let x of[-.87,.87])d(fn,S,g+.451,x,.16,.9,.208),d(fn,S+f*.285,g+.356,x,.139,.906,.142,f*.669),h(Mi,new Ht(.163,.163,.174,14).rotateZ(pn/2),S-.17*f,g+.824,x);d(Ko,S,g+.819,0,.209,.312,2.413);for(let x of[-1.101,-.691,.691,1.101])p(Ks,S-f*.112,g+.819,x,.048);for(let x of[-.29,0,.29])d(Qr,S-f*.111,g+.819,x,.016,.322,.104,0,.408)}},!1)}function i1({kit:n,plaster:t,pot:e,bushes:i},s){let r=s*Gt.rise,o=s===0?-1:1,a=n.paint(n.map("stone",[629,629,623,623])),c=n.paint(n.map("stone",[4,632,618,618])),{mahogany:l,bronze:d,steel:h,bulb:p,halo:u}=ti(n),f=new ve().makeShear(Gt.rise,0,0,0,0,0),S=n.model(s,r,0,"",({box:g,curve:x,panel:y,add:_})=>{let v=vi(_);g(c,0,-6.186,4.48,7.44,12,6.002),g(t,0,-.169,4.48,7.467,.216,6.019),g(12016953,0,-.309,4.48,7.541,.082,6.083);for(let b of[-1,1]){for(let m of[1.611,3.486,5.361,7.246])g(t,b*3.721,-6.182,m,.387,12,.284);g(fn,b*3.863,-.389,4.474,.132,.099,6.052);for(let m=0;m<5;m++)y(a,b*3.741,-1.24,2.56+m*.961,.667,.667,b*pn/2);g(3101015,0,-.057,4.411+2.218*b,6.674,.011,.038),g(11490612,0,-.057,4.411+2.312*b,6.861,.011,.104)}g(t,0,.057,7.309,7.46,.236,.294),g(t,0,.864,7.309,7.46,.131,.308);for(let b=-9;b<=9;b++){let m=b*.389;b%3===0?(g(t,m,.454,7.309,.186,.923,.198),g(Qr,m,.956,7.309,.244,.057,.27),v(Mi,m,.989,7.309,.064)):(g(fn,m,.489,7.309,.043,.717,.043),v(Mi,m,.673,7.309,.066,.116,.066)),b!==9&&_(fn,new Jt(.149,.021,6,14),m+.194,.437,7.309)}for(let b of[-1,1]){let m=b*2.928,T=m*Gt.rise;for(let A of[-1.724,2.943]){let C=A>0?-.086:T-2.152,R=3.497+T;g(t,m,(R+C)/2,A,.391,R-C,.39),g(t,m,R-.344,A,.531,.253,.49),g(h,m,R-.237,A,.57,.131,.495),g(d,m,R-.445,A,.553,.062,.481),x(fn,.051,[[m,R-.528,A],[m-b*.238,R-.16,A],[m-b*.87,R+.011-b*.87*Gt.rise,A]]),v(Mi,m,R-.615,A,.241,.062,.223),y(a,m,1.407,A-Math.sign(A)*.202,.331,.331,A>0?pn:0),y(n.paint(i[b>0?3:4],16777215,!0),m,R-.192,A-Math.sign(A)*.28,2.179,1.619,A>0?pn:0)}g(h,m,3.535+T,.57,.272,.199,5.762),g(fn,b*3.616,.841,4.521,.054,.046,5.883);for(let A=0;A<=13;A++)g(fn,b*3.616,.404,1.628+A*.446,.042,.926,.036)}g(l,0,3.757,.622,7.467,.29,5.924).applyMatrix4(f),g(12142632,0,3.947,.622,7.638,.104,6.14).applyMatrix4(f);for(let b=-15;b<=15;b++){let m=new Ht(.105,.105,7.633,8).rotateZ(pn/2).applyMatrix4(f);_([14972727,12535844,15099185,13522473][(b+15)%4],m,0,4.012,.618+b*.2)}for(let b of[-1.724,2.943])g(fn,0,3.548,b,7.209,.231,.166).applyMatrix4(f),g(Mi,0,3.427,b,7.24,.061,.187).applyMatrix4(f);for(let b of[-1.531,1.531]){let m=3.461+b*Gt.rise;g(fn,b,m-.149,-1.724,.052,.361,.044),_(d,new Zn(.179,.136,8),b,m-.344,-1.724),v(p,b,m-.481,-1.724,.123,.131,.123),y(u,b,m-.481,-1.601,.57,.57)}let w=o*1.866,M=3.56+w*Gt.rise;if(g(h,w,(M+2.23)/2,2.905,.102,M-2.23,.11),g(d,w,2.24,2.905,.172,.106,.15),s===0){for(let b=-5;b<=5;b++){let m=b*.639,T=2.473+.019*b*b;g(fn,m,T,4.111,.655,.024,.021,b*.059);let A=new Zn(.271,.418,3).rotateZ(pn).scale(1,1,.132);_([12073513,16692017,2533018][(b+5)%3],A,m,T-.201,4.111)}for(let b of[-3.481,3.481]){let m=3.731+Gt.rise*b,T=2.973;g(fn,b,(m+T)/2,4.111,.044,Math.abs(m-T)+.073,.043),g(fn,b,m,3.802,.061,.097,.774),v(Ks,b,T,4.111,.072)}}},!1);for(let g of S)g.castShadow=g.material===l||g.material===t;ad(n,s+1.411*o,r+2.28,2.905,-o);for(let g of[-1,1])e(s+g*1.917,4.398,r-.061,g*o>0?2:s===0?1:0,s===0?1.727:1.493)}function wy({kit:n,pot:t,bushes:e,plaster:i}){let{map:s,paint:r,model:o}=n,a=r(s("shutters")),{mahogany:c,bronze:l}=ti(n),d=[12469799,14645051,14114091,11352872,15365434],h=r(s("stone",[4,632,618,618])),p=[a,r(s("bottega")),r(s("doorway"))];for(let u=0;u<5;u++){let f=.83+u*5.81,S=-5.328+u%2*.779,g=f*Gt.rise-1.711;o(f,g,S,"",({box:x,panel:y,add:_})=>{let v=vi(_);x(h,0,-1.266,-1.913,5.791,12.314,3.826),y(p[u%3],0,2.422,.014,5.775,4.873),x(i,0,-.097,.373,5.788,.183,1.252),x(i,0,4.81,-1.739,5.859,.202,4.239),x(12932401,0,4.981,-1.81,5.979,.187,4.416);for(let w=-13;w<=13;w++)_(d[(w+13)%5],new Ht(.117,.117,4.538,8).rotateX(pn/2),w*.217,5.068,-1.778),_(7418651,new _n(.081,8,0,pn),w*.217,5.068,.497);if(x(c,0,4.656,.311,5.892,.113,.133),x(fn,0,.747,.836,5.759,.067,.086),x(12684099,0,.796,.836,5.733,.036,.088),u===1||u===4){x(5322275,0,1.614,.045,.045,2.771,.076);for(let w of[-1,1])x(9913906,w*.862,1.387,.081,.088,2.838,.152),v(Mi,w*.112,1.577,.118,.053);_(Qr,new Jt(.866,.063,5,32,pn),0,2.633,.091)}for(let w of[-1,1])x(i,w*2.31,.013,.592,.212,.246,.552),x(fn,w*2.31,.438,.836,.084,.927,.092),v(Mi,w*2.31,.959,.836,.066);for(let w=-7;w<=7;w++)x(fn,w*.391,.369,.836,.043,.746,.043);for(let w of[-1,1])x(i,2.798*w,2.414,.018,.241,4.88,.257),x(fn,2.846*w,.747,.42,.055,.052,.899),x(13142105,2.89*w,2.434,-1.876,.071,4.844,3.713);if(u===0||u===3)for(let w of[-1.867,0,1.867]){if(x(i,w,1.141,.111,1.082,.117,.219),w===0){let M=u===0?11871520:1532252;for(let b=-3;b<=3;b++){let m=b%2?M:Qr;x(m,b*.287,3.341,.482,.288,.05,1.081,0,.187),x(m,b*.287,3.179,1.011,.288,.189,.051),_(m,new Ht(.142,.142,.054,14).rotateX(pn/2),b*.287,3.103,1.011)}for(let b of[-1,1])x(fn,b*.894,2.978,.536,.049,.05,1.168,0,-.46)}for(let M of[-.394,.394])x(i,w+M,.977,.091,.112,.271,.143)}for(let w of[-2.693,-1.188,1.188,2.693])x(i,w,-.507,.469,.136,1.104,.213,0,.72);y(r(e[4],16777215,!0),1.68,4.171,.39,2.287,1.91)},!1);for(let x of[-1,1])t(f+x*1.648,S+.457,g,u%3,1.127)}for(let[u,f,S]of[[5.63,6.3,2.27],[9.841,7.24,2.56],[14.366,5.25,2.27],[19.219,6.01,2.61]]){let g=u*Gt.rise-S;o(u,g,f,"",({box:x,add:y})=>{x(h,0,-5.526,0,4.839,10.86,3.583),x(i,0,-.082,0,4.977,.169,3.751);for(let _ of[-1,1])x(13720626,0,.254,_*.986,5.081,.16,2.061,0,_*.24);y(14843979,new Ht(.123,.123,5.204,12).rotateZ(pn/2),0,.511,0);for(let _ of[-1,1])for(let v=-11;v<=11;v++){let w=new Ht(.113,.113,2.109,8).rotateX(pn/2+.24*_);y(d[(v+11)%5],w,v*.217,.325,_*.986)}x(i,.97,.444,.783,.513,1.412,.423),x(11419685,.97,1.168,.783,.663,.139,.554)},!1)}o(jo+5.618,jo*Gt.rise,0,"",({box:u,panel:f,add:S})=>{u(h,1.948,-2.889,0,3.898,13.844,7.74),u(i,1.813,3.972,0,4.641,.215,8.012),u(12145714,1.931,4.122,0,4.994,.157,8.247),f(a,-.01,2.058,0,7.651,3.869,-pn/2);for(let g=-16;g<=16;g++){let x=new Ht(.133,.133,4.956,9).rotateZ(pn/2);S(d[(g+16)%5],x,1.913,4.206,g*.247)}u(c,-.386,3.767,0,.337,.177,8.038),u(l,-.556,3.714,0,.024,.036,8.086);for(let g of[-2.437,0,2.437]){u(i,-.134,1.011,g,.302,.113,1.458);for(let x of[-1,1])u(Qr,-.049,1.988,g+x*.734,.11,1.919,.126),u(12486729,-.115,1.998,g+x*.665,.041,1.914,.022);u(Qr,-.067,2.941,g,.181,.146,1.748),u(12148025,-.112,3.047,g,.17,.065,1.659);for(let x of[-.458,.458])u(i,-.112,.857,g+x,.181,.207,.162)}for(let g of[-1,1])u(i,-.143,1.992,g*3.681,.337,4.13,.357),f(n.paint(e[g>0?5:4],16777215,!0),-.452,3.157,g*2.716,2.628,1.964,-pn/2),u(i,-.296,.266,g*2.191,.811,.216,1.762)},!1)}function s1(n){let{renderer:t,bay:e,line:i,kit:s}=n,r=new $i,o=new ln(55,1672/941,.045,140),a=e.clone(),c=new Ii(16772820,2.42);c.castShadow=!0,s.own(c.shadow),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-4.8,right:4.8,top:4,bottom:-4,near:.7,far:29}),c.shadow.bias=-41e-5,c.shadow.normalBias=.009;let l=Sy(s);return r.add(a,c,c.target,new Qi(16775934,16764053,1.69),i,l),by(n),i1(n,0),i1(n,jo),wy(n),(d,h,p)=>{let u=Math.PI,f=.095,S=null,g=0,x=!1,y=0,_=w=>["q","e","a","d","arrowleft","arrowright","arrowup","arrowdown","w","s"].includes(w);d.onpointerdown=w=>{d.setPointerCapture(w.pointerId),S=[w.clientX,w.clientY]},d.onlostpointercapture=()=>{S=null},d.onpointermove=w=>{S&&(u+=(w.clientX-S[0])*4.22/d.clientWidth,f=Me(f+(w.clientY-S[1])*1.42/d.clientHeight,-.38,.39),S=[w.clientX,w.clientY])};function v(w,M){let b=(R,N)=>Number(M.has(R))-Number(M.has(N));u+=w*1.62*(b("q","e")+b("a","d")+b("arrowleft","arrowright")),f=Me(f+w*.61*(b("s","w")+b("arrowdown","arrowup")),-.38,.39),y+=w,x&&(g+=w);let m=Me(g/8,0,1);if(m===1){p();return}let T=m*m*(3-2*m),A=jo*(h?1-T:T),C=A*Gt.rise;l.position.set(A,C,0),c.position.set(A+6.38,C+6.04,8.54),c.target.position.set(A,C,0),o.position.set(A,C+1.39,0),o.rotation.set(-f,u,0,"YXZ"),a.material.uniforms.dusk.value=0,a.material.uniforms.time.value=y,t.render(r,o)}return v(0,new Set),{key:_,get riding(){return x},ride(){x=!0},update:v,stop(){S=null}}}}var Mc=new k;function Bi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Mc.copy(t),Mc[i]=0,Mc.normalize();let l=.5*o/(o+a),d=1-Mc.angleTo(n)/c;return Math.sign(Mc[e])===1?d*l:a/(o+a)+l+l*(1-d)}var Sc=class n extends we{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,d=new k(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,S=new k,g=.5/o;for(let x=0,y=0;x<h.length;x+=3,y+=2)switch(c.fromArray(h,x),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[x+0]=d.x*Math.sign(c.x)+l.x*r,h[x+1]=d.y*Math.sign(c.y)+l.y*r,h[x+2]=d.z*Math.sign(c.z)+l.z*r,p[x+0]=l.x,p[x+1]=l.y,p[x+2]=l.z,Math.floor(x/f)){case 0:S.set(1,0,0),u[y+0]=Bi(S,l,"z","y",r,i),u[y+1]=1-Bi(S,l,"y","z",r,e);break;case 1:S.set(-1,0,0),u[y+0]=1-Bi(S,l,"z","y",r,i),u[y+1]=1-Bi(S,l,"y","z",r,e);break;case 2:S.set(0,1,0),u[y+0]=1-Bi(S,l,"x","z",r,t),u[y+1]=Bi(S,l,"z","x",r,i);break;case 3:S.set(0,-1,0),u[y+0]=1-Bi(S,l,"x","z",r,t),u[y+1]=1-Bi(S,l,"z","x",r,i);break;case 4:S.set(0,0,1),u[y+0]=1-Bi(S,l,"x","y",r,t),u[y+1]=1-Bi(S,l,"y","x",r,e);break;case 5:S.set(0,0,-1),u[y+0]=Bi(S,l,"x","y",r,t),u[y+1]=1-Bi(S,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var cd=[["card","letter",0,2.04,"The last summer"],["concert","print",0,5.05,"Three Taps"],["proof","proof",14,2.04,"The two ports"],["stamp","fountain",14,5.05,"The singing lion"]],Ty=["return","rosa","home","report","mirror","glass","message","supper","loggia"];function Ay(n,t,e){let i=["chart","door","clocks","friend"].includes(t),s=Ty.includes(t),r=["signal","roof"].includes(t);switch(n.area){case"home":return t==="loggia"?"cooking":s?["glass","mirror","supper"].includes(t)?"table":"rosa":"lane";case"wall":return e.path?r?"garden":n.cloth?"down":"linen":s?"terrace":r||t==="cloth"?n.crank===8?"slope":n.peek?"handle":"linen":"square";case"piazza":return Qn(e)?n.spoon?"back":e.path==="moon"?"parcel":"up":e.path==="car"?t==="shade"||t==="ride"||i?e.lift?t==="shade"?"switch":"board":"ring":e.lift?"ring":"off":r&&n.gate?"gate":t==="secret"?"water":t==="proof"?"prints":t==="music"?"stairs":t==="shade"||t==="ride"?e.lift?"call":"climb":i?"train":"lane";case"band":return!n.concert&&rs(n)?"lead":t==="music"?n.trio?"rig":"trio":"square";case"garden":return t==="signal"?"lens":t==="roof"?"bench":!s&&t!=="cloth"?"gate":"lane";case"shop":return t==="proof"?"press":"shopdoor";case"station":return t==="chart"?"chart":t==="clocks"?"stationClock":i?"passage":"car";case"night":return t==="clocks"?"stationClock":t==="friend"?"lina":"passage"}}function ld(n,t){return t.id==="lead"?Math.hypot(Math.max(0,Ne[0]-n.x,n.x-Ne[1]),n.z-.33):t.road||t.id==="cat"?Math.hypot(t.x-n.x,t.z-n.z):Math.hypot(t.stand-n.x,t.near-n.z)}var hd=.86;function r1(n,t,e=!1,i=null){let s=null,r=1/0,o=t.find(a=>a.primary);if(o&&(Qn(n)||o.id==="off"))return o;for(let a of t){let c=ld(n,a);if(!a.primary&&(i===a.id||e&&o))continue;let l=n.path?hd:a.road?1.65:a.primary?1.86:1.23,d=c-(a.primary?.49:0);d<r&&c<=l&&(a.visible||c<.73||a.primary)&&(s=a,r=d)}return s}function o1(n,t,e,i){let s=[];function r(c,l,d,h,p=l,u=h+1.05,f="",S=0){let g=i.find(y=>y.id===c),x=!n.room&&["lane","square","terrace","stairs"].includes(c);s.push({id:c,x:l,y:d,z:h,stand:p,near:u,view:S,road:x,label:f||g?.label||c,go:g?.go})}let o=n.path;if(o==="car"){let c=Gt.foot+Gt.travel*n.lift;r("ring",c+2.14,jn(c+2.14)+1.61,.28,c+1.8,.28,n.lift?"Ride the shadow down":"Ring the hanging bell"),n.lift?(r("board",mc+1.45,jn(mc)+1.1,.28,mc,.28,"Board the funicular"),t.loggia&&!t.spoon&&r("switch",Rs,jn(Rs)+.12,.17,Rs,.28,"Hold up the ticket")):r("off",c,jn(c)+.12,.28,c,.28,"Step off")}else if(Qn(n)){let c=Qn(n),l=c.night?"Bring back the sun":"Borrow the moon";r("back",c.from,c.bottom+.12,.18,c.from,.28,l),o!=="moon"?r("up",c.x,c.y+.12,.18,c.x,.28,o==="gold"&&Jo(t)?"Move the blue awning":l):t.spoon||r("parcel",Er-.69,c.y+.68,.62,Er,.28,"Open the parcel")}else if(o==="linen"){if(r("down",li,.23,.24,li,.28,"Climb down"),r("cat",15.23,Ui(15.23)+.64,.28,15.68,.28),!t.cloth)if(n.joined)r("linen",18.33,4.72,.35,17.77,.28,"Take the tablecloth");else{let{x:c,depth:l}=Jr(t.line);r("linen",c+1.03,vn-.17*l-.08,l,An-.79,.28,"Move the green awning")}t.trail&&r("garden",17.99,vn+.36,.25,18.1,.28,"Step into the roof garden"),r("window",11.76,3.37,.12,13.1,.28)}else if(t.area==="home")r("lane",5.98,-.04,5.61,11.46,3.8,"Laundry Lane",0),t.supper&&r("echo",-1.8,.58,.07,-.81,1.42,"Play with Lina\u2019s shadow"),r("rosa",-2.49,.48,5.51,-1.94,4.24,"Talk to Rosa",Math.PI),r("table",-.55,-.47,5.81,.24,4.65,"",Math.PI),e==="signal"&&r("sea",2.38,-.02,7.92,2.41,6.48,"Look for the flashes",Math.PI),r("cooking",-5.07,-.18,4,-3.79,3.54,e==="loggia"?"Enter the Lemon Loggia":"The kitchen",Math.PI/2);else if(t.area==="wall"){r("terrace",7.26,.27,4,2.33,3.91,"Rosa\u2019s terrace",Math.PI),r("square",22.26,1.28,4,25.05,3.45,"The piazza"),t.cloth||(t.crank!==8&&r("handle",16.71,.99,.32,16.2,1.43),r("linen",18.33,4.64,.38,15.24,3.35,"The good tablecloth"));let c=Jh(t.crank);r("slope",c.x,c.y+.24,.21,li,.87,t.crank===8?t.walkedShadow?"Climb the shadow":"Try one foot":"The edge of the shade"),t.trail&&r("garden",17.95,5.28,.24,li,.87,"The roof garden"),r("market",21,1.06,.66,20.46,1.88)}else if(t.area==="piazza")r("lane",21.66,1.27,4,19.45,3.86,"Laundry Lane"),r("stairs",43.32,1.59,4,46.93,3.65,t.concert?"The bandstand":"The footbridge"),r("gate",22.48,1.56,.24,22.48,1.54),r("water",24.26,1.56,.42,24.09,1.89),r("cafe",23.73,1.81,6.11,24.55,4.52,"The caf\xE9",Math.PI),r("prints",26.57,1.42,.2,26.58,1.16),r("poster",27.92,1.31,.29,27.85,1.19),t.mirrors===4&&(r("call",29.48,1.76,.37,29.42,1.33,n.lift?"Call the carriage":"Send the carriage up"),n.lift||r("climb",Gt.foot+.19,.18,.23,Gt.foot,.85,"Step onto the shadow")),r("train",35.93+5*n.lift,3.55+1.6*n.lift,1.65,32.39,3.61,t.visits.includes("station")?"Board the funicular":"The funicular");else if(t.area==="band")r("square",43.06,1.58,4,39.92,3.95,"The piazza"),!t.concert&&rs(t)?r("lead",50.35,1.76,.22,57.32,1.04,"Lead the band across"):t.concert?r("encore",59.53,3.63,1.53,59.52,3.17):(r("trio",47.21,3.48,.52,46.71,1.7),r("rig",48.61,2.34,.81,48.46,1.35),r("gap",51.99,1.11,.1,48.66,1.25));else if(t.area==="garden")r("lane",18,vn+.16,-.52,18,-1.09,"Climb down to the line",Math.PI),r("rooflight",11.19,vn+.91,-4.63,11.46,-3.27,"Look through the skylight"),r("bench",13.51,vn+.5,-4.81,13.39,-3.48),r("swing",14.96,vn+1.37,-5.75,15.27,-4.05),r("lens",18.33,vn+1.56,-5.11,17.89,-3.91),r("gate",20.55,vn+1.67,-5.35,20.55,-3.74);else if(t.area==="shop"){r("shopdoor",1.03,1.68,.21,1.39,1.36),r("rack",3.76,1.52,.89,3.94,2.15),r("press",7,1.49,1.29,6.59,2.59),r("ink",10.15,1.52,1.02,9.82,2.23),r("radio",11.63,1.57,1.04,11.49,2.25);for(let[c,l,d,h,p]of cd)t[l]&&r("gallery-"+c,d?13.915:.085,2.34,h,d?12.12:1.88,h,p,d?-Math.PI/2:Math.PI/2)}else{let c=t.area==="night",l=c?2:12;r("passage",l,1.4,.12,l,1.26),r("stationClock",l+(c?.72:-.72),3.24,.35,l,2.36),r("chart",7,1.02,.97,6.76,2.44),r("bell",c?9.65:4.32,1.9,.59,c?9.26:4.43,c?1.87:1.51),c?(r("lina",10.72,1.67,2.16,9.92,2.97,t.met?"Talk to Lina":"The girl in the straw hat"),r("nightcar",12.49,1.56,.27,12.41,1.6)):r("car",2.11,1.66,.29,2.06,1.51)}let a=Ay(t,e,n);for(let c of s)c.primary=c.id===a&&(e!=="free"||!!n.path);return s}var He=Math.PI,to=7748126,tn=3746855,en=13073955,zi=16761692,ki=16772553;function c1({kit:n,ground:t,wall:e,repeat:i,mural:s,flat:r}){let{model:o,map:a,paint:c,contact:l}=n,d=c(a("workshop",[298,323,365,18])),h=c(a("workshop",[996,37,222,17])),p=[[1007,72,89,137],[1124,74,83,133],[1236,75,73,131]].map(V=>c(a("workshop",V))),u=[[353138,[1056,833,105,116]],[12590096,[1198,842,109,109]],[15833107,[1349,839,92,112]],[ki,[880,807,123,144]]].map(([V,G])=>[V,c(a("workshop",G))]),f=c(a("atelier",[1545,608,166,24])),S=c(a("atelier",[518,536,304,183])),g=c(a("workshop",[377,311,192,30])),x=c(a("workshop",[249,354,146,39])),y=c(a("workshop",[235,46,211,137])),_=c(i(a("workshop",[446,454,66,31]),3,1.48)),v=c(i(a("workshop",[566,462,70,33]),2,1)),w=c(a("workshop",[151,323,44,100])),M=c(a("workshop",[591,257,161,39])),b={timber:d,walnut:h,prints:p,pots:u,paper:f,drawer:S,table:g,panel:x,screen:y,wicker:_,tin:v,towel:w,mark:M};t(-7,21,-7,14,0);let m=a("shop",[492,96,48,69]),T=e(-7,21,0,5.58,0,m).material.map;T.wrapS=T.wrapT=qn,T.repeat.set(15,3.4);let A=i(m,11,3);A.wrapS=A.wrapT=qn;for(let V of[0,14])s(A,V,0,3.5,21,5.58,V?-He/2:He/2);s(a("atelier"),7,0,7,14,5.58,He);let C=i(a("atelier",[0,0,418,793]),2.38,1);C.wrapS=qn;for(let V of[-3.5,17.5])s(C,V,0,7,7,5.58,He);s(a("shop",[1292,0,380,389]),12.15,1.712,.019,3.72,3.868),a1(n,!0),a1(n,!1);let R=c(a("shop",[145,330,48,114]));o(1.2,0,.11,"shopdoor",({add:V,box:G,bead:X,panel:rt})=>{rt(r(a("shop",[0,0,267,753])),-.015,2.135,-.091,2.37,4.27),G(to,0,.05,.055,2.3,.1,.32),G(d,0,.107,.064,2.33,.048,.35),G(R,.399,1.437,-.028,.723,2.68,.121),G(h,.79,1.601,.044,.063,3.098,.158),G(h,.043,1.426,.061,.041,2.708,.067),V(en,new Jt(.119,.029,8,24),.49,1.389,.189),X(zi,.49,1.509,.122,.064,.078,.11);for(let ft of[.56,2.317]){G(tn,.4,ft,.055,.72,.079,.048);for(let ct of[.109,.337,.64])X(en,ct,ft,.084,.019)}},!1),Ey(n,b,r(null,{color:16770987}));let N=cd.map(([V,G,X,rt])=>{let ft=a(V),ct=ft.image.width/ft.image.height,st=Math.min(2.43,2.14*ct),St=st/ct,qt=o(X,2.34,rt,"gallery-"+V,({box:zt,panel:et})=>{zt(h,.053,0,0,.105,St+.34,st+.34),zt(en,.097,0,0,.035,St+.273,st+.273),zt(ki,.11,0,0,.027,St+.24,st+.24),et(r(ft),.129,0,0,st,St,He/2)},!1);if(X)for(let zt of qt)zt.rotation.y=He;return{frame:qt,found:G}});for(let V of[2.516,13.153])l(V,.528,1.15,.762,0);for(let V of[3.106,4.494,5.699,8.301])l(V,V<5?1.016:1.382,.413,.26,0);l(3.8,.68,2.4,1.43,0),o(3.8,0,.62,"rack",V=>Py(V,b)),l(7,.997,3.83,1.852,0),o(7,0,.931,"press",V=>Iy(V,b)),l(11.09,.71,4.15,2.13,0),o(11.09,0,.62,"",V=>Cy(V,b)),l(10.14,.718,1.68,.69,1.12),o(10.14,1.12,.718,"ink",V=>{for(let G=0;G<3;G++)sf(V,u[G],(G-1)*.285+.153,0,.089,1);fd(V,u[3],-.461,0,-.041,1.04)});let O=c(a("workshop",[309,627,192,43])),F=c(a("workshop",[153,684,419,227]));return l(11.69,.738,1.76,.772,1.12),o(11.69,1.12,.738,"radio",V=>Ry(V,O,F)),V=>{for(let{frame:G,found:X}of N)for(let rt of G)rt.visible=!!V[X]}}function a1({part:n,own:t},e){let i=document.createElement("canvas"),s=e?7:5.58;i.width=1120,i.height=Math.round(s*80);let r=i.getContext("2d");r.scale(80,80);let o=r.createLinearGradient(0,0,0,s);o.addColorStop(0,e?"#1e1234a2":"#1e162599"),o.addColorStop(.387,e?"#281e394b":"#21182e12"),o.addColorStop(.723,"#2a1c320a"),o.addColorStop(1,e?"#1e123481":"#22132998"),r.fillStyle=o,r.fillRect(0,0,14,s);function a(p,u,f,S,g,x,y,_){r.save(),r.filter="blur(2px)",r.transform(1,S,f,1,p,u);let v=r.createLinearGradient(0,0,g*y,0);v.addColorStop(0,"#ffc35b09"),v.addColorStop(.28,"#ffbb3964"),v.addColorStop(1,"#ffca659f"),r.fillStyle=v;for(let w=0;w<y;w++)for(let M=0;M<_;M++)r.fillRect(w*g,M*x,g-.069,x-.078);r.restore()}if(e)a(8.636,1.496,-1.147,-.084,.736,.39,5,4),a(.288,.213,1.037,-.077,.914,.644,1,3);else{a(7.747,3.95,.012,-.876,.683,.447,4,3);let p=r.createRadialGradient(2.683,2.383,.06,2.683,2.383,1.484);p.addColorStop(0,"#ffc848b5"),p.addColorStop(1,"#f3a03f00"),r.fillStyle=p,r.fillRect(1.219,.895,2.968,2.968)}let c=t(new kn(i));c.colorSpace=sn;let l=t(new Ke({map:c,transparent:!0,depthWrite:!1})),d=new ie(14,s);e&&d.rotateX(-He/2);let h=n(d,l,7,e?.009:s/2,e?3.5:.007,1,1);h.userData.figure=e}function Ey({model:n,map:t,paint:e,sprigs:i},{walnut:s,drawer:r,pots:o},a){let c=[[952,274,91,105],[1054,257,82,105],[1145,291,60,80]].map(g=>e(t("shop",g))),l=e(t("lemon",[1190,306,191,154])),d=e(i[2],16777215,!0),h=e(i[1],16777215,!0),p=e(i[3],16777215,!0),u=e(t("lemon",[699,367,133,117])),f=e(t("shop",[689,279,51,51])),S=e(t("stone",[778,98,382,462]));n(0,0,0,"",({box:g,add:x,panel:y,turn:_,bead:v,curve:w})=>{for(let M of[2.423,13.19]){let b=M>5?1:-1;bc(_,u,[[.172,0],[.197,.046],[.299,.368],[.281,.519],[.133,.621],[.152,.697],[.097,.697],[.08,.633]],M,0,.528);for(let m of[-1,1])x(en,new Jt(.084,.014,6,14),M+m*.226,.569,.532);for(let m of[-.84,.184,1.426])y(b>0?d:p,M+Math.sin(m)*.064,.939,.569,.877,.862,m)}for(let M=0;M<10;M++)g(S,2.314,.154+M*.311,.072,.248,.305,.146);for(let[M,b,m]of[[.087,.172,.125],[.206,.063,.141],[4.426,.118,.188]])for(let T=0;T<7;T++)g(s,3.257+1.652*T,M,.038,1.652,b,m);g(en,5.736,2.694,.055,.648,.656,.11),g(ki,5.736,2.694,.109,.583,.598,.033),y(f,5.736,2.694,.13,.526,.526),g(tn,2.709,3.331,.063,.104,.629,.124),w(tn,.027,[[2.709,3.321,.103],[2.709,3.639,.399],[2.709,3.675,.561],[2.709,3.559,.583]]),x(en,new Jt(.06,.013,6,12),2.709,3.518,.582),_(tn,[[.016,0],[.083,.1],[.137,.114],[.124,.147]],2.709,2.808,.582),_(a,[[.102,.138],[.147,.459],[.094,.476]],2.709,2.808,.582),_(tn,[[.194,.445],[.201,.486],[.079,.56],[.026,.651]],2.709,2.808,.582);for(let M=0;M<5;M++){let b=M*2*He/5,m=Math.sin(b),T=Math.cos(b);w(tn,.016,[[2.709+.107*m,2.938,.582+.107*T],[2.709+.154*m,3.263,.582+.154*T]],2)}for(let M of[1,4,7,10,13])g(s,M,4.842,3.5,.224,.314,7);for(let[M,b]of c.entries()){let m=7.36+M*1.02;g(s,m,2.47,.051,.91,.826,.099),g(ki,m,2.47,.097,.811,.74,.038),y(b,m,2.47,.12,.722,.66);for(let T of[-.36,.36])v(zi,m+T,2.817,.127,.026)}for(let[M,b,m]of[[5.447,3.545,3.95],[8.942,3.212,2.54]]){g(s,M,b,.225,m,.102,.449);for(let T of[-1,1]){let A=M+T*(m/2-.243);g(tn,A,b-.2,.055,.058,.41,.087),g(tn,A,b-.205,.206,.041,.489,.046,0,.81)}}for(let[M,b,m,T]of[[4.052,.689,.223,12077346],[5.141,.708,.284,l],[5.901,.486,.293,l],[6.671,.895,.3,15700759]])if(_(T,[[.63,0],[1,.371],[.92,.702],[.48,.857],[.522,.927],[.66,.987],[.48,1],[.41,.917]].map(([A,C])=>[m*A,b*C]),M,3.596,.255),M===4.052){for(let A of[-.77,.17,1.1])y(d,M,4.439,.255,.98,.471,A);y(h,M+.04,3.74,.517,1.121,1.045,.07)}else for(let A of[-1,1])x(en,new Jt(.097,.016,6,16),M+A*m*.91,3.59+.723*b,.231);for(let M=0;M<3;M++)sf({add:x,turn:_},o[M],8.212+M*.429,3.263,.221,1.26);fd({add:x,turn:_},o[3],9.611,3.263,.23,1.088);for(let M of[10.361,11.487,13.24,13.944])g(s,M,3.61,.104,.097,3.832,.141);g(s,12.114,1.705,.155,3.72,.133,.313);for(let M of[2.427,3.489,4.551])for(let[b,m]of[[10.935,1.157],[13.592,.713]])g(en,b,M,.089,m,.051,.075);bc(_,u,[[.128,0],[.169,.024],[.214,.284],[.228,.31],[.227,.348],[.158,.348],[.142,.308]],10.792,1.771,.214);for(let M of[-.926,.018,1.186])y(d,10.781,2.349,.211,.778,.722,M);y(h,13.639,4.653,.214,1.237,1.403,.115),y(h,13.944,4.173,.536,.927,.892,-1.331),_(en,[[.21,0],[.21,.043],[.136,.061],[.042,.115],[.027,.142]],12.445,1.117,.503),w(en,.023,[[12.445,1.251,.503],[12.498,1.925,.421],[12.354,2.218,.514],[12.064,2.178,.679]]),_(en,[[.228,0],[.228,.037],[.164,.151],[.069,.229],[.044,.254],[0,.254]],12.064,1.947,.679),v(a,12.064,1.949,.679,.167,.061,.167);for(let[M,b]of[[.229,1.964],[.069,2.181],[.137,1.182]])x(zi,new Jt(M,.01,5,24).rotateX(He/2),b<1.5?12.445:12.064,b,b<1.5?.503:.679);w(tn,.009,[[12.445,1.13,.503],[12.639,1.135,.286],[12.714,1.099,.147],[12.754,.953,.139],[12.798,.607,.324],[12.736,.357,.103],[12.736,.324,.032]]);for(let M of[0,14]){let b=M?-1:1;g(to,M+b*.115,.518,3.5,.208,1.03,7),g(s,M+b*.176,1.035,3.5,.36,.094,7);for(let m=0;m<5;m++)y(r,M+b*.224,.521,.7+m*1.4,1.364,.911,b*He/2);for(let m of[.39,3.53,6.625])g(s,M+b*.068,2.933,m,.134,3.755,.123);g(s,M+b*.079,3.819,3.511,.152,.082,6.246)}for(let M of[.33,3.325,10.675,13.661])g(s,M,2.454,6.917,.099,3.99,.145);for(let M of[1.824,12.176])for(let b of[.538,1.612,2.289,3.559,4.361])g(s,M,b,6.915,2.989,.082,.158);g(to,7,.967,6.943,6.943,1.912,.112),g(s,7,1.927,6.915,7.112,.123,.17);for(let M of[4.722,7,9.278]){y(r,M,1.011,6.88,2.224,1.658,He);for(let b=0;b<5;b++)v(en,M,.359+.328*b,6.869,.138,.052,.046)}g(en,7,5.19,6.827,7.176,.055,.068);for(let M of[3.381,10.619])v(zi,M,5.19,6.827,.094)},!1)}function bc(n,t,e,i,s,r){let o=n(t,e,i,s,r),a=Math.max(...e.map(([,h])=>h)),c=e[0][1],{position:l,uv:d}=o.attributes;for(let h=0;h<d.count;h++)d.setY(h,(l.getY(h)-s-c)/(a-c))}function sf({turn:n,add:t},[e,i],s,r,o,a){bc(n,i,[[.099,0],[.129,.019],[.132,.287],[.088,.322],[.091,.397],[.114,.413],[.109,.425],[.089,.419],[.083,.373]].map(([c,l])=>[c*a,l*a]),s,r,o);for(let c of[.046,.362,.391])t(e,new Jt((c<.1?.128:.105)*a,.012*a,6,18).rotateX(He/2),s,r+c*a,o);if(t(e,new Ht(.089*a,.085*a,.016,18),s,r+.375*a,o),e!==ki){for(let c of[-.053,.079])t(16768921,new Ht(.003,.008,.109*a,5),s+c*a,r+.167*a,o+Math.sqrt(.133**2-c**2)*a);t(zi,new Jt(.098*a,.006*a,6,16).rotateX(He/2),s,r+.373*a,o),t(16772521,new Ue(.017*a,6,4),s+.064*a,r+.303*a,o+.103*a),t(16768652,new Jt(.101*a,.004*a,5,18).rotateX(He/2),s,r+.412*a,o)}}function fd(n,t,e,i,s,r){sf(n,t,e,i,s,r);for(let o=-2;o<=2;o++){let c=function(l,d,h,p,u){n.add(l,new Ht(h*r,p*r,u*r,8).translate(0,d*r,0).rotateZ(a),e,i+.324*r,s+o*.02)},a=o*.193;c(o%2?to:tn,.181,.017,.012,.356),c(en,.36,.022,.017,.081),c(o%2?7681562:3351335,.458,o%2?.034:.004,.022,.121)}}function Cy({box:n,panel:t,bead:e},{table:i,drawer:s}){n(to,0,.536,0,3.18,1.06,1.24),n(i,0,1.061,0,3.29,.118,1.29);for(let r=0;r<3;r++){let o=(r-1)*1.054;t(s,o,.539,.627,1.027,.952);for(let a=0;a<5;a++)e(en,o,.16+.191*a,.64,.072,.029,.032)}for(let r of[-1,1])t(s,1.597*r,.54,0,1.167,.943,r*He/2)}function Ry({box:n,add:t,panel:e,bead:i},s,r){for(let o of[-.425,.425]){for(let a of[-.157,.157])n(tn,o,.057,a,.153,.114,.094);t(en,new Ht(.079,.083,.052,18).rotateX(He/2),o*.813,.211,.261),i(zi,o*.813,.211,.291,.061,.061,.023)}t(s,new Sc(1.16,.698,.49,3,.107),0,.417,0),t(5450009,new Sc(1.035,.575,.065,2,.041),0,.421,.219),e(r,0,.421,.254,.983,.539);for(let o=0;o<4;o++)n(en,0,.14+.04*o,.269,.397,.017,.017);for(let o=0;o<5;o++)n(tn,0,.324+.054*o,-.243,.67,.024,.019)}function Py({box:n,panel:t,add:e,bead:i},{timber:s,walnut:r,prints:o}){for(let a of[-.694,.694]){for(let c of[-.395,.395]){let l=c<0?2.529:1.461;n(r,a,(l+.132)/2,c,.072,l-.132,.073),n(en,a,.196,c,.094,.111,.105),e(tn,new Ht(.081,.081,.069,14).rotateX(He/2),a,.083,c),i(en,a,.084,c+.037,.042,.042,.017)}n(r,a,.27,0,.072,.07,.85)}n(r,0,2.45,-.396,1.451,.083,.084),n(s,0,.156,0,1.382,.054,.781);for(let a of[-.443,0,.443]){let c=a<0?28276:a?15047972:11803669;e(8680043,new Ht(.161,.135,.241,16),a,.302,.09),e(c,new Ht(.164,.155,.045,16),a,.389,.09),e(c,new Ht(.139,.139,.009,16),a,.425,.09),e(tn,new Jt(.156,.01,5,16).rotateX(He/2),a,.422,.09);for(let l of[-1,1])i(c,a+.046*l,.342,.235,.021,.061,.009)}for(let a=0;a<3;a++){let c=(a-1)*.448;n(ki,c,1.964,-.327,.412,.833,.019),t(o[a],c,1.968,-.314,.361,.735),n(en,c,2.397,-.293,.055,.178,.044),i(tn,c,2.428,-.267,.013)}for(let a=0;a<4;a++){let c=.467+a*.268;for(let l of[-.658,.658])n(r,l,c,0,.073,.059,.802);for(let l of[-.387,.387])n(s,0,c,l,1.326,.072,.083);for(let l=-2;l<=2;l++)n(r,.252*l,c,0,.078,.043,.724);for(let l of[-.689,.689])i(zi,l,c,.435,.021);n(ki,0,c+.046,0,1.189,.018,.722),e(o[(a+2)%3],new ie(.613,1.101).rotateZ(He/2).rotateX(-He/2),0,c+.058,0)}}function Iy(n,{timber:t,walnut:e,screen:i,pots:s,paper:r,table:o,panel:a,wicker:c,tin:l,towel:d,mark:h}){let{box:p,add:u,bead:f,turn:S}=n;for(let M of[-1.301,1.301]){for(let b of[-.449,.449])p(e,M,.476,b,.127,.953,.146);p(e,M,.184,0,.102,.106,.957)}p(e,0,.179,0,2.591,.081,.941),p(o,0,.987,0,2.807,.108,1.113),p(to,0,.834,0,2.496,.206,.931);for(let M of[-.613,.613])p(a,M,.838,.458,1.187,.18,.057),f(en,M,.829,.51,.085,.042,.039);for(let[M,b,m]of[[-.776,.219,7],[.975,1.041,3]]){for(let T=0;T<m;T++)u(r,new we(.551,.054,.466).rotateY(Math.sin(T*7.91)*.042),M,b+.028+T*.054,.142);p(ki,M,b+.054*m,.142,.553,.012,.462)}p(t,-.776,.281,.392,.624,.127,.058),p(tn,-.776,.286,.422,.166,.038,.014);let g=new ie(.53,.432);for(let[M,[b,m]]of[[12,12],[100,8],[46,29],[139,24]].entries())g.attributes.uv.setXY(M,b/161,1-m/39);u(h,g.rotateX(-He/2),.975,1.216,.142),bc(S,c,[[.216,.22],[.264,.568],[.265,.613],[.222,.598],[.183,.301],[0,.301]],0,0,.107);for(let[M,b]of[[.22,.237],[.258,.546],[.268,.589]])u(12350249,new Jt(M,.013,6,24).rotateX(He/2),0,b,.107);for(let M of[-1,1])u(11760429,new Jt(.077,.018,6,16).rotateY(He/2),M*.246,.613,.107);bc(S,l,[[.168,.217],[.205,.436],[.216,.458],[.202,.476],[.19,.45]],.782,0,.115);for(let[M,b]of[[.181,.239],[.213,.455]])u(tn,new Jt(M,.01,6,24).rotateX(He/2),.782,b,.115);for(let M=-1;M<=1;M++){let b=.788+.119*M;u(ki,new Ht(.054,.054,.43,12).rotateZ(-.198*M),b,.471,.128),u(to,new Ht(.039,.039,.013,12).rotateZ(-.198*M),b+.042*M,.686,.128)}fd(n,s[3],-1.126,1.041,-.229,.795);for(let M=0;M<3;M++)sf(n,s[M],.762+M*.212,1.041,-.232,.736);let x=-.288;p(tn,-.197,1.094,.021,1.386,.109,.823),p(t,-.197,1.183,.04,1.271,.093,.812),p(ki,-.197,1.237,.04,1.175,.015,.697);for(let M of[-1,1]){let b=-.197+M*.596;p(en,b,1.185,.417,.073,.129,.079),f(tn,b,1.19,.459,.016);for(let m=0;m<3;m++)f(zi,b-M*(.073+.146*m),1.172,.45,.014)}for(let M of[-.891,.496])p(tn,M,1.177,x,.108,.275,.293),u(en,new Ht(.087,.087,.171,16).rotateZ(He/2),M,1.33,x),f(zi,M,1.33,x+.076,.039);u(tn,new Ht(.056,.056,1.421,14).rotateZ(He/2),-.197,1.328,x);let y=.54;function _(M,b,m,T,A,C,R){u(M,new we(A,C,R).translate(b,m,T).rotateX(y),-.197,1.328,x)}for(let M of[-.593,.593])_(t,M,.539,0,.089,1.056,.109);for(let M of[.062,1.037])_(t,0,M,0,1.209,.089,.109);_(tn,0,.546,0,1.133,.924,.036);for(let M of[-1,1]){let b=new ie(1.109,.886),m=b.attributes.uv;for(let T=0;T<m.count;T++){let A=m.getY(T);m.setXY(T,.444-.372*A+.503*m.getX(T),.093+.813*A)}u(i,b.rotateY(M<0?He:0).translate(0,.546,.022*M).rotateX(y),-.197,1.328,x)}for(let M of[-.569,.569]){for(let b of[.066,1.034])_(en,M,b,.061,.116,.108,.023),_(tn,M,b,.075,.027,.027,.014);for(let b of[.233,.468,.702,.864])_(zi,M+.029*Math.sign(M),b,.057,.018,.018,.011)}u(tn,new Ht(.026,.037,.695,12).rotateZ(-.61),.724,1.589,x);for(let[M,b,m]of[[.541,1.324,.082],[.72,1.591,.046]])u(en,new Ht(m,m,.116,16).rotateX(He/2),M,b,x),f(tn,M,b,x+.056,m*.653,m*.653,.033),f(zi,M,b,x+.084,m*.313,m*.313,.016);f(9185303,.921,1.874,x,.074),p(zi,-.54,1.093,.5,.489,.128,.086,0,-.46),p(12857112,-.54,1.026,.547,.494,.048,.052),p(ki,-1.101,1.05,.283,.298,.023,.566);let v=new ie(.328,.514,12,8),w=v.attributes.position;for(let M=0;M<w.count;M++){let b=w.getX(M),m=w.getY(M);w.setZ(M,.041*Math.sin(42*b+m*2)),w.setY(M,m+(.257-m)*b*.437)}v.computeVertexNormals(),u(d,v,-1.101,.801,.592);for(let M=-5;M<=5;M++){let b=.028*M;n.curve(ki,.004,[[-1.101+b,.56+.216*b,.592+.041*Math.sin(42*b-.509)],[-1.106+b,.504+.216*b,.605+.044*Math.sin(42*b-.583)]],2)}}var wc=1460036,l1=2519397,Gi=14060332,h1=16765810,f1=16768410,ud=Math.PI;function u1({model:n,map:t,paint:e,sprigs:i},s,r,o,a,c,l=!1){let d=c/2,h=e(t("stone",[675,27,355,526])),p=e(i[1],16777215,!0),u=e(t("stone",[632,632,620,620])),f=d+.147;n(s,r,o,a,({box:_,turn:v,bead:w,add:M,panel:b,curve:m})=>{if(!l){_(3222578,0,1.29,-.192,c+.17,2.58,.07);for(let T=0;T<6;T++)_(8873290,0,T*.13+.056,-.04-T*.018,c,.12,.124);for(let T=0;T<=12;T++)_(13800787,0,2.57+T*.011,-.073,c+.73-T*.048,.016,.47-T*.009)}for(let T of[-1,1]){let A=T*f;for(let C=0;C<7;C++)_(h,A,.15+C*.3,0,.29,.299,.31);for(let[C,R,N]of[[.09,.375,.18],[.21,.345,.053],[2.04,.331,.058],[2.102,.39,.08],[2.18,.438,.077],[2.25,.33,.072]])_(h,A,C,0,R,N,R),_(f1,A,C+N*.45,0,R+.009,.014,R+.009);l||_(h,A,2.42,0,.324,.296,.35),l&&(v(Gi,[[.106,0],[.109,.031],[.072,.05],[.049,.107]],A,2.281,0),w(Gi,A,2.45,0,.097)),_(f1,A,1.31,.152,.239,.239,.033),b(u,A,1.31,.17,.216,.216);for(let C of[.4,1.6])_(wc,A-T*.095,C,.038,.162,.091,.113),w(Gi,T*d,C,.018,.052,.083,.052);m(6370840,.022,[[A+T*.09,.093,.125],[A+T*.19,.94,.184],[A+T*.211,1.46,.146],[A,1.986,.206],[A-T*.376,2.195,.178]]),m(7438381,.012,[[A+T*.101,.482,.177],[A+T*.232,.917,.124],[A+T*.146,1.491,-.196],[A+T*.147,2.194,-.224]]);for(let[C,R,N,O,F,V]of[[.154,.659,.207,.473,.37,-.62],[.178,.967,.184,.552,-.12,.696],[.174,1.318,.036,.624,1.475,-.3],[.185,1.536,.199,.678,.368,-.39],[.181,1.883,.073,.846,1.372,.44],[-.074,1.971,.227,.874,-.216,-.335],[-.297,2.146,.086,.727,-.997,-.46],[.133,1.975,-.166,.946,2.887,-.142],[.118,1.317,-.164,.704,ud,.58]]){let G=new ie(O,O,8,6),X=G.attributes.position;for(let rt=0;rt<X.count;rt++){let ft=X.getX(rt)/O,ct=X.getY(rt)/O;X.setZ(rt,O*(.139-.512*ft*ft-.38*ct*ct+.053*Math.sin(ct*9+ft*6)))}G.computeVertexNormals(),M(p,G.rotateZ(T*V).rotateY(T*F),A+T*C,R,N)}}});let S=[-1,1].map(_=>n(s+_*d,r,o,a,({box:v,curve:w,bead:M})=>{let b=T=>-_*d*T,m=T=>1.67+.465*(1-Math.cos(T*ud))/2;for(let T of[0,.961]){let A=m(T);v(wc,b(T),A/2+.03,0,.052,A-.036,.073),v(Gi,b(T),A/2+.022,.038,.009,A-.04,.012),T&&M(Gi,b(T),A+.07,0,.036,.096,.036)}for(let T of[.123,.51])v(wc,b(.5),T,0,d,.049,.07);for(let T of[0,.155])w(l1,.026,Array.from({length:11},(A,C)=>[b(C/10),m(C/10)-T,0]));for(let T of[.24,.48,.72]){let A=m(T)-.15;v(wc,b(T),(.52+A)/2,0,.026,A-.52,.034);for(let C of[.55,.88+T*.13,A-.043])M(Gi,b(T),C,0,.034,.054,.037),M(h1,b(T),C+.053,0,.023)}for(let[T,A,C]of[[.01,.31,1],[.946,.31,-1],[.446,1.33,-1],[.5,1.41,1],[.952,2.32,-1]]){let R=[];for(let N=0;N<24;N++){let O=N*.33,F=.204-.0076*N;R.push([b(T+C*(.226-F*1.1*Math.cos(O))),A+F*Math.sin(O),.003])}w(wc,.017,R,23),M(Gi,...R.at(-1),.029)}for(let T of[.18,.4,.62,.816]){let A=m(T)-.076;M(Gi,b(T),A,0,.037,.069,.035)}for(let T of[.238,.719]){let A=T<.4?1:-1;w(l1,.014,[[b(T),.76,.007],[b(T+A*.124),.612,.007],[b(T+A*.235),.812,.007],[b(T+A*.106),.979,.007],[b(T),.951,.007]]),M(Gi,b(T+A*.104),.617,.019,.027)}M(Gi,b(.89),1.172,.071,.048),v(Gi,b(.89),1.172,.03,.078,.177,.044)})),g=n(s,r+1.27,o+.068,a,({box:_,bead:v})=>{_(Gi,0,0,0,.297,.032,.029),v(h1,-.101,.028,.022,.024,.043,.026)}),x,y;return(_,v)=>{y!==_&&(x=y===void 0||!v?v-1:v,y=_);let w=_?Math.min(1,Math.max(0,(v-x)*1.44)):0,M=(1-Math.cos(ud*Math.max(0,(w-.25)/.75)))*.773,b=l?M:-M;for(let[m,T]of S.entries())for(let A of T)A.rotation.y=m?-b:b;for(let m of g)m.position.x=s-d+(d-.19*Math.min(1,w*4))*Math.cos(b)+.068*Math.sin(b),m.position.z=o+.068*Math.cos(b)-(d-.19*Math.min(1,w*4))*Math.sin(b),m.rotation.y=b}}var{PI:Bn,sin:cs,cos:Ls}=Math,rf=24.28,d1=26.55,js=16037183,of=2373177,dd=2382676,Tc=12615750,p1=16768921;function af(n,t,e,i,s){let r=new un;r.absarc(0,0,t,e,i,!1),n?r.absarc(0,0,n,i,e,!0):r.lineTo(0,0),r.closePath();let o=new Un(r,{depth:s,curveSegments:i-e<1?3:24,bevelThickness:.006,bevelSize:.006,bevelSegments:1}),{position:a,uv:c}=o.attributes;for(let l=0;l<a.count;l++)c.setXY(l,.5+.32*a.getX(l)+.56*a.getZ(l),.09+.64*a.getY(l)+.16*a.getZ(l));return o}function lf({add:n,box:t,curve:e},i,s,r,o){let c=s+.111,l=s+.222;for(let d of[-1,1]){let h=c*d,p=(r-.37)/5;t(Tc,h,r/2,o/2-.102,.222-.012,r,o-.009);for(let u=0;u<5;u++)t(i,h,.28+p*(.5+u),o/2-.1,.222,p-.006,o);for(let[u,f,S,g]of[[.135,.295,.27,.054],[.282,.28,.037,.02],[r-.091,.266,.053,.024],[r-.045,.304,.06,.065],[r,.319,.034,.08]])t(i,h,u,(o+g)/2-.1,f,S,o+g)}n(Tc,af(s+.011,l-.011,0,Bn,o-.016),0,r,-.1);for(let d=0;d<13;d++){let h=d===6;n(i,af(s-(h?.03:0),l+(h?.068:0),(d+.047)*Bn/13,(d+.953)*Bn/13,o+(h?.052:0)),0,r,-.1)}for(let d of[s+.024,l-.028]){let h=[];for(let p=0;p<=20;p++)h.push([Ls(p*Bn/20)*d,r+cs(p*Bn/20)*d,o-.09]);e(p1,.016,h,40)}}function cf({add:n,curve:t},e,i,s,r,o,a,c){let l=new ie(o,a,12,10),d=l.attributes.position;for(let p=0;p<d.count;p++)d.setZ(p,.14-.49*(d.getX(p)/o)**2-.18*(d.getY(p)/a)**2);l.computeVertexNormals();let h=(p,u,f)=>[i+p*Ls(c)-u*cs(c),s+p*cs(c)+u*Ls(c),r+f];t(6702116,.025,[h(0,.1*a,-r-.08),h(-.08,.143*a,.061),h(0,.114*a,.098),h(0,-.24*a,.067)]);for(let p of[-1,1]){let u=new ie(o*.64,a*.66);n(e,u.rotateY(p*1.16).rotateZ(c),...h(p*.121,a*.121,-.048))}n(e,l.rotateZ(c),i,s,r)}function Ly({add:n,bead:t},e){let i=new ji(0,1,84,26),{position:s}=i.attributes;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=Math.hypot(o,a),l=Math.atan2(a,o),d=(S,g,x,y)=>Math.exp(-(((Math.abs(o)-S)/x)**2+((a-g)/y)**2)),h=.135+.032*Ls(21*l+cs(c*8))*Math.max(0,c*2.3-1.08),p=.224*d(0,.093,.644,.814)-.043*d(.291,.22,.133,.128),u=.096*d(0,-.04,.115,.291),f=.13*d(.174,-.279,.23,.216)+.058*d(0,-.43,.23,.146);s.setXYZ(r,.406*o,1.647+.446*a,Math.min(1,(1-c)*9)*(h+p+u+f))}i.computeVertexNormals(),n(e,i),t(9196584,.021,1.364,.231,.093,.132,.106),t(13208123,.021,1.426,.36,.092,.084,.067),t(3091244,.021,1.44,.436,.071,.068,.035),n(js,new Jt(.065,.012,7,20),.021,1.44,.455)}function Dy({model:n,map:t,paint:e,contact:i,own:s},r,o){i(rf,.35,2.2,1.76,0),n(rf,0,.1,"water",h=>{let{turn:p,add:u,box:f,panel:S}=h;lf(h,r,.54,1.76,.292),f(r,0,.88,-.047,1.16,1.76,.106),u(r,af(0,.553,0,Bn,.101),0,1.76,-.1),Ly(h,e(t("fiera",[1106,167,87,97]))),cf(h,o,-.391,2.239,.163,.701,1.138,.238),cf(h,o,.475,2.238,.158,.59,.853,-.23),p(r,[[.868,0],[.868,.084],[.81,.122],[.774,.134],[.774,.48],[.797,.501],[.806,.537],[.846,.558],[.856,.64],[.831,.67],[.734,.67],[.709,.646],[.688,.414],[0,.414]],0,0,0,Bn);for(let[x,y,_]of[[.774,.254,.508],[.853,.603,.127],[.867,.046,.092]])f(r,0,y,-.05,x*2,_,.1);for(let x=-4;x<4;x++){let y=(x+.5)*Bn/9;u(Tc,new we(.009,.352,.014).rotateY(y),.774*cs(y),.307,.774*Ls(y))}for(let[x,y]of[394,542,693].entries()){let _=(x-1)*Bn/9;u(p1,new we(.265,.265,.03).rotateY(_),.771*cs(_),.31,.771*Ls(_)),S(e(t("stamp",[y,679,135,137])),.787*cs(_),.31,.787*Ls(_),.26,.26,_)}});let a=s(new On({map:t("fiera",[1043,339,212,17]),color:6274773,emissive:472135,specular:16449535,shininess:24})),c=e(t("fiera",[1145,246,13,89]),7327742),l=s(new Ke({color:14876671}));n(rf,0,.1,"water",({add:h,curve:p,bead:u})=>{let f=new _n(.71,48,Bn,Bn),S=f.attributes.uv;for(let g=0;g<S.count;g++)S.setY(g,S.getY(g)*1.75);h(a,f.rotateX(-Bn/2),0,.608,0),p(c,.043,[[.021,1.44,.446],[.021,1.4,.488],[.021,1.235,.511],[.021,.954,.552],[.021,.607,.581]]),p(l,.008,[[.037,1.424,.486],[.034,1.406,.523],[.036,1.234,.547],[.024,.954,.589],[.03,.607,.617]]);for(let g=0;g<11;g++){let x=g*2*Bn/11;u(l,.021+cs(x)*.052,.611,Ls(x)*.048+.581,.025,.023+g%4*.009,.027)}},!1);let d=[0,1].map(()=>n(rf+.021,.615,.681,"",({add:h})=>{h(l,new Jt(1,.041,5,40).rotateX(-Bn/2))},!1)[0]);return h=>{d.forEach((p,u)=>{let f=(h*1.23+.5*u)%1;p.scale.set(.048+f*.248,.09,.038+f*.064),p.position.y=.602+.017*cs(f*Bn)})}}function Ny({model:n,map:t,paint:e,contact:i},s,r){i(d1,.225,2.6,.97,0),n(d1,0,.1,"prints",o=>{let{add:a,bead:c,box:l,curve:d,panel:h}=o;lf(o,s,.815,2.264,.26),l(s,0,.045,.139,1.779,.09,.449),l(of,0,1.156,-.044,1.644,2.224,.117),a(1455933,af(0,.831,0,Bn,.114),0,2.264,-.1);for(let p of[-1,1]){let u=.396*p,f=.077*p;h(e(t("bottega",[p>0?839:652,398,180,532])),u,1.16,.019,.785,2.15);for(let S of[-.33,.33])l(dd,u+S,1.155,.047,.093,2.15,.055);for(let S of[.148,.811,2.176]){l(dd,u,S,.048,.604,.108,.063);for(let g of[-.33,.33])c(js,u+g,S,.077,.021)}for(let[S,g]of[[.483,.511],[1.499,1.225]])for(let x of[-1,1])l(Tc,u+x*.27,S,.033,.014,g,.018),l(Tc,u,S+x*g*.5,.033,.548,.014,.018);for(let S of[.37,1.947]){l(of,p*.668,S,.088,.252,.04,.024);for(let g of[.55,.693,.765])c(js,p*g,S,.104,.015)}l(9523491,f,1.274,.092,.066,.382,.066);for(let S of[1.137,1.411])c(js,f,S,.128,.048);d(js,.024,[[f,1.148,.123],[f,1.164,.198],[f,1.383,.198],[f,1.402,.123]])}l(dd,0,2.243,.033,1.615,.061,.092);for(let p=1;p<12;p++){let u=p*Bn/12;l(p%2?of:js,.438*Ls(u),2.264+.438*cs(u),.054,.751,.022,.047,u),c(js,.601*Ls(u),2.264+.601*cs(u),.067,.021)}for(let p of[.186,.585,.766])a(p===.186?js:of,new Jt(p,.024,6,32,Bn),0,2.264,.071);c(js,0,2.28,.063,.109,.11,.055),cf(o,r,.637,3.05,.171,.675,1.024,-.252),cf(o,r,.445,3.239,.158,.638,.572,-.48)})}function m1(n){let t=n.paint(n.map("stone",[631,4,619,618])),e=n.paint(n.sprigs[1],16777215,!0);return Ny(n,t,e),Dy(n,t,e)}var Ds=1590849,Uy=2188892,eo=12416553,hf=16760136,ff=16769964,no=Math.PI;function g1({model:n,paint:t,map:e,sprigs:i},s){let r=t(i[0],16777215,!0),o=t(i[2],16777215,!0),a=t(i[1],16777215,!0),c=t(e("supper",[693,450,58,30])),l=n(-5.162,-1.6,4,"",h=>{let{curve:p,box:u,bead:f,add:S,turn:g}=h;lf(h,s,1.249,3.24,.254),u(s,0,.035,.14,2.63,.073,.39);for(let x of[-1,1]){let y=x*.574;S(eo,new Jt(.153,.026,8,28),y,1.95,.121),f(hf,y,2.1,.097,.071,.067,.067);let _=x*2.16;u(Ds,_,3.43,.061,.144,.77,.094),p(Ds,.032,[[_,3.74,.08],[_,3.96,.24],[_,3.911,.51],[_,3.79,.51]]),g(2635312,[[.026,0],[.05,.099],[.211,.262],[.217,.314],[.158,.347]],_,2.742,.502),g(16764276,[[.151,0],[.205,.471],[0,.471]],_,3.056,.502),g(2699832,[[.223,0],[.229,.06],[.157,.099],[.126,.166],[.055,.193],[.045,.237]],_,3.522,.502);for(let v=0;v<6;v++){let w=v*no/3;p(Ds,.018,[[_+.149*Math.cos(w),3.045,.502+.149*Math.sin(w)],[_+.201*Math.cos(w),3.543,.502+.201*Math.sin(w)]],2)}for(let v of[3.048,3.535,3.63])f(eo,_,v,.502,v===3.63?.154:.207,.021,v===3.63?.154:.207);u(s,x*3.23,2.302,.104,1.107,.092,.284),S(r,new ie(1.46,1.21).rotateY(-x*.43),x*2.98,4.62,.191)}f(hf,0,4.477,.288,.114,.17,.112),f(6652973,.085,4.632,.286,.121,.047,.057)});for(let h of l)h.rotation.y=no/2;let d=t(e("shutters",[151,408,91,337]));n(0,0,0,"",({add:h,box:p,panel:u,curve:f,bead:S})=>{function g(x,y,_,v,w){p(s,x,y-.046,.12,_+.21,.132,.414),p(ff,x,y+.017,.136,_+.24,.032,.437);for(let b of[-1,1]){let m=x+_*b*.34;p(s,m,y-.219,.079,.166,.223,.207),p(ff,m,y-.147,.123,.221,.064,.266);let T=_*(w?.189:.474),A=x+b*(_-T)*.5,C=w?-.32*b:0,R=y+v*.5,N=w?.113:.07;h(Uy,new we(T,v,.062).rotateY(C),A,R,N),u(d,A,R,N+.033,T-.06,v-.06,C);for(let O of[-1,1])p(Ds,A+O*(T*.5-.017),R,N+.04+O*Math.sin(-C)*T*.49,.038,v,.044),h(Ds,new we(T,.046,.042).rotateY(C),A,R+O*v*.378,N+.052),S(eo,A+b*T*.358,R+O*v*.378,N+.087+Math.abs(Math.sin(C))*T*.358,.031)}if(!w)return;let M=_*.521;p(c,x,y+.158,.273,M,.223,.271);for(let b of[.058,.248])p(eo,x,y+b,.278,M+.039,.031,.31);for(let b of[-1,0,1])h(o,new ie(.591,.55).rotateY(b*.48).rotateX(-.36),x+b*M*.355,y+.36,.39);for(let b of[-1,1])f(Ds,.027,[[x+b*M*.435,y+.49,.053],[x+b*M*.435,y+.033,.47],[x+b*M*.435,y-.16,.054]])}g(-3.269,.013,1.73,2.526,!1),g(3.831,.013,2.225,2.443,!0);for(let[x,y,_]of[[-4.42,4.253,1.74],[3.38,4.18,2.46],[5.13,3.421,1.4],[10.79,4.72,1.34],[12.72,4.56,.93],[24.6,5.36,2.067],[28.51,6.66,2.531],[43.92,5.78,2.62],[47.06,5.356,1.675]])h(a,new ie(_,_*.86).rotateY(.164).rotateZ(.11*Math.sin(x)),x,y,.28),h(r,new ie(_*.71,_*.52).rotateY(-.43),x+_*.37,y+.179,.314);for(let[x,y,_]of[[.3,11,-1.6],[15.99,12,0],[32,20,0],[47.5,3,1.6],[59.6,6.7,1.6]])for(let v=0;v<y;v++){let w=Math.min(1,y-v);p(s,x-y*.5+v+w*.5,_+.061,.024,w-.007,.122,.073)}})}function x1({model:n,paint:t,map:e,sprigs:i}){let s=t(e("pavers"),15383216),r=t(i[1],16777215,!0);n(0,0,0,"",({add:o,box:a,bead:c})=>{for(let[l,d,h]of[[.3,4.96,10.9],[7.863,5.49,4.15],[23.711,5.646,3.438],[26.857,7.166,2.774],[35.085,10.65,13.64],[52.44,6.33,20.84]]){let p=Math.ceil(h/3.25),u=h/p;for(let S=0;S<p;S++){let g=l-h*.5+u*(S+.5);for(let x of[-1,1]){a(s,g,d+.325,-2.37+x*1.21,u+.004,.117,2.562,0,x*.259);for(let y=0;y<10;y++){let _=new Ht(.05,.071,2.53,8).rotateX(no/2+x*.259);o([12011552,14247224,12078121,14579008][(S+y)%4],_,g-u*.5+y*u*.1,d+.395,-2.37+x*1.212)}}o(12605228,new Ht(.148,.148,u+.004,10).rotateZ(no/2),g,d+.711,-2.37)}let f=l-.162*h;a(15116397,f,d+.647,-1.94,.562,1.464,.5),a(ff,f,d+1.299,-1.94,.662,.11,.61);for(let S of[-1,1])a(11361073,f+S*.22,d+1.458,-1.94,.091,.322,.419);a(12475183,f,d+1.66,-1.94,.711,.171,.591),c(13792066,f,d+1.719,-1.94,.304,.095,.217),o(r,new ie(2.54,1.75).rotateY(.21),l+h*.38,d-.403,.364)}},!1)}function _1({model:n,paint:t,sprigs:e}){let i=t(e[1],16777215,!0),s=t(e[3],16777215,!0);n(59.455,1.66,2.78,"",({add:r,box:o,bead:a,curve:c,turn:l})=>{for(let d of[-1,1]){let h=2.785*d;l(Ds,[[.156,0],[.164,.105],[.126,.149],[.112,.467],[.134,.52],[.071,.617],[.053,4.054],[.082,4.181],[.16,4.242],[.17,4.334],[.108,4.42]],h,0,0);for(let[p,u]of[[.11,.159],[.482,.124],[.55,.119],[4.161,.107],[4.273,.171]])r(hf,new Jt(u,.021,7,20).rotateX(no/2),h,p,0);for(let p of[0,-2.43])c(Ds,.047,[[h,3.322,p],[h-.106*d,3.801,p],[h-.576*d,4.407,p],[h-1.159*d,4.7,p]]),c(eo,.026,[[h,4.19,p],[h-.271*d,4.524,p],[h-.398*d,4.355,p],[h-.217*d,4.24,p],[h-.157*d,4.353,p]]);r(i,new ie(1.84,2.35).rotateY(-d*.513),h,4.113,.172),r(s,new ie(1.14,1.224).rotateY(-d*.211),h-.668*d,4.525,.32);for(let p=0;p<5;p++)a(eo,h,1.058+.587*p,0,.075,.114,.075)}o(Ds,0,4.52,0,5.48,.042,.065);for(let d=0;d<11;d++){let h=(d-5)*.497,p=new Jt(.197,.018,6,18,no).rotateZ(no);r(Ds,p,h,4.516,.01),a(hf,h,4.31,.018,.031)}for(let d=-6;d<=6;d++){let h=d*.409;o(eo,h,.023,.021,.395,.044,.056),a(ff,h,.017,.051,.026,.024,.016)}})}var fi=Math.PI,hi=1593667,ta=15181901,uf=13533491,Ns=16774359,Ac=6960672,Qo=5604139,Ec=16763926,ni=16028247;function Fy({map:n,paint:t,model:e,own:i,contact:s}){let r=t(n("fiera",[1110,922,196,31])),o=t(n("fiera",[947,727,94,18])),a=i(new On({color:16764740,transparent:!0,opacity:.36,shininess:71,depthWrite:!1})),c=t(n("fiera",[1335,674,45,39])),l=t(n("fiera",[936,825,59,49])),d=t(n("fiera",[1215,834,16,18])),h=t(n("fiera",[1008,664,16,18])),p=20.946,u=.568;s(p,u,2.631,1.438,0),e(p,0,u,"market",({add:f,box:S,turn:g,curve:x,bead:y})=>{let _=new Ue(1,10,7);function v(M,b,m,T,A=.067){f(Qo,new Ue(1,7,4).scale(A,A*.376,A*.133).rotateZ(T).rotateX(-.686),M,b,m)}function w(M,b,m,T,A,C){S(Ac,M,b+.051,m,T-.026,.077,C);for(let R of[-1,1]){for(let N of[-1,1])S(r,M+R*(T/2-.05),b+A/2,m+N*(C/2-.049),.067,A,.065);for(let N=0;N<2;N++){let O=b+A*(.241+N*.483);S(r,M,O,m+R*(C/2-.019),T,A*.431,.041),f(r,new we(C-.08,A*.43,.042).rotateY(fi/2),M+R*(T/2-.021),O,m);for(let F of[T/2-.058,.058-T/2])y(Ac,M+F,O,m+R*C*.5,.013,.013,.008)}}}for(let M of[-1,1]){w(M*.446,0,-.213,.882,.356,.388),w(M*.446,.353,-.213,.882,.356,.388);let b=M>0?.426:.387;w(M*.438,0,.229,.866,b,.446),S(Ac,M*.438,b-.052,.232,.787,.04,.373);for(let m=0;m<3;m++){let T=m===2?3:4;for(let A=0;A<T;A++){let C=M*.438+.187*(A-(T-1)/2)+(m===1?.009:0),R=b+.019+(m===2?.135:m*.014)+Math.sin(4*A+m)*.011,N=[.338,.153,.254][m],O=(M<0?[16089870,16228885,16745753]:[d,15938833,12853005])[(A+m)%3];f(O,_.clone().scale(.097,M>0?.083:.097,.092),C,R,N);for(let F of[-1,1])v(C+F*.029,R+.087,N,.32*F,.041)}}}f(Ns,new Ht(.106,.106,.057,20).rotateX(fi/2),-.551,.454,.423),f(l,new _n(.096,22),-.551,.454,.454);for(let M of[-1,1]){let b=M*.526;g(o,[[.179,0],[.218,.025],[.259,.152],[.295,.176],[.26,.184],[.236,.161],[.177,.019],[0,.019]],b,.706,-.202);for(let[m,T]of[[.736,.221],[.792,.237],[.871,.282]])f(uf,new Jt(T,.014,5,24).rotateX(fi/2),b,m,-.202);for(let m=0;m<12;m++){let T=2*fi*m/12;x(10245406,.008,[[.217,.724],[.24,.811],[.279,.871]].map(([A,C])=>[b+A*Math.sin(T),C,-.202+A*Math.cos(T)]),4)}for(let m=0;m<8;m++){let T=m*fi/3,A=b+.172*Math.sin(T)*(m<6?1:.424),C=-.202+.172*Math.cos(T)*(m<6?1:.424),R=m<6?.905:1.018;if(M<0)f(m%2?h:Ec,_.clone().scale(.101,.089,.083).rotateZ(.53*m),A,R,C),v(A-.051,R+.096,C,m*.566);else{let N=_.clone(),O=N.attributes.position;for(let F=0;F<O.count;F++){let V=O.getY(F),G=.083*(1-.341*V);O.setXYZ(F,O.getX(F)*G,.091*V+.04*Math.max(0,V)**4,O.getZ(F)*G)}N.computeVertexNormals(),f(m%2?6499168:4596290,N,A,R,C),y(Qo,A,R+.123,C,.016,.024,.017)}}for(let m=0;m<6;m++)v(M*(.305+.096*m),1.086+.082*Math.sin(m),-.39,.81*m,.14)}f(c,new _n(.069,18),.52,.946,.068),g(14787348,[[0,.713],[.114,.713],[.134,.751],[.138,.946],[.121,1.041],[.047,1.107],[0,1.11]],0,0,-.154),g(a,[[0,.71],[.121,.71],[.146,.738],[.15,.956],[.14,1.043],[.054,1.127],[.054,1.273],[.072,1.275],[.072,1.304],[0,1.304]],0,0,-.154);for(let[M,b]of[[.733,.131],[1.302,.069]])f(16769418,new Jt(b,.008,5,21).rotateX(fi/2),0,M,-.154);x(Ns,.006,[[-.076,.757,-.032],[-.086,.984,-.046],[-.054,1.091,-.081]]),x(ta,.017,[[.044,1.213,-.154],[.154,1.195,-.154],[.162,1.096,-.154],[.122,1.04,-.154]]),S(Qo,0,.893,-.013,.014,.133,.012,.251);for(let M of[-1,1])v(.041*M,.929-.021*M,-.005,M*.65,.049);f(r,new Ht(.058,.041,.083,11),0,1.318,-.154);for(let M of[-1,1]){x(Qo,.012,[[M*.719,.727,-.213],[M*.916,.692,.137],[M*.966,.44,.229]]);for(let b=0;b<5;b++)v(M*(.902+.066*Math.sin(2*b)),.696-b*.061,.07+b*.044,M*(b+1)*.793,.103);y(Ec,M*.94,.367,.267,.077,.114,.077);for(let b=0;b<5;b++){let m=b*2*fi/5;f(Ns,_.clone().scale(.038,.017,.016).rotateZ(m),M*.93+.035*Math.cos(m),.619+.035*Math.sin(m),.23)}y(uf,M*.93,.619,.238,.025)}S(r,.747,.987,-.132,.033,.421,.023,-.161),S(Ac,.777,1.178,-.113,.288,.176,.034,-.047),S(hi,.777,1.178,-.091,.261,.143,.011,-.047),y(ta,.789,1.18,-.072,.054,.053,.012),S(Ns,.789,1.181,-.055,.012,.071,.009)})}function Oy({turn:n,curve:t,bead:e,add:i},s){for(let[c,l]of[[.818,0],[-.818,0],[.081,.809]]){let u=function(f,S,g){return[c+f*h-g*p,S,l+f*p+g*h]},d=Math.atan2(l,c),h=Math.cos(d),p=Math.sin(d);n(hi,[[0,.409],[.275,.409],[.278,.449],[0,.449]],c,0,l),n(uf,[[.253,.449],[.253,.468],[0,.468]],c,0,l);for(let f of[-1,1]){for(let S of[-1,1])t(hi,.017,[u(.202*f,.019,.209*S),u(.154*f,.329,.154*S),u(.137*f,.441,.133*S)]),e(ta,...u(.202*f,.019,.209*S),.027);t(hi,.011,[u(.171*f,.182,.18),u(.171*f,.173,-.18)]),t(hi,.013,[u(.171,.182,.18*f),u(-.171,.182,.18*f)]),t(hi,.021,[u(.146,.414,.157*f),u(.212,.541,.22*f),u(.258,.912,.229*f),u(.277,1.023,.127*f),u(.291,1.054,0)]),t(hi,.013,[u(.241,.458,.11*f),u(.259,.713,.14*f),u(.257,.904,.121*f),u(.262,.889,.045*f),u(.262,.843,.072*f)])}t(hi,.015,[u(.251,.447,0),u(.282,1.039,0)]),e(ta,...u(.29,1.054,0),.018)}n(hi,[[0,.309],[.071,.309],[.071,.364],[.039,.377],[.039,.669],[.141,.72],[0,.72]],0,0,0);for(let c=0;c<4;c++){let l=c*fi/2+.49;t(hi,.023,[[.316,.042],[.248,.03],[.06,.315],[.102,.569],[.294,.719]].map(([d,h])=>[d*Math.cos(l),h,d*Math.sin(l)])),e(hi,.316*Math.cos(l),.041,.316*Math.sin(l),.041)}n(hi,[[0,.714],[.47,.714],[.474,.739],[0,.739]],0,0,0),n(s,[[0,.739],[.472,.74],[.472,.78],[.462,.792],[0,.792]],0,0,0),i(ta,new Jt(.46,.008,5,48).rotateX(fi/2),0,.79,0);for(let[c,l]of[[-.294,-.096],[.279,.079]])n(Ns,[[0,.793],[.091,.798],[.11,.81],[.095,.817],[0,.802]],c,0,l),n(Ns,[[0,.808],[.044,.808],[.061,.89],[.051,.891],[.04,.823],[0,.823]],c,0,l),e(4201490,c,.881,l,.055,.008,.055),t(Ns,.009,[[c+.048,.86,l],[c+.084,.868,l],[c+.087,.838,l],[c+.054,.827,l]],7);let r=2507896,o=-.091,a=-.056;n(Ns,[[0,.793],[.086,.794],[.098,.831],[.114,.909],[.092,.967],[.082,.999],[.096,1.03],[0,1.03]],o,0,a),t(r,.014,[[o+.084,1.01,a],[o+.14,1.017,a],[o+.154,.96,a],[o+.101,.903,a]]);for(let c of[.826,1.021])i(r,new Jt(.093,.009,5,18).rotateX(fi/2),o,c,a);for(let c=0;c<8;c++){let l=c*fi/4,d=Math.cos(l),h=Math.sin(l);e(Ec,o+d*.104,.91,a+h*.104,.031,.044,.031);let p=o+.122*d,u=a+.113*h,f=1.105+.022*Math.cos(3*l);t(Qo,.006,[[o,1.028,a],[o+.061*d,1.084,a+h*.061],[p,f,u]],5);for(let S=0;S<5;S++){let g=S*fi*2/5;e(Ec,p+.029*Math.sin(g),f+.024*Math.cos(g),u,.021,.02,.013)}e(uf,p,f,u,.019)}e(Qo,o,1.082,a,.098,.056,.093);for(let c of[-1,1])e(Ec,o+c*.035,1.141,a,.035,.036,.036)}function By({add:n,curve:t,bead:e,turn:i},s){let r=s([50,22,697,483]),o=s([608,204,19,23]),a=s([153,210,43,26]),c=s([263,357,38,30]),l=s([332,355,21,28]),d=s([279,472,29,7]),h=s([384,164,18,31]),p=s([319,51,35,12]),u=s([628,94,17,16]),f=s([156,127,27,26]);function S(v,w,M,b,m=r){for(let A of[1,-1]){let C=new ie(1,1,14,b.length-1),{position:R,uv:N}=C.attributes;for(let O=0;O<b.length;O++){let[F,V,G,X]=b[O];for(let rt=0;rt<=14;rt++){let ft=O*15+rt,ct=fi*(rt/14-.5),st=(V+G)/2+A*(G-V)*.5*Math.sin(ct);R.setXYZ(ft,v+(M-st)*.00308,(461-F)*.00308,w-A*X*.00308*Math.cos(ct));let St=(V+G)/2+A*(G-V)*.5*(.14*Math.sin(ct)+.86*ct*2/fi);N.setXY(ft,St/697,1-F/483)}}C.computeVertexNormals(),n(A===1?r:m,C)}}let g=.818,x=-.818;S(g,0,115,[[124,119,121,1],[139,86,154,31],[172,80,166,43],[218,75,194,68],[273,82,194,72],[301,89,173,61],[311,110,164,38]]),S(g,-.023,115,[[76,135,145,6],[82,113,154,27],[96,92,174,42],[116,83,178,45],[123,83,189,45],[131,82,177,43],[144,83,182,41],[162,99,178,33],[176,128,164,21],[187,145,146,1]]),e(f,g+.088,1.015,-.012,.068,.081,.083);for(let v of[-1,1])t(16377284,.009,[[g+.131,.981,v*.05],[g+.159,1.039,v*.023],[g+.124,1.079,v*.042]]);e(16772025,g-.045,.974,-.152,.015),t(a,.073,[[g,.831,-.088],[g-.035,.688,-.177],[g-.185,.589,-.142]]),t(o,.047,[[g-.172,.59,-.149],[g-.247,.559,-.137]]),e(ni,g-.287,.541,-.126,.068,.039,.039);for(let v=0;v<4;v++)e(ni,g-.322,.534-v*.011,-.106-v*.014,.044,.011,.011);e(c,g-.112,.507,0,.278,.116,.19),e(c,g-.276,.407,0,.156,.151,.181),i(c,[[.169,.187],[.177,.199],[.166,.311],[.155,.458],[.089,.494]],g-.271,0,0);for(let v of[-1,1]){e(a,g-.007,.71,v*.124,.111,.131,.048);for(let w=0;w<7;w++)e(12068891,g+.097-.039*w,.55+w*.011,v*.181,.012,.041,.011);t(ni,.051,[[g-.273,.342,.098*v],[g-.258,.137,v*.108],[g-.27,.071,v*.105]]),e(d,g-.318,.049,v*.114,.118,.047,.066),e(Ac,g-.26,.024,v*.12,.046,.027,.056),e(ta,g-.37,.084,v*.114,.019,.013,.023)}S(x,0,559,[[123,542,578,22],[147,532,602,36],[165,523,615,57],[197,508,615,61],[234,489,597,71],[278,495,591,65],[308,510,599,54]]),S(x,.018,559,[[78,555,580,25],[91,537,593,36],[108,523,602,43],[116,511,603,42],[122,521,607,41],[136,516,601,39],[149,524,580,36],[159,531,563,29]]);for(let[v,w,M,b]of[[u,.199,.026,0],[hi,.142,.053,.039],[u,.137,.061,.091]])n(v,new Ht(w,w,M,25).rotateZ(.422),x-.004-b*.41,1.126+b*.914,.014);e(o,x+.035,.812,-.111,.067,.088,.062),t(o,.066,[[x+.009,.868,-.109],[x+.095,.667,-.146],[x+.193,.694,-.108]]),t(ni,.047,[[x+.184,.699,-.111],[x+.15,.854,-.065],[x+.103,.943,-.04]]),e(o,x+.191,.694,-.109,.066),e(ni,x+.109,.952,-.054,.041,.063,.039);for(let v=0;v<3;v++)e(ni,x+.127-v*.014,.975-v*.011,-.079,.015,.037,.014);for(let v of[-1,1]){t(hi,.019,[[x-.127,.53,v*.091],[x-.159,.775,v*.081],[x-.117,.916,v*.078],[x-.042,.951,v*.081]]),t(l,.105,[[x,.498,v*.088],[x+.267,.487,v*.106],[x+.297,.36,v*.111],[x+.28,.114,v*.111]]),n(8999461,new Ht(.111,.116,.039,14),x+.283,.138,v*.111),e(d,x+.335,.056,v*.111,.144,.059,.068),e(3481880,x+.335,.019,v*.111,.139,.017,.068);for(let w=0;w<3;w++)e(11826493,x+.384-w*.021,.108,v*.111,.005,.006,.032)}let y=.081,_=.809;S(y,_,305,[[95,298,311,7],[106,262,340,49],[125,235,360,63],[161,225,369,71],[175,229,367,63],[198,249,337,49]],h),e(h,y,.715,_,.204,.229,.149),t(4860702,.012,[[y+.174,.706,_+.087],[y,.68,_+.157],[y-.174,.706,_+.087]]);for(let v of[-.09,0,.09])e(9917743,y+v,.682,_+.151,.029,.017,.009);S(y,_-.047,305,[[30,296,308,9],[41,273,327,34],[59,256,333,41],[84,253,340,43],[102,267,340,41],[118,280,330,32],[136,292,317,19]],p),e(f,y+.014,1.152,_+.026,.128,.102,.093);for(let v of[-1,1])e(ni,y+.113*v,1.145,_-.014,.027,.044,.021),e(o,y+.162*v,.969,_-.011,.079,.084,.083),e(16309185,y+.126*v,1.181,_-.003,.024,.055,.037);e(p,y+.025,1.275,_-.044,.168,.079,.171),e(p,y+.002,1.259,_-.129,.158,.033,.132);for(let v of[-1,1])t(l,.099,[[y+.104*v,.496,_],[y+.135*v,.494,_-.223],[y+.13*v,.101,_-.311]]),n(8999461,new Ht(.101,.104,.044,14),y+.131*v,.137,_-.304),e(d,y+.142*v,.056,_-.36,.071,.057,.132);t(o,.075,[[y+.163,1.019,_-.041],[y+.247,.807,_-.093],[y+.149,.821,_-.224]]),e(o,y+.15,.821,_-.224,.071),t(ni,.04,[[y+.147,.825,_-.219],[y+.061,.858,_-.291]]),e(ni,y+.057,.854,_-.303,.048,.053,.044);for(let v=0;v<4;v++)e(ni,y+.043,.879-.014*v,_-.349,.042,.012,.013);i(Ns,[[0,.817],[.048,.817],[.068,.903],[.057,.906],[.048,.829],[0,.828]],y-.017,0,_-.322),e(4201490,y-.017,.898,_-.322,.055,.008,.055),t(Ns,.009,[[y+.033,.884,_-.322],[y+.071,.895,_-.322],[y+.079,.849,_-.322],[y+.035,.838,_-.322]],7),t(o,.072,[[y-.149,1.013,_],[y-.226,.943,_-.011],[y-.318,.967,_-.057]]),e(o,y-.302,.966,_-.058,.071),t(ni,.047,[[y-.301,.957,_-.053],[y-.33,1.099,_-.08]]),e(ni,y-.336,1.113,_-.081,.055,.073,.033);for(let v=0;v<4;v++){let w=v*.02,M=[y-.319-w*1.37,1.237-.013*Math.abs(v-1),_-.076];t(ni,.012,[[y-.306-w,1.151,_-.081],M],3),e(ni,...M,.012)}t(ni,.016,[[y-.298,1.118,_-.087],[y-.272,1.188,_-.091]],4)}function y1(n){Fy(n);let{paint:t,map:e,model:i,contact:s}=n,r=t(e("stone",[631,4,619,618]),16769212),o=23.813,a=6.361;s(o,a,3.123,2.179,0);let c=i(o,0,a,"cafe",l=>{Oy(l,r),By(l,d=>t(e("fiera",d)))});for(let l of c)l.userData.figure=!0,l.material.vertexColors&&(l.material=n.own(l.material.clone()))}var Hn=Math.PI,Qs=16768940,zy=15248485,io=11487524,ky=14127139,Gy=2311239;function Vi(n,t,e,i,s){let r=new ie(n,t,6,5),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)/n,l=o.getY(a)/t;o.setZ(a,e*(1-4*c*c-2*l*l))}return r.computeVertexNormals(),r.rotateX(s).rotateY(i)}function v1({model:n,paint:t,contact:e,map:i,part:s,intact:r,sprigs:o}){let a=[t(i("lemon",[701,367,133,117])),t(i("lemon",[1191,308,185,150]))],c=[2,0,3].map(u=>t(o[u],16777215,!0)),l=t(i("orchard",[297,348,61,93])),d=new Map;function h(u,f,S,g=1,x=1.86){let y=g===1,_=g===2,v=x/(y?2.08:.894),w=e(u,f,v*1.54,v*1.24,S),M,b=g;if(d.has(b)){M=[];for(let{geometry:m,material:T}of d.get(b)){let A=s(m,T,u,S,f,v,v,v);A.castShadow=A.receiveShadow=!0,A.rotation.y=u*2.276,M.push(A)}}else{M=n(u,S,f,"",({turn:m,curve:T,bead:A,add:C})=>{m(a[+_],[[.149,0],[.19,.02],[.19,.067],[.274,.18],[.292,.29],[.262,.385],[.214,.43],[.231,.47],[.233,.49],[.199,.49],[.19,.444]],0,0,0),m(_?2642834:io,[[.232,.458],[.236,.478],[.233,.498],[.185,.498],[.184,.445]],0,0,0),m(5846305,[[.195,.448],[0,.448]],0,0,0),m(_?ky:15899221,[[.236,.479],[.236,.487]],0,0,0);for(let[R,N]of[[.193,.059],[.269,.381],[.218,.426]])C(_?1398147:12148528,new Jt(R,.009,5,28).rotateX(Hn/2),0,N,0);if(y){T(l,.052,[[0,.43,0],[.035,.76,.007],[-.015,.96,.02],[.072,1.37,.02]]);for(let R=0;R<5;R++){let N=2*Hn*R/5,O=Math.sin(N),F=Math.cos(N);T(l,.027,[[0,.85+R*.043,.01],[O*.21,1.13,F*.21],[O*.44,1.46,F*.44]]),C(c[1],Vi(1.15,.94,.215,N,-.14),O*.29,1.54+.047*Math.cos(R*3),F*.29);let V=O*.548,G=F*.548,X=1.377+.09*Math.sin(7*R);A(16163593,V,X,G,.078,.109,.078),A(16762904,V,X-.109,G,.018),C(c[1],Vi(.38,.215,.075,N,-.43),O*.112,.51,F*.112)}C(c[1],Vi(1.37,.98,.216,0,-1.24),0,1.823,0)}else{for(let R=0;R<4;R++){let N=Hn*R/2+.317;C(c[g],Vi(.86,.434,.167,N,-.17),.138*Math.sin(N),.612+.035*(R%2),.138*Math.cos(N))}C(c[g],Vi(.74,.52,.15,.13,-1.19),0,.704,0)}}),d.set(b,M.map(m=>({geometry:m.geometry,material:m.material})));for(let m of M)m.scale.setScalar(v),m.rotation.y=u*2.276}r(M,u,S+x,f,v*(y?.79:.51),w)}function p(u,f,S,g,x=4){let y=t(x===3?o[3]:x===4?o[1]:bushes[x],16777215,!0),_=S<1;n(u,f,S,"",({add:v})=>{let w=_?.18:.081;v(y,Vi(g,g,w,_?0:Hn,.023),0,.5*g,0),v(y,Vi(.67*g,.83*g,w*.614,_?.24:Hn/2,-.083),.097*g,.553*g,_?.126:.036)})}return{pot:h,vine:p}}function M1({model:n,paint:t,map:e,sprigs:i},s){let r=t(e("stone",[4,632,618,618]),16112311),o=t(e("stone",[700,58,449,135])),a=t(e("stone",[0,0,626,626]),13934456),c=t(i[1],16777215,!0),l=e("cypress-near"),d=[16777215,14084568,12902111].map(u=>t(l,u,!0)),h=[[103,292,295,559],[545,212,429,630],[1060,323,377,528]].map(u=>t(e("shutters",u))),p=[16770442,16769228,16037270,16764558].map(u=>t(e("stone",[5,637,511,531]),u));n(0,0,0,"",({box:u,add:f,bead:S,panel:g,curve:x})=>{function y(_,v,w,M,b,m){let T=v-_,A=Math.ceil(T/3.8);for(let C=0;C<A;C++){let R=_+T*(C+.5)/A;u(r,R,(M+b)/2,w-m/2,T/A,M-b,m),u(o,R,M-.048,w-m/2,T/A,.104,m+.036)}}y(-5.22,5.81,-.052,4.86,-1.65,4.7),y(5.81,10,-.052,5.39,-1.65,4.7),y(10,19.45,-.052,s-.04,-.08,6.89),y(19.45,22,-.052,s-.04,-.08,5.31),y(22,25.46,-.054,5.55,-.06,4.73),y(25.46,28.28,-.054,7.07,-.06,5.34),y(28.28,42,-.054,10.53,-.06,5.36),y(42,63,-.055,6.21,-9.3,4.75);for(let[_,v,w]of[[-6,6,-1.6],[10,42,0],[46,48.98,1.6],[56.22,63,1.6]])y(_,v,7.99,w-.05,-11,8);for(let[_,v]of[[8,-1.61],[44,-.01]])u(r,_,v-5.5,3.9,4,11,8);u(r,-6.09,.8,3.97,1.85,5.14,8.12);for(let _ of[-5.22,-6.65])u(Qs,_,3.401,4.01,.342,.189,8.39),u(io,_,3.509,4.01,.416,.105,8.45);for(let _=0;_<31;_++){let v=new Ht(.153,.153,2.2,10,1,!0).rotateZ(Hn/2);f([10894117,11947561,13722673][_%3],v,-6.04,3.58,-.064+.273*_)}for(let _ of[.11,7.9]){for(let v=0;v<10;v++)u(o,-5.099,-1.368+.494*v,_,.22,.485,.303);u(Qs,-5.045,3.19,_,.39,.22,.41),S(zy,-5.05,3.51,_,.177),f(c,Vi(1.72,2.11,.29,Hn/2,0),-4.876,2.52,_)}for(let _=0;_<7;_++)f(c,Vi(1.67,1.194,.172,Hn/2,.09),-4.993,3.206+.19*Math.cos(_),1+_);for(let[_,v,w]of[[-5.22,5.8,4.89],[5.8,10,5.43],[22,25.46,5.6],[25.46,28.28,7.1],[28.28,42,10.57],[42,63,6.25]]){u(Qs,(_+v)/2,w,.041,v-_,.086,.357),u(io,(_+v)/2,w+.077,.047,v-_,.065,.36);for(let M=_+.13;M<v;M+=.279)f([12077355,14054722,12145958][Math.floor(17*M+100)%3],new Ht(.135,.139,.48,8).rotateX(Hn/2),M,w+.131,.017)}for(let[_,v,w,M]of[[25.45,7.08,5.34,2],[28.27,10.54,5.36,3]]){u(o,_-.046,v-.124,-w/2,.224,.215,w+.19),u(io,_-.1,v+.014,-w/2,.225,.087,w+.28);for(let b=0;b<M;b++){let m=-1.13-b*1.54,T=v-1.64;g(h[(b+M)%3],_-.069,T+.52,m,.8,1.14,-Hn/2),u(Qs,_-.118,T-.057,m,.266,.102,.932),u(Gy,_-.171,T+.018,m,.208,.132,.757),f(c,Vi(.912,.661,.059,-Hn/2,-.057),_-.25,T-.059,m)}x(10575411,.036,[[_-.2,v,-.45],[_-.11,v-.36,-.45],[_-.11,4.9,-.45]]);for(let b=0;b<4;b++)f(c,Vi(1.31,1.071,.108,-Hn/2,.01),_-.18,v-.342+.15*Math.sin(b),-.375-1.08*b);u(o,_+.792,v+.242,-1.723,.48,.744,.418),u(io,_+.792,v+.65,-1.723,.644,.115,.533)}for(let _=0;_<11;_++){let v=64-7.37*_,w=14.6+2.09*Math.sin(v),M=-4.91+1.26*Math.cos(2*v),b=1.91+.22*Math.sin(_),m=p[_%4],T=-8.39+.22*Math.sin(_);u(m,v,(M-.12+T)/2,w,b*2,M-.12-T,3.66),u(r,v+.7,T-.81,w,b*2+2.31,1.66,4.42),u(Qs,v+.7,T-.02,w,b*2+2.46,.115,4.49);for(let A=0;A<14;A++){let C=2*Hn*A/14,R=new ka(1);R.scale(.97,.45+.25*Math.sin(3.7*A),.821).rotateY(A+_),f([14588261,15844254,12222555,15183996][(_+A)%4],R,v+.73+3.11*Math.cos(C),-8.86+.122*Math.cos(A),w+2.25*Math.sin(C))}for(let A of[-1,1])u(a,v+A*b*.519,M+.077,w,b*1.11,.166,4,-A*.365),u(Qs,v+A*b*.519,M-.035,w-1.979,b*1.11,.121,.142,-A*.365);u(io,v,M+.504,w,.162,.129,4.07),u(Qs,v,M-.283,w,b*2+.16,.145,3.8),u(m,v+.91,M+.521,w+.61,.488,1.29,.477),u(io,v+.91,M+1.194,w+.61,.643,.133,.617);for(let A=0;A<3;A++){let C=M-1.337-A*2.055,R=_%2?3:2;if(C-.82<T)break;for(let N=0;N<R;N++){let O=v+(N-(R-1)/2)*(R===3?1.194:1.714);g(h[(N+_+A)%3],O,C,w-1.837,.944,1.434,Hn),u(Qs,O,C-.771,w-1.889,1.045,.115,.259),(N+_+A)%3===1&&f(c,Vi(1.187,.738,.091,Hn,0),O,C-.765,w-2.033)}for(let N of[-1,1])g(h[(_+A)%3],v+N*(b+.017),C,w,1.036,1.434,N*Hn/2),u(Qs,v+N*b,C-.768,w,.397,.134,1.126)}for(let A=0;A<3;A++){let C=v+b+.427*A+.49,R=M+1.53+.778*Math.sin(_+A*3),N=w-.96+.731*A,O=R-1.9-T;u(6507308,C,T+O/2,N,.132,O,.137);let F=Math.min(2.12,(R-T)*.47);for(let V of[0,Hn/2]){let G=new ie(F,F*2).rotateY(V);f(d[(_+A)%d.length],G,C,R-F,N)}}}},!1)}var so=2178112,pd=7552810,ea=13333794,Cc=16764519,Rc=Math.PI;function md({model:n},t,e,i,s){n(t,e,0,s,({box:o,add:a,bead:c})=>{o(pd,0,0,.066,.349,.467,.145),o(so,0,0,.14,.284,.395,.047);for(let l of[-1,1])for(let d of[-1,1])c(Cc,.102*l,.158*d,.162,.019);a(ea,new Ht(.111,.111,i-.107,24).rotateX(Rc/2),0,0,(i+.153)/2);for(let l=0;l<6;l++)a(10774325,new Jt(.122,.021,6,18),0,0,.187+l*.038)});let r=n(t,e,i,s,({box:o,add:a,bead:c})=>{for(let[l,d]of[[.293,.039],[.224,.015]])a(ea,new Jt(l,d,8,36));a(Cc,new Jt(.298,.01,6,36),0,0,.035);for(let l=0;l<8;l++){let d=l*Rc/4,h=Math.cos(d),p=Math.sin(d);o(ea,h*.165,p*.165,0,.301,.037,.053,d),c(Cc,h*.292,p*.292,0,.041)}c(so,0,0,0,.086),c(Cc,0,0,.068,.052),a(so,new Ht(.023,.023,.18,10).rotateX(Rc/2),.29,0,.103),a(pd,new Ht(.042,.039,.133,12).rotateX(Rc/2),.29,0,.161),c(ea,.29,0,.23,.043,.043,.02)});return o=>{for(let a of r)a.rotation.z=o}}function S1({model:n}){n(0,0,0,"",({curve:t,box:e,bead:i,add:s})=>{e(so,54.743,6.079,1.92,12.592,.078,.094);for(let r of[48.6,53.8,56.2,58.6,61])e(so,r,6.079,.957,.065,.086,1.929),s(ea,new Jt(.085,.023,6,20),r,6.018,1.92),i(Cc,r,6.017,1.92,.031);t(pd,.013,[[48.6,2.25,.318],[48.6,5.974,.319],[48.6,6.105,1.89],[53.8,6.086,1.929]]);for(let r of[42.67,51.98,62.118])e(so,r,6.146,1.7,.066,.072,3.44),i(ea,r,6.158,3.43,.084);for(let[r,o]of[[42.67,51.98],[51.98,62.118]]){let a=c=>[r+c*(o-r),6.144-2.52*c*(1-c),3.43];t(so,.017,[0,.25,.5,.75,1].map(a),24);for(let c=1;c<15;c++){let[l,d,h]=a(c/15);s([11217204,16757538,1811366][c%3],new Zn(.225,.449,3).rotateZ(Rc).scale(1,1,.147),l,d-.207,h)}}})}function b1({group:n,own:t,map:e,contact:i,touch:s},r,o,a){let c=new Xe;c.position.set(r,o,a),n.add(c),i(r,a,2.06,1.46,o);let l=e("supper",[693,450,58,30]),d=e("supper",[506,498,111,23]),h=new Map;function p(st,St=null){return h.has(st)||h.set(st,t(new _i({color:st,map:St}))),h.get(st)}let u=p(16764575,l),f=p(16772260,d),S=p(15244368),g=p(16775145),x=p(16771785),y=p(2840454),_=t(new On({color:13167615,transparent:!0,opacity:.49,depthWrite:!1,shininess:89,side:Le})),v=t(new Ke({color:16775639}));function w(st,St,qt=0,zt=0,et=0){let vt=new je(t(st),St);return vt.position.set(qt,zt,et),vt.castShadow=St!==_&&St!==v,vt.receiveShadow=!0,vt.userData.id="table",s.push(vt),c.add(vt),vt}function M(st,St,qt=0,zt=0,et=0){return w(new Fn(St.map(([vt,pt])=>new At(vt,pt)),32),st,qt,zt,et)}function b(st,St,qt){let zt=new oi(qt.map(et=>new k(...et)));return w(new ai(zt,10,St,7),st)}function m(st,St,qt,zt,et,vt){w(new Jt(St,qt,5,32),st,zt,et,vt).rotation.x=Math.PI/2}M(u,[[.09,.04],[.09,.16],[.07,.21],[.11,.32],[.06,.49],[.09,.55],[.07,.59],[.1,.62],[.08,.72],[.23,.77],[.595,.77],[.626,.79],[.626,.84],[.6,.855],[0,.855]]),m(S,.62,.009,0,.845,0);for(let st=0;st<4;st++){let St=Math.PI*(.25+st/2);b(u,.043,[[0,.16,0],[.18*Math.sin(St),.13,.18*Math.cos(St)],[.346*Math.sin(St),.04,.346*Math.cos(St)]])}let T=w(new Ht(.635,.64,.018,80),x,0,.858,0),A=e("supper",[1335,427,145,125]);A.wrapS=Ri;let C=t(new _i({map:A,side:Le})),R=new ie(1,1,192,8),{position:N,uv:O}=R.attributes;for(let st=0;st<N.count;st++){let St=O.getX(st),qt=1-O.getY(st),zt=St*Math.PI*2,et=Math.cos(zt*8),vt=.632+qt*(.092+.024*Math.cos(zt*24)+.018*et);N.setXYZ(st,vt*Math.sin(zt),.866-qt*(.346+.05*et),vt*Math.cos(zt)),O.setXY(st,St*8+.5,1-qt*(.846+.112*et))}R.computeVertexNormals();let F=w(R,C);for(let st of[-1,1]){let St=st*.891;i(r+St,a,.92,.89,o);let qt=w(new Ht(.26,.249,.068,24),f,St,.47,0);qt.scale.z=1.03,m(u,.25,.024,St,.429,0);for(let vt of[-1,1]){for(let pt of[-1,1]){let Xt=St+pt*st*.165,re=[[Xt+st*pt*.038,.014,.192*vt],[Xt,.29,.168*vt],[Xt,.478,.168*vt]];pt===1&&re.push([Xt+.047*st,.89,.204*vt],[Xt+.09*st,1.18,.22*vt]),b(u,.026,re)}b(u,.015,[[St+st*.164,.208,vt*.17],[St-st*.164,.208,vt*.17]])}for(let vt of[.806,.94,1.109]){let pt=St+st*(.17+(vt-.45)*.119);b(u,vt>1?.049:.029,[[pt,vt,-.2],[pt+.025*st,vt+.034,0],[pt,vt,.2]])}M(g,[[0,0],[.112,0],[.17,.029],[.165,.04],[.127,.022],[0,.022]],st*.403,.869),m(S,.147,.005,st*.403,.904,0);let zt=st*.255,et=st*.227;M(_,[[0,0],[.061,0],[.058,.011],[.011,.023],[.009,.112],[.057,.129],[.078,.192],[.067,.265]],zt,.869,et),m(v,.067,.005,zt,1.134,et),m(g,.055,.006,zt,.877,et),w(new Ht(.006,.008,.106,7),v,zt,.937,et)}M(x,[[.074,.869],[.106,.926],[.112,.981],[.065,1.058],[.084,1.107],[0,1.107]]);for(let st of[.908,1.066,1.093])m(y,st<1?.099:.076,.009,0,st,0);b(S,.014,[[.078,1.06,0],[.16,1.068,0],[.162,.988,0],[.097,.947,0]]);let V=e("supper",[663,215,133,101]),G=t(new Ke({map:V,alphaTest:.46,side:Le}));for(let st of[0,Math.PI/2]){let St=w(new ie(.415,.315),G,0,1.233,0);St.rotation.y=st}let X=t(new On({color:8624550,shininess:70,specular:16777215})),rt=w(new Ue(1,20,10),X,.35,.916,-.011);rt.scale.set(.055,.013,.036);let ft=w(new Jt(.04,.006,6,20),v,.35,.923,-.011);ft.rotation.x=Math.PI/2,ft.scale.x=1.31,ft.scale.y=.86;let ct=b(X,.011,[[.392,.912,-.011],[.463,.919,-.011],[.523,.923,-.011]]);return(st,St)=>{T.visible=F.visible=st,rt.visible=ft.visible=ct.visible=St}}function w1({part:n,own:t,map:e,contact:i,touch:s}){let r=t(new On({vertexColors:!0,specular:2628112,shininess:26})),o=new Map;function a(d,h=16777215,p=!1){let u=d.uuid+":"+h+":"+p;return o.has(u)||o.set(u,t(new _i({map:d,color:h,side:p?Le:mi,alphaTest:p?.46:0}))),o.get(u)}function c(d,h,p,u,f,S=!0){let g=new Map;function x(m,T,A=0,C=0,R=0){let N=T.index?T.toNonIndexed():T;if(N.translate(A,C,R),typeof m=="number"){let O=new Zt(m),F=N.attributes.position.count,V=new gn(new Float32Array(F*3),3);for(let G=0;G<F;G++)V.setXYZ(G,O.r,O.g,O.b);N.setAttribute("color",V),m=r}return g.has(m)||g.set(m,[]),g.get(m).push(N),N}function y(m,T,A,C,R,N,O,F=0,V=0){return x(m,new we(R,N,O).rotateZ(F).rotateX(V),T,A,C)}function _(m,T,A,C,R,N,O=0){return x(m,new ie(R,N).rotateY(O),T,A,C)}function v(m,T,A,C,R,N=R,O=R){return x(m,new Ue(1,12,8).scale(R,N,O),T,A,C)}function w(m,T,A,C=14){let R=new oi(A.map(N=>new k(...N)));return x(m,new ai(R,C,T,7))}function M(m,T,A,C,R,N=Math.PI*2){let O=T.map(([F,V])=>new At(F,V));return x(m,new Fn(O,32,-N/2,N),A,C,R)}f({add:x,box:y,panel:_,bead:v,curve:w,turn:M});let b=[];for(let[m,T]of g){let A=n(Kn(T),m,d,h,p,1,1);A.castShadow=S&&!m.transparent,A.receiveShadow=!m.transparent,u&&(A.userData.id=u,s.push(A)),b.push(A)}return b}function l(d,h,p,u,f,S){for(let g of d)g.material=t(g.material.clone()),g.userData.cut=g.material.alphaTest,g.userData.figure=!0;d[0].userData.whole={parts:d,cx:h,cy:p,cz:u,radius:f,shade:S}}return{model:c,paint:a,map:e,contact:i,own:t,part:n,intact:l}}function T1(n,t){let e=new Set;n.traverse(({material:i})=>{if(!i||i.map||e.has(i)||!(i.isMeshLambertMaterial||i.isMeshPhongMaterial))return;e.add(i);let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-gouache",i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.pigment={value:t},o.vertexShader=`varying vec2 strokeUV;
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
      `)}})}function A1({own:n,part:t,model:e},i){let s=77;function r(){return(s=s*16807%2147483647)/2147483647}let o=document.createElement("canvas");o.width=o.height=768;let a=o.getContext("2d");a.fillStyle="#fff";for(let d=0;d<135;d++){let h=r()*6.28,p=Math.sqrt(r())*303,u=384+p*Math.cos(h),f=384+p*Math.sin(h);for(let S=0;S<36;S++){let g=r()*6.28,x=r()*75;a.globalAlpha=.36+.57*r(),a.beginPath(),a.ellipse(u+Math.cos(g)*x,f+Math.sin(g)*x,6+r()*16,3+r()*7,g,0,6.29),a.fill()}}let c=n(new Ke({map:n(new kn(o)),transparent:!0,opacity:.43,color:2170189,depthWrite:!1})),l=n(new ie().rotateX(-Math.PI/2));for(let[d,h,p,u,f]of i){let S=t(l,c,d,h+.008,p,u,1,f);S.rotation.y=r()*.48-.24,S.userData.figure=!0}return e(0,0,0,"",({add:d})=>{for(let[h,p,u,f,S]of i){let g=h,x=u;for(let y=0;y<90;y++){y%6===0&&(g=h+f*(r()-.48),x=u+S*(r()-.5));let _=.12+.073*(y%6),v=g+_*(r()-.5)*2.5,w=x+_*(r()-.5)*1.4;if(w>7.67||w<.08||v<-5||v>62.73||v>5.94&&v<10.03||v>41.95&&v<46.09||v>48.96&&v<56.28)continue;let M=new _n(1,7).rotateX(-Math.PI/2);M.attributes.position.setY(0,-.008),M.scale(.025+.022*r(),1,.033+.028*r()).rotateZ(.19*r()).rotateY(r()*6.28),d([16453493,14551617,16724358,16750530,13041757,16759589,16773075][Math.floor(r()*7)],M,v,p+.014,w)}}},!1),d=>{c.opacity=.44-.32*d}}var Wn=Math.PI,Vy="bloom corte pavers calce lemon stone peachsky afterglow walkcat props shutters doorway details supper fiera bottega orchard cypress-near workshop porters concert bandmates parade shop wave atelier proof stamp card";async function gd(n){let t=Vy.split(" ").concat(Gh,Hh);return Object.fromEntries(await Promise.all(t.map(async e=>[e,await n(e)])))}function E1(n,t){let e=new Tr({canvas:n,antialias:!0,alpha:!1});qr(e),e.shadowMap.enabled=!0,e.shadowMap.type=ts;let i=new $i,s=new ln(45,1672/941,.08,140);i.background=new Zt(16764554),i.fog=new Ia(16768693,14,87);let r=new Ii(16772832,3.31);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-12,right:12,top:10,bottom:-10,far:80}),r.shadow.bias=-24e-5,r.shadow.normalBias=.012;let o=new Qi(12504063,16362897,1.56);i.add(r,o,r.target);let a=new Set,c=D=>(a.add(D),D);function l(D,it){let j=t[D];if(it){let[Kt,ee,te,he]=it,Yt=document.createElement("canvas");Yt.width=te,Yt.height=he,Yt.getContext("2d").drawImage(j,Kt,ee,te,he,0,0,te,he),j=Yt}let Tt=c(new Pn(j));return Tt.colorSpace=sn,Tt.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),Tt.needsUpdate=!0,Tt}function d(D,it,j,Tt,Kt,ee=i){let te=new je(c(D),c(it));return te.position.set(j,Tt,Kt),ee.add(te),te}function h(D,it={}){return c(new Ke({map:D,...it}))}function p(D,it=16777215){return c(new _i({map:D,color:it}))}let u=new Map;function f(D){return u.has(D)||u.set(D,p(null,D)),u.get(D)}let S=Vh(d,l),g=S.material.uniforms.day.value,x=l("peachsky"),y=S.material.uniforms.port.value,_=l("afterglow"),v=c(new ie),w=c(new we),M=[],b=[],m=[],T={},A=[],C=new Map,R=i;function N(D){R=new Xe,i.add(R),T[D]=R}function O(D,it,j,Tt,Kt,ee,te,he=1){let Yt=d(D,it,j,Tt,Kt,R);return Yt.scale.set(ee,te,he),Yt}let F=new Map;function V(D,it,j){let Tt=[D,it,j].join(":");if(!F.has(Tt)){let Kt=w.clone(),{position:ee,normal:te,uv:he}=Kt.attributes;for(let Yt=0;Yt<ee.count;Yt++){let le=te.getX(Yt)?ee.getZ(Yt)*j:ee.getX(Yt)*D,Ce=te.getY(Yt)?ee.getZ(Yt)*j:ee.getY(Yt)*it;he.setXY(Yt,le/1.63+.5,Ce/1.63+.5)}F.set(Tt,Kt)}return F.get(Tt)}function G(D,it,j,Tt,Kt,ee,te,he=!0){let Yt=D===ct?V(Kt,ee,te):w,le=O(Yt,typeof D=="number"?f(D):D,it,j,Tt,Kt,ee,te);return le.castShadow=he,le.receiveShadow=!0,le}function X(D,it){let j=D+":"+it;return C.has(j)||C.set(j,l(D,it)),C.get(j)}let rt=X("pavers"),ft=X("stone",[631,4,619,618]),ct=p(qt(ft,1,1));ct.color.setRGB(1.28,1.47,1.6);let st=X("calce"),St=X("stone",[629,629,623,623]);function qt(D,it,j){let Tt=c(D.clone());return Tt.wrapT=Tt.wrapS=D===rt?Ri:qn,Tt.repeat.set(it,j),Tt}function zt(D,it,j,Tt,Kt,ee=rt){let te=ee===rt?4:3,he=O(v,p(qt(ee,(it-D)/te,(Tt-j)/te)),(D+it)/2,Kt,(j+Tt)/2,it-D,Tt-j);return he.receiveShadow=!0,he.rotation.x=-Wn/2,m.push(he),he}function et(D,it,j,Tt,Kt,ee,te=0){let he=O(v,h(D),it,j+ee/2,Tt,Kt,ee);return he.rotation.y=te,M.push(he.material),he}function vt(D,it,j,Tt,Kt,ee){let te=et(D,it,j,Tt,Kt,ee);te.material.transparent=!0,te.material.alphaMap=at(256,256,he=>{for(let Yt of[!0,!1]){let le=he.createLinearGradient(0,0,Yt?256:0,Yt?0:256);le.addColorStop(0,"#000"),le.addColorStop(Yt?.052:.095,"#fff"),(Yt||j>0)&&(le.addColorStop(.94,"#fff"),le.addColorStop(1,"#000")),he.fillStyle=le,he.fillRect(0,0,256,256),he.globalCompositeOperation="multiply"}})}function pt(D,it,j,Tt,Kt=0,ee=st){let te=O(v,p(qt(ee,(it-D)/5,Tt/5)),(D+it)/2,j+Tt/2,Kt,it-D,Tt);return te.material.color.setRGB(1.24,1.02,1.12),te.receiveShadow=!0,R===T.street&&(te.userData.solid=!0),te}function Xt(){let D=document.createElement("canvas");D.width=D.height=128;let it=D.getContext("2d"),j=it.createRadialGradient(64,64,0,64,64,64);return j.addColorStop(0,"#fff"),j.addColorStop(.36,"#ffffff99"),j.addColorStop(1,"#ffffff00"),it.fillStyle=j,it.fillRect(0,0,128,128),c(new kn(D))}let re=Xt();function oe(D,it=R){let j=new gr(c(new Ys({map:re,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:bs})));return j.scale.set(D,D,1),it.add(j),j}function ce(D,it,j,Tt,Kt){let ee=d(v,h(re,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),D,Kt+.027,it,R);return ee.rotation.x=-Wn/2,ee.scale.set(j,Tt,1),ee}function Qt(D,it,j,Tt,Kt,ee="",te=!0,he=0){let Yt=he||Kt*D.image.width/D.image.height,le=O(v,h(D,{alphaTest:.45,side:Le}),it,j+Kt/2,Tt,Yt,Kt);if(te||(le.material.side=mi),M.push(le.material),ee&&(le.userData.id=ee,A.push(le)),te){let Ce=ce(it,Tt,Yt*.93,Yt*.38,j),Ie=O(v,h(D,{alphaTest:.45,side:Le,colorWrite:!1,depthWrite:!1}),it,j+Kt/2,Tt,Yt,Kt);Ie.castShadow=!0,Ie.rotation.y=Math.atan2(yn.x,yn.z),le.userData.figure=!0,le.material.transparent=!0,b.push({m:le,base:Ce,proxy:Ie,width:Yt})}return le}let ut=[[0,33,510,465],[516,0,502,504],[1026,0,510,497],[0,522,512,420],[520,520,493,493],[1026,518,510,471]].map(D=>X("lemon",D)),mt=12615980,W=2310215,K=16768936,wt=c(new Fn([[.085,0],[.08,.05],[.05,.09],[.06,.13],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]].map(([D,it])=>new At(D,it)),10));function bt(...D){let it=G(...D);return it.userData.solid=!0,it}function tt(D,it,j,Tt){let Kt=it-D,ee=D+Kt/2;bt(ct,ee,Tt+.12,j,Kt,.24,.34,!1),bt(ct,ee,Tt+.81,j,Kt,.14,.36);let te=Math.floor(Kt/.37),he=c(new Ms(wt,ct,te));for(let Yt=0;Yt<te;Yt++)he.setMatrixAt(Yt,new ve().makeTranslation(D+(Yt+.5)*Kt/te,Tt+.24,j));he.castShadow=he.receiveShadow=!0,he.userData.solid=!0,R.add(he);for(let Yt=D;Yt<it;Yt+=5.7)bt(ct,Yt,Tt+.46,j,.4,.92,.4),bt(ct,Yt,Tt+.92,j,.5,.12,.51),Y(Yt,Tt+.19,j-.15,1.08)}function _t(D,it,j,Tt){let Kt=j-it;bt(ct,D,Tt+.11,(it+j)/2,.24,.22,Kt,!1),bt(ct,D,Tt+.83,(it+j)/2,.31,.133,Kt);for(let ee=it;ee<=j;ee+=.44)O(wt,ct,D,Tt+.24,ee,1,1,1).userData.solid=!0;for(let ee of[it,j])bt(ct,D,Tt+.46,ee,.34,.92,.34),bt(ct,D,Tt+.91,ee,.42,.13,.42)}function Ft(D,it){for(let j=0;j<12;j++){let Tt=it+(j+1)*1.6/12,Kt=G(ct,D+(j+.5)/3,Tt-.8,1,1/3,1.6,14,!1);m.push(Kt),G(K,D+j/3,Tt-.04,1,.047,.07,14,!1).userData.solid=!0}}let z=X("shutters"),ne=X("doorway"),Nt=X("porters",[224,0,310,494]),P=w1({part:O,own:c,map:X,contact:ce,touch:A});P.sprigs=[[0,70,618,500],[625,0,629,617],[0,630,619,624],[625,628,629,626]].map(D=>X("bloom",D));let{pot:E,vine:Y}=v1(P,ut);function $(D,it,j,Tt,Kt,ee=!1){let te=O(v,h(null,{colorWrite:!1,depthWrite:!1,side:Le}),D,it+1,j,Kt,2);return te.userData.id=Tt,A.push(te),u1(P,D,it,j,Tt,Kt,ee)}let ot=X("supper",[45,75,314,738]);function Pt(D,it,j,Tt=.53){let Kt=et(St,D,it-Tt*.5,j,Tt,Tt);return Kt.rotation.z=Wn/4,Kt}N("street"),M1(P,vn),x1(P),g1(P,ct),O(new ie(Ne[1]-Ne[0],8).rotateX(-Wn/2),new dn({uniforms:S.material.uniforms,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 shore;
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
      }`}),(Ne[0]+Ne[1])/2,-9,4,1,1).renderOrder=-2,zt(-6,6,-6,8,-1.6),Ft(6,-1.6),zt(10,42,-6,8,0),Ft(42,0),zt(46,49,-6,8,1.6),zt(56.2,63,-6,8,1.6),tt(-6,6,7.91,-1.6),tt(10,42,7.91,0),tt(46,49,7.91,1.6),tt(56.2,63,7.91,1.6),_t(62.84,.28,7.9,1.6);for(let D of[48.86,56.34])_t(D,4.51,7.89,1.6);for(let D of[6,42]){let it=pc(D);G(ct,D+2,it+1.28,7.86,4.74,.19,.34,!1).rotation.z=Math.atan(.4);for(let j=0;j<=10;j++)G(W,D+j*.4,it+.16*j+.29,7.86,.042,.58,.042,!1)}et(ne,-5.14,-1.6,4,8,5,Wn/2).userData.solid=!0,et(z,.3,-1.6,0,11,6.49).userData.solid=!0;let Bt=X("porters",[1020,0,280,498]),dt=h(Bt,{color:1839666,transparent:!0,opacity:.63,depthWrite:!1}),xt=O(v,dt,-1.8,-.59,.015,-1.14,2.02);xt.userData.id="echo",A.push(xt);let Ut=ii(-1.49,-.08,.07),se=Qt(ot,-2.49,-1.6,5.51,1.98,"rosa"),B=b1({group:R,own:c,map:X,contact:ce,touch:A},-.55,-1.6,5.84);E(-4.42,6.77,-1.6,1,2.5),E(-4.3,6.1,-1.6,0,.94),E(3.45,1,-1.6,1,2.64),E(4.14,6.92,-1.6,0,1.06),E(3.36,7.09,-1.6,2,.87),pt(5.8,10,-1.6,7),Y(7.4,2.3,.21,2.8);for(let D of[6.5,7.5,8.5,9.5])Pt(D,pc(D)+1.27,.024,.37);pt(10,22,0,vn);for(let D of[13.84,16.18,20.63])Pt(D,1.18,.014,.35);vt(X("bottega",[0,82,465,859]),11.74,2.72,.017,2.42,2.59),Y(10.2,3.47,.214,2.03),Y(14.34,4.1,.24,1.52,3),E(10.75,6.77,0,1,2.13),E(11.55,6.86,0,0,.83),y1(P);let J=md(P,16.71,1.047,.398,"handle"),Q=Qt(X("props",[42,17,742,455]),18.2,3.9,.26,1.26,"linen",!1);G(W,19.15,vn,.08,4.62,.06,.1,!1);for(let D of[16.91,21.39])G(mt,D,vn,.08,.12,.13,.15,!1);let yt=X("props",[1200,510,270,328]),kt=Array.from({length:4},(D,it)=>X("walkcat",[Math.floor(it*443.5),444,443,443])),H=Qt(yt,15.23,Ui(15.23),.22,.63,"cat",!1);H.material.side=Le;function Et(D,it,j,Tt,Kt){let ee=[];for(let le=0;le<Tt;le++){let Ce=D+j*(le+.5)/Tt,Ie=le%2?K:Kt,an=G(Ie,Ce,it,0,j/Tt+.003,.036,1,!1);an.rotation.x=Math.atan(.17);let Fe=G(Ie,Ce,it,0,j/Tt+.003,.18,.042,!1),Cn=O(c(new Ht(.5,.5,1,20)),f(Ie),Ce,it,0,j/Tt,.25,.037);Cn.rotation.x=Wn/2,Cn.scale.set(j/Tt,.04,.239),ee.push({top:an,edge:Fe,hem:Cn})}let te=16298052,he=P.model(D,it,0,"",({box:le,curve:Ce,bead:Ie,add:an})=>{for(let Fe of[.042,j-.042]){le(W,Fe,-.233,.048,.062,.55,.07);let Cn=new Ht(.022,.022,1.014,8).rotateX(Wn/2+Math.atan(.17));an(W,Cn,Fe,-.119,.499),Ce(W,.021,[[Fe,-.475,.063],[Fe,-.439,.231],[Fe,-.231,.55],[Fe,-.195,.854],[Fe,-.194,.98]]),Ce(mt,.015,[[Fe,-.371,.326],[Fe,-.185,.253],[Fe,-.182,.136],[Fe,-.282,.12],[Fe,-.269,.193]]),Ie(te,Fe,-.453,.075,.043)}an(mt,new Ht(.052,.052,j+.139,12).rotateZ(Wn/2),j/2,.018,.086)},!1),Yt=P.model(D,it,0,"",({add:le,bead:Ce,curve:Ie})=>{le(W,new Ht(.032,.032,j+.089,14).rotateZ(Wn/2),j/2,0,0);for(let an of[-.065,j+.065])Ce(te,an,0,0,.054,.052,.052);for(let an=0;an<Tt;an++){let Fe=[];for(let Cn=0;Cn<10;Cn++){let ri=Cn*Wn/9;Fe.push([(an+.5-.5*Math.cos(ri))*j/Tt,-.16-.119*Math.sin(ri),.021])}Ie(16765317,.01,Fe,12)}},!1);return(le,Ce=0,Ie=Gt.rise)=>{let an=it+Ce*Ie;for(let[Fe,{top:Cn,edge:ri,hem:Os}]of ee.entries())Cn.position.x=ri.position.x=Os.position.x=D+j*(Fe+.5)/Tt+Ce,Cn.scale.z=le*Math.hypot(1,.17),Cn.position.z=le/2,Cn.position.y=an-.085*le,ri.position.z=le,ri.position.y=an-.17*le-.09,Os.position.z=le,Os.position.y=ri.position.y-.07;for(let Fe of he)Fe.position.set(D+Ce,an,0),Fe.scale.z=le;for(let Fe of Yt)Fe.position.set(D+Ce,an-.17*le,le)}}function at(D,it,j){let Tt=document.createElement("canvas");Tt.width=D,Tt.height=it;let Kt=Tt.getContext("2d");return Kt.fillStyle="#fff",j(Kt),c(new kn(Tt))}function Ct(D){return at(60*D,60,it=>{it.fillRect(0,0,60*D,35);for(let j=0;j<D;j++)it.beginPath(),it.ellipse(60*j+30,34,30,26,0,0,Wn),it.fill()})}let Lt=at(720,388,D=>{D.fillRect(0,0,720,388);for(let[it,j]of[[14,54],[76,54],[148,121],[283,121],[418,121],[553,121],[688,23]])D.globalCompositeOperation="destination-out",D.beginPath(),D.roundRect(it,44,j,172,[12,12,4,4]),D.fill(),D.globalCompositeOperation="source-over",D.fillRect(it,94,j,7),j>100&&D.fillRect(it+j/2-3,44,6,172)}),gt=D=>h(D,{color:2693445,transparent:!0,opacity:.58,depthWrite:!1});function Ot(D,it=null,j=0){let Tt=c(new ie),Kt=O(Tt,gt(it),0,0,.04,1,1),ee=j?O(v,gt(Ct(j)),0,0,.04,1,ed):null;return Kt.userData.solid=!0,ee&&(ee.userData.solid=!0),Kt.frustumCulled=!1,Kt.userData.id=D,A.push(Kt),(te,he,Yt,le,Ce,Ie,an=!0)=>{if(Kt.visible=an,ee){ee.visible=an;let Cn=Ce>0?te:Yt;ee.position.set(Cn+Ce/2,Math.min(he,le)-ed/2,.04),ee.scale.x=Math.abs(Ce)}let Fe=Tt.attributes.position;Fe.setXYZ(0,te,he,0),Fe.setXYZ(1,Yt,le,0),Fe.setXYZ(2,te+Ce,he-Ie,0),Fe.setXYZ(3,Yt+Ce,le-Ie,0),Fe.needsUpdate=!0,Tt.computeBoundingSphere()}}let Wt=Et(An,Ui(An),1.97,7,14628129),de=Et(Zr,vn,2.06,7,1144420),_e=Ot("slope",null,7),mn=Ot("linen",null,7),nn=ii(An,Ui(An),.1),We=ii(0,0,.11),Si=at(128,128,D=>{let it=D.createRadialGradient(64,64,5,64,64,64);it.addColorStop(0,"#fff8ba"),it.addColorStop(1,"#ffcf4900"),D.fillStyle=it,D.fillRect(0,0,128,128),D.translate(64,64),D.rotate(Wn/4),D.fillStyle="#8b400d",D.fillRect(-14,-14,28,28),D.fillStyle="#fffad5",D.fillRect(-10,-10,20,20)});for(let D of[nn,We])D.material.map=Si,D.material.blending=Xs,D.material.depthTest=!1,D.renderOrder=10,D.material.color.set(16777215);let Be=ii(0,0,0);function ii(D,it,j){let Tt=new gr(c(new Ys({map:re,color:16770183,blending:bs,transparent:!0,depthWrite:!1})));return R.add(Tt),Tt.position.set(D,it,j),Tt.scale.setScalar(.65),Tt}let ia=Ot("climb",Lt),ro=nf(P,"train",0,0,Gt.depth-.65),oo=Math.atan(Gt.rise);Q0(P);let bi=[],Lr=Ar.map((D,it)=>{let j=it===2?1.82:1.46,Tt=D.x-(D.night?j:0),Kt=Et(Tt,D.y,j,6,[1476473,13582373,2185601][it]),ee;if(it===2){let he=Tt+j/2;for(let Yt of[0,.081])G(Yt?mt:W,he,D.y+.168+Yt,.134,4.51*Math.hypot(1,Gt.rise),Yt?.036:.11,.092,!1).rotation.z=oo;for(let Yt of[-2.27,2.27])G(mt,he+Yt,D.y+.185+Yt*Gt.rise,.134,.16,.24,.18,!1);ee=G(mt,he,D.y+.1,.19,.18,.37,.18,!1)}Pt(D.from,D.bottom,.062,.54),bi.push(ii(D.from,D.bottom,.14));let te=Ot("canvas"+it,null,6);return(he,Yt)=>{let le=it===2?Yt:0;Kt(D.depth,le);let Ce=sd(D,he,le),Ie=D.y+le*Gt.rise;ee&&ee.position.set(Tt+j/2+le,Ie+.1,.19),he?te(Tt+le+j,Ie,Tt+j+Ce.x-D.x,Ce.y,-j,0):te(Tt+Ce.x-D.x,Ce.y,Tt+le,Ie,j,0)}}),er=Ar.at(-1).y,ls=new Xe;R.add(ls);let wi=f(12461090);function Ti(D,it,j,Tt,Kt,ee,te,he){let Yt=d(D,it,j,Tt,Kt,ls);return Yt.scale.set(ee,te,he),Yt.userData.id="parcel",Yt.receiveShadow=!0,A.push(Yt),Yt}Ti(w,f(14656092),0,0,0,.87,.36,.52),Ti(w,f(16767635),0,.14,0,.89,.098,.54),Ti(w,wi,0,0,0,.076,.39,.55),Ti(w,wi,0,.01,0,.9,.069,.56);let nr=c(new Jt(.12,.024,7,24));for(let D of[1,-1])Ti(nr,wi,.125*D,.267,0,1.11,.55,1).rotation.z=D*.36,Ti(w,wi,.134*D,.21,D*.052,.28,.018,.068).rotation.y=-.42;Ti(c(new Ue(.056,10,8)),wi,0,.235,0,1,1,1),ls.rotation.x=-Math.atan(.17);let Us=ii(Er-.69,er+.26,.64),Fs=Qt(Nt,29.55,.57,.31,1.19,"call",!1),Ai=Qt(Nt,0,0,.28,.79,"ring",!1);Ai.userData.solid=!0,Fs.userData.solid=!0,pt(22,25.46,0,5.56),pt(25.46,28.28,0,7.08),pt(28.28,42,0,10.54);for(let[D,it,j]of[[22,25.46,5.56],[25.46,28.28,7.08],[28.28,42,10.54]])G(ct,(D+it)/2,j,.018,it-D+.084,.12,.23,!1);Y(25.65,5.51,.23,1.85,3),Y(29.17,7.49,.24,1.94,4),Y(37.83,7.07,.12,2.32,4),Y(40.3,7.56,.29,1.92,3),pt(42,63,0,6.22);let ir=m1(P),sa=$(22.48,0,.24,"gate",1.12);E(22.23,6.58,0,1,2.55),E(25.29,.64,0,2,.88),E(28.69,.47,0,0,.94),Qt(X("concert"),27.95,.74,.12,1.05,"poster",!1);for(let D of[23.4,27.2,30.02,35.85,41.73])D!==35.85&&Y(D,D<29.5?4.21:5.07,.2,1.89,D===27.2?3:4),D>29.5&&E(D,6.8,0,1,D===35.85?2.47:1.63);for(let D of[30.55,41.16])Pt(D,4.02,.022,.38);$(40.05,jn(38.6),.23,"board",1.44),G(ct,40.27,jn(38.6)-.11,.42,3.46,.22,1,!1);let I=[8,738,1458].map(D=>X("details",[D,30,706,214])).map((D,it)=>{let j=Ne[0]+it*2.4,Tt=1.92,Kt=Qt(D,j+yn.x*Tt+1.2,3,Tt,.82,"rig",!1,2.48),ee=at(672,190,Yt=>{Yt.drawImage(D.image,28,18,644,193,0,0,672,190),Yt.globalCompositeOperation="source-in",Yt.fillRect(0,0,672,190),Yt.globalCompositeOperation="source-over",Yt.fillRect(0,0,672,22)}),te=Ot("rig",ee);Kt.material.side=Le;let he=[.019,2.381].map(Yt=>G(W,j+yn.x*Tt+Yt,5,Tt,.019,3,.019,!1));return Yt=>{let le=1.6-.218*Yt;Kt.position.y=le+yn.y*Tt-.34;for(let Ce of he)Ce.scale.y=6.03-(Kt.position.y+.33),Ce.position.y=6.03-Ce.scale.y/2;te(j,le,j+2.4,le,0,.72)}});pt(49,56.2,-9,9);for(let[D,it]of[[49,1],[56.2,-1]]){let j=O(v,p(qt(ft,2.1,3),15577992),D,-3.7,4,8,10.6);j.rotation.y=it*Wn/2,j.receiveShadow=!0;let Tt=O(v,ct,D+it*.007,1.49,4,8,.22);Tt.rotation.y=it*Wn/2}let q=md(P,48.6,2.25,.475,"rig");S1(P);let lt=[0,1,2].map(D=>{let it=X("bandmates",[D*716,0,716,732]),j=Qt(it,46+D,1.6,.45,1.72,"trio"),Tt=[X("parade",[512*D,5,512,470]),X("parade",[512*D,523,512,489])];return{m:j,idle:it,strides:Tt}});for(let D of[45.78,48.41,56.6,61.74])Y(D,4.4,.51,1.85),E(D,6.77,1.6,0,1.41);_1(P),et(z,59.6,1.6,.024,6.7,4.62),G(p(qt(ft,1.78,.86),15248242),59.45,1.625,1.42,5.98,.061,2.8,!1),G(mt,59.45,1.62,2.845,5.99,.064,.05,!1);for(let D of[56.67,62.24]){for(let it of[.35,2.78]){G(W,D,4.055,it,.093,4.862,.093);for(let j of[1.82,2.05,5.911,6.343])G(mt,D,j,it,.15,.098,.15,!1);for(let j of[-1,1])G(W,D+.224*j,6.093,it,.047,.686,.055,!1).rotation.z=j*.8}E(D,2.16,1.66,2,.89)}G(W,59.45,6.41,1.58,6.33,.16,3.29,!1),G(mt,59.45,6.5,1.58,6.39,.066,3.32,!1);for(let[D,it]of[[-1.56,1],[1.56,-1]])G(p(qt(rt,1.88,1.4),15175783),59.45+D,6.9,1.57,3.35,.13,3.19,!1).rotation.z=.245*it;for(let D=0;D<17;D++){let it=56.46+.374*D,j=O(c(new Ue(.041,8,6)),h(null,{color:16774067}),it,6.251-.177*Math.sin(Wn*D/16),3.11,1,1);G(W,it,j.position.y,j.position.z-.055,.38,.013,.013,!1).rotation.z=-.093*Math.cos(Wn*D/16)}let L=A1(P,[[-3.14,-1.6,1.52,3.99,2.67],[-3,-1.6,6.52,3.55,2.3],[2.28,-1.6,6.53,5.2,2.65],[2.59,-1.6,1.25,3.77,2.12],[12.58,0,6.25,4.65,3.29],[16.51,0,6.62,4.13,2.44],[21.76,0,6.02,6.1,3.52],[22.52,0,1.03,5.22,1.85],[26.53,0,1.43,4.32,2.7],[29.21,0,6.17,5.74,2.85],[35.7,0,6.5,5.67,2.68],[40.05,0,6.53,3.76,2.52],[47.5,1.6,6.5,2.77,2.46],[59.45,1.6,6.37,6.23,2.88]]);N("roof"),n1({kit:P,ground:zt,plaster:ct,mural:et,tile:St,roof:vn});let U=$(20.55,vn,-5.4,"gate",1.87,!0);N("shop");let Z=c1({kit:P,ground:zt,wall:pt,repeat:qt,mural:et,flat:h}),nt=e1({kit:P,zone:N,ground:zt,pietra:ft,plaster:ct,flat:h,block:G,silhouette:at,sprite:Qt,girl:Bt,bushes:ut,pot:E});R=i;let ht=$0(i,n,s,m,c),Rt=Wh(X),Mt=O(v,h(null,{alphaTest:.47,side:Le}),0,0,0,1,1),Vt=O(v,h(null,{alphaTest:.47,side:Le,colorWrite:!1,depthWrite:!1}),0,0,0,1,1);Vt.castShadow=!0,M.push(Mt.material);let It=ce(0,0,.66,.33,0),Dt=[-1,1].map(()=>ce(0,0,.425,.231,0)),ae=oe(.21),be=Array.from({length:64},(D,it)=>{let j=O(c(new Ue(1,6,4)),f([14683477,16728691,16761911,15732838][it%4]),0,0,0,.027,.008,.039);return j.userData.phase=it*.193%1,j});T1(i,qt(st,1,1));let Se=new Vr,me=new k;function De(D,it,j,Tt){return Tt.startsWith("gallery-")&&(s.position.x-D)*Math.sign(7-D)<.25?{visible:!1}:(me.set(D,it,j).project(s),Tt!=="player"&&ht.cleared({point:new k(D,it,j)},me.x,me.y)?{visible:!1}:{x:(me.x+1)*50,y:(1-me.y)*50,visible:me.z>=-1&&me.z<=1})}function $t(D,it){Se.setFromCamera({x:D,y:it},s);let j=Se.intersectObjects([...A,...m],!1);for(let Tt of j){let Kt=Tt.object;if(!(!Kt.visible||!Kt.parent.visible||Kt.parent.parent?.visible===!1)&&!(Kt.userData.id&&ht.cleared(Tt,D,it)))return Kt.userData.id||{x:Tt.point.x,z:Tt.point.z}}}let En=new Zt(9740250),ye=new Zt(16777215),Sn=new Zt,si=new Zt(16767412),hs=new Zt(2570089),sr=new Zt(12702207),ke=new Zt(16772832),on=new Zt(11585020),fs=new Zt(16758141),Ve=new Zt(15256063),us=new Zt(16767431);function rr(D,it,j,Tt,Kt){qr(e);let ee=$r(D),te=Tt,he=!D.room&&!D.path&&(D.x>6&&D.x<10||D.x>42&&D.x<46)?.127:0,Yt=D.room==="night"?1:D.dusk,le=dc(D),Ce=!D.room||D.room==="garden",Ie=D.camera;s.position.set(Ie.x,Ie.y,Ie.z),s.rotation.set(-Ie.pitch,Ie.yaw,0,"YXZ");let an=(Ie.x-D.x)*Math.sin(Ie.yaw)+(Ie.z-D.z)*Math.cos(Ie.yaw),Cn=1-.34*(j.embroidery?0:Me((4-an)/3,0,1));s.zoom!==Cn&&(s.zoom=Cn,s.updateProjectionMatrix()),s.updateMatrixWorld(),ht.frame(D.x,ee,D.z,D.room!=="shop"&&!j.embroidery&&!["awning","rig","line","crank"].includes(Kt)),S.material.uniforms.day.value=it.supper?x:g,S.material.uniforms.port.value=it.supper?_:y,S.material.uniforms.late.value=Number(it.supper),S.material.uniforms.time.value=te,S.material.uniforms.dusk.value=Yt,r.target.position.set(D.x,ee,D.z),r.position.set(D.x+yn.x*(Cr(D)?-11:11),ee+yn.y*11,D.z+yn.z*11),i.fog.color.lerpColors(si,hs,Yt),r.color.lerpColors(it.supper?fs:ke,on,Yt),o.color.lerpColors(it.supper?Ve:sr,En,Yt),o.intensity=1.56-.31*Yt,r.intensity=3.31-2.15*Yt,Sn.lerpColors(it.supper?us:ye,En,Yt);for(let ge of M)ge.color.copy(Sn);T.street.visible=Ce,T.roof.visible=Ce,T.shop.visible=D.room==="shop",S.visible=!T.shop.visible,i.background.setHex(T.shop.visible?1453612:16764554),T.shop.visible&&Z(it),T.night.visible=D.room==="night",T.day.visible=D.room==="station",T.station.visible=T.night.visible||T.day.visible;let ri=Math.sin(Ie.yaw),Os=Math.cos(Ie.yaw);for(let ge of nt)ge(it);if(Ce){L(Yt),U(it.gate,te),sa(it.gate,te),ir(te),xt.visible=Ut.visible=it.supper,Ut.material.opacity=(j.chime||0)*.96+.12+.1*Math.cos(3*te),Ut.scale.setScalar(.53+(j.chime||0)*.56),B(it.laid,it.placed),se.scale.x=Math.abs(se.scale.x)*((D.x-se.position.x)*Os-(D.z-se.position.z)*ri>0?-1:1);let ge=Xh(j.crank),cn=Jh(j.crank);Wt(ge);let Ze=Jr(j.line);if(de(Ze.depth,Ze.x-Zr,0),Cr(D)?(_e(An+1.97,Ui(An),2*An-cn.x+1.97,cn.y,-1.97,0),mn(Ze.x+2.06,vn,2*Ze.x-Ze.end.x+2.06,Ze.end.y,-2.06,0)):(_e(cn.x,cn.y,An,Ui(An),1.97,0),mn(Ze.end.x,Ze.end.y,Ze.x,vn,2.06,0)),nn.visible=Kt==="line",We.visible=nn.visible&&!Ze.joined,nn.material.opacity=We.material.opacity=.86+.14*Math.sin(5*te),nn.scale.setScalar(Ze.joined?.85:.62),We.scale.setScalar(.62),We.position.set(Ze.end.x,Ze.end.y,.14),J(-j.crank*1.52),q(j.levels[0]*.61-j.levels[1]*.34+j.levels[2]*.26),Q.visible=!it.cloth||j.flight<1,Q.visible){let Rn=it.cloth?j.flight:0;Q.position.set(18.33+(D.x-18.33)*Rn,4.58+(ee-4.44)*Rn+Math.sin(Rn*Wn)*.49,.32),Q.scale.setScalar(1),Q.scale.x=2.06*(1-Rn*.94),Q.scale.y=1.26*(1-Rn*.94),Q.rotation.z=.034*Math.sin(te*1.6)+Rn}let or=Kt==="pet";D.stroke=1;let ds=j.cat<1&&te>0,ar=ds?15.23-(15.23-cn.x-.14)*(1-j.cat):15.23;H.material.map=ds?kt[Math.floor(j.cat*12)%4]:yt,H.position.set(ar,Ui(ar)+(ds?.19:.274),.22),H.rotation.y=Ie.yaw;let gf=D.path==="linen"&&D.x>ar+.12,ra=or?.071+.013*Math.sin(te*7.2):0;H.rotation.z=or?.221+.032*Math.sin(te*7.2):0,H.position.x-=ra*.84,H.position.y+=ra*.46,H.scale.set((ds?.86:gf?-.519:.519)*Math.sign(Os||1),ds?.86:.63+ra,1);let{x:xf,y:yd}=$h(D.lift);ro(xf+Gt.length/2,yd+Gt.length/2*Gt.rise);let ui=Gt.foot+Gt.travel*D.lift,oa=Cr(D),aa=oa?ui+2*Gt.depth*yn.x:ui;ia(aa,jn(ui),aa+Gt.length,jn(ui+Gt.length),0,1.94),Fs.visible=it.mirrors===4,Ai.visible=D.path==="car",Ai.position.set(ui+2.1,jn(ui+2.1)+1.01,.4);let ca=id(D.runner);for(let Rn of Lr)Rn(oa,ca);Us.position.x=Er-.69+ca,Us.position.y=er+.39+ca*Gt.rise,ls.position.set(Er-.69+ca,er+.11+ca*Gt.rise,.6),ls.visible=Us.visible=it.loggia&&!it.spoon,Us.material.opacity=.54+.43*Math.sin(te*3),bi.forEach((Rn,la)=>{Rn.visible=it.loggia&&(!it.spoon||!!D.path),Rn.material.opacity=.39+.24*Math.sin(te*2.1-la)});let vd=le==="wall"?cn:{x:ui,y:jn(ui)};Be.visible=le==="wall"&&!it.cloth&&!D.path||le==="piazza"&&it.mirrors===4&&!D.path,Be.position.set(vd.x,vd.y+.1,.14),Be.material.opacity=.61+.35*Math.sin(te*3),I.forEach((Rn,la)=>Rn(j.levels[la])),lt.forEach(({m:Rn,idle:la,strides:I1},Dc)=>{let Nc=Me((j.band-Dc*.13)/.74,0,1),_f=Me((Nc-.86)/.14,0,1),Md=Nc*11.55+_f*(.76+.21*Dc),Sd=Math.floor(Md/.438)%4,bd=Nc>0&&Nc<1,Uc=bd&&Sd%2===0,yf=46.23+.78*Dc+Md,L1=bd?Uc?0:.049:Math.sin(te*4+Dc)*.012;Rn.material.map=Uc?I1[Sd/2]:la,Rn.scale.set(Uc?1.68:1.72*716/732,Uc?1.61:1.72,1);let D1=.45+_f*1.08,N1=Me(Math.min(yf-Ne[0]+.75,Ne[1]+.75-yf)/.75,0,1);Rn.position.set(yf,1.6+Rn.scale.y/2+_f*.056+L1*.45,D1-N1*.315),Rn.userData.id=it.concert?"encore":"trio"})}for(let{m:ge,base:cn,proxy:Ze,width:or}of b){if(!ge.parent.visible)continue;ge.rotation.y=Ie.yaw,Ze.rotation.y=Math.atan2(r.position.x-D.x,yn.z*11),Ze.material.map=ge.material.map,Ze.position.copy(ge.position),Ze.scale.copy(ge.scale),cn.position.set(ge.position.x,ge.position.y-ge.scale.y/2+.027,ge.position.z);let ds=ge.position.x-D.x,ar=ge.position.z-D.z,gf=ds*ri+ar*Os,ra=Math.abs(ds*Os-ar*ri),xf=Me((ra-Math.abs(or)*.27-.08)/.35,0,1),ui=1-Me((gf-.12)*3,0,1)*(1-xf);if(ge.material.opacity=ui,ge.material.alphaTest=.45*ui,ge.visible=ui>.03,cn.material.opacity=.48*ui,ge.userData.id==="trio"||ge.userData.id==="encore"){let oa=.5*ge.scale.x*Math.abs(ri)+.064-ge.position.z;if(oa>0&&s.position.z>ge.position.z){let aa=Me(oa/(s.position.z-ge.position.z),0,.88);ge.position.lerp(s.position,aa),ge.scale.multiplyScalar(1-aa)}}}let Lc=le==="band"&&D.x>Ne[0]&&D.x<Ne[1],mf=Kt==="pet";D.tentative=Kt==="balance"&&j.wonder,D.lookingUp=j.wonder&&!D.walking;let _d=Rt(Mt,D,ee+he,Ie.yaw,mf),P1=Math.atan2(r.position.x-D.x,r.position.z-D.z);if(Rt(Vt,D,ee+he,P1,mf),D.path||Lc){mf&&(Mt.position.x+=.059),D.path&&D.path!=="moon"&&(Mt.position.z-=.192);let ge=Lc?1:D.path==="linen"?Me(1-Math.abs(D.x-H.position.x),0,1):0,cn=Me((.77*Math.abs(ri)-D.z+.294+ge*.58)/(s.position.z-D.z),0,.26);Mt.position.lerp(s.position,cn),Mt.scale.multiplyScalar(1-cn)}It.position.set(D.x,ee+he+.024,D.z),Vt.visible=!j.embroidery,Mt.visible=!j.embroidery&&an>.31,Mt.material.opacity=Me((an-.31)/.23,0,1),Mt.material.transparent=Mt.material.opacity<1,Mt.material.alphaTest=.47*Mt.material.opacity,It.visible=!D.path&&!Lc&&!j.embroidery,It.material.opacity=_d?.09:.48,Dt.forEach((ge,cn)=>{if(ge.visible=It.visible&&_d,!ge.visible)return;let Ze=(cn?1:-1)*.407;ge.material.opacity=.67,ge.position.set(D.x+Ze*Os,ee+he+.026,D.z-Ze*ri)}),ae.visible=!!D.path||Lc,ae.position.set(D.x,ee+.023,.102),ae.material.opacity=j.wonder?.91:.46+.31*Math.sin(te*4),ae.scale.setScalar(j.wonder?.71+.1*Math.sin(te*5):.38),be.forEach((ge,cn)=>{let Ze=(te*.097+ge.userData.phase)%1,or=D.room?(D.room==="garden"?11:1)+10*(cn*.573%1):-4+66*(cn*.613%1),ds=(D.room==="garden"?-6.8:.3)+6.5*Math.abs(Math.sin(cn*23));if(ge.visible=D.room!=="shop"&&(!D.room||cn<13)&&Math.abs(or-D.x)<14,!ge.visible)return;let ar=D.room?ee:pc(or);ge.position.set(or+Math.sin(te+cn)*.36,ar+.021+(1-Ze)*4.46,ds+.26*Math.cos(te+cn)),ge.rotation.set(te*1.24,cn+te*.81,cn),ge.scale.setScalar(.034*Math.min(1,(1-Ze)*9,Ze*9)),ge.scale.y*=.22,ge.scale.z*=.72}),e.render(i,s)}function Ic(){for(let D of a)D.dispose();r.dispose(),e.dispose(),e.forceContextLoss()}let pf;function R1(...D){return pf||(R=new Xe,pf=s1({renderer:e,bay:S,line:R,kit:P,pot:E,plaster:ct,bushes:ut}),R=i),ht.frame(0,0,0,!1),qr(e),pf(...D)}return{pick:$t,project:De,draw:rr,dispose:Ic,ride:R1}}var Hy=["w","a","s","d","arrowup","arrowleft","arrowdown","arrowright","q","e"],Wy={up:"Climb the shadow",back:"Walk down the shadow",board:"Walk to the gate",switch:"Walk to the lemon tile",ring:"Walk to the bell",linen:"Cross the shadows",garden:"Walk up to the garden",parcel:"Climb to the parcel",off:"Walk to the paving"},na=matchMedia("(prefers-reduced-motion: reduce)").matches,tr=n=>document.getElementById(n),xd=(n,t)=>{n.textContent!==t&&(n.textContent=t)};function C1({canvas:n,art:t,keys:e,sound:i,save:s,refresh:r,arrive:o,mode:a,resetHelp:c,ping:l,talk:d,story:h,names:p}){let u=E1(n,t),f,S,g,x,y,_,v,w=null,M=null,b=0,m=[],T,A=0,C=!1,R=tr("hotspots"),N=tr("walkControls"),O=tr("walkVerb"),F=tr("district");function V(W,K){S=W,g=K,f=Qh(S),f.dusk=Cr(f)?1:0,f.runner=S.runner,f.camera=null,y=x=M=w=_=null,C=!1,v=!0,X(),n.hidden=!1,document.getElementById("game").classList.add("roaming")}function G(){y=x=f.crossing=null,C=!1,f.walking=!1,w!==null&&(Kh(f,w-f.lift),w=null),X()}function X(){S.high=f.path==="linen",S.position=Y0(f,w),S.x=S.high?Math.round(218+(f.x-li)*97):Math.round(Me({home:(f.x+4)*143,wall:(f.x-8)*117,piazza:(f.x-22)*75,band:(f.x-44)*88}[S.area]||f.x*115,65,1590))}function rt(W,K){f.joined=Jr(S.line).joined||S.cloth,m=o1(f,S,K,W),T=null,N.hidden=!1,R.replaceChildren();for(let wt of m){let bt=document.createElement("button");bt.type="button",bt.className="pointTown"+(wt.primary?" urge":""),bt.setAttribute("aria-label",wt.label);let tt=document.createElement("span");tt.textContent=wt.label,bt.append(tt),bt.onclick=()=>pt(wt.action||wt),bt.hidden=!0,R.append(bt),wt.button=bt}n.setAttribute("aria-label",p[S.area]),f.camera&&Qt()}function ft(){X(),r(),s()}function ct(W){M=W}function st(W){Ps(f)||(f.crossing=null),M=null,v=!1,f.yaw=qh(f,f.yaw+W),c()}function St(W,K,wt){f.crossing=null;let bt=jh(f,W,K,rs(S));f.path&&(bt.x=Me(W,...gc(f)),bt.z=.28),y={...bt,then:wt},e.clear(),c()}function qt(W){let K=m.find(wt=>wt.id===W);K&&pt(K)}function zt(){w=f.lift?0:1,i.note(2,0,.5),i.spot(12.8,.56,.43),X(),s()}function et(W,K){q0(f,S,W)&&(i.step(!0),ft(),K?K():St(f.x+(W==="car"?1.48:1.16),.28))}function vt(W){let{id:K}=W;if(_=K,v=W.road,!W.road){if(ct(W.view),f.path==="car"||Qn(f)){if(["switch","back","up"].includes(K)){if(K==="up"&&f.path==="gold"&&Jo(S)){f.heading=-Math.PI/2,h("awning",wt=>{f.preview=wt},()=>vt(W));return}H0(f,S)&&(i.note({silk:0,gold:1,moon:2,car:4}[f.path],0,.61),K==="switch"&&i.song("nocturne",.65),f.path==="car"&&i.song("echo",.65),ft(),K==="switch"&&h("borrow"),f.path==="car"&&S.spoon&&l("There\u2019s the bell. One ride down, then home.",3.3));return}if(K==="ring"){zt();return}if(K==="board"||K==="parcel"){h(K);return}}if(K==="down"||K==="off"){Z0(f)&&(i.step(!1),ft(),St(f.x,2.17));return}if(K==="call"){zt();return}if(K==="climb"){et("car");return}if(K==="train"){if(!S.visits.includes("station")&&S.mirrors===4){d([f.lift?"The bell by the print shop calls the car down.":"Look! The car\u2019s shadow comes right down to the paving."]);return}h(K);return}if(S.area==="wall"){if(!f.path&&["linen","slope","garden"].includes(K)){if(S.crank!==8){h("lookUp");return}et("linen",K==="slope"?null:()=>qt(K));return}if(f.path&&K==="linen"){f.joined?h("takeCloth"):h("line",()=>qt("linen"));return}if(K==="cat"&&(f.petSide=-1),f.path&&K==="garden"){h(K);return}}if(K==="table"&&S.spoon){h("supper");return}if(K==="echo"){h(K);return}if(K.startsWith("gallery-")){h("gallery",K.slice(8));return}W.go&&W.go()}}function pt(W){if(!W||a()!=="world"||w!==null)return;if(W.approach){ct(W.view),St(W.stand,W.near);return}let{id:K}=W;S.area==="wall"&&!f.path&&S.crank===8&&["garden","linen"].includes(K)&&(W={...W,stand:li,near:.87}),W.road?ct(-Math.sign(W.stand-f.x)*Math.PI/2):(f.path||K==="lead"||K==="echo"||K==="climb"||["slope","linen","handle","table","rosa"].includes(K))&&ct(W.view),St(W.stand,W.near,()=>{!W.road&&Math.hypot(f.x-W.x,f.z-W.z)>.1&&(f.heading=Yr(f,W)),vt(W)}),W.road&&(y.arrivalView=W.view)}function Xt(){y||w!==null||(T?pt(T):f.walking||l("Walk closer or click a marker.",2.1,!0))}function re(W,K){return W==="shift"?(C=!0,!0):K?(Xt(),!0):Hy.includes(W)?(document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),c(),W==="q"||W==="e"?st(W==="q"?.07:-.07):(Ps(f)||(f.crossing=null),y=M=_=null,v=!1),e.add(W),!0):!1}function oe(W){let K=(Nt,P)=>Number(e.has(Nt))-Number(e.has(P)),wt=K("q","e");if(wt&&st(W*wt*1.62),M!=null){let Nt=y?.arrivalView,P=Nt==null?0:Me(1-Math.abs(y.x-f.x)/4.6,0,1),E=P?M+Qe(Nt-M)*P:M,Y=Qe(E-f.yaw);f.yaw=Qe(f.yaw+Me(Y,-W*4.2,W*4.2)),(Math.abs(Y)<.031||na)&&(f.yaw=E,Nt==null&&(M=null))}if(w!==null){Kh(f,Me(w-f.lift,-W*.48,W*.48)),w===f.lift&&(w=null,i.note(4,0,.4),ft(),!f.lift&&!f.path&&l("The shadow touches the paving.",3));return}let bt=K("d","a")+K("arrowright","arrowleft"),tt=K("w","s")+K("arrowup","arrowdown"),_t={x:f.x,z:f.z},Ft=Ps(f);if(y){let Nt=y.x-f.x,P=y.z-f.z;if(!f.room&&rs(S)){let[$,ot]=Ne,Pt=f.x<=$&&y.x>$?$:f.x>=ot&&y.x<ot?ot:null;Pt!==null&&f.z>1.02?(Nt=Pt-f.x,P=.82-f.z):Ft&&(P=0)}let E=Math.hypot(Nt,P),Y=W*(f.path?2.34:E>4.3?4.72:3.37);if(E>0){let $=Math.min(Y,E)/E;$o(f,f.x+Nt*$,f.z+P*$,rs(S))}}else X0(f,bt,tt,W*(f.path?2.34:3.37),rs(S));let z=Math.hypot(f.x-_t.x,f.z-_t.z);if(f.walking=z>1e-4,f.walking){let Nt=!f.path&&!f.room?.47:0,P=f.x+(f.x>_t.x?Nt:0),E=_t.x+(f.x<_t.x?Nt:0);f.slope=Math.sign($r({...f,x:P})-$r({...f,x:E})),f.heading=Ft||Ps(f)?Math.sign(f.x-_t.x)*Math.PI/2:Yr(_t,f);let Y=Math.floor(f.distance/.471);f.distance+=z,Math.floor(f.distance/.471)!==Y&&i.step(!!f.path||Ft)}else(bt||tt)&&(f.heading=Math.atan2(bt,tt)-f.yaw);if(!f.room&&!S.concert&&rs(S)&&(g.band=Me((f.x-Ne[0])*.74/11.55,0,.46),f.x>=Ne[1])){y=null,f.walking=!1,ct(-.36),X(),h("cross");return}let ne=dc(f);if(ne!==S.area&&(S.area=ne,X(),o(ne),r()),a()==="world"&&!S.walkedShadow&&(f.path==="linen"&&f.x>=li+.94||Ps(f)&&f.x>Ne[0]+.98)){f.heading=Math.PI/2,f.yaw=0,M=null,X();let Nt=f.path==="linen";h("balance",P=>St((Nt?li:Ne[0])+2.75,Nt?.28:.33,()=>{v=!0,P()}));return}if(y&&(Math.hypot(y.x-f.x,y.z-f.z)<.014||z<1e-6&&W>0)){y.arrivalView!=null&&M!=null&&ct(y.arrivalView);let Nt=y.then;y=null,f.walking=!1,X(),s(),Nt?.()}(f.walking||wt)&&A-b>.77&&(X(),s(),b=A)}function ce(W){f.yaw=qh(f,f.yaw);let K=a()==="talk"&&S.area==="band"&&!S.concert&&!g.wonder,wt=a()==="rig"||K,bt=a()==="crank",tt=wt||bt,_t=f.room?0:Me(Math.min(f.x-8,44-f.x)/2,0,1),Ft=f.path?7.62:5.54+.57*_t,z=f.x,ne=$r(f),Nt=f.z,P=f.yaw,E=.243-.021*_t;if(!f.room&&!f.path){let ot=Me(Math.min(f.x-9,23-f.x)/2,0,1)*Me(Math.cos(P)*1.6,0,1);Ft+=(8.45-Ft)*ot,E+=(.21-E)*ot}if(f.path&&(E=.233),(Qn(f)||f.path==="car"&&S.loggia&&f.lift===1)&&(Ft=10.32,E=.215,Math.abs(Math.sin(P))<.34&&(z+=(35.23-f.x)*.62*(1-Math.abs(Math.sin(P))/.34))),g.wonder&&(Ft=4.98,E=.197,f.path==="linen"&&(P=1.32,z-=.46,Nt+=1.36)),wt&&(z=53.58,Nt=.18,Ft=12.15,ne=1.55,E=.136,P=0),Ps(f)&&!g.wonder&&(Ft=8.34,E=.257),!f.room&&S.mirrors===4&&!f.path){let ot=Me(Math.min(z-27.5,43-z)/2,0,1);Ft+=(7.36-Ft)*ot,E+=(.181-E)*ot}a()==="line"&&(z=17.17,Nt=.2,Ft=7.56,ne=2.08,E=.203,P=0),a()==="awning"&&(z=32.35,Nt=.28,Ft=10.88,E=.252,P=0),bt&&(z=16.07,Nt=.18,Ft=10.66,ne=.93,E=.064,P=0),a()==="echo"&&(z=-1.33,Nt=0,Ft=5.42,ne=-1.6,E=.255,P=0);let Y=g.wonder&&f.path==="linen"?2.16:a()==="echo"?2.34:tt?2.11:Ft*.336+1.14,$=Zh(z,ne,Nt,P,E,Ft,Y,!f.room&&!Yh(f)&&!tt&&a()!=="echo",f.room);if(g.embroidery){f.camera={x:-.55,y:-.77,z:3.63,pitch:.18,yaw:Math.PI};return}if(!f.camera||na||Yh(f)&&(f.camera.z<.2||Math.abs(Qe(P-f.camera.yaw))>.53))f.camera=$;else{let ot=1-Math.exp(-W*10);for(let Pt of["x","y","z","pitch"])f.camera[Pt]+=($[Pt]-f.camera[Pt])*ot;f.camera.yaw=Qe(f.camera.yaw+Qe(P-f.camera.yaw)*ot)}}function Qt(){let W=u.project(f.x,$r(f)+1.09,f.z,"player");for(let bt of m){let tt=u.project(bt.x,bt.y,bt.z,bt.id),_t=bt.button,Ft=tt.visible&&tt.x>2.4&&tt.x<97.6&&tt.y>11.7&&tt.y<87&&w===null;if(bt.visible=Ft,_t.hidden=!Ft,Ft){let Nt=Math.abs(W.x-tt.x)<2.45&&Math.abs(W.y-tt.y)<6;_t.style.left=tt.x+"%",_t.style.top=(Nt?W.y-9:tt.y)+"%",_t.classList.toggle("east",tt.x>82),_t.classList.toggle("west",tt.x<18)}let z=!!f.path&&!(bt.id==="linen"&&!f.joined)&&ld(f,bt)>hd&&Wy[bt.id],ne=z||bt.label;(bt.action||bt).label!==ne&&(bt.action=z?{...bt,label:ne,approach:!0}:null,xd(_t.firstChild,ne),_t.setAttribute("aria-label",ne))}let K=r1(f,m,v,_);T=K?.action||K,R.classList.toggle("inspect",C);let wt=y?"Walking\u2026":w!==null?"Carriage in motion":T?.label;xd(F,Cr(f)?"The moonlit piazza":p[S.area]),tr("walkUse").hidden=!wt,xd(O,wt||""),tr("walkUse").disabled=!!y||w!==null;for(let bt of m)bt.button.classList.toggle("closeTo",bt===K&&!y&&!f.walking)}function ut(W,K){A=K,(a()==="world"||a()==="stride")&&oe(W),S.area==="piazza"&&i.water(.045+.58*Math.exp(-((f.x-24.3)**2+(f.z-.42)**2)/18)),!(a()==="platform"||a()==="loggia")&&(f.dusk+=(Number(Cr(f))-f.dusk)*Math.min(1,W*(na?30:4)),f.runner+=Me(S.runner-f.runner,-W*6,W*6),(na||f.path==="moon"||f.preview)&&(f.runner=S.runner),S.area==="wall"&&(f.x>10.45||S.peek)&&(g.cat=na?1:Math.min(1,g.cat+W*.74)),ce(W),u.draw(f,S,g,na?0:K,a()),a()==="world"&&Qt())}function mt(W){let K=n.getBoundingClientRect();return u.pick((W.clientX-K.left)*2/K.width-1,1-(W.clientY-K.top)*2/K.height)}return n.onpointerdown=W=>{!W.isPrimary||a()!=="world"||(n.setPointerCapture(W.pointerId),x={x:W.clientX,y:W.clientY,moved:!1})},n.onpointermove=W=>{!x||!W.isPrimary||!x.moved&&Math.hypot(W.clientX-x.x,W.clientY-x.y)<5||(x.moved=!0,st((W.clientX-x.x)*4.22/n.clientWidth),x.x=W.clientX)},n.onpointerup=W=>{if(!x||x.moved||a()!=="world"||w!==null)return;let K=mt(W);if(S.area==="wall"&&!f.path&&K==="cat")qt(S.crank===8?"slope":"linen");else if(typeof K=="string"&&m.some(wt=>wt.id===K))qt(K);else if(K&&typeof K!="string"&&!f.path)_=null,v=!1,St(K.x,K.z);else if(f.path){let wt=n.getBoundingClientRect(),[bt,tt]=gc(f);St(W.clientX<wt.left+wt.width*.5==Math.cos(f.yaw)>0?bt:tt,.28)}x=null},n.onlostpointercapture=()=>{x=null},n.onclick=()=>{["talk","balance","release","pet"].includes(a())&&h("advance")},tr("walkUse").onclick=Xt,tr("turnL").onclick=()=>st(.32),tr("turnR").onclick=()=>st(-.32),{enter:V,pause:G,sync:X,update:rt,key:re,tick:ut,highlight:qt,guide:()=>qt(m.find(W=>W.primary)?.id),ride:u.ride,lookout:(W,K)=>J0(u,W,K,i,S),release:()=>{C=!1}}}var Hi=Math.PI,Xy=Hi*2,df=Ni.clamp;function Yy(n,t,e,i,s){let r=new Tr({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=new $i,a=new ln(51,1672/941,.065,280);r.setSize(1536,864,!1),r.shadowMap.enabled=!0,r.shadowMap.type=ts,o.fog=new Pa(10403812,.0108),o.background=new Zt(5749503);let c=new Ii(16772557,2.45);c.position.set(25,24,10),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:94}),c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.023,c.shadow.bias=-31e-5;let l=new Qi(16776191,16365210,1.68);o.add(c,l,c.target);let d=new Xe;o.add(d);let h=new Xe;o.add(h);let p=707,u=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296,f=B=>B[Math.floor(u()*B.length)],S={block:new we,globe:new Ue(.5,14,10),tube:new Ht(.5,.5,1,16),cone:new Zn(.5,1,16),leaf:new Gr(.5,1),ring:new Jt(.45,.05,8,24)},g=new un;g.moveTo(-.5,0),g.lineTo(0,1),g.lineTo(.5,0),g.closePath(),S.roof=new Un(g,{depth:1,bevelEnabled:!1});let x=new Map,y=new Map,_=(B,J=0,Q=0,yt=0)=>{let kt=new Xe;return B.add(kt),kt.position.set(J,Q,yt),kt},v=new xn;function w(B,J,Q,yt,kt,H,Et,at,Ct,Lt=0,gt=0,Ot=0){let Wt=J===h;x.has(Q)||x.set(Q,new $a({color:Q,roughness:.87}));let de=Wt?v:new je(S[B],x.get(Q));if(de.position.set(yt,kt,H),de.rotation.set(Lt,gt,Ot),de.scale.set(Et,at,Ct),Wt){let _e=B+Q;y.has(_e)||y.set(_e,{type:B,color:Q,items:[]}),de.updateMatrix(),y.get(_e).items.push(de.matrix.clone())}else J.add(de),de.castShadow=de.receiveShadow=!0;return de}let M=(...B)=>w("block",...B),b=(...B)=>w("globe",...B),m=(...B)=>w("tube",...B),T=(...B)=>w("cone",...B),A=(...B)=>w("leaf",...B),C=(...B)=>w("ring",...B),R=16770734,N=1204069,O=12203300,F=7484958,V=14981678,G=2504251,X=16775128,rt=new je(new Ue(184,64,32),new dn({side:Gn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
      float hash(vec2 x){return fract(sin(dot(x,vec2(42.13,133.3)))*43758.5);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){vec3 v=normalize(dir);float y=max(.0,v.y);
      vec3 col=mix(vec3(1.,.88,.77),vec3(.14,.58,.97),smoothstep(-.12,.24,y));
      vec2 p=v.xz/(y+.07)*1.6;
      float a=.6*noise(p)+.28*noise(2.4*p)+.12*noise(p*5.5);
      col=mix(col,vec3(1.,.975,.925),smoothstep(.53,.71,a)*smoothstep(.01,.15,y));
      gl_FragColor=vec4(col,1.);}`}));o.add(rt);let ft=new je(new ie(350,350),new dn({uniforms:{t:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform float t;varying vec3 p;
    void main(){vec3 v=p-cameraPosition;float d=length(v);float q=sin(3.1*p.x+2.*sin(p.z*1.7)+t)*sin(14.*p.z+3.*sin(p.x*1.63)-t*1.7);
    float r=sin(p.z*4.+p.x*1.4+.48*t);
    vec3 blue=mix(vec3(.045,.72,.73),vec3(.045,.38,.74),smoothstep(7.,50.,d)+.12*r);
    blue+=.08*q+smoothstep(.83,1.,q)*vec3(1.,.91,.68);
    blue=mix(blue,vec3(.96,.87,.73),smoothstep(58.,183.,d)*.88);gl_FragColor=vec4(blue,1.);}`}));ft.rotation.x=-Hi/2,ft.position.y=-6.3,o.add(ft);function ct(B,J,Q,yt){m(h,F,B,J+yt*.13,Q,.16,yt*.26,.16);for(let kt=0;kt<3;kt++)A(h,[1790272,3170874,4748597][kt],B+kt*.07,J+yt*(.54+kt*.08),Q,yt*(.18-kt*.02),yt*.8,yt*.19)}function st(B,J,Q,yt=1){for(let kt=0;kt<21;kt++){let H=u()*Xy,Et=yt*u()*.45,at=u()*.32*yt+.1;A(h,f([2186034,6329394,4550958]),B+Math.sin(H)*Et,J+at*.4,Q+Math.cos(H)*Et,.27*yt,at,.27*yt),A(h,f([12982596,16728695,16760362,X]),B+Math.sin(H)*Et,J+at,Q+Math.cos(H)*Et,.145*yt,.145*yt,.145*yt)}}function St(B,J,Q,yt,kt,H,Et=!1){let at=f([16764035,16756836,16617565,16768920,16772542,15965556]);M(h,at,B,J+kt/2,Q,yt,kt,H),w("roof",h,at,B-yt/2,J+kt,Q,H,H*.234,yt,0,Hi/2);for(let Ct of[-1,1]){if(M(h,O,B,J+kt+.23*H/2,Q+Ct*H*.25,yt+.32,.22,H*.61,Ct*.44),Et)for(let Lt=-yt/2;Lt<yt/2;Lt+=.21)m(h,13984054,B+Lt,J+kt+.23*H/2+.1,Q+Ct*H*.25,.145,H*.61,.145,Hi/2+Ct*.44);for(let Lt=1;Lt<=Math.min(3,Math.floor(kt/2.2));Lt++){let gt=J+kt+1-Lt*2.25,Ot=B+Ct*yt*.5;M(h,R,Ot,gt,Q,.15,1.38,.91),M(h,G,Ot+Ct*.08,gt,Q,.09,1.21,.72);for(let Wt of[-1,1])M(h,N,Ot+Ct*.09,gt,Q+Wt*.53,.07,1.19,.32)}for(let Lt=0;Lt<(Et?3:2);Lt++){let gt=B+yt*(Lt/(Et?3:2)-(Et?.333:.25)),Ot=Q+Ct*(H/2+.03);for(let Wt=1;Wt<=Math.min(3,Math.floor(kt/2.2));Wt++){let de=J+kt+1-Wt*2.25;M(h,R,gt,de,Ot,.91,1.38,.14),M(h,G,gt,de,Ot+Ct*.09,.72,1.21,.09);for(let _e of[-1,1])M(h,N,gt+_e*.53,de,Ot+Ct*.11,.32,1.19,.07);Et&&(M(h,R,gt,de,Ot+Ct*.15,.04,1.16,.05),M(h,R,gt,de+.11,Ot+Ct*.15,.78,.04,.05),M(h,F,gt,de-.62,Ot+Ct*.26,.94,.22,.35),st(gt,de-.55,Ot+Ct*.25,.84))}}}}for(let B=0;B<49;B++){let J=B*2.4,Q=76+25*u(),yt=6+u()*18;A(h,4548249,Math.cos(J)*Q,-6,Math.sin(J)*Q,30+u()*27,yt,25)}for(let B=0;B<20;B++){let J=-27+u()*17,Q=-27-u()*16;A(h,13273184,J,-6,Q,10,5+u()*5,10),J<-16&&(St(J,-4,Q,3,4+u()*4,3),ct(J+1.6,-3,Q,6))}let qt=-9,zt=-36;m(h,R,qt,-3.2,zt,5,6,5);for(let B=0;B<5;B++)m(h,B%2?O:X,qt,.66+B*1.36,zt,2.55-B*.18,1.38,2.55-B*.18);m(h,F,qt,6.8,zt,2.74,.31,2.74),m(h,16768867,qt,7.46,zt,1.43,1.1,1.43);for(let B=0;B<8;B++)m(h,G,qt+.75*Math.sin(B*Hi/4),7.47,zt+.75*Math.cos(B*Hi/4),.07,1.2,.07);T(h,O,qt,8.49,zt,2.44,1.16,2.44),b(h,V,qt,9.12,zt,.3,.38,.3);for(let B=0;B<11;B++){let J=-7+u()*51,Q=-14-u()*45;b(h,F,J,-6.22,Q,3.6,.65,1.15),m(h,F,J,-4.67,Q,.055,3.45,.055),T(h,B%4===0?16225612:X,J+.45,-4.75,Q,1,2.6,.2,0,0,.28),T(h,R,J-.46,-5.1,Q,1.12,1.98,.18,0,0,-.42)}for(let B=0;B<4;B++)for(let J=0;J<9;J++){let Q=-36+J*4.55,yt=-13+B*6.05;Q>-9||(St(Q,-6.4,yt,4.24,(B>0?4+1.95*B:2.8)+1.4*u(),4.32),ct(Q-2,-5,yt+.6,9))}for(let B=0;B<7;B++)St(-14+B*6,-1,9+u(),5.94,6+u()*4,5,!0);for(let B=0;B<8;B++)St(16+B*4,-6.4,-10-u()*7,4,4+B*.28+3*u(),4.5);for(let B=0;B<18;B++){let J=9+3.55*B,Q=-53+Math.sin(B*.48)*2.4,yt=2.4+3*u();A(h,11827020,J,-6,Q,8,yt,10),St(J,-6+yt*.37,Q,3.37,3+u()*3,3.5),B%3===0&&ct(J+1.55,-5,Q+1.8,6.4),B>2&&B<14&&St(J-2,-5,Q-5,3.6,6+u()*4,3.8)}M(h,R,31.5,3,-57,2.3,13,2.3),M(h,X,31.5,9.5,-57,2.65,.35,2.65),M(h,G,31.5,8.2,-55.84,1.08,1.72,.085),T(h,O,31.5,11,-57,3.4,3,3.4),b(h,V,31.5,12.6,-57,.44,.55,.44);let et=Array.from({length:6},()=>{let B=_(d);return{gull:B,wings:[-1,1].map(J=>{let Q=_(B);return b(Q,X,J*.51,0,0,1.1,.074,.24),b(Q,X,J*1.2,-.06,0,.5,.055,.17,0,0,-J*.27),Q})}}),vt=44.4,pt=t?vt:0,Xt=t?26*.305:0;function re(B,J){M(h,14459760,B-1,J-5,0,14,9.91,10.5);for(let Q=0;Q<15;Q++)for(let yt=0;yt<20;yt++)M(h,f([14847073,15111266,15637349,15773308]),B-7.65+yt*.7,J-.048,-4.9+Q*.7,.684,.095,.684);for(let Q=0;Q<15;Q++){let yt=B-8+Q;m(h,R,yt,J+.5,-5,.22,1,.22),b(h,R,yt,J+.43,-5,.39,.51,.39),Q%7===0&&(M(h,R,yt,J+.7,-5,.5,1.4,.55),b(h,R,yt,J+1.62,-5,.46,.46,.46))}M(h,R,B-1,J+1.02,-5,14.2,.22,.46);for(let Q of[-7,5])for(let yt of[-4.35,4.28]){m(h,N,B+Q,J+2.1,yt,.21,4.2,.21);for(let kt of[.17,3.75,4.1])m(h,V,B+Q,J+kt,yt,.34,.16,.34);M(h,N,B+Q,J+4.23,0,.34,.29,9.15)}for(let Q=0;Q<10;Q++)M(h,F,B-1,J+4.38,Q-4.5,12.6,.22,.18);for(let Q=0;Q<76;Q++){let yt=u()*12.5-7.25,kt=-4.47+u()*.7,H=u()*.72;A(h,4682027,B+yt,J+3.97+H,kt,1.1,.84,1.4),Q%4===0&&b(h,16761113,B+yt,J+3.46+H,kt,.28,.4,.28),Q%3===0&&st(B+yt,J+3.5+H,kt+.45,1)}for(let Q of[-6.35,4.35,2.95,-4.98]){let yt=-4.25+u()*.5;m(h,12076838,B+Q,J+.38,yt,.74,.8,.74),m(h,15961418,B+Q,J+.72,yt,.88,.2,.88),st(B+Q,J+.8,yt,1.55)}for(let Q of[-7.35,5.36])ct(B+Q,J,-2.96,5.3),ct(B+Q,J,3.62,4.9);M(h,N,B-5.8,J+1.63,-2.1,.15,3.26,.15),M(h,N,B-5.5,J+3.12,-2.1,.99,.15,.15),m(h,V,B-5.14,J+2.74,-2.1,.15,.77,.15),T(h,V,B-5.14,J+2.2,-2.1,.8,.88,.8),m(h,V,B-5.14,J+1.83,-2.1,.9,.12,.9),b(h,F,B-5.14,J+1.71,-2.1,.19,.2,.19)}re(0,0),re(vt,26*.305);let oe=Math.atan(.305);for(let B of[-1.13,1.13])M(h,G,21,13*.305-.7,B,34,.2,.15,0,0,oe);for(let B=0;B<43;B++)M(h,F,5+B*.75,(B*.75-3)*.305-.87,0,.22,.23,3.1,0,0,oe);let ce=_(d,t?34:8,Xt,0);M(ce,F,0,-.14,0,4.8,.3,3.4),M(ce,O,0,3.01,0,5.12,.31,3.75),M(ce,R,0,2.77,0,4.84,.25,3.48),m(ce,V,0,3.43,0,.53,.55,.53),b(ce,R,0,3.8,0,.44,.58,.44);for(let B of[-1,1]){M(ce,O,0,.52,B*1.6,4.8,1.04,.18);for(let J=0;J<=4;J++)M(ce,R,-2.34+J*1.17,1.86,B*1.6,.13,1.69,.16);M(ce,V,0,1.05,B*1.6,4.9,.1,.29);for(let J of[-1,1])M(ce,O,B*2.33,.53,J*1.18,.15,1.03,.94),M(ce,R,B*2.33,1.37,J*.77,.17,2.71,.16),m(ce,V,B*2.46,.51,J*1.17,.4,.11,.4,0,0,Hi/2);M(ce,F,0,.45,B*1.22,4.45,.12,.53)}for(let{type:B,color:J,items:Q}of y.values()){let yt=new Ms(S[B],x.get(J),Q.length);Q.forEach((kt,H)=>yt.setMatrixAt(H,kt)),yt.castShadow=yt.receiveShadow=!0,h.add(yt)}y.clear();let Qt=_(d,pt,Xt+.011,1),ut=_(Qt),mt=_(ut,0,1.38,0),W=new je(new _n(1,32),new Ke({color:4397358,transparent:!0,opacity:.24,depthWrite:!1}));W.rotation.x=-Hi/2,W.scale.set(.32,.23,1),W.position.set(0,-.006,.015),Qt.add(W);let K=16101252,wt=4596258,bt=14101789,tt=[],_t=[];b(ut,X,0,.92,0,.48,.56,.38),m(ut,N,0,.81,0,.5,.44,.4),T(ut,N,0,.846,0,.72,.64,.61),b(ut,N,0,.65,0,.622,.26,.51);for(let B of[-1,1]){let J=_(ut,B*.139,.615,0);m(J,K,0,-.24,0,.133,.48,.133),m(J,X,0,-.416,0,.15,.187,.15),b(J,F,0,-.525,.042,.18,.18,.293),tt.push(J);let Q=_(ut,.25*B,1,0);b(Q,X,0,-.084,0,.177,.224,.185),m(Q,K,0,-.26,0,.114,.27,.114),b(Q,K,0,-.394,0,.132,.154,.127),_t.push(Q),b(mt,K,B*.345,-.02,0,.12,.165,.12),b(mt,G,B*.129,-.033,.307,.071,.106,.031),b(mt,X,B*.129+.012,-.006,.325,.026,.03,.012),b(mt,15958632,B*.2,-.105,.251,.117,.059,.03,0,B*.7)}b(mt,K,0,0,0,.714,.668,.68),b(mt,K,0,-.078,.338,.062,.058,.052);for(let B of[-1,1])b(mt,F,B*.023,-.144,.306,.058,.013,.013,0,0,B*.27);b(mt,wt,0,.11,-.072,.825,.704,.772),b(mt,5910056,-.154,.23,.208,.536,.218,.251,.26,-.1,.3);for(let B=0;B<13;B++){let J=-2.2+B*4.4/12;b(mt,B%3===0?5711910:wt,Math.sin(J)*.31,-.008,-.305*Math.cos(J),.229,.64,.19,-.15,0,-.17*Math.sin(J))}m(ut,bt,0,1.125,0,.496,.121,.452);let Ft=[0,1].map(B=>{let J=_(ut,.1*B,1.11,-.19);return b(J,bt,0,-.02,-.34,.145,.069,.76),J});M(ut,14516761,.221,.685,-.17,.322,.264,.174,0,.24,-.12),M(ut,F,.225,.735,-.173,.33,.018,.2,0,.24,-.12),M(ut,F,.04,.938,-.194,.045,.61,.031,0,0,.647),M(ut,V,.225,.714,-.28,.079,.086,.032),Qt.rotation.y=Hi;let z=t?.35:.04,ne=.19,Nt=null,P=0,E=0,Y=-1,$=!1,ot=!1,Pt=new Set(["arrowleft","arrowright","arrowup","arrowdown","a","d","w","s","q","e"]),Bt=new k,dt=document.getElementById("lookHint"),xt=matchMedia("(prefers-reduced-motion: reduce)").matches,Ut="WASD to walk \xB7 Q/E or drag to turn";n.onpointerdown=B=>{n.setPointerCapture(B.pointerId),Nt=[B.clientX,B.clientY]},n.onpointermove=B=>{Nt&&(z-=(B.clientX-Nt[0])*5/n.clientWidth,ne=df(ne+(B.clientY-Nt[1])*3/n.clientHeight,-.09,.76),Nt=[B.clientX,B.clientY])},n.onlostpointercapture=()=>{Nt=null};let se={key:B=>Pt.has(B),get riding(){return Y>=0},ride(){Y=0,z=0,ne=.19,Qt.visible=!1},update(B,J){if(ot)return;P+=B,ft.material.uniforms.t.value=xt?0:P,et.forEach(({gull:Et,wings:at},Ct)=>{let Lt=Ct*.36+(xt?0:P*.103);Et.position.set(14+29*Math.sin(Lt),4+Ct*.71+Math.sin(Lt*4),-32+7*Math.cos(Lt+Ct)),Et.rotation.y=Math.atan2(7*Math.sin(Lt+Ct),29*Math.cos(Lt)),at.forEach((gt,Ot)=>gt.rotation.z=(Ot?1:-1)*(.24+.25*Math.cos(Lt*38)))});let Q=(Et,at)=>Number(J.has(Et))-Number(J.has(at));z+=Q("q","e")*B*1.85;let yt=Qt.position,kt=Math.cos(z),H=Math.sin(z);if(Y<0){let Et=Q("d","a")+Q("arrowright","arrowleft"),at=Q("s","w")+Q("arrowdown","arrowup"),Ct=Math.max(1,Math.hypot(Et,at)),Lt=(kt*Et+H*at)/Ct,gt=(kt*at-H*Et)/Ct,Ot=df(yt.x+B*Lt*3.65,pt-6.96,pt+4.8),Wt=df(yt.z+B*gt*3.65,-3.17,4.34),de=Math.hypot(Ot-yt.x,Wt-yt.z);if(de>1e-4){let Be=Math.atan2(Lt,gt)-Qt.rotation.y;Qt.rotation.y+=Math.atan2(Math.sin(Be),Math.cos(Be))*Math.min(1,B*15);let ii=Math.floor(E/Hi);E+=de*4.16,Math.floor(E/Hi)!==ii&&i(),yt.set(Ot,Xt+.011,Wt)}let _e=de>1e-4?1:0;for(let Be=0;Be<2;Be++)tt[Be].rotation.x=_e*Math.sin(E+Be*Hi)*.55,_t[Be].rotation.x=-tt[Be].rotation.x*.77,Ft[Be].rotation.x=-.32+.14*Be+.19*_e+(xt?0:.092*Math.sin(P*4+Be)),Ft[Be].rotation.y=.43-.21*Be+(xt?0:.13*Math.sin(P*3));ut.position.y=Math.abs(Math.sin(E))*.055*_e+(xt?0:.009*Math.sin(P*2.6));let mn=Math.hypot(Ot-pt+5.14,Wt+2.1)<1.35;mn!==$&&(mn&&s(),dt.textContent=mn?"The bell carries all the way across the bay.":Ut,$=mn);let nn=Math.cos(ne),We=5.15;!t&&H>.01&&(We=Math.min(We,(pt+5.25-Ot)/(nn*H))),t&&H<-.01&&(We=Math.min(We,(pt-7.74-Ot)/(nn*H))),ne>.1&&(We=Math.min(We,2.57/Math.sin(ne))),kt>.01&&(We=Math.min(We,(5.8-Wt)/(nn*kt))),We=Math.max(We,.39);let Si=1.16+Math.max(0,2.2-We)*.22;Bt.set(Ot,yt.y+Si,Wt),a.position.set(Ot+H*nn*We,yt.y+Si+Math.sin(ne)*We,Wt+kt*nn*We),Qt.visible=We>1.1}else{Y+=B;let Et=df(Y/7,0,1),at=Et*Et*(3-2*Et),Ct=(t?1-at:at)*26;if(ce.position.set(8+Ct,Ct*.305,0),a.position.set(ce.position.x+.585,ce.position.y+1.86,.02),Bt.set(a.position.x-H,a.position.y-Math.sin(ne),a.position.z-kt),Et===1){e();return}}a.lookAt(Bt),rt.position.copy(a.position),c.position.set(a.position.x+25,24+Xt,10),c.target.position.set(a.position.x,Xt,0),r.render(o,a)},stop(){ot=!0;for(let B of Object.values(S))B.dispose();for(let B of x.values())B.dispose();for(let B of[rt,ft])B.geometry.dispose(),B.material.dispose();h.children.forEach(B=>B.dispose()),W.geometry.dispose(),W.material.dispose(),c.dispose(),r.dispose(),r.forceContextLoss()}};return se.update(0,new Set),se}return k1(qy);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
