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
var Platform=(()=>{var Wf=Object.defineProperty;var vm=Object.getOwnPropertyDescriptor;var Mm=Object.getOwnPropertyNames;var bm=Object.prototype.hasOwnProperty;var jd=(n,t)=>{for(var e in t)Wf(n,e,{get:t[e],enumerable:!0})},Sm=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Mm(t))!bm.call(n,s)&&s!==e&&Wf(n,s,{get:()=>t[s],enumerable:!(i=vm(t,s))||i.enumerable});return n};var wm=n=>Sm(Wf({},"__esModule",{value:!0}),n);var W_={};jd(W_,{create:()=>H_,interior:()=>fm,loadArt:()=>Vd,loggia:()=>x1,musician:()=>Lf,streets:()=>Pd,town:()=>tm,view:()=>Df});var L0=0,Pu=1,D0=2;var Bi=1,N0=2,Qo=3,Pi=0,$n=1,ge=2,Ls=0,Qs=1,fi=2,Iu=3,Lu=4,U0=5;var Er=100,F0=101,B0=102,O0=103,z0=104,k0=200,G0=201,V0=202,H0=203,Pl=204,Il=205,W0=206,X0=207,Y0=208,q0=209,Z0=210,J0=211,$0=212,K0=213,j0=214,Ll=0,Dl=1,Nl=2,Qr=3,Ul=4,Fl=5,Bl=6,Ol=7,dc=0,Q0=1,tp=2,fs=0,Du=1,Nu=2,Uu=3,Fu=4,Bu=5,Ou=6,zu=7;var ku=300,Dr=301,io=302,fh=303,uh=304,pc=306,Mi=1e3,Ts=1001,Sn=1002,Yn=1003,ep=1004;var mc=1005;var kn=1006,dh=1007;var Nr=1008;var Si=1009,Gu=1010,Vu=1011,ta=1012,ph=1013,us=1014,Yi=1015,Ds=1016,mh=1017,gh=1018,ea=1020,Hu=35902,Wu=35899,Xu=1021,Yu=1022,qi=1023,Cs=1026,Ur=1027,xh=1028,yh=1029,Fr=1030,_h=1031;var vh=1033,gc=33776,xc=33777,yc=33778,_c=33779,Mh=35840,bh=35841,Sh=35842,wh=35843,Th=36196,Ah=37492,Eh=37496,Ch=37488,Rh=37489,vc=37490,Ph=37491,Ih=37808,Lh=37809,Dh=37810,Nh=37811,Uh=37812,Fh=37813,Bh=37814,Oh=37815,zh=37816,kh=37817,Gh=37818,Vh=37819,Hh=37820,Wh=37821,Xh=36492,Yh=36494,qh=36495,Zh=36283,Jh=36284,Mc=36285,$h=36286;var za=2300,zl=2301,Rl=2302,xu=2303,yu=2400,_u=2401,vu=2402;var np=3200;var na=0,ip=1,sr="",nn="srgb",ka="srgb-linear",Ga="linear",Ze="srgb";var Kr=7680;var Mu=519,sp=512,rp=513,op=514,Kh=515,ap=516,cp=517,jh=518,lp=519,kl=35044;var qu="300 es",as=2e3,Oo=2001;function Tm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Am(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hp(){let n=Va("canvas");return n.style.display="block",n}var Qd={},zo=null;function Ha(...n){let t="THREE."+n.shift();zo?zo("log",t,...n):console.log(t,...n)}function fp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ye(...n){n=fp(n);let t="THREE."+n.shift();if(zo)zo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function xe(...n){n=fp(n);let t="THREE."+n.shift();if(zo)zo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function jr(...n){let t=n.join(" ");t in Qd||(Qd[t]=!0,ye(...n))}function up(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var dp={[Ll]:Dl,[Nl]:Bl,[Ul]:Ol,[Qr]:Fl,[Dl]:Ll,[Bl]:Nl,[Ol]:Ul,[Fl]:Qr},Rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],t0=1234567,Ua=Math.PI/180,ko=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function Zu(n,t){return(n%t+t)%t}function Em(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Cm(n,t,e){return n!==t?(e-n)/(t-n):0}function Fa(n,t,e){return(1-e)*n+e*t}function Rm(n,t,e,i){return Fa(n,t,1-Math.exp(-e*i))}function Pm(n,t=1){return t-Math.abs(Zu(n,t*2)-t)}function Im(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Lm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Dm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Nm(n,t){return n+Math.random()*(t-n)}function Um(n){return n*(.5-Math.random())}function Fm(n){n!==void 0&&(t0=n);let t=t0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bm(n){return n*Ua}function Om(n){return n*ko}function zm(n){return(n&n-1)===0&&n!==0}function km(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),l=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*f,c*d,a*h);break;case"YZY":n.set(c*d,a*u,c*f,a*h);break;case"ZXZ":n.set(c*f,c*d,a*u,a*h);break;case"XZX":n.set(a*u,c*p,c*l,a*h);break;case"YXY":n.set(c*l,a*u,c*p,a*h);break;case"ZYZ":n.set(c*p,c*l,a*u,a*h);break;default:ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function os(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var wi={DEG2RAD:Ua,RAD2DEG:ko,generateUUID:Es,clamp:Ne,euclideanModulo:Zu,mapLinear:Em,inverseLerp:Cm,lerp:Fa,damp:Rm,pingpong:Pm,smoothstep:Im,smootherstep:Lm,randInt:Dm,randFloat:Nm,randFloatSpread:Um,seededRandom:Fm,degToRad:Bm,radToDeg:Om,isPowerOfTwo:zm,ceilPowerOfTwo:km,floorPowerOfTwo:Gm,setQuaternionFromProperEuler:Vm,normalize:$e,denormalize:os},Dt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],h=i[s+1],u=i[s+2],f=i[s+3],d=r[o+0],l=r[o+1],p=r[o+2],b=r[o+3];if(f!==b||c!==d||h!==l||u!==p){let m=c*d+h*l+u*p+f*b;m<0&&(d=-d,l=-l,p=-p,b=-b,m=-m);let x=1-a;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);x=Math.sin(x*_)/y,a=Math.sin(a*_)/y,c=c*x+d*a,h=h*x+l*a,u=u*x+p*a,f=f*x+b*a}else{c=c*x+d*a,h=h*x+l*a,u=u*x+p*a,f=f*x+b*a;let _=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=_,h*=_,u*=_,f*=_}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o],d=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+u*f+c*l-h*d,t[e+1]=c*p+u*d+h*f-a*l,t[e+2]=h*p+u*l+a*d-c*f,t[e+3]=u*p-a*f-c*d-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(i/2),u=a(s/2),f=a(r/2),d=c(i/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"YXZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"ZXY":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"ZYX":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"YZX":this._x=d*u*f+h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f-d*l*p;break;case"XZY":this._x=d*u*f-h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f+d*l*p;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],u=e[6],f=e[10],d=i+a+f;if(d>0){let l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(u-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(i>a&&i>f){let l=2*Math.sqrt(1+i-a-f);this._w=(u-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>f){let l=2*Math.sqrt(1+a-i-f);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+u)/l}else{let l=2*Math.sqrt(1+f-i-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+u)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,u=e._w;return this._x=i*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-i*h,this._z=r*u+o*h+i*c-s*a,this._w=o*u-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let h=Math.acos(a),u=Math.sin(h);c=Math.sin(c*h)/u,e=Math.sin(e*h)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(e0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(e0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*h+o*f-a*u,this.y=i+c*u+a*h-r*f,this.z=s+c*f+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xf.copy(this).projectOnVector(t),this.sub(Xf)}reflect(t){return this.sub(Xf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xf=new W,e0=new Xi,Te=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h)}set(t,e,i,s,r,o,a,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],u=i[4],f=i[7],d=i[2],l=i[5],p=i[8],b=s[0],m=s[3],x=s[6],_=s[1],y=s[4],v=s[7],w=s[2],M=s[5],S=s[8];return r[0]=o*b+a*_+c*w,r[3]=o*m+a*y+c*M,r[6]=o*x+a*v+c*S,r[1]=h*b+u*_+f*w,r[4]=h*m+u*y+f*M,r[7]=h*x+u*v+f*S,r[2]=d*b+l*_+p*w,r[5]=d*m+l*y+p*M,r[8]=d*x+l*v+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-i*r*u+i*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=u*o-a*h,d=a*c-u*r,l=h*r-o*c,p=e*f+i*d+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=f*b,t[1]=(s*h-u*i)*b,t[2]=(a*i-s*o)*b,t[3]=d*b,t[4]=(u*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=l*b,t[7]=(i*c-h*e)*b,t[8]=(o*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yf.makeScale(t,e)),this}rotate(t){return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yf.makeRotation(-t)),this}translate(t,e){return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yf=new Te,n0=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i0=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hm(){let n={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ze&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ze&&(s.r=Bo(s.r),s.g=Bo(s.g),s.b=Bo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===sr?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return jr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return jr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ka]:{primaries:t,whitePoint:i,transfer:Ga,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:i,transfer:Ze,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var Be=Hm();function js(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vo,Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vo===void 0&&(vo=Va("canvas")),vo.width=t.width,vo.height=t.height;let s=vo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=vo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Va("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=js(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(js(e[i]/255)*255):e[i]=js(e[i]);return{data:e,width:t.width,height:t.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wm=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qf(s[o].image)):r.push(qf(s[o]))}else r=qf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}var Xm=0,Zf=new W,Gn=class n extends Rs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ts,s=Ts,r=kn,o=Nr,a=qi,c=Si,h=n.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Es(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Zf).x}get height(){return this.source.getSize(Zf).y}get depth(){return this.source.getSize(Zf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ye(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case Sn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case Sn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=ku;Gn.DEFAULT_ANISOTROPY=1;var Qe=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],u=c[4],f=c[8],d=c[1],l=c[5],p=c[9],b=c[2],m=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+b)<.1&&Math.abs(p+m)<.1&&Math.abs(h+l+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,v=(l+1)/2,w=(x+1)/2,M=(u+d)/4,S=(f+b)/4,g=(p+m)/4;return y>v&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=S/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=g/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=S/r,s=g/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-b)*(f-b)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-b)/_,this.z=(d-u)/_,this.w=Math.acos((h+l+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends Rs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Gn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Go(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Vl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wa=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Re=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,h,u,f,d,l,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h,u,f,d,l,p,b,m)}set(t,e,i,s,r,o,a,c,h,u,f,d,l,p,b,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=h,x[6]=u,x[10]=f,x[14]=d,x[3]=l,x[7]=p,x[11]=b,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Mo.setFromMatrixColumn(t,0).length(),r=1/Mo.setFromMatrixColumn(t,1).length(),o=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,l=o*f,p=a*u,b=a*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=l+p*h,e[5]=d-b*h,e[9]=-a*c,e[2]=b-d*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,l=c*f,p=h*u,b=h*f;e[0]=d+b*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=l*a-p,e[6]=b+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,l=c*f,p=h*u,b=h*f;e[0]=d-b*a,e[4]=-o*f,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*u,e[9]=b-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,l=o*f,p=a*u,b=a*f;e[0]=c*u,e[4]=p*h-l,e[8]=d*h+b,e[1]=c*f,e[5]=b*h+d,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,l=o*h,p=a*c,b=a*h;e[0]=c*u,e[4]=b-d*f,e[8]=p*f+l,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=l*f+p,e[10]=d-b*f}else if(t.order==="XZY"){let d=o*c,l=o*h,p=a*c,b=a*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=d*f+b,e[5]=o*u,e[9]=l*f-p,e[2]=p*f-l,e[6]=a*u,e[10]=b*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ym,t,qm)}lookAt(t,e,i){let s=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Mr.crossVectors(i,Ci),Mr.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Mr.crossVectors(i,Ci)),Mr.normalize(),il.crossVectors(Ci,Mr),s[0]=Mr.x,s[4]=il.x,s[8]=Ci.x,s[1]=Mr.y,s[5]=il.y,s[9]=Ci.y,s[2]=Mr.z,s[6]=il.z,s[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],u=i[1],f=i[5],d=i[9],l=i[13],p=i[2],b=i[6],m=i[10],x=i[14],_=i[3],y=i[7],v=i[11],w=i[15],M=s[0],S=s[4],g=s[8],T=s[12],A=s[1],C=s[5],R=s[9],N=s[13],B=s[2],F=s[6],z=s[10],k=s[14],Z=s[3],ht=s[7],vt=s[11],ot=s[15];return r[0]=o*M+a*A+c*B+h*Z,r[4]=o*S+a*C+c*F+h*ht,r[8]=o*g+a*R+c*z+h*vt,r[12]=o*T+a*N+c*k+h*ot,r[1]=u*M+f*A+d*B+l*Z,r[5]=u*S+f*C+d*F+l*ht,r[9]=u*g+f*R+d*z+l*vt,r[13]=u*T+f*N+d*k+l*ot,r[2]=p*M+b*A+m*B+x*Z,r[6]=p*S+b*C+m*F+x*ht,r[10]=p*g+b*R+m*z+x*vt,r[14]=p*T+b*N+m*k+x*ot,r[3]=_*M+y*A+v*B+w*Z,r[7]=_*S+y*C+v*F+w*ht,r[11]=_*g+y*R+v*z+w*vt,r[15]=_*T+y*N+v*k+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],u=t[2],f=t[6],d=t[10],l=t[14],p=t[3],b=t[7],m=t[11],x=t[15],_=c*l-h*d,y=a*l-h*f,v=a*d-c*f,w=o*l-h*u,M=o*d-c*u,S=o*f-a*u;return e*(b*_-m*y+x*v)-i*(p*_-m*w+x*M)+s*(p*y-b*w+x*S)-r*(p*v-b*M+m*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],h=t[6],u=t[10];return e*(o*u-a*h)-i*(r*u-a*c)+s*(r*h-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=t[9],d=t[10],l=t[11],p=t[12],b=t[13],m=t[14],x=t[15],_=e*a-i*o,y=e*c-s*o,v=e*h-r*o,w=i*c-s*a,M=i*h-r*a,S=s*h-r*c,g=u*b-f*p,T=u*m-d*p,A=u*x-l*p,C=f*m-d*b,R=f*x-l*b,N=d*x-l*m,B=_*N-y*R+v*C+w*A-M*T+S*g;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/B;return t[0]=(a*N-c*R+h*C)*F,t[1]=(s*R-i*N-r*C)*F,t[2]=(b*S-m*M+x*w)*F,t[3]=(d*M-f*S-l*w)*F,t[4]=(c*A-o*N-h*T)*F,t[5]=(e*N-s*A+r*T)*F,t[6]=(m*v-p*S-x*y)*F,t[7]=(u*S-d*v+l*y)*F,t[8]=(o*R-a*A+h*g)*F,t[9]=(i*A-e*R-r*g)*F,t[10]=(p*M-b*v+x*_)*F,t[11]=(f*v-u*M-l*_)*F,t[12]=(a*T-o*C-c*g)*F,t[13]=(e*C-i*T+s*g)*F,t[14]=(b*y-p*w-m*_)*F,t[15]=(u*w-f*y+d*_)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+i,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,u=o+o,f=a+a,d=r*h,l=r*u,p=r*f,b=o*u,m=o*f,x=a*f,_=c*h,y=c*u,v=c*f,w=i.x,M=i.y,S=i.z;return s[0]=(1-(b+x))*w,s[1]=(l+v)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(l-v)*M,s[5]=(1-(d+x))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+y)*S,s[9]=(m-_)*S,s[10]=(1-(d+b))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Mo.set(s[0],s[1],s[2]).length(),a=Mo.set(s[4],s[5],s[6]).length(),c=Mo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),is.copy(this);let h=1/o,u=1/a,f=1/c;return is.elements[0]*=h,is.elements[1]*=h,is.elements[2]*=h,is.elements[4]*=u,is.elements[5]*=u,is.elements[6]*=u,is.elements[8]*=f,is.elements[9]*=f,is.elements[10]*=f,e.setFromRotationMatrix(is),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=as,c=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),l=(i+s)/(i-s),p,b;if(c)p=r/(o-r),b=o*r/(o-r);else if(a===as)p=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Oo)p=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=l,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=as,c=!1){let h=this.elements,u=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),l=-(i+s)/(i-s),p,b;if(c)p=1/(o-r),b=o/(o-r);else if(a===as)p=-2/(o-r),b=-(o+r)/(o-r);else if(a===Oo)p=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=l,h[2]=0,h[6]=0,h[10]=p,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Mo=new W,is=new Re,Ym=new W(0,0,0),qm=new W(1,1,1),Mr=new W,il=new W,Ci=new W,s0=new Re,r0=new Xi,cs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],f=s[2],d=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,l),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return s0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(s0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return r0.setFromEuler(this),this.setFromQuaternion(r0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zm=0,o0=new W,bo=new Xi,Ys=new Re,sl=new W,Ta=new W,Jm=new W,$m=new Xi,a0=new W(1,0,0),c0=new W(0,1,0),l0=new W(0,0,1),h0={type:"added"},Km={type:"removed"},So={type:"childadded",child:null},Jf={type:"childremoved",child:null},Rn=class n extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new cs,i=new Xi,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new Te}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.multiply(bo),this}rotateOnWorldAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.premultiply(bo),this}rotateX(t){return this.rotateOnAxis(a0,t)}rotateY(t){return this.rotateOnAxis(c0,t)}rotateZ(t){return this.rotateOnAxis(l0,t)}translateOnAxis(t,e){return o0.copy(t).applyQuaternion(this.quaternion),this.position.add(o0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(a0,t)}translateY(t){return this.translateOnAxis(c0,t)}translateZ(t){return this.translateOnAxis(l0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ys.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sl.copy(t):sl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ys.lookAt(Ta,sl,this.up):Ys.lookAt(sl,Ta,this.up),this.quaternion.setFromRotationMatrix(Ys),s&&(Ys.extractRotation(s.matrixWorld),bo.setFromRotationMatrix(Ys),this.quaternion.premultiply(bo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(h0),So.child=t,this.dispatchEvent(So),So.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Km),Jf.child=t,this.dispatchEvent(Jf),Jf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(h0),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,Jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,$m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),l.length>0&&(i.animations=l),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new W(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jm={type:"move"},Ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,i),x=this._getHandJoint(h,b);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),l=.02,p=.005;h.inputState.pinching&&d>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},rl={h:0,s:0,l:0};function $f(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=i,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Be.workingColorSpace){if(t=Zu(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$f(o,r,t+1/3),this.g=$f(o,r,t),this.b=$f(o,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&ye("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ye("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let i=pp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}copyLinearToSRGB(t){return this.r=Bo(t.r),this.g=Bo(t.g),this.b=Bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Be.workingToColorSpace(ni.copy(this),t),Math.round(Ne(ni.r*255,0,255))*65536+Math.round(Ne(ni.g*255,0,255))*256+Math.round(Ne(ni.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(ni.copy(this),e);let i=ni.r,s=ni.g,r=ni.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=nn){Be.workingToColorSpace(ni.copy(this),t);let e=ni.r,i=ni.g,s=ni.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(br),this.setHSL(br.h+t,br.s+e,br.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(br),t.getHSL(rl);let i=Fa(br.h,rl.h,e),s=Fa(br.s,rl.s,e),r=Fa(br.l,rl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new re;re.NAMES=pp;var Xa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ya=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Li=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ss=new W,qs=new W,Kf=new W,Zs=new W,wo=new W,To=new W,f0=new W,jf=new W,Qf=new W,tu=new W,eu=new Qe,nu=new Qe,iu=new Qe,Ks=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ss.subVectors(t,e),s.cross(ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ss.subVectors(s,e),qs.subVectors(i,e),Kf.subVectors(t,e);let o=ss.dot(ss),a=ss.dot(qs),c=ss.dot(Kf),h=qs.dot(qs),u=qs.dot(Kf),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,l=(h*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-l-p,p,l)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zs)===null?!1:Zs.x>=0&&Zs.y>=0&&Zs.x+Zs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Zs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zs.x),c.addScaledVector(o,Zs.y),c.addScaledVector(a,Zs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return eu.setScalar(0),nu.setScalar(0),iu.setScalar(0),eu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,i),iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(t,e,i,s){return ss.subVectors(i,e),qs.subVectors(t,e),ss.cross(qs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ss.subVectors(this.c,this.b),qs.subVectors(this.a,this.b),ss.cross(qs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;wo.subVectors(s,i),To.subVectors(r,i),jf.subVectors(t,i);let c=wo.dot(jf),h=To.dot(jf);if(c<=0&&h<=0)return e.copy(i);Qf.subVectors(t,s);let u=wo.dot(Qf),f=To.dot(Qf);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(wo,o);tu.subVectors(t,r);let l=wo.dot(tu),p=To.dot(tu);if(p>=0&&l<=p)return e.copy(r);let b=l*h-c*p;if(b<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(To,a);let m=u*p-l*f;if(m<=0&&f-u>=0&&l-p>=0)return f0.subVectors(r,s),a=(f-u)/(f-u+(l-p)),e.copy(s).addScaledVector(f0,a);let x=1/(m+b+d);return o=b*x,a=d*x,e.copy(i).addScaledVector(wo,o).addScaledVector(To,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ps=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(rs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(rs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=rs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rs):rs.fromBufferAttribute(r,o),rs.applyMatrix4(t.matrixWorld),this.expandByPoint(rs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rs),rs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Aa),al.subVectors(this.max,Aa),Ao.subVectors(t.a,Aa),Eo.subVectors(t.b,Aa),Co.subVectors(t.c,Aa),Sr.subVectors(Eo,Ao),wr.subVectors(Co,Eo),qr.subVectors(Ao,Co);let e=[0,-Sr.z,Sr.y,0,-wr.z,wr.y,0,-qr.z,qr.y,Sr.z,0,-Sr.x,wr.z,0,-wr.x,qr.z,0,-qr.x,-Sr.y,Sr.x,0,-wr.y,wr.x,0,-qr.y,qr.x,0];return!su(e,Ao,Eo,Co,al)||(e=[1,0,0,0,1,0,0,0,1],!su(e,Ao,Eo,Co,al))?!1:(cl.crossVectors(Sr,wr),e=[cl.x,cl.y,cl.z],su(e,Ao,Eo,Co,al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Js),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Js=[new W,new W,new W,new W,new W,new W,new W,new W],rs=new W,ol=new Ps,Ao=new W,Eo=new W,Co=new W,Sr=new W,wr=new W,qr=new W,Aa=new W,al=new W,cl=new W,Zr=new W;function su(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zr.fromArray(n,r);let a=s.x*Math.abs(Zr.x)+s.y*Math.abs(Zr.y)+s.z*Math.abs(Zr.z),c=t.dot(Zr),h=e.dot(Zr),u=i.dot(Zr);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var Dn=new W,ll=new Dt,Qm=0,Cn=class extends Rs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kl,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ll.fromBufferAttribute(this,e),ll.applyMatrix3(t),this.setXY(e,ll.x,ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix3(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=os(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=os(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=os(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=os(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var qa=class extends Cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Za=class extends Cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ee=class extends Cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},t2=new Ps,Ea=new W,ru=new W,Cr=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):t2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);let e=Ea.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(ru)),this.expandByPoint(Ea.copy(t.center).sub(ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},e2=0,Wi=new Re,ou=new Rn,Ro=new W,Ri=new Ps,Ca=new Ps,Xn=new W,ln=class n extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tm(t)?Za:qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wi.makeRotationFromQuaternion(t),this.applyMatrix4(Wi),this}rotateX(t){return Wi.makeRotationX(t),this.applyMatrix4(Wi),this}rotateY(t){return Wi.makeRotationY(t),this.applyMatrix4(Wi),this}rotateZ(t){return Wi.makeRotationZ(t),this.applyMatrix4(Wi),this}translate(t,e,i){return Wi.makeTranslation(t,e,i),this.applyMatrix4(Wi),this}scale(t,e,i){return Wi.makeScale(t,e,i),this.applyMatrix4(Wi),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Xn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Xn),Xn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Xn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(Xn.addVectors(Ri.min,Ca.min),Ri.expandByPoint(Xn),Xn.addVectors(Ri.max,Ca.max),Ri.expandByPoint(Xn)):(Ri.expandByPoint(Ca.min),Ri.expandByPoint(Ca.max))}Ri.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Xn.fromBufferAttribute(a,h),c&&(Ro.fromBufferAttribute(t,h),Xn.add(Ro)),s=Math.max(s,i.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let g=0;g<i.count;g++)a[g]=new W,c[g]=new W;let h=new W,u=new W,f=new W,d=new Dt,l=new Dt,p=new Dt,b=new W,m=new W;function x(g,T,A){h.fromBufferAttribute(i,g),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),d.fromBufferAttribute(r,g),l.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),u.sub(h),f.sub(h),l.sub(d),p.sub(d);let C=1/(l.x*p.y-p.x*l.y);isFinite(C)&&(b.copy(u).multiplyScalar(p.y).addScaledVector(f,-l.y).multiplyScalar(C),m.copy(f).multiplyScalar(l.x).addScaledVector(u,-p.x).multiplyScalar(C),a[g].add(b),a[T].add(b),a[A].add(b),c[g].add(m),c[T].add(m),c[A].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let g=0,T=_.length;g<T;++g){let A=_[g],C=A.start,R=A.count;for(let N=C,B=C+R;N<B;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new W,v=new W,w=new W,M=new W;function S(g){w.fromBufferAttribute(s,g),M.copy(w);let T=a[g];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(M,T);let C=v.dot(c[g])<0?-1:1;o.setXYZW(g,y.x,y.y,y.z,C)}for(let g=0,T=_.length;g<T;++g){let A=_[g],C=A.start,R=A.count;for(let N=C,B=C+R;N<B;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,l=i.count;d<l;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,h=new W,u=new W,f=new W;if(t)for(let d=0,l=t.count;d<l;d+=3){let p=t.getX(d+0),b=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,m),a.add(u),c.add(u),h.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,l=e.count;d<l;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(a,c){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(c.length*u),l=0,p=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?l=c[b]*a.data.stride+a.offset:l=c[b]*u;for(let x=0;x<u;x++)d[p++]=h[l++]}return new Cn(d,u,f)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],l=t(d,i);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let l=h[f];u.push(l.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,l=f.length;d<l;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ja=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hi=new W,Wo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=os(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=os(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=os(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=os(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=os(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},n2=0,ls=class extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Qs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Il,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ye(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pl&&(i.blendSrc=this.blendSrc),this.blendDst!==Il&&(i.blendDst=this.blendDst),this.blendEquation!==Er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},tr=class extends ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Po,Ra=new W,Io=new W,Lo=new W,Do=new Dt,Pa=new Dt,mp=new Re,hl=new W,Ia=new W,fl=new W,u0=new Dt,au=new Dt,d0=new Dt,Rr=class extends Rn{constructor(t=new tr){if(super(),this.isSprite=!0,this.type="Sprite",Po===void 0){Po=new ln;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ja(e,5);Po.setIndex([0,1,2,0,2,3]),Po.setAttribute("position",new Wo(i,3,0,!1)),Po.setAttribute("uv",new Wo(i,2,3,!1))}this.geometry=Po,this.material=t,this.center=new Dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Io.setFromMatrixScale(this.matrixWorld),mp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Io.multiplyScalar(-Lo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ul(hl.set(-.5,-.5,0),Lo,o,Io,s,r),ul(Ia.set(.5,-.5,0),Lo,o,Io,s,r),ul(fl.set(.5,.5,0),Lo,o,Io,s,r),u0.set(0,0),au.set(1,0),d0.set(1,1);let a=t.ray.intersectTriangle(hl,Ia,fl,!1,Ra);if(a===null&&(ul(Ia.set(-.5,.5,0),Lo,o,Io,s,r),au.set(0,1),a=t.ray.intersectTriangle(hl,fl,Ia,!1,Ra),a===null))return;let c=t.ray.origin.distanceTo(Ra);c<t.near||c>t.far||e.push({distance:c,point:Ra.clone(),uv:Ks.getInterpolation(Ra,hl,Ia,fl,u0,au,d0,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ul(n,t,e,i,s,r){Do.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Pa.x=r*Do.x-s*Do.y,Pa.y=s*Do.x+r*Do.y):Pa.copy(Do),n.copy(t),n.x+=Pa.x,n.y+=Pa.y,n.applyMatrix4(mp)}var $s=new W,cu=new W,dl=new W,Tr=new W,lu=new W,pl=new W,hu=new W,$a=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($s.copy(this.origin).addScaledVector(this.direction,e),$s.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){cu.copy(t).add(e).multiplyScalar(.5),dl.copy(e).sub(t).normalize(),Tr.copy(this.origin).sub(cu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(dl),a=Tr.dot(this.direction),c=-Tr.dot(dl),h=Tr.lengthSq(),u=Math.abs(1-o*o),f,d,l,p;if(u>0)if(f=o*c-a,d=o*a-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let b=1/u;f*=b,d*=b,l=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d=-r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),l=d*(d+2*c)+h):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(cu).addScaledVector(dl,d),l}intersectSphere(t,e){$s.subVectors(t.center,this.origin);let i=$s.dot(this.direction),s=$s.dot($s)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$s)!==null}intersectTriangle(t,e,i,s,r){lu.subVectors(e,t),pl.subVectors(i,t),hu.crossVectors(lu,pl);let o=this.direction.dot(hu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tr.subVectors(this.origin,t);let c=a*this.direction.dot(pl.crossVectors(Tr,pl));if(c<0)return null;let h=a*this.direction.dot(lu.cross(Tr));if(h<0||c+h>o)return null;let u=-a*Tr.dot(hu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},p0=new Re,Jr=new $a,ml=new Cr,m0=new W,gl=new W,xl=new W,yl=new W,fu=new W,_l=new W,g0=new W,vl=new W,Ke=class extends Rn{constructor(t=new ln,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_l.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],f=r[c];u!==0&&(fu.fromBufferAttribute(f,t),o?_l.addScaledVector(fu,u):_l.addScaledVector(fu.sub(e),u))}e.add(_l)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(r),Jr.copy(t.ray).recast(t.near),!(ml.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(ml,m0)===null||Jr.origin.distanceToSquared(m0)>(t.far-t.near)**2))&&(p0.copy(r).invert(),Jr.copy(t.ray).applyMatrix4(p0),!(i.boundingBox!==null&&Jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Jr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,b=d.length;p<b;p++){let m=d[p],x=o[m.materialIndex],_=Math.max(m.start,l.start),y=Math.min(a.count,Math.min(m.start+m.count,l.start+l.count));for(let v=_,w=y;v<w;v+=3){let M=a.getX(v),S=a.getX(v+1),g=a.getX(v+2);s=Ml(this,x,t,i,h,u,f,M,S,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),b=Math.min(a.count,l.start+l.count);for(let m=p,x=b;m<x;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=Ml(this,o,t,i,h,u,f,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,b=d.length;p<b;p++){let m=d[p],x=o[m.materialIndex],_=Math.max(m.start,l.start),y=Math.min(c.count,Math.min(m.start+m.count,l.start+l.count));for(let v=_,w=y;v<w;v+=3){let M=v,S=v+1,g=v+2;s=Ml(this,x,t,i,h,u,f,M,S,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),b=Math.min(c.count,l.start+l.count);for(let m=p,x=b;m<x;m+=3){let _=m,y=m+1,v=m+2;s=Ml(this,o,t,i,h,u,f,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function i2(n,t,e,i,s,r,o,a){let c;if(t.side===$n?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Pi,a),c===null)return null;vl.copy(a),vl.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(vl);return h<e.near||h>e.far?null:{distance:h,point:vl.clone(),object:n}}function Ml(n,t,e,i,s,r,o,a,c,h){n.getVertexPosition(a,gl),n.getVertexPosition(c,xl),n.getVertexPosition(h,yl);let u=i2(n,t,e,i,gl,xl,yl,g0);if(u){let f=new W;Ks.getBarycoord(g0,gl,xl,yl,f),s&&(u.uv=Ks.getInterpolatedAttribute(s,a,c,h,f,new Dt)),r&&(u.uv1=Ks.getInterpolatedAttribute(r,a,c,h,f,new Dt)),o&&(u.normal=Ks.getInterpolatedAttribute(o,a,c,h,f,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new W,materialIndex:0};Ks.getNormal(gl,xl,yl,d.normal),u.face=d,u.barycoord=f}return u}var Ka=class extends Gn{constructor(t=null,e=1,i=1,s,r,o,a,c,h=Yn,u=Yn,f,d){super(null,o,a,c,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xo=class extends Cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},No=new Re,x0=new Re,bl=[],y0=new Ps,s2=new Re,La=new Ke,Da=new Cr,Is=class extends Ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,s2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,No),y0.copy(t.boundingBox).applyMatrix4(No),this.boundingBox.union(y0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,No),Da.copy(t.boundingSphere).applyMatrix4(No),this.boundingSphere.union(Da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),t.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,No),x0.multiplyMatrices(i,No),La.matrixWorld=x0,La.raycast(t,bl);for(let o=0,a=bl.length;o<a;o++){let c=bl[o];c.instanceId=r,c.object=this,e.push(c)}bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,xh,Yi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uu=new W,r2=new W,o2=new Te,vi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=uu.subVectors(i,e).cross(r2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||o2.getNormalMatrix(t),s=this.coplanarPoint(uu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$r=new Cr,a2=new Dt(.5,.5),Sl=new W,Yo=class{constructor(t=new vi,e=new vi,i=new vi,s=new vi,r=new vi,o=new vi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=as,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],h=r[3],u=r[4],f=r[5],d=r[6],l=r[7],p=r[8],b=r[9],m=r[10],x=r[11],_=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(h-o,l-u,x-p,w-_).normalize(),s[1].setComponents(h+o,l+u,x+p,w+_).normalize(),s[2].setComponents(h+a,l+f,x+b,w+y).normalize(),s[3].setComponents(h-a,l-f,x-b,w-y).normalize(),i)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(h-c,l-d,x-m,w-v).normalize();else if(s[4].setComponents(h-c,l-d,x-m,w-v).normalize(),e===as)s[5].setComponents(h+c,l+d,x+m,w+v).normalize();else if(e===Oo)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(t){$r.center.set(0,0,0);let e=a2.distanceTo(t.center);return $r.radius=.7071067811865476+e,$r.applyMatrix4(t.matrixWorld),this.intersectsSphere($r)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Sl.x=s.normal.x>0?t.max.x:t.min.x,Sl.y=s.normal.y>0?t.max.y:t.min.y,Sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ja=class extends Gn{constructor(t=[],e=Dr,i,s,r,o,a,c,h,u){super(t,e,i,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nn=class extends Gn{constructor(t,e,i,s,r,o,a,c,h){super(t,e,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var er=class extends Gn{constructor(t,e,i=us,s,r,o,a=Yn,c=Yn,h,u=Cs,f=1){if(u!==Cs&&u!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wl=class extends er{constructor(t,e=us,i=Dr,s,r,o=Yn,a=Yn,c,h=Cs){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,c,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class n extends ln{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,l=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function p(b,m,x,_,y,v,w,M,S,g,T){let A=v/S,C=w/g,R=v/2,N=w/2,B=M/2,F=S+1,z=g+1,k=0,Z=0,ht=new W;for(let vt=0;vt<z;vt++){let ot=vt*C-N;for(let Et=0;Et<F;Et++){let rt=Et*A-R;ht[b]=rt*_,ht[m]=ot*y,ht[x]=B,h.push(ht.x,ht.y,ht.z),ht[b]=0,ht[m]=0,ht[x]=M>0?1:-1,u.push(ht.x,ht.y,ht.z),f.push(Et/S),f.push(1-vt/g),k+=1}}for(let vt=0;vt<g;vt++)for(let ot=0;ot<S;ot++){let Et=d+ot+F*vt,rt=d+ot+F*(vt+1),gt=d+(ot+1)+F*(vt+1),K=d+(ot+1)+F*vt;c.push(Et,rt,K),c.push(rt,gt,K),Z+=6}a.addGroup(l,Z,T),l+=Z,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mn=class n extends ln{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new W,u=new Dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let l=i+f/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qt=class n extends ln{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],l=[],p=0,b=[],m=i/2,x=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(l,2));function _(){let v=new W,w=new W,M=0,S=(e-t)/i;for(let g=0;g<=r;g++){let T=[],A=g/r,C=A*(e-t)+t;for(let R=0;R<=s;R++){let N=R/s,B=N*c+a,F=Math.sin(B),z=Math.cos(B);w.x=C*F,w.y=-A*i+m,w.z=C*z,f.push(w.x,w.y,w.z),v.set(F,S,z).normalize(),d.push(v.x,v.y,v.z),l.push(N,1-A),T.push(p++)}b.push(T)}for(let g=0;g<s;g++)for(let T=0;T<r;T++){let A=b[T][g],C=b[T+1][g],R=b[T+1][g+1],N=b[T][g+1];(t>0||T!==0)&&(u.push(A,C,N),M+=3),(e>0||T!==r-1)&&(u.push(C,R,N),M+=3)}h.addGroup(x,M,0),x+=M}function y(v){let w=p,M=new Dt,S=new W,g=0,T=v===!0?t:e,A=v===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*A,0),d.push(0,A,0),l.push(.5,.5),p++;let C=p;for(let R=0;R<=s;R++){let B=R/s*c+a,F=Math.cos(B),z=Math.sin(B);S.x=T*z,S.y=m*A,S.z=T*F,f.push(S.x,S.y,S.z),d.push(0,A,0),M.x=F*.5+.5,M.y=z*.5*A+.5,l.push(M.x,M.y),p++}for(let R=0;R<s;R++){let N=w+R,B=C+R;v===!0?u.push(B,B+1,N):u.push(B+1,B,N),g+=3}h.addGroup(x,g,v===!0?1:2),x+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ii=class n extends Qt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tc=class n extends ln{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new W,v=new W,w=new W;for(let M=0;M<e.length;M+=3)l(e[M+0],y),l(e[M+1],v),l(e[M+2],w),c(y,v,w,_)}function c(_,y,v,w){let M=w+1,S=[];for(let g=0;g<=M;g++){S[g]=[];let T=_.clone().lerp(v,g/M),A=y.clone().lerp(v,g/M),C=M-g;for(let R=0;R<=C;R++)R===0&&g===M?S[g][R]=T:S[g][R]=T.clone().lerp(A,R/C)}for(let g=0;g<M;g++)for(let T=0;T<2*(M-g)-1;T++){let A=Math.floor(T/2);T%2===0?(d(S[g][A+1]),d(S[g+1][A]),d(S[g][A])):(d(S[g][A+1]),d(S[g+1][A+1]),d(S[g+1][A]))}}function h(_){let y=new W;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let _=new W;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,w=x(_)/Math.PI+.5;o.push(v,1-w)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],w=o[_+4],M=Math.max(y,v,w),S=Math.min(y,v,w);M>.9&&S<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function l(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let _=new W,y=new W,v=new W,w=new W,M=new Dt,S=new Dt,g=new Dt;for(let T=0,A=0;T<r.length;T+=9,A+=6){_.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),M.set(o[A+0],o[A+1]),S.set(o[A+2],o[A+3]),g.set(o[A+4],o[A+5]),w.copy(_).add(y).add(v).divideScalar(3);let C=m(w);b(M,A+0,_,C),b(S,A+2,y,C),b(g,A+4,v,C)}}function b(_,y,v,w){w<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},ec=class n extends tc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ye("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,l=(o-u)/d;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Dt:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],r=[],o=[],a=new W,c=new Re;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ne(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(Ne(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qo=class extends Di{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,l=h-this.aY;c=d*u-l*f+this.aX,h=d*f+l*u+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xl=class extends qo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,f){let d=(o-r)/h-(a-r)/(h+u)+(a-o)/u,l=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,l*=u,s(o,a,d,l)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var _0=new W,v0=new W,du=new Ju,pu=new Ju,mu=new Ju,si=class extends Di{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(v0.subVectors(s[0],s[1]).add(s[0]),h=v0);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(_0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=_0),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),l),b=Math.pow(f.distanceToSquared(d),l),m=Math.pow(d.distanceToSquared(u),l);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),du.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,p,b,m),pu.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,p,b,m),mu.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,p,b,m)}else this.curveType==="catmullrom"&&(du.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),pu.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),mu.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return i.set(du.calc(c),pu.calc(c),mu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function M0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function c2(n,t){let e=1-n;return e*e*t}function l2(n,t){return 2*(1-n)*n*t}function h2(n,t){return n*n*t}function Ba(n,t,e,i){return c2(n,t)+l2(n,e)+h2(n,i)}function f2(n,t){let e=1-n;return e*e*e*t}function u2(n,t){let e=1-n;return 3*e*e*n*t}function d2(n,t){return 3*(1-n)*n*n*t}function p2(n,t){return n*n*n*t}function Oa(n,t,e,i,s){return f2(n,t)+u2(n,e)+d2(n,i)+p2(n,s)}var nc=class extends Di{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oa(t,s.x,r.x,o.x,a.x),Oa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yl=class extends Di{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oa(t,s.x,r.x,o.x,a.x),Oa(t,s.y,r.y,o.y,a.y),Oa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ic=class extends Di{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Di{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends Di{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ba(t,s.x,r.x,o.x),Ba(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends Di{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ba(t,s.x,r.x,o.x),Ba(t,s.y,r.y,o.y),Ba(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(M0(a,c.x,h.x,u.x,f.x),M0(a,c.y,h.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},ql=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:si,CubicBezierCurve:nc,CubicBezierCurve3:Yl,EllipseCurve:qo,LineCurve:ic,LineCurve3:Zo,QuadraticBezierCurve:sc,QuadraticBezierCurve3:rc,SplineCurve:oc}),Zl=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ql[s.type]().fromJSON(s))}return this}},ac=class extends Zl{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ic(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new sc(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new nc(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s),new Dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new oc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let h=new qo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mn=class extends ac{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ac().fromJSON(s))}return this}};function m2(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=gp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h;if(i&&(r=v2(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let u=a,f=c;for(let d=e;d<s;d+=e){let l=n[d],p=n[d+1];l<a&&(a=l),p<c&&(c=p),l>u&&(u=l),p>f&&(f=p)}h=Math.max(u-a,f-c),h=h!==0?32767/h:0}return cc(r,o,e,a,c,h,0),o}function gp(n,t,e,i,s){let r;if(s===I2(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=b0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=b0(o/i|0,n[o],n[o+1],r);return r&&Jo(r,r.next)&&(hc(r),r=r.next),r}function to(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Jo(e,e.next)||vn(e.prev,e,e.next)===0)){if(hc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function cc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&T2(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,h=n.next;if(r?x2(n,i,s,r):g2(n)){t.push(c.i,n.i,h.i),hc(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=y2(to(n),t),cc(n,t,e,i,s,r,2)):o===2&&_2(n,t,e,i,s,r):cc(to(n),t,e,i,s,r,1);break}}}function g2(n){let t=n.prev,e=n,i=n.next;if(vn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,h=i.y,u=Math.min(s,r,o),f=Math.min(a,c,h),d=Math.max(s,r,o),l=Math.max(a,c,h),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=l&&Na(s,a,r,c,o,h,p.x,p.y)&&vn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function x2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(vn(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,u=s.y,f=r.y,d=o.y,l=Math.min(a,c,h),p=Math.min(u,f,d),b=Math.max(a,c,h),m=Math.max(u,f,d),x=bu(l,p,t,e,i),_=bu(b,m,t,e,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=x&&v&&v.z<=_;){if(y.x>=l&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Na(a,u,c,f,h,d,y.x,y.y)&&vn(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=l&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Na(a,u,c,f,h,d,v.x,v.y)&&vn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=x;){if(y.x>=l&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Na(a,u,c,f,h,d,y.x,y.y)&&vn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=l&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Na(a,u,c,f,h,d,v.x,v.y)&&vn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function y2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Jo(i,s)&&yp(i,e,e.next,s)&&lc(i,s)&&lc(s,i)&&(t.push(i.i,e.i,s.i),hc(e),hc(e.next),e=n=s),e=e.next}while(e!==n);return to(e)}function _2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&C2(o,a)){let c=_p(o,a);o=to(o,o.next),c=to(c,c.next),cc(o,t,e,i,s,r,0),cc(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function v2(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,h=gp(n,a,c,i,!1);h===h.next&&(h.steiner=!0),s.push(E2(h))}s.sort(M2);for(let r=0;r<s.length;r++)e=b2(s[r],e);return e}function M2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function b2(n,t){let e=S2(n,t);if(!e)return t;let i=_p(e,n);return to(i,i.next),to(e,e.next)}function S2(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Jo(n,e))return e;do{if(Jo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,h=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&xp(s<h?i:r,s,c,h,s<h?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);lc(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&w2(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function w2(n,t){return vn(n.prev,n,t.prev)<0&&vn(t.next,n,n.next)<0}function T2(n,t,e,i){let s=n;do s.z===0&&(s.z=bu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,A2(s)}function A2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function bu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function E2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function xp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Na(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&xp(n,t,e,i,s,r,o,a)}function C2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!R2(n,t)&&(lc(n,t)&&lc(t,n)&&P2(n,t)&&(vn(n.prev,n,t.prev)||vn(n,t.prev,t))||Jo(n,t)&&vn(n.prev,n,n.next)>0&&vn(t.prev,t,t.next)>0)}function vn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Jo(n,t){return n.x===t.x&&n.y===t.y}function yp(n,t,e,i){let s=Tl(vn(n,t,e)),r=Tl(vn(n,t,i)),o=Tl(vn(e,i,n)),a=Tl(vn(e,i,t));return!!(s!==r&&o!==a||s===0&&wl(n,e,t)||r===0&&wl(n,i,t)||o===0&&wl(e,n,i)||a===0&&wl(e,t,i))}function wl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Tl(n){return n>0?1:n<0?-1:0}function R2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function lc(n,t){return vn(n.prev,n,n.next)<0?vn(n,t,n.next)>=0&&vn(n,n.prev,t)>=0:vn(n,t,n.prev)<0||vn(n,n.next,t)<0}function P2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function _p(n,t){let e=Su(n.i,n.x,n.y),i=Su(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function b0(n,t,e,i){let s=Su(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function hc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Su(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function I2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var wu=class{static triangulate(t,e,i=2){return m2(t,e,i)}},As=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];S0(t),w0(i,t);let o=t.length;e.forEach(S0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,w0(i,e[c]);let a=wu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function S0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function w0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Un=class n extends ln{constructor(t=new mn([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:L2,y,v=!1,w,M,S,g;if(x){y=x.getSpacedPoints(u),v=!0,d=!1;let pt=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(u,pt),M=new W,S=new W,g=new W}d||(m=0,l=0,p=0,b=0);let T=a.extractPoints(h),A=T.shape,C=T.holes;if(!As.isClockWise(A)){A=A.reverse();for(let pt=0,Y=C.length;pt<Y;pt++){let P=C[pt];As.isClockWise(P)&&(C[pt]=P.reverse())}}function N(pt){let P=10000000000000001e-36,J=pt[0];for(let tt=1;tt<=pt.length;tt++){let Mt=tt%pt.length,Q=pt[Mt],yt=Q.x-J.x,Lt=Q.y-J.y,G=yt*yt+Lt*Lt,Wt=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(J.x),Math.abs(J.y)),Xt=P*Wt*Wt;if(G<=Xt){pt.splice(Mt,1),tt--;continue}J=Q}}N(A),C.forEach(N);let B=C.length,F=A;for(let pt=0;pt<B;pt++){let Y=C[pt];A=A.concat(Y)}function z(pt,Y,P){return Y||xe("ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(Y,P)}let k=A.length;function Z(pt,Y,P){let J,tt,Mt,Q=pt.x-Y.x,yt=pt.y-Y.y,Lt=P.x-pt.x,G=P.y-pt.y,Wt=Q*Q+yt*yt,Xt=Q*G-yt*Lt;if(Math.abs(Xt)>Number.EPSILON){let I=Math.sqrt(Wt),E=Math.sqrt(Lt*Lt+G*G),$=Y.x-yt/I,it=Y.y+Q/I,ft=P.x-G/E,Vt=P.y+Lt/E,$t=((ft-$)*G-(Vt-it)*Lt)/(Q*G-yt*Lt);J=$+Q*$t-pt.x,tt=it+yt*$t-pt.y;let Tt=J*J+tt*tt;if(Tt<=2)return new Dt(J,tt);Mt=Math.sqrt(Tt/2)}else{let I=!1;Q>Number.EPSILON?Lt>Number.EPSILON&&(I=!0):Q<-Number.EPSILON?Lt<-Number.EPSILON&&(I=!0):Math.sign(yt)===Math.sign(G)&&(I=!0),I?(J=-yt,tt=Q,Mt=Math.sqrt(Wt)):(J=Q,tt=yt,Mt=Math.sqrt(Wt/2))}return new Dt(J/Mt,tt/Mt)}let ht=[];for(let pt=0,Y=F.length,P=Y-1,J=pt+1;pt<Y;pt++,P++,J++)P===Y&&(P=0),J===Y&&(J=0),ht[pt]=Z(F[pt],F[P],F[J]);let vt=[],ot,Et=ht.concat();for(let pt=0,Y=B;pt<Y;pt++){let P=C[pt];ot=[];for(let J=0,tt=P.length,Mt=tt-1,Q=J+1;J<tt;J++,Mt++,Q++)Mt===tt&&(Mt=0),Q===tt&&(Q=0),ot[J]=Z(P[J],P[Mt],P[Q]);vt.push(ot),Et=Et.concat(ot)}let rt;if(m===0)rt=As.triangulateShape(F,C);else{let pt=[],Y=[];for(let P=0;P<m;P++){let J=P/m,tt=l*Math.cos(J*Math.PI/2),Mt=p*Math.sin(J*Math.PI/2)+b;for(let Q=0,yt=F.length;Q<yt;Q++){let Lt=z(F[Q],ht[Q],Mt);xt(Lt.x,Lt.y,-tt),J===0&&pt.push(Lt)}for(let Q=0,yt=B;Q<yt;Q++){let Lt=C[Q];ot=vt[Q];let G=[];for(let Wt=0,Xt=Lt.length;Wt<Xt;Wt++){let I=z(Lt[Wt],ot[Wt],Mt);xt(I.x,I.y,-tt),J===0&&G.push(I)}J===0&&Y.push(G)}}rt=As.triangulateShape(pt,Y)}let gt=rt.length,K=p+b;for(let pt=0;pt<k;pt++){let Y=d?z(A[pt],Et[pt],K):A[pt];v?(S.copy(w.normals[0]).multiplyScalar(Y.x),M.copy(w.binormals[0]).multiplyScalar(Y.y),g.copy(y[0]).add(S).add(M),xt(g.x,g.y,g.z)):xt(Y.x,Y.y,0)}for(let pt=1;pt<=u;pt++)for(let Y=0;Y<k;Y++){let P=d?z(A[Y],Et[Y],K):A[Y];v?(S.copy(w.normals[pt]).multiplyScalar(P.x),M.copy(w.binormals[pt]).multiplyScalar(P.y),g.copy(y[pt]).add(S).add(M),xt(g.x,g.y,g.z)):xt(P.x,P.y,f/u*pt)}for(let pt=m-1;pt>=0;pt--){let Y=pt/m,P=l*Math.cos(Y*Math.PI/2),J=p*Math.sin(Y*Math.PI/2)+b;for(let tt=0,Mt=F.length;tt<Mt;tt++){let Q=z(F[tt],ht[tt],J);xt(Q.x,Q.y,f+P)}for(let tt=0,Mt=C.length;tt<Mt;tt++){let Q=C[tt];ot=vt[tt];for(let yt=0,Lt=Q.length;yt<Lt;yt++){let G=z(Q[yt],ot[yt],J);v?xt(G.x,G.y+y[u-1].y,y[u-1].x+P):xt(G.x,G.y,f+P)}}}X(),at();function X(){let pt=s.length/3;if(d){let Y=0,P=k*Y;for(let J=0;J<gt;J++){let tt=rt[J];wt(tt[2]+P,tt[1]+P,tt[0]+P)}Y=u+m*2,P=k*Y;for(let J=0;J<gt;J++){let tt=rt[J];wt(tt[0]+P,tt[1]+P,tt[2]+P)}}else{for(let Y=0;Y<gt;Y++){let P=rt[Y];wt(P[2],P[1],P[0])}for(let Y=0;Y<gt;Y++){let P=rt[Y];wt(P[0]+k*u,P[1]+k*u,P[2]+k*u)}}i.addGroup(pt,s.length/3-pt,0)}function at(){let pt=s.length/3,Y=0;j(F,Y),Y+=F.length;for(let P=0,J=C.length;P<J;P++){let tt=C[P];j(tt,Y),Y+=tt.length}i.addGroup(pt,s.length/3-pt,1)}function j(pt,Y){let P=pt.length;for(;--P>=0;){let J=P,tt=P-1;tt<0&&(tt=pt.length-1);for(let Mt=0,Q=u+m*2;Mt<Q;Mt++){let yt=k*Mt,Lt=k*(Mt+1),G=Y+J+yt,Wt=Y+tt+yt,Xt=Y+tt+Lt,I=Y+J+Lt;Ut(G,Wt,Xt,I)}}}function xt(pt,Y,P){c.push(pt),c.push(Y),c.push(P)}function wt(pt,Y,P){qt(pt),qt(Y),qt(P);let J=s.length/3,tt=_.generateTopUV(i,s,J-3,J-2,J-1);It(tt[0]),It(tt[1]),It(tt[2])}function Ut(pt,Y,P,J){qt(pt),qt(Y),qt(J),qt(Y),qt(P),qt(J);let tt=s.length/3,Mt=_.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);It(Mt[0]),It(Mt[1]),It(Mt[3]),It(Mt[1]),It(Mt[2]),It(Mt[3])}function qt(pt){s.push(c[pt*3+0]),s.push(c[pt*3+1]),s.push(c[pt*3+2])}function It(pt){r.push(pt.x),r.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return D2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ql[s.type]().fromJSON(s)),new n(i,t.options)}},L2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],h=t[s*3],u=t[s*3+1];return[new Dt(r,o),new Dt(a,c),new Dt(h,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[i*3],u=t[i*3+1],f=t[i*3+2],d=t[s*3],l=t[s*3+1],p=t[s*3+2],b=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-u)<Math.abs(o-h)?[new Dt(o,1-c),new Dt(h,1-f),new Dt(d,1-p),new Dt(b,1-x)]:[new Dt(a,1-c),new Dt(u,1-f),new Dt(l,1-p),new Dt(m,1-x)]}};function D2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var eo=class n extends tc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},wn=class n extends ln{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/e,f=new W,d=new Dt,l=new W,p=new W,b=new W,m=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,l.x=x*1,l.y=-m,l.z=x*0,b.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(b.x,b.y,b.z);break;default:m=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,l.x=x*1,l.y=-m,l.z=x*0,p.copy(l),l.x+=b.x,l.y+=b.y,l.z+=b.z,l.normalize(),c.push(l.x,l.y,l.z),b.copy(p)}for(let _=0;_<=e;_++){let y=i+_*u*s,v=Math.sin(y),w=Math.cos(y);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*v,f.y=t[M].y,f.z=t[M].x*w,o.push(f.x,f.y,f.z),d.x=_/e,d.y=M/(t.length-1),a.push(d.x,d.y);let S=c[3*M+0]*v,g=c[3*M+1],T=c[3*M+0]*w;h.push(S,g,T)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,w=v,M=v+t.length,S=v+t.length+1,g=v+1;r.push(w,M,g),r.push(S,g,M)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ne=class n extends ln{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),h=a+1,u=c+1,f=t/a,d=e/c,l=[],p=[],b=[],m=[];for(let x=0;x<u;x++){let _=x*d-o;for(let y=0;y<h;y++){let v=y*f-r;p.push(v,-_,0),b.push(0,0,1),m.push(y/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let _=0;_<a;_++){let y=_+h*x,v=_+h*(x+1),w=_+1+h*(x+1),M=_+1+h*x;l.push(y,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(b,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},hs=class n extends ln{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],h=[],u=[],f=t,d=(e-t)/s,l=new W,p=new Dt;for(let b=0;b<=s;b++){for(let m=0;m<=i;m++){let x=r+m/i*o;l.x=f*Math.cos(x),l.y=f*Math.sin(x),c.push(l.x,l.y,l.z),h.push(0,0,1),p.x=(l.x/e+1)/2,p.y=(l.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let b=0;b<s;b++){let m=b*(i+1);for(let x=0;x<i;x++){let _=x+m,y=_,v=_+i+1,w=_+i+2,M=_+1;a.push(y,v,M),a.push(v,w,M)}}this.setIndex(a),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$o=class n extends ln{constructor(t=new mn([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function h(u){let f=s.length/3,d=u.extractPoints(e),l=d.shape,p=d.holes;As.isClockWise(l)===!1&&(l=l.reverse());for(let m=0,x=p.length;m<x;m++){let _=p[m];As.isClockWise(_)===!0&&(p[m]=_.reverse())}let b=As.triangulateShape(l,p);for(let m=0,x=p.length;m<x;m++){let _=p[m];l=l.concat(_)}for(let m=0,x=l.length;m<x;m++){let _=l[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,x=b.length;m<x;m++){let _=b[m],y=_[0]+f,v=_[1]+f,w=_[2]+f;i.push(y,v,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return N2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function N2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ge=class n extends ln{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new W,d=new W,l=[],p=[],b=[],m=[];for(let x=0;x<=i;x++){let _=[],y=x/i,v=o+y*a,w=t*Math.cos(v),M=Math.sqrt(t*t-w*w),S=0;x===0&&o===0?S=.5/e:x===i&&c===Math.PI&&(S=-.5/e);for(let g=0;g<=e;g++){let T=g/e,A=s+T*r;f.x=-M*Math.cos(A),f.y=w,f.z=M*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),m.push(T+S,1-y),_.push(h++)}u.push(_)}for(let x=0;x<i;x++)for(let _=0;_<e;_++){let y=u[x][_+1],v=u[x][_],w=u[x+1][_],M=u[x+1][_+1];(x!==0||o>0)&&l.push(y,v,M),(x!==i-1||c<Math.PI)&&l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(b,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oe=class n extends ln{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],f=[],d=new W,l=new W,p=new W;for(let b=0;b<=i;b++){let m=o+b/i*a;for(let x=0;x<=s;x++){let _=x/s*r;l.x=(t+e*Math.cos(m))*Math.cos(_),l.y=(t+e*Math.cos(m))*Math.sin(_),l.z=e*Math.sin(m),h.push(l.x,l.y,l.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(l,d).normalize(),u.push(p.x,p.y,p.z),f.push(x/s),f.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=s;m++){let x=(s+1)*b+m-1,_=(s+1)*(b-1)+m-1,y=(s+1)*(b-1)+m,v=(s+1)*b+m;c.push(x,_,v),c.push(_,y,v)}this.setIndex(c),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ri=class n extends ln{constructor(t=new rc(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,c=new W,h=new Dt,u=new W,f=[],d=[],l=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(l,2));function b(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),x()}function m(y){u=t.getPointAt(y/e,u);let v=o.normals[y],w=o.binormals[y];for(let M=0;M<=s;M++){let S=M/s*Math.PI*2,g=Math.sin(S),T=-Math.cos(S);c.x=T*v.x+g*w.x,c.y=T*v.y+g*w.y,c.z=T*v.z+g*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function x(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let w=(s+1)*(y-1)+(v-1),M=(s+1)*y+(v-1),S=(s+1)*y+v,g=(s+1)*(y-1)+v;p.push(w,M,g),p.push(M,S,g)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)h.x=y/e,h.y=v/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ql[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function so(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(T0(s))s.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(T0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function oi(n){let t={};for(let e=0;e<n.length;e++){let i=so(n[e]);for(let s in i)t[s]=i[s]}return t}function T0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function U2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $u(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var vp={clone:so,merge:oi},F2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F2,this.fragmentShader=B2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=so(t.uniforms),this.uniformsGroups=U2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jl=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},no=class extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qn=class extends ls{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new re(16777215),this.specular=new re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ni=class extends ls{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$l=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kl=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Al(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}var Pr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jl=class extends Pr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=t,a=2*e-i;break;case vu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _u:o=t,c=2*i-e;break;case vu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,l=this._weightNext,p=(i-e)/(s-e),b=p*p,m=b*p,x=-d*m+2*d*b-d*p,_=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,y=(-1-l)*m+(1.5+l)*b+.5*p,v=l*m-l*b;for(let w=0;w!==a;++w)r[w]=x*o[u+w]+_*o[h+w]+y*o[c+w]+v*o[f+w];return r}},Ql=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=(i-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*f+o[c+d]*u;return r}},th=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eh=class extends Pr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-e)/(s-e),b=1-p;for(let m=0;m!==a;++m)r[m]=o[h+m]*b+o[c+m]*p;return r}let d=a*2,l=t-1;for(let p=0;p!==a;++p){let b=o[h+p],m=o[c+p],x=l*d+p*2,_=f[x],y=f[x+1],v=t*d+p*2,w=u[v],M=u[v+1],S=(i-e)/(s-e),g,T,A,C,R;for(let N=0;N<8;N++){g=S*S,T=g*S,A=1-S,C=A*A,R=C*A;let F=R*e+3*C*S*_+3*A*g*w+T*s-i;if(Math.abs(F)<1e-10)break;let z=3*C*(_-e)+6*A*S*(w-_)+3*g*(s-w);if(Math.abs(z)<1e-10)break;S=S-F/z,S=Math.max(0,Math.min(1,S))}r[p]=R*b+3*C*S*y+3*A*g*M+T*m}return r}},Ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Al(e,this.TimeBufferType),this.values=Al(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Al(t.times,Array),values:Al(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case zl:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break;case xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ye("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){xe("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){xe("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Am(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){xe("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,l=f+i;for(let p=0;p!==i;++p){let b=e[f+p];if(b!==e[d+p]||b!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let l=0;l!==i;++l)e[d+l]=e[f+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=zl;var Ir=class extends Ui{constructor(t,e,i){super(t,e,i)}};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=za;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};nh.prototype.ValueTypeName="color";var ih=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};ih.prototype.ValueTypeName="number";var sh=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Xi.slerpFlat(r,0,o,h-a,o,h,c);return r}},fc=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}};fc.prototype.ValueTypeName="quaternion";fc.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Ui{constructor(t,e,i){super(t,e,i)}};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=za;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};rh.prototype.ValueTypeName="vector";var oh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let l=h[f],p=h[f+1];if(l.global&&(l.lastIndex=0),l.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mp=new oh,ah=class{constructor(t){this.manager=t!==void 0?t:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends Rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fi=class extends Ko{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gu=new Re,A0=new W,E0=new W,ch=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;A0.setFromMatrixPosition(t.matrixWorld),e.position.copy(A0),E0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(E0),e.updateMatrixWorld(),gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Oo||e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},El=new W,Cl=new Xi,ws=new W,uc=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=as,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(El,Cl,ws),ws.x===1&&ws.y===1&&ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Cl,ws.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(El,Cl,ws),ws.x===1&&ws.y===1&&ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Cl,ws.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ar=new W,C0=new Dt,R0=new Dt,cn=class extends uc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ar.x,Ar.y).multiplyScalar(-t/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-t/Ar.z)}getViewSize(t,e){return this.getViewBounds(t,C0,R0),e.subVectors(R0,C0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Tu=class extends ch{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},nr=class extends Ko{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},jo=class extends uc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Au=class extends ch{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bi=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Au}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Uo=-90,Fo=1,lh=class extends Rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Uo,Fo,t,e);s.layers=this.layers,this.add(s);let r=new cn(Uo,Fo,t,e);r.layers=this.layers,this.add(r);let o=new cn(Uo,Fo,t,e);o.layers=this.layers,this.add(o);let a=new cn(Uo,Fo,t,e);a.layers=this.layers,this.add(a);let c=new cn(Uo,Fo,t,e);c.layers=this.layers,this.add(c);let h=new cn(Uo,Fo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===as)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,l),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},hh=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ku="\\[\\]\\.:\\/",O2=new RegExp("["+Ku+"]","g"),ju="[^"+Ku+"]",z2="[^"+Ku.replace("\\.","")+"]",k2=/((?:WC+[\/:])*)/.source.replace("WC",ju),G2=/(WCOD+)?/.source.replace("WCOD",z2),V2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),H2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),W2=new RegExp("^"+k2+G2+V2+H2+"$"),X2=["material","materials","bones","map"],Eu=class{constructor(t,e,i){let s=i||an.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},an=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O2,"")}static parseTrackName(t){let e=W2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);X2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Eu;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y_=new Float32Array(1);var P0=new Re,ir=class{constructor(t,e,i=0,s=1/0){this.ray=new $a(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):xe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return P0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(P0),this}intersectObject(t,e=!0,i=[]){return Cu(t,this,i,e),i.sort(I0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Cu(t[s],this,i,e);return i.sort(I0),i}};function I0(n,t){return n.distance-t.distance}function Cu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Cu(r[o],t,e,!0)}}var Ru=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Qu(n,t,e,i){let s=Y2(i);switch(e){case Xu:return n*t;case xh:return n*t/s.components*s.byteLength;case yh:return n*t/s.components*s.byteLength;case Fr:return n*t*2/s.components*s.byteLength;case _h:return n*t*2/s.components*s.byteLength;case Yu:return n*t*3/s.components*s.byteLength;case qi:return n*t*4/s.components*s.byteLength;case vh:return n*t*4/s.components*s.byteLength;case gc:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yc:case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bh:case wh:return Math.max(n,16)*Math.max(t,8)/4;case Mh:case Sh:return Math.max(n,8)*Math.max(t,8)/2;case Th:case Ah:case Ch:case Rh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Eh:case vc:case Ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case zh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xh:case Yh:case qh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zh:case Jh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Mc:case $h:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y2(n){switch(n){case Si:case Gu:return{byteLength:1,components:1};case ta:case Vu:case Ds:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case us:case ph:case Yi:return{byteLength:4,components:1};case Hu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Wp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function K2(n){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),a.onUploadCallback();let l;if(h instanceof Float32Array)l=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)l=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=n.HALF_FLOAT:l=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=n.SHORT;else if(h instanceof Uint32Array)l=n.UNSIGNED_INT;else if(h instanceof Int32Array)l=n.INT;else if(h instanceof Int8Array)l=n.BYTE;else if(h instanceof Uint8Array)l=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,a),f.length===0)n.bufferSubData(h,0,u);else{f.sort((l,p)=>l.start-p.start);let d=0;for(let l=1;l<f.length;l++){let p=f[d],b=f[l];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,f[d]=b)}f.length=d+1;for(let l=0,p=f.length;l<p;l++){let b=f[l];n.bufferSubData(h,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var j2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q2=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,$g=`uniform sampler2D dfgLUT;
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
}`,Kg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t3=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,e3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c3=`#if defined( USE_POINTS_UV )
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
#endif`,l3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p3=`#ifdef USE_MORPHTARGETS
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
#endif`,m3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M3=`#ifdef USE_NORMALMAP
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
#endif`,b3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B3=`float getShadowMask() {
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
}`,O3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z3=`#ifdef USE_SKINNING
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
#endif`,k3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G3=`#ifdef USE_SKINNING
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
#endif`,V3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y3=`#ifdef USE_TRANSMISSION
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
#endif`,q3=`#ifdef USE_TRANSMISSION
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
#endif`,Z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q3=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,rx=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,fx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,_x=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Tx=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Rx=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:j2,alphahash_pars_fragment:Q2,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:og,batching_vertex:ag,begin_vertex:cg,beginnormal_vertex:lg,bsdfs:hg,iridescence_fragment:fg,bumpmap_pars_fragment:ug,clipping_planes_fragment:dg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:yg,color_pars_vertex:_g,color_vertex:vg,common:Mg,cube_uv_reflection_fragment:bg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:wg,displacementmap_vertex:Tg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Eg,colorspace_fragment:Cg,colorspace_pars_fragment:Rg,envmap_fragment:Pg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Lg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ng,fog_vertex:Ug,fog_pars_vertex:Fg,fog_fragment:Bg,fog_pars_fragment:Og,gradientmap_pars_fragment:zg,lightmap_pars_fragment:kg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Hg,lights_toon_fragment:Xg,lights_toon_pars_fragment:Yg,lights_phong_fragment:qg,lights_phong_pars_fragment:Zg,lights_physical_fragment:Jg,lights_physical_pars_fragment:$g,lights_fragment_begin:Kg,lights_fragment_maps:jg,lights_fragment_end:Qg,lightprobes_pars_fragment:t3,logdepthbuf_fragment:e3,logdepthbuf_pars_fragment:n3,logdepthbuf_pars_vertex:i3,logdepthbuf_vertex:s3,map_fragment:r3,map_pars_fragment:o3,map_particle_fragment:a3,map_particle_pars_fragment:c3,metalnessmap_fragment:l3,metalnessmap_pars_fragment:h3,morphinstance_vertex:f3,morphcolor_vertex:u3,morphnormal_vertex:d3,morphtarget_pars_vertex:p3,morphtarget_vertex:m3,normal_fragment_begin:g3,normal_fragment_maps:x3,normal_pars_fragment:y3,normal_pars_vertex:_3,normal_vertex:v3,normalmap_pars_fragment:M3,clearcoat_normal_fragment_begin:b3,clearcoat_normal_fragment_maps:S3,clearcoat_pars_fragment:w3,iridescence_pars_fragment:T3,opaque_fragment:A3,packing:E3,premultiplied_alpha_fragment:C3,project_vertex:R3,dithering_fragment:P3,dithering_pars_fragment:I3,roughnessmap_fragment:L3,roughnessmap_pars_fragment:D3,shadowmap_pars_fragment:N3,shadowmap_pars_vertex:U3,shadowmap_vertex:F3,shadowmask_pars_fragment:B3,skinbase_vertex:O3,skinning_pars_vertex:z3,skinning_vertex:k3,skinnormal_vertex:G3,specularmap_fragment:V3,specularmap_pars_fragment:H3,tonemapping_fragment:W3,tonemapping_pars_fragment:X3,transmission_fragment:Y3,transmission_pars_fragment:q3,uv_pars_fragment:Z3,uv_pars_vertex:J3,uv_vertex:$3,worldpos_vertex:K3,background_vert:j3,background_frag:Q3,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:nx,cube_frag:ix,depth_vert:sx,depth_frag:rx,distance_vert:ox,distance_frag:ax,equirect_vert:cx,equirect_frag:lx,linedashed_vert:hx,linedashed_frag:fx,meshbasic_vert:ux,meshbasic_frag:dx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:xx,meshnormal_vert:yx,meshnormal_frag:_x,meshphong_vert:vx,meshphong_frag:Mx,meshphysical_vert:bx,meshphysical_frag:Sx,meshtoon_vert:wx,meshtoon_frag:Tx,points_vert:Ax,points_frag:Ex,shadow_vert:Cx,shadow_frag:Rx,sprite_vert:Px,sprite_frag:Ix},he={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},Us={basic:{uniforms:oi([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:oi([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:oi([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:oi([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:oi([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new re(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:oi([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:oi([he.points,he.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:oi([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:oi([he.common,he.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:oi([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:oi([he.sprite,he.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:oi([he.common,he.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:oi([he.lights,he.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Us.physical={uniforms:oi([Us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Qh={r:0,b:0,g:0},Lx=new Re,Xp=new Te;Xp.set(-1,0,0,0,1,0,0,0,1);function Dx(n,t,e,i,s,r){let o=new re(0),a=s===!0?0:1,c,h,u=null,f=0,d=null;function l(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let v=_.backgroundBlurriness>0;y=t.get(y,v)}return y}function p(_){let y=!1,v=l(_);v===null?m(o,a):v&&v.isColor&&(m(v,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(_,y){let v=l(y);v&&(v.isCubeTexture||v.mapping===pc)?(h===void 0&&(h=new Ke(new Pe(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:so(Us.backgroundCube.uniforms),vertexShader:Us.backgroundCube.vertexShader,fragmentShader:Us.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Xp),h.material.toneMapped=Be.getTransfer(v.colorSpace)!==Ze,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ke(new ne(2,2),new gn({name:"BackgroundMaterial",uniforms:so(Us.background.uniforms),vertexShader:Us.background.vertexShader,fragmentShader:Us.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Be.getTransfer(v.colorSpace)!==Ze,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(Qh,$u(n)),e.buffers.color.setClear(Qh.r,Qh.g,Qh.b,y,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:b,dispose:x}}function Nx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(C,R,N,B,F){let z=!1,k=f(C,B,N,R);r!==k&&(r=k,h(r.object)),z=l(C,B,N,F),z&&p(C,B,N,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(C,R,N,B),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function h(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function f(C,R,N,B){let F=B.wireframe===!0,z=i[R.id];z===void 0&&(z={},i[R.id]=z);let k=C.isInstancedMesh===!0?C.id:0,Z=z[k];Z===void 0&&(Z={},z[k]=Z);let ht=Z[N.id];ht===void 0&&(ht={},Z[N.id]=ht);let vt=ht[F];return vt===void 0&&(vt=d(c()),ht[F]=vt),vt}function d(C){let R=[],N=[],B=[];for(let F=0;F<e;F++)R[F]=0,N[F]=0,B[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:B,object:C,attributes:{},index:null}}function l(C,R,N,B){let F=r.attributes,z=R.attributes,k=0,Z=N.getAttributes();for(let ht in Z)if(Z[ht].location>=0){let ot=F[ht],Et=z[ht];if(Et===void 0&&(ht==="instanceMatrix"&&C.instanceMatrix&&(Et=C.instanceMatrix),ht==="instanceColor"&&C.instanceColor&&(Et=C.instanceColor)),ot===void 0||ot.attribute!==Et||Et&&ot.data!==Et.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function p(C,R,N,B){let F={},z=R.attributes,k=0,Z=N.getAttributes();for(let ht in Z)if(Z[ht].location>=0){let ot=z[ht];ot===void 0&&(ht==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),ht==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor));let Et={};Et.attribute=ot,ot&&ot.data&&(Et.data=ot.data),F[ht]=Et,k++}r.attributes=F,r.attributesNum=k,r.index=B}function b(){let C=r.newAttributes;for(let R=0,N=C.length;R<N;R++)C[R]=0}function m(C){x(C,0)}function x(C,R){let N=r.newAttributes,B=r.enabledAttributes,F=r.attributeDivisors;N[C]=1,B[C]===0&&(n.enableVertexAttribArray(C),B[C]=1),F[C]!==R&&(n.vertexAttribDivisor(C,R),F[C]=R)}function _(){let C=r.newAttributes,R=r.enabledAttributes;for(let N=0,B=R.length;N<B;N++)R[N]!==C[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function y(C,R,N,B,F,z,k){k===!0?n.vertexAttribIPointer(C,R,N,F,z):n.vertexAttribPointer(C,R,N,B,F,z)}function v(C,R,N,B){b();let F=B.attributes,z=N.getAttributes(),k=R.defaultAttributeValues;for(let Z in z){let ht=z[Z];if(ht.location>=0){let vt=F[Z];if(vt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),vt!==void 0){let ot=vt.normalized,Et=vt.itemSize,rt=t.get(vt);if(rt===void 0)continue;let gt=rt.buffer,K=rt.type,X=rt.bytesPerElement,at=K===n.INT||K===n.UNSIGNED_INT||vt.gpuType===ph;if(vt.isInterleavedBufferAttribute){let j=vt.data,xt=j.stride,wt=vt.offset;if(j.isInstancedInterleavedBuffer){for(let Ut=0;Ut<ht.locationSize;Ut++)x(ht.location+Ut,j.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ut=0;Ut<ht.locationSize;Ut++)m(ht.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,gt);for(let Ut=0;Ut<ht.locationSize;Ut++)y(ht.location+Ut,Et/ht.locationSize,K,ot,xt*X,(wt+Et/ht.locationSize*Ut)*X,at)}else{if(vt.isInstancedBufferAttribute){for(let j=0;j<ht.locationSize;j++)x(ht.location+j,vt.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let j=0;j<ht.locationSize;j++)m(ht.location+j);n.bindBuffer(n.ARRAY_BUFFER,gt);for(let j=0;j<ht.locationSize;j++)y(ht.location+j,Et/ht.locationSize,K,ot,Et*X,Et/ht.locationSize*j*X,at)}}else if(k!==void 0){let ot=k[Z];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(ht.location,ot);break;case 3:n.vertexAttrib3fv(ht.location,ot);break;case 4:n.vertexAttrib4fv(ht.location,ot);break;default:n.vertexAttrib1fv(ht.location,ot)}}}}_()}function w(){T();for(let C in i){let R=i[C];for(let N in R){let B=R[N];for(let F in B){let z=B[F];for(let k in z)u(z[k].object),delete z[k];delete B[F]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let R=i[C.id];for(let N in R){let B=R[N];for(let F in B){let z=B[F];for(let k in z)u(z[k].object),delete z[k];delete B[F]}}delete i[C.id]}function S(C){for(let R in i){let N=i[R];for(let B in N){let F=N[B];if(F[C.id]===void 0)continue;let z=F[C.id];for(let k in z)u(z[k].object),delete z[k];delete F[C.id]}}}function g(C){for(let R in i){let N=i[R],B=C.isInstancedMesh===!0?C.id:0,F=N[B];if(F!==void 0){for(let z in F){let k=F[z];for(let Z in k)u(k[Z].object),delete k[Z];delete F[z]}delete N[B],Object.keys(N).length===0&&delete i[R]}}}function T(){A(),o=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:g,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function Ux(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let l=0;l<u;l++)d+=h[l];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==qi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let g=S===Ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Si&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Yi&&!g)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(ye("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let l=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:l,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:w,samples:M}}function Bx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new vi,a=new Te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let l=f.length!==0||d||i!==0||s;return s=d,i=f.length,l},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,l){let p=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,x=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):h();else{let _=r?0:i,y=_*4,v=x.clippingState||null;c.value=v,v=u(p,d,y,l);for(let w=0;w!==y;++w)v[w]=e[w];x.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,l,p){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let x=l+b*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,v=l;y!==b;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Br=4,bp=[.125,.215,.35,.446,.526,.582],ro=20,Ox=256,bc=new jo,Sp=new re,td=null,ed=0,nd=0,id=!1,zx=new W,ef=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=zx}=r;td=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(td,ed,nd),this._renderer.xr.enabled=id,t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Dr||t.mapping===io?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),td=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Ds,format:qi,colorSpace:ka,depthBuffer:!1},s=wp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wp(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=kx(r)),this._blurMaterial=Vx(r,t,e),this._ggxMaterial=Gx(r,t,e)}return s}_compileMaterial(t){let e=new Ke(new ln,t);this._renderer.compile(e,bc)}_sceneToCubeUV(t,e,i,s,r){let c=new cn(90,1,e,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,l=f.toneMapping;f.getClearColor(Sp),f.toneMapping=fs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ke(new Pe,new Se({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,m=b.material,x=!1,_=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,x=!0):(m.color.copy(Sp),x=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,h[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):v===1?(c.up.set(0,0,h[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,h[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let w=this._cubeSize;ia(s,v*w,y>2?w:0,w,w),f.setRenderTarget(s),x&&f.render(b,c),f.render(t,c)}f.toneMapping=l,f.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Dr||t.mapping===io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ia(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,bc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,h=i/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(h*h-u*u),d=0+h*1.25,l=f*d,{_lodMax:p}=this,b=this._sizeLods[i],m=3*b*(i>p-Br?i-p+Br:0),x=4*(this._cubeSize-b);c.envMap.value=t.texture,c.roughness.value=l,c.mipInt.value=p-e,ia(r,m,x,3*b,2*b),s.setRenderTarget(r),s.render(a,bc),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-i,ia(t,m,x,3*b,2*b),s.setRenderTarget(t),s.render(a,bc)}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&xe("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=h;let d=h.uniforms,l=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*ro-1),b=r/p,m=isFinite(r)?1+Math.floor(u*b):ro;m>ro&&ye(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ro}`);let x=[],_=0;for(let S=0;S<ro;++S){let g=S/b,T=Math.exp(-g*g/2);x.push(T),S===0?_+=T:S<m&&(_+=2*T)}for(let S=0;S<x.length;S++)x[S]=x[S]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=x,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;let v=this._sizeLods[s],w=3*v*(s>y-Br?s-y+Br:0),M=4*(this._cubeSize-v);ia(e,w,M,3*v,2*v),c.setRenderTarget(e),c.render(f,bc)}};function kx(n){let t=[],e=[],i=[],s=n,r=n-Br+1+bp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Br?c=bp[o-n+Br-1]:o===0&&(c=0),e.push(c);let h=1/(a-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],l=6,p=6,b=3,m=2,x=1,_=new Float32Array(b*p*l),y=new Float32Array(m*p*l),v=new Float32Array(x*p*l);for(let M=0;M<l;M++){let S=M%3*2/3-1,g=M>2?0:-1,T=[S,g,0,S+2/3,g,0,S+2/3,g+1,0,S,g,0,S+2/3,g+1,0,S,g+1,0];_.set(T,b*p*M),y.set(d,m*p*M);let A=[M,M,M,M,M,M];v.set(A,x*p*M)}let w=new ln;w.setAttribute("position",new Cn(_,b)),w.setAttribute("uv",new Cn(y,m)),w.setAttribute("faceIndex",new Cn(v,x)),i.push(new Ke(w,null)),s>Br&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function wp(n,t,e){let i=new Ii(n,t,e);return i.texture.mapping=pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Gx(n,t,e){return new gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ox,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sf(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Vx(n,t,e){let i=new Float32Array(ro),s=new W(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:ro,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sf(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Tp(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sf(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Ap(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function sf(){return`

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
	`}var nf=class extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:so(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:Ls});r.uniforms.tEquirect.value=e;let o=new Ke(s,r),a=e.minFilter;return e.minFilter===Nr&&(e.minFilter=kn),new lh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function Hx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,l=!1){return d==null?null:l?o(d):r(d)}function r(d){if(d&&d.isTexture){let l=d.mapping;if(l===fh||l===uh)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new nf(p.height);return b.fromEquirectangularTexture(n,d),t.set(d,b),d.addEventListener("dispose",h),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let l=d.mapping,p=l===fh||l===uh,b=l===Dr||l===io;if(p||b){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new ef(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||b&&_&&c(_)?(i===null&&(i=new ef(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,l){return l===fh?d.mapping=Dr:l===uh&&(d.mapping=io),d}function c(d){let l=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&l++;return l===p}function h(d){let l=d.target;l.removeEventListener("dispose",h);let p=t.get(l);p!==void 0&&(t.delete(l),p.dispose())}function u(d){let l=d.target;l.removeEventListener("dispose",u);let p=e.get(l);p!==void 0&&(e.delete(l),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Wx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&jr("WebGLRenderer: "+i+" extension not supported."),s}}}function Xx(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let l=r.get(d);l&&(t.remove(l),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let l in d)t.update(d[l],n.ARRAY_BUFFER)}function h(f){let d=[],l=f.index,p=f.attributes.position,b=0;if(p===void 0)return;if(l!==null){let _=l.array;b=l.version;for(let y=0,v=_.length;y<v;y+=3){let w=_[y+0],M=_[y+1],S=_[y+2];d.push(w,M,M,S,S,w)}}else{let _=p.array;b=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let w=y+0,M=y+1,S=y+2;d.push(w,M,M,S,S,w)}}let m=new(p.count>=65535?Za:qa)(d,1);m.version=b;let x=r.get(f);x&&t.remove(x),r.set(f,m)}function u(f){let d=r.get(f);if(d){let l=f.index;l!==null&&d.version<l.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Yx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function h(f,d,l){l!==0&&(n.drawElementsInstanced(i,d,r,f*o,l),e.update(d,i,l))}function u(f,d,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,l);let b=0;for(let m=0;m<l;m++)b+=d[m];e.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function qx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Zx(n,t,e){let i=new WeakMap,s=new Qe;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let T=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;l===!0&&(y=1),p===!0&&(y=2),b===!0&&(y=3);let v=a.attributes.position.count*y,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*w*4*f),S=new Wa(M,v,w,f);S.type=Yi,S.needsUpdate=!0;let g=y*4;for(let A=0;A<f;A++){let C=m[A],R=x[A],N=_[A],B=v*w*4*A;for(let F=0;F<C.count;F++){let z=F*g;l===!0&&(s.fromBufferAttribute(C,F),M[B+z+0]=s.x,M[B+z+1]=s.y,M[B+z+2]=s.z,M[B+z+3]=0),p===!0&&(s.fromBufferAttribute(R,F),M[B+z+4]=s.x,M[B+z+5]=s.y,M[B+z+6]=s.z,M[B+z+7]=0),b===!0&&(s.fromBufferAttribute(N,F),M[B+z+8]=s.x,M[B+z+9]=s.y,M[B+z+10]=s.z,M[B+z+11]=N.itemSize===4?s.w:1)}}d={count:f,texture:S,size:new Dt(v,w)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let l=0;for(let b=0;b<h.length;b++)l+=h[b];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Jx(n,t,e,i,s){let r=new WeakMap;function o(h){let u=s.render.frame,f=h.geometry,d=t.get(h,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==u&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let l=h.skeleton;r.get(l)!==u&&(l.update(),r.set(l,u))}return d}function a(){r=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var $x={[Du]:"LINEAR_TONE_MAPPING",[Nu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[zu]:"NEUTRAL_TONE_MAPPING",[Bu]:"CUSTOM_TONE_MAPPING"};function Kx(n,t,e,i,s,r){let o=new Ii(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new er(t,e):void 0}),a=new Ii(t,e,{type:Ds,depthBuffer:!1,stencilBuffer:!1}),c=new ln;c.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let h=new Jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ke(c,h),f=new jo(-1,1,1,-1,0,1),d=null,l=null,p=!1,b,m=null,x=[],_=!1;this.setSize=function(y,v){o.setSize(y,v),a.setSize(y,v);for(let w=0;w<x.length;w++){let M=x[w];M.setSize&&M.setSize(y,v)}},this.setEffects=function(y){x=y,_=x.length>0&&x[0].isRenderPass===!0;let v=o.width,w=o.height;for(let M=0;M<x.length;M++){let S=x[M];S.setSize&&S.setSize(v,w)}},this.begin=function(y,v){if(p||y.toneMapping===fs&&x.length===0)return!1;if(m=v,v!==null){let w=v.width,M=v.height;(o.width!==w||o.height!==M)&&this.setSize(w,M)}return _===!1&&y.setRenderTarget(o),b=y.toneMapping,y.toneMapping=fs,!0},this.hasRenderPass=function(){return _},this.end=function(y,v){y.toneMapping=b,p=!0;let w=o,M=a;for(let S=0;S<x.length;S++){let g=x[S];if(g.enabled!==!1&&(g.render(y,M,w,v),g.needsSwap!==!1)){let T=w;w=M,M=T}}if(d!==y.outputColorSpace||l!==y.toneMapping){d=y.outputColorSpace,l=y.toneMapping,h.defines={},Be.getTransfer(d)===Ze&&(h.defines.SRGB_TRANSFER="");let S=$x[l];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(m),y.render(u,f),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),c.dispose(),h.dispose()}}var Yp=new Gn,od=new er(1,1),qp=new Wa,Zp=new Hl,Jp=new ja,Ep=[],Cp=[],Rp=new Float32Array(16),Pp=new Float32Array(9),Ip=new Float32Array(4);function ra(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ep[s];if(r===void 0&&(r=new Float32Array(s),Ep[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rf(n,t){let e=Cp[t];e===void 0&&(e=new Int32Array(t),Cp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2fv(this.addr,t),Hn(e,t)}}function t4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;n.uniform3fv(this.addr,t),Hn(e,t)}}function e4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4fv(this.addr,t),Hn(e,t)}}function n4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,i))return;Ip.set(i),n.uniformMatrix2fv(this.addr,!1,Ip),Hn(e,i)}}function i4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,i))return;Pp.set(i),n.uniformMatrix3fv(this.addr,!1,Pp),Hn(e,i)}}function s4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,i))return;Rp.set(i),n.uniformMatrix4fv(this.addr,!1,Rp),Hn(e,i)}}function r4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function o4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2iv(this.addr,t),Hn(e,t)}}function a4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;n.uniform3iv(this.addr,t),Hn(e,t)}}function c4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4iv(this.addr,t),Hn(e,t)}}function l4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function h4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2uiv(this.addr,t),Hn(e,t)}}function f4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;n.uniform3uiv(this.addr,t),Hn(e,t)}}function u4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4uiv(this.addr,t),Hn(e,t)}}function d4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(od.compareFunction=e.isReversedDepthBuffer()?jh:Kh,r=od):r=Yp,e.setTexture2D(t||r,s)}function p4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zp,s)}function m4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Jp,s)}function g4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||qp,s)}function x4(n){switch(n){case 5126:return jx;case 35664:return Qx;case 35665:return t4;case 35666:return e4;case 35674:return n4;case 35675:return i4;case 35676:return s4;case 5124:case 35670:return r4;case 35667:case 35671:return o4;case 35668:case 35672:return a4;case 35669:case 35673:return c4;case 5125:return l4;case 36294:return h4;case 36295:return f4;case 36296:return u4;case 35678:case 36198:case 36298:case 36306:case 35682:return d4;case 35679:case 36299:case 36307:return p4;case 35680:case 36300:case 36308:case 36293:return m4;case 36289:case 36303:case 36311:case 36292:return g4}}function y4(n,t){n.uniform1fv(this.addr,t)}function _4(n,t){let e=ra(t,this.size,2);n.uniform2fv(this.addr,e)}function v4(n,t){let e=ra(t,this.size,3);n.uniform3fv(this.addr,e)}function M4(n,t){let e=ra(t,this.size,4);n.uniform4fv(this.addr,e)}function b4(n,t){let e=ra(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function S4(n,t){let e=ra(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function w4(n,t){let e=ra(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function T4(n,t){n.uniform1iv(this.addr,t)}function A4(n,t){n.uniform2iv(this.addr,t)}function E4(n,t){n.uniform3iv(this.addr,t)}function C4(n,t){n.uniform4iv(this.addr,t)}function R4(n,t){n.uniform1uiv(this.addr,t)}function P4(n,t){n.uniform2uiv(this.addr,t)}function I4(n,t){n.uniform3uiv(this.addr,t)}function L4(n,t){n.uniform4uiv(this.addr,t)}function D4(n,t,e){let i=this.cache,s=t.length,r=rf(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=od:o=Yp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function N4(n,t,e){let i=this.cache,s=t.length,r=rf(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zp,r[o])}function U4(n,t,e){let i=this.cache,s=t.length,r=rf(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jp,r[o])}function F4(n,t,e){let i=this.cache,s=t.length,r=rf(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qp,r[o])}function B4(n){switch(n){case 5126:return y4;case 35664:return _4;case 35665:return v4;case 35666:return M4;case 35674:return b4;case 35675:return S4;case 35676:return w4;case 5124:case 35670:return T4;case 35667:case 35671:return A4;case 35668:case 35672:return E4;case 35669:case 35673:return C4;case 5125:return R4;case 36294:return P4;case 36295:return I4;case 36296:return L4;case 35678:case 36198:case 36298:case 36306:case 35682:return D4;case 35679:case 36299:case 36307:return N4;case 35680:case 36300:case 36308:case 36293:return U4;case 36289:case 36303:case 36311:case 36292:return F4}}var ad=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=x4(e.type)}},cd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B4(e.type)}},ld=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},sd=/(\w+)(\])?(\[|\.)?/g;function Lp(n,t){n.seq.push(t),n.map[t.id]=t}function O4(n,t,e){let i=n.name,s=i.length;for(sd.lastIndex=0;;){let r=sd.exec(i),o=sd.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Lp(e,h===void 0?new ad(a,n,t):new cd(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new ld(a),Lp(e,f)),e=f}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);O4(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Dp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var z4=37297,k4=0;function G4(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Np=new Te;function V4(n){Be._getMatrix(Np,Be.workingColorSpace,n);let t=`mat3( ${Np.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(n)){case Ga:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Up(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+G4(n.getShaderSource(t),a)}else return r}function H4(n,t){let e=V4(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var W4={[Du]:"Linear",[Nu]:"Reinhard",[Uu]:"Cineon",[Fu]:"ACESFilmic",[Ou]:"AgX",[zu]:"Neutral",[Bu]:"Custom"};function X4(n,t){let e=W4[t];return e===void 0?(ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tf=new W;function Y4(){Be.getLuminanceCoefficients(tf);let n=tf.x.toFixed(4),t=tf.y.toFixed(4),e=tf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q4(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wc).join(`
`)}function Z4(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function J4(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function wc(n){return n!==""}function Fp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $4=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(n){return n.replace($4,j4)}var K4=new Map;function j4(n,t){let e=De[t];if(e===void 0){let i=K4.get(t);if(i!==void 0)e=De[i],ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return hd(e)}var Q4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(n){return n.replace(Q4,ty)}function ty(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ey={[Bi]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function ny(n){return ey[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iy={[Dr]:"ENVMAP_TYPE_CUBE",[io]:"ENVMAP_TYPE_CUBE",[pc]:"ENVMAP_TYPE_CUBE_UV"};function sy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":iy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var ry={[io]:"ENVMAP_MODE_REFRACTION"};function oy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ry[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ay={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Q0]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function cy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ay[n.combine]||"ENVMAP_BLENDING_NONE"}function ly(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function hy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ny(e),h=sy(e),u=oy(e),f=cy(e),d=ly(e),l=q4(e),p=Z4(r),b=s.createProgram(),m,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wc).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wc).join(`
`),x.length>0&&(x+=`
`)):(m=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wc).join(`
`),x=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?De.tonemapping_pars_fragment:"",e.toneMapping!==fs?X4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,H4("linearToOutputTexel",e.outputColorSpace),Y4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wc).join(`
`)),o=hd(o),o=Fp(o,e),o=Bp(o,e),a=hd(a),a=Fp(a,e),a=Bp(a,e),o=Op(o),a=Op(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=_+m+o,v=_+x+a,w=Dp(s,s.VERTEX_SHADER,y),M=Dp(s,s.FRAGMENT_SHADER,v);s.attachShader(b,w),s.attachShader(b,M),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function S(C){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(b)||"",N=s.getShaderInfoLog(w)||"",B=s.getShaderInfoLog(M)||"",F=R.trim(),z=N.trim(),k=B.trim(),Z=!0,ht=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,w,M);else{let vt=Up(s,w,"vertex"),ot=Up(s,M,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+vt+`
`+ot)}else F!==""?ye("WebGLProgram: Program Info Log:",F):(z===""||k==="")&&(ht=!1);ht&&(C.diagnostics={runnable:Z,programLog:F,vertexShader:{log:z,prefix:m},fragmentShader:{log:k,prefix:x}})}s.deleteShader(w),s.deleteShader(M),g=new sa(s,b),T=J4(s,b)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(b,z4)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k4++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=M,this}var fy=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ud(t),e.set(t,i)),i}},ud=class{constructor(t){this.id=fy++,this.code=t,this.usedTimes=0}};function uy(n){return n===Fr||n===vc||n===Mc}function dy(n,t,e,i,s,r){let o=new Vo,a=new fd,c=new Set,h=[],u=new Map,f=i.logarithmicDepthBuffer,d=i.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function b(g,T,A,C,R,N){let B=C.fog,F=R.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Z=t.get(g.envMap||z,k),ht=Z&&Z.mapping===pc?Z.image.height:null,vt=l[g.type];g.precision!==null&&(d=i.getMaxPrecision(g.precision),d!==g.precision&&ye("WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));let ot=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Et=ot!==void 0?ot.length:0,rt=0;F.morphAttributes.position!==void 0&&(rt=1),F.morphAttributes.normal!==void 0&&(rt=2),F.morphAttributes.color!==void 0&&(rt=3);let gt,K,X,at;if(vt){let Kt=Us[vt];gt=Kt.vertexShader,K=Kt.fragmentShader}else{gt=g.vertexShader,K=g.fragmentShader;let Kt=a.getVertexShaderStage(g),me=a.getFragmentShaderStage(g);a.update(g,Kt,me),X=Kt.id,at=me.id}let j=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),wt=R.isInstancedMesh===!0,Ut=R.isBatchedMesh===!0,qt=!!g.map,It=!!g.matcap,pt=!!Z,Y=!!g.aoMap,P=!!g.lightMap,J=!!g.bumpMap&&g.wireframe===!1,tt=!!g.normalMap,Mt=!!g.displacementMap,Q=!!g.emissiveMap,yt=!!g.metalnessMap,Lt=!!g.roughnessMap,G=g.anisotropy>0,Wt=g.clearcoat>0,Xt=g.dispersion>0,I=g.iridescence>0,E=g.sheen>0,$=g.transmission>0,it=G&&!!g.anisotropyMap,ft=Wt&&!!g.clearcoatMap,Vt=Wt&&!!g.clearcoatNormalMap,$t=Wt&&!!g.clearcoatRoughnessMap,Tt=I&&!!g.iridescenceMap,At=I&&!!g.iridescenceThicknessMap,Gt=E&&!!g.sheenColorMap,fe=E&&!!g.sheenRoughnessMap,V=!!g.specularMap,nt=!!g.specularColorMap,ct=!!g.specularIntensityMap,Rt=$&&!!g.transmissionMap,Zt=$&&!!g.thicknessMap,q=!!g.gradientMap,Nt=!!g.alphaMap,mt=g.alphaTest>0,Bt=!!g.alphaHash,zt=!!g.extensions,Ct=fs;g.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let Jt={shaderID:vt,shaderType:g.type,shaderName:g.name,vertexShader:gt,fragmentShader:K,defines:g.defines,customVertexShaderID:X,customFragmentShaderID:at,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&R._colorsTexture!==null,instancing:wt,instancingColor:wt&&R.instanceColor!==null,instancingMorph:wt&&R.morphTexture!==null,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:qt,matcap:It,envMap:pt,envMapMode:pt&&Z.mapping,envMapCubeUVHeight:ht,aoMap:Y,lightMap:P,bumpMap:J,normalMap:tt,displacementMap:Mt,emissiveMap:Q,normalMapObjectSpace:tt&&g.normalMapType===ip,normalMapTangentSpace:tt&&g.normalMapType===na,packedNormalMap:tt&&g.normalMapType===na&&uy(g.normalMap.format),metalnessMap:yt,roughnessMap:Lt,anisotropy:G,anisotropyMap:it,clearcoat:Wt,clearcoatMap:ft,clearcoatNormalMap:Vt,clearcoatRoughnessMap:$t,dispersion:Xt,iridescence:I,iridescenceMap:Tt,iridescenceThicknessMap:At,sheen:E,sheenColorMap:Gt,sheenRoughnessMap:fe,specularMap:V,specularColorMap:nt,specularIntensityMap:ct,transmission:$,transmissionMap:Rt,thicknessMap:Zt,gradientMap:q,opaque:g.transparent===!1&&g.blending===Qs&&g.alphaToCoverage===!1,alphaMap:Nt,alphaTest:mt,alphaHash:Bt,combine:g.combine,mapUv:qt&&p(g.map.channel),aoMapUv:Y&&p(g.aoMap.channel),lightMapUv:P&&p(g.lightMap.channel),bumpMapUv:J&&p(g.bumpMap.channel),normalMapUv:tt&&p(g.normalMap.channel),displacementMapUv:Mt&&p(g.displacementMap.channel),emissiveMapUv:Q&&p(g.emissiveMap.channel),metalnessMapUv:yt&&p(g.metalnessMap.channel),roughnessMapUv:Lt&&p(g.roughnessMap.channel),anisotropyMapUv:it&&p(g.anisotropyMap.channel),clearcoatMapUv:ft&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&p(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:At&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:fe&&p(g.sheenRoughnessMap.channel),specularMapUv:V&&p(g.specularMap.channel),specularColorMapUv:nt&&p(g.specularColorMap.channel),specularIntensityMapUv:ct&&p(g.specularIntensityMap.channel),transmissionMapUv:Rt&&p(g.transmissionMap.channel),thicknessMapUv:Zt&&p(g.thicknessMap.channel),alphaMapUv:Nt&&p(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||G),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(qt||Nt),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&tt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:rt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:qt&&g.map.isVideoTexture===!0&&Be.getTransfer(g.map.colorSpace)===Ze,decodeVideoTextureEmissive:Q&&g.emissiveMap.isVideoTexture===!0&&Be.getTransfer(g.emissiveMap.colorSpace)===Ze,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ge,flipSided:g.side===$n,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:zt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&g.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function m(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)T.push(A),T.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(x(T,g),_(T,g),T.push(n.outputColorSpace)),T.push(g.customProgramCacheKey),T.join()}function x(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapCubeUVHeight),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.morphAttributeCount),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbes),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function _(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let T=l[g.type],A;if(T){let C=Us[T];A=vp.clone(C.uniforms)}else A=g.uniforms;return A}function v(g,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new hy(n,T,g,s),h.push(A),u.set(T,A)),A}function w(g){if(--g.usedTimes===0){let T=h.indexOf(g);h[T]=h[h.length-1],h.pop(),u.delete(g.cacheKey),g.destroy()}}function M(g){a.remove(g)}function S(){a.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:y,acquireProgram:v,releaseProgram:w,releaseShaderCache:M,programs:h,dispose:S}}function py(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function my(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function kp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let l=0;return d.isInstancedMesh&&(l+=2),d.isSkinnedMesh&&(l+=1),l}function a(d,l,p,b,m,x){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:l,material:p,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:x},n[t]=_):(_.id=d.id,_.object=d,_.geometry=l,_.material=p,_.materialVariant=o(d),_.groupOrder=b,_.renderOrder=d.renderOrder,_.z=m,_.group=x),t++,_}function c(d,l,p,b,m,x){let _=a(d,l,p,b,m,x);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):e.push(_)}function h(d,l,p,b,m,x){let _=a(d,l,p,b,m,x);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(d,l,p){e.length>1&&e.sort(d||my),i.length>1&&i.sort(l||kp),s.length>1&&s.sort(l||kp),p&&(e.reverse(),i.reverse(),s.reverse())}function f(){for(let d=t,l=n.length;d<l;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:f,sort:u}}function gy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Gp,n.set(i,[o])):s>=r.length?(o=new Gp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function xy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new re};break;case"SpotLight":e={position:new W,direction:new W,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function yy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _y=0;function vy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function My(n){let t=new xy,e=yy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new W);let s=new W,r=new Re,o=new Re;function a(h){let u=0,f=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let l=0,p=0,b=0,m=0,x=0,_=0,y=0,v=0,w=0,M=0,S=0;h.sort(vy);for(let T=0,A=h.length;T<A;T++){let C=h[T],R=C.color,N=C.intensity,B=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Fr?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=R.r*N,f+=R.g*N,d+=R.b*N;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],N);S++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,Z=e.get(C);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,i.directionalShadow[l]=Z,i.directionalShadowMap[l]=F,i.directionalShadowMatrix[l]=C.shadow.matrix,_++}i.directional[l]=z,l++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(R).multiplyScalar(N),z.distance=B,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[b]=z;let k=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,k.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[b]=k.matrix,C.castShadow){let Z=e.get(C);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,i.spotShadow[b]=Z,i.spotShadowMap[b]=F,v++}b++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(R).multiplyScalar(N),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=z,m++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let k=C.shadow,Z=e.get(C);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,Z.shadowCameraNear=k.camera.near,Z.shadowCameraFar=k.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=C.shadow.matrix,y++}i.point[p]=z,p++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(N),z.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[x]=z,x++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let g=i.hash;(g.directionalLength!==l||g.pointLength!==p||g.spotLength!==b||g.rectAreaLength!==m||g.hemiLength!==x||g.numDirectionalShadows!==_||g.numPointShadows!==y||g.numSpotShadows!==v||g.numSpotMaps!==w||g.numLightProbes!==S)&&(i.directional.length=l,i.spot.length=b,i.rectArea.length=m,i.point.length=p,i.hemi.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,g.directionalLength=l,g.pointLength=p,g.spotLength=b,g.rectAreaLength=m,g.hemiLength=x,g.numDirectionalShadows=_,g.numPointShadows=y,g.numSpotShadows=v,g.numSpotMaps=w,g.numLightProbes=S,i.version=_y++)}function c(h,u){let f=0,d=0,l=0,p=0,b=0,m=u.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let y=h[x];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=i.spot[l];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),l++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[b];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:i}}function Vp(n){let t=new My(n),e=[],i=[],s=[];function r(d){f.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function c(d){s.push(d)}function h(){t.setup(e)}function u(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function by(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vp(n),t.set(s,[a])):r>=o.length?(a=new Vp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`,Ty=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Ay=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Hp=new Re,Sc=new W,rd=new W;function Ey(n,t,e){let i=new Yo,s=new Dt,r=new Dt,o=new Qe,a=new $l,c=new Kl,h={},u=e.maxTextureSize,f={[Pi]:$n,[$n]:Pi,[ge]:ge},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Sy,fragmentShader:wy}),l=d.clone();l.defines.HORIZONTAL_PASS=1;let p=new ln;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ke(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bi;let x=this.type;this.render=function(M,S,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===N0&&(ye("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Bi);let T=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ls),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=x!==this.type;N&&S.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(F=>F.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,F=M.length;B<F;B++){let z=M[B],k=z.shadow;if(k===void 0){ye("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();s.multiply(Z),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y));let ht=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=ht,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Qo){if(z.isPointLight){ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ii(s.x,s.y,{format:Fr,type:Ds,minFilter:kn,magFilter:kn,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new er(s.x,s.y,Yi),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Cs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Yn,k.map.depthTexture.magFilter=Yn}else z.isPointLight?(k.map=new nf(s.x),k.map.depthTexture=new Wl(s.x,us)):(k.map=new Ii(s.x,s.y),k.map.depthTexture=new er(s.x,s.y,us)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Cs,this.type===Bi?(k.map.depthTexture.compareFunction=ht?jh:Kh,k.map.depthTexture.minFilter=kn,k.map.depthTexture.magFilter=kn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Yn,k.map.depthTexture.magFilter=Yn);k.camera.updateProjectionMatrix()}let vt=k.map.isWebGLCubeRenderTarget?6:1;for(let ot=0;ot<vt;ot++){if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ot),n.clear();else{ot===0&&(n.setRenderTarget(k.map),n.clear());let Et=k.getViewport(ot);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),R.viewport(o)}if(z.isPointLight){let Et=k.camera,rt=k.matrix,gt=z.distance||Et.far;gt!==Et.far&&(Et.far=gt,Et.updateProjectionMatrix()),Sc.setFromMatrixPosition(z.matrixWorld),Et.position.copy(Sc),rd.copy(Et.position),rd.add(Ty[ot]),Et.up.copy(Ay[ot]),Et.lookAt(rd),Et.updateMatrixWorld(),rt.makeTranslation(-Sc.x,-Sc.y,-Sc.z),Hp.multiplyMatrices(Et.projectionMatrix,Et.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Hp,Et.coordinateSystem,Et.reversedDepth)}else k.updateMatrices(z);i=k.getFrustum(),v(S,g,k.camera,z,this.type)}k.isPointLightShadow!==!0&&this.type===Qo&&_(k,g),k.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(T,A,C)};function _(M,S){let g=t.update(b);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,l.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ii(s.x,s.y,{format:Fr,type:Ds})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,g,d,b,null),l.uniforms.shadow_pass.value=M.mapPass.texture,l.uniforms.resolution.value=M.mapSize,l.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,g,l,b,null)}function y(M,S,g,T){let A=null,C=g.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)A=C;else if(A=g.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=A.uuid,N=S.uuid,B=h[R];B===void 0&&(B={},h[R]=B);let F=B[N];F===void 0&&(F=A.clone(),B[N]=F,S.addEventListener("dispose",w)),A=F}if(A.visible=S.visible,A.wireframe=S.wireframe,T===Qo?A.side=S.shadowSide!==null?S.shadowSide:S.side:A.side=S.shadowSide!==null?S.shadowSide:f[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,g.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=n.properties.get(A);R.light=g}return A}function v(M,S,g,T,A){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Qo)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,M.matrixWorld);let N=t.update(M),B=M.material;if(Array.isArray(B)){let F=N.groups;for(let z=0,k=F.length;z<k;z++){let Z=F[z],ht=B[Z.materialIndex];if(ht&&ht.visible){let vt=y(M,ht,T,A);M.onBeforeShadow(n,M,S,g,N,vt,Z),n.renderBufferDirect(g,null,N,vt,M,Z),M.onAfterShadow(n,M,S,g,N,vt,Z)}}}else if(B.visible){let F=y(M,B,T,A);M.onBeforeShadow(n,M,S,g,N,F,null),n.renderBufferDirect(g,null,N,F,M,null),M.onAfterShadow(n,M,S,g,N,F,null)}}let R=M.children;for(let N=0,B=R.length;N<B;N++)v(R[N],S,g,T,A)}function w(M){M.target.removeEventListener("dispose",w);for(let g in h){let T=h[g],A=M.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function Cy(n,t){function e(){let q=!1,Nt=new Qe,mt=null,Bt=new Qe(0,0,0,0);return{setMask:function(zt){mt!==zt&&!q&&(n.colorMask(zt,zt,zt,zt),mt=zt)},setLocked:function(zt){q=zt},setClear:function(zt,Ct,Jt,Kt,me){me===!0&&(zt*=Kt,Ct*=Kt,Jt*=Kt),Nt.set(zt,Ct,Jt,Kt),Bt.equals(Nt)===!1&&(n.clearColor(zt,Ct,Jt,Kt),Bt.copy(Nt))},reset:function(){q=!1,mt=null,Bt.set(-1,0,0,0)}}}function i(){let q=!1,Nt=!1,mt=null,Bt=null,zt=null;return{setReversed:function(Ct){if(Nt!==Ct){let Jt=t.get("EXT_clip_control");Ct?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),Nt=Ct;let Kt=zt;zt=null,this.setClear(Kt)}},getReversed:function(){return Nt},setTest:function(Ct){Ct?j(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(Ct){mt!==Ct&&!q&&(n.depthMask(Ct),mt=Ct)},setFunc:function(Ct){if(Nt&&(Ct=dp[Ct]),Bt!==Ct){switch(Ct){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Qr:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Bt=Ct}},setLocked:function(Ct){q=Ct},setClear:function(Ct){zt!==Ct&&(zt=Ct,Nt&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){q=!1,mt=null,Bt=null,zt=null,Nt=!1}}}function s(){let q=!1,Nt=null,mt=null,Bt=null,zt=null,Ct=null,Jt=null,Kt=null,me=null;return{setTest:function(ve){q||(ve?j(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(ve){Nt!==ve&&!q&&(n.stencilMask(ve),Nt=ve)},setFunc:function(ve,dn,H){(mt!==ve||Bt!==dn||zt!==H)&&(n.stencilFunc(ve,dn,H),mt=ve,Bt=dn,zt=H)},setOp:function(ve,dn,H){(Ct!==ve||Jt!==dn||Kt!==H)&&(n.stencilOp(ve,dn,H),Ct=ve,Jt=dn,Kt=H)},setLocked:function(ve){q=ve},setClear:function(ve){me!==ve&&(n.clearStencil(ve),me=ve)},reset:function(){q=!1,Nt=null,mt=null,Bt=null,zt=null,Ct=null,Jt=null,Kt=null,me=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,h=new WeakMap,u={},f={},d={},l=new WeakMap,p=[],b=null,m=!1,x=null,_=null,y=null,v=null,w=null,M=null,S=null,g=new re(0,0,0),T=0,A=!1,C=null,R=null,N=null,B=null,F=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,ht=n.getParameter(n.VERSION);ht.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(ht)[1]),k=Z>=1):ht.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),k=Z>=2);let vt=null,ot={},Et=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),gt=new Qe().fromArray(Et),K=new Qe().fromArray(rt);function X(q,Nt,mt,Bt){let zt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(q,Ct),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<mt;Jt++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Nt,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(Nt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return Ct}let at={};at[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Qr),J(!1),tt(Pu),j(n.CULL_FACE),Y(Ls);function j(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function xt(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function wt(q,Nt){return d[q]!==Nt?(n.bindFramebuffer(q,Nt),d[q]=Nt,q===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Nt),q===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Nt),!0):!1}function Ut(q,Nt){let mt=p,Bt=!1;if(q){mt=l.get(Nt),mt===void 0&&(mt=[],l.set(Nt,mt));let zt=q.textures;if(mt.length!==zt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,Jt=zt.length;Ct<Jt;Ct++)mt[Ct]=n.COLOR_ATTACHMENT0+Ct;mt.length=zt.length,Bt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Bt=!0);Bt&&n.drawBuffers(mt)}function qt(q){return b!==q?(n.useProgram(q),b=q,!0):!1}let It={[Er]:n.FUNC_ADD,[F0]:n.FUNC_SUBTRACT,[B0]:n.FUNC_REVERSE_SUBTRACT};It[O0]=n.MIN,It[z0]=n.MAX;let pt={[k0]:n.ZERO,[G0]:n.ONE,[V0]:n.SRC_COLOR,[Pl]:n.SRC_ALPHA,[Z0]:n.SRC_ALPHA_SATURATE,[Y0]:n.DST_COLOR,[W0]:n.DST_ALPHA,[H0]:n.ONE_MINUS_SRC_COLOR,[Il]:n.ONE_MINUS_SRC_ALPHA,[q0]:n.ONE_MINUS_DST_COLOR,[X0]:n.ONE_MINUS_DST_ALPHA,[J0]:n.CONSTANT_COLOR,[$0]:n.ONE_MINUS_CONSTANT_COLOR,[K0]:n.CONSTANT_ALPHA,[j0]:n.ONE_MINUS_CONSTANT_ALPHA};function Y(q,Nt,mt,Bt,zt,Ct,Jt,Kt,me,ve){if(q===Ls){m===!0&&(xt(n.BLEND),m=!1);return}if(m===!1&&(j(n.BLEND),m=!0),q!==U0){if(q!==x||ve!==A){if((_!==Er||w!==Er)&&(n.blendEquation(n.FUNC_ADD),_=Er,w=Er),ve)switch(q){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fi:n.blendFunc(n.ONE,n.ONE);break;case Iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xe("WebGLState: Invalid blending: ",q);break}else switch(q){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Iu:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",q);break}y=null,v=null,M=null,S=null,g.set(0,0,0),T=0,x=q,A=ve}return}zt=zt||Nt,Ct=Ct||mt,Jt=Jt||Bt,(Nt!==_||zt!==w)&&(n.blendEquationSeparate(It[Nt],It[zt]),_=Nt,w=zt),(mt!==y||Bt!==v||Ct!==M||Jt!==S)&&(n.blendFuncSeparate(pt[mt],pt[Bt],pt[Ct],pt[Jt]),y=mt,v=Bt,M=Ct,S=Jt),(Kt.equals(g)===!1||me!==T)&&(n.blendColor(Kt.r,Kt.g,Kt.b,me),g.copy(Kt),T=me),x=q,A=!1}function P(q,Nt){q.side===ge?xt(n.CULL_FACE):j(n.CULL_FACE);let mt=q.side===$n;Nt&&(mt=!mt),J(mt),q.blending===Qs&&q.transparent===!1?Y(Ls):Y(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Bt=q.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Q(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(q){C!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),C=q)}function tt(q){q!==L0?(j(n.CULL_FACE),q!==R&&(q===Pu?n.cullFace(n.BACK):q===D0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),R=q}function Mt(q){q!==N&&(k&&n.lineWidth(q),N=q)}function Q(q,Nt,mt){q?(j(n.POLYGON_OFFSET_FILL),(B!==Nt||F!==mt)&&(B=Nt,F=mt,o.getReversed()&&(Nt=-Nt),n.polygonOffset(Nt,mt))):xt(n.POLYGON_OFFSET_FILL)}function yt(q){q?j(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function Lt(q){q===void 0&&(q=n.TEXTURE0+z-1),vt!==q&&(n.activeTexture(q),vt=q)}function G(q,Nt,mt){mt===void 0&&(vt===null?mt=n.TEXTURE0+z-1:mt=vt);let Bt=ot[mt];Bt===void 0&&(Bt={type:void 0,texture:void 0},ot[mt]=Bt),(Bt.type!==q||Bt.texture!==Nt)&&(vt!==mt&&(n.activeTexture(mt),vt=mt),n.bindTexture(q,Nt||at[q]),Bt.type=q,Bt.texture=Nt)}function Wt(){let q=ot[vt];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Xt(){try{n.compressedTexImage2D(...arguments)}catch(q){xe("WebGLState:",q)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(q){xe("WebGLState:",q)}}function E(){try{n.texSubImage2D(...arguments)}catch(q){xe("WebGLState:",q)}}function $(){try{n.texSubImage3D(...arguments)}catch(q){xe("WebGLState:",q)}}function it(){try{n.compressedTexSubImage2D(...arguments)}catch(q){xe("WebGLState:",q)}}function ft(){try{n.compressedTexSubImage3D(...arguments)}catch(q){xe("WebGLState:",q)}}function Vt(){try{n.texStorage2D(...arguments)}catch(q){xe("WebGLState:",q)}}function $t(){try{n.texStorage3D(...arguments)}catch(q){xe("WebGLState:",q)}}function Tt(){try{n.texImage2D(...arguments)}catch(q){xe("WebGLState:",q)}}function At(){try{n.texImage3D(...arguments)}catch(q){xe("WebGLState:",q)}}function Gt(q){return f[q]!==void 0?f[q]:n.getParameter(q)}function fe(q,Nt){f[q]!==Nt&&(n.pixelStorei(q,Nt),f[q]=Nt)}function V(q){gt.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),gt.copy(q))}function nt(q){K.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),K.copy(q))}function ct(q,Nt){let mt=h.get(Nt);mt===void 0&&(mt=new WeakMap,h.set(Nt,mt));let Bt=mt.get(q);Bt===void 0&&(Bt=n.getUniformBlockIndex(Nt,q.name),mt.set(q,Bt))}function Rt(q,Nt){let Bt=h.get(Nt).get(q);c.get(Nt)!==Bt&&(n.uniformBlockBinding(Nt,Bt,q.__bindingPointIndex),c.set(Nt,Bt))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},vt=null,ot={},d={},l=new WeakMap,p=[],b=null,m=!1,x=null,_=null,y=null,v=null,w=null,M=null,S=null,g=new re(0,0,0),T=0,A=!1,C=null,R=null,N=null,B=null,F=null,gt.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:xt,bindFramebuffer:wt,drawBuffers:Ut,useProgram:qt,setBlending:Y,setMaterial:P,setFlipSided:J,setCullFace:tt,setLineWidth:Mt,setPolygonOffset:Q,setScissorTest:yt,activeTexture:Lt,bindTexture:G,unbindTexture:Wt,compressedTexImage2D:Xt,compressedTexImage3D:I,texImage2D:Tt,texImage3D:At,pixelStorei:fe,getParameter:Gt,updateUBOMapping:ct,uniformBlockBinding:Rt,texStorage2D:Vt,texStorage3D:$t,texSubImage2D:E,texSubImage3D:$,compressedTexSubImage2D:it,compressedTexSubImage3D:ft,scissor:V,viewport:nt,reset:Zt}}function Ry(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Dt,u=new WeakMap,f=new Set,d,l=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(I,E){return p?new OffscreenCanvas(I,E):Va("canvas")}function m(I,E,$){let it=1,ft=Xt(I);if((ft.width>$||ft.height>$)&&(it=$/Math.max(ft.width,ft.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Vt=Math.floor(it*ft.width),$t=Math.floor(it*ft.height);d===void 0&&(d=b(Vt,$t));let Tt=E?b(Vt,$t):d;return Tt.width=Vt,Tt.height=$t,Tt.getContext("2d").drawImage(I,0,0,Vt,$t),ye("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Vt+"x"+$t+")."),Tt}else return"data"in I&&ye("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),I;return I}function x(I){return I.generateMipmaps}function _(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,E,$,it,ft,Vt=!1){if(I!==null){if(n[I]!==void 0)return n[I];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $t;it&&($t=t.get("EXT_texture_norm16"),$t||ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Tt=E;if(E===n.RED&&($===n.FLOAT&&(Tt=n.R32F),$===n.HALF_FLOAT&&(Tt=n.R16F),$===n.UNSIGNED_BYTE&&(Tt=n.R8),$===n.UNSIGNED_SHORT&&$t&&(Tt=$t.R16_EXT),$===n.SHORT&&$t&&(Tt=$t.R16_SNORM_EXT)),E===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(Tt=n.R8UI),$===n.UNSIGNED_SHORT&&(Tt=n.R16UI),$===n.UNSIGNED_INT&&(Tt=n.R32UI),$===n.BYTE&&(Tt=n.R8I),$===n.SHORT&&(Tt=n.R16I),$===n.INT&&(Tt=n.R32I)),E===n.RG&&($===n.FLOAT&&(Tt=n.RG32F),$===n.HALF_FLOAT&&(Tt=n.RG16F),$===n.UNSIGNED_BYTE&&(Tt=n.RG8),$===n.UNSIGNED_SHORT&&$t&&(Tt=$t.RG16_EXT),$===n.SHORT&&$t&&(Tt=$t.RG16_SNORM_EXT)),E===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(Tt=n.RG8UI),$===n.UNSIGNED_SHORT&&(Tt=n.RG16UI),$===n.UNSIGNED_INT&&(Tt=n.RG32UI),$===n.BYTE&&(Tt=n.RG8I),$===n.SHORT&&(Tt=n.RG16I),$===n.INT&&(Tt=n.RG32I)),E===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(Tt=n.RGB8UI),$===n.UNSIGNED_SHORT&&(Tt=n.RGB16UI),$===n.UNSIGNED_INT&&(Tt=n.RGB32UI),$===n.BYTE&&(Tt=n.RGB8I),$===n.SHORT&&(Tt=n.RGB16I),$===n.INT&&(Tt=n.RGB32I)),E===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(Tt=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(Tt=n.RGBA16UI),$===n.UNSIGNED_INT&&(Tt=n.RGBA32UI),$===n.BYTE&&(Tt=n.RGBA8I),$===n.SHORT&&(Tt=n.RGBA16I),$===n.INT&&(Tt=n.RGBA32I)),E===n.RGB&&($===n.UNSIGNED_SHORT&&$t&&(Tt=$t.RGB16_EXT),$===n.SHORT&&$t&&(Tt=$t.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(Tt=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(Tt=n.R11F_G11F_B10F)),E===n.RGBA){let At=Vt?Ga:Be.getTransfer(ft);$===n.FLOAT&&(Tt=n.RGBA32F),$===n.HALF_FLOAT&&(Tt=n.RGBA16F),$===n.UNSIGNED_BYTE&&(Tt=At===Ze?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&$t&&(Tt=$t.RGBA16_EXT),$===n.SHORT&&$t&&(Tt=$t.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(Tt=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(Tt=n.RGB5_A1)}return(Tt===n.R16F||Tt===n.R32F||Tt===n.RG16F||Tt===n.RG32F||Tt===n.RGBA16F||Tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Tt}function w(I,E){let $;return I?E===null||E===us||E===ea?$=n.DEPTH24_STENCIL8:E===Yi?$=n.DEPTH32F_STENCIL8:E===ta&&($=n.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===us||E===ea?$=n.DEPTH_COMPONENT24:E===Yi?$=n.DEPTH_COMPONENT32F:E===ta&&($=n.DEPTH_COMPONENT16),$}function M(I,E){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yn&&I.minFilter!==kn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=I.target;E.removeEventListener("dispose",S),T(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function g(I){let E=I.target;E.removeEventListener("dispose",g),C(E)}function T(I){let E=i.get(I);if(E.__webglInit===void 0)return;let $=I.source,it=l.get($);if(it){let ft=it[E.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&A(I),Object.keys(it).length===0&&l.delete($)}i.remove(I)}function A(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let $=I.source,it=l.get($);delete it[E.__cacheKey],o.memory.textures--}function C(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let ft=0;ft<E.__webglFramebuffer[it].length;ft++)n.deleteFramebuffer(E.__webglFramebuffer[it][ft]);else n.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)n.deleteFramebuffer(E.__webglFramebuffer[it]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let $=I.textures;for(let it=0,ft=$.length;it<ft;it++){let Vt=i.get($[it]);Vt.__webglTexture&&(n.deleteTexture(Vt.__webglTexture),o.memory.textures--),i.remove($[it])}i.remove(I)}let R=0;function N(){R=0}function B(){return R}function F(I){R=I}function z(){let I=R;return I>=s.maxTextures&&ye("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function k(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function Z(I,E){let $=i.get(I);if(I.isVideoTexture&&G(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){let it=I.image;if(it===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{xt($,I,E);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+E)}function ht(I,E){let $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){xt($,I,E);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+E)}function vt(I,E){let $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){xt($,I,E);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+E)}function ot(I,E){let $=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&$.__version!==I.version){wt($,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+E)}let Et={[Mi]:n.REPEAT,[Ts]:n.CLAMP_TO_EDGE,[Sn]:n.MIRRORED_REPEAT},rt={[Yn]:n.NEAREST,[ep]:n.NEAREST_MIPMAP_NEAREST,[mc]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[dh]:n.LINEAR_MIPMAP_NEAREST,[Nr]:n.LINEAR_MIPMAP_LINEAR},gt={[sp]:n.NEVER,[lp]:n.ALWAYS,[rp]:n.LESS,[Kh]:n.LEQUAL,[op]:n.EQUAL,[jh]:n.GEQUAL,[ap]:n.GREATER,[cp]:n.NOTEQUAL};function K(I,E){if(E.type===Yi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===kn||E.magFilter===dh||E.magFilter===mc||E.magFilter===Nr||E.minFilter===kn||E.minFilter===dh||E.minFilter===mc||E.minFilter===Nr)&&ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Et[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Et[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Et[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,rt[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yn||E.minFilter!==mc&&E.minFilter!==Nr||E.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function X(I,E){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));let it=E.source,ft=l.get(it);ft===void 0&&(ft={},l.set(it,ft));let Vt=k(E);if(Vt!==I.__cacheKey){ft[Vt]===void 0&&(ft[Vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ft[Vt].usedTimes++;let $t=ft[I.__cacheKey];$t!==void 0&&(ft[I.__cacheKey].usedTimes--,$t.usedTimes===0&&A(E)),I.__cacheKey=Vt,I.__webglTexture=ft[Vt].texture}return $}function at(I,E,$){return Math.floor(Math.floor(I/$)/E)}function j(I,E,$,it){let Vt=I.updateRanges;if(Vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,$,it,E.data);else{Vt.sort((fe,V)=>fe.start-V.start);let $t=0;for(let fe=1;fe<Vt.length;fe++){let V=Vt[$t],nt=Vt[fe],ct=V.start+V.count,Rt=at(nt.start,E.width,4),Zt=at(V.start,E.width,4);nt.start<=ct+1&&Rt===Zt&&at(nt.start+nt.count-1,E.width,4)===Rt?V.count=Math.max(V.count,nt.start+nt.count-V.start):(++$t,Vt[$t]=nt)}Vt.length=$t+1;let Tt=e.getParameter(n.UNPACK_ROW_LENGTH),At=e.getParameter(n.UNPACK_SKIP_PIXELS),Gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let fe=0,V=Vt.length;fe<V;fe++){let nt=Vt[fe],ct=Math.floor(nt.start/4),Rt=Math.ceil(nt.count/4),Zt=ct%E.width,q=Math.floor(ct/E.width),Nt=Rt,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),e.pixelStorei(n.UNPACK_SKIP_ROWS,q),e.texSubImage2D(n.TEXTURE_2D,0,Zt,q,Nt,mt,$,it,E.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,Gt)}}function xt(I,E,$){let it=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=n.TEXTURE_3D);let ft=X(I,E),Vt=E.source;e.bindTexture(it,I.__webglTexture,n.TEXTURE0+$);let $t=i.get(Vt);if(Vt.version!==$t.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let mt=Be.getPrimaries(Be.workingColorSpace),Bt=E.colorSpace===sr?null:Be.getPrimaries(E.colorSpace),zt=E.colorSpace===sr||mt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let At=m(E.image,!1,s.maxTextureSize);At=Wt(E,At);let Gt=r.convert(E.format,E.colorSpace),fe=r.convert(E.type),V=v(E.internalFormat,Gt,fe,E.normalized,E.colorSpace,E.isVideoTexture);K(it,E);let nt,ct=E.mipmaps,Rt=E.isVideoTexture!==!0,Zt=$t.__version===void 0||ft===!0,q=Vt.dataReady,Nt=M(E,At);if(E.isDepthTexture)V=w(E.format===Ur,E.type),Zt&&(Rt?e.texStorage2D(n.TEXTURE_2D,1,V,At.width,At.height):e.texImage2D(n.TEXTURE_2D,0,V,At.width,At.height,0,Gt,fe,null));else if(E.isDataTexture)if(ct.length>0){Rt&&Zt&&e.texStorage2D(n.TEXTURE_2D,Nt,V,ct[0].width,ct[0].height);for(let mt=0,Bt=ct.length;mt<Bt;mt++)nt=ct[mt],Rt?q&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,nt.width,nt.height,Gt,fe,nt.data):e.texImage2D(n.TEXTURE_2D,mt,V,nt.width,nt.height,0,Gt,fe,nt.data);E.generateMipmaps=!1}else Rt?(Zt&&e.texStorage2D(n.TEXTURE_2D,Nt,V,At.width,At.height),q&&j(E,At,Gt,fe)):e.texImage2D(n.TEXTURE_2D,0,V,At.width,At.height,0,Gt,fe,At.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Rt&&Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,V,ct[0].width,ct[0].height,At.depth);for(let mt=0,Bt=ct.length;mt<Bt;mt++)if(nt=ct[mt],E.format!==qi)if(Gt!==null)if(Rt){if(q)if(E.layerUpdates.size>0){let zt=Qu(nt.width,nt.height,E.format,E.type);for(let Ct of E.layerUpdates){let Jt=nt.data.subarray(Ct*zt/nt.data.BYTES_PER_ELEMENT,(Ct+1)*zt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,Ct,nt.width,nt.height,1,Gt,Jt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,At.depth,Gt,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,V,nt.width,nt.height,At.depth,0,nt.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,At.depth,Gt,fe,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,V,nt.width,nt.height,At.depth,0,Gt,fe,nt.data)}else{Rt&&Zt&&e.texStorage2D(n.TEXTURE_2D,Nt,V,ct[0].width,ct[0].height);for(let mt=0,Bt=ct.length;mt<Bt;mt++)nt=ct[mt],E.format!==qi?Gt!==null?Rt?q&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,nt.width,nt.height,Gt,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,V,nt.width,nt.height,0,nt.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?q&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,nt.width,nt.height,Gt,fe,nt.data):e.texImage2D(n.TEXTURE_2D,mt,V,nt.width,nt.height,0,Gt,fe,nt.data)}else if(E.isDataArrayTexture)if(Rt){if(Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,V,At.width,At.height,At.depth),q)if(E.layerUpdates.size>0){let mt=Qu(At.width,At.height,E.format,E.type);for(let Bt of E.layerUpdates){let zt=At.data.subarray(Bt*mt/At.data.BYTES_PER_ELEMENT,(Bt+1)*mt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Bt,At.width,At.height,1,Gt,fe,zt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Gt,fe,At.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,V,At.width,At.height,At.depth,0,Gt,fe,At.data);else if(E.isData3DTexture)Rt?(Zt&&e.texStorage3D(n.TEXTURE_3D,Nt,V,At.width,At.height,At.depth),q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Gt,fe,At.data)):e.texImage3D(n.TEXTURE_3D,0,V,At.width,At.height,At.depth,0,Gt,fe,At.data);else if(E.isFramebufferTexture){if(Zt)if(Rt)e.texStorage2D(n.TEXTURE_2D,Nt,V,At.width,At.height);else{let mt=At.width,Bt=At.height;for(let zt=0;zt<Nt;zt++)e.texImage2D(n.TEXTURE_2D,zt,V,mt,Bt,0,Gt,fe,null),mt>>=1,Bt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let mt=n.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),At.parentNode!==mt){mt.appendChild(At),f.add(E),mt.onpaint=Bt=>{let zt=Bt.changedElements;for(let Ct of f)zt.includes(Ct.image)&&(Ct.needsUpdate=!0)},mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,At);else{let zt=n.RGBA,Ct=n.RGBA,Jt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,zt,Ct,Jt,At)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(Rt&&Zt){let mt=Xt(ct[0]);e.texStorage2D(n.TEXTURE_2D,Nt,V,mt.width,mt.height)}for(let mt=0,Bt=ct.length;mt<Bt;mt++)nt=ct[mt],Rt?q&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Gt,fe,nt):e.texImage2D(n.TEXTURE_2D,mt,V,Gt,fe,nt);E.generateMipmaps=!1}else if(Rt){if(Zt){let mt=Xt(At);e.texStorage2D(n.TEXTURE_2D,Nt,V,mt.width,mt.height)}q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Gt,fe,At)}else e.texImage2D(n.TEXTURE_2D,0,V,Gt,fe,At);x(E)&&_(it),$t.__version=Vt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function wt(I,E,$){if(E.image.length!==6)return;let it=X(I,E),ft=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+$);let Vt=i.get(ft);if(ft.version!==Vt.__version||it===!0){e.activeTexture(n.TEXTURE0+$);let $t=Be.getPrimaries(Be.workingColorSpace),Tt=E.colorSpace===sr?null:Be.getPrimaries(E.colorSpace),At=E.colorSpace===sr||$t===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Gt=E.isCompressedTexture||E.image[0].isCompressedTexture,fe=E.image[0]&&E.image[0].isDataTexture,V=[];for(let Ct=0;Ct<6;Ct++)!Gt&&!fe?V[Ct]=m(E.image[Ct],!0,s.maxCubemapSize):V[Ct]=fe?E.image[Ct].image:E.image[Ct],V[Ct]=Wt(E,V[Ct]);let nt=V[0],ct=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),Zt=v(E.internalFormat,ct,Rt,E.normalized,E.colorSpace),q=E.isVideoTexture!==!0,Nt=Vt.__version===void 0||it===!0,mt=ft.dataReady,Bt=M(E,nt);K(n.TEXTURE_CUBE_MAP,E);let zt;if(Gt){q&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,Zt,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){zt=V[Ct].mipmaps;for(let Jt=0;Jt<zt.length;Jt++){let Kt=zt[Jt];E.format!==qi?ct!==null?q?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Jt,0,0,Kt.width,Kt.height,ct,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Jt,Zt,Kt.width,Kt.height,0,Kt.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Jt,0,0,Kt.width,Kt.height,ct,Rt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Jt,Zt,Kt.width,Kt.height,0,ct,Rt,Kt.data)}}}else{if(zt=E.mipmaps,q&&Nt){zt.length>0&&Bt++;let Ct=Xt(V[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,Zt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(fe){q?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,V[Ct].width,V[Ct].height,ct,Rt,V[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Zt,V[Ct].width,V[Ct].height,0,ct,Rt,V[Ct].data);for(let Jt=0;Jt<zt.length;Jt++){let me=zt[Jt].image[Ct].image;q?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Jt+1,0,0,me.width,me.height,ct,Rt,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Jt+1,Zt,me.width,me.height,0,ct,Rt,me.data)}}else{q?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ct,Rt,V[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Zt,ct,Rt,V[Ct]);for(let Jt=0;Jt<zt.length;Jt++){let Kt=zt[Jt];q?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Jt+1,0,0,ct,Rt,Kt.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Jt+1,Zt,ct,Rt,Kt.image[Ct])}}}x(E)&&_(n.TEXTURE_CUBE_MAP),Vt.__version=ft.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ut(I,E,$,it,ft,Vt){let $t=r.convert($.format,$.colorSpace),Tt=r.convert($.type),At=v($.internalFormat,$t,Tt,$.normalized,$.colorSpace),Gt=i.get(E),fe=i.get($);if(fe.__renderTarget=E,!Gt.__hasExternalTextures){let V=Math.max(1,E.width>>Vt),nt=Math.max(1,E.height>>Vt);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,Vt,At,V,nt,E.depth,0,$t,Tt,null):e.texImage2D(ft,Vt,At,V,nt,0,$t,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,ft,fe.__webglTexture,0,yt(E)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,ft,fe.__webglTexture,Vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(I,E,$){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let it=E.depthTexture,ft=it&&it.isDepthTexture?it.type:null,Vt=w(E.stencilBuffer,ft),$t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Lt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(E),Vt,E.width,E.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(E),Vt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$t,n.RENDERBUFFER,I)}else{let it=E.textures;for(let ft=0;ft<it.length;ft++){let Vt=it[ft],$t=r.convert(Vt.format,Vt.colorSpace),Tt=r.convert(Vt.type),At=v(Vt.internalFormat,$t,Tt,Vt.normalized,Vt.colorSpace);Lt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(E),At,E.width,E.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(E),At,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,At,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(I,E,$){let it=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(E.depthTexture);if(ft.__renderTarget=E,(!ft.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),it){if(ft.__webglInit===void 0&&(ft.__webglInit=!0,E.depthTexture.addEventListener("dispose",S)),ft.__webglTexture===void 0){ft.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),K(n.TEXTURE_CUBE_MAP,E.depthTexture);let Gt=r.convert(E.depthTexture.format),fe=r.convert(E.depthTexture.type),V;E.depthTexture.format===Cs?V=n.DEPTH_COMPONENT24:E.depthTexture.format===Ur&&(V=n.DEPTH24_STENCIL8);for(let nt=0;nt<6;nt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,V,E.width,E.height,0,Gt,fe,null)}}else Z(E.depthTexture,0);let Vt=ft.__webglTexture,$t=yt(E),Tt=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,At=E.depthTexture.format===Ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Cs)Lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,Tt,Vt,0,$t):n.framebufferTexture2D(n.FRAMEBUFFER,At,Tt,Vt,0);else if(E.depthTexture.format===Ur)Lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,Tt,Vt,0,$t):n.framebufferTexture2D(n.FRAMEBUFFER,At,Tt,Vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(I){let E=i.get(I),$=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let ft=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",ft)};it.addEventListener("dispose",ft),E.__depthDisposeCallback=ft}E.__boundDepthTexture=it}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let it=0;it<6;it++)It(E.__webglFramebuffer[it],I,it);else{let it=I.texture.mipmaps;it&&it.length>0?It(E.__webglFramebuffer[0],I,0):It(E.__webglFramebuffer,I,0)}else if($){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=n.createRenderbuffer(),qt(E.__webglDepthbuffer[it],I,!1);else{let ft=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=E.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,Vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Vt)}}else{let it=I.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),qt(E.__webglDepthbuffer,I,!1);else{let ft=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Vt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(I,E,$){let it=i.get(I);E!==void 0&&Ut(it.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&pt(I)}function P(I){let E=I.texture,$=i.get(I),it=i.get(E);I.addEventListener("dispose",g);let ft=I.textures,Vt=I.isWebGLCubeRenderTarget===!0,$t=ft.length>1;if($t||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=E.version,o.memory.textures++),Vt){$.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[Tt]=[];for(let At=0;At<E.mipmaps.length;At++)$.__webglFramebuffer[Tt][At]=n.createFramebuffer()}else $.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)$.__webglFramebuffer[Tt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if($t)for(let Tt=0,At=ft.length;Tt<At;Tt++){let Gt=i.get(ft[Tt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Lt(I)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ft.length;Tt++){let At=ft[Tt];$.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Tt]);let Gt=r.convert(At.format,At.colorSpace),fe=r.convert(At.type),V=v(At.internalFormat,Gt,fe,At.normalized,At.colorSpace,I.isXRRenderTarget===!0),nt=yt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,V,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,$.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),qt($.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Vt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),K(n.TEXTURE_CUBE_MAP,E);for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)Ut($.__webglFramebuffer[Tt][At],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,At);else Ut($.__webglFramebuffer[Tt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);x(E)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let Tt=0,At=ft.length;Tt<At;Tt++){let Gt=ft[Tt],fe=i.get(Gt),V=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(V=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(V,fe.__webglTexture),K(V,Gt),Ut($.__webglFramebuffer,I,Gt,n.COLOR_ATTACHMENT0+Tt,V,0),x(Gt)&&_(V)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Tt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,it.__webglTexture),K(Tt,E),E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)Ut($.__webglFramebuffer[At],I,E,n.COLOR_ATTACHMENT0,Tt,At);else Ut($.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,Tt,0);x(E)&&_(Tt),e.unbindTexture()}I.depthBuffer&&pt(I)}function J(I){let E=I.textures;for(let $=0,it=E.length;$<it;$++){let ft=E[$];if(x(ft)){let Vt=y(I),$t=i.get(ft).__webglTexture;e.bindTexture(Vt,$t),_(Vt),e.unbindTexture()}}}let tt=[],Mt=[];function Q(I){if(I.samples>0){if(Lt(I)===!1){let E=I.textures,$=I.width,it=I.height,ft=n.COLOR_BUFFER_BIT,Vt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$t=i.get(I),Tt=E.length>1;if(Tt)for(let Gt=0;Gt<E.length;Gt++)e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer);let At=I.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Gt=0;Gt<E.length;Gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$t.__webglColorRenderbuffer[Gt]);let fe=i.get(E[Gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,$,it,0,0,$,it,ft,n.NEAREST),c===!0&&(tt.length=0,Mt.length=0,tt.push(n.COLOR_ATTACHMENT0+Gt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(tt.push(Vt),Mt.push(Vt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Mt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Gt=0;Gt<E.length;Gt++){e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,$t.__webglColorRenderbuffer[Gt]);let fe=i.get(E[Gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function yt(I){return Math.min(s.maxSamples,I.samples)}function Lt(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function G(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function Wt(I,E){let $=I.colorSpace,it=I.format,ft=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==ka&&$!==sr&&(Be.getTransfer($)===Ze?(it!==qi||ft!==Si)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",$)),E}function Xt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.getTextureUnits=B,this.setTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=ht,this.setTexture3D=vt,this.setTextureCube=ot,this.rebindTextures=Y,this.setupRenderTarget=P,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=Lt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Py(n,t){function e(i,s=sr){let r,o=Be.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===mh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gu)return n.BYTE;if(i===Vu)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===ph)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===Yi)return n.FLOAT;if(i===Ds)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===Yu)return n.RGB;if(i===qi)return n.RGBA;if(i===Cs)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===xh)return n.RED;if(i===yh)return n.RED_INTEGER;if(i===Fr)return n.RG;if(i===_h)return n.RG_INTEGER;if(i===vh)return n.RGBA_INTEGER;if(i===gc||i===xc||i===yc||i===_c)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_c)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mh||i===bh||i===Sh||i===wh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Th||i===Ah||i===Eh||i===Ch||i===Rh||i===vc||i===Ph)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Th||i===Ah)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Eh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ch)return r.COMPRESSED_R11_EAC;if(i===Rh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===vc)return r.COMPRESSED_RG11_EAC;if(i===Ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ih||i===Lh||i===Dh||i===Nh||i===Uh||i===Fh||i===Bh||i===Oh||i===zh||i===kh||i===Gh||i===Vh||i===Hh||i===Wh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ih)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xh||i===Yh||i===qh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xh)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zh||i===Jh||i===Mc||i===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new gn({vertexShader:Iy,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new ne(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends Rs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,d=null,l=null,p=null,b=typeof XRWebGLBinding<"u",m=new dd,x={},_=e.getContextAttributes(),y=null,v=null,w=[],M=[],S=new Dt,g=null,T=new cn;T.viewport=new Qe;let A=new cn;A.viewport=new Qe;let C=[T,A],R=new hh,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let at=w[X];return at===void 0&&(at=new Ho,w[X]=at),at.getTargetRaySpace()},this.getControllerGrip=function(X){let at=w[X];return at===void 0&&(at=new Ho,w[X]=at),at.getGripSpace()},this.getHand=function(X){let at=w[X];return at===void 0&&(at=new Ho,w[X]=at),at.getHandSpace()};function F(X){let at=M.indexOf(X.inputSource);if(at===-1)return;let j=w[at];j!==void 0&&(j.update(X.inputSource,X.frame,h||o),j.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",k);for(let X=0;X<w.length;X++){let at=M[X];at!==null&&(M[X]=null,w[X].disconnect(at))}N=null,B=null,m.reset();for(let X in x)delete x[X];t.setRenderTarget(y),l=null,d=null,f=null,s=null,v=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(g),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,xt=null,wt=null;_.depth&&(wt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=_.stencil?Ur:Cs,xt=_.stencil?ea:us);let Ut={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ii(d.textureWidth,d.textureHeight,{format:qi,type:Si,depthTexture:new er(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new Ii(l.framebufferWidth,l.framebufferHeight,{format:qi,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(X){for(let at=0;at<X.removed.length;at++){let j=X.removed[at],xt=M.indexOf(j);xt>=0&&(M[xt]=null,w[xt].disconnect(j))}for(let at=0;at<X.added.length;at++){let j=X.added[at],xt=M.indexOf(j);if(xt===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=M.length){M.push(j),xt=Ut;break}else if(M[Ut]===null){M[Ut]=j,xt=Ut;break}if(xt===-1)break}let wt=w[xt];wt&&wt.connect(j)}}let Z=new W,ht=new W;function vt(X,at,j){Z.setFromMatrixPosition(at.matrixWorld),ht.setFromMatrixPosition(j.matrixWorld);let xt=Z.distanceTo(ht),wt=at.projectionMatrix.elements,Ut=j.projectionMatrix.elements,qt=wt[14]/(wt[10]-1),It=wt[14]/(wt[10]+1),pt=(wt[9]+1)/wt[5],Y=(wt[9]-1)/wt[5],P=(wt[8]-1)/wt[0],J=(Ut[8]+1)/Ut[0],tt=qt*P,Mt=qt*J,Q=xt/(-P+J),yt=Q*-P;if(at.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(yt),X.translateZ(Q),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),wt[10]===-1)X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Lt=qt+Q,G=It+Q,Wt=tt-yt,Xt=Mt+(xt-yt),I=pt*It/G*Lt,E=Y*It/G*Lt;X.projectionMatrix.makePerspective(Wt,Xt,I,E,Lt,G),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ot(X,at){at===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(at.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let at=X.near,j=X.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(j=m.depthFar)),R.near=A.near=T.near=at,R.far=A.far=T.far=j,(N!==R.near||B!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,B=R.far),R.layers.mask=X.layers.mask|6,T.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let xt=X.parent,wt=R.cameras;ot(R,xt);for(let Ut=0;Ut<wt.length;Ut++)ot(wt[Ut],xt);wt.length===2?vt(R,T,A):R.projectionMatrix.copy(T.projectionMatrix),Et(X,R,xt)};function Et(X,at,j){j===null?X.matrix.copy(at.matrixWorld):(X.matrix.copy(j.matrixWorld),X.matrix.invert(),X.matrix.multiply(at.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ko*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&l===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(X){return x[X]};let rt=null;function gt(X,at){if(u=at.getViewerPose(h||o),p=at,u!==null){let j=u.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let xt=!1;j.length!==R.cameras.length&&(R.cameras.length=0,xt=!0);for(let It=0;It<j.length;It++){let pt=j[It],Y=null;if(l!==null)Y=l.getViewport(pt);else{let J=f.getViewSubImage(d,pt);Y=J.viewport,It===0&&(t.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(v))}let P=C[It];P===void 0&&(P=new cn,P.layers.enable(It),P.viewport=new Qe,C[It]=P),P.matrix.fromArray(pt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(pt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Y.x,Y.y,Y.width,Y.height),It===0&&(R.matrix.copy(P.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),xt===!0&&R.cameras.push(P)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let It=f.getDepthInformation(j[0]);It&&It.isValid&&It.texture&&m.init(It,s.renderState)}if(wt&&wt.includes("camera-access")&&b){t.state.unbindTexture(),f=i.getBinding();for(let It=0;It<j.length;It++){let pt=j[It].camera;if(pt){let Y=x[pt];Y||(Y=new Qa,x[pt]=Y);let P=f.getCameraImage(pt);Y.sourceTexture=P}}}}for(let j=0;j<w.length;j++){let xt=M[j],wt=w[j];xt!==null&&wt!==void 0&&wt.update(xt,at,h||o)}rt&&rt(X,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),p=null}let K=new Wp;K.setAnimationLoop(gt),this.setAnimationLoop=function(X){rt=X},this.dispose=function(){}}},Dy=new Re,$p=new Te;$p.set(-1,0,0,0,1,0,0,0,1);function Ny(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,$u(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,_,y,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&l(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),b(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,_,y):x.isSpriteMaterial?h(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===$n&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===$n&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=t.get(x),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($p),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,_,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function l(m,x,_){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===$n&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function b(m,x){let _=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let M=w.program;i.uniformBlockBinding(v,M)}function h(v,w){let M=s[v.id];M===void 0&&(m(v),M=u(v),s[v.id]=M,v.addEventListener("dispose",_));let S=w.program;i.updateUBOMapping(v,S);let g=t.render.frame;r[v.id]!==g&&(d(v),r[v.id]=g)}function u(v){let w=f();v.__bindingPointIndex=w;let M=n.createBuffer(),S=v.__size,g=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,g),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],M=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let g=0,T=M.length;g<T;g++){let A=M[g];if(Array.isArray(A))for(let C=0,R=A.length;C<R;C++)l(A[C],g,C,S);else l(A,g,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(v,w,M,S){if(b(v,w,M,S)===!0){let g=v.__offset,T=v.value;if(Array.isArray(T)){let A=0;for(let C=0;C<T.length;C++){let R=T[C],N=x(R);p(R,v.__data,A),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(A+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(T,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,g,v.__data)}}function p(v,w,M){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,M)}function b(v,w,M,S){let g=v.value,T=w+"_"+M;if(S[T]===void 0)return typeof g=="number"||typeof g=="boolean"?S[T]=g:ArrayBuffer.isView(g)?S[T]=g.slice():S[T]=g.clone(),!0;{let A=S[T];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return S[T]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function m(v){let w=v.uniforms,M=0,S=16;for(let T=0,A=w.length;T<A;T++){let C=Array.isArray(w[T])?w[T]:[w[T]];for(let R=0,N=C.length;R<N;R++){let B=C[R],F=Array.isArray(B.value)?B.value:[B.value];for(let z=0,k=F.length;z<k;z++){let Z=F[z],ht=x(Z),vt=M%S,ot=vt%ht.boundary,Et=vt+ot;M+=ot,Et!==0&&S-Et<ht.storage&&(M+=S-Et),B.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=ht.storage}}}let g=M%S;return g>0&&(M+=S-g),v.__size=M,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):ye("WebGLRenderer: Unsupported uniform value type.",v),w}function _(v){let w=v.target;w.removeEventListener("dispose",_);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function y(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:h,dispose:y}}var Fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ns=null;function By(){return Ns===null&&(Ns=new Ka(Fy,16,16,Fr,Ds),Ns.name="DFG_LUT",Ns.minFilter=kn,Ns.magFilter=kn,Ns.wrapS=Ts,Ns.wrapT=Ts,Ns.generateMipmaps=!1,Ns.needsUpdate=!0),Ns}var Fs=class{constructor(t={}){let{canvas:e=hp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:l=Si}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let b=l,m=new Set([vh,_h,yh]),x=new Set([Si,us,ta,ea,mh,gh]),_=new Uint32Array(4),y=new Int32Array(4),v=new W,w=null,M=null,S=[],g=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,R=null,N=null,B=null,F=null;this._outputColorSpace=nn;let z=0,k=0,Z=null,ht=-1,vt=null,ot=new Qe,Et=new Qe,rt=null,gt=new re(0),K=0,X=e.width,at=e.height,j=1,xt=null,wt=null,Ut=new Qe(0,0,X,at),qt=new Qe(0,0,X,at),It=!1,pt=new Yo,Y=!1,P=!1,J=new Re,tt=new W,Mt=new Qe,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Lt(){return Z===null?j:1}let G=i;function Wt(L,et){return e.getContext(L,et)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",dn,!1),G===null){let et="webgl2";if(G=Wt(et,L),G===null)throw Wt(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(L){throw xe("WebGLRenderer: "+L.message),L}let Xt,I,E,$,it,ft,Vt,$t,Tt,At,Gt,fe,V,nt,ct,Rt,Zt,q,Nt,mt,Bt,zt,Ct;function Jt(){Xt=new Wx(G),Xt.init(),Bt=new Py(G,Xt),I=new Fx(G,Xt,t,Bt),E=new Cy(G,Xt),I.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),N=G.createFramebuffer(),B=G.createFramebuffer(),F=G.createFramebuffer(),$=new qx(G),it=new py,ft=new Ry(G,Xt,E,it,I,Bt,$),Vt=new Hx(A),$t=new K2(G),zt=new Nx(G,$t),Tt=new Xx(G,$t,$,zt),At=new Jx(G,Tt,$t,zt,$),q=new Zx(G,I,ft),ct=new Bx(it),Gt=new dy(A,Vt,Xt,I,zt,ct),fe=new Ny(A,it),V=new gy,nt=new by(Xt),Zt=new Dx(A,Vt,E,At,p,c),Rt=new Ey(A,At,I),Ct=new Uy(G,$,I,E),Nt=new Ux(G,Xt,$),mt=new Yx(G,Xt,$),$.programs=Gt.programs,A.capabilities=I,A.extensions=Xt,A.properties=it,A.renderLists=V,A.shadowMap=Rt,A.state=E,A.info=$}Jt(),b!==Si&&(T=new Kx(b,e.width,e.height,a,s,r));let Kt=new pd(A,G);this.xr=Kt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let L=Xt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Xt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(L){L!==void 0&&(j=L,this.setSize(X,at,!1))},this.getSize=function(L){return L.set(X,at)},this.setSize=function(L,et,bt=!0){if(Kt.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,at=et,e.width=Math.floor(L*j),e.height=Math.floor(et*j),bt===!0&&(e.style.width=L+"px",e.style.height=et+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,L,et)},this.getDrawingBufferSize=function(L){return L.set(X*j,at*j).floor()},this.setDrawingBufferSize=function(L,et,bt){X=L,at=et,j=bt,e.width=Math.floor(L*bt),e.height=Math.floor(et*bt),this.setViewport(0,0,L,et)},this.setEffects=function(L){if(b===Si){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let et=0;et<L.length;et++)if(L[et].isOutputPass===!0){ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(ot)},this.getViewport=function(L){return L.copy(Ut)},this.setViewport=function(L,et,bt,D){L.isVector4?Ut.set(L.x,L.y,L.z,L.w):Ut.set(L,et,bt,D),E.viewport(ot.copy(Ut).multiplyScalar(j).round())},this.getScissor=function(L){return L.copy(qt)},this.setScissor=function(L,et,bt,D){L.isVector4?qt.set(L.x,L.y,L.z,L.w):qt.set(L,et,bt,D),E.scissor(Et.copy(qt).multiplyScalar(j).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(L){E.setScissorTest(It=L)},this.setOpaqueSort=function(L){xt=L},this.setTransparentSort=function(L){wt=L},this.getClearColor=function(L){return L.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(L=!0,et=!0,bt=!0){let D=0;if(L){let O=!1;if(Z!==null){let st=Z.texture.format;O=m.has(st)}if(O){let st=Z.texture.type,dt=x.has(st),St=Zt.getClearColor(),kt=Zt.getClearAlpha(),Pt=St.r,te=St.g,Ht=St.b;dt?(_[0]=Pt,_[1]=te,_[2]=Ht,_[3]=kt,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=Pt,y[1]=te,y[2]=Ht,y[3]=kt,G.clearBufferiv(G.COLOR,0,y))}else D|=G.COLOR_BUFFER_BIT}et&&(D|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),bt&&(D|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&G.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",dn,!1),Zt.dispose(),V.dispose(),nt.dispose(),it.dispose(),Vt.dispose(),At.dispose(),zt.dispose(),Ct.dispose(),Gt.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",_e),Kt.removeEventListener("sessionend",en),Ye.stop()};function me(L){L.preventDefault(),Ha("WebGLRenderer: Context Lost."),C=!0}function ve(){Ha("WebGLRenderer: Context Restored."),C=!1;let L=$.autoReset,et=Rt.enabled,bt=Rt.autoUpdate,D=Rt.needsUpdate,O=Rt.type;Jt(),$.autoReset=L,Rt.enabled=et,Rt.autoUpdate=bt,Rt.needsUpdate=D,Rt.type=O}function dn(L){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function H(L){let et=L.target;et.removeEventListener("dispose",H),_t(et)}function _t(L){Ot(L),it.remove(L)}function Ot(L){let et=it.get(L).programs;et!==void 0&&(et.forEach(function(bt){Gt.releaseProgram(bt)}),L.isShaderMaterial&&Gt.releaseShaderCache(L))}this.renderBufferDirect=function(L,et,bt,D,O,st){et===null&&(et=Q);let dt=O.isMesh&&O.matrixWorld.determinantAffine()<0,St=gr(L,et,bt,D,O);E.setMaterial(D,dt);let kt=bt.index,Pt=1;if(D.wireframe===!0){if(kt=Tt.getWireframeAttribute(bt),kt===void 0)return;Pt=2}let te=bt.drawRange,Ht=bt.attributes.position,Yt=te.start*Pt,ue=(te.start+te.count)*Pt;st!==null&&(Yt=Math.max(Yt,st.start*Pt),ue=Math.min(ue,(st.start+st.count)*Pt)),kt!==null?(Yt=Math.max(Yt,0),ue=Math.min(ue,kt.count)):Ht!=null&&(Yt=Math.max(Yt,0),ue=Math.min(ue,Ht.count));let Le=ue-Yt;if(Le<0||Le===1/0)return;zt.setup(O,D,St,bt,kt);let Ie,Ae=Nt;if(kt!==null&&(Ie=$t.get(kt),Ae=mt,Ae.setIndex(Ie)),O.isMesh)D.wireframe===!0?(E.setLineWidth(D.wireframeLinewidth*Lt()),Ae.setMode(G.LINES)):Ae.setMode(G.TRIANGLES);else if(O.isLine){let Ve=D.linewidth;Ve===void 0&&(Ve=1),E.setLineWidth(Ve*Lt()),O.isLineSegments?Ae.setMode(G.LINES):O.isLineLoop?Ae.setMode(G.LINE_LOOP):Ae.setMode(G.LINE_STRIP)}else O.isPoints?Ae.setMode(G.POINTS):O.isSprite&&Ae.setMode(G.TRIANGLES);if(O.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ve=O._multiDrawStarts,le=O._multiDrawCounts,Bn=O._multiDrawCount,Ce=kt?$t.get(kt).bytesPerElement:1,Ln=it.get(D).currentProgram.getUniforms();for(let yi=0;yi<Bn;yi++)Ln.setValue(G,"_gl_DrawID",yi),Ae.render(Ve[yi]/Ce,le[yi])}else if(O.isInstancedMesh)Ae.renderInstances(Yt,Le,O.count);else if(bt.isInstancedBufferGeometry){let Ve=bt._maxInstanceCount!==void 0?bt._maxInstanceCount:1/0,le=Math.min(bt.instanceCount,Ve);Ae.renderInstances(Yt,Le,le)}else Ae.render(Yt,Le)};function ce(L,et,bt){L.transparent===!0&&L.side===ge&&L.forceSinglePass===!1?(L.side=$n,L.needsUpdate=!0,mr(L,et,bt),L.side=Pi,L.needsUpdate=!0,mr(L,et,bt),L.side=ge):mr(L,et,bt)}this.compile=function(L,et,bt=null){bt===null&&(bt=L),M=nt.get(bt),M.init(et),g.push(M),bt.traverseVisible(function(O){O.isLight&&O.layers.test(et.layers)&&(M.pushLight(O),O.castShadow&&M.pushShadow(O))}),L!==bt&&L.traverseVisible(function(O){O.isLight&&O.layers.test(et.layers)&&(M.pushLight(O),O.castShadow&&M.pushShadow(O))}),M.setupLights();let D=new Set;return L.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let st=O.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){let St=st[dt];ce(St,bt,O),D.add(St)}else ce(st,bt,O),D.add(st)}),M=g.pop(),D},this.compileAsync=function(L,et,bt=null){let D=this.compile(L,et,bt);return new Promise(O=>{function st(){if(D.forEach(function(dt){it.get(dt).currentProgram.isReady()&&D.delete(dt)}),D.size===0){O(L);return}setTimeout(st,10)}Xt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Me=null;function He(L){Me&&Me(L)}function _e(){Ye.stop()}function en(){Ye.start()}let Ye=new Wp;Ye.setAnimationLoop(He),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(L){Me=L,Kt.setAnimationLoop(L),L===null?Ye.stop():Ye.start()},Kt.addEventListener("sessionstart",_e),Kt.addEventListener("sessionend",en),this.render=function(L,et){if(et!==void 0&&et.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(L,et);let bt=Kt.enabled===!0&&Kt.isPresenting===!0,D=T!==null&&(Z===null||bt)&&T.begin(A,Z);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(et),et=Kt.getCamera()),L.isScene===!0&&L.onBeforeRender(A,L,et,Z),M=nt.get(L,g.length),M.init(et),M.state.textureUnits=ft.getTextureUnits(),g.push(M),J.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),pt.setFromProjectionMatrix(J,as,et.reversedDepth),P=this.localClippingEnabled,Y=ct.init(this.clippingPlanes,P),w=V.get(L,S.length),w.init(),S.push(w),Kt.enabled===!0&&Kt.isPresenting===!0){let dt=A.xr.getDepthSensingMesh();dt!==null&&ti(dt,et,-1/0,A.sortObjects)}ti(L,et,0,A.sortObjects),w.finish(),A.sortObjects===!0&&w.sort(xt,wt,et.reversedDepth),yt=Kt.enabled===!1||Kt.isPresenting===!1||Kt.hasDepthSensing()===!1,yt&&Zt.addToRenderList(w,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Y===!0&&ct.beginShadows();let O=M.state.shadowsArray;if(Rt.render(O,L,et),Y===!0&&ct.endShadows(),(D&&T.hasRenderPass())===!1){let dt=w.opaque,St=w.transmissive;if(M.setupLights(),et.isArrayCamera){let kt=et.cameras;if(St.length>0)for(let Pt=0,te=kt.length;Pt<te;Pt++){let Ht=kt[Pt];Jn(dt,St,L,Ht)}yt&&Zt.render(L);for(let Pt=0,te=kt.length;Pt<te;Pt++){let Ht=kt[Pt];li(w,L,Ht,Ht.viewport)}}else St.length>0&&Jn(dt,St,L,et),yt&&Zt.render(L),li(w,L,et)}Z!==null&&k===0&&(ft.updateMultisampleRenderTarget(Z),ft.updateRenderTargetMipmap(Z)),D&&T.end(A),L.isScene===!0&&L.onAfterRender(A,L,et),zt.resetDefaultState(),ht=-1,vt=null,g.pop(),g.length>0?(M=g[g.length-1],ft.setTextureUnits(M.state.textureUnits),Y===!0&&ct.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?w=S[S.length-1]:w=null,R!==null&&R.renderEnd()};function ti(L,et,bt,D){if(L.visible===!1)return;if(L.layers.test(et.layers)){if(L.isGroup)bt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(et);else if(L.isLightProbeGrid)M.pushLightProbeGrid(L);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||pt.intersectsSprite(L)){D&&Mt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(J);let dt=At.update(L),St=L.material;St.visible&&w.push(L,dt,St,bt,Mt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||pt.intersectsObject(L))){let dt=At.update(L),St=L.material;if(D&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Mt.copy(L.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Mt.copy(dt.boundingSphere.center)),Mt.applyMatrix4(L.matrixWorld).applyMatrix4(J)),Array.isArray(St)){let kt=dt.groups;for(let Pt=0,te=kt.length;Pt<te;Pt++){let Ht=kt[Pt],Yt=St[Ht.materialIndex];Yt&&Yt.visible&&w.push(L,dt,Yt,bt,Mt.z,Ht)}}else St.visible&&w.push(L,dt,St,bt,Mt.z,null)}}let st=L.children;for(let dt=0,St=st.length;dt<St;dt++)ti(st[dt],et,bt,D)}function li(L,et,bt,D){let{opaque:O,transmissive:st,transparent:dt}=L;M.setupLightsView(bt),Y===!0&&ct.setGlobalState(A.clippingPlanes,bt),D&&E.viewport(ot.copy(D)),O.length>0&&Wn(O,et,bt),st.length>0&&Wn(st,et,bt),dt.length>0&&Wn(dt,et,bt),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Jn(L,et,bt,D){if((bt.isScene===!0?bt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[D.id]===void 0){let Yt=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[D.id]=new Ii(1,1,{generateMipmaps:!0,type:Yt?Ds:Si,minFilter:Nr,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let st=M.state.transmissionRenderTarget[D.id],dt=D.viewport||ot;st.setSize(dt.z*A.transmissionResolutionScale,dt.w*A.transmissionResolutionScale);let St=A.getRenderTarget(),kt=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(st),A.getClearColor(gt),K=A.getClearAlpha(),K<1&&A.setClearColor(16777215,.5),A.clear(),yt&&Zt.render(bt);let te=A.toneMapping;A.toneMapping=fs;let Ht=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),M.setupLightsView(D),Y===!0&&ct.setGlobalState(A.clippingPlanes,D),Wn(L,bt,D),ft.updateMultisampleRenderTarget(st),ft.updateRenderTargetMipmap(st),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ue=0,Le=et.length;ue<Le;ue++){let Ie=et[ue],{object:Ae,geometry:Ve,material:le,group:Bn}=Ie;if(le.side===ge&&Ae.layers.test(D.layers)){let Ce=le.side;le.side=$n,le.needsUpdate=!0,Vi(Ae,bt,D,Ve,le,Bn),le.side=Ce,le.needsUpdate=!0,Yt=!0}}Yt===!0&&(ft.updateMultisampleRenderTarget(st),ft.updateRenderTargetMipmap(st))}A.setRenderTarget(St,kt,Pt),A.setClearColor(gt,K),Ht!==void 0&&(D.viewport=Ht),A.toneMapping=te}function Wn(L,et,bt){let D=et.isScene===!0?et.overrideMaterial:null;for(let O=0,st=L.length;O<st;O++){let dt=L[O],{object:St,geometry:kt,group:Pt}=dt,te=dt.material;te.allowOverride===!0&&D!==null&&(te=D),St.layers.test(bt.layers)&&Vi(St,et,bt,kt,te,Pt)}}function Vi(L,et,bt,D,O,st){L.onBeforeRender(A,et,bt,D,O,st),L.modelViewMatrix.multiplyMatrices(bt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),O.onBeforeRender(A,et,bt,D,L,st),O.transparent===!0&&O.side===ge&&O.forceSinglePass===!1?(O.side=$n,O.needsUpdate=!0,A.renderBufferDirect(bt,et,D,O,L,st),O.side=Pi,O.needsUpdate=!0,A.renderBufferDirect(bt,et,D,O,L,st),O.side=ge):A.renderBufferDirect(bt,et,D,O,L,st),L.onAfterRender(A,et,bt,D,O,st)}function mr(L,et,bt){et.isScene!==!0&&(et=Q);let D=it.get(L),O=M.state.lights,st=M.state.shadowsArray,dt=O.state.version,St=Gt.getParameters(L,O.state,st,et,bt,M.state.lightProbeGridArray),kt=Gt.getProgramCacheKey(St),Pt=D.programs;D.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?et.environment:null,D.fog=et.fog;let te=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;D.envMap=Vt.get(L.envMap||D.environment,te),D.envMapRotation=D.environment!==null&&L.envMap===null?et.environmentRotation:L.envMapRotation,Pt===void 0&&(L.addEventListener("dispose",H),Pt=new Map,D.programs=Pt);let Ht=Pt.get(kt);if(Ht!==void 0){if(D.currentProgram===Ht&&D.lightsStateVersion===dt)return Ws(L,St),Ht}else St.uniforms=Gt.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,bt,St),L.onBeforeCompile(St,A),Ht=Gt.acquireProgram(St,kt),Pt.set(kt,Ht),D.uniforms=St.uniforms;let Yt=D.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Yt.clippingPlanes=ct.uniform),Ws(L,St),D.needsLights=Kc(L),D.lightsStateVersion=dt,D.needsLights&&(Yt.ambientLightColor.value=O.state.ambient,Yt.lightProbe.value=O.state.probe,Yt.directionalLights.value=O.state.directional,Yt.directionalLightShadows.value=O.state.directionalShadow,Yt.spotLights.value=O.state.spot,Yt.spotLightShadows.value=O.state.spotShadow,Yt.rectAreaLights.value=O.state.rectArea,Yt.ltc_1.value=O.state.rectAreaLTC1,Yt.ltc_2.value=O.state.rectAreaLTC2,Yt.pointLights.value=O.state.point,Yt.pointLightShadows.value=O.state.pointShadow,Yt.hemisphereLights.value=O.state.hemi,Yt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Yt.spotLightMatrix.value=O.state.spotLightMatrix,Yt.spotLightMap.value=O.state.spotLightMap,Yt.pointShadowMatrix.value=O.state.pointShadowMatrix),D.lightProbeGrid=M.state.lightProbeGridArray.length>0,D.currentProgram=Ht,D.uniformsList=null,Ht}function Hs(L){if(L.uniformsList===null){let et=L.currentProgram.getUniforms();L.uniformsList=sa.seqWithValue(et.seq,L.uniforms)}return L.uniformsList}function Ws(L,et){let bt=it.get(L);bt.outputColorSpace=et.outputColorSpace,bt.batching=et.batching,bt.batchingColor=et.batchingColor,bt.instancing=et.instancing,bt.instancingColor=et.instancingColor,bt.instancingMorph=et.instancingMorph,bt.skinning=et.skinning,bt.morphTargets=et.morphTargets,bt.morphNormals=et.morphNormals,bt.morphColors=et.morphColors,bt.morphTargetsCount=et.morphTargetsCount,bt.numClippingPlanes=et.numClippingPlanes,bt.numIntersection=et.numClipIntersection,bt.vertexAlphas=et.vertexAlphas,bt.vertexTangents=et.vertexTangents,bt.toneMapping=et.toneMapping}function Hi(L,et){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;v.setFromMatrixPosition(et.matrixWorld);for(let bt=0,D=L.length;bt<D;bt++){let O=L[bt];if(O.texture!==null&&O.boundingBox.containsPoint(v))return O}return null}function gr(L,et,bt,D,O){et.isScene!==!0&&(et=Q),ft.resetTextureUnits();let st=et.fog,dt=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?et.environment:null,St=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Be.workingColorSpace,kt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,Pt=Vt.get(D.envMap||dt,kt),te=D.vertexColors===!0&&!!bt.attributes.color&&bt.attributes.color.itemSize===4,Ht=!!bt.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Yt=!!bt.morphAttributes.position,ue=!!bt.morphAttributes.normal,Le=!!bt.morphAttributes.color,Ie=fs;D.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ie=A.toneMapping);let Ae=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,Ve=Ae!==void 0?Ae.length:0,le=it.get(D),Bn=M.state.lights;if(Y===!0&&(P===!0||L!==vt)){let je=L===vt&&D.id===ht;ct.setState(D,L,je)}let Ce=!1;D.version===le.__version?(le.needsLights&&le.lightsStateVersion!==Bn.state.version||le.outputColorSpace!==St||O.isBatchedMesh&&le.batching===!1||!O.isBatchedMesh&&le.batching===!0||O.isBatchedMesh&&le.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&le.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&le.instancing===!1||!O.isInstancedMesh&&le.instancing===!0||O.isSkinnedMesh&&le.skinning===!1||!O.isSkinnedMesh&&le.skinning===!0||O.isInstancedMesh&&le.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&le.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&le.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&le.instancingMorph===!1&&O.morphTexture!==null||le.envMap!==Pt||D.fog===!0&&le.fog!==st||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==ct.numPlanes||le.numIntersection!==ct.numIntersection)||le.vertexAlphas!==te||le.vertexTangents!==Ht||le.morphTargets!==Yt||le.morphNormals!==ue||le.morphColors!==Le||le.toneMapping!==Ie||le.morphTargetsCount!==Ve||!!le.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Ce=!0):(Ce=!0,le.__version=D.version);let Ln=le.currentProgram;Ce===!0&&(Ln=mr(D,et,O),R&&D.isNodeMaterial&&R.onUpdateProgram(D,Ln,le));let yi=!1,vs=!1,xr=!1,Je=Ln.getUniforms(),yn=le.uniforms;if(E.useProgram(Ln.program)&&(yi=!0,vs=!0,xr=!0),D.id!==ht&&(ht=D.id,vs=!0),le.needsLights){let je=Hi(M.state.lightProbeGridArray,O);le.lightProbeGrid!==je&&(le.lightProbeGrid=je,vs=!0)}if(yi||vt!==L){E.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Je.setValue(G,"projectionMatrix",L.projectionMatrix),Je.setValue(G,"viewMatrix",L.matrixWorldInverse);let bs=Je.map.cameraPosition;bs!==void 0&&bs.setValue(G,tt.setFromMatrixPosition(L.matrixWorld)),I.logarithmicDepthBuffer&&Je.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&Je.setValue(G,"isOrthographic",L.isOrthographicCamera===!0),vt!==L&&(vt=L,vs=!0,xr=!0)}if(le.needsLights&&(Bn.state.directionalShadowMap.length>0&&Je.setValue(G,"directionalShadowMap",Bn.state.directionalShadowMap,ft),Bn.state.spotShadowMap.length>0&&Je.setValue(G,"spotShadowMap",Bn.state.spotShadowMap,ft),Bn.state.pointShadowMap.length>0&&Je.setValue(G,"pointShadowMap",Bn.state.pointShadowMap,ft)),O.isSkinnedMesh){Je.setOptional(G,O,"bindMatrix"),Je.setOptional(G,O,"bindMatrixInverse");let je=O.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Je.setValue(G,"boneTexture",je.boneTexture,ft))}O.isBatchedMesh&&(Je.setOptional(G,O,"batchingTexture"),Je.setValue(G,"batchingTexture",O._matricesTexture,ft),Je.setOptional(G,O,"batchingIdTexture"),Je.setValue(G,"batchingIdTexture",O._indirectTexture,ft),Je.setOptional(G,O,"batchingColorTexture"),O._colorsTexture!==null&&Je.setValue(G,"batchingColorTexture",O._colorsTexture,ft));let Ms=bt.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&q.update(O,bt,Ln),(vs||le.receiveShadow!==O.receiveShadow)&&(le.receiveShadow=O.receiveShadow,Je.setValue(G,"receiveShadow",O.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&et.environment!==null&&(yn.envMapIntensity.value=et.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=By()),vs){if(Je.setValue(G,"toneMappingExposure",A.toneMappingExposure),le.needsLights&&_a(yn,xr),st&&D.fog===!0&&fe.refreshFogUniforms(yn,st),fe.refreshMaterialUniforms(yn,D,j,at,M.state.transmissionRenderTarget[L.id]),le.needsLights&&le.lightProbeGrid){let je=le.lightProbeGrid;yn.probesSH.value=je.texture,yn.probesMin.value.copy(je.boundingBox.min),yn.probesMax.value.copy(je.boundingBox.max),yn.probesResolution.value.copy(je.resolution)}sa.upload(G,Hs(le),yn,ft)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(sa.upload(G,Hs(le),yn,ft),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&Je.setValue(G,"center",O.center),Je.setValue(G,"modelViewMatrix",O.modelViewMatrix),Je.setValue(G,"normalMatrix",O.normalMatrix),Je.setValue(G,"modelMatrix",O.matrixWorld),D.uniformsGroups!==void 0){let je=D.uniformsGroups;for(let bs=0,yr=je.length;bs<yr;bs++){let jc=je[bs];Ct.update(jc,Ln),Ct.bind(jc,Ln)}}return Ln}function _a(L,et){L.ambientLightColor.needsUpdate=et,L.lightProbe.needsUpdate=et,L.directionalLights.needsUpdate=et,L.directionalLightShadows.needsUpdate=et,L.pointLights.needsUpdate=et,L.pointLightShadows.needsUpdate=et,L.spotLights.needsUpdate=et,L.spotLightShadows.needsUpdate=et,L.rectAreaLights.needsUpdate=et,L.hemisphereLights.needsUpdate=et}function Kc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(L,et,bt){let D=it.get(L);D.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),it.get(L.texture).__webglTexture=et,it.get(L.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:bt,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,et){let bt=it.get(L);bt.__webglFramebuffer=et,bt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(L,et=0,bt=0){Z=L,z=et,k=bt;let D=null,O=!1,st=!1;if(L){let St=it.get(L);if(St.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(G.FRAMEBUFFER,St.__webglFramebuffer),ot.copy(L.viewport),Et.copy(L.scissor),rt=L.scissorTest,E.viewport(ot),E.scissor(Et),E.setScissorTest(rt),ht=-1;return}else if(St.__webglFramebuffer===void 0)ft.setupRenderTarget(L);else if(St.__hasExternalTextures)ft.rebindTextures(L,it.get(L.texture).__webglTexture,it.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let te=L.depthTexture;if(St.__boundDepthTexture!==te){if(te!==null&&it.has(te)&&(L.width!==te.image.width||L.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(L)}}let kt=L.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(st=!0);let Pt=it.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Pt[et])?D=Pt[et][bt]:D=Pt[et],O=!0):L.samples>0&&ft.useMultisampledRTT(L)===!1?D=it.get(L).__webglMultisampledFramebuffer:Array.isArray(Pt)?D=Pt[bt]:D=Pt,ot.copy(L.viewport),Et.copy(L.scissor),rt=L.scissorTest}else ot.copy(Ut).multiplyScalar(j).floor(),Et.copy(qt).multiplyScalar(j).floor(),rt=It;if(bt!==0&&(D=N),E.bindFramebuffer(G.FRAMEBUFFER,D)&&E.drawBuffers(L,D),E.viewport(ot),E.scissor(Et),E.setScissorTest(rt),O){let St=it.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+et,St.__webglTexture,bt)}else if(st){let St=et;for(let kt=0;kt<L.textures.length;kt++){let Pt=it.get(L.textures[kt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+kt,Pt.__webglTexture,bt,St)}}else if(L!==null&&bt!==0){let St=it.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,St.__webglTexture,bt)}ht=-1},this.readRenderTargetPixels=function(L,et,bt,D,O,st,dt,St=0){if(!(L&&L.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=it.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&dt!==void 0&&(kt=kt[dt]),kt){E.bindFramebuffer(G.FRAMEBUFFER,kt);try{let Pt=L.textures[St],te=Pt.format,Ht=Pt.type;if(L.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+St),!I.textureFormatReadable(te)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I.textureTypeReadable(Ht)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=L.width-D&&bt>=0&&bt<=L.height-O&&G.readPixels(et,bt,D,O,Bt.convert(te),Bt.convert(Ht),st)}finally{let Pt=Z!==null?it.get(Z).__webglFramebuffer:null;E.bindFramebuffer(G.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(L,et,bt,D,O,st,dt,St=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=it.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&dt!==void 0&&(kt=kt[dt]),kt)if(et>=0&&et<=L.width-D&&bt>=0&&bt<=L.height-O){E.bindFramebuffer(G.FRAMEBUFFER,kt);let Pt=L.textures[St],te=Pt.format,Ht=Pt.type;if(L.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+St),!I.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Yt),G.bufferData(G.PIXEL_PACK_BUFFER,st.byteLength,G.STREAM_READ),G.readPixels(et,bt,D,O,Bt.convert(te),Bt.convert(Ht),0);let ue=Z!==null?it.get(Z).__webglFramebuffer:null;E.bindFramebuffer(G.FRAMEBUFFER,ue);let Le=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await up(G,Le,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Yt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,st),G.deleteBuffer(Yt),G.deleteSync(Le),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,et=null,bt=0){let D=Math.pow(2,-bt),O=Math.floor(L.image.width*D),st=Math.floor(L.image.height*D),dt=et!==null?et.x:0,St=et!==null?et.y:0;ft.setTexture2D(L,0),G.copyTexSubImage2D(G.TEXTURE_2D,bt,0,0,dt,St,O,st),E.unbindTexture()},this.copyTextureToTexture=function(L,et,bt=null,D=null,O=0,st=0){let dt,St,kt,Pt,te,Ht,Yt,ue,Le,Ie=L.isCompressedTexture?L.mipmaps[st]:L.image;if(bt!==null)dt=bt.max.x-bt.min.x,St=bt.max.y-bt.min.y,kt=bt.isBox3?bt.max.z-bt.min.z:1,Pt=bt.min.x,te=bt.min.y,Ht=bt.isBox3?bt.min.z:0;else{let yn=Math.pow(2,-O);dt=Math.floor(Ie.width*yn),St=Math.floor(Ie.height*yn),L.isDataArrayTexture?kt=Ie.depth:L.isData3DTexture?kt=Math.floor(Ie.depth*yn):kt=1,Pt=0,te=0,Ht=0}D!==null?(Yt=D.x,ue=D.y,Le=D.z):(Yt=0,ue=0,Le=0);let Ae=Bt.convert(et.format),Ve=Bt.convert(et.type),le;et.isData3DTexture?(ft.setTexture3D(et,0),le=G.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(ft.setTexture2DArray(et,0),le=G.TEXTURE_2D_ARRAY):(ft.setTexture2D(et,0),le=G.TEXTURE_2D),E.activeTexture(G.TEXTURE0),E.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,et.flipY),E.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),E.pixelStorei(G.UNPACK_ALIGNMENT,et.unpackAlignment);let Bn=E.getParameter(G.UNPACK_ROW_LENGTH),Ce=E.getParameter(G.UNPACK_IMAGE_HEIGHT),Ln=E.getParameter(G.UNPACK_SKIP_PIXELS),yi=E.getParameter(G.UNPACK_SKIP_ROWS),vs=E.getParameter(G.UNPACK_SKIP_IMAGES);E.pixelStorei(G.UNPACK_ROW_LENGTH,Ie.width),E.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ie.height),E.pixelStorei(G.UNPACK_SKIP_PIXELS,Pt),E.pixelStorei(G.UNPACK_SKIP_ROWS,te),E.pixelStorei(G.UNPACK_SKIP_IMAGES,Ht);let xr=L.isDataArrayTexture||L.isData3DTexture,Je=et.isDataArrayTexture||et.isData3DTexture;if(L.isDepthTexture){let yn=it.get(L),Ms=it.get(et),je=it.get(yn.__renderTarget),bs=it.get(Ms.__renderTarget);E.bindFramebuffer(G.READ_FRAMEBUFFER,je.__webglFramebuffer),E.bindFramebuffer(G.DRAW_FRAMEBUFFER,bs.__webglFramebuffer);for(let yr=0;yr<kt;yr++)xr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,it.get(L).__webglTexture,O,Ht+yr),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,it.get(et).__webglTexture,st,Le+yr)),G.blitFramebuffer(Pt,te,dt,St,Yt,ue,dt,St,G.DEPTH_BUFFER_BIT,G.NEAREST);E.bindFramebuffer(G.READ_FRAMEBUFFER,null),E.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(O!==0||L.isRenderTargetTexture||it.has(L)){let yn=it.get(L),Ms=it.get(et);E.bindFramebuffer(G.READ_FRAMEBUFFER,B),E.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let je=0;je<kt;je++)xr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,yn.__webglTexture,O,Ht+je):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yn.__webglTexture,O),Je?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ms.__webglTexture,st,Le+je):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ms.__webglTexture,st),O!==0?G.blitFramebuffer(Pt,te,dt,St,Yt,ue,dt,St,G.COLOR_BUFFER_BIT,G.NEAREST):Je?G.copyTexSubImage3D(le,st,Yt,ue,Le+je,Pt,te,dt,St):G.copyTexSubImage2D(le,st,Yt,ue,Pt,te,dt,St);E.bindFramebuffer(G.READ_FRAMEBUFFER,null),E.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Je?L.isDataTexture||L.isData3DTexture?G.texSubImage3D(le,st,Yt,ue,Le,dt,St,kt,Ae,Ve,Ie.data):et.isCompressedArrayTexture?G.compressedTexSubImage3D(le,st,Yt,ue,Le,dt,St,kt,Ae,Ie.data):G.texSubImage3D(le,st,Yt,ue,Le,dt,St,kt,Ae,Ve,Ie):L.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,st,Yt,ue,dt,St,Ae,Ve,Ie.data):L.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,st,Yt,ue,Ie.width,Ie.height,Ae,Ie.data):G.texSubImage2D(G.TEXTURE_2D,st,Yt,ue,dt,St,Ae,Ve,Ie);E.pixelStorei(G.UNPACK_ROW_LENGTH,Bn),E.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ce),E.pixelStorei(G.UNPACK_SKIP_PIXELS,Ln),E.pixelStorei(G.UNPACK_SKIP_ROWS,yi),E.pixelStorei(G.UNPACK_SKIP_IMAGES,vs),st===0&&et.generateMipmaps&&G.generateMipmap(le),E.unbindTexture()},this.initRenderTarget=function(L){it.get(L).__webglFramebuffer===void 0&&ft.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ft.setTextureCube(L,0):L.isData3DTexture?ft.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ft.setTexture2DArray(L,0):ft.setTexture2D(L,0),E.unbindTexture()},this.resetState=function(){z=0,k=0,Z=null,E.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var of=(n,t,e)=>Math.min(e,Math.max(t,n)),xn={x:.92,z:1.84},md={x:-6.13,z:2.75},Fn={x:2.58,z:.66},ds={x:.28,y:2.24,z:.2},jp=()=>({x:-1.23,z:2.26,yaw:-.074,heading:Math.PI/2}),Bs=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),Tc=n=>Bs(n,xn)<.013,hn=n=>Math.atan2(Math.sin(n),Math.cos(n)),af=(n,t)=>({x:of(n,-6.13,4.69),z:of(t,.39,5.16)}),Qp={front:-1.18,back:6.68,edge:6.91},t1=.202,e1=43;function n1(n,t,e,i){let s=Math.cos(n.yaw),r=Math.sin(n.yaw),o=i/Math.hypot(t,e),a=n.x+o*(t*s-e*r),c=n.z-o*(t*r+e*s),h=af(a,c);return a!==h.x&&Math.abs(c-n.z)<i*.35&&(h.z=n.z),c!==h.z&&Math.abs(a-n.x)<i*.35&&(h.x=n.x),h}var oo=(n,t)=>Math.atan2(t.x-n.x,n.z-t.z);function i1(n){let t=Math.round(hn(n.heading+n.yaw)/(Math.PI/4));return{direction:Math.abs(t),side:t<0&&t>-4?-1:1}}function gd({x:n,z:t,yaw:e}){let i=Math.sin(e),s=Math.cos(e),r=.48*n+.24,o=.48*(t-xn.z)+.06,a=of(5.48-r*i-o*s,4.97,5.63),c=of(r*s-o*i,-1.52,1.52);return{x:n+a*i-c*s,y:2.47,z:t+a*s+c*i}}var cf=1.62,rr=.55,Kp=gd({...xn,yaw:rr}),xd=Object.fromEntries(Object.keys(ds).map(n=>[n,Kp[n]+(ds[n]-Kp[n])*cf]));function s1(n,t,e){let i=hn(n.yaw+t);if(e||!Tc(n))return{yaw:i,rang:!1};let s=hn(rr-n.yaw)*Math.sign(t),o=(s<0?s+2*Math.PI:s)<=Math.abs(t)||Math.abs(hn(rr-i))<.046;return{yaw:o?rr:i,rang:o}}function yd(n){return n.found&&!n.read?"print":Bs(n,Fn)<1.12?"kitty":Bs(n,md)<1.71?"door":n.won&&!n.found?"kitty":n.centered||Bs(n,ds)<1?"sun":n.found?"print":"tile"}function _d(n){let t=Math.sin(n)<-.45?-1:1,e=Fn.x-t*.59*Math.cos(n),i=Fn.z+t*.59*Math.sin(n);return{x:e,z:i,side:t}}function r1(n,t,e){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s);return r<=e?{...t,arrived:!0}:{x:n.x+e*i/r,z:n.z+e*s/r,arrived:!1}}function ao(n){let t=n.domElement,e=Math.round(Math.min(3456,Math.max(1672,t.clientWidth*window.devicePixelRatio)));t.width!==e&&n.setSize(e,Math.round(e*941/1672),!1)}function o1({width:n,height:t}){let e=n/(Math.PI/2+.19);return{x:e/n,y:e/t}}var a1={day:"marina",night:"indigo",town:"campanile",lamps:"campanilenight",port:"porto",boats:"portonight",grove:"limonaia",villa:"limonaianight",cape:"headland",trees:"cypress"},lf=Object.values(a1);function hf(n,t,e=!1){let i={late:{value:0},dusk:{value:0},time:{value:0}};for(let[r,o]of Object.entries(a1))i[r]={value:t(o)};i.scale={value:o1(i.day.value.image)};let s=n(new ne(2,2),new gn({uniforms:i,depthWrite:!1,defines:e?{LOGGIA:1}:{},vertexShader:`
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
      }`,fragmentShader:Oy}),0,0,0);return s.frustumCulled=!1,s.renderOrder=-5,s}var Oy=`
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
  }`;var ff=["nina","leftward","leftwalk","stroll","amble","skip","stride","marching","backswing","descent"];function oa(n){let t=(p,b,m,x,_,y,v,w)=>({sheet:p,x:b,y:m,w:x,h:_,px:y,py:v,size:1.48/w}),e=[[314,483],[769,484],[1218,484],[324,998],[778,997],[1192,996]].map(([p,b],m)=>{let x=m%3*512,_=m<3?0:512;return t("nina",x,_,512,512,p-x,b-_,m<3?468:479)}),i=[t("leftward",0,0,580,887,350,854,832),t("leftward",580,0,590,887,279,850,830),t("leftward",1170,0,604,887,266,853,833)],s=[[220,551,915,1261],[212,547,901,1254],[209,553,907,1257]].map((p,b)=>p.map((m,x)=>t("leftwalk",362*x,362*b,362,362,m-362*x,[351,346,347][b],340))),r=(p,b,m,x,_)=>x.map((y,v)=>{let w=Math.floor(v*443.5);return t(p,w,b,443,443,y-w,_[v]-b,m)}),o=[r("stroll",0,395,[260,683,1104,1529],[411,410,410,410]),r("amble",0,409,[238,673,1113,1559],[433,428,429,427]),r("skip",0,414,[246,691,1125,1582],[430,430,429,429]),r("amble",444,404,[247,682,1128,1551],[861,865,857,865]),r("stroll",444,402,[257,678,1099,1524],[861,861,861,861])],[a,,c,h]=r("skip",444,415,[261,668,1061,1507],[868,868,831,833]),u=r("stride",0,394,[237,686,1124,1580],[427,402,421,394]),f=r("stride",444,394,[216,684,1131,1572],[856,854,854,868]),d=(p,b,m)=>{let x=p%3*512,_=p<3?0:512;return t("backswing",x,_,512,512,b-x,m-_,483)},l=(p,b)=>{let m=Math.floor(p*443.5);return t("marching",m,0,443,887,b-m,830,791)};o[0][2]=l(2,1148),o[0][3]=l(3,1587),o[4][2]=l(0,262),o[4][3]=l(1,712),o[1][2]=d(2,1270,506),o[2][2]=d(0,276,498),o[2][3]=d(3,283,1009),o[3][2]=d(5,1254,1008),u[2]=d(1,767,506),f[2]=t("descent",0,0,887,887,365,861,884),f[3]=t("descent",887,0,887,887,346,881,884);for(let p of[...e,...i,...s.flat(),...o.flat(),a,c,h,...u,...f])p.map=n(p.sheet,[p.x,p.y,p.w,p.h]);return(p,b,m,x,_=!1)=>{let{direction:y,side:v}=i1({...b,yaw:x}),w=b.slope&&y===2?b.slope>0?u:f:o[y],M=b.walking?w[Math.floor(b.distance/.238)%4]:e[y],S=M;b.tentative?S=e[5]:(b.lookingUp||b.centered&&y===2&&!b.walking)&&(S=a),_&&(S=b.stroke===0?c:h);let g=v<0&&S===M&&!b.slope;g&&(S=b.walking?s[y-1][w.indexOf(S)]:i[y-1]);let T=_?b.petSide:g?1:v,A=(S.w/2-S.px)*T*S.size;return p.material.map=S.map,p.scale.set(S.w*S.size*T,S.h*S.size,1),p.position.set(b.x+A*Math.cos(x),m+(S.py-S.h/2)*S.size+.009,b.z-A*Math.sin(x)),p.rotation.y=x,b.walking&&y===2&&M===S&&!b.slope&&(S===w[0]||S===w[2])}}function ui(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ln,h=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!i.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l])}if(t){let l;if(e)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,u),h+=l}}if(e){let u=0,f=[];for(let d=0;d<n.length;++d){let l=n[d].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+u);u+=n[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=c1(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let l=[];for(let b=0;b<o[u].length;++b)l.push(o[u][b][d]);let p=c1(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function c1(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Cn(o,e,i),c=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute){let f=c/e;for(let d=0,l=u.count;d<l;d++)for(let p=0;p<e;p++){let b=u.getComponent(d,p);a.setComponent(d+f,p,b)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function l1(n){let t=new ne(8.21,4.95,180,120),e=t.attributes.position,i=t.attributes.uv;for(let s=0;s<e.count;s++){let r=Math.abs(i.getX(s)*720-360),o=(1-i.getY(s))*480,a=0;if(n){let c=Math.hypot(r,Math.min(o-172,0));c<110&&(a=-.09),c>=110&&c<145&&(a=.14),r>=102&&r<=152&&(o>=162&&o<=178||o>=429)&&(a=.19),r>238&&r<337&&o>=253&&o<=267&&(a=.15),r>175&&r<225&&o>121&&o<180&&(a=.2);let h=Math.abs(r-192)/40;h<1&&o>368&&(a=.37*Math.sqrt(1-h*h))}else for(let c of[0,230]){let h=Math.abs(r-c);h<65&&o>357&&o<375&&(a=.22),o>175&&o<357&&((c&&r>176&&r<288||!c&&h<55)&&(a=-.07),(c&&r>243&&r<288||!c&&h>55&&h<90)&&(a=.14))}e.setZ(s,a)}return t.computeVertexNormals(),t}function h1(n){let t=n===1,e=t?[[.117,0],[.138,.02],[.131,.037],[.19,.115],[.202,.205],[.185,.265],[.146,.29],[.159,.329],[.124,.332],[.117,.29],[0,.28]]:[[.143,0],[.172,.026],[.17,.056],[.253,.166],[.26,.277],[.183,.376],[.202,.405],[.145,.411],[.133,.337],[0,.327]],i=new wn(e.map(p=>new Dt(...p)),28),s=i.attributes.position,r=i.attributes.uv,o=t?.329:.405;for(let p=0;p<s.count;p++)r.setY(p,Math.min(1,s.getY(p)/o));let a=[];for(let[p,b,m,x]of[[o,t?.154:.194,.012,n===2?2443128:14055491],[o-.025,t?.15:.188,.005,16036704],[.025,t?.137:.17,.009,n===2?2312077:12082226]])a.push(ps(new oe(b,m,6,28).rotateX(Math.PI/2).translate(0,p,0),x));let c=new Qt(t?.115:.14,.11,.016,24).translate(0,o-.036,0);a.push(ps(c,4796204));let h=[];for(let p=0;p<4;p++){let b=new ne(t?.78:.89,t?.526:.53,8,5),m=b.attributes.position;for(let x=0;x<m.count;x++){let _=m.getX(x),y=m.getY(x);m.setZ(x,.27-_*_*.94-y*y*1.41)}b.rotateY(p*Math.PI/2+.21).translate(0,t?.738:.608,0),h.push(b)}h.push(new ne(.68,.57).rotateX(-Math.PI/2).translate(0,t?.79:.666,0));let u=ui(a),f=u.attributes.uv;for(let p=0;p<f.count;p++)f.setXY(p,(1272+f.getX(p)*21)/1536,1-(300+f.getY(p)*13)/1024);let d=[u],l;if(t){let p=new ri(new si([[0,.267,0],[.007,.37,-.009],[-.025,.443,-.006],[-.016,.527,.004],[0,.58,.009]].map(_=>new W(..._))),14,.029,10),b=new Qt(.014,.027,.24,9).rotateZ(-.68).translate(.071,.481,0),m=new Qt(.01,.021,.205,8).rotateZ(.82).translate(-.094,.505,.01);for(let _ of[p,b,m]){let y=_.attributes.uv;for(let v=0;v<y.count;v++){let w=y.getX(v),M=y.getY(v),S=_===p?M:w,g=_===p?w:M;y.setXY(v,(752+S*14)/1536,1-(277+g*42)/1024)}d.push(ps(_,16774351))}let x=[];for(let _=0;_<5;_++){let y=new ne(.168,.151).rotateX(-.42);y.translate(0,.339,.147).rotateY(_*1.256),x.push(y)}l=ui(x)}return{pot:i,trim:ui(d),crown:ui(h),sprouts:l}}function f1(n,t){let e=document.createElement("canvas"),i=e.width=160,s=e.height=320,r=e.getContext("2d");r.drawImage(n,0,0,i,s);let o=r.getImageData(0,0,i,s).data,a=(d,l)=>d<i&&l<s&&o[(d+l*i)*4+3]>110,c=[],h=.66/i;function u(d,l,p,b){c.push(d,l,0,p,b,0,p,b,-t,d,l,0,p,b,-t,d,l,-t)}for(let d=0;d<=s;d++)for(let l=0;l<=i;l++){let p=l*h-.33,b=.66-d*h,m=a(l,d);m!==(l>0&&a(l-1,d))&&u(p,b,p,b-h),m!==(d>0&&a(l,d-1))&&u(p,b,p+h,b)}let f=new ln;return f.setAttribute("position",new Ee(c,3)),f.computeVertexNormals(),f}function aa(n,t=0){let{position:e,normal:i,uv:s}=n.attributes;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),c=e.getZ(r),h=Math.abs(i.getZ(r))>.72;s.setXY(r,(h?o:c)/1.17+t,(h?a:a*i.getX(r)-o*i.getY(r))/1.17+.35*t)}return n}function ps(n,t){let{position:e}=n.attributes,i=new Float32Array(e.count*3),s=new re(t);for(let r=0;r<e.count;r++)s.toArray(i,r*3);return n.setAttribute("color",new Cn(i,3)),n}function u1(){let n=[];function i(h,u,f,d,l,p=6){let b=new Qt(h,u,f,p).translate(0,d,0);n.push(ps(b,l))}i(.042,.165,.087,.213,2437697),i(.162,.164,.022,.16,16168540),i(.158,.145,.017,.14,2437697),i(.112,.132,.016,-.137,16168540),i(.132,.082,.052,-.17,2437697),i(.065,.041,.038,-.21,16168540);for(let[h,u,f]of[[.262,.033,16168540],[.288,.022,2437697],[-.239,.031,2437697],[-.266,.015,16168540]])n.push(ps(new Ge(u,12,8).translate(0,h,0),f));for(let h=0;h<6;h++){let u=h*Math.PI/3,f=new Qt(.012,.009,.28,7).rotateX(.14).translate(0,0,.126).rotateY(u);n.push(ps(f,2437697)),n.push(ps(new Ge(.016,8,5).translate(0,.16,.167).rotateY(u),16168540))}for(let h of[[[0,.284],[.024,.36],[.134,.37],[.296,.24],[.312,.21]],[[.312,-.285],[.312,.32]],[[.315,.19],[.241,.035],[.187,.019],[.16,.072],[.193,.097],[.202,.076]],[[.31,.13],[.298,-.123],[.197,-.25],[.09,-.233],[.078,-.181],[.106,-.175]]]){let u=new si(h.map(([f,d])=>new W(0,d,-f)));n.push(ps(new ri(u,22,.012,6,!1),2437697))}let s=new Qt(.143,.104,.27,6,1,!0),r=s.attributes.uv;for(let h=0;h<r.count;h++)r.setX(h,6*r.getX(h));let o=document.createElement("canvas");o.width=64,o.height=128;let a=o.getContext("2d"),c=a.createRadialGradient(31,72,3,31,67,75);for(let[h,u]of[[0,"#fffde6"],[.17,"#fff0b3"],[.43,"#ffd679"],[.72,"#ee933b"],[1,"#853c20"]])c.addColorStop(h,u);return a.fillStyle=c,a.fillRect(0,0,64,128),a.fillStyle="#fffbea88",a.fillRect(6,11,4,89),a.fillRect(11,14,17,3),a.fillStyle="#84401366",a.fillRect(55,0,9,128),{frame:ui(n),glass:s,panel:o}}function vd(n){let t=[],e=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296;function i(h,u,f,d,l,p=16777215){let b=h.attributes.uv;for(let m=0;m<b.count;m++)b.setXY(m,(u+b.getX(m)*d)/1254,1-(f+(1-b.getY(m))*l)/1254);return ps(h,p)}let s=new si([[0,0,0],[.38,-.065,.1],[.83,-.17,.035],[1.29,-.135,.15],[1.73,-.33,.23],[2.02,-.49,.21]].map(h=>new W(...h)));t.push(i(new ri(s,28,.021,7),1025,747,28,22,8409131));let r=new ne(1,1,2,6),o=r.attributes.position;for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getY(h)+.5,d=Math.sin(f*Math.PI);o.setXYZ(h,.43*u*d+.06*f*f,-.31*f*f-Math.abs(u)*d*.15,f)}r.computeVertexNormals();let a=new wn([[0,-.107],[.018,-.1],[.024,-.085],[.052,-.065],[.07,-.024],[.069,.018],[.055,.049],[.023,.074],[0,.081]].map(h=>new Dt(...h)),14),c=[16771218,16773070,10078390,16772260,16771682,12049021];for(let h=0;h<24;h++){let u=s.getPoint((h+.4)/24),f=h*2.4,d=new W(.083+.064*e(),.11*Math.cos(f)-.084,.21*Math.sin(f)).add(u),l=new Zo(u,d);t.push(i(new ri(l,1,.007,5),1025,747,28,22,9468198));for(let p=0;p<5;p++){let b=.15+e()*.16,m=r.clone().scale(b,b,b);m.rotateZ(e()-.5).rotateX(e()-.54).rotateY(f+1.27*p),m.translate(d.x,d.y,d.z);let x=i(m,109,222,29,76,c[Math.floor(e()*c.length)]),_=x.attributes.color;for(let y=1;y<_.count;y+=3)_.setXYZ(y,_.getX(y)*1.36,_.getY(y)*1.2,_.getZ(y)*1.09);t.push(x)}if(h%6===2)t.push(i(a.clone().rotateZ(e()*.8-.4).translate(d.x,d.y-.069,d.z),319,442,49,65));else if(h%4===0){for(let p=0;p<5;p++){let b=new Ge(1,6,4).scale(.016,.034,.009);b.translate(0,.027,0).rotateZ(1.257*p).rotateX(-.67).translate(d.x,d.y,d.z),t.push(i(b,905,701,15,12))}t.push(i(new Ge(.014,8,5).translate(d.x,d.y-.009,d.z+.007),330,442,32,34))}}return ui(t)}function d1(){let n=[];for(let t=0;t<4;t++){let e=t*Math.PI/2;n.push(ps(new Pe(1,.006,.008).translate(0,.018,.511).rotateY(e),16763239));for(let i=-3;i<=4;i++){let s=new Ge(i===4?.024:.011,10,6);s.scale(1,.4,1).translate(i*.125,.019,.497).rotateY(e),n.push(ps(s,i===4?16765299:16431441))}}return ui(n)}var Os=Math.PI;async function p1(n){let t={},e=["lemon","bloom","stone","pavers",...lf,"meridian","vespers","props","shutters","doorway",...ff];return await Promise.all(e.map(async i=>{t[i]=await n(i)})),t}function m1(n,t,e){let i=new Fs({canvas:n,antialias:!0,alpha:!1});ao(i),i.shadowMap.enabled=!0,i.shadowMap.type=Bi;let s=new Li,r=new cn(e1,1672/941,1,100),o=new bi(16773083,2.5);o.position.set(7,8.5,-5.9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-9,right:9,top:8,bottom:-8,far:38}),o.shadow.bias=-16e-5,o.shadow.radius=1.45,o.shadow.normalBias=.012;let a=new Fi(12504063,16163207,1.59),c=new bi(16770472,.53);c.position.set(-3,.3,5),s.add(c),s.add(o,a,o.target);let h=new Set,u=D=>(h.add(D),D);function f(D,O){let st=t[D];if(O){let[St,kt,Pt,te]=O,Ht=document.createElement("canvas");Ht.width=Pt,Ht.height=te;let Yt=Ht.getContext("2d");D==="meridian"?(Yt.translate(627-St,627),Yt.rotate(Math.PI/12),Yt.drawImage(st,-627,-627)):Yt.drawImage(st,St,kt,Pt,te,0,0,Pt,te),st=Ht}let dt=u(new Gn(st));return dt.colorSpace=nn,dt.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),dt.needsUpdate=!0,dt}function d(D,O,st,dt,St,kt=s){let Pt=new Ke(u(D),u(O));return Pt.position.set(st,dt,St),kt.add(Pt),Pt}function l(D,O={}){return u(new Se({map:D,...O}))}function p(D,O=16777215){return u(new Ni({map:D,color:O}))}let b=new Map;function m(D){return b.has(D)||b.set(D,p(null,D)),b.get(D)}let x=hf(d,f,!0),_=p(f("stone",[631,4,619,618]));_.color.setRGB(1.45,1.83,2.22),_.map.wrapS=_.map.wrapT=Sn;let y=p(f("stone",[4,632,618,618]));y.map.wrapS=y.map.wrapT=Sn;let{front:v,back:w,edge:M}=Qp,S=f("pavers"),g=3.84;S.wrapS=S.wrapT=Mi;let T=d(new ne(1,1),p(S,16775930),0,0,0);T.rotation.x=-Os/2,T.receiveShadow=!0;function A(){let st=Y.visible?v:-18,dt=pt.visible?w:22;T.position.set(0/2,0,(st+dt)/2),T.scale.set(36,dt-st,1),S.repeat.set(36/g,(dt-st)/g),S.offset.set(.5+-18/g,(3.3-dt)/g)}let C=f("stone",[629,629,623,623]),R=d(new ne(.962,.962),p(C),xn.x,.009,xn.z);R.rotation.x=-Os/2,R.receiveShadow=!0,R.material.emissiveMap=C;let N=new Pe,B=new Map;function F(D,O,st,dt,St,kt,Pt){if(D===_||D===y){let Ht=[St,kt,Pt,Math.floor(5*Math.abs(Math.sin(O+st)))].join("/");B.has(Ht)||B.set(Ht,aa(new Pe(St,kt,Pt),O+st));let Yt=d(B.get(Ht),D,O,st,dt);return Yt.receiveShadow=Yt.castShadow=!0,Yt}let te=d(N,typeof D=="number"?m(D):D,O,st,dt);return te.scale.set(St,kt,Pt),te.receiveShadow=te.castShadow=!0,te}let z=11035944,k=16760651,Z=p(C);Z.emissive.setRGB(.055,.025,.008);for(let D of[-1,1])F(z,xn.x+D*.5,.009,xn.z,.04,.018,1.04),F(z,xn.x,.009,xn.z+D*.5,.99,.018,.04);let ht=new qn({vertexColors:!0,shininess:23,specular:11769711}),vt=d(d1(),ht,xn.x,0,xn.z);vt.receiveShadow=!0;let ot=3.32,Et=s.children.length;function rt(D){let O=(Pt,te,Ht)=>[D+te*Math.cos(Pt),2.65+Ht*Math.sin(Pt)],st=new mn;st.moveTo(D-3.32,2.62);for(let Pt=48;Pt>=0;Pt--)st.lineTo(...O(Pt*Os/48,3.1,1.36));st.lineTo(D+3.32,2.62),st.lineTo(D+3.32,6.8),st.lineTo(D-3.32,6.8);let dt=d(aa(new Un(st,{depth:.4,bevelEnabled:!1})),y,0,0,v-.2);dt.receiveShadow=!0;let St=[];for(let Pt=0;Pt<23;Pt++){let te=Os*(Pt+.025)/23,Ht=Os*(Pt+.975)/23,Yt=new mn;Yt.moveTo(...O(te,3.09,1.34)),Yt.lineTo(...O(Ht,3.09,1.34));let ue=Pt===11?1.75:1.64;Yt.lineTo(...O(Ht,3.32,ue)),Yt.lineTo(...O(te,3.32,ue));let Le=new Un(Yt,{depth:.53,bevelThickness:.006,bevelSize:.005,bevelSegments:1});St.push(aa(Le,.271*Pt))}let kt=d(ui(St),_,0,0,v-.26);kt.receiveShadow=!0}for(let D of[-6.64,0,6.64])rt(D);for(let D of[-1,1])F(y,D*14,3.4,v,8.16,6.8,.4),F(_,D*9.91,1.38,v,.46,2.76,.48);let gt=new wn([[.085,.027],[.085,.054],[.068,.056],[.059,.077],[.052,.11],[.064,.142],[.094,.19],[.105,.225],[.104,.249],[.095,.278],[.058,.339],[.039,.382],[.037,.413],[.046,.438],[.062,.447],[.062,.466]].map(([D,O])=>new Dt(D,O)),12),K=ui([gt,aa(new Pe(.17,.034,.17).translate(0,.017,0)),aa(new Pe(.14,.039,.14).translate(0,.48,0))]),X=u(new Is(u(K),_,51)),at=0;for(let D of[-6.64,0,6.64]){F(y,D,.11,v,6.64,.22,.36),F(_,D,.23,v,6.64,.1,.43),F(_,D,.851,v,6.64,.078,.405),F(_,D,.795,v,6.64,.041,.339);for(let O=-8;O<=8;O++)X.setMatrixAt(at++,new Re().makeTranslation(D+O*.359,.275,v))}s.add(X),X.castShadow=X.receiveShadow=!0;let j=[],xt=u1(),wt=u(new Nn(xt.panel));wt.colorSpace=nn,wt.wrapS=Mi;let Ut=l(wt);function qt(D,O,st){let dt=d(xt.frame,ht,D,O,st);dt.castShadow=dt.receiveShadow=!0,j.push({glass:d(xt.glass,Ut,D,O,st)})}function It(D,O){let{x:st,y:dt,z:St}=D.position,kt=new nr(16751932,0,4.7,1.42);kt.position.set(st,dt,O?w+v-St-.25:St+.25),s.add(kt);let Pt=G(1.23,O?pt:Y);return Pt.position.set(st,dt,St+.168),{halo:Pt,warmth:kt}}for(let D of[-1,1]){let O=D*ot;for(let dt=0;dt<8;dt++)F(_,O,.18+dt*.335,v,.512,.332,.53);for(let[dt,St,kt]of[[.22,.72,.44],[.49,.79,.095],[.59,.62,.11],[2.43,.59,.12],[2.56,.69,.16],[2.68,.82,.09]])F(_,O,dt,v,St,kt,St);qt(O,1.895,v+.571);let st=d(new ne(.36,.36),Z,O,1.16,v+.268);st.rotation.z=Os/4,st.receiveShadow=!0}for(let D of[_,y]){let O=s.children.slice(Et).filter(St=>St.material===D&&St.castShadow&&!St.isInstancedMesh),st=O.map(St=>St.geometry.clone().translate(St.position.x,St.position.y,St.position.z));s.remove(...O);let dt=d(ui(st),D,0,0,0);dt.castShadow=dt.receiveShadow=!0}let pt=new qe,Y=new qe;pt.position.z=w+v,pt.rotation.y=Os;for(let D of s.children.slice(Et)){if(D.isLight)continue;let O=D.clone();O.isInstancedMesh&&u(O),pt.add(O),Y.add(D)}s.add(pt,Y);let P=[],J=f("stone",[4,632,618,618]);J.wrapT=J.wrapS=Mi,J.repeat.y=1.24;for(let D of[-1,1]){let O=D*M,st=d(l1(D<0),l(f(D<0?"doorway":"shutters")),O,2.475,(v+w)/2),dt=new qe;s.add(dt),dt.position.set(O,0,(v+w)/2),dt.rotation.y=st.rotation.y=-D*Os/2,st.userData.trim=dt,d(new ne(8.21,6.84),p(J),0,3.42,-.112,dt);let St=[];st.userData.wings=St;for(let kt of[-1,1]){let Pt=new qe;dt.add(Pt),d(new ne(16,6.84),p(J),kt*12.1,3.42,-.112,Pt);for(let[te,Ht,Yt,ue]of[[2.57,.41,5.2,.38],[.165,.56,.33,.47],[.41,.49,.16,.44],[2.59,.46,.084,.41]])Pt.add(F(_,kt*4.13,te,-.038,Ht,Yt,ue));Pt.add(F(_,kt*12.1,.11,-.01,16,.22,.21)),St.push({wing:Pt,arcade:kt===D?pt:Y})}P.push(st),st.userData.sill=D>0?F(_,O-.03,.11,2.75,.16,.22,8):F(_,O+.19,.05,2.75,.4,.1,2.93)}let tt=u(new ne),Mt=[];function Q(D,O,st,dt,St,kt,Pt=!1){let te=Pt?p(D):l(D);te.alphaTest=.43,te.side=ge;let Ht=d(tt,te,O,st,dt);return Ht.scale.set(St,kt,1),Ht.castShadow=!0,Ht.receiveShadow=Pt,Pt||Mt.push(te),Ht}function yt(){let D=document.createElement("canvas");D.width=D.height=128;let O=D.getContext("2d"),st=O.createRadialGradient(64,64,0,64,64,64);return st.addColorStop(0,"#fff"),st.addColorStop(.36,"#ffffff99"),st.addColorStop(1,"#ffffff00"),O.fillStyle=st,O.fillRect(0,0,128,128),u(new Nn(D))}let Lt=yt();function G(D,O=s){let st=new Rr(u(new tr({map:Lt,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:fi})));return st.scale.set(D,D,1),O.add(st),st}function Wt(D,O,st,dt){let St=d(tt,l(Lt,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),D,.027,O);return St.rotation.x=-Os/2,St.scale.set(st,dt,1),St}let Xt=j.flatMap(({glass:D})=>[It(D,!1),It(D,!0)]),I=[[0,70,618,500],[625,0,629,617],[625,628,629,626]].map(D=>f("bloom",D)),E=u(new ne(1,1,9,6)),$=E.attributes.position;for(let D=0;D<$.count;D++)$.setZ(D,.16-.43*$.getX(D)**2-.14*$.getY(D));E.computeVertexNormals();let it=[],ft=[0,1,2].map(h1),Vt=[[258,344,106,111],[734,380,104,92],[1217,293,133,154]].map(D=>{let O=f("lemon",D);return O.wrapS=Sn,O.repeat.x=4,O}),$t=[f("bloom",[0,630,619,624]),f("lemon",[516,2,503,266]),f("lemon",[1043,16,477,249])],Tt=f("lemon"),At=f("lemon",[627,304,119,100]);function Gt(D,O,st,dt){let{pot:St,crown:kt,trim:Pt,sprouts:te}=ft[D],Ht=d(St,p(Vt[D]),O,.008,st),Yt=d(Pt,new Ni({vertexColors:!0,map:Tt}),O,.008,st),ue=d(kt,l($t[D],{alphaTest:.37,side:ge}),O,0,st);Mt.push(ue.material),ue.rotation.y=O*1.7+st;let Le=[Ht,ue,Yt];if(te){let Ie=d(te,l(At,{alphaTest:.4,side:ge}),O,.008,st);Mt.push(Ie.material),Le.push(Ie)}for(let Ie of Le)Ie.scale.setScalar(dt),Ie.material.transparent=!0,Ie.castShadow=!0;Ht.material.color.setRGB(1.34,1.25,1.18),Ht.rotation.y=O*.83+st,Ht.receiveShadow=Yt.receiveShadow=!0,it.push({body:Ht,pieces:Le,w:dt,base:Wt(O,st,dt*1.12,dt*1.05)})}let fe=new qe;s.add(fe);let V=(D,O)=>(O<0?Y:fe).add(D);function nt(D){let O=l(D.material.map,{alphaTest:.43,side:ge,colorWrite:!1,depthWrite:!1}),st=d(tt,O,0,0,0);return st.scale.copy(D.scale),st.position.copy(D.position),st.rotation.y=Math.atan2(o.position.x,-o.position.z)*-1,st.castShadow=!0,D.castShadow=!1,st}function ct(D,O,st,dt,St,kt=0,Pt=!1){let te=I[D-3],Ht=St*te.image.height/te.image.width,Yt=Q(te,O,st+Ht/2,dt,St,Ht);return Yt.geometry=E,Yt.scale.z=St,Yt.rotation.y=kt,Pt&&(Yt.scale.x=-St),(dt<v+.79||dt>w-.79)&&V(Yt,dt),Yt}let Rt=p(Vt[0],16435608);function Zt(D,O){V(F(Rt,D,.956,O,.717,.146,.312),O),V(F(14513480,D,1.03,O,.76,.04,.358),O),V(F(9782060,D,.898,O,.729,.028,.32),O);let st=O===w?Math.PI:0,dt=d(ft[0].crown,l($t[0],{alphaTest:.4,side:ge}),D,.812,O);V(dt,O),dt.scale.set(.767,.468,.47),dt.rotation.y=st,Mt.push(dt.material)}for(let D of[-1,1]){Gt(1,D*4.35,-.51,2.22-.125*D),Gt(D===1?0:2,D*3.41,-.27,.97),Gt(D===1?2:0,D*5.11,-.21,.76),ct(4,D*3.32,2.26+.025*D,v+.47,1.86+.14*D,D*.08,D<0),ct(5,D*4.52,2.6,v+.1,1.57,D*.14),ct(4,D*4.6,.44,v+.04,1.21),ct(3,D*4.68,2.46,1.25,3.3,-D*.54,D>0),Gt(1,D*4.31,6.03,1.85+.21*D),Gt(0,D*3.5,5.91,.9),Gt(2,D*5.73,5.87,1.21),ct(5,D*3.32,2.09,w-.42,2.21,0,D===1),ct(4,D*4.96,2.25,w-.61,2.77,0,D===-1),ct(3,D*2.38,2.79,5.39,2.81,D*.13,D===1);let O=D*2.18;Zt(O,w),ct(D===1?4:5,O,.31,w-.07,1.13,Math.PI)}Gt(1,6.11,3.87,2.11),Gt(0,5.72,3.53,.81),Gt(2,6.23,2.51,1.08),ct(3,-2.46,2.74,.78,2.93,.13),ct(4,2.8,2.55,.58,2.33,-.4),ct(5,1.63,3.12,-.44,1.4);for(let D of[-1.84,1.96])Zt(D,v);ct(4,-1.84,.29,v+.18,1.12,.23),ct(5,1.96,.28,v+.22,1.14,-.15),Gt(0,-2.7,-.23,.63),Gt(2,-5.88,-.23,1.12),Gt(0,5.65,1.35,1.24);let q=p(f("bloom"));q.vertexColors=!0,q.side=ge,q.color.setRGB(1.72,1.65,1.55);let Nt=[vd(718),vd(2003)];for(let[D,O,st,dt,St,kt,Pt]of[[-4.56,3.42,-.7,.88,-.26,-.06,0],[4.54,3.58,-.56,.84,3.29,.12,1],[5.26,3.94,1.92,1.13,2.49,.03,0],[3.46,4.39,.78,1.06,-.28,-.025,1],[-3.2,3.78,5.92,.97,.13,.01,1],[3.84,3.91,5.73,.87,3.04,-.09,0],[6.35,4.11,2.32,.97,-1.45,.04,0],[-5.74,3.88,1.45,.87,.68,-.19,1]]){let te=d(Nt[Pt],q,D,O,st);te.rotation.set(0,St,kt,"YXZ"),te.scale.setScalar(dt),te.castShadow=te.receiveShadow=!0}let mt=[];function Bt(D,O,st){let dt=new qe;s.add(dt),dt.position.set(D.x,D.y,D.z),dt.scale.setScalar(st),dt.rotation.y=.095;let St=Q(f("meridian",[O?0:626,0,628,1254]),0,0,0,.66,1.32);dt.add(St),St.position.x=O?-.329:.329;let kt=.049,Pt=St.clone();Pt.position.z=-kt,dt.add(Pt);let te=u(new qn({color:14061616,shininess:34,specular:16765049,side:ge}));d(f1(St.material.map.image,kt),te,St.position.x,0,0,dt);let Ht=O?-.185:.185,Yt=p(null,z),ue=u(new qn({color:k,specular:16769679,shininess:23}));d(new Qt(.008,.008,3.6,8),Yt,Ht,2.13,-.015,dt);let Le=[];for(let Ve=0;Ve<7;Ve++){let le=new oe(.018,.005,6,12);Le.push(le.scale(1,1.65,1).translate(Ht,.616+Ve*.063,-.015))}for(let Ve=0;Ve<4;Ve++)Le.push(new Ge(.021,12,8).translate(Ht,.58+Ve*.126,-.015));d(ui(Le),ue,0,0,0,dt);let Ie=[Yt,ue,te,St.material];for(let Ve of Ie)Ve.transparent=!0;let Ae=G(1.3,dt);Ae.position.set(Ht,0,.016),mt.push({group:dt,face:St,halo:Ae,finishes:Ie})}Bt(ds,!1,1),Bt(xd,!0,cf);let zt=G(.68);zt.position.set(ds.x,ds.y,ds.z+.024);let Ct=f("props",[1200,510,270,328]),Jt=Q(Ct,Fn.x,.244,Fn.z,.448,.54);Wt(Fn.x,Fn.z,.49,.27);let Kt=d(tt,l(f("vespers")),Fn.x-.11,.023,Fn.z+.077);Kt.scale.set(.33,.22,1),Kt.rotation.set(-Os/2,0,.33);let me=oa(f),ve=Q(Ct,0,0,0,1,1),dn=nt(ve),H=Wt(0,0,.64,.32),_t=G(.42),Ot=u(new Is(u(new eo(1,0)),m(16777215),61)),ce=new Rn;ce.scale.set(.037,.009,.019),s.add(Ot);let Me=Array.from({length:61},(D,O)=>{let st=Math.sin(O*76.43)*5,dt=1.92+2.12*Math.cos(O*11.2);return Ot.setColorAt(O,new re([14291274,16735867,16772044,15612010][O%4])),ce.position.set(st,.017,dt),ce.rotation.y=O,ce.updateMatrix(),Ot.setMatrixAt(O,ce.matrix),{x:st,z:dt}}).slice(0,17),He=Array.from({length:44},(D,O)=>{let st=G(.12+.09*Math.sin(O));return st.position.set(5.54*Math.sin(O*89),1.83+1.65*Math.sin(O*.56),-4.9),st}),_e=new re(10135515),en=new re(16777215),Ye=new re(12504063),ti=new re(7900408),li=new re(15971214),Jn=new re(8741804),Wn=new re(16769716),Vi=new re(10796799),mr=new re(16775930),Hs=new re(13032703),Ws=new re,Hi=new W,gr=new ir,_a=new vi(new W(0,1,0),0);function Kc(D,O){gr.setFromCamera({x:D,y:O},r);let st=gr.intersectObjects([Jt,...mt.map(kt=>kt.face)],!1).find(kt=>kt.object.visible&&kt.object.parent.visible);if(st)return st.object===Jt?"cat":"sun";let dt=gr.intersectObject(P[0],!1)[0]?.point;if(P[0].visible&&dt&&Math.abs(dt.z-2.75)<1.4&&dt.y<3.75&&dt.project(r).z>=-1)return"door";let St=gr.ray.intersectPlane(_a,Hi);return!St||St.z<-1.45||St.z>w||Math.abs(St.x)>7?null:Math.hypot(St.x-Fn.x,St.z-Fn.z)<.51?"cat":Math.abs(St.x-xn.x)<.61&&Math.abs(St.z-xn.z)<.61?"tile":{x:St.x,z:St.z}}function L(D,O,st){return Hi.set(D,O,st).project(r),{x:(Hi.x+1)*50,y:(1-Hi.y)*50,visible:Hi.z>=-1&&Hi.z<=1}}function et(D){ao(i);let O=e?0:D.time,st=D.dusk,dt=gd(D);Y.visible=dt.z>v+.4,fe.visible=pt.visible=dt.z<w-.4,A();for(let Ht of P){Ht.visible=Ht.userData.sill.visible=Ht.userData.trim.visible=Math.sign(Ht.position.x)*dt.x<M-.22;for(let{wing:Yt,arcade:ue}of Ht.userData.wings)Yt.visible=!ue.visible}r.position.set(dt.x,dt.y,dt.z),r.rotation.set(-t1,D.yaw,0,"YXZ"),r.updateMatrixWorld(),x.material.uniforms.time.value=O,x.material.uniforms.dusk.value=st,a.color.lerpColors(Ye,ti,st),a.intensity=1.58-.42*st,a.groundColor.lerpColors(li,Jn,st),c.intensity=.48*(1-st),o.color.lerpColors(Wn,Vi,st),o.intensity=3.21-2.47*st,T.material.color.lerpColors(mr,Hs,st),Ws.lerpColors(en,_e,st);for(let Ht of Mt)Ht.color.copy(Ws);ve.material.color.setRGB(1-.34*st,1-.43*st,1-.29*st),Ut.color.setRGB(.83+.24*st,.68+.39*st,.55+.42*st);for(let Ht of P)Ht.material.color.copy(Ws);let St=Math.hypot(dt.x-D.x,dt.z-D.z),kt=(dt.x-D.x)/St,Pt=(dt.z-D.z)/St;for(let{body:Ht,pieces:Yt,w:ue,base:Le}of it){let Ie=Ht.position.x-D.x,Ae=Ht.position.z-D.z,Ve=-(Ie*kt+Ae*Pt),le=Math.abs(Ie*Pt-Ae*kt),Bn=wi.smoothstep(le,ue*.21+.08,ue*.39+.21),Ce=wi.smoothstep(-Ve*dt.y/St,ue*.76,ue),Ln=Math.max(wi.smoothstep(Ve,-.36,.08),Bn,Ce);for(let yi of Yt)yi.material.opacity=Ln;Le.material.opacity=.48*Ln}let te=mt[1].group;te.position.copy(D.won?ds:xd),te.scale.setScalar(D.won?1:cf);for(let{group:Ht,face:Yt,halo:ue,finishes:Le}of mt){let Ie=Ht.position.x-D.x,Ae=Ht.position.z-D.z,Ve=Ie*kt+Ae*Pt,le=Math.abs(Ie*Pt-Ae*kt),Ce=Math.max(1-wi.smoothstep(Ve,.28,1.49),wi.smoothstep(le,.6,1.35))*wi.smoothstep(St-Ve,1.8,3.25);Ht.visible=Ce>0;for(let Ln of Le)Ln.opacity=Ce;Yt.material.alphaTest=.43*Ce,Yt.material.color.setRGB(1,.97,.91),ue.material.opacity=(D.flare*.48+.1*st)*Ce}zt.visible=mt[0].group.visible,zt.material.opacity=D.flare,R.material.emissive.setRGB(.49,.42,.32).multiplyScalar(D.centered?.78:.58+.15*Math.sin(O*2.6));for(let Ht of Xt)Ht.warmth.intensity=.22+st*2.87,Ht.halo.material.opacity=.07+st*.44;Me.forEach(({x:Ht,z:Yt},ue)=>{let Le=(O*.113+ue*.37)%1;ce.position.set(Ht-Le+.28*Math.sin(ue+O*2),3.92*(1-Le),Yt+.3*Math.sin(ue+O*1.1)),ce.rotation.set(O*2+ue,ue+O*1.6,O*2),ce.updateMatrix(),Ot.setMatrixAt(ue,ce.matrix)}),Ot.instanceMatrix.needsUpdate=!0,He.forEach((Ht,Yt)=>{Ht.material.opacity=st*Math.max(0,Math.sin(O*1.5+Yt*33))*.77}),D.stroke=Math.round(1+Math.sin(O*7.2)),me(ve,D,0,D.yaw,D.pet),me(dn,D,0,dn.rotation.y,D.pet),H.position.set(D.x,.03,D.z),Jt.rotation.y=D.yaw,Jt.scale.x=(D.x-Fn.x)*Math.cos(D.yaw)-(D.z-Fn.z)*Math.sin(D.yaw)>0?-.448:.448,Kt.visible=D.won&&!D.found,_t.position.set(Fn.x-.135,.101+.031*Math.sin(2.2*O),Fn.z+.092),_t.material.opacity=D.won&&!D.found?st*(.7+.25*Math.sin(4*O)):0,i.render(s,r)}function bt(){for(let D of h)D.dispose();o.dispose(),i.dispose(),i.forceContextLoss()}return{pick:Kc,project:L,draw:et,dispose:bt}}var zy=["arrowleft","arrowright","arrowup","arrowdown","w","a","s","d","q","e"],g1=matchMedia("(prefers-reduced-motion: reduce)").matches,Md;function x1({image:n,picture:t,sound:e,panel:i,button:s,exit:r,keys:o,story:a=!1,foundCard:c,resume:h,save:u}){let f,d,l,p,b,m,x,_=!1,y=!1,v=!1,w=Q=>document.getElementById(Q);function M(){f={...jp(),time:0,distance:0,walking:!1,centered:!1,pet:!1,dusk:0,flare:0,sky:0,won:!1,found:!1,read:!1},l=p=m=null,x="",b=0,v=!1,o.clear()}if(M(),h){let{x:Q,z:yt,heading:Lt,yaw:G,won:Wt,found:Xt}=h;Object.assign(f,af(Q,yt),{yaw:hn(G),heading:hn(Lt),won:Wt,found:Xt,sky:+Wt,dusk:+Wt}),f.centered=Tc(f)}function S(){let{x:Q,z:yt,yaw:Lt,heading:G,won:Wt,found:Xt}=f;return{x:Q,z:yt,yaw:Lt,heading:G,won:Wt,found:Xt,inside:!y}}function g(){_||(_=!0,e.start(!1),e.coast(.9),e.water(0),e.song(f.sky?"nocturne":"terrace",.63,.25))}function T(Q,yt=4){x=Q,b=f.time+yt}function A(Q,yt){f.pet=!1,l=Q,m=yt,o.clear()}function C(){if(g(),f.centered){Z();return}A(xn,"tile")}function R(){g(),A(_d(f.yaw),"cat")}function N(){g(),A(md,"door")}function B(){f.heading=-Math.PI/2;for(let Q=0;Q<3;Q++)e.note(0,Q*.24,.42);for(let Q=0;Q<3;Q++)e.note(3,1.42+Q*.24,.24);T("Three little knocks. Three more from inside.",3.8)}function F(Q){f.pet=!0,f.petSide=Q,f.heading=oo(f,Fn),f.petUntil=f.time+1.7,e.purr(),f.won&&!f.found?(f.found=!0,u?.(),b=0,e.note(4,.5,.41),e.note(2,.91,.38)):T(f.won?"She purrs in time with the waves.":"She\u2019s watching those two pieces of brass.",3.2)}function z(){f.won=!0,f.sky=1,f.flare=1,u?.(),o.clear(),p=null,e.fade(.55),[0,1,2].forEach((Q,yt)=>e.note(Q,yt*.34,.6)),e.song("nocturne",.69,1.43),T("The lighthouse is lit. Something glitters by the cat\u2019s paw.",5)}function k(Q){if(!Q)return;m==="cat"&&(l=_d(hn(f.yaw+Q))),f.pet=!1;let yt=s1(f,Q,f.won);f.yaw=yt.yaw,yt.rang?z():f.centered&&!f.won&&(b=0)}function Z(){if(g(),f.found){vt();return}if(f.won){R();return}if(!f.centered&&w("onLemon").hidden){C();return}if(!f.centered){T("Look for the yellow lemon on a blue tile. Click it to walk there.",6);return}T("Stay on the tile. Turn "+(hn(rr-f.yaw)>0?"left":"right")+" until the two halves touch.",6)}function ht(){if(f.won&&!f.found){R();return}if(f.found){f.sky=1-f.sky,e.note(f.sky?2:0,0,.65),e.song(f.sky?"nocturne":"terrace",.62,.8),b=0;return}if(!f.centered){T("Two halves of a sun. The lemon tile marks the spot to stand.",5);return}Z()}function vt(){f.read||c?.(),v=!0,f.read=!0,p=null,e.page(),o.clear(),w("arcadePage").hidden=!1,w("arcadeView").inert=!0,w("foldCard").focus({preventScroll:!0})}function ot(){if(v=!1,b=0,a){rt();return}w("arcadePage").hidden=!0,w("arcadeView").inert=!1,Mt.focus({preventScroll:!0})}function Et(){if(v){ot();return}g(),qt[yd(f)]()}function rt(){if(v){ot();return}y=!0,u?.(),d?.dispose(),o.clear(),_&&e.fade(.66),r()}function gt(Q){return Q==="escape"?(rt(),!0):!d&&!v?!0:Q==="f"||Q===" "||Q==="enter"?(Et(),!0):v?!0:zy.includes(Q)?(g(),document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),o.add(Q),Q==="q"||Q==="e"?k((Q==="q"?1:-1)*.07):(l=m=null,f.pet=!1,b=0),!0):!1}function K(Q){let yt=Mt.getBoundingClientRect();return d.pick((Q.clientX-yt.left)/yt.width*2-1,1-(Q.clientY-yt.top)/yt.height*2)}function X(Q){Q==="tile"?C():Q==="cat"?R():Q==="sun"?ht():Q==="door"?N():Q?A(af(Q.x,Q.z)):Z()}function at(Q){let yt=(I,E)=>+o.has(I)-o.has(E),Lt=yt("d","a")+yt("arrowright","arrowleft"),G=yt("w","s")+yt("arrowup","arrowdown"),Wt=Q*2.57,Xt;if(Lt||G){f.heading=Math.atan2(Lt,G)-f.yaw;let I=n1(f,Lt,G,Wt);!f.won&&!f.centered&&Bs(xn,I)<.205&&Bs(xn,I)<Bs(xn,f)?(o.clear(),l=xn):Xt=I}if(l&&(Xt=r1(f,l,Wt)),f.walking=Xt&&Bs(f,Xt)>1e-5,f.walking){let I=Math.floor(f.distance/.476);f.distance+=Bs(f,Xt),Math.floor(f.distance/.476)!==I&&e.step(!1),f.heading=oo(f,Xt),f.x=Xt.x,f.z=Xt.z}Xt?.arrived&&(l=null,f.walking=!1,m==="cat"&&F(Xt.side),m==="door"&&B(),m=null),!f.walking&&!f.centered&&Tc(f)&&!f.won&&(f.x=xn.x,f.z=xn.z,e.note(0,0,.47),b=0,f.heading=oo(f,ds),Math.abs(hn(f.yaw-rr))<.046&&(f.yaw=rr,z())),f.centered=!f.walking&&Tc(f),k(Q*yt("q","e")*1.68),f.pet&&f.time>=f.petUntil&&(f.pet=!1)}function j(Q,yt){let Lt=w(Q);Lt.style.left=yt.x+"%",Lt.style.top=yt.y+"%",Lt.hidden=!yt.visible||yt.x<3||yt.x>97||yt.y<7||yt.y>92}function xt(Q,yt){w(Q).textContent!==yt&&(w(Q).textContent=yt)}function wt(){d.draw(f);let Q=f.won&&!f.found;w("onKitten").setAttribute("aria-label",Q?"Check her paw":"Pet the cat");let yt=f.found?"The cat\u2019s postcard":Q?"Look under the cat\u2019s paw":f.centered?"Make the sun whole":"Stand on the lemon tile";xt("arcadeGoal",yt);let Lt=yd(f),G={print:"Read the postcard",sun:f.found?f.sky?"Bring back daylight":"Bring back moonlight":"Study the sun",kitty:Q?"Check her paw":"Pet the cat",tile:"Walk to the tile",door:"Knock on the door"},Wt="WASD or arrows to walk  \xB7  Q/E or drag to turn";f.found&&!f.read?Wt="A postcard under her paw!":f.centered&&!f.won&&(Wt=Math.abs(hn(rr-f.yaw))>1.35?"Turn back toward Mirella Bay":"Turn until the halves meet"),xt("arcadeHint",f.time<b?x:Wt),xt("arcadeVerb",G[Lt]),w("tinyPrint").hidden=Lt!=="print",w("arcadeUse").classList.toggle("discovery",f.found&&!f.read);let Xt=d.project(xn.x,.11,xn.z);!f.centered&&!f.won?j("onLemon",Xt):w("onLemon").hidden=!0;let I=d.project(Fn.x,.69,Fn.z),E=d.project(f.x,1.51,f.z),$=Math.abs(I.x-E.x)<4.4&&I.y>=E.y,it=!w("onLemon").hidden&&Math.hypot(I.x-Xt.x,I.y-Xt.y)<4.2;!f.pet&&!f.found&&!it&&!$?j("onKitten",I):w("onKitten").hidden=!0,w("onKitten").classList.toggle("beckon",Q),w("swapSky").hidden=!f.found,xt("swapSky",f.sky?"Daylight":"Moonlight")}function Ut(Q){!d||v||(f.time+=Q,at(Q),f.dusk+=Math.sign(f.sky-f.dusk)*Math.min(Math.abs(f.sky-f.dusk),Q*(g1?3:.54)),f.flare=Math.max(0,f.flare-Q*.86),wt())}let qt={tick:Ut,key:gt,checkpoint:a?S:null,close:rt,help:Z,use:Et,sun:ht,door:N,tile:C,kitty:R,print:vt,fold:ot,sky:ht,left:()=>{g(),k(.196)},right:()=>{g(),k(-.196)},reset:()=>{g(),M(),u?.(),w("arcade").focus({preventScroll:!0}),e.song("terrace",.63),wt()}},It=w("turnL").querySelector("svg").outerHTML,pt=s("reset","\u21BB","round",'aria-label="Reset scene" title="Reset scene"')+s("close","\xD7","round",'aria-label="Leave the loggia" title="Leave the loggia"'),Y=s("help",w("journal").querySelector("svg").outerHTML+'<span id="arcadeGoal">The Lemon Loggia</span>',"arcadeRibbon",'title="A clue"'),P=s("use",'<img id="tinyPrint" src="'+n("vespers")+'" alt="" hidden><kbd>F</kbd><span id="arcadeVerb"></span>',"arcadeUse",'id="arcadeUse"'),J=s("left",It+"<b>Q</b>","arcadeTurn",'id="lookLeft" aria-label="Turn left"')+'<span role="status" id="arcadeHint"></span>'+P+s("right","<b>E</b>"+It,"arcadeTurn",'id="lookRight" aria-label="Turn right"'),tt='<div id="arcadePage" class="veil" hidden><article class="paper postcard"><img alt="A black cat beneath the golden sun" src="'+n("vespers")+'"><div><div class="tag">The Lemon Loggia</div><h2>Wish you were here</h2><p>On the back, in Lina\u2019s handwriting</p><p><i>\u201CRosa! I left a parcel on the blue awning in the piazza. Ride the red car\u2019s shadow to the lemon tile. Hold our ticket to the sun. I\u2019ll lend you my moon.\u201D</i></p><div class="actions">'+s("fold",a?"Take it back to the terrace":"Put away","pill",'id="foldCard"')+"</div></div></article></div>";i("loggia",'<div id="arcadeView"><canvas id="arcade" tabindex="-1" aria-label="The Lemon Loggia overlooking Mirella Bay"></canvas><div id="arcadeLoad">Opening the shutters\u2026</div><div id="arcadeUI" hidden>'+Y+'<div class="arcadeTools">'+s("sky","Daylight","sunTime",'id="swapSky" hidden')+pt+"</div>"+s("tile","","arcadePoint beckon",'id="onLemon" aria-label="Walk to the lemon tile"')+s("kitty","","arcadePoint",'id="onKitten" aria-label="Pet the cat"')+'<div class="arcadeControls">'+J+"</div></div></div>"+tt,qt);let Mt=w("arcade");u?.(),h&&g(),Md||(Md=p1(t)),Md.then(Q=>{y||(d=m1(Mt,Q,g1),w("arcadeLoad").hidden=!0,w("arcadeUI").hidden=!1,Mt.onpointerdown=yt=>{yt.isPrimary&&(g(),Mt.setPointerCapture(yt.pointerId),p={x:yt.clientX,y:yt.clientY,moved:!1})},Mt.onpointermove=yt=>{if(!p){let G=K(yt);Mt.style.cursor=typeof G=="string"?"pointer":"grab";return}if(!yt.isPrimary||!p.moved&&Math.hypot(yt.clientX-p.x,yt.clientY-p.y)<5)return;p.moved=!0;let Lt=yt.clientX-p.x;p.x=yt.clientX,k(Lt*3.85/Mt.clientWidth)},Mt.onpointerup=yt=>{p&&!p.moved&&X(K(yt)),p=null},Mt.onlostpointercapture=()=>{p=null},wt())}).catch(Q=>{if(!y){if(console.error(Q),a){vt();return}w("arcadeLoad").innerHTML='<article class="paper">This view needs WebGL 2 and the village paintings. Try opening the full game in another browser.<div class="actions">'+s("close","Go back")+"</div></article>"}})}var Pd={};jd(Pd,{altitude:()=>kr,area:()=>ca,awningOffset:()=>mf,awnings:()=>or,bounds:()=>_1,boxX:()=>ar,bridge:()=>Oe,bridged:()=>Zi,canvasDepth:()=>Ac,carriage:()=>Ic,clamp:()=>we,climbAt:()=>ci,connected:()=>ky,edge:()=>gf,floor:()=>la,followCamera:()=>Rc,gap:()=>co,height:()=>ai,hemLength:()=>df,ledge:()=>ha,limits:()=>Td,moonlight:()=>cr,moveCar:()=>Lc,onShadow:()=>Ec,orbit:()=>Cc,overGap:()=>gs,position:()=>Ed,project:()=>pf,rail:()=>jt,rampX:()=>Or,rise:()=>Oi,roof:()=>An,rooms:()=>M1,safe:()=>Dc,seam:()=>Pn,shadeStart:()=>Pc,shadeY:()=>y1,slope:()=>uf,span:()=>fa,spawn:()=>Nc,stepOff:()=>Rd,stepOn:()=>Cd,streetZ:()=>v1,sun:()=>Tn,switchLight:()=>wd,tileX:()=>ms,tip:()=>di,upperShade:()=>zr,walk:()=>lo,walkInput:()=>Ad});var we=(n,t,e)=>Math.max(t,Math.min(e,n)),ky=n=>["home","wall","piazza","band","garden","shop","station","night"].includes(n),Zi=n=>n.concert||n.trio&&n.levels.every(t=>t===0),ca=n=>n.room||(n.x<8?"home":n.x<22?"wall":n.x<44?"piazza":"band"),gs=n=>!n.room&&n.x>Oe[0]&&n.x<Oe[1],Ec=n=>!!n.path||gs(n);function Cc(n,t){let e=n.path==="car"?.54:.99;return Ec(n)?we(t,-e,e):hn(t)}function Rc(n,t,e,i,s,r,o,a,c=""){let h=Math.sin(i),u=Math.cos(i),f=a?h*Math.max(0,r*we(.36-.65*u,0,.69)-e):0;if(a&&h<-.4){let y=n+r*h,v=we(Math.min(49-n,n-40,46-y)/2.8,0,1),w=we((2.78-e-r*u-f*h)/-h,0,1.55);f-=v*w*we((-h-.4)*3,0,1)}let d=r*h-f*u,l=r*u+f*h,p=1;function b(y,v){v>y&&(p=Math.min(p,Math.max(0,y/v)))}if(a){b(e-.2,-l),b(n+4.9,-d);let y=Math.hypot(d,l);if(n+y>32&&n-y<45&&Math.min(e,e+l)<3.6){let v=Math.ceil(y/.075);for(let w=0;w<v&&w/v<p;w++){let M=w/v,S=n+M*d,g=Math.max(33.46-S,S-43.29,e+M*l-1.99);p=Math.min(p,M+Math.max(0,g)/(.34+1.24*M))}}}else(c==="shop"||c==="station"||c==="night")&&(b(e-.2,-l),c==="shop"&&(b(n-.2,-d),b(13.8-n,d),b(6.8-e,l)));let m=n+d*p,x=e+l*p,_=r*p;if(p<1&&(o=1.29+(o-1.29)*p+.39*we((2.55-_)/1.25,0,1)*we((_-.38)/.94,0,1),s+=Math.min(.191,.278*(1-p))),a){let v=we(Math.min(m-13,20-m,4-x,x+2)/1.5,0,1)*Math.max(0,t+o-2.48);o-=v,s-=Math.atan2(v,_)}return{x:m,y:t+o,z:x,yaw:i,pitch:s}}var la=n=>we((n-10)*.4,-1.6,0)+we((n-42)*.4,0,1.6),Oe=[49,56.2],An=5.31,Tn={x:2.5,y:1.6,z:1},jt={foot:30,length:3.6,rise:.32,travel:5,depth:1.65},ha=jt.foot+jt.travel+jt.length,ai=n=>(n-jt.foot)*jt.rise,ms=ha-jt.length/2,ar=32.9,Or=18.1,di=Or-7.5,uf=(Tn.y+.17)/Tn.x,Oi=n=>(n-di)*uf,Pn=15.83,df=.28,Ac=n=>(Pn-di)/Tn.x-(8-n)*.15-Math.min(1,8-n)*.18,pf=(n,t,e,i=!1)=>({x:n+(i?1:-1)*e*Tn.x,y:t-e*Tn.y}),Pc=n=>pf(Pn,Oi(Pn)-Ac(n)*.17,Ac(n));function zr([n,t]){let e=Or+n*.55,i=(Or-Pn)/Tn.x+t*.182,s=pf(e,An-i*.17,i);return{x:e,depth:i,end:s,joined:Math.hypot(s.x-Pn,s.y-Oi(Pn))<.01}}var bd=[ms,ms-2.24,ms,ar],or=["silk","gold","moon"].map((n,t)=>{let e=bd[t+1],i=bd[t],s=t!==1,r=Math.abs(e-i)/Tn.x,o=ai(ms)+t*(ms-bd[1])*uf;return{path:n,from:i,x:e,night:s,depth:r,bottom:o,y:o+r*(Tn.y+.17)}}),ci=n=>or.find(t=>t.path===n.path),cr=n=>!!n.preview||!!ci(n)?.night,mf=n=>n*.96,gf=(n,t,e=0)=>pf(n.x+e,n.y+e*jt.rise-n.depth*.17,n.depth,t);function co(n){let t=or.at(-1),e=gf(t,!0,mf(n.runner??0));return Math.hypot(e.x-t.from,e.y-t.bottom)<.01?0:e.x-t.from}var y1=(n,t)=>n.bottom+Math.abs(t-n.from)*uf;function Ic(n){let t=jt.foot+jt.travel*n;return{x:t+Tn.x*jt.depth,y:ai(t)+Tn.y*jt.depth,z:jt.depth}}function fa(n){if(n.path==="linen")return[di,n.joined?Or:Pn];let t=ci(n);if(t)return[Math.min(t.x,t.from),Math.max(t.x,t.from)];if(n.path==="car"){let e=jt.foot+jt.travel*n.lift;return[e,e+jt.length]}}var kr=n=>n.room==="garden"?An:n.room?0:n.path==="linen"?Oi(n.x):n.path==="car"?ai(n.x):n.path?y1(ci(n),n.x):la(n.x);function wd(n,t){if(!t.loggia||n.lift!==1)return!1;let e=ci(n);if(!e&&n.path!=="car")return!1;let i=e?or.indexOf(e):-1,s=!e||Math.abs(n.x-e.x)<.27;if(s&&e?.path==="gold"&&co(t))return!1;let r=s?e?.x??ms:e.from;return Math.abs(n.x-r)>=.27||s&&i===or.length-1?!1:(n.path=or[i+(s?1:-1)]?.path??"car",n.x=r,!0)}function Lc(n,t){let e=we(n.lift+t,0,1);n.path==="car"&&(n.x+=jt.travel*(e-n.lift)),n.lift=e}var Sd={street:[[-4.25,-3.84,null,5.94],[-3.1,.59,null,4.94],[3.02,3.89,1.69,null],[3.17,4.62,null,6.18],[10.31,11.95,null,6.07],[20.1,21.83,1.32,null],[22.04,25.28,null,5.01],[23.56,25.49,1.12,null],[28.29,29.02,1.02,null],[29.54,30.39,null,6.05],[33.44,43.31,2.63,null],[35.21,36.45,null,6.01],[41.32,42.07,null,6.06],[45.42,46.21,null,6.09],[47.99,48.82,null,6.09],[56.2,57,null,6.09],[61.14,62.23,null,6.09],[57.93,60.69,2.49,null]],shop:[[3.15,4.46,1.29,null],[5.54,8.45,1.86,null],[9.36,12.79,1.72,null]],garden:[[10.65,11.84,-3.95,null],[12.5,14.3,-4.21,null],[17.69,18.93,-4.6,null],[19.19,21.45,-4.86,null]],station:[[5.91,8.09,1.6,null]]};Sd.night=[...Sd.station,[10.29,11.09,2.78,null]];function _1(n,t){if(!t&&n>6&&n<10)return[1.4,6.65];let[,,e,i]=Td({room:t}),s=!t&&n<6?1:e,r=!t&&n<6?6.75:i;for(let[o,a,c,h]of Sd[t||"street"]){let u=Math.max(0,o-n,n-a);c!==null&&(s=Math.max(s,c-u)),h!==null&&(r=Math.min(r,h+u))}return[s,r]}var v1=3.92,M1=["shop","station","night","garden"];function Td(n,t){return n.room==="garden"?[10.65,21.45,-6.14,-.92]:n.room?[.7,13.3,.91,6.25]:[-4.25,t?61.3:Oe[0]-.23,.82,7.1]}function Dc(n,t,e,i){let[s,r]=Td(n,i);if(t=we(t,s,r),!n.room&&t>Oe[0]&&t<Oe[1])e=.33;else{if(!n.room&&e>3.68){let o=we(e-3.68,0,.59);t<=Oe[0]&&(t=Math.min(t,Oe[0]-o)),t>=Oe[1]&&(t=Math.max(t,Oe[1]+o))}e=we(e,..._1(t,n.room))}return{x:t,z:e}}function lo(n,t,e,i){if(n.path){let[s,r]=fa(n);n.x=we(t,s,r),n.z=.28;return}!n.room&&i&&n.z>1.02&&(n.x<=Oe[0]&&t>Oe[0]&&(t=Oe[0]),n.x>=Oe[1]&&t<Oe[1]&&(t=Oe[1])),Object.assign(n,Dc(n,t,e,i))}function Ad(n,t,e,i,s){let r=gs(n);if(r&&n.crossing&&n.crossing.dx===-t&&n.crossing.df===-e&&(n.crossing={dx:t,df:e,dir:-n.crossing.dir}),n.crossing&&(n.crossing.dx!==t||n.crossing.df!==e)&&(n.crossing=null),!t&&!e)return;let o=Math.cos(n.yaw),a=Math.sin(n.yaw),c=t*o-e*a,h=-e*o-t*a;if(n.crossing)c=n.crossing.dir,h=0;else if(n.path||r){if(e&&!t){let d=ci(n);c=e*(d?Math.sign(d.x-d.from):r&&a>.4?-1:1)}h=0}let u=Math.hypot(c,h);if(!u)return;let f=n.x;lo(n,f+c*i/u,n.z+h*i/u,s),(r||gs(n))&&!n.crossing&&n.x!==f&&(n.crossing={dx:t,df:e,dir:Math.sign(n.x-f)})}function Nc(n){let t=M1.includes(n.area)?n.area:"",e={shop:2,station:n.x>1200?11.61:3.8,night:2.33,garden:n.x>1400?20:n.x<200?17.9:14,band:n.concert?59.36:46.7}[n.area]??(n.area==="home"?.7:n.area==="wall"?n.high?n.cloth?17.37:Pn:n.x>1300?21:11.2:n.x<350?23.2:n.x>1400?42:n.x>=1e3?n.x===1078?27.45:31.3:25.2),i={room:t,x:e,joined:n.cloth||zr(n.line||[2,-2]).joined,z:t==="garden"?-2.21:n.high?.28:v1,yaw:n.area==="home"?Math.PI:0,heading:n.area==="home"?-Math.PI/2:0,lift:1,path:n.high?"linen":"",distance:0,walking:!1},s=n.position;if(!s||![s.x,s.z,s.yaw,s.heading].every(Number.isFinite)||ca(s)!==n.area||s.room!==t)return i;let r=s.path,o=s.lift===0?0:1;if(!(r==="linen"?n.high&&n.crank===8:r==="car"?n.area==="piazza"&&n.mirrors===4:ci(s)?n.area==="piazza"&&n.loggia&&o===1:r===""&&!n.high)||r==="moon"&&co(n))return i;let c={...i,lift:o,path:r,yaw:hn(s.yaw),heading:hn(s.heading)};return r?lo(c,s.x,s.z,Zi(n)):Object.assign(c,Dc(c,s.x,s.z,Zi(n))),c.yaw=Cc(c,c.yaw),c}function Ed(n,t){let e={room:n.room,x:n.x,z:n.z,yaw:n.yaw,heading:n.heading,path:n.path,lift:n.lift};return t!=null&&Lc(e,t-n.lift),e}function Cd(n,t,e){if(n.path)return!1;let i=e==="linen",s=i?di:jt.foot;return Math.hypot(n.x-s,n.z-.82)>.4||(i?t.crank!==8:t.mirrors!==4||n.lift!==0)?!1:(n.path=e,n.x=s,n.z=.28,!0)}function Rd(n){return!n.path||ci(n)||n.path==="car"&&n.lift!==0||n.x>fa(n)[0]+.16?!1:(n.path="",n.z=.88,!0)}function b1(n,t,e,i,s){let r=Nc({area:"station",x:400});Object.assign(r,{x:5.72,z:4.45,yaw:.284,dusk:0});let o={...s,supper:!1,area:"station"},a=document.getElementById("lookHint"),c=a.textContent,h,u,f=!1,d=0;return t.onpointerdown=l=>{t.setPointerCapture(l.pointerId),u=l.clientX},t.onlostpointercapture=()=>{u=null},t.onpointermove=l=>{u!=null&&(r.yaw=hn(r.yaw+(l.clientX-u)*4.22/t.clientWidth),u=l.clientX)},{key:l=>["q","e","w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(l),get riding(){return!!h},ride(){h=n.ride(t,!0,e),h.ride()},update(l,p){if(h)return h.update(l,p);d+=l;let b=(T,A)=>Number(p.has(T))-Number(p.has(A));r.yaw=hn(r.yaw+l*1.85*b("q","e"));let m=b("d","a")+b("arrowright","arrowleft"),x=b("w","s")+b("arrowup","arrowdown"),{x:_,z:y}=r,v=Math.sin(r.yaw),w=Math.cos(r.yaw),M=l*3.65/Math.max(1,Math.hypot(m,x));lo(r,_+M*(w*m-v*x),y-M*(v*m+w*x));let S=Math.hypot(r.x-_,r.z-y);r.walking=S>1e-4,r.walking&&(r.heading=Math.atan2(m,x)-r.yaw,Math.floor((r.distance+S)/.476)!==Math.floor(r.distance/.476)&&i.step(!1),r.distance+=S);let g=Math.hypot(r.x-4.54,r.z-.171)<1.6;f!==g&&(f=g,f&&i.note(4,0,.44),a.textContent=f?"The bell carries all the way across Mirella Bay.":c),r.camera=Rc(r.x,0,r.z,r.yaw,.218,5.72,2.87,!1,r.room),n.draw(r,o,{},d,"platform")},stop(){h?.stop()}}}function S1(n,t,e,i,s){let r=new Qe,o=new W,a=new Set,c=[],h=new Set(i);n.traverse(p=>{p.userData.solid&&h.add(p)});function u(p){p.uniforms.focusWindow={value:r},p.fragmentShader=`uniform vec4 focusWindow;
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
        #endif`)}n.traverse(p=>{if(p.userData.whole){c.push(p.userData.whole);return}let b=p.material;!p.isMesh||p.userData.figure||h.has(p)||!b.colorWrite||a.has(b)||b.isShaderMaterial&&!b.fragmentShader.includes("#include <clipping_planes_fragment>")||(a.add(b),b.onBeforeCompile=u)});let f=new Map;for(let p of h){let b=p.material;a.has(b)&&(f.has(b)||f.set(b,s(b.clone())),p.material=f.get(b))}function d(p,b,m,x){for(let{parts:y,cx:v,cy:w,cz:M,radius:S,shade:g}of c){if(!y[0].parent.visible)continue;let T=e.position.x-p,A=e.position.z-m,C=((v-p)*T+(M-m)*A)/Math.max(.01,T*T+A*A),R=Math.hypot(v-p-C*T,M-m-C*A)-S,N=b+.75+(e.position.y-b-.75)*C-w,B=Math.max(R,N-.46,.48-C*Math.hypot(T,A)),F=x&&C<1.2?wi.smoothstep(B,-.15,.33):1;for(let z of y)z.visible=F>.028,z.material.opacity=F,z.material.alphaTest=F*z.userData.cut,z.material.transparent=F<1;g&&(g.material.opacity=.48*F)}if(!x){r.w=0;return}o.set(p,b+.759,m).applyMatrix4(e.matrixWorldInverse);let _=-o.z;o.applyMatrix4(e.projectionMatrix),r.set((1+o.x)*t.width/2,(1+o.y)*t.height/2,t.height*e.projectionMatrix.elements[5]/(2*Math.max(.1,_)),_-.115)}function l(p,b,m){if(!r.w||(o.copy(p.point).applyMatrix4(e.matrixWorldInverse),-o.z>=r.w))return!1;let x=((b+1)*t.width/2-r.x)*1.29,_=((m+1)*t.height/2-r.y)*.79;return-o.z<1.05||Math.hypot(x,_)<r.z*(1+2.9*(1+o.z/r.w)**2)}return{frame:d,cleared:l}}var w1=10556434,T1=15158564,Gr=16769959,Ji=13928239,yf=7615259,ho=1517619,fo=16765543,xf=16774341,Gy=4333859,Uc=Math.PI,lr=Math.atan(jt.rise),Id=Math.hypot(1,jt.rise),Ld=new WeakMap;function pi(n){if(Ld.has(n))return Ld.get(n);let{own:t,map:e}=n;function i(a,c,h){let u=document.createElement("canvas");u.width=a,u.height=c,h(u.getContext("2d"),a,c);let f=t(new Nn(u));return f.colorSpace=nn,f.anisotropy=4,f}let s={};for(let[a,c]of Object.entries({lacquer:["#6d0e13","#dd321a","#b51413","#a60f12","#841117","#7b0d12"],chestnut:["#6d321a","#d88438","#954617","#853414","#b15b1e","#5e2616"],mahogany:["#39151a","#934421","#662118","#823722","#531c16","#301620"],bronze:["#815020","#ffdb76","#fff4c3","#e1922d","#9e5224","#edb646"],steel:["#171a27","#688187","#313d48","#18232e","#263441","#151924"]})){let h=a==="chestnut"||a==="mahogany",u=i(512,192,(f,d,l)=>{let p=f.createLinearGradient(0,0,0,l);c.forEach((x,_)=>p.addColorStop(_/(c.length-1),x)),f.fillStyle=p,f.fillRect(0,0,d,l);let b=837,m=()=>(b=b*16807%2147483647)/2147483647;for(let x=0;x<(h?1060:3500);x++){let _=m()*d,y=m()*l;f.strokeStyle=m()>.48?"#ffe0a8":"#321214",f.globalAlpha=(.032+m()*.112)*(h?1:.68),f.lineWidth=m()*2+.38;let v=h?m()*254:m()*20;f.beginPath(),f.moveTo(_-v,y),f.bezierCurveTo(_-v*.32,y+Math.sin(y*.19+_*.008)*8,_,y+1,_+v,y+m()*3),f.stroke()}f.globalAlpha=1});s[a]=t(new qn({map:u,specular:h?3216904:6108448,shininess:h?28:62}))}let r=i(192,192,a=>{let c=a.createRadialGradient(96,96,0,96,96,96);for(let[h,u]of[[0,"#fffac9"],[.086,"#ffcf7bc0"],[.28,"#ff983942"],[.62,"#ff812014"],[1,"#ff6d0000"]])c.addColorStop(h,u);a.fillStyle=c,a.fillRect(0,0,192,192)});s.halo=t(new Se({map:r,transparent:!0,depthWrite:!1,blending:fi,side:ge})),s.bulb=t(new Se({color:16773033}));let o=new Map;return s.glass=(a=!1,c=!1)=>{let h=a?"night":c?"inside":"outside";if(o.has(h))return o.get(h);let u=t(new gn({side:ge,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{water:{value:e(a?"indigo":"marina")},inside:{value:+c},dusk:{value:+a}},vertexShader:`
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
        }`}));return o.set(h,u),u},Ld.set(n,s),s}function zi(n){return(t,e,i,s,r,o=r,a=r)=>{let c=Math.max(r,o,a)<.075;n(t,new Ge(1,c?6:12,c?4:8).scale(r,o,a),e,i,s)}}function A1(n){let t=Ic(0),{chestnut:e,mahogany:i,steel:s,bronze:r}=pi(n);n.model(t.x,t.y,jt.depth-.65,"",({box:o,add:a})=>{let c=zi(a);for(let h of[-.45,.45])for(let[u,f,d,l]of[[-2.32,s,.16,.105],[-2.38,ho,.038,.192],[-2.215,r,.055,.17],[-2.188,16768912,.01,.161]])o(f,4.3,u+4.3*jt.rise,h,9.16*Id,d,l,lr);o(i,4.3,4.3*jt.rise-2.505,.513,9.126*Id,.173,.127,lr),o(ho,4.3,4.3*jt.rise-2.255,0,9.05*Id,.038,.034,lr);for(let h=0;h<13;h++){let u=.1+.7*h,f=u*jt.rise-2.46;o(e,u,f,-.04,.147,.14,1.4,lr),o(r,u,f,.677,.157,.145,.041,lr),a(ho,new Qt(.034,.034,.028,6).rotateX(Uc/2),u,f,.708),o(fo,u,f+.047,.705,.044,.011,.019,lr);for(let d of[-.45,.45])o(ho,u,f+.088,d,.178,.04,.245,lr);if(!(h%2)){o(s,u,f-.13,-.18,.125,.13,1.61,lr),o(s,u,f-.49,-.23,.095,.1,1.56,0,-.47),o(i,u,f-.43,-.93,.22,1.12,.14);for(let d of[.02,-.85]){o(r,u,f+d,-.834,.199,.161,.044);for(let l of[-.063,.063])c(fo,u+l,f+d,-.806,.024)}}}},!1)}function Vy(n,t,e,i,s){let r=new mn;r.moveTo(-.322,-.52),r.bezierCurveTo(-.319,-.193,.319,-.193,.322,-.52),r.lineTo(.322,-.185),r.lineTo(-.322,-.185),r.closePath();let o=new Un(r,{depth:.048,bevelEnabled:!1,curveSegments:11});o.applyMatrix4(new Re().makeShear(jt.rise,0,0,0,0,0)),n.add(Gr,o,t,e,i-.024);let a=[[-.318,-.527],[-.277,-.396],[-.163,-.319],[0,-.29],[.163,-.319],[.277,-.396],[.318,-.527]];for(let[c,h,u]of[[yf,.025,0],[fo,.01,.014]])n.curve(c,h,a.map(([f,d])=>[t+f,e+d+f*jt.rise+u,i+s*(u?.053:.032)]),14)}function _f(n,t,e,i,s,r=1){let{steel:o,bronze:a,lacquer:c,chestnut:h,mahogany:u,glass:f,bulb:d,halo:l}=pi(n),p=f(t==="nightcar"),b=n.model(e,i,s,t,m=>{let{add:x,box:_,curve:y,panel:v}=m,w=zi(x);function M(S,g,T,A,C,R,N){let B=new Pe(C,R,N);return B.applyMatrix4(new Re().makeShear(jt.rise,0,0,0,0,0)),x(S,B,g,T+g*jt.rise,A)}M(o,0,-2.01,0,3.55,.135,1.28),M(u,0,-1.91,0,3.55,.105,1.28);for(let S of[-1,1]){let g=S*.626;M(c,0,-1.541,g,3.57,.69,.062),M(yf,0,-1.218,g,3.61,.045,.085),M(Gr,0,-1.164,g,3.6,.089,.092),M(fo,0,-1.112,g,3.6,.015,.101),M(Gy,0,-1.875,g,3.62,.079,.081),M(T1,0,-1.887,g,3.62,.043,.09),M(Gr,0,-.18,g,3.54,.143,.083),M(a,0,-.574,g,3.54,.034,.052),M(u,0,-.605,g,3.54,.031,.051);for(let C=-2;C<=2;C++){let R=C*.7,N=R*jt.rise;Vy(m,R,N,g,S);let B=new ne(.645,.873);B.applyMatrix4(new Re().makeShear(jt.rise,0,0,0,0,0)),x(p,B,R,N-.687,g);for(let F of[-1,1]){_(Ji,R+F*.28,N-1.534+F*.28*jt.rise,g*1.062,.013,.483,.019),M(Ji,R,-1.534+F*.241,g*1.062,.567,.015,.016),_(yf,R+F*.306,N-.823+F*.306*jt.rise,g,.021,.583,.049);for(let z of[-1,1]){let k=R+F*.276;x(fo,new Qt(.023,.023,.021,8).rotateX(Uc/2),k,k*jt.rise-1.534+z*.232,g*1.079)}}C!==0&&(w(Ji,R,N-1.54,S*.673,.054,.055,.029),w(xf,R-.011,N-1.519,S*.699,.019,.015,.009)),_(ho,R,N-2.036,S*.601,.155,.213,.075,lr),w(Ji,R,N-2.095,S*.641,.022),S===1&&C%2===0&&(_(Ji,R,N-.377,0,.016,.562,.016),x(a,new ii(.102,.088,12),R,N-.628,0),w(d,R,N-.684,0,.069,.054,.069),v(l,R,N-.68,.008,.59,.59))}for(let C=0;C<=5;C++){let R=-1.75+C*.7,N=R*jt.rise;_(Gr,R,N-1.02,g,.076,1.8,.1),_(Ji,R,N-1.534,g*1.078,.019,.634,.017),_(xf,R-.013,N-.641,g*1.082,.015,.907,.012);for(let B of[-1.87,-1.169,-.561,-.189])_(Gr,R,N+B,g,.092,.041,.112),w(Ji,R,N+B,S*.686,.014)}w(15435792,0,-1.56,S*.678,.113,.152,.041),w(16759305,-.012,-1.541,S*.704,.094,.126,.038),w(xf,-.043,-1.487,S*.739,.017,.033,.008);for(let C of[-1,1])w(3893546,C*.093,-1.384,S*.68,.078,.041,.023),y(10598465,.007,[[0,-1.424,S*.704],[C*.089,-1.38,S*.704],[C*.152,-1.398,S*.7]],5);for(let C of[-1.14,1.14]){let R=C*jt.rise-2.047;x(ho,new Qt(.142,.142,.118,24).rotateX(Uc/2),C,R,S*.45),x(fo,new oe(.126,.015,5,20),C,R,S*.514);for(let N=0;N<4;N++)_(8672820,C,R,S*.518,.231,.021,.016,N*Uc/4);w(Ji,C,R,S*.527,.06,.06,.025),w(fo,C,R,S*.55,.027,.027,.025)}let T=S*1.76,A=T*jt.rise;_(c,T,A-1.53,0,.067,.72,1.23),v(p,T,A-.67,0,1.18,.89,S*Uc/2);for(let C of[-.205,.205])_(Gr,T,A-.65,C,.076,1.05,.048);for(let C of[-1.87,-1.16,-.22])_(Gr,T,A+C,0,.079,.084,1.31);_(a,T+S*.035,A-.794,0,.045,.047,1.27);for(let C of[-.43,.43])w(Ji,T+S*.044,A-1.51,C,.055,.092,.092),w(xf,T+S*.089,A-1.473,C-.019,.014,.033,.032);w(ho,S*1.85,A-1.976,0,.1,.097,.196),M(Gr,0,-.093,S*.64,3.72,.133,.125),M(a,0,-.049,S*.698,3.709,.025,.032)}for(let S=0;S<5;S++){let g=(S-2)*.68,T=g*jt.rise;_(u,g,T-1.82,0,.68,.24,1.16),_(h,g,T-1.51,0,.35,.105,1.09);for(let A=0;A<5;A++)_(A%2?u:h,g+.184+A*.009,T-1.43+A*.117,0,.064,.109,1.08,-.07);_(a,g+.227,T-.895,0,.076,.036,1.11);for(let A of[-.51,.51])y(Ji,.016,[[g-.144,T-1.5,A],[g-.113,T-1.3,A],[g+.19,T-1.29,A]],6)}M(c,0,-.027,0,3.74,.089,1.367),M(w1,0,.026,0,3.49,.058,1.056),M(T1,0,.053,0,3.23,.052,.92);for(let S of[-.36,-.18,0,.18,.36])M(w1,0,.089,S,3.08,.038,.042);_(yf,0,.115,0,.29,.078,.26),_(d,0,.251,0,.172,.223,.172);for(let S of[-.087,.087])for(let g of[-.087,.087])_(Ji,S,.258,g,.015,.231,.015);x(a,new ii(.176,.13,8),0,.411,0),w(Ji,0,.48,0,.041),v(l,0,.253,.099,.54,.54)},!1);for(let m of b)m.scale.x=r;return(m,x)=>{for(let _ of b)_.position.x=m,_.position.y=x}}var Oc=Math.PI*2;function xs(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,Oc),n.fillStyle=s,n.fill()}function Fc(n,t,e,i,s,r,o,a){n.beginPath(),n.arc(t,e,i,s,r),n.lineWidth=a,n.strokeStyle=o,n.stroke()}function Bc(n,t,e){n.save();for(let i=0;i<t;i++)e(i),n.rotate(Oc/t);n.restore()}function E1(n,t){n.translate(256,256);let e=n.createLinearGradient(-175,-215,185,205);for(let[o,a]of[[0,"#9c4719"],[.13,"#ffd464"],[.23,"#fff8c4"],[.39,"#cf7619"],[.6,"#ffe99b"],[.81,"#bb5c1e"],[1,"#ffe591"]])e.addColorStop(o,a);let i=n.createRadialGradient(-20,80,50,0,0,210);i.addColorStop(0,"#fff9da"),i.addColorStop(.77,"#ffedbb"),i.addColorStop(1,"#c48236");let s=n.createRadialGradient(0,66,0,0,0,212);s.addColorStop(0,"#216387"),s.addColorStop(1,"#0a2145");let r=t==="clock";if(xs(n,0,0,256,"#673016"),xs(n,0,0,250,e),xs(n,0,0,233,"#773714"),xs(n,0,0,225,e),xs(n,0,0,211,r?i:s),Bc(n,48,()=>xs(n,0,-241,3.6,"#fff1bb")),Fc(n,0,0,206,0,Oc,"#773714",5),r){let o="#1f3842";n.textAlign="center",n.textBaseline="middle",n.font="bold 43px Georgia,serif",Fc(n,0,0,117,0,Oc,"#bf752b",2),Fc(n,0,0,109,0,Oc,"#dcaa5b",3),Bc(n,60,a=>{n.fillStyle=o,a%5===0?n.fillRect(-4,-198,8,19):n.fillRect(-1.8,-197,3.6,10)}),Bc(n,12,a=>{n.fillStyle=o,n.fillText(["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"][a],0,-148),n.beginPath(),n.moveTo(0,-95),n.lineTo(14,-18),n.lineTo(-14,-18),n.fillStyle="#e6b968",n.fill()}),xs(n,0,0,32,e)}else if(t==="sun")Bc(n,16,o=>{n.beginPath(),n.moveTo(-24,-77),n.quadraticCurveTo(17,-122,0,o%2?-154:-188),n.quadraticCurveTo(21,-137,21,-78),n.fillStyle=e,n.fill()}),xs(n,0,0,96,"#97431d"),xs(n,0,0,88,e),xs(n,0,0,66,"#ffbb31"),xs(n,0,0,55,i);else{n.beginPath(),n.moveTo(-4,-162),n.bezierCurveTo(-226,-126,-171,195,37,155),n.quadraticCurveTo(118,142,153,68),n.bezierCurveTo(42,140,-95,-38,-4,-162),n.fillStyle=e,n.fill();for(let[o,a,c]of[[79,-60,58],[133,18,20],[11,3,16],[0,-95,13]])n.save(),n.translate(o,a),Bc(n,4,()=>{n.beginPath(),n.moveTo(-c*.21,0),n.lineTo(0,c),n.lineTo(c*.21,0),n.fillStyle="#ffedac",n.fill()}),n.restore()}Fc(n,0,0,245,3.7,5.2,"#fff7ca",3),Fc(n,0,0,235,.4,1.8,"#9b4913",4)}var Ue=Math.PI,ze=15048764,In=16766836,on=1788234,ys=7551263,zs=16769699;function Dd(n,t,e,i,s,r=""){let{model:o}=n,{bronze:a}=pi(n);o(t,e,i,r,({box:c,bead:h,curve:u,turn:f,add:d})=>{let l=-s*.455;c(on,l,.172,0,.07,.58,.137),c(ze,l/2,.413,0,.587,.057,.088),u(ze,.03,[[l,-.034,0],[l*.77,.167,0],[0,.401,0],[0,.26,0]]),d(ze,new oe(.112,.018,6,24),l*.671,.275,0),h(In,0,.252,0,.062);for(let p of[-.049,.389])c(a,l,p,0,.109,.078,.141),h(In,l,p,.072,.021);for(let p of[-1,1])u(ze,.013,[[l,.188,p*.035],[l*.85,.212,p*.035],[l*.85,.281,p*.035],[l,.316,p*.035]]),u(16772249,.007,[[.062*p,.175,.062*p],[.073*p,.061,.108*p],[.098*p,-.072,.13*p]],7);f(a,[[.199,-.169],[.218,-.18],[.221,-.14],[.177,-.1],[.13,.096],[.111,.163],[.047,.213],[0,.222]],0,0,0);for(let[p,b]of[[.207,-.133],[.147,.049],[.126,.137]])d(In,new oe(p,.012,6,24).rotateX(Ue/2),0,b,0);h(ys,0,-.142,0,.198,.029,.198),h(ze,0,-.19,0,.058),c(zs,0,-.383,0,.024,.36,.024),h(ze,0,-.555,0,.043),f(In,[[0,-.718],[.059,-.716],[.031,-.602],[0,-.57]],0,0,0)})}function Hy(n){let{model:t,map:e,paint:i,contact:s}=n,{mahogany:r,bronze:o,steel:a}=pi(n);s(7,.71,2.9,1.56,0),t(7,0,.71,"chart",({add:c,box:h,panel:u,turn:f,curve:d})=>{let l=zi(c);for(let _ of[-.91,.91])for(let y of[-.383,.383]){f(o,[[.108,0],[.108,.053],[.069,.084],[.077,.128],[.054,.165],[.081,.212],[.05,.266],[.06,.506],[.091,.54],[.091,.607]],_,0,y);for(let v of[.042,.213,.552])l(In,_,v,y,.101,.022,.101)}h(r,0,.429,0,1.991,.306,.746),h(ze,0,.294,0,1.998,.021,.756),h(r,0,.438,.407,1.442,.284,.087),u(i(e("porters",[195,818,383,82])),0,.438,.452,1.427,.271);for(let _ of[-.46,.46])l(In,_,.44,.466,.043);c(ze,new oe(.116,.015,6,32),0,.43,.476),h(r,0,.608,0,2.21,.095,1.082),h(o,0,.653,0,2.244,.052,1.115);let p=new ne(2.16,1.04),b=p.attributes.uv;for(let _=0;_<b.count;_++){let y=b.getY(_)*.099;b.setX(_,y+b.getX(_)*(1-2*y))}c(i(e("porters",[115,704,548,88])),p.rotateX(-Ue/2),0,.681,0);for(let _ of[-.822,.822])f(ze,[[.112,.678],[.112,.717],[.067,.734],[.033,.81],[.043,.892],[.02,.935],[0,.94]],_,0,-.27);for(let _ of[-1,1]){for(let y of[-.461,.461])c(o,new Qt(.089,.096,.058,8),_,.697,y),l(In,_,.732,y,.042,.023,.042);for(let y of[-1,1])d(ze,.018,[[_*.755,.599,y*.382],[_*.751,.397,y*.382],[_*.656,.329,y*.382],[_*.568,.389,y*.382]]);for(let y=0;y<5;y++)l(ze,_*(.225+y*.09),.592,.447,.014)}for(let _ of[-.51,.51])h(ze,0,.687,_,2.114,.022,.023);for(let _ of[-1.057,1.057])h(ze,_,.687,0,.023,.022,1.036);c(o,new oe(.132,.012,5,24),0,.434,.473);for(let _=0;_<8;_++){let y=_*Ue/4;h(In,.091*Math.sin(y),.434+.091*Math.cos(y),.483,.021,.081,.024,-y)}let m=-.822,x=Ue/2-.31;c(ze,new Qt(.062,.031,.44,16).rotateZ(x),m,.95,-.27);for(let _ of[-.217,-.11,.139,.213]){let y=_>0?.074:.048;c(In,new Qt(y,y,.023,16).rotateZ(x),m-_*Math.sin(x),.95+_*Math.cos(x),-.27)}l(on,-1.033,1.017,-.27,.029,.056,.056);for(let[_,y]of[[0,0],[0,Ue/2],[Ue/2,.34],[-.417,.825]])c(ze,new oe(.164,.014,6,26).rotateY(y).rotateX(_),.822,1.067,-.27);l(a,.822,1.067,-.27,.103),c(In,new oe(.104,.01,5,26).rotateX(Ue/2-.264),.822,1.067,-.27),l(In,.822,1.24,-.27,.027),h(ze,0,.71,-.146,.426,.058,.19),h(ys,0,.785,-.146,.158,.119,.098);for(let[_,y,v,w]of[[12397850,.867,.307,.096],[zs,.901,.334,.062],[on,.939,.351,.031]])l(_,0,y,-.146,v,w,.114);h(ys,.026,1.227,-.146,.021,.594,.021),l(ze,.026,1.53,-.146,.021),h(13775900,.097,1.486,-.146,.135,.062,.008);for(let _ of[-1,1]){let y=_*.32;d(ys,.006,[[y,.945,-.146],[y*.55,1.19,-.146],[.026,1.484,-.146]]);let v=new mn;v.moveTo(.026+_*.019,.979),v.quadraticCurveTo(y*.63,.944,y*.862,.986),v.quadraticCurveTo(y*.37,1.188,.026+_*.019,1.406),v.closePath(),c(zs,new Un(v,{depth:.013,bevelEnabled:!1}),0,0,-.151)}})}function Wy(n,t){let{model:e}=n,{bronze:i}=pi(n),s=e(7,.009,3.619,"",({box:r,add:o})=>{for(let[h,u,f]of[[1.535,3691608,.028],[1.482,11358515,.067],[1.419,i,.024],[.966,11358515,.016],[.294,i,.042]])o(u,new hs(h,h+f,80).rotateX(-Ue/2));for(let h=0;h<16;h++){let u=h*Ue/8,f=h%2?.968:1.364;for(let l of[-1,1]){let p=new mn;p.moveTo(0,.336),p.lineTo(.121*l,.536),p.lineTo(0,f),p.closePath(),o(l>0?zs:3691608,new $o(p).rotateX(-Ue/2).rotateY(u),0,.001,0)}let d=h*Ue/8+Ue/16;r(11358515,1.319*Math.sin(d),.001,1.319*Math.cos(d),.066,.006,.066)}o(n.paint(n.map("stone",[629,629,623,623])),new Mn(.294,48).rotateX(-Ue/2));for(let h of[-1,1])for(let[u,f,d]of[[0,11358515,.104],[.112,3691608,.037]])r(f,0,0,h*2.911-.1+h*u,12.614,.009,d),r(f,h*(6.26+u),0,-.1,d,.009,5.936)},!1);for(let r of s)r.material=n.own(r.material.clone()),r.userData.figure=!0;e(7,0,3.5,"",({box:r,add:o})=>{r(t,0,-.235,0,14.27,.46,7.34),r(11952963,0,-.485,0,14.18,.082,7.28),r(t,0,-.55,0,14.13,.101,7.24),r(13600344,0,-6.57,0,13.92,12,6.98);for(let c of[-6.78,-3.4,0,3.4,6.78])r(t,c,-6.57,0,.326,12,7.184);function a(c,h,u,f,d=!1){let l=(p,b,m,x,_)=>r(t,c+(d?0:p),b,h+(d?p:0),d?_:m,x,d?m:_);l(0,.115,u,.23,.31),l(0,.81,u,.135,.344),l(0,.755,u,.037,.368),l(0,.901,u,.042,.377);for(let p of[-u/2,0,u/2])l(p,.463,.375,.924,.375),l(p,.922,.451,.094,.451),l(p,.991,.383,.067,.383);for(let p=1;p<f;p++){if(p===f/2)continue;let b=u*(p/f-.5),m=[[.095,.221],[.093,.281],[.055,.332],[.095,.458],[.08,.521],[.039,.61],[.04,.682],[.07,.712],[.07,.75]];o(t,new wn(m.map(([x,_])=>new Dt(x,_)),10),c+(d?0:b),0,h+(d?b:0))}}a(0,3.482,13.91,36),a(0,-3.418,5.832,16);for(let c of[-6.953,6.953])a(c,-.146,6.89,18,!0)})}function Xy(n,t,e,i){let{model:s}=n,{bronze:r,chestnut:o,steel:a}=pi(n),c=Math.atan(jt.rise)*e,h=Math.hypot(1,jt.rise);s(t,0,-.98,"",({box:u,add:f})=>{let d=zi(f),l=2.351,p=-16.5,b=(p+l)/2,m=(l-p)*h,x=2.765-2.188,_=x+b*jt.rise,y=jt.rise*e;u(11364672,e*(l-1.98)/2,-4.609,0,l+1.98,8.86,1.98).applyMatrix4(new Re().makeShear(y,0,0,0,0,0)).translate(0,x,0);for(let g=0;g<4;g++){let T=e*(-3.711-g*3.5),A=x+T*y,C=new mn;C.moveTo(-1.766,-.272-1.766*y),C.lineTo(1.766,-.272+1.766*y),C.lineTo(1.766,-2.417),C.lineTo(1.486,-2.417),C.absarc(0,-2.417,1.486,0,Ue),C.lineTo(-1.766,-2.417),C.closePath(),f(13994580,new Un(C,{depth:1.862,bevelEnabled:!1}),T,A,-.931);for(let B of[-1,1])f(zs,new hs(1.455,1.642,32,1,0,Ue).rotateY(B>0?0:Ue),T,A-2.417,B*.937);let R=T-e*1.747,N=x+R*y;u(13005900,R,N-6.569,0,.637,12.47,1.875),u(i,R,N-2.417,0,.786,.21,2.007)}let w=e*(p+1.651),M=x+w*y;u(13068613,w,M-6.688,0,5.64,12.126,3.99),u(i,w,M-.608,0,5.827,.248,4.12);for(let g of[-2.178,2.178]){for(let T of[-1.551,1.551])u(i,w+g,M+1.176,T,.342,3.491,.331),u(zs,w+g,M+2.653,T,.511,.196,.521);u(on,w+g,M+2.807,0,.288,.197,4.034)}u(ys,w,M+2.922,0,5.513,.148,4.24);for(let g of[-1,1]){u(14047794,w,M+3.184,g*1.075,5.711,.166,2.238,0,g*.209);for(let T of[-2.521,-.879,.879,2.521])u(i,w+T,M-6.657,g*1.958,.343,12,.282);u(on,w,M+.333,g*1.901,5.604,.034,.064);for(let T=-8;T<=8;T++)u(on,w+T*.335,M-.075,g*1.901,.037,.837,.037)}u(i,e*b,_-.3,0,m,.173,1.977,c);for(let g=-16.25;g<l;g+=.48)u(ys,g*e,x+g*jt.rise-.193,0,.124,.124,1.619,c);for(let g of[-.45,.45])u(a,e*b,_-.085,g,m,.114,.134,c),u(r,e*b,_-.024,g,m,.044,.162,c),u(on,e*2.117,x+.874,g,.16,.52,.14),u(ys,e*2.036,x+1.115,g,.166,.203,.39),d(ze,e*2.119,x+1.237,g,.075);u(on,e*2.093,x+1.115,0,.11,.17,1.434);let S=e*(l+.026);u(i,S,.882,0,.134,.196,2.093);for(let g of[-.821,.821])u(i,S,-3.461,g,.167,8.676,.206);for(let g of[-1.238,1.238]){for(let A of[-1,1]){let C=g+A*1.265*.5;u(on,C,.477,1.224,.075,.954,.075),d(ze,C,.976,1.224,.057)}for(let A of[.16,.837])u(on,g,A,1.224,1.265,.048,.052);for(let A=-2;A<=2;A++){let C=g+A*.211;u(on,C,.477,1.224,.027,.69,.031),d(ze,C,.731,1.224,.041,.057,.041),A<2&&f(on,new oe(.097,.012,5,13),C+.106,.301,1.224)}u(In,g,.872,1.224,1.265,.022,.046),u(ze,g,.114,1.224,1.265,.021,.047)}for(let g=0;g<4;g++){let T=(g+1)*.213,A=1.333-g*.156;u(o,0,T/2,A,1.086,T,.168),u(a,0,T-.055,A+.083,1.113,.036,.019);for(let C of[-.456,.456])d(In,C,T-.055,A+.099,.013);u(ze,0,T,A+.065,1.113,.024,.055)}})}function Yy(n,t,e,i,s,r){let{model:o,map:a,paint:c}=n,{bronze:h,steel:u,mahogany:f,halo:d}=pi(n);n.contact(t,.236,4.41,1.21,0),Xy(n,t,e,i),_f(n,e<0?"nightcar":"car",t,2.765,-.98,e),o(t,0,-.88,"",({box:l,curve:p,add:b,panel:m})=>{let x=zi(b);for(let _ of[-2.04,2.04]){for(let y of[-1.023,.973]){let v=y>0?0:-.093+_*e*jt.rise;l(i,_,(3.36+v)/2,y,.278,3.36-v,.278);for(let[S,g,T]of[[v+.116,.378,.239],[2.976,.376,.106],[3.068,.453,.111]])l(i,_,S,y,g,T,g);l(u,_,3.357,y,.198,.555,.201);for(let S of[v+.269,2.889,3.117])l(h,_,S,y,.326,.031,.327);for(let S of[-.101,.101])l(zs,_+S,(2.54+v)/2,y,.026,2.026-v,.306);let w=-Math.sign(_);p(on,.044,[[_,3.041,y],[_+w*.19,3.394,y],[_+w*.861,3.614,y]]),b(ze,new oe(.098,.023,6,20),_+w*.169,3.488,y),x(ze,_,3.078,y,.075),p(on,.026,[[_,2.891,y],[_+w*.081,3.109,y],[_+w*.306,3.292,y],[_+w*.888,3.586,y]]);let M=y+Math.sign(y)*.084;for(let S=0;S<6;S++){let g=S*Ue/3,T=_+w*.169+.064*Math.cos(g),A=3.488+.064*Math.sin(g);l(In,T,A,M,.082,.015,.025,g)}x(In,_+w*.169,3.488,M,.034),l(on,_,2.744,y+Math.sign(y)*.129,.266,.266,.019),m(c(a("stone",[629,629,623,623])),_,2.74,y+Math.sign(y)*.141,.229,.229,y>0?0:Ue)}l(on,_,3.64,0,.201,.162,2.457)}for(let _ of[-1.031,.989]){l(u,0,3.661,_,4.667,.176,.186);let y=Math.sign(_);for(let v=-8;v<=8;v++){let w=.242*v,M=_+y*.106;l(ze,w,3.672,M,.056,.056,.013,Ue/4),x(zs,w,3.672,M+y*.01,.013)}l(ze,0,3.744,_,4.695,.024,.204),l(ze,0,3.592,_,4.683,.038,.199);for(let v of[-1.29,1.29]){l(on,v,3.47,_,.032,.295,.033),b(s,new Qt(.116,.076,.244,8),v,3.285,_),b(h,new ii(.152,.087,8),v,3.435,_);for(let w of[-1,1])l(on,v+w*.079,3.286,_+y*.049,.016,.253,.017,-w*.118);e<0&&m(d,v,3.279,_+y*.115,.978,.978),x(In,v,3.123,_,.044),x(ze,v,3.423,_,.121,.041,.121),x(ze,v,3.152,_,.069,.026,.069)}}l(f,0,3.83,.018,4.819,.221,2.55);for(let _=-8;_<=8;_++)l(ys,_*.265,3.719,.018,.091,.131,2.763);for(let _ of[-1,1]){l(11681832,0,4.036,.018+_*.678,4.96,.129,1.442,0,.216*_);for(let y=-11;y<=11;y++){let v=new Qt(.112,.112,1.477,10).rotateX(Ue/2+_*.216);b([13193519,14576951,12140834,15367236,13325616][(y+11)%5],v,y*.215,4.1,.018+_*.685);let w=new Mn(.079,10,0,Ue).rotateY(_>0?0:Ue).rotateX(_*.216);b(7746081,w,y*.215,3.941,.018+_*1.409);let M=new hs(.08,.104,10,1,0,Ue).rotateY(_>0?0:Ue).rotateX(_*.216);b(14778952,M,y*.215,3.941,.018+_*1.412)}for(let y of[-1,1]){let v=y===-e,w=v?1.764:1.283,M=new ne(w,w*.844,10,4),{position:S}=M.attributes;for(let g=0;g<S.count;g++){let T=S.getX(g),A=S.getY(g),C=Math.max(0,y*T-.193);S.setXYZ(g,T-y*C*.57,A,_*(.077*Math.cos(T*5)+.041*Math.sin(A*6)-C*.967))}M.computeVertexNormals(),b(c(r[v?4:3],16777215,!0),M,2.03*y,4.117-w*.422,1.421*_)}}b(13984817,new Qt(.136,.136,5.037,12).rotateZ(Ue/2),0,4.239,0);for(let _ of[-1,1]){x(15104057,_*2.51,4.239,0,.051,.125,.125),p(6443306,.031,[[_*2.07,.306,1.092],[_*2.158,1.943,1.103],[_*2.041,3.378,1.127],[_*1.781,3.924,1.312],[_*1.588,4.023,1.021]]);for(let y=0;y<4;y++){let v=2.49+y*.382,w=_*(2.116+.088*Math.cos(y*4)),M=new ne(.664,.87).rotateY(_*(y%2?.569:-.284)).rotateZ(.094*y);b(c(r[_===e?3:4],16777215,!0),M,w,v,1.219)}}})}function qy({kit:n,plaster:t,bushes:e,block:i},s,r,o,a){let{model:c,map:h,paint:u}=n,f=u(h("stone",[4,632,618,618]),16776690),{bronze:d,mahogany:l,halo:p}=pi(n);n.contact(s,.093,3.914,1.607,0);let b=u(h("bottega",[645,209,378,726])),m=u(h("shutters",[140,358,259,432])),x=3.814;c(s,0,-.947,"",({box:y,add:v,panel:w})=>{y(13467731,0,-4.091,0,3.97,8.18,1.931),y(f,0,2.486,0,3.97,4.972,1.931);for(let M of[-1.931,1.931]){y(t,M,2.434,0,.169,4.875,2.019);for(let g of[-.761,.761])y(t,M,-4.88,g,.169,9.761,.36);let S=Math.sign(M);w(u(h("stone",[629,629,623,623])),M*1.045,3.721,0,.677,.677,S*Ue/2),y(ys,S*2.024,1.995,0,.115,1.527,.887),w(m,S*2.085,1.995,0,.824,1.409,S*Ue/2);for(let g of[1.211,2.779])y(t,S*2.045,g,0,.264,.126,1.12)}for(let[M,S,g]of[[4.738,4.074,2.13],[4.844,4.213,2.24],[4.943,4.356,2.362]])y(t,0,M,0,S,.128,g);for(let M of[-1,1]){y(ys,M*1.071,5.235,0,2.332,.194,2.449,-M*.265);for(let S=-5;S<=5;S++){let g=new Qt(.122,.122,2.342,12).rotateZ(Ue/2-M*.265);v([14310192,13517862,15170618][(S+5)%3],g,M*1.083,5.349,S*.223)}}v(11549734,new Qt(.144,.144,2.543,14).rotateX(Ue/2),0,5.662,0)});let _=[];for(let y of[-1,1]){let M=function(g,T){return new Qt(g,g,T,48).rotateX(Ue/2)},S=function({add:g},T,A,C){g(ys,M(C,.179),0,A,.074*y),g(ze,M(C*.993,.066),0,A,.163*y),g(T,new Mn(C*.979,64).rotateY(w),0,A,.199*y),g(In,new oe(C*.966,C*.029,7,54),0,A,.193*y)},v=-.947+y*.974,w=y>0?0:Ue;c(s,0,v,"passage",g=>{let{box:T,curve:A,add:C,panel:R}=g,N=zi(C),B=new mn;B.moveTo(-.949,0),B.lineTo(.949,0),B.lineTo(.949,1.977),B.absellipse(0,1.977,.949,.748,0,Ue),B.closePath();let F=new $o(B,24),{position:z,uv:k}=F.attributes;for(let Z=0;Z<k.count;Z++)k.setXY(Z,z.getX(Z)/1.898+.5,z.getY(Z)/2.725);C(b,F.rotateY(w)),T(on,0,1.357,y*.018,.027,2.71,.037),T(6570785,0,1.897,y*.019,1.849,.06,.04),T(d,0,1.922,y*.052,1.849,.016,.024);for(let Z=1;Z<10;Z++){let ht=Z*Ue/10,vt=.888*Math.cos(ht),ot=.719*Math.sin(ht),Et=Math.hypot(vt,ot);T(ze,vt/2,1.95+ot/2,y*.035,Et,.018,.028,Math.atan2(ot,vt))}for(let Z of[-1,1]){let ht=1.077*Z;T(t,ht,.992,y*.055,.316,1.989,.206),T(t,ht,1.995,y*.069,.415,.106,.255);for(let rt of[.047,.482,.972,1.453,1.937])T(zs,ht,rt,y*.063,.325,.026,.227);let vt=Z*.093,ot=2446154;for(let rt of[.043,.818])T(ot,rt*Z,.936,y*.036,.059,1.826,.058);for(let rt of[.139,.767,1.777])T(ot,Z*.439,rt,y*.035,.773,.058,.058);for(let rt of[.172,.724])for(let[gt,K]of[[.454,.482],[1.295,.804]])T(ot,Z*rt,gt,y*.022,.043,K,.036),T(7636566,Z*rt,gt,y*.046,.011,K,.011);T(l,vt,1.09,y*.052,.099,.438,.031);for(let rt of[.304,1.541])T(on,Z*.764,rt,y*.062,.204,.044,.031),N(In,Z*.718,rt,y*.079,.019);A(ze,.023,[[vt,.932,0],[vt,.975,y*.101],[vt,1.2,y*.101],[vt,1.237,0]]);for(let rt of[.926,1.247])N(In,vt,rt,.035*y,.043);let Et=1.509*Z;A(on,.024,[[Et,2.382,0],[Et,2.637,.15*y],[Et,2.603,.302*y],[Et,2.497,.303*y]]),C(on,new ii(.158,.143,6),Et,2.436,.303*y),C(o,new Qt(.112,.072,.216,6),Et,2.263,.303*y),N(ze,Et,2.149,.303*y,.091,.055,.091),N(on,Et,2.084,.303*y,.036);for(let rt of[-.078,.078])T(on,Et+rt,2.275,y*.345,.019,.251,.019);r&&(R(p,Et,2.263,y*.426,1.411,1.411,w),R(p,Et,2.259,y*.029,2.789,3.88,w))}for(let Z=0;Z<13;Z++){let ht=new mn,vt=Z*Ue/13,ot=(Z+1)*Ue/13;ht.absellipse(0,1.977,1.243,1.02,vt,ot),ht.absellipse(0,1.977,.915,.716,ot,vt,!0),ht.closePath();let Et=Z===6?.242:.186,rt=new Un(ht,{depth:Et,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:24}),{position:gt,uv:K}=rt.attributes;for(let X=0;X<K.count;X++){let at=(gt.getX(X)+1.32)/2.661,j=(gt.getY(X)-1.88)/1.206;K.setXY(X,at,j)}C(Z===6?zs:t,rt.rotateY(w),0,0,-y*.018)}S(g,a[r?"sun":"moon"],2.134,.361)}),c(s,x,v,"stationClock",g=>{let{add:T,box:A}=g,C=zi(T);S(g,a.clock,0,.758),T(d,new oe(.764,.036,6,54),0,0,y*.125);for(let R=0;R<2;R++){let N=R*Ue+.613;T(16774853,new oe(.713,.008,4,16,.615).rotateZ(N),0,0,y*.234)}for(let R of[-.532,.532]){T(on,M(.101,.088),R,-.792,.064*y),A(ze,R,-.792,.178*y,.047,.05,.23);for(let N of[-.062,.062])T(In,new oe(.058,.023,7,18),R+N,-.792,.302*y)}for(let R=0;R<12;R++){let N=R*Ue/6;C(ze,.76*Math.sin(N),.76*Math.cos(N),y*.08,.057)}C(ze,0,0,.259*y,.059),C(In,0,0,.307*y,.025)});for(let[g,T]of[.323,.515].entries()){let A=i(on,s,x,v+(.226+g*.021)*y,.053-g*.018,T,.014,!1);_.push({hand:A,s:y,i:g,len:T})}c(s,0,v,"",({panel:g,curve:T,add:A})=>{for(let C of[-1,1]){let R=u(e[C>0?3:5],16777215,!0),N=new ne(1.46,1.934,10,5),B=N.attributes.position;for(let F=0;F<B.count;F++){let z=B.getX(F),k=B.getY(F);B.setZ(F,y*(.061*Math.sin(11*z+k)-Math.max(0,C*z-.433)*.627))}N.computeVertexNormals(),A(R,N,1.453*C,3.977,y*.223),T(6373922,.023,[[C*1.817,.4,y*.173],[C*1.815,2.459,y*.159],[C*1.234,3.156,y*.26],[C*.992,4.607,y*.126]]);for(let F=0;F<3;F++){let z=C*(1.825-.188*F),k=2.934+F*.205;A(R,new ne(.722,.942).rotateY(C*.41).rotateZ(C*.35),z,k,y*.302)}g(u(h("stone",[629,629,623,623])),1.077*C,1.712,y*.173,.219,.219,w)}})}return y=>{let v=240+y.clocks[r?1:0]*5;for(let{hand:w,s:M,i:S,len:g}of _){let T=v*Ue/(S?30:360)*M;w.position.x=s+Math.sin(T)*g/2,w.position.y=x+Math.cos(T)*g/2,w.rotation.z=-T}}}function C1(n){let{kit:t,zone:e,ground:i,pietra:s,plaster:r,flat:o,silhouette:a,sprite:c,girl:h,bushes:u,pot:f}=n;e("station"),i(-.135,14.135,-.17,7.17,0,s),Wy(t,r),Hy(t);for(let p of[.047,13.953])f(p,6.982,.969,0,.891);f(4.946,.359,0,2,.783),f(8.862,.377,0,0,.845);let d={};for(let p of["clock","sun","moon"]){let b=a(512,512,m=>E1(m,p));b.colorSpace=nn,d[p]=o(b)}let l=[];for(let p of[!0,!1]){e(p?"night":"day");let b=p?2:12,m=14-b,x=p?-1:1,_=o(null,{color:p?16772767:16769698});if(p){let y=t.own(pi(t).halo.clone());y.opacity=.23,t.model(0,0,0,"",({add:v})=>{for(let[w,M,S,g]of[[b,1.388,6.612,4.895],[m,1.39,6.322,4.887],[7,.734,4.936,3.87]])v(y,new ne(S,g).rotateX(-Ue/2),w,.013,M)},!1)}l.push(qy(n,b,p,_,d)),Yy(t,m,x,r,_,u),Dd(t,m+x*2.54,1.907,.171,x,"bell");for(let y of[-1,1])f(b+y*1.588,.413,0,1,1.264);p&&c(h,10.67,0,2.11,1.48,"lina")}return l}var Xe=Math.PI,Kn=13074734,mi=16763491,$i=1591363,Vr=2651498,Zy=8865315;function R1({kit:n,ground:t,plaster:e,mural:i,tile:s,roof:r}){let{map:o,model:a,paint:c,contact:h}=n,u=o("corte");for(let[m,x,_]of[[10,19.45,-7],[19.45,21.65,-5.4],[21.65,22,-7]]){let y=t(m,x,_,0,r,u);y.material.map.offset.x=(m-10)/3}let f=i(s,18,r+.019,-.46,.81,.81);f.rotation.x=-Xe/2,f.position.y=r+.019,Jy(n,r),$y(n,e,r),e_(n,r),h(13.3,-4.91,2.55,1.05,r);for(let m of[12.51,14.14])for(let x of[-4.64,-5.16])h(m,x,.342,.226,r);let d=c(o("orchard",[1030,311,268,11]));for(let m of a(13.3,r,-4.91,"bench",x=>jy(x,d)))m.rotation.y=.114;h(18.34,-5.28,1.64,1.57,r);for(let[m,x]of[[18.46,-4.74],[18.75,-5.65],[17.81,-5.44]])h(m,x,.344,.222,r);let l=c(o("orchard",[1206,539,7,38]));a(18.34,r,-5.28,"lens",m=>Qy(m,l)),h(11.15,-4.99,2.61,2.03,r),a(11.15,r,-4.99,"rooflight",m=>t_(m,c(o("orchard",[170,640,550,240])),d));let p=c(o("lemon",[701,367,133,117])),b=c(o("lemon",[1191,308,185,150]));for(let[m,x,_,y,v,w]of[[10,-.12,.98,.94,p,2],[22,-.12,.98,.94,p,2],[16.71,-6.18,0,1.36,b,3],[17.22,-6.02,0,.76,p,2],[10.53,-6.35,0,1.13,b,2],[21.44,-1.05,0,1.04,b,3]]){h(m,x,_?.48:1.34,_?.48:1.21,r+_);let M=c(n.sprigs[w],16777215,!0);for(let S of a(m,r+_,x,"",g=>Ky(g,v,M)))S.scale.setScalar(y)}}function Jy({own:n,part:t,model:e},i){let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d"),o=421,a=()=>(o=o*16807%2147483647)/2147483647;function c(f,d,l,p,b,m){r.globalAlpha=m,r.beginPath(),r.ellipse(f,d,l,p,b,0,2*Xe),r.fill()}r.fillStyle="white";for(let[f,d,l,p]of[[130,240,195,230],[283,334,216,183],[422,264,226,166],[616,207,135,174],[641,392,127,131],[354,572,128,95],[126,492,115,101]])for(let b=0;b<47;b++){let m=a()*2*Xe,x=Math.sqrt(a()),_=f+l*x*Math.cos(m),y=d+p*x*Math.sin(m);for(let v=0;v<28;v++){let w=a()*2*Xe,M=a()*75;c(_+M*Math.cos(w),y+M*Math.sin(w),7+a()*13,3+a()*6,w,.25+a()*.64)}}r.globalCompositeOperation="destination-out";for(let f=0;f<224;f++){let d=a()*750,l=a()*670;for(let p=0;p<7;p++)c(d+a()*44,l+a()*36,8+a()*12,4+a()*8,a()*Xe,.66)}r.globalCompositeOperation="destination-in",r.globalAlpha=1;for(let[f,d]of[[1024,0],[0,768]]){let l=r.createLinearGradient(0,0,f,d);for(let[p,b]of[[0,0],[.055,1],[.845,1],[1,0]])l.addColorStop(p,"rgba(255,255,255,"+b+")");r.fillStyle=l,r.fillRect(0,0,1024,768)}let h=n(new Se({map:n(new Nn(s)),color:2563134,transparent:!0,opacity:.492,depthWrite:!1})),u=t(new ne(8.93,6.7).rotateX(-Xe/2),h,14.55,i+.012,-3.5,1,1);u.userData.figure=!0,e(0,i+.018,0,"",({add:f})=>{for(let[d,l,p]of[[11.88,-4.186,7],[14.112,-3.419,6],[15.213,-5.18,9],[16.536,-5.62,6],[12.39,-1.217,4],[18.974,-4.81,12],[21.681,-3.46,7],[10.764,-1.792,7]])for(let b=0;b<p*3;b++){let m=a()*2*Xe,x=.14+a()*1.12,_=d+Math.cos(m)*x,y=l+Math.sin(m)*x;if(_<10.36||_>21.64||y>-.38)continue;let v=new Ge(1,5,3).scale(.033,.009,.057).rotateX(.131).rotateY(m);f(d>18||a()<.46?14420568:a()>.39?15181593:9605924,v,_,.002*a(),y)}},!1)}function $y({model:n,map:t,paint:e,sprigs:i},s,r){let o=e(i[1],16777215,!0),a=e(t("stone",[650,52,581,124]));n(0,r,0,"",({add:c,box:h,bead:u})=>{let f=[[.082,0],[.08,.05],[.05,.09],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]],d=new wn(f.map(p=>new Dt(...p)),8);function l(p,b,m,x){let _=m-p,y=x-b,v=Math.abs(_||y),w=Math.floor(v/.38),M=Math.ceil(v/1.4);for(let S=0;S<M;S++){let g=(S+.5)/M;for(let[T,A,C]of[[.12,.24,.31],[.81,.14,.36]])c(a,new Pe(v/M,A,C).rotateY(_?0:Xe/2),p+g*_,T,b+g*y)}for(let S=1;S<w;S++)c(s,d.clone(),p+_*S/w,.24,b+y*S/w)}for(let[p,b]of[[10,17],[19,22]])l(p,-.12,b,-.12);l(10,-6.95,19.45,-6.95);for(let p of[10,22])l(p,-6.95,p,-.12);for(let[p,b]of[[10,-.12],[13.52,-.12],[17,-.12],[19,-.12],[22,-.12],[10,-6.95],[16.61,-6.95],[19.45,-6.95],[22,-6.95]])h(s,p,.45,b,.38,.9,.38),h(s,p,.92,b,.47,.12,.47);for(let p of[10,13.52,17,19,22])c(o,Hr(1.04,.99,0,.16),p,.54,.114),c(o,Hr(.86,.74,Xe,.18),p,.62,-.34);for(let p of[-1,1]){let b=20.55+p*1.156,m=20.55+p*.89;h(s,b,-.845,-6.21,.242,2,1.62),h(s,b,-1.364,-7.866,.242,1.054,1.793),h(s,b,-.476,-7.866,.242,.951,2.192,0,-Math.atan(.5)),h($i,m,-.197,-7.636,.073,.071,2.69,0,-Math.atan(.5));for(let x=0;x<=4;x++){let _=.391-.291*x,y=-6.46-.582*x;h($i,m,_-.427,y,.045,.871,.045),u(Kn,m,_,y,.057)}}h(s,20.55,-1.74,-9.41,2.47,.41,1.34),h(s,19.394,-1.36,-9.41,.242,1.16,1.34),h(s,20.55,-1.604,-10.08,2.47,.661,.25),h(Kn,20.55,-.655,-10.08,2.47,.073,.093);for(let p=-5;p<=5;p++)h($i,20.55+p*.23,-.967,-10.08,.041,.662,.041);for(let p=0;p<10;p++){let b=-.17*p,m=-5.57-.34*p;h(12413511,20.55,b-.21,m,2.11,.42,.34),h(a,20.55,b-.025,m,2.11,.058,.337),h(16569496,20.55,b-.022,m-.155,2.01,.047,.048)}})}function Hr(n,t,e,i,s=0){let r=new ne(n,t,6,4),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)*2/n,h=o.getY(a)*2/t;o.setZ(a,i*(1-c*c-h*h*.64))}return r.computeVertexNormals(),r.rotateX(s).rotateY(e)}function Ky({turn:n,add:t},e,i){for(let[a,c]of[[.046,.187],[.356,.276],[.461,.22]])t(Kn,new oe(c,.012,6,24).rotateX(Xe/2),0,a,0);let s=n(e,[[.155,0],[.19,.025],[.19,.067],[.273,.18],[.292,.29],[.268,.385],[.214,.43],[.216,.49],[.186,.49],[.181,.43],[0,.43]],0,0,0),{position:r,uv:o}=s.attributes;for(let a=0;a<o.count;a++)o.setXY(a,.5+.473*r.getX(a)/.292,r.getY(a)/.49);for(let a=0;a<4;a++){let c=Xe*a/2+.21;t(i,Hr(.87,.668,c,.174,-.26),.146*Math.sin(c),.683+.056*(a%2),.146*Math.cos(c))}t(i,Hr(.81,.65,.24,.12).rotateX(-1.28),0,.819,0)}function jy({box:n,curve:t,bead:e,turn:i},s){for(let r of[-1,1]){let o=.82*r;for(let a of[-.24,.24])i($i,[[.068,0],[.064,.044],[.04,.07],[.028,.29],[.051,.4],[.045,.48]],o,0,a),i(Kn,[[.066,.027],[.066,.055],[.046,.075]],o,0,a),e(mi,o,.468,1.29*a,.027);n($i,o,.45,0,.103,.1,.61),t(Vr,.033,[[o,.48,.239],[o,.72,.218],[o,.732,-.14],[o,.92,-.26],[o,.77,-.27],[o,.48,-.25]]),t($i,.033,[[o,.49,-.25],[o,.959,-.27],[o*.67,1.056,-.27],[o*.31,1.226,-.27],[0,1.29,-.27]]);for(let[a,c]of[[0,1],[1,.76],[2,.57]]){let h=r*(.234+a*.235),u=.919-.053*a;t(Vr,.022,Array.from({length:24},(f,d)=>{let l=.276*(1-d/30)*c,p=d*.32-Xe/2;return[h+Math.cos(p)*l*r,u+Math.sin(p)*l,-.27]}),24),e(Kn,h,u,-.27,.035)}e(mi,o,.731,.213,.044),t(Vr,.017,[[o,.413,-.174],[o,.217,.032],[o,.293,.143],[o,.407,.078]]),t(Vr,.014,[[0,.861,-.27],[r*.074,.943,-.27],[r*.071,.885,-.27]]);for(let a of[-.243,.243])i(Vr,[[.03,.136],[.052,.162],[.045,.185],[.03,.204]],o,0,a),i(mi,[[.052,.16],[.052,.174]],o,0,a);t($i,.017,[[o,.492,.021],[o,.644,.086],[o,.69,.178],[o,.633,.198],[o,.628,.17]]),t(Vr,.021,[[o,.112,.239],[o*.871,.271,.239],[o*.67,.394,.239],[o*.618,.311,.239],[o*.722,.301,.239]]),t(Vr,.019,[[0,.741,-.27],[r*.13,.952,-.27],[r*.104,1.115,-.27],[0,1.172,-.27]]),t(Kn,.012,[[o,.961,-.269],[o*.654,1.08,-.269],[o*.3,1.249,-.269],[0,1.312,-.269]])}n(s,0,.423,0,1.78,.074,.55);for(let r=-2;r<=2;r++)n(s,0,.497,.115*r,1.78,.07,.098);n(Kn,0,.493,.282,1.78,.023,.016),n($i,0,.666,-.26,1.69,.052,.052),n($i,0,.94,-.27,.035,.66,.04),e(mi,0,1.287,-.27,.044),e(Kn,0,1.131,-.267,.041,.075,.051),n(14987628,.27,.632,.018,.43,.252,.031,0,-.786),n(16774356,.27,.643,.029,.43,.252,.022,0,-.786);for(let r of[-1,1])t(10966555,.007,[[.27+.21*r,.739,-.049],[.27,.632,.057]],2),t(13866590,.004,[[.27+.21*r,.565,.127],[.27+.074*r,.665,.023]],2);e(11215120,.27,.633,.062,.037,.032,.028),e(15697197,.27,.649,.082,.015,.012,.01)}function Qy({add:n,turn:t,curve:e,bead:i},s){let r=[];for(let a=0;a<3;a++){let c=2*Xe*a/3+.22,h=.553*Math.sin(c),u=.553*Math.cos(c),f=p=>new W(h*(1-.86*p),.016+1.252*p,u*(1-.86*p)),d=f(1).sub(f(0)),l=new Xi().setFromUnitVectors(new W(0,1,0),d.clone().normalize());for(let[p,b,m,x]of[[Zy,0,1,.037],[Kn,0,.071,.044],[mi,.32,.386,.052],[Kn,.9,1,.049]])n(p,new Qt(x,x*.91,(m-b)*d.length(),10).applyQuaternion(l),...f((b+m)*.5));i(Kn,h,.025,u,.06,.025,.06);for(let[p,b,m]of[[.092,.04,.019],[.338,.055,.013],[.87,.046,.039],[.94,.054,.019]])n(p<.14?mi:9194005,new Qt(b,b,m,12).applyQuaternion(l),...f(p));r.push([...f(.35)])}for(let a=0;a<3;a++)e(Kn,.015,[r[a],r[(a+1)%3]],2),e(Kn,.012,[r[a],[0,.482,0]],2);t($i,[[.041,.407],[.056,.445],[.056,.48],[.026,.5],[.025,1.237]],0,0,0);for(let a of[-1,1])e(Kn,.022,[[0,1.274,0],[0,1.345,a*.147],[0,1.556,a*.145]]),i(mi,0,1.553,a*.151,.045);t(Kn,[[.124,1.209],[.124,1.287],[.074,1.308],[.074,1.44],[.107,1.45],[.107,1.49]],0,0,0);for(let a of[-.092,.092])i(mi,0,1.375,a,.058);function o(a,c,h,u){let f=new Qt(u,u,h-c,28),d=f.attributes.uv;if(a===s)for(let l=0;l<d.count;l++){let p=.49-.43*Math.sin(d.getX(l)*2*Xe);d.setXY(l,d.getY(l),p)}n(a,f.translate(0,(c+h)/2,0).rotateZ(-1.27).rotateY(-.61),0,1.565,0)}o(s,-.68,.66,.091),o(s,-.32,.649,.122),o(mi,-.603,-.59,.101),o(mi,.56,.576,.132),o($i,-.759,-.64,.063);for(let[a,c]of[[-.676,.105],[-.338,.137],[-.119,.139],[.217,.138],[.624,.156]])o(8208660,a-.026,a+.027,c),o(mi,a-.018,a+.013,c+.009);o(Kn,.65,.713,.157),o(1256770,.712,.717,.132),o(3700370,.718,.722,.104),i(16772557,.541,1.823,.411,.021),o(mi,-.784,-.746,.078),o(1126728,-.789,-.781,.059)}function t_({add:n,box:t,bead:e},i,s){let r=Math.atan2(.56,.64),o=Math.hypot(.56,.64);t(10306598,0,.111,0,1.665,.222,1.472);for(let a of[-1,1])for(let c=-3;c<=3;c++)t(c%2?10505264:12804153,c*.238,.118,a*.74,.234,.208,.032);for(let a=-5;a<=5;a++){let c=a*.151;n(14574373,new Qt(.075,.075,1.49,9,1,!0,Xe/2,Xe).rotateX(Xe/2),c,.221,0);for(let h of[-1,1]){let u=new hs(.056,.075,9,1,0,Xe);n(16750929,u.rotateY(h<0?Xe:0),c,.221,.747*h),n(6563608,new Mn(.056,9,0,Xe).rotateY(h<0?Xe:0),c,.221,.748*h)}}t(s,0,.308,0,1.55,.072,1.28),t(s,0,.865,0,1.6,.08,.096);for(let a of[-1,1]){for(let u=0;u<4;u++){let f=new ne(.366,o),d=f.attributes.uv;for(let l=0;l<4;l++){let p=(u+.085+.83*d.getX(l))/4,b=d.getY(l);d.setXY(l,b?.052+.588*p:.387+.545*p,b?.819+.115*p:.049+.19*p)}n(i,f.rotateX(r-Xe/2).rotateY(a<0?Xe:0),a*(u-1.5)*.374,.594,.32*a)}for(let u=-2;u<=2;u++){let f=u*.374;t($i,f,.596,.32*a,.053,.09,o+.04,0,r*a),t(mi,f,.632,.354*a,.017,.027,o+.01,0,r*a)}t(Vr,0,.613,.342*a,1.543,.041,.047,0,r*a),t(mi,0,.338,.641*a,1.536,.017,.012);for(let u of[-.64,0,.64]){let f=u?.394:.971;t(Kn,a*.751,f-.07,u,.086,.113,.086),e(mi,a*.751,f,u,.063)}let c=new Mn(1,3,Xe/2).scale(.74,.373,1),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,.435+.085*h.getX(u),.273+.25*h.getY(u));n(i,c.rotateY(a*Xe/2),a*.74,.494,0)}}function e_({model:n,contact:t,map:e,paint:i,intact:s,sprigs:r,own:o},a){let c=e("orchard",[297,348,61,93]);c.wrapS=c.wrapT=Sn;let h=i(c),u=i(r[0],16777215,!0),f=i(r[0],10204316,!0),d=i(r[3],16777215,!0),l=i(e("bloom",[435,345,77,88])),p=i(e("bloom",[74,260,53,67]));t(13.36,-5.96,2.82,1.84,a),t(15.02,-5.69,1.16,.54,a);let b=n(13.36,a,-5.97,"swing",({add:_,curve:y,turn:v})=>{v(12015928,[[.75,0],[.78,.113],[.8,.123],[.8,.17],[.695,.17],[.69,.1]],-.227,0,0),v(6633766,[[.699,.099],[0,.099]],-.227,0,0);function w(M,S,g){let T=new si(g.map(z=>new W(...z))),A=g.length*3,C=10,R=new ri(T,A,1,C),N=R.attributes.position,B=new W,F=T.getLength();for(let z=0;z<=A;z++){let k=z/A,Z=T.getPointAt(k);for(let ht=0;ht<=C;ht++){let vt=z*(C+1)+ht,ot=(M+(S-M)*k)*(1+.11*Math.sin(ht*Xe*.8+5*k));R.attributes.uv.setXY(vt,Math.ceil(M*9)*ht/C,k*F),B.fromBufferAttribute(N,vt).sub(Z).multiplyScalar(ot).add(Z),N.setXYZ(vt,B.x,B.y,B.z)}}R.computeVertexNormals(),_(h,R)}for(let M=0;M<8;M++){let S=Math.cos(M*.785),g=Math.sin(M*.785)*.72;w(.166,.022,[[S*.25-.176,.68,g*.25],[S*.373-.259,.217,g*.38],[S*.73-.227,-.023,g*.8]])}w(.443,.119,[[-.302,0,0],[-.192,.741,.004],[.33,1.602,.054],[.865,2.294,.121],[1.317,3.594,.196]]),w(.118,.031,[[-.417,.217,.231],[-.442,.613,.161],[-.174,1.14,.199],[.017,1.45,.173]]),w(.118,.051,[[-.081,.261,.373],[.038,.621,.211],[.105,.939,.194],[.371,1.381,.108]]),w(.106,.017,[[.813,2.18,.347],[1.114,2.259,.347],[1.348,2.21,.328]]),w(.236,.049,[[.19,1.56,0],[-.293,2.177,.025],[-1.45,2.596,.11],[-2.104,2.83,.095]]),w(.17,.06,[[-.27,2.187,.02],[-.66,2.747,.51],[-.633,3.14,.89]]),w(.21,.047,[[.52,1.872,.13],[1.24,2.164,.26],[1.77,2.202,.28],[2.58,2.623,.346],[2.855,3.339,.41]]),w(.119,.042,[[1.937,2.288,.28],[2.01,2.82,-.46],[2.38,3.097,-.67]]),w(.164,.044,[[.72,2.142,.12],[.45,2.816,-.62],[.183,3.316,-1.01]]),w(.103,.021,[[2.55,2.631,.342],[3.12,2.814,.146],[3.614,3.221,.133]]),w(.114,.027,[[.954,2.724,.131],[1.593,3.031,.287],[2.137,3.606,.519]]),w(.118,.023,[[-.91,2.417,.097],[-1.14,2.984,-.26],[-1.779,3.273,-.61]]),w(.097,.021,[[-1.439,2.595,.11],[-1.672,2.481,.461],[-2.159,2.566,.936]]),w(.096,.035,[[-.788,2.394,.013],[-.562,2.958,-.368],[-.724,3.511,-.388]]);for(let M of[[[.06,1.391,.328],[.095,1.489,.305],[.135,1.561,.295],[.2,1.561,.33],[.217,1.521,.357],[.167,1.485,.345],[.101,1.485,.309]],[[.136,1.485,.329],[.166,1.391,.386]],[[.239,1.476,.388],[.274,1.476,.382],[.309,1.476,.365]],[[.292,1.515,.384],[.258,1.438,.376]],[[.482,1.561,.31],[.448,1.464,.291],[.407,1.391,.278],[.32,1.391,.328]]])y(6434839,.019,M,M.length*2),y(16765065,.013,M.map(([S,g,T])=>[S,g,T+.012]),M.length*2)}),m=n(13.36,a,-5.97,"swing",n_);s(m,15.02,a+2.21,-5.69,1.13);for(let _ of m)_.renderOrder=3;let x=n(13.36,a,-5.97,"",({add:_})=>{for(let y=0;y<8;y++){let v=y*Xe/4;_(d,Hr(.684,.461,v,.12,-.294),-.227+.608*Math.sin(v),.243,.615*Math.cos(v))}for(let[y,v,w,M,S,g]of[[-2.114,2.673,.53,.781,.649,.795],[-1.856,3.016,-.368,.992,.684,.781],[-1.119,3.28,-.617,.987,.733,.92],[-.687,3.165,.769,.87,.719,.78],[-.209,3.583,-.326,1.226,.827,1.116],[.472,3.247,-1.03,1.077,.641,.966],[.751,3.663,.731,1.078,.795,1.021],[1.525,3.781,-.347,.994,.934,.938],[2.078,3.259,-.95,.864,.788,.927],[2.413,3.996,.517,.947,.858,.956],[3.087,3.763,-.26,1.06,.889,1.04],[3.558,3.031,.407,.841,.649,.864]]){let T=Math.atan2(y-.47,w*2);for(let A=0;A<5;A++){let C=T+A*2*Xe/5,R=.153*Math.sin(6*y+4*A);_(A===3?f:u,Hr(1.469*M,1.886*S,C,.288,-.248+R),y+.46*M*Math.sin(C),v+R,w+.464*g*Math.cos(C))}_(f,Hr(1.627*M,1.492*g,T,.26,.859),y,v-.346*S,w),_(u,Hr(1.626*M,1.477*g,T,.33,-1.139),y,v+.422*S,w)}for(let[y,v,w,M]of[[-2.567,2.382,.861,.103],[-2.143,2.571,1.135,.138],[-1.59,2.422,.688,.12],[-1.452,3.181,.517,.114],[-1.014,2.782,1.174,.129],[-.737,2.969,1.363,.111],[-.352,2.683,1.131,.119],[-.217,3.537,.744,.135],[.419,3.199,1.303,.129],[.752,3.272,1.592,.097],[1.092,3.393,1.528,.124],[1.621,3.154,.947,.118],[2.166,3.485,1.069,.124],[2.399,3.624,1.186,.106],[2.978,2.991,.763,.117],[3.276,2.786,.943,.128],[3.51,2.723,1.076,.111],[3.92,2.836,.813,.119],[-1.61,2.641,-.933,.132],[-.736,2.91,-1.351,.111],[.648,2.834,-1.702,.128],[1.609,2.945,-1.357,.117],[2.47,2.863,-1.476,.11],[3.245,2.881,-.903,.137]]){let S=.48*Math.sin(29*y),g=new Ge(1,10,8),T=g.attributes.position;for(let A=0;A<T.count;A++){let C=T.getY(A);g.attributes.uv.setXY(A,.502+.438*T.getX(A),.536+.444*C),T.setY(A,1.234*C+.191*C**11)}g.computeVertexNormals(),_(l,g.scale(.93*M,.93*M,.93*M).rotateZ(S),y,v,w);for(let A of[-1,1]){let C=new Ge(1,6,4).scale(1.17*M,.462*M,.169*M).rotateZ(A*.36).rotateX(.533*A);_(p,C,y+M*(A-Math.sin(S)),v+M*1.619,w)}}});for(let _ of[...b,...x]){let y=_.material=o(_.material.clone());y.transparent=!0,y.forceSinglePass=!0,y.defines={...y.defines,CANOPY:1},_.renderOrder=2}}function n_({add:n,curve:t}){t(13142599,.028,[[1.66,2.16,.28],[1.66,1.081,.28]]),t(16762467,.012,Array.from({length:61},(r,o)=>[1.66+.025*Math.cos(o),1.242+o*.013,.28+.025*Math.sin(o)]),60);for(let r=-1;r<=1;r++)n(r?13142599:16762467,new oe(.152,.027,6,16).rotateY(Xe/2),1.66+r*.054,2.201,.28),n(13142599,new oe(.046,.016,6,12).rotateX(Xe/2),1.66,1.2+r*.041,.28);n(2564135,new oe(.356,.108,10,32).rotateY(.43),1.66,.667,.28);for(let r of[-1,1])n(5128513,new oe(.327,.009,6,30).translate(0,0,.105*r).rotateY(.43),1.66,.667,.28);for(let r=0;r<34;r++){let o=r*Xe/17;for(let a of[-1,1])n(4470581,new Pe(.06,.024,.069).rotateY(a*.233).translate(0,.456,a*.034).rotateZ(o).rotateY(.43),1.66,.667,.28)}n(13142599,new oe(.128,.031,6,20).rotateY(Xe/2+.43),1.66,1.025,.28)}var En=Math.PI,da=25,bn=1522492,ki=13667121,hr=16763497,ua=7812639,uo=16769703;function i_(n){let{model:t}=n,{mahogany:e,chestnut:i,bronze:s,steel:r,glass:o,halo:a,bulb:c}=pi(n),h=o(!1,!0),u=new qe,f=t(0,0,0,"",({box:d,add:l,panel:p,curve:b,turn:m})=>{let x=zi(l);d(ua,0,-.08,0,4.65,.14,2.54),d(ua,0,2.47,0,4.65,.14,2.54);for(let _=-6;_<=6;_++)d(_%2?i:e,0,-.009,_*.187,4.61,.028,.179),d(i,0,2.405,_*.187,4.61,.042,.185);for(let _ of[-1,1]){let y=_*1.21;for(let[M,S,g]of[[.724,.018,1.327],[.79,.031,1.367],[.857,.013,1.402],[2.092,.014,1.316]])d(s,0,M,y,4.61,S,2*(g-1.21));d(i,0,.423,y,4.61,.853,.12),d(e,0,.82,y,4.61,.065,.317),d(ua,0,.766,y,4.61,.041,.163),d(i,0,2.31,y,4.61,.26,.17),d(s,0,2.17,y,4.61,.044,.188),d(e,0,2.087,y,4.61,.133,.152);for(let M of[-2.21,-.866,.866,2.21]){d(e,M,1.531,y,.116,1.43,.14),d(i,M,1.53,y,.083,1.34,.16);for(let S of[-1,1])d(s,M+S*.033,1.526,y,.012,1.35,.171),d(ua,M+S*.063,1.54,y,.015,1.297,.125);for(let S of[.908,2.035]){d(s,M,S,y,.154,.063,.184),d(e,M,S+.044,y,.139,.028,.176);for(let g of[-1,1])x(hr,M+g*.047,S,_*1.112,.011),x(uo,M+g*.044,S+.004,_*1.102,.004)}d(e,M,.882,y,.142,.046,.235),d(s,M,.879,y,.162,.019,.245),d(bn,M,1.197,_*1.122,.052,.192,.018);for(let S of[1.128,1.269])x(ki,M,S,_*1.108,.011);b(s,.01,[[M,1.137,_*1.11],[M,1.157,_*1.057],[M,1.227,_*1.057],[M,1.26,_*1.11]],10)}for(let M=-2;M<=2;M++){let S=M*.856;d(e,S,.391,_*1.146,.786,.539,.033),d(i,S,.391,_*1.119,.739,.49,.021);for(let g of[-1,1]){d(ki,S+g*.365,.392,_*1.104,.012,.496,.016),d(s,S,.392+g*.243,_*1.104,.729,.012,.017);for(let T of[-1,1])b(ki,.008,[[.181,.239],[.236,.201],[.242,.145],[.294,.157],[.362,.114]].map(([C,R])=>[S+g*C,.391+T*R,_*1.096]),6)}l(s,new oe(.097,.009,5,18),S,.391,_*1.092);for(let g=0;g<8;g++){let T=g*En/4;d(hr,S+.051*Math.cos(T),.391+.051*Math.sin(T),_*1.09,.074,.011,.014,T)}}for(let M of[-1.534,0,1.534]){let S=M===0?.853:.651;p(h,M,1.447,y,2*S,1.183,_===1?En:0);let g=new mn;g.moveTo(-S,1.712),g.bezierCurveTo(-.946*S,2.094,.946*S,2.094,S,1.712),g.lineTo(S,2.106),g.lineTo(-S,2.106),g.closePath(),l(e,new Un(g,{depth:.091,bevelEnabled:!1,curveSegments:18}),M,0,y-.046);for(let[T,A,C]of[[i,.041,0],[s,.011,-.028],[hr,.005,-.017]])b(T,A,[[-1,1.701],[-.966,1.78],[-.788,1.89],[-.475,1.956],[0,1.981],[.475,1.956],[.788,1.89],[.966,1.78],[1,1.701]].map(([N,B])=>[M+N*S,B+C,y-_*(.041-C)]),28);for(let T of[-1,1]){let A=M+T*(S-.094);l(s,new oe(.046,.007,5,18),A,1.953,_*1.148),x(hr,A,1.953,_*1.144,.027,.027,.016)}}let v=_*2.23;d(i,v,.42,0,.13,.84,2.42),d(e,v,2.31,0,.14,.28,2.44);for(let M of[-.896,0,.896])p(h,v,1.53,M,M===0?1.199:.55,1.285,En/2);for(let M of[-.61,.61]){d(e,v,1.53,M,.13,1.41,.113),d(s,v,1.53,M,.15,1.43,.019);for(let S of[.941,2.099])d(s,v,S,M,.158,.062,.156),x(hr,v-_*.083,S,M,.014);for(let S of[-1,1])b(s,.016,[[v,1.944,M],[v,2.061,M+.048*S],[v,2.139,M+.206*S]])}d(e,v,.863,0,.229,.098,2.38),d(s,v,.912,0,.239,.019,2.391),d(s,v-_*.367,.387,0,.571,.022,2.24),d(ki,v,2.17,0,.18,.052,2.43);for(let M=0;M<5;M++){let S=M%2?i:e,g=v-_*(.181-M*.01);l(S,new Pe(2.228,.072,.084).rotateY(En/2),g,.517+M*.08,0),l(i,new Pe(2.221,.05,.1).rotateY(En/2),v-_*(.172+M*.106),.451,0);for(let T of[-.936,.936])x(ki,g-_*.045,.517+M*.08,T,.009,.017,.017),x(hr,v-_*(.172+M*.106),.478,T,.013,.004,.013)}d(e,v-_*.367,.398,0,.566,.068,2.23);for(let M of[-.963,.963])d(r,v-_*.31,.194,M,.15,.39,.15),d(bn,v-_*.118,.642,M,.056,.368,.105),b(s,.024,[[v-_*.167,.731,M],[v-_*.522,.724,M],[v-_*.571,.655,M],[v-_*.563,.461,M]],12),d(i,v-_*.344,.745,M,.377,.044,.077);d(e,_*1.348,2.325,0,.111,.14,2.361);for(let M of[-.84,.84]){for(let S of[2.081,2.266])d(s,_*1.348,S,M,.072,.03,.064);d(ua,_*1.348,2.183,M,.047,.231,.045),l(s,new oe(.079,.014,7,24),_*1.348,2.001,M),l(hr,new oe(.078,.005,6,24),_*1.348,2.001,M-Math.sign(M)*.013)}let w=_*1.543;m(s,[[0,2.398],[.131,2.366],[.118,2.31],[.044,2.287],[.032,2.172],[.126,2.134],[.142,2.079],[0,2.079]],w,0,0),x(c,w,2.035,0,.099,.103,.099),p(a,w-_*.11,2.054,0,.761,.761,_*En/2)}},!1);for(let d of f)d.castShadow=d.material===e||d.material===i;return u.add(...f),u}function s_({kit:n,plaster:t}){let{steel:e,bronze:i,mahogany:s}=pi(n),r=Math.atan(jt.rise),o=Math.hypot(1,jt.rise),a=da+9.61,c=da/2,h=c*jt.rise;n.model(c,h,0,"",({box:u,add:f})=>{let d=zi(f);function l(p,b,m,x,_){u(p,0,b,m,a*o,x,_,r)}u(10706758,0,-8.13,0,a,12.98,3.13).applyMatrix4(new Re().makeShear(jt.rise,0,0,0,0,0)),l(t,-1.676,0,.244,3.262),l(s,-1.452,0,.206,3.11);for(let p of[-1,1])l(e,-1.244,p*.132,.066,.068),l(ki,-1.2,p*.132,.024,.051);l(bn,-1.17,0,.049,.055);for(let p of[-1,1]){l(e,-1.187,p*.87,.33,.21),l(i,-1.007,p*.87,.073,.25),l(16769960,-.965,p*.921,.011,.112),l(t,-1.432,p*1.541,.246,.187);for(let b of[-14,-10,-6,-2,2,6,10,14])u(t,b,b*jt.rise-8.125,p*1.494,.373,12.979,.173)}for(let p=-24;p<=24;p++){let b=p*.699,m=b*jt.rise;u(s,b,m-1.309,0,.215,.165,2.816,r);for(let x of[-1.078,1.078])u(bn,b,m-1.227,x,.105,.055,.117,r);p%4===0&&f(bn,new Qt(.087,.087,.145,12).rotateX(En/2),b,m-1.259,0)}for(let p of[-1,1]){let b=(a/2-.739)*p,m=b*jt.rise-.999;for(let x of[-.87,.87])u(bn,b,m+.451,x,.16,.9,.208),u(bn,b+p*.285,m+.356,x,.139,.906,.142,p*.669),f(ki,new Qt(.163,.163,.174,14).rotateZ(En/2),b-.17*p,m+.824,x);u(ua,b,m+.819,0,.209,.312,2.413);for(let x of[-1.101,-.691,.691,1.101])d(hr,b-p*.112,m+.819,x,.048);for(let x of[-.29,0,.29])u(uo,b-p*.111,m+.819,x,.016,.322,.104,0,.408)}},!1)}function P1({kit:n,plaster:t,pot:e,bushes:i},s){let r=s*jt.rise,o=s===0?-1:1,a=n.paint(n.map("stone",[629,629,623,623])),c=n.paint(n.map("stone",[4,632,618,618])),{mahogany:h,bronze:u,steel:f,bulb:d,halo:l}=pi(n),p=new Re().makeShear(jt.rise,0,0,0,0,0),b=n.model(s,r,0,"",({box:m,curve:x,panel:_,add:y})=>{let v=zi(y);m(c,0,-6.186,4.48,7.44,12,6.002),m(t,0,-.169,4.48,7.467,.216,6.019),m(12016953,0,-.309,4.48,7.541,.082,6.083);for(let S of[-1,1]){for(let g of[1.611,3.486,5.361,7.246])m(t,S*3.721,-6.182,g,.387,12,.284);m(bn,S*3.863,-.389,4.474,.132,.099,6.052);for(let g=0;g<5;g++)_(a,S*3.741,-1.24,2.56+g*.961,.667,.667,S*En/2);m(3101015,0,-.057,4.411+2.218*S,6.674,.011,.038),m(11490612,0,-.057,4.411+2.312*S,6.861,.011,.104)}m(t,0,.057,7.309,7.46,.236,.294),m(t,0,.864,7.309,7.46,.131,.308);for(let S=-9;S<=9;S++){let g=S*.389;S%3===0?(m(t,g,.454,7.309,.186,.923,.198),m(uo,g,.956,7.309,.244,.057,.27),v(ki,g,.989,7.309,.064)):(m(bn,g,.489,7.309,.043,.717,.043),v(ki,g,.673,7.309,.066,.116,.066)),S!==9&&y(bn,new oe(.149,.021,6,14),g+.194,.437,7.309)}for(let S of[-1,1]){let g=S*2.928,T=g*jt.rise;for(let A of[-1.724,2.943]){let C=A>0?-.086:T-2.152,R=3.497+T;m(t,g,(R+C)/2,A,.391,R-C,.39),m(t,g,R-.344,A,.531,.253,.49),m(f,g,R-.237,A,.57,.131,.495),m(u,g,R-.445,A,.553,.062,.481),x(bn,.051,[[g,R-.528,A],[g-S*.238,R-.16,A],[g-S*.87,R+.011-S*.87*jt.rise,A]]),v(ki,g,R-.615,A,.241,.062,.223),_(a,g,1.407,A-Math.sign(A)*.202,.331,.331,A>0?En:0),_(n.paint(i[S>0?3:4],16777215,!0),g,R-.192,A-Math.sign(A)*.28,2.179,1.619,A>0?En:0)}m(f,g,3.535+T,.57,.272,.199,5.762),m(bn,S*3.616,.841,4.521,.054,.046,5.883);for(let A=0;A<=13;A++)m(bn,S*3.616,.404,1.628+A*.446,.042,.926,.036)}m(h,0,3.757,.622,7.467,.29,5.924).applyMatrix4(p),m(12142632,0,3.947,.622,7.638,.104,6.14).applyMatrix4(p);for(let S=-15;S<=15;S++){let g=new Qt(.105,.105,7.633,8).rotateZ(En/2).applyMatrix4(p);y([14972727,12535844,15099185,13522473][(S+15)%4],g,0,4.012,.618+S*.2)}for(let S of[-1.724,2.943])m(bn,0,3.548,S,7.209,.231,.166).applyMatrix4(p),m(ki,0,3.427,S,7.24,.061,.187).applyMatrix4(p);for(let S of[-1.531,1.531]){let g=3.461+S*jt.rise;m(bn,S,g-.149,-1.724,.052,.361,.044),y(u,new ii(.179,.136,8),S,g-.344,-1.724),v(d,S,g-.481,-1.724,.123,.131,.123),_(l,S,g-.481,-1.601,.57,.57)}let w=o*1.866,M=3.56+w*jt.rise;if(m(f,w,(M+2.23)/2,2.905,.102,M-2.23,.11),m(u,w,2.24,2.905,.172,.106,.15),s===0){for(let S=-5;S<=5;S++){let g=S*.639,T=2.473+.019*S*S;m(bn,g,T,4.111,.655,.024,.021,S*.059);let A=new ii(.271,.418,3).rotateZ(En).scale(1,1,.132);y([12073513,16692017,2533018][(S+5)%3],A,g,T-.201,4.111)}for(let S of[-3.481,3.481]){let g=3.731+jt.rise*S,T=2.973;m(bn,S,(g+T)/2,4.111,.044,Math.abs(g-T)+.073,.043),m(bn,S,g,3.802,.061,.097,.774),v(hr,S,T,4.111,.072)}}},!1);for(let m of b)m.castShadow=m.material===h||m.material===t;Dd(n,s+1.411*o,r+2.28,2.905,-o);for(let m of[-1,1])e(s+m*1.917,4.398,r-.061,m*o>0?2:s===0?1:0,s===0?1.727:1.493)}function r_({kit:n,pot:t,bushes:e,plaster:i}){let{map:s,paint:r,model:o}=n,a=r(s("shutters")),{mahogany:c,bronze:h}=pi(n),u=[12469799,14645051,14114091,11352872,15365434],f=r(s("stone",[4,632,618,618])),d=[a,r(s("bottega")),r(s("doorway"))];for(let l=0;l<5;l++){let p=.83+l*5.81,b=-5.328+l%2*.779,m=p*jt.rise-1.711;o(p,m,b,"",({box:x,panel:_,add:y})=>{let v=zi(y);x(f,0,-1.266,-1.913,5.791,12.314,3.826),_(d[l%3],0,2.422,.014,5.775,4.873),x(i,0,-.097,.373,5.788,.183,1.252),x(i,0,4.81,-1.739,5.859,.202,4.239),x(12932401,0,4.981,-1.81,5.979,.187,4.416);for(let w=-13;w<=13;w++)y(u[(w+13)%5],new Qt(.117,.117,4.538,8).rotateX(En/2),w*.217,5.068,-1.778),y(7418651,new Mn(.081,8,0,En),w*.217,5.068,.497);if(x(c,0,4.656,.311,5.892,.113,.133),x(bn,0,.747,.836,5.759,.067,.086),x(12684099,0,.796,.836,5.733,.036,.088),l===1||l===4){x(5322275,0,1.614,.045,.045,2.771,.076);for(let w of[-1,1])x(9913906,w*.862,1.387,.081,.088,2.838,.152),v(ki,w*.112,1.577,.118,.053);y(uo,new oe(.866,.063,5,32,En),0,2.633,.091)}for(let w of[-1,1])x(i,w*2.31,.013,.592,.212,.246,.552),x(bn,w*2.31,.438,.836,.084,.927,.092),v(ki,w*2.31,.959,.836,.066);for(let w=-7;w<=7;w++)x(bn,w*.391,.369,.836,.043,.746,.043);for(let w of[-1,1])x(i,2.798*w,2.414,.018,.241,4.88,.257),x(bn,2.846*w,.747,.42,.055,.052,.899),x(13142105,2.89*w,2.434,-1.876,.071,4.844,3.713);if(l===0||l===3)for(let w of[-1.867,0,1.867]){if(x(i,w,1.141,.111,1.082,.117,.219),w===0){let M=l===0?11871520:1532252;for(let S=-3;S<=3;S++){let g=S%2?M:uo;x(g,S*.287,3.341,.482,.288,.05,1.081,0,.187),x(g,S*.287,3.179,1.011,.288,.189,.051),y(g,new Qt(.142,.142,.054,14).rotateX(En/2),S*.287,3.103,1.011)}for(let S of[-1,1])x(bn,S*.894,2.978,.536,.049,.05,1.168,0,-.46)}for(let M of[-.394,.394])x(i,w+M,.977,.091,.112,.271,.143)}for(let w of[-2.693,-1.188,1.188,2.693])x(i,w,-.507,.469,.136,1.104,.213,0,.72);_(r(e[4],16777215,!0),1.68,4.171,.39,2.287,1.91)},!1);for(let x of[-1,1])t(p+x*1.648,b+.457,m,l%3,1.127)}for(let[l,p,b]of[[5.63,6.3,2.27],[9.841,7.24,2.56],[14.366,5.25,2.27],[19.219,6.01,2.61]]){let m=l*jt.rise-b;o(l,m,p,"",({box:x,add:_})=>{x(f,0,-5.526,0,4.839,10.86,3.583),x(i,0,-.082,0,4.977,.169,3.751);for(let y of[-1,1])x(13720626,0,.254,y*.986,5.081,.16,2.061,0,y*.24);_(14843979,new Qt(.123,.123,5.204,12).rotateZ(En/2),0,.511,0);for(let y of[-1,1])for(let v=-11;v<=11;v++){let w=new Qt(.113,.113,2.109,8).rotateX(En/2+.24*y);_(u[(v+11)%5],w,v*.217,.325,y*.986)}x(i,.97,.444,.783,.513,1.412,.423),x(11419685,.97,1.168,.783,.663,.139,.554)},!1)}o(da+5.618,da*jt.rise,0,"",({box:l,panel:p,add:b})=>{l(f,1.948,-2.889,0,3.898,13.844,7.74),l(i,1.813,3.972,0,4.641,.215,8.012),l(12145714,1.931,4.122,0,4.994,.157,8.247),p(a,-.01,2.058,0,7.651,3.869,-En/2);for(let m=-16;m<=16;m++){let x=new Qt(.133,.133,4.956,9).rotateZ(En/2);b(u[(m+16)%5],x,1.913,4.206,m*.247)}l(c,-.386,3.767,0,.337,.177,8.038),l(h,-.556,3.714,0,.024,.036,8.086);for(let m of[-2.437,0,2.437]){l(i,-.134,1.011,m,.302,.113,1.458);for(let x of[-1,1])l(uo,-.049,1.988,m+x*.734,.11,1.919,.126),l(12486729,-.115,1.998,m+x*.665,.041,1.914,.022);l(uo,-.067,2.941,m,.181,.146,1.748),l(12148025,-.112,3.047,m,.17,.065,1.659);for(let x of[-.458,.458])l(i,-.112,.857,m+x,.181,.207,.162)}for(let m of[-1,1])l(i,-.143,1.992,m*3.681,.337,4.13,.357),p(n.paint(e[m>0?5:4],16777215,!0),-.452,3.157,m*2.716,2.628,1.964,-En/2),l(i,-.296,.266,m*2.191,.811,.216,1.762)},!1)}function I1(n){let{renderer:t,bay:e,line:i,kit:s}=n,r=new Li,o=new cn(55,1672/941,.045,140),a=e.clone(),c=new bi(16772820,2.42);c.castShadow=!0,s.own(c.shadow),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-4.8,right:4.8,top:4,bottom:-4,near:.7,far:29}),c.shadow.bias=-41e-5,c.shadow.normalBias=.009;let h=i_(s);return r.add(a,c,c.target,new Fi(16775934,16764053,1.69),i,h),s_(n),P1(n,0),P1(n,da),r_(n),(u,f,d)=>{let l=Math.PI,p=.095,b=null,m=0,x=!1,_=0,y=w=>["q","e","a","d","arrowleft","arrowright","arrowup","arrowdown","w","s"].includes(w);u.onpointerdown=w=>{u.setPointerCapture(w.pointerId),b=[w.clientX,w.clientY]},u.onlostpointercapture=()=>{b=null},u.onpointermove=w=>{b&&(l+=(w.clientX-b[0])*4.22/u.clientWidth,p=we(p+(w.clientY-b[1])*1.42/u.clientHeight,-.38,.39),b=[w.clientX,w.clientY])};function v(w,M){let S=(R,N)=>Number(M.has(R))-Number(M.has(N));l+=w*1.62*(S("q","e")+S("a","d")+S("arrowleft","arrowright")),p=we(p+w*.61*(S("s","w")+S("arrowdown","arrowup")),-.38,.39),_+=w,x&&(m+=w);let g=we(m/8,0,1);if(g===1){d();return}let T=g*g*(3-2*g),A=da*(f?1-T:T),C=A*jt.rise;h.position.set(A,C,0),c.position.set(A+6.38,C+6.04,8.54),c.target.position.set(A,C,0),o.position.set(A,C+1.39,0),o.rotation.set(-p,l,0,"YXZ"),a.material.uniforms.dusk.value=0,a.material.uniforms.time.value=_,t.render(r,o)}return v(0,new Set),{key:y,get riding(){return x},ride(){x=!0},update:v,stop(){b=null}}}}var zc=new W;function Ki(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;zc.copy(t),zc[i]=0,zc.normalize();let h=.5*o/(o+a),u=1-zc.angleTo(n)/c;return Math.sign(zc[e])===1?u*h:a/(o+a)+h+h*(1-u)}var po=class n extends Pe{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new W,h=new W,u=new W(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,l=this.attributes.uv.array,p=f.length/6,b=new W,m=.5/o;for(let x=0,_=0;x<f.length;x+=3,_+=2)switch(c.fromArray(f,x),h.copy(c),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),f[x+0]=u.x*Math.sign(c.x)+h.x*r,f[x+1]=u.y*Math.sign(c.y)+h.y*r,f[x+2]=u.z*Math.sign(c.z)+h.z*r,d[x+0]=h.x,d[x+1]=h.y,d[x+2]=h.z,Math.floor(x/p)){case 0:b.set(1,0,0),l[_+0]=Ki(b,h,"z","y",r,i),l[_+1]=1-Ki(b,h,"y","z",r,e);break;case 1:b.set(-1,0,0),l[_+0]=1-Ki(b,h,"z","y",r,i),l[_+1]=1-Ki(b,h,"y","z",r,e);break;case 2:b.set(0,1,0),l[_+0]=1-Ki(b,h,"x","z",r,t),l[_+1]=Ki(b,h,"z","x",r,i);break;case 3:b.set(0,-1,0),l[_+0]=1-Ki(b,h,"x","z",r,t),l[_+1]=1-Ki(b,h,"z","x",r,i);break;case 4:b.set(0,0,1),l[_+0]=1-Ki(b,h,"x","y",r,t),l[_+1]=1-Ki(b,h,"y","x",r,e);break;case 5:b.set(0,0,-1),l[_+0]=Ki(b,h,"x","y",r,t),l[_+1]=1-Ki(b,h,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Nd=[["card","letter",0,2.04,"The last summer"],["concert","print",0,5.05,"Three Taps"],["proof","proof",14,2.04,"The two ports"],["stamp","fountain",14,5.05,"The singing lion"]],o_=["return","rosa","home","report","mirror","glass","message","supper","loggia"];function a_(n,t,e){let i=["chart","door","clocks","friend"].includes(t),s=o_.includes(t),r=["signal","roof"].includes(t);switch(n.area){case"home":return t==="loggia"?"cooking":s?["glass","mirror","supper"].includes(t)?"table":"rosa":"lane";case"wall":return e.path?r?"garden":n.cloth?"down":"linen":s?"terrace":r||t==="cloth"?n.crank===8?"slope":n.peek?"handle":"linen":"square";case"piazza":return ci(e)?n.spoon?"back":e.path==="moon"?"parcel":"up":e.path==="car"?t==="shade"||t==="ride"||i?e.lift?t==="shade"?"switch":"board":"ring":e.lift?"ring":"off":r&&n.gate?"gate":t==="secret"?"water":t==="proof"?"prints":t==="music"?"stairs":t==="shade"||t==="ride"?e.lift?"call":"climb":i?"train":"lane";case"band":return!n.concert&&Zi(n)?"lead":t==="music"?n.trio?"rig":"trio":"square";case"garden":return t==="signal"?"lens":t==="roof"?"bench":!s&&t!=="cloth"?"gate":"lane";case"shop":return t==="proof"?"press":"shopdoor";case"station":return t==="chart"?"chart":t==="clocks"?"stationClock":i?"passage":"car";case"night":return t==="clocks"?"stationClock":t==="friend"?"lina":"passage"}}function Ud(n,t){return t.id==="lead"?Math.hypot(Math.max(0,Oe[0]-n.x,n.x-Oe[1]),n.z-.33):t.road||t.id==="cat"?Math.hypot(t.x-n.x,t.z-n.z):Math.hypot(t.stand-n.x,t.near-n.z)}var Fd=.86;function L1(n,t,e=!1,i=null){let s=null,r=1/0,o=t.find(a=>a.primary);if(o&&(ci(n)||o.id==="off"))return o;for(let a of t){let c=Ud(n,a);if(!a.primary&&(i===a.id||e&&o))continue;let h=n.path?Fd:a.road?1.65:a.primary?1.86:1.23,u=c-(a.primary?.49:0);u<r&&c<=h&&(a.visible||c<.73||a.primary)&&(s=a,r=u)}return s}function D1(n,t,e,i){let s=[];function r(c,h,u,f,d=h,l=f+1.05,p="",b=0){let m=i.find(_=>_.id===c),x=!n.room&&["lane","square","terrace","stairs"].includes(c);s.push({id:c,x:h,y:u,z:f,stand:d,near:l,view:b,road:x,label:p||m?.label||c,go:m?.go})}let o=n.path;if(o==="car"){let c=jt.foot+jt.travel*n.lift;r("ring",c+2.14,ai(c+2.14)+1.61,.28,c+1.8,.28,n.lift?"Ride the shadow down":"Ring the hanging bell"),n.lift?(r("board",ha+1.45,ai(ha)+1.1,.28,ha,.28,"Board the funicular"),t.loggia&&!t.spoon&&r("switch",ms,ai(ms)+.12,.17,ms,.28,"Hold up the ticket")):r("off",c,ai(c)+.12,.28,c,.28,"Step off")}else if(ci(n)){let c=ci(n),h=c.night?"Bring back the sun":"Borrow the moon";r("back",c.from,c.bottom+.12,.18,c.from,.28,h),o!=="moon"?r("up",c.x,c.y+.12,.18,c.x,.28,o==="gold"&&co(t)?"Move the blue awning":h):t.spoon||r("parcel",ar-.69,c.y+.68,.62,ar,.28,"Open the parcel")}else if(o==="linen"){if(r("down",di,.23,.24,di,.28,"Climb down"),r("cat",15.23,Oi(15.23)+.64,.28,15.68,.28),!t.cloth)if(n.joined)r("linen",18.33,4.72,.35,17.77,.28,"Take the tablecloth");else{let{x:c,depth:h}=zr(t.line);r("linen",c+1.03,An-.17*h-.08,h,Pn-.79,.28,"Move the green awning")}t.trail&&r("garden",17.99,An+.36,.25,18.1,.28,"Step into the roof garden"),r("window",11.76,3.37,.12,13.1,.28)}else if(t.area==="home")r("lane",5.98,-.04,5.61,11.46,3.8,"Laundry Lane",0),t.supper&&r("echo",-1.8,.58,.07,-.81,1.42,"Play with Lina\u2019s shadow"),r("rosa",-2.49,.48,5.51,-1.94,4.24,"Talk to Rosa",Math.PI),r("table",-.55,-.47,5.81,.24,4.65,"",Math.PI),e==="signal"&&r("sea",2.38,-.02,7.92,2.41,6.48,"Look for the flashes",Math.PI),r("cooking",-5.07,-.18,4,-3.79,3.54,e==="loggia"?"Enter the Lemon Loggia":"The kitchen",Math.PI/2);else if(t.area==="wall"){r("terrace",7.26,.27,4,2.33,3.91,"Rosa\u2019s terrace",Math.PI),r("square",22.26,1.28,4,25.05,3.45,"The piazza"),t.cloth||(t.crank!==8&&r("handle",16.71,.99,.32,16.2,1.43),r("linen",18.33,4.64,.38,15.24,3.35,"The good tablecloth"));let c=Pc(t.crank);r("slope",c.x,c.y+.24,.21,di,.87,t.crank===8?t.walkedShadow?"Climb the shadow":"Try one foot":"The edge of the shade"),t.trail&&r("garden",17.95,5.28,.24,di,.87,"The roof garden"),r("market",21,1.06,.66,20.46,1.88)}else if(t.area==="piazza")r("lane",21.66,1.27,4,19.45,3.86,"Laundry Lane"),r("stairs",43.32,1.59,4,46.93,3.65,t.concert?"The bandstand":"The footbridge"),r("gate",22.48,1.56,.24,22.48,1.54),r("water",24.26,1.56,.42,24.09,1.89),r("cafe",23.73,1.81,6.11,24.55,4.52,"The caf\xE9",Math.PI),r("prints",26.57,1.42,.2,26.58,1.16),r("poster",27.92,1.31,.29,27.85,1.19),t.mirrors===4&&(r("call",29.48,1.76,.37,29.42,1.33,n.lift?"Call the carriage":"Send the carriage up"),n.lift||r("climb",jt.foot+.19,.18,.23,jt.foot,.85,"Step onto the shadow")),r("train",35.93+5*n.lift,3.55+1.6*n.lift,1.65,32.39,3.61,t.visits.includes("station")?"Board the funicular":"The funicular");else if(t.area==="band")r("square",43.06,1.58,4,39.92,3.95,"The piazza"),!t.concert&&Zi(t)?r("lead",50.35,1.76,.22,57.32,1.04,"Lead the band across"):t.concert?i.some(c=>c.id==="encore")&&r("encore",59.53,3.63,1.53,57.94,3.46):(r("trio",47.21,3.48,.52,46.71,1.7),r("rig",48.61,2.34,.81,48.46,1.35),r("gap",51.99,1.11,.1,48.66,1.25));else if(t.area==="garden")r("lane",18,An+.16,-.52,18,-1.09,"Climb down to the line",Math.PI),r("rooflight",11.19,An+.91,-4.63,11.46,-3.27,"Look through the skylight"),r("bench",13.51,An+.5,-4.81,13.39,-3.48),r("swing",14.96,An+1.37,-5.75,15.27,-4.05),r("lens",18.33,An+1.56,-5.11,17.89,-3.91),r("gate",20.55,An+1.67,-5.35,20.55,-3.74);else if(t.area==="shop"){r("shopdoor",1.03,1.68,.21,1.39,1.36),r("rack",3.76,1.52,.89,3.94,2.15),r("press",7,1.49,1.29,6.59,2.59),r("ink",10.15,1.52,1.02,9.82,2.23),r("radio",11.63,1.57,1.04,11.49,2.25);for(let[c,h,u,f,d]of Nd)t[h]&&r("gallery-"+c,u?13.915:.085,2.34,f,u?12.12:1.88,f,d,u?-Math.PI/2:Math.PI/2)}else{let c=t.area==="night",h=c?2:12;r("passage",h,1.4,.12,h,1.26),r("stationClock",h+(c?.72:-.72),3.24,.35,h,2.36),r("chart",7,1.02,.97,6.76,2.44),r("bell",c?9.65:4.32,1.9,.59,c?9.26:4.43,c?1.87:1.51),c?(r("lina",10.72,1.67,2.16,9.92,2.97,t.met?"Talk to Lina":"The girl in the straw hat"),r("nightcar",12.49,1.56,.27,12.41,1.6)):r("car",2.11,1.66,.29,2.06,1.51)}let a=a_(t,e,n);for(let c of s)c.primary=c.id===a&&(e!=="free"||!!n.path);return s}var tn=Math.PI,mo=7748126,fn=3746855,un=13073955,ji=16761692,Qi=16772553;function U1({kit:n,ground:t,wall:e,repeat:i,mural:s,flat:r}){let{model:o,map:a,paint:c,contact:h}=n,u=c(a("workshop",[298,323,365,18])),f=c(a("workshop",[996,37,222,17])),d=[[1007,72,89,137],[1124,74,83,133],[1236,75,73,131]].map(z=>c(a("workshop",z))),l=[[353138,[1056,833,105,116]],[12590096,[1198,842,109,109]],[15833107,[1349,839,92,112]],[Qi,[880,807,123,144]]].map(([z,k])=>[z,c(a("workshop",k))]),p=c(a("atelier",[1545,608,166,24])),b=c(a("atelier",[518,536,304,183])),m=c(a("workshop",[377,311,192,30])),x=c(a("workshop",[249,354,146,39])),_=c(a("workshop",[235,46,211,137])),y=c(i(a("workshop",[446,454,66,31]),3,1.48)),v=c(i(a("workshop",[566,462,70,33]),2,1)),w=c(a("workshop",[151,323,44,100])),M=c(a("workshop",[591,257,161,39])),S={timber:u,walnut:f,prints:d,pots:l,paper:p,drawer:b,table:m,panel:x,screen:_,wicker:y,tin:v,towel:w,mark:M};t(-7,21,-7,14,0);let g=a("shop",[492,96,48,69]),T=e(-7,21,0,5.58,0,g).material.map;T.wrapS=T.wrapT=Sn,T.repeat.set(15,3.4);let A=i(g,11,3);A.wrapS=A.wrapT=Sn;for(let z of[0,14])s(A,z,0,3.5,21,5.58,z?-tn/2:tn/2);s(a("atelier"),7,0,7,14,5.58,tn);let C=i(a("atelier",[0,0,418,793]),2.38,1);C.wrapS=Sn;for(let z of[-3.5,17.5])s(C,z,0,7,7,5.58,tn);s(a("shop",[1292,0,380,389]),12.15,1.712,.019,3.72,3.868),N1(n,!0),N1(n,!1);let R=c(a("shop",[145,330,48,114]));o(1.2,0,.11,"shopdoor",({add:z,box:k,bead:Z,panel:ht})=>{ht(r(a("shop",[0,0,267,753])),-.015,2.135,-.091,2.37,4.27),k(mo,0,.05,.055,2.3,.1,.32),k(u,0,.107,.064,2.33,.048,.35),k(R,.399,1.437,-.028,.723,2.68,.121),k(f,.79,1.601,.044,.063,3.098,.158),k(f,.043,1.426,.061,.041,2.708,.067),z(un,new oe(.119,.029,8,24),.49,1.389,.189),Z(ji,.49,1.509,.122,.064,.078,.11);for(let vt of[.56,2.317]){k(fn,.4,vt,.055,.72,.079,.048);for(let ot of[.109,.337,.64])Z(un,ot,vt,.084,.019)}},!1),c_(n,S,r(null,{color:16770987}));let N=Nd.map(([z,k,Z,ht])=>{let vt=a(z),ot=vt.image.width/vt.image.height,Et=Math.min(2.43,2.14*ot),rt=Et/ot,gt=o(Z,2.34,ht,"gallery-"+z,({box:K,panel:X})=>{K(f,.053,0,0,.105,rt+.34,Et+.34),K(un,.097,0,0,.035,rt+.273,Et+.273),K(Qi,.11,0,0,.027,rt+.24,Et+.24),X(r(vt),.129,0,0,Et,rt,tn/2)},!1);if(Z)for(let K of gt)K.rotation.y=tn;return{frame:gt,found:k}});for(let z of[2.516,13.153])h(z,.528,1.15,.762,0);for(let z of[3.106,4.494,5.699,8.301])h(z,z<5?1.016:1.382,.413,.26,0);h(3.8,.68,2.4,1.43,0),o(3.8,0,.62,"rack",z=>f_(z,S)),h(7,.997,3.83,1.852,0),o(7,0,.931,"press",z=>u_(z,S)),h(11.09,.71,4.15,2.13,0),o(11.09,0,.62,"",z=>l_(z,S)),h(10.14,.718,1.68,.69,1.12),o(10.14,1.12,.718,"ink",z=>{for(let k=0;k<3;k++)vf(z,l[k],(k-1)*.285+.153,0,.089,1);Bd(z,l[3],-.461,0,-.041,1.04)});let B=c(a("workshop",[309,627,192,43])),F=c(a("workshop",[153,684,419,227]));return h(11.69,.738,1.76,.772,1.12),o(11.69,1.12,.738,"radio",z=>h_(z,B,F)),z=>{for(let{frame:k,found:Z}of N)for(let ht of k)ht.visible=!!z[Z]}}function N1({part:n,own:t},e){let i=document.createElement("canvas"),s=e?7:5.58;i.width=1120,i.height=Math.round(s*80);let r=i.getContext("2d");r.scale(80,80);let o=r.createLinearGradient(0,0,0,s);o.addColorStop(0,e?"#1e1234a2":"#1e162599"),o.addColorStop(.387,e?"#281e394b":"#21182e12"),o.addColorStop(.723,"#2a1c320a"),o.addColorStop(1,e?"#1e123481":"#22132998"),r.fillStyle=o,r.fillRect(0,0,14,s);function a(d,l,p,b,m,x,_,y){r.save(),r.filter="blur(2px)",r.transform(1,b,p,1,d,l);let v=r.createLinearGradient(0,0,m*_,0);v.addColorStop(0,"#ffc35b09"),v.addColorStop(.28,"#ffbb3964"),v.addColorStop(1,"#ffca659f"),r.fillStyle=v;for(let w=0;w<_;w++)for(let M=0;M<y;M++)r.fillRect(w*m,M*x,m-.069,x-.078);r.restore()}if(e)a(8.636,1.496,-1.147,-.084,.736,.39,5,4),a(.288,.213,1.037,-.077,.914,.644,1,3);else{a(7.747,3.95,.012,-.876,.683,.447,4,3);let d=r.createRadialGradient(2.683,2.383,.06,2.683,2.383,1.484);d.addColorStop(0,"#ffc848b5"),d.addColorStop(1,"#f3a03f00"),r.fillStyle=d,r.fillRect(1.219,.895,2.968,2.968)}let c=t(new Nn(i));c.colorSpace=nn;let h=t(new Se({map:c,transparent:!0,depthWrite:!1})),u=new ne(14,s);e&&u.rotateX(-tn/2);let f=n(u,h,7,e?.009:s/2,e?3.5:.007,1,1);f.userData.figure=e}function c_({model:n,map:t,paint:e,sprigs:i},{walnut:s,drawer:r,pots:o},a){let c=[[952,274,91,105],[1054,257,82,105],[1145,291,60,80]].map(m=>e(t("shop",m))),h=e(t("lemon",[1190,306,191,154])),u=e(i[2],16777215,!0),f=e(i[1],16777215,!0),d=e(i[3],16777215,!0),l=e(t("lemon",[699,367,133,117])),p=e(t("shop",[689,279,51,51])),b=e(t("stone",[778,98,382,462]));n(0,0,0,"",({box:m,add:x,panel:_,turn:y,bead:v,curve:w})=>{for(let M of[2.423,13.19]){let S=M>5?1:-1;kc(y,l,[[.172,0],[.197,.046],[.299,.368],[.281,.519],[.133,.621],[.152,.697],[.097,.697],[.08,.633]],M,0,.528);for(let g of[-1,1])x(un,new oe(.084,.014,6,14),M+g*.226,.569,.532);for(let g of[-.84,.184,1.426])_(S>0?u:d,M+Math.sin(g)*.064,.939,.569,.877,.862,g)}for(let M=0;M<10;M++)m(b,2.314,.154+M*.311,.072,.248,.305,.146);for(let[M,S,g]of[[.087,.172,.125],[.206,.063,.141],[4.426,.118,.188]])for(let T=0;T<7;T++)m(s,3.257+1.652*T,M,.038,1.652,S,g);m(un,5.736,2.694,.055,.648,.656,.11),m(Qi,5.736,2.694,.109,.583,.598,.033),_(p,5.736,2.694,.13,.526,.526),m(fn,2.709,3.331,.063,.104,.629,.124),w(fn,.027,[[2.709,3.321,.103],[2.709,3.639,.399],[2.709,3.675,.561],[2.709,3.559,.583]]),x(un,new oe(.06,.013,6,12),2.709,3.518,.582),y(fn,[[.016,0],[.083,.1],[.137,.114],[.124,.147]],2.709,2.808,.582),y(a,[[.102,.138],[.147,.459],[.094,.476]],2.709,2.808,.582),y(fn,[[.194,.445],[.201,.486],[.079,.56],[.026,.651]],2.709,2.808,.582);for(let M=0;M<5;M++){let S=M*2*tn/5,g=Math.sin(S),T=Math.cos(S);w(fn,.016,[[2.709+.107*g,2.938,.582+.107*T],[2.709+.154*g,3.263,.582+.154*T]],2)}for(let M of[1,4,7,10,13])m(s,M,4.842,3.5,.224,.314,7);for(let[M,S]of c.entries()){let g=7.36+M*1.02;m(s,g,2.47,.051,.91,.826,.099),m(Qi,g,2.47,.097,.811,.74,.038),_(S,g,2.47,.12,.722,.66);for(let T of[-.36,.36])v(ji,g+T,2.817,.127,.026)}for(let[M,S,g]of[[5.447,3.545,3.95],[8.942,3.212,2.54]]){m(s,M,S,.225,g,.102,.449);for(let T of[-1,1]){let A=M+T*(g/2-.243);m(fn,A,S-.2,.055,.058,.41,.087),m(fn,A,S-.205,.206,.041,.489,.046,0,.81)}}for(let[M,S,g,T]of[[4.052,.689,.223,12077346],[5.141,.708,.284,h],[5.901,.486,.293,h],[6.671,.895,.3,15700759]])if(y(T,[[.63,0],[1,.371],[.92,.702],[.48,.857],[.522,.927],[.66,.987],[.48,1],[.41,.917]].map(([A,C])=>[g*A,S*C]),M,3.596,.255),M===4.052){for(let A of[-.77,.17,1.1])_(u,M,4.439,.255,.98,.471,A);_(f,M+.04,3.74,.517,1.121,1.045,.07)}else for(let A of[-1,1])x(un,new oe(.097,.016,6,16),M+A*g*.91,3.59+.723*S,.231);for(let M=0;M<3;M++)vf({add:x,turn:y},o[M],8.212+M*.429,3.263,.221,1.26);Bd({add:x,turn:y},o[3],9.611,3.263,.23,1.088);for(let M of[10.361,11.487,13.24,13.944])m(s,M,3.61,.104,.097,3.832,.141);m(s,12.114,1.705,.155,3.72,.133,.313);for(let M of[2.427,3.489,4.551])for(let[S,g]of[[10.935,1.157],[13.592,.713]])m(un,S,M,.089,g,.051,.075);kc(y,l,[[.128,0],[.169,.024],[.214,.284],[.228,.31],[.227,.348],[.158,.348],[.142,.308]],10.792,1.771,.214);for(let M of[-.926,.018,1.186])_(u,10.781,2.349,.211,.778,.722,M);_(f,13.639,4.653,.214,1.237,1.403,.115),_(f,13.944,4.173,.536,.927,.892,-1.331),y(un,[[.21,0],[.21,.043],[.136,.061],[.042,.115],[.027,.142]],12.445,1.117,.503),w(un,.023,[[12.445,1.251,.503],[12.498,1.925,.421],[12.354,2.218,.514],[12.064,2.178,.679]]),y(un,[[.228,0],[.228,.037],[.164,.151],[.069,.229],[.044,.254],[0,.254]],12.064,1.947,.679),v(a,12.064,1.949,.679,.167,.061,.167);for(let[M,S]of[[.229,1.964],[.069,2.181],[.137,1.182]])x(ji,new oe(M,.01,5,24).rotateX(tn/2),S<1.5?12.445:12.064,S,S<1.5?.503:.679);w(fn,.009,[[12.445,1.13,.503],[12.639,1.135,.286],[12.714,1.099,.147],[12.754,.953,.139],[12.798,.607,.324],[12.736,.357,.103],[12.736,.324,.032]]);for(let M of[0,14]){let S=M?-1:1;m(mo,M+S*.115,.518,3.5,.208,1.03,7),m(s,M+S*.176,1.035,3.5,.36,.094,7);for(let g=0;g<5;g++)_(r,M+S*.224,.521,.7+g*1.4,1.364,.911,S*tn/2);for(let g of[.39,3.53,6.625])m(s,M+S*.068,2.933,g,.134,3.755,.123);m(s,M+S*.079,3.819,3.511,.152,.082,6.246)}for(let M of[.33,3.325,10.675,13.661])m(s,M,2.454,6.917,.099,3.99,.145);for(let M of[1.824,12.176])for(let S of[.538,1.612,2.289,3.559,4.361])m(s,M,S,6.915,2.989,.082,.158);m(mo,7,.967,6.943,6.943,1.912,.112),m(s,7,1.927,6.915,7.112,.123,.17);for(let M of[4.722,7,9.278]){_(r,M,1.011,6.88,2.224,1.658,tn);for(let S=0;S<5;S++)v(un,M,.359+.328*S,6.869,.138,.052,.046)}m(un,7,5.19,6.827,7.176,.055,.068);for(let M of[3.381,10.619])v(ji,M,5.19,6.827,.094)},!1)}function kc(n,t,e,i,s,r){let o=n(t,e,i,s,r),a=Math.max(...e.map(([,f])=>f)),c=e[0][1],{position:h,uv:u}=o.attributes;for(let f=0;f<u.count;f++)u.setY(f,(h.getY(f)-s-c)/(a-c))}function vf({turn:n,add:t},[e,i],s,r,o,a){kc(n,i,[[.099,0],[.129,.019],[.132,.287],[.088,.322],[.091,.397],[.114,.413],[.109,.425],[.089,.419],[.083,.373]].map(([c,h])=>[c*a,h*a]),s,r,o);for(let c of[.046,.362,.391])t(e,new oe((c<.1?.128:.105)*a,.012*a,6,18).rotateX(tn/2),s,r+c*a,o);if(t(e,new Qt(.089*a,.085*a,.016,18),s,r+.375*a,o),e!==Qi){for(let c of[-.053,.079])t(16768921,new Qt(.003,.008,.109*a,5),s+c*a,r+.167*a,o+Math.sqrt(.133**2-c**2)*a);t(ji,new oe(.098*a,.006*a,6,16).rotateX(tn/2),s,r+.373*a,o),t(16772521,new Ge(.017*a,6,4),s+.064*a,r+.303*a,o+.103*a),t(16768652,new oe(.101*a,.004*a,5,18).rotateX(tn/2),s,r+.412*a,o)}}function Bd(n,t,e,i,s,r){vf(n,t,e,i,s,r);for(let o=-2;o<=2;o++){let c=function(h,u,f,d,l){n.add(h,new Qt(f*r,d*r,l*r,8).translate(0,u*r,0).rotateZ(a),e,i+.324*r,s+o*.02)},a=o*.193;c(o%2?mo:fn,.181,.017,.012,.356),c(un,.36,.022,.017,.081),c(o%2?7681562:3351335,.458,o%2?.034:.004,.022,.121)}}function l_({box:n,panel:t,bead:e},{table:i,drawer:s}){n(mo,0,.536,0,3.18,1.06,1.24),n(i,0,1.061,0,3.29,.118,1.29);for(let r=0;r<3;r++){let o=(r-1)*1.054;t(s,o,.539,.627,1.027,.952);for(let a=0;a<5;a++)e(un,o,.16+.191*a,.64,.072,.029,.032)}for(let r of[-1,1])t(s,1.597*r,.54,0,1.167,.943,r*tn/2)}function h_({box:n,add:t,panel:e,bead:i},s,r){for(let o of[-.425,.425]){for(let a of[-.157,.157])n(fn,o,.057,a,.153,.114,.094);t(un,new Qt(.079,.083,.052,18).rotateX(tn/2),o*.813,.211,.261),i(ji,o*.813,.211,.291,.061,.061,.023)}t(s,new po(1.16,.698,.49,3,.107),0,.417,0),t(5450009,new po(1.035,.575,.065,2,.041),0,.421,.219),e(r,0,.421,.254,.983,.539);for(let o=0;o<4;o++)n(un,0,.14+.04*o,.269,.397,.017,.017);for(let o=0;o<5;o++)n(fn,0,.324+.054*o,-.243,.67,.024,.019)}function f_({box:n,panel:t,add:e,bead:i},{timber:s,walnut:r,prints:o}){for(let a of[-.694,.694]){for(let c of[-.395,.395]){let h=c<0?2.529:1.461;n(r,a,(h+.132)/2,c,.072,h-.132,.073),n(un,a,.196,c,.094,.111,.105),e(fn,new Qt(.081,.081,.069,14).rotateX(tn/2),a,.083,c),i(un,a,.084,c+.037,.042,.042,.017)}n(r,a,.27,0,.072,.07,.85)}n(r,0,2.45,-.396,1.451,.083,.084),n(s,0,.156,0,1.382,.054,.781);for(let a of[-.443,0,.443]){let c=a<0?28276:a?15047972:11803669;e(8680043,new Qt(.161,.135,.241,16),a,.302,.09),e(c,new Qt(.164,.155,.045,16),a,.389,.09),e(c,new Qt(.139,.139,.009,16),a,.425,.09),e(fn,new oe(.156,.01,5,16).rotateX(tn/2),a,.422,.09);for(let h of[-1,1])i(c,a+.046*h,.342,.235,.021,.061,.009)}for(let a=0;a<3;a++){let c=(a-1)*.448;n(Qi,c,1.964,-.327,.412,.833,.019),t(o[a],c,1.968,-.314,.361,.735),n(un,c,2.397,-.293,.055,.178,.044),i(fn,c,2.428,-.267,.013)}for(let a=0;a<4;a++){let c=.467+a*.268;for(let h of[-.658,.658])n(r,h,c,0,.073,.059,.802);for(let h of[-.387,.387])n(s,0,c,h,1.326,.072,.083);for(let h=-2;h<=2;h++)n(r,.252*h,c,0,.078,.043,.724);for(let h of[-.689,.689])i(ji,h,c,.435,.021);n(Qi,0,c+.046,0,1.189,.018,.722),e(o[(a+2)%3],new ne(.613,1.101).rotateZ(tn/2).rotateX(-tn/2),0,c+.058,0)}}function u_(n,{timber:t,walnut:e,screen:i,pots:s,paper:r,table:o,panel:a,wicker:c,tin:h,towel:u,mark:f}){let{box:d,add:l,bead:p,turn:b}=n;for(let M of[-1.301,1.301]){for(let S of[-.449,.449])d(e,M,.476,S,.127,.953,.146);d(e,M,.184,0,.102,.106,.957)}d(e,0,.179,0,2.591,.081,.941),d(o,0,.987,0,2.807,.108,1.113),d(mo,0,.834,0,2.496,.206,.931);for(let M of[-.613,.613])d(a,M,.838,.458,1.187,.18,.057),p(un,M,.829,.51,.085,.042,.039);for(let[M,S,g]of[[-.776,.219,7],[.975,1.041,3]]){for(let T=0;T<g;T++)l(r,new Pe(.551,.054,.466).rotateY(Math.sin(T*7.91)*.042),M,S+.028+T*.054,.142);d(Qi,M,S+.054*g,.142,.553,.012,.462)}d(t,-.776,.281,.392,.624,.127,.058),d(fn,-.776,.286,.422,.166,.038,.014);let m=new ne(.53,.432);for(let[M,[S,g]]of[[12,12],[100,8],[46,29],[139,24]].entries())m.attributes.uv.setXY(M,S/161,1-g/39);l(f,m.rotateX(-tn/2),.975,1.216,.142),kc(b,c,[[.216,.22],[.264,.568],[.265,.613],[.222,.598],[.183,.301],[0,.301]],0,0,.107);for(let[M,S]of[[.22,.237],[.258,.546],[.268,.589]])l(12350249,new oe(M,.013,6,24).rotateX(tn/2),0,S,.107);for(let M of[-1,1])l(11760429,new oe(.077,.018,6,16).rotateY(tn/2),M*.246,.613,.107);kc(b,h,[[.168,.217],[.205,.436],[.216,.458],[.202,.476],[.19,.45]],.782,0,.115);for(let[M,S]of[[.181,.239],[.213,.455]])l(fn,new oe(M,.01,6,24).rotateX(tn/2),.782,S,.115);for(let M=-1;M<=1;M++){let S=.788+.119*M;l(Qi,new Qt(.054,.054,.43,12).rotateZ(-.198*M),S,.471,.128),l(mo,new Qt(.039,.039,.013,12).rotateZ(-.198*M),S+.042*M,.686,.128)}Bd(n,s[3],-1.126,1.041,-.229,.795);for(let M=0;M<3;M++)vf(n,s[M],.762+M*.212,1.041,-.232,.736);let x=-.288;d(fn,-.197,1.094,.021,1.386,.109,.823),d(t,-.197,1.183,.04,1.271,.093,.812),d(Qi,-.197,1.237,.04,1.175,.015,.697);for(let M of[-1,1]){let S=-.197+M*.596;d(un,S,1.185,.417,.073,.129,.079),p(fn,S,1.19,.459,.016);for(let g=0;g<3;g++)p(ji,S-M*(.073+.146*g),1.172,.45,.014)}for(let M of[-.891,.496])d(fn,M,1.177,x,.108,.275,.293),l(un,new Qt(.087,.087,.171,16).rotateZ(tn/2),M,1.33,x),p(ji,M,1.33,x+.076,.039);l(fn,new Qt(.056,.056,1.421,14).rotateZ(tn/2),-.197,1.328,x);let _=.54;function y(M,S,g,T,A,C,R){l(M,new Pe(A,C,R).translate(S,g,T).rotateX(_),-.197,1.328,x)}for(let M of[-.593,.593])y(t,M,.539,0,.089,1.056,.109);for(let M of[.062,1.037])y(t,0,M,0,1.209,.089,.109);y(fn,0,.546,0,1.133,.924,.036);for(let M of[-1,1]){let S=new ne(1.109,.886),g=S.attributes.uv;for(let T=0;T<g.count;T++){let A=g.getY(T);g.setXY(T,.444-.372*A+.503*g.getX(T),.093+.813*A)}l(i,S.rotateY(M<0?tn:0).translate(0,.546,.022*M).rotateX(_),-.197,1.328,x)}for(let M of[-.569,.569]){for(let S of[.066,1.034])y(un,M,S,.061,.116,.108,.023),y(fn,M,S,.075,.027,.027,.014);for(let S of[.233,.468,.702,.864])y(ji,M+.029*Math.sign(M),S,.057,.018,.018,.011)}l(fn,new Qt(.026,.037,.695,12).rotateZ(-.61),.724,1.589,x);for(let[M,S,g]of[[.541,1.324,.082],[.72,1.591,.046]])l(un,new Qt(g,g,.116,16).rotateX(tn/2),M,S,x),p(fn,M,S,x+.056,g*.653,g*.653,.033),p(ji,M,S,x+.084,g*.313,g*.313,.016);p(9185303,.921,1.874,x,.074),d(ji,-.54,1.093,.5,.489,.128,.086,0,-.46),d(12857112,-.54,1.026,.547,.494,.048,.052),d(Qi,-1.101,1.05,.283,.298,.023,.566);let v=new ne(.328,.514,12,8),w=v.attributes.position;for(let M=0;M<w.count;M++){let S=w.getX(M),g=w.getY(M);w.setZ(M,.041*Math.sin(42*S+g*2)),w.setY(M,g+(.257-g)*S*.437)}v.computeVertexNormals(),l(u,v,-1.101,.801,.592);for(let M=-5;M<=5;M++){let S=.028*M;n.curve(Qi,.004,[[-1.101+S,.56+.216*S,.592+.041*Math.sin(42*S-.509)],[-1.106+S,.504+.216*S,.605+.044*Math.sin(42*S-.583)]],2)}}var Gc=1460036,F1=2519397,ts=14060332,B1=16765810,O1=16768410,Od=Math.PI;function z1({model:n,map:t,paint:e,sprigs:i},s,r,o,a,c,h=!1){let u=c/2,f=e(t("stone",[675,27,355,526])),d=e(i[1],16777215,!0),l=e(t("stone",[632,632,620,620])),p=u+.147;n(s,r,o,a,({box:y,turn:v,bead:w,add:M,panel:S,curve:g})=>{if(!h){y(3222578,0,1.29,-.192,c+.17,2.58,.07);for(let T=0;T<6;T++)y(8873290,0,T*.13+.056,-.04-T*.018,c,.12,.124);for(let T=0;T<=12;T++)y(13800787,0,2.57+T*.011,-.073,c+.73-T*.048,.016,.47-T*.009)}for(let T of[-1,1]){let A=T*p;for(let C=0;C<7;C++)y(f,A,.15+C*.3,0,.29,.299,.31);for(let[C,R,N]of[[.09,.375,.18],[.21,.345,.053],[2.04,.331,.058],[2.102,.39,.08],[2.18,.438,.077],[2.25,.33,.072]])y(f,A,C,0,R,N,R),y(O1,A,C+N*.45,0,R+.009,.014,R+.009);h||y(f,A,2.42,0,.324,.296,.35),h&&(v(ts,[[.106,0],[.109,.031],[.072,.05],[.049,.107]],A,2.281,0),w(ts,A,2.45,0,.097)),y(O1,A,1.31,.152,.239,.239,.033),S(l,A,1.31,.17,.216,.216);for(let C of[.4,1.6])y(Gc,A-T*.095,C,.038,.162,.091,.113),w(ts,T*u,C,.018,.052,.083,.052);g(6370840,.022,[[A+T*.09,.093,.125],[A+T*.19,.94,.184],[A+T*.211,1.46,.146],[A,1.986,.206],[A-T*.376,2.195,.178]]),g(7438381,.012,[[A+T*.101,.482,.177],[A+T*.232,.917,.124],[A+T*.146,1.491,-.196],[A+T*.147,2.194,-.224]]);for(let[C,R,N,B,F,z]of[[.154,.659,.207,.473,.37,-.62],[.178,.967,.184,.552,-.12,.696],[.174,1.318,.036,.624,1.475,-.3],[.185,1.536,.199,.678,.368,-.39],[.181,1.883,.073,.846,1.372,.44],[-.074,1.971,.227,.874,-.216,-.335],[-.297,2.146,.086,.727,-.997,-.46],[.133,1.975,-.166,.946,2.887,-.142],[.118,1.317,-.164,.704,Od,.58]]){let k=new ne(B,B,8,6),Z=k.attributes.position;for(let ht=0;ht<Z.count;ht++){let vt=Z.getX(ht)/B,ot=Z.getY(ht)/B;Z.setZ(ht,B*(.139-.512*vt*vt-.38*ot*ot+.053*Math.sin(ot*9+vt*6)))}k.computeVertexNormals(),M(d,k.rotateZ(T*z).rotateY(T*F),A+T*C,R,N)}}});let b=[-1,1].map(y=>n(s+y*u,r,o,a,({box:v,curve:w,bead:M})=>{let S=T=>-y*u*T,g=T=>1.67+.465*(1-Math.cos(T*Od))/2;for(let T of[0,.961]){let A=g(T);v(Gc,S(T),A/2+.03,0,.052,A-.036,.073),v(ts,S(T),A/2+.022,.038,.009,A-.04,.012),T&&M(ts,S(T),A+.07,0,.036,.096,.036)}for(let T of[.123,.51])v(Gc,S(.5),T,0,u,.049,.07);for(let T of[0,.155])w(F1,.026,Array.from({length:11},(A,C)=>[S(C/10),g(C/10)-T,0]));for(let T of[.24,.48,.72]){let A=g(T)-.15;v(Gc,S(T),(.52+A)/2,0,.026,A-.52,.034);for(let C of[.55,.88+T*.13,A-.043])M(ts,S(T),C,0,.034,.054,.037),M(B1,S(T),C+.053,0,.023)}for(let[T,A,C]of[[.01,.31,1],[.946,.31,-1],[.446,1.33,-1],[.5,1.41,1],[.952,2.32,-1]]){let R=[];for(let N=0;N<24;N++){let B=N*.33,F=.204-.0076*N;R.push([S(T+C*(.226-F*1.1*Math.cos(B))),A+F*Math.sin(B),.003])}w(Gc,.017,R,23),M(ts,...R.at(-1),.029)}for(let T of[.18,.4,.62,.816]){let A=g(T)-.076;M(ts,S(T),A,0,.037,.069,.035)}for(let T of[.238,.719]){let A=T<.4?1:-1;w(F1,.014,[[S(T),.76,.007],[S(T+A*.124),.612,.007],[S(T+A*.235),.812,.007],[S(T+A*.106),.979,.007],[S(T),.951,.007]]),M(ts,S(T+A*.104),.617,.019,.027)}M(ts,S(.89),1.172,.071,.048),v(ts,S(.89),1.172,.03,.078,.177,.044)})),m=n(s,r+1.27,o+.068,a,({box:y,bead:v})=>{y(ts,0,0,0,.297,.032,.029),v(B1,-.101,.028,.022,.024,.043,.026)}),x,_;return(y,v)=>{_!==y&&(x=_===void 0||!v?v-1:v,_=y);let w=y?Math.min(1,Math.max(0,(v-x)*1.44)):0,M=(1-Math.cos(Od*Math.max(0,(w-.25)/.75)))*.773,S=h?M:-M;for(let[g,T]of b.entries())for(let A of T)A.rotation.y=g?-S:S;for(let g of m)g.position.x=s-u+(u-.19*Math.min(1,w*4))*Math.cos(S)+.068*Math.sin(S),g.position.z=o+.068*Math.cos(S)-(u-.19*Math.min(1,w*4))*Math.sin(S),g.rotation.y=S}}var{PI:Zn,sin:_s,cos:ks}=Math,Mf=24.28,k1=26.55,fr=16037183,bf=2373177,zd=2382676,Vc=12615750,G1=16768921;function Sf(n,t,e,i,s){let r=new mn;r.absarc(0,0,t,e,i,!1),n?r.absarc(0,0,n,i,e,!0):r.lineTo(0,0),r.closePath();let o=new Un(r,{depth:s,curveSegments:i-e<1?3:24,bevelThickness:.006,bevelSize:.006,bevelSegments:1}),{position:a,uv:c}=o.attributes;for(let h=0;h<a.count;h++)c.setXY(h,.5+.32*a.getX(h)+.56*a.getZ(h),.09+.64*a.getY(h)+.16*a.getZ(h));return o}function Tf({add:n,box:t,curve:e},i,s,r,o){let c=s+.111,h=s+.222;for(let u of[-1,1]){let f=c*u,d=(r-.37)/5;t(Vc,f,r/2,o/2-.102,.222-.012,r,o-.009);for(let l=0;l<5;l++)t(i,f,.28+d*(.5+l),o/2-.1,.222,d-.006,o);for(let[l,p,b,m]of[[.135,.295,.27,.054],[.282,.28,.037,.02],[r-.091,.266,.053,.024],[r-.045,.304,.06,.065],[r,.319,.034,.08]])t(i,f,l,(o+m)/2-.1,p,b,o+m)}n(Vc,Sf(s+.011,h-.011,0,Zn,o-.016),0,r,-.1);for(let u=0;u<13;u++){let f=u===6;n(i,Sf(s-(f?.03:0),h+(f?.068:0),(u+.047)*Zn/13,(u+.953)*Zn/13,o+(f?.052:0)),0,r,-.1)}for(let u of[s+.024,h-.028]){let f=[];for(let d=0;d<=20;d++)f.push([ks(d*Zn/20)*u,r+_s(d*Zn/20)*u,o-.09]);e(G1,.016,f,40)}}function wf({add:n,curve:t},e,i,s,r,o,a,c){let h=new ne(o,a,12,10),u=h.attributes.position;for(let d=0;d<u.count;d++)u.setZ(d,.14-.49*(u.getX(d)/o)**2-.18*(u.getY(d)/a)**2);h.computeVertexNormals();let f=(d,l,p)=>[i+d*ks(c)-l*_s(c),s+d*_s(c)+l*ks(c),r+p];t(6702116,.025,[f(0,.1*a,-r-.08),f(-.08,.143*a,.061),f(0,.114*a,.098),f(0,-.24*a,.067)]);for(let d of[-1,1]){let l=new ne(o*.64,a*.66);n(e,l.rotateY(d*1.16).rotateZ(c),...f(d*.121,a*.121,-.048))}n(e,h.rotateZ(c),i,s,r)}function d_({add:n,bead:t},e){let i=new hs(0,1,84,26),{position:s}=i.attributes;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=Math.hypot(o,a),h=Math.atan2(a,o),u=(b,m,x,_)=>Math.exp(-(((Math.abs(o)-b)/x)**2+((a-m)/_)**2)),f=.135+.032*ks(21*h+_s(c*8))*Math.max(0,c*2.3-1.08),d=.224*u(0,.093,.644,.814)-.043*u(.291,.22,.133,.128),l=.096*u(0,-.04,.115,.291),p=.13*u(.174,-.279,.23,.216)+.058*u(0,-.43,.23,.146);s.setXYZ(r,.406*o,1.647+.446*a,Math.min(1,(1-c)*9)*(f+d+l+p))}i.computeVertexNormals(),n(e,i),t(9196584,.021,1.364,.231,.093,.132,.106),t(13208123,.021,1.426,.36,.092,.084,.067),t(3091244,.021,1.44,.436,.071,.068,.035),n(fr,new oe(.065,.012,7,20),.021,1.44,.455)}function p_({model:n,map:t,paint:e,contact:i,own:s},r,o){i(Mf,.35,2.2,1.76,0),n(Mf,0,.1,"water",f=>{let{turn:d,add:l,box:p,panel:b}=f;Tf(f,r,.54,1.76,.292),p(r,0,.88,-.047,1.16,1.76,.106),l(r,Sf(0,.553,0,Zn,.101),0,1.76,-.1),d_(f,e(t("fiera",[1106,167,87,97]))),wf(f,o,-.391,2.239,.163,.701,1.138,.238),wf(f,o,.475,2.238,.158,.59,.853,-.23),d(r,[[.868,0],[.868,.084],[.81,.122],[.774,.134],[.774,.48],[.797,.501],[.806,.537],[.846,.558],[.856,.64],[.831,.67],[.734,.67],[.709,.646],[.688,.414],[0,.414]],0,0,0,Zn);for(let[x,_,y]of[[.774,.254,.508],[.853,.603,.127],[.867,.046,.092]])p(r,0,_,-.05,x*2,y,.1);for(let x=-4;x<4;x++){let _=(x+.5)*Zn/9;l(Vc,new Pe(.009,.352,.014).rotateY(_),.774*_s(_),.307,.774*ks(_))}for(let[x,_]of[394,542,693].entries()){let y=(x-1)*Zn/9;l(G1,new Pe(.265,.265,.03).rotateY(y),.771*_s(y),.31,.771*ks(y)),b(e(t("stamp",[_,679,135,137])),.787*_s(y),.31,.787*ks(y),.26,.26,y)}});let a=s(new qn({map:t("fiera",[1043,339,212,17]),color:6274773,emissive:472135,specular:16449535,shininess:24})),c=e(t("fiera",[1145,246,13,89]),7327742),h=s(new Se({color:14876671}));n(Mf,0,.1,"water",({add:f,curve:d,bead:l})=>{let p=new Mn(.71,48,Zn,Zn),b=p.attributes.uv;for(let m=0;m<b.count;m++)b.setY(m,b.getY(m)*1.75);f(a,p.rotateX(-Zn/2),0,.608,0),d(c,.043,[[.021,1.44,.446],[.021,1.4,.488],[.021,1.235,.511],[.021,.954,.552],[.021,.607,.581]]),d(h,.008,[[.037,1.424,.486],[.034,1.406,.523],[.036,1.234,.547],[.024,.954,.589],[.03,.607,.617]]);for(let m=0;m<11;m++){let x=m*2*Zn/11;l(h,.021+_s(x)*.052,.611,ks(x)*.048+.581,.025,.023+m%4*.009,.027)}},!1);let u=[0,1].map(()=>n(Mf+.021,.615,.681,"",({add:f})=>{f(h,new oe(1,.041,5,40).rotateX(-Zn/2))},!1)[0]);return f=>{u.forEach((d,l)=>{let p=(f*1.23+.5*l)%1;d.scale.set(.048+p*.248,.09,.038+p*.064),d.position.y=.602+.017*_s(p*Zn)})}}function m_({model:n,map:t,paint:e,contact:i},s,r){i(k1,.225,2.6,.97,0),n(k1,0,.1,"prints",o=>{let{add:a,bead:c,box:h,curve:u,panel:f}=o;Tf(o,s,.815,2.264,.26),h(s,0,.045,.139,1.779,.09,.449),h(bf,0,1.156,-.044,1.644,2.224,.117),a(1455933,Sf(0,.831,0,Zn,.114),0,2.264,-.1);for(let d of[-1,1]){let l=.396*d,p=.077*d;f(e(t("bottega",[d>0?839:652,398,180,532])),l,1.16,.019,.785,2.15);for(let b of[-.33,.33])h(zd,l+b,1.155,.047,.093,2.15,.055);for(let b of[.148,.811,2.176]){h(zd,l,b,.048,.604,.108,.063);for(let m of[-.33,.33])c(fr,l+m,b,.077,.021)}for(let[b,m]of[[.483,.511],[1.499,1.225]])for(let x of[-1,1])h(Vc,l+x*.27,b,.033,.014,m,.018),h(Vc,l,b+x*m*.5,.033,.548,.014,.018);for(let b of[.37,1.947]){h(bf,d*.668,b,.088,.252,.04,.024);for(let m of[.55,.693,.765])c(fr,d*m,b,.104,.015)}h(9523491,p,1.274,.092,.066,.382,.066);for(let b of[1.137,1.411])c(fr,p,b,.128,.048);u(fr,.024,[[p,1.148,.123],[p,1.164,.198],[p,1.383,.198],[p,1.402,.123]])}h(zd,0,2.243,.033,1.615,.061,.092);for(let d=1;d<12;d++){let l=d*Zn/12;h(d%2?bf:fr,.438*ks(l),2.264+.438*_s(l),.054,.751,.022,.047,l),c(fr,.601*ks(l),2.264+.601*_s(l),.067,.021)}for(let d of[.186,.585,.766])a(d===.186?fr:bf,new oe(d,.024,6,32,Zn),0,2.264,.071);c(fr,0,2.28,.063,.109,.11,.055),wf(o,r,.637,3.05,.171,.675,1.024,-.252),wf(o,r,.445,3.239,.158,.638,.572,-.48)})}function V1(n){let t=n.paint(n.map("stone",[631,4,619,618])),e=n.paint(n.sprigs[1],16777215,!0);return m_(n,t,e),p_(n,t,e)}var Gs=1590849,g_=2188892,go=12416553,Af=16760136,Ef=16769964,xo=Math.PI;function H1({model:n,paint:t,map:e,sprigs:i},s){let r=t(i[0],16777215,!0),o=t(i[2],16777215,!0),a=t(i[1],16777215,!0),c=t(e("supper",[693,450,58,30])),h=n(-5.162,-1.6,4,"",f=>{let{curve:d,box:l,bead:p,add:b,turn:m}=f;Tf(f,s,1.249,3.24,.254),l(s,0,.035,.14,2.63,.073,.39);for(let x of[-1,1]){let _=x*.574;b(go,new oe(.153,.026,8,28),_,1.95,.121),p(Af,_,2.1,.097,.071,.067,.067);let y=x*2.16;l(Gs,y,3.43,.061,.144,.77,.094),d(Gs,.032,[[y,3.74,.08],[y,3.96,.24],[y,3.911,.51],[y,3.79,.51]]),m(2635312,[[.026,0],[.05,.099],[.211,.262],[.217,.314],[.158,.347]],y,2.742,.502),m(16764276,[[.151,0],[.205,.471],[0,.471]],y,3.056,.502),m(2699832,[[.223,0],[.229,.06],[.157,.099],[.126,.166],[.055,.193],[.045,.237]],y,3.522,.502);for(let v=0;v<6;v++){let w=v*xo/3;d(Gs,.018,[[y+.149*Math.cos(w),3.045,.502+.149*Math.sin(w)],[y+.201*Math.cos(w),3.543,.502+.201*Math.sin(w)]],2)}for(let v of[3.048,3.535,3.63])p(go,y,v,.502,v===3.63?.154:.207,.021,v===3.63?.154:.207);l(s,x*3.23,2.302,.104,1.107,.092,.284),b(r,new ne(1.46,1.21).rotateY(-x*.43),x*2.98,4.62,.191)}p(Af,0,4.477,.288,.114,.17,.112),p(6652973,.085,4.632,.286,.121,.047,.057)});for(let f of h)f.rotation.y=xo/2;let u=t(e("shutters",[151,408,91,337]));n(0,0,0,"",({add:f,box:d,panel:l,curve:p,bead:b})=>{function m(x,_,y,v,w){d(s,x,_-.046,.12,y+.21,.132,.414),d(Ef,x,_+.017,.136,y+.24,.032,.437);for(let S of[-1,1]){let g=x+y*S*.34;d(s,g,_-.219,.079,.166,.223,.207),d(Ef,g,_-.147,.123,.221,.064,.266);let T=y*(w?.189:.474),A=x+S*(y-T)*.5,C=w?-.32*S:0,R=_+v*.5,N=w?.113:.07;f(g_,new Pe(T,v,.062).rotateY(C),A,R,N),l(u,A,R,N+.033,T-.06,v-.06,C);for(let B of[-1,1])d(Gs,A+B*(T*.5-.017),R,N+.04+B*Math.sin(-C)*T*.49,.038,v,.044),f(Gs,new Pe(T,.046,.042).rotateY(C),A,R+B*v*.378,N+.052),b(go,A+S*T*.358,R+B*v*.378,N+.087+Math.abs(Math.sin(C))*T*.358,.031)}if(!w)return;let M=y*.521;d(c,x,_+.158,.273,M,.223,.271);for(let S of[.058,.248])d(go,x,_+S,.278,M+.039,.031,.31);for(let S of[-1,0,1])f(o,new ne(.591,.55).rotateY(S*.48).rotateX(-.36),x+S*M*.355,_+.36,.39);for(let S of[-1,1])p(Gs,.027,[[x+S*M*.435,_+.49,.053],[x+S*M*.435,_+.033,.47],[x+S*M*.435,_-.16,.054]])}m(-3.269,.013,1.73,2.526,!1),m(3.831,.013,2.225,2.443,!0);for(let[x,_,y]of[[-4.42,4.253,1.74],[3.38,4.18,2.46],[5.13,3.421,1.4],[10.79,4.72,1.34],[12.72,4.56,.93],[24.6,5.36,2.067],[28.51,6.66,2.531],[43.92,5.78,2.62],[47.06,5.356,1.675]])f(a,new ne(y,y*.86).rotateY(.164).rotateZ(.11*Math.sin(x)),x,_,.28),f(r,new ne(y*.71,y*.52).rotateY(-.43),x+y*.37,_+.179,.314);for(let[x,_,y]of[[.3,11,-1.6],[15.99,12,0],[32,20,0],[47.5,3,1.6],[59.6,6.7,1.6]])for(let v=0;v<_;v++){let w=Math.min(1,_-v);d(s,x-_*.5+v+w*.5,y+.061,.024,w-.007,.122,.073)}})}function W1({model:n,paint:t,map:e,sprigs:i}){let s=t(e("pavers"),15383216),r=t(i[1],16777215,!0);n(0,0,0,"",({add:o,box:a,bead:c})=>{for(let[h,u,f]of[[.3,4.96,10.9],[7.863,5.49,4.15],[23.711,5.646,3.438],[26.857,7.166,2.774],[35.085,10.65,13.64],[52.44,6.33,20.84]]){let d=Math.ceil(f/3.25),l=f/d;for(let b=0;b<d;b++){let m=h-f*.5+l*(b+.5);for(let x of[-1,1]){a(s,m,u+.325,-2.37+x*1.21,l+.004,.117,2.562,0,x*.259);for(let _=0;_<10;_++){let y=new Qt(.05,.071,2.53,8).rotateX(xo/2+x*.259);o([12011552,14247224,12078121,14579008][(b+_)%4],y,m-l*.5+_*l*.1,u+.395,-2.37+x*1.212)}}o(12605228,new Qt(.148,.148,l+.004,10).rotateZ(xo/2),m,u+.711,-2.37)}let p=h-.162*f;a(15116397,p,u+.647,-1.94,.562,1.464,.5),a(Ef,p,u+1.299,-1.94,.662,.11,.61);for(let b of[-1,1])a(11361073,p+b*.22,u+1.458,-1.94,.091,.322,.419);a(12475183,p,u+1.66,-1.94,.711,.171,.591),c(13792066,p,u+1.719,-1.94,.304,.095,.217),o(r,new ne(2.54,1.75).rotateY(.21),h+f*.38,u-.403,.364)}},!1)}function X1({model:n,paint:t,sprigs:e}){let i=t(e[1],16777215,!0),s=t(e[3],16777215,!0);n(59.455,1.66,2.78,"",({add:r,box:o,bead:a,curve:c,turn:h})=>{for(let u of[-1,1]){let f=2.785*u;h(Gs,[[.156,0],[.164,.105],[.126,.149],[.112,.467],[.134,.52],[.071,.617],[.053,4.054],[.082,4.181],[.16,4.242],[.17,4.334],[.108,4.42]],f,0,0);for(let[d,l]of[[.11,.159],[.482,.124],[.55,.119],[4.161,.107],[4.273,.171]])r(Af,new oe(l,.021,7,20).rotateX(xo/2),f,d,0);for(let d of[0,-2.43])c(Gs,.047,[[f,3.322,d],[f-.106*u,3.801,d],[f-.576*u,4.407,d],[f-1.159*u,4.7,d]]),c(go,.026,[[f,4.19,d],[f-.271*u,4.524,d],[f-.398*u,4.355,d],[f-.217*u,4.24,d],[f-.157*u,4.353,d]]);r(i,new ne(1.84,2.35).rotateY(-u*.513),f,4.113,.172),r(s,new ne(1.14,1.224).rotateY(-u*.211),f-.668*u,4.525,.32);for(let d=0;d<5;d++)a(go,f,1.058+.587*d,0,.075,.114,.075)}o(Gs,0,4.52,0,5.48,.042,.065);for(let u=0;u<11;u++){let f=(u-5)*.497,d=new oe(.197,.018,6,18,xo).rotateZ(xo);r(Gs,d,f,4.516,.01),a(Af,f,4.31,.018,.031)}for(let u=-6;u<=6;u++){let f=u*.409;o(go,f,.023,.021,.395,.044,.056),a(Ef,f,.017,.051,.026,.024,.016)}})}var Ai=Math.PI,Ti=1593667,ma=15181901,Cf=13533491,Vs=16774359,Hc=6960672,pa=5604139,Wc=16763926,gi=16028247;function x_({map:n,paint:t,model:e,own:i,contact:s}){let r=t(n("fiera",[1110,922,196,31])),o=t(n("fiera",[947,727,94,18])),a=i(new qn({color:16764740,transparent:!0,opacity:.36,shininess:71,depthWrite:!1})),c=t(n("fiera",[1335,674,45,39])),h=t(n("fiera",[936,825,59,49])),u=t(n("fiera",[1215,834,16,18])),f=t(n("fiera",[1008,664,16,18])),d=20.946,l=.568;s(d,l,2.631,1.438,0),e(d,0,l,"market",({add:p,box:b,turn:m,curve:x,bead:_})=>{let y=new Ge(1,10,7);function v(M,S,g,T,A=.067){p(pa,new Ge(1,7,4).scale(A,A*.376,A*.133).rotateZ(T).rotateX(-.686),M,S,g)}function w(M,S,g,T,A,C){b(Hc,M,S+.051,g,T-.026,.077,C);for(let R of[-1,1]){for(let N of[-1,1])b(r,M+R*(T/2-.05),S+A/2,g+N*(C/2-.049),.067,A,.065);for(let N=0;N<2;N++){let B=S+A*(.241+N*.483);b(r,M,B,g+R*(C/2-.019),T,A*.431,.041),p(r,new Pe(C-.08,A*.43,.042).rotateY(Ai/2),M+R*(T/2-.021),B,g);for(let F of[T/2-.058,.058-T/2])_(Hc,M+F,B,g+R*C*.5,.013,.013,.008)}}}for(let M of[-1,1]){w(M*.446,0,-.213,.882,.356,.388),w(M*.446,.353,-.213,.882,.356,.388);let S=M>0?.426:.387;w(M*.438,0,.229,.866,S,.446),b(Hc,M*.438,S-.052,.232,.787,.04,.373);for(let g=0;g<3;g++){let T=g===2?3:4;for(let A=0;A<T;A++){let C=M*.438+.187*(A-(T-1)/2)+(g===1?.009:0),R=S+.019+(g===2?.135:g*.014)+Math.sin(4*A+g)*.011,N=[.338,.153,.254][g],B=(M<0?[16089870,16228885,16745753]:[u,15938833,12853005])[(A+g)%3];p(B,y.clone().scale(.097,M>0?.083:.097,.092),C,R,N);for(let F of[-1,1])v(C+F*.029,R+.087,N,.32*F,.041)}}}p(Vs,new Qt(.106,.106,.057,20).rotateX(Ai/2),-.551,.454,.423),p(h,new Mn(.096,22),-.551,.454,.454);for(let M of[-1,1]){let S=M*.526;m(o,[[.179,0],[.218,.025],[.259,.152],[.295,.176],[.26,.184],[.236,.161],[.177,.019],[0,.019]],S,.706,-.202);for(let[g,T]of[[.736,.221],[.792,.237],[.871,.282]])p(Cf,new oe(T,.014,5,24).rotateX(Ai/2),S,g,-.202);for(let g=0;g<12;g++){let T=2*Ai*g/12;x(10245406,.008,[[.217,.724],[.24,.811],[.279,.871]].map(([A,C])=>[S+A*Math.sin(T),C,-.202+A*Math.cos(T)]),4)}for(let g=0;g<8;g++){let T=g*Ai/3,A=S+.172*Math.sin(T)*(g<6?1:.424),C=-.202+.172*Math.cos(T)*(g<6?1:.424),R=g<6?.905:1.018;if(M<0)p(g%2?f:Wc,y.clone().scale(.101,.089,.083).rotateZ(.53*g),A,R,C),v(A-.051,R+.096,C,g*.566);else{let N=y.clone(),B=N.attributes.position;for(let F=0;F<B.count;F++){let z=B.getY(F),k=.083*(1-.341*z);B.setXYZ(F,B.getX(F)*k,.091*z+.04*Math.max(0,z)**4,B.getZ(F)*k)}N.computeVertexNormals(),p(g%2?6499168:4596290,N,A,R,C),_(pa,A,R+.123,C,.016,.024,.017)}}for(let g=0;g<6;g++)v(M*(.305+.096*g),1.086+.082*Math.sin(g),-.39,.81*g,.14)}p(c,new Mn(.069,18),.52,.946,.068),m(14787348,[[0,.713],[.114,.713],[.134,.751],[.138,.946],[.121,1.041],[.047,1.107],[0,1.11]],0,0,-.154),m(a,[[0,.71],[.121,.71],[.146,.738],[.15,.956],[.14,1.043],[.054,1.127],[.054,1.273],[.072,1.275],[.072,1.304],[0,1.304]],0,0,-.154);for(let[M,S]of[[.733,.131],[1.302,.069]])p(16769418,new oe(S,.008,5,21).rotateX(Ai/2),0,M,-.154);x(Vs,.006,[[-.076,.757,-.032],[-.086,.984,-.046],[-.054,1.091,-.081]]),x(ma,.017,[[.044,1.213,-.154],[.154,1.195,-.154],[.162,1.096,-.154],[.122,1.04,-.154]]),b(pa,0,.893,-.013,.014,.133,.012,.251);for(let M of[-1,1])v(.041*M,.929-.021*M,-.005,M*.65,.049);p(r,new Qt(.058,.041,.083,11),0,1.318,-.154);for(let M of[-1,1]){x(pa,.012,[[M*.719,.727,-.213],[M*.916,.692,.137],[M*.966,.44,.229]]);for(let S=0;S<5;S++)v(M*(.902+.066*Math.sin(2*S)),.696-S*.061,.07+S*.044,M*(S+1)*.793,.103);_(Wc,M*.94,.367,.267,.077,.114,.077);for(let S=0;S<5;S++){let g=S*2*Ai/5;p(Vs,y.clone().scale(.038,.017,.016).rotateZ(g),M*.93+.035*Math.cos(g),.619+.035*Math.sin(g),.23)}_(Cf,M*.93,.619,.238,.025)}b(r,.747,.987,-.132,.033,.421,.023,-.161),b(Hc,.777,1.178,-.113,.288,.176,.034,-.047),b(Ti,.777,1.178,-.091,.261,.143,.011,-.047),_(ma,.789,1.18,-.072,.054,.053,.012),b(Vs,.789,1.181,-.055,.012,.071,.009)})}function y_({turn:n,curve:t,bead:e,add:i},s){for(let[c,h]of[[.818,0],[-.818,0],[.081,.809]]){let l=function(p,b,m){return[c+p*f-m*d,b,h+p*d+m*f]},u=Math.atan2(h,c),f=Math.cos(u),d=Math.sin(u);n(Ti,[[0,.409],[.275,.409],[.278,.449],[0,.449]],c,0,h),n(Cf,[[.253,.449],[.253,.468],[0,.468]],c,0,h);for(let p of[-1,1]){for(let b of[-1,1])t(Ti,.017,[l(.202*p,.019,.209*b),l(.154*p,.329,.154*b),l(.137*p,.441,.133*b)]),e(ma,...l(.202*p,.019,.209*b),.027);t(Ti,.011,[l(.171*p,.182,.18),l(.171*p,.173,-.18)]),t(Ti,.013,[l(.171,.182,.18*p),l(-.171,.182,.18*p)]),t(Ti,.021,[l(.146,.414,.157*p),l(.212,.541,.22*p),l(.258,.912,.229*p),l(.277,1.023,.127*p),l(.291,1.054,0)]),t(Ti,.013,[l(.241,.458,.11*p),l(.259,.713,.14*p),l(.257,.904,.121*p),l(.262,.889,.045*p),l(.262,.843,.072*p)])}t(Ti,.015,[l(.251,.447,0),l(.282,1.039,0)]),e(ma,...l(.29,1.054,0),.018)}n(Ti,[[0,.309],[.071,.309],[.071,.364],[.039,.377],[.039,.669],[.141,.72],[0,.72]],0,0,0);for(let c=0;c<4;c++){let h=c*Ai/2+.49;t(Ti,.023,[[.316,.042],[.248,.03],[.06,.315],[.102,.569],[.294,.719]].map(([u,f])=>[u*Math.cos(h),f,u*Math.sin(h)])),e(Ti,.316*Math.cos(h),.041,.316*Math.sin(h),.041)}n(Ti,[[0,.714],[.47,.714],[.474,.739],[0,.739]],0,0,0),n(s,[[0,.739],[.472,.74],[.472,.78],[.462,.792],[0,.792]],0,0,0),i(ma,new oe(.46,.008,5,48).rotateX(Ai/2),0,.79,0);for(let[c,h]of[[-.294,-.096],[.279,.079]])n(Vs,[[0,.793],[.091,.798],[.11,.81],[.095,.817],[0,.802]],c,0,h),n(Vs,[[0,.808],[.044,.808],[.061,.89],[.051,.891],[.04,.823],[0,.823]],c,0,h),e(4201490,c,.881,h,.055,.008,.055),t(Vs,.009,[[c+.048,.86,h],[c+.084,.868,h],[c+.087,.838,h],[c+.054,.827,h]],7);let r=2507896,o=-.091,a=-.056;n(Vs,[[0,.793],[.086,.794],[.098,.831],[.114,.909],[.092,.967],[.082,.999],[.096,1.03],[0,1.03]],o,0,a),t(r,.014,[[o+.084,1.01,a],[o+.14,1.017,a],[o+.154,.96,a],[o+.101,.903,a]]);for(let c of[.826,1.021])i(r,new oe(.093,.009,5,18).rotateX(Ai/2),o,c,a);for(let c=0;c<8;c++){let h=c*Ai/4,u=Math.cos(h),f=Math.sin(h);e(Wc,o+u*.104,.91,a+f*.104,.031,.044,.031);let d=o+.122*u,l=a+.113*f,p=1.105+.022*Math.cos(3*h);t(pa,.006,[[o,1.028,a],[o+.061*u,1.084,a+f*.061],[d,p,l]],5);for(let b=0;b<5;b++){let m=b*Ai*2/5;e(Wc,d+.029*Math.sin(m),p+.024*Math.cos(m),l,.021,.02,.013)}e(Cf,d,p,l,.019)}e(pa,o,1.082,a,.098,.056,.093);for(let c of[-1,1])e(Wc,o+c*.035,1.141,a,.035,.036,.036)}function __({add:n,curve:t,bead:e,turn:i},s){let r=s([50,22,697,483]),o=s([608,204,19,23]),a=s([153,210,43,26]),c=s([263,357,38,30]),h=s([332,355,21,28]),u=s([279,472,29,7]),f=s([384,164,18,31]),d=s([319,51,35,12]),l=s([628,94,17,16]),p=s([156,127,27,26]);function b(v,w,M,S,g=r){for(let A of[1,-1]){let C=new ne(1,1,14,S.length-1),{position:R,uv:N}=C.attributes;for(let B=0;B<S.length;B++){let[F,z,k,Z]=S[B];for(let ht=0;ht<=14;ht++){let vt=B*15+ht,ot=Ai*(ht/14-.5),Et=(z+k)/2+A*(k-z)*.5*Math.sin(ot);R.setXYZ(vt,v+(M-Et)*.00308,(461-F)*.00308,w-A*Z*.00308*Math.cos(ot));let rt=(z+k)/2+A*(k-z)*.5*(.14*Math.sin(ot)+.86*ot*2/Ai);N.setXY(vt,rt/697,1-F/483)}}C.computeVertexNormals(),n(A===1?r:g,C)}}let m=.818,x=-.818;b(m,0,115,[[124,119,121,1],[139,86,154,31],[172,80,166,43],[218,75,194,68],[273,82,194,72],[301,89,173,61],[311,110,164,38]]),b(m,-.023,115,[[76,135,145,6],[82,113,154,27],[96,92,174,42],[116,83,178,45],[123,83,189,45],[131,82,177,43],[144,83,182,41],[162,99,178,33],[176,128,164,21],[187,145,146,1]]),e(p,m+.088,1.015,-.012,.068,.081,.083);for(let v of[-1,1])t(16377284,.009,[[m+.131,.981,v*.05],[m+.159,1.039,v*.023],[m+.124,1.079,v*.042]]);e(16772025,m-.045,.974,-.152,.015),t(a,.073,[[m,.831,-.088],[m-.035,.688,-.177],[m-.185,.589,-.142]]),t(o,.047,[[m-.172,.59,-.149],[m-.247,.559,-.137]]),e(gi,m-.287,.541,-.126,.068,.039,.039);for(let v=0;v<4;v++)e(gi,m-.322,.534-v*.011,-.106-v*.014,.044,.011,.011);e(c,m-.112,.507,0,.278,.116,.19),e(c,m-.276,.407,0,.156,.151,.181),i(c,[[.169,.187],[.177,.199],[.166,.311],[.155,.458],[.089,.494]],m-.271,0,0);for(let v of[-1,1]){e(a,m-.007,.71,v*.124,.111,.131,.048);for(let w=0;w<7;w++)e(12068891,m+.097-.039*w,.55+w*.011,v*.181,.012,.041,.011);t(gi,.051,[[m-.273,.342,.098*v],[m-.258,.137,v*.108],[m-.27,.071,v*.105]]),e(u,m-.318,.049,v*.114,.118,.047,.066),e(Hc,m-.26,.024,v*.12,.046,.027,.056),e(ma,m-.37,.084,v*.114,.019,.013,.023)}b(x,0,559,[[123,542,578,22],[147,532,602,36],[165,523,615,57],[197,508,615,61],[234,489,597,71],[278,495,591,65],[308,510,599,54]]),b(x,.018,559,[[78,555,580,25],[91,537,593,36],[108,523,602,43],[116,511,603,42],[122,521,607,41],[136,516,601,39],[149,524,580,36],[159,531,563,29]]);for(let[v,w,M,S]of[[l,.199,.026,0],[Ti,.142,.053,.039],[l,.137,.061,.091]])n(v,new Qt(w,w,M,25).rotateZ(.422),x-.004-S*.41,1.126+S*.914,.014);e(o,x+.035,.812,-.111,.067,.088,.062),t(o,.066,[[x+.009,.868,-.109],[x+.095,.667,-.146],[x+.193,.694,-.108]]),t(gi,.047,[[x+.184,.699,-.111],[x+.15,.854,-.065],[x+.103,.943,-.04]]),e(o,x+.191,.694,-.109,.066),e(gi,x+.109,.952,-.054,.041,.063,.039);for(let v=0;v<3;v++)e(gi,x+.127-v*.014,.975-v*.011,-.079,.015,.037,.014);for(let v of[-1,1]){t(Ti,.019,[[x-.127,.53,v*.091],[x-.159,.775,v*.081],[x-.117,.916,v*.078],[x-.042,.951,v*.081]]),t(h,.105,[[x,.498,v*.088],[x+.267,.487,v*.106],[x+.297,.36,v*.111],[x+.28,.114,v*.111]]),n(8999461,new Qt(.111,.116,.039,14),x+.283,.138,v*.111),e(u,x+.335,.056,v*.111,.144,.059,.068),e(3481880,x+.335,.019,v*.111,.139,.017,.068);for(let w=0;w<3;w++)e(11826493,x+.384-w*.021,.108,v*.111,.005,.006,.032)}let _=.081,y=.809;b(_,y,305,[[95,298,311,7],[106,262,340,49],[125,235,360,63],[161,225,369,71],[175,229,367,63],[198,249,337,49]],f),e(f,_,.715,y,.204,.229,.149),t(4860702,.012,[[_+.174,.706,y+.087],[_,.68,y+.157],[_-.174,.706,y+.087]]);for(let v of[-.09,0,.09])e(9917743,_+v,.682,y+.151,.029,.017,.009);b(_,y-.047,305,[[30,296,308,9],[41,273,327,34],[59,256,333,41],[84,253,340,43],[102,267,340,41],[118,280,330,32],[136,292,317,19]],d),e(p,_+.014,1.152,y+.026,.128,.102,.093);for(let v of[-1,1])e(gi,_+.113*v,1.145,y-.014,.027,.044,.021),e(o,_+.162*v,.969,y-.011,.079,.084,.083),e(16309185,_+.126*v,1.181,y-.003,.024,.055,.037);e(d,_+.025,1.275,y-.044,.168,.079,.171),e(d,_+.002,1.259,y-.129,.158,.033,.132);for(let v of[-1,1])t(h,.099,[[_+.104*v,.496,y],[_+.135*v,.494,y-.223],[_+.13*v,.101,y-.311]]),n(8999461,new Qt(.101,.104,.044,14),_+.131*v,.137,y-.304),e(u,_+.142*v,.056,y-.36,.071,.057,.132);t(o,.075,[[_+.163,1.019,y-.041],[_+.247,.807,y-.093],[_+.149,.821,y-.224]]),e(o,_+.15,.821,y-.224,.071),t(gi,.04,[[_+.147,.825,y-.219],[_+.061,.858,y-.291]]),e(gi,_+.057,.854,y-.303,.048,.053,.044);for(let v=0;v<4;v++)e(gi,_+.043,.879-.014*v,y-.349,.042,.012,.013);i(Vs,[[0,.817],[.048,.817],[.068,.903],[.057,.906],[.048,.829],[0,.828]],_-.017,0,y-.322),e(4201490,_-.017,.898,y-.322,.055,.008,.055),t(Vs,.009,[[_+.033,.884,y-.322],[_+.071,.895,y-.322],[_+.079,.849,y-.322],[_+.035,.838,y-.322]],7),t(o,.072,[[_-.149,1.013,y],[_-.226,.943,y-.011],[_-.318,.967,y-.057]]),e(o,_-.302,.966,y-.058,.071),t(gi,.047,[[_-.301,.957,y-.053],[_-.33,1.099,y-.08]]),e(gi,_-.336,1.113,y-.081,.055,.073,.033);for(let v=0;v<4;v++){let w=v*.02,M=[_-.319-w*1.37,1.237-.013*Math.abs(v-1),y-.076];t(gi,.012,[[_-.306-w,1.151,y-.081],M],3),e(gi,...M,.012)}t(gi,.016,[[_-.298,1.118,y-.087],[_-.272,1.188,y-.091]],4)}function Y1(n){x_(n);let{paint:t,map:e,model:i,contact:s}=n,r=t(e("stone",[631,4,619,618]),16769212),o=23.813,a=6.361;s(o,a,3.123,2.179,0);let c=i(o,0,a,"cafe",h=>{y_(h,r),__(h,u=>t(e("fiera",u)))});for(let h of c)h.userData.figure=!0,h.material.vertexColors&&(h.material=n.own(h.material.clone()))}var jn=Math.PI,ur=16768940,v_=15248485,yo=11487524,M_=14127139,b_=2311239;function es(n,t,e,i,s){let r=new ne(n,t,6,5),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)/n,h=o.getY(a)/t;o.setZ(a,e*(1-4*c*c-2*h*h))}return r.computeVertexNormals(),r.rotateX(s).rotateY(i)}function q1({model:n,paint:t,contact:e,map:i,part:s,intact:r,sprigs:o}){let a=[t(i("lemon",[701,367,133,117])),t(i("lemon",[1191,308,185,150]))],c=[2,0,3].map(l=>t(o[l],16777215,!0)),h=t(i("orchard",[297,348,61,93])),u=new Map;function f(l,p,b,m=1,x=1.86){let _=m===1,y=m===2,v=x/(_?2.08:.894),w=e(l,p,v*1.54,v*1.24,b),M,S=m;if(u.has(S)){M=[];for(let{geometry:g,material:T}of u.get(S)){let A=s(g,T,l,b,p,v,v,v);A.castShadow=A.receiveShadow=!0,A.rotation.y=l*2.276,M.push(A)}}else{M=n(l,b,p,"",({turn:g,curve:T,bead:A,add:C})=>{g(a[+y],[[.149,0],[.19,.02],[.19,.067],[.274,.18],[.292,.29],[.262,.385],[.214,.43],[.231,.47],[.233,.49],[.199,.49],[.19,.444]],0,0,0),g(y?2642834:yo,[[.232,.458],[.236,.478],[.233,.498],[.185,.498],[.184,.445]],0,0,0),g(5846305,[[.195,.448],[0,.448]],0,0,0),g(y?M_:15899221,[[.236,.479],[.236,.487]],0,0,0);for(let[R,N]of[[.193,.059],[.269,.381],[.218,.426]])C(y?1398147:12148528,new oe(R,.009,5,28).rotateX(jn/2),0,N,0);if(_){T(h,.052,[[0,.43,0],[.035,.76,.007],[-.015,.96,.02],[.072,1.37,.02]]);for(let R=0;R<5;R++){let N=2*jn*R/5,B=Math.sin(N),F=Math.cos(N);T(h,.027,[[0,.85+R*.043,.01],[B*.21,1.13,F*.21],[B*.44,1.46,F*.44]]),C(c[1],es(1.15,.94,.215,N,-.14),B*.29,1.54+.047*Math.cos(R*3),F*.29);let z=B*.548,k=F*.548,Z=1.377+.09*Math.sin(7*R);A(16163593,z,Z,k,.078,.109,.078),A(16762904,z,Z-.109,k,.018),C(c[1],es(.38,.215,.075,N,-.43),B*.112,.51,F*.112)}C(c[1],es(1.37,.98,.216,0,-1.24),0,1.823,0)}else{for(let R=0;R<4;R++){let N=jn*R/2+.317;C(c[m],es(.86,.434,.167,N,-.17),.138*Math.sin(N),.612+.035*(R%2),.138*Math.cos(N))}C(c[m],es(.74,.52,.15,.13,-1.19),0,.704,0)}}),u.set(S,M.map(g=>({geometry:g.geometry,material:g.material})));for(let g of M)g.scale.setScalar(v),g.rotation.y=l*2.276}r(M,l,b+x,p,v*(_?.79:.51),w)}function d(l,p,b,m,x=4){let _=t(x===3?o[3]:x===4?o[1]:bushes[x],16777215,!0),y=b<1;n(l,p,b,"",({add:v})=>{let w=y?.18:.081;v(_,es(m,m,w,y?0:jn,.023),0,.5*m,0),v(_,es(.67*m,.83*m,w*.614,y?.24:jn/2,-.083),.097*m,.553*m,y?.126:.036)})}return{pot:f,vine:d}}function Z1({model:n,paint:t,map:e,sprigs:i},s){let r=t(e("stone",[4,632,618,618]),16112311),o=t(e("stone",[700,58,449,135])),a=t(e("stone",[0,0,626,626]),13934456),c=t(i[1],16777215,!0),h=e("cypress-near"),u=[16777215,14084568,12902111].map(l=>t(h,l,!0)),f=[[103,292,295,559],[545,212,429,630],[1060,323,377,528]].map(l=>t(e("shutters",l))),d=[16770442,16769228,16037270,16764558].map(l=>t(e("stone",[5,637,511,531]),l));n(0,0,0,"",({box:l,add:p,bead:b,panel:m,curve:x})=>{function _(y,v,w,M,S,g){let T=v-y,A=Math.ceil(T/3.8);for(let C=0;C<A;C++){let R=y+T*(C+.5)/A;l(r,R,(M+S)/2,w-g/2,T/A,M-S,g),l(o,R,M-.048,w-g/2,T/A,.104,g+.036)}}_(-5.22,5.81,-.052,4.86,-1.65,4.7),_(5.81,10,-.052,5.39,-1.65,4.7),_(10,19.45,-.052,s-.04,-.08,6.89),_(19.45,22,-.052,s-.04,-.08,5.31),_(22,25.46,-.054,5.55,-.06,4.73),_(25.46,28.28,-.054,7.07,-.06,5.34),_(28.28,42,-.054,10.53,-.06,5.36),_(42,63,-.055,6.21,-9.3,4.75);for(let[y,v,w]of[[-6,6,-1.6],[10,42,0],[46,48.98,1.6],[56.22,63,1.6]])_(y,v,7.99,w-.05,-11,8);for(let[y,v]of[[8,-1.61],[44,-.01]])l(r,y,v-5.5,3.9,4,11,8);l(r,-6.09,.8,3.97,1.85,5.14,8.12);for(let y of[-5.22,-6.65])l(ur,y,3.401,4.01,.342,.189,8.39),l(yo,y,3.509,4.01,.416,.105,8.45);for(let y=0;y<31;y++){let v=new Qt(.153,.153,2.2,10,1,!0).rotateZ(jn/2);p([10894117,11947561,13722673][y%3],v,-6.04,3.58,-.064+.273*y)}for(let y of[.11,7.9]){for(let v=0;v<10;v++)l(o,-5.099,-1.368+.494*v,y,.22,.485,.303);l(ur,-5.045,3.19,y,.39,.22,.41),b(v_,-5.05,3.51,y,.177),p(c,es(1.72,2.11,.29,jn/2,0),-4.876,2.52,y)}for(let y=0;y<7;y++)p(c,es(1.67,1.194,.172,jn/2,.09),-4.993,3.206+.19*Math.cos(y),1+y);for(let[y,v,w]of[[-5.22,5.8,4.89],[5.8,10,5.43],[22,25.46,5.6],[25.46,28.28,7.1],[28.28,42,10.57],[42,63,6.25]]){l(ur,(y+v)/2,w,.041,v-y,.086,.357),l(yo,(y+v)/2,w+.077,.047,v-y,.065,.36);for(let M=y+.13;M<v;M+=.279)p([12077355,14054722,12145958][Math.floor(17*M+100)%3],new Qt(.135,.139,.48,8).rotateX(jn/2),M,w+.131,.017)}for(let[y,v,w,M]of[[25.45,7.08,5.34,2],[28.27,10.54,5.36,3]]){l(o,y-.046,v-.124,-w/2,.224,.215,w+.19),l(yo,y-.1,v+.014,-w/2,.225,.087,w+.28);for(let S=0;S<M;S++){let g=-1.13-S*1.54,T=v-1.64;m(f[(S+M)%3],y-.069,T+.52,g,.8,1.14,-jn/2),l(ur,y-.118,T-.057,g,.266,.102,.932),l(b_,y-.171,T+.018,g,.208,.132,.757),p(c,es(.912,.661,.059,-jn/2,-.057),y-.25,T-.059,g)}x(10575411,.036,[[y-.2,v,-.45],[y-.11,v-.36,-.45],[y-.11,4.9,-.45]]);for(let S=0;S<4;S++)p(c,es(1.31,1.071,.108,-jn/2,.01),y-.18,v-.342+.15*Math.sin(S),-.375-1.08*S);l(o,y+.792,v+.242,-1.723,.48,.744,.418),l(yo,y+.792,v+.65,-1.723,.644,.115,.533)}for(let y=0;y<11;y++){let v=64-7.37*y,w=14.6+2.09*Math.sin(v),M=-4.91+1.26*Math.cos(2*v),S=1.91+.22*Math.sin(y),g=d[y%4],T=-8.39+.22*Math.sin(y);l(g,v,(M-.12+T)/2,w,S*2,M-.12-T,3.66),l(r,v+.7,T-.81,w,S*2+2.31,1.66,4.42),l(ur,v+.7,T-.02,w,S*2+2.46,.115,4.49);for(let A=0;A<14;A++){let C=2*jn*A/14,R=new ec(1);R.scale(.97,.45+.25*Math.sin(3.7*A),.821).rotateY(A+y),p([14588261,15844254,12222555,15183996][(y+A)%4],R,v+.73+3.11*Math.cos(C),-8.86+.122*Math.cos(A),w+2.25*Math.sin(C))}for(let A of[-1,1])l(a,v+A*S*.519,M+.077,w,S*1.11,.166,4,-A*.365),l(ur,v+A*S*.519,M-.035,w-1.979,S*1.11,.121,.142,-A*.365);l(yo,v,M+.504,w,.162,.129,4.07),l(ur,v,M-.283,w,S*2+.16,.145,3.8),l(g,v+.91,M+.521,w+.61,.488,1.29,.477),l(yo,v+.91,M+1.194,w+.61,.643,.133,.617);for(let A=0;A<3;A++){let C=M-1.337-A*2.055,R=y%2?3:2;if(C-.82<T)break;for(let N=0;N<R;N++){let B=v+(N-(R-1)/2)*(R===3?1.194:1.714);m(f[(N+y+A)%3],B,C,w-1.837,.944,1.434,jn),l(ur,B,C-.771,w-1.889,1.045,.115,.259),(N+y+A)%3===1&&p(c,es(1.187,.738,.091,jn,0),B,C-.765,w-2.033)}for(let N of[-1,1])m(f[(y+A)%3],v+N*(S+.017),C,w,1.036,1.434,N*jn/2),l(ur,v+N*S,C-.768,w,.397,.134,1.126)}for(let A=0;A<3;A++){let C=v+S+.427*A+.49,R=M+1.53+.778*Math.sin(y+A*3),N=w-.96+.731*A,B=R-1.9-T;l(6507308,C,T+B/2,N,.132,B,.137);let F=Math.min(2.12,(R-T)*.47);for(let z of[0,jn/2]){let k=new ne(F,F*2).rotateY(z);p(u[(y+A)%u.length],k,C,R-F,N)}}}},!1)}var _o=2178112,kd=7552810,ga=13333794,Xc=16764519,Yc=Math.PI;function Gd({model:n},t,e,i,s){n(t,e,0,s,({box:o,add:a,bead:c})=>{o(kd,0,0,.066,.349,.467,.145),o(_o,0,0,.14,.284,.395,.047);for(let h of[-1,1])for(let u of[-1,1])c(Xc,.102*h,.158*u,.162,.019);a(ga,new Qt(.111,.111,i-.107,24).rotateX(Yc/2),0,0,(i+.153)/2);for(let h=0;h<6;h++)a(10774325,new oe(.122,.021,6,18),0,0,.187+h*.038)});let r=n(t,e,i,s,({box:o,add:a,bead:c})=>{for(let[h,u]of[[.293,.039],[.224,.015]])a(ga,new oe(h,u,8,36));a(Xc,new oe(.298,.01,6,36),0,0,.035);for(let h=0;h<8;h++){let u=h*Yc/4,f=Math.cos(u),d=Math.sin(u);o(ga,f*.165,d*.165,0,.301,.037,.053,u),c(Xc,f*.292,d*.292,0,.041)}c(_o,0,0,0,.086),c(Xc,0,0,.068,.052),a(_o,new Qt(.023,.023,.18,10).rotateX(Yc/2),.29,0,.103),a(kd,new Qt(.042,.039,.133,12).rotateX(Yc/2),.29,0,.161),c(ga,.29,0,.23,.043,.043,.02)});return o=>{for(let a of r)a.rotation.z=o}}function J1({model:n}){n(0,0,0,"",({curve:t,box:e,bead:i,add:s})=>{e(_o,54.743,6.079,1.92,12.592,.078,.094);for(let r of[48.6,53.8,56.2,58.6,61])e(_o,r,6.079,.957,.065,.086,1.929),s(ga,new oe(.085,.023,6,20),r,6.018,1.92),i(Xc,r,6.017,1.92,.031);t(kd,.013,[[48.6,2.25,.318],[48.6,5.974,.319],[48.6,6.105,1.89],[53.8,6.086,1.929]]);for(let r of[42.67,51.98,62.118])e(_o,r,6.146,1.7,.066,.072,3.44),i(ga,r,6.158,3.43,.084);for(let[r,o]of[[42.67,51.98],[51.98,62.118]]){let a=c=>[r+c*(o-r),6.144-2.52*c*(1-c),3.43];t(_o,.017,[0,.25,.5,.75,1].map(a),24);for(let c=1;c<15;c++){let[h,u,f]=a(c/15);s([11217204,16757538,1811366][c%3],new ii(.225,.449,3).rotateZ(Yc).scale(1,1,.147),h,u-.207,f)}}})}function Rf({group:n,own:t,map:e,contact:i,touch:s},r,o,a){let c=new qe;c.position.set(r,o,a),n.add(c),i(r,a,2.06,1.46,o);let h=e("supper",[693,450,58,30]),u=e("supper",[506,498,111,23]),f=new Map;function d(K,X=null){return f.has(K)||f.set(K,t(new Ni({color:K,map:X}))),f.get(K)}let l=d(16764575,h),p=d(16772260,u),b=d(15244368),m=d(16775145),x=d(16771785),_=d(2840454),y=t(new qn({color:13167615,transparent:!0,opacity:.49,depthWrite:!1,shininess:89,side:ge})),v=t(new Se({color:16775639}));function w(K,X,at=0,j=0,xt=0){let wt=new Ke(t(K),X);return wt.position.set(at,j,xt),wt.castShadow=X!==y&&X!==v,wt.receiveShadow=!0,wt.userData.id="table",s.push(wt),c.add(wt),wt}function M(K,X,at=0,j=0,xt=0){return w(new wn(X.map(([wt,Ut])=>new Dt(wt,Ut)),32),K,at,j,xt)}function S(K,X,at){let j=new si(at.map(xt=>new W(...xt)));return w(new ri(j,10,X,7),K)}function g(K,X,at,j,xt,wt){w(new oe(X,at,5,32),K,j,xt,wt).rotation.x=Math.PI/2}M(l,[[.09,.04],[.09,.16],[.07,.21],[.11,.32],[.06,.49],[.09,.55],[.07,.59],[.1,.62],[.08,.72],[.23,.77],[.595,.77],[.626,.79],[.626,.84],[.6,.855],[0,.855]]),g(b,.62,.009,0,.845,0);for(let K=0;K<4;K++){let X=Math.PI*(.25+K/2);S(l,.043,[[0,.16,0],[.18*Math.sin(X),.13,.18*Math.cos(X)],[.346*Math.sin(X),.04,.346*Math.cos(X)]])}let T=w(new Qt(.635,.64,.018,80),x,0,.858,0),A=e("supper",[1335,427,145,125]);A.wrapS=Mi;let C=t(new Ni({map:A,side:ge})),R=new ne(1,1,192,8),{position:N,uv:B}=R.attributes;for(let K=0;K<N.count;K++){let X=B.getX(K),at=1-B.getY(K),j=X*Math.PI*2,xt=Math.cos(j*8),wt=.632+at*(.092+.024*Math.cos(j*24)+.018*xt);N.setXYZ(K,wt*Math.sin(j),.866-at*(.346+.05*xt),wt*Math.cos(j)),B.setXY(K,X*8+.5,1-at*(.846+.112*xt))}R.computeVertexNormals();let F=w(R,C),z=[];for(let K of[-1,1]){let X=K*.891;i(r+X,a,.92,.89,o);let at=w(new Qt(.26,.249,.068,24),p,X,.47,0);at.scale.z=1.03,g(l,.25,.024,X,.429,0);for(let Ut of[-1,1]){for(let qt of[-1,1]){let It=X+qt*K*.165,pt=[[It+K*qt*.038,.014,.192*Ut],[It,.29,.168*Ut],[It,.478,.168*Ut]];qt===1&&pt.push([It+.047*K,.89,.204*Ut],[It+.09*K,1.18,.22*Ut]),S(l,.026,pt)}S(l,.015,[[X+K*.164,.208,Ut*.17],[X-K*.164,.208,Ut*.17]])}for(let Ut of[.806,.94,1.109]){let qt=X+K*(.17+(Ut-.45)*.119);S(l,Ut>1?.049:.029,[[qt,Ut,-.2],[qt+.025*K,Ut+.034,0],[qt,Ut,.2]])}let j=c.children.length;M(m,[[0,0],[.112,0],[.17,.029],[.165,.04],[.127,.022],[0,.022]],K*.403,.869),g(b,.147,.005,K*.403,.904,0);let xt=K*.255,wt=K*.227;M(y,[[0,0],[.061,0],[.058,.011],[.011,.023],[.009,.112],[.057,.129],[.078,.192],[.067,.265]],xt,.869,wt),g(v,.067,.005,xt,1.134,wt),g(m,.055,.006,xt,.877,wt),w(new Qt(.006,.008,.106,7),v,xt,.937,wt),z.push(...c.children.slice(j))}let k=M(m,[[0,0],[.112,0],[.17,.029],[.165,.04],[.127,.022],[0,.022]],0,.869,.407),Z=w(new oe(.14,.006,5,32),_,0,.904,.407);Z.rotation.x=Math.PI/2,M(x,[[.074,.869],[.106,.926],[.112,.981],[.065,1.058],[.084,1.107],[0,1.107]]);for(let K of[.908,1.066,1.093])g(_,K<1?.099:.076,.009,0,K,0);S(b,.014,[[.078,1.06,0],[.16,1.068,0],[.162,.988,0],[.097,.947,0]]);let ht=e("supper",[663,215,133,101]),vt=t(new Se({map:ht,alphaTest:.46,side:ge}));for(let K of[0,Math.PI/2]){let X=w(new ne(.415,.315),vt,0,1.233,0);X.rotation.y=K}let ot=t(new qn({color:8624550,shininess:70,specular:16777215})),Et=w(new Ge(1,20,10),ot,.35,.916,-.011);Et.scale.set(.055,.013,.036);let rt=w(new oe(.04,.006,6,20),v,.35,.923,-.011);rt.rotation.x=Math.PI/2,rt.scale.x=1.31,rt.scale.y=.86;let gt=S(ot,.011,[[.392,.912,-.011],[.463,.919,-.011],[.523,.923,-.011]]);return(K,X,at)=>{for(let j of z)j.visible=at!==!1;k.visible=Z.visible=!!at,T.visible=F.visible=K,Et.visible=rt.visible=gt.visible=X}}function $1({part:n,own:t,map:e,contact:i,touch:s}){let r=t(new qn({vertexColors:!0,specular:2628112,shininess:26})),o=new Map;function a(u,f=16777215,d=!1){let l=u.uuid+":"+f+":"+d;return o.has(l)||o.set(l,t(new Ni({map:u,color:f,side:d?ge:Pi,alphaTest:d?.46:0}))),o.get(l)}function c(u,f,d,l,p,b=!0){let m=new Map;function x(g,T,A=0,C=0,R=0){let N=T.index?T.toNonIndexed():T;if(N.translate(A,C,R),typeof g=="number"){let B=new re(g),F=N.attributes.position.count,z=new Cn(new Float32Array(F*3),3);for(let k=0;k<F;k++)z.setXYZ(k,B.r,B.g,B.b);N.setAttribute("color",z),g=r}return m.has(g)||m.set(g,[]),m.get(g).push(N),N}function _(g,T,A,C,R,N,B,F=0,z=0){return x(g,new Pe(R,N,B).rotateZ(F).rotateX(z),T,A,C)}function y(g,T,A,C,R,N,B=0){return x(g,new ne(R,N).rotateY(B),T,A,C)}function v(g,T,A,C,R,N=R,B=R){return x(g,new Ge(1,12,8).scale(R,N,B),T,A,C)}function w(g,T,A,C=14){let R=new si(A.map(N=>new W(...N)));return x(g,new ri(R,C,T,7))}function M(g,T,A,C,R,N=Math.PI*2){let B=T.map(([F,z])=>new Dt(F,z));return x(g,new wn(B,32,-N/2,N),A,C,R)}p({add:x,box:_,panel:y,bead:v,curve:w,turn:M});let S=[];for(let[g,T]of m){let A=n(ui(T),g,u,f,d,1,1);A.castShadow=b&&!g.transparent,A.receiveShadow=!g.transparent,l&&(A.userData.id=l,s.push(A)),S.push(A)}return S}function h(u,f,d,l,p,b){for(let m of u)m.material=t(m.material.clone()),m.userData.cut=m.material.alphaTest,m.userData.figure=!0;u[0].userData.whole={parts:u,cx:f,cy:d,cz:l,radius:p,shade:b}}return{model:c,paint:a,map:e,contact:i,own:t,part:n,intact:h}}function K1(n,t){let e=new Set;n.traverse(({material:i})=>{if(!i||i.map||e.has(i)||!(i.isMeshLambertMaterial||i.isMeshPhongMaterial))return;e.add(i);let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-gouache",i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.pigment={value:t},o.vertexShader=`varying vec2 strokeUV;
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
      `)}})}function j1({own:n,part:t,model:e},i){let s=77;function r(){return(s=s*16807%2147483647)/2147483647}let o=document.createElement("canvas");o.width=o.height=768;let a=o.getContext("2d");a.fillStyle="#fff";for(let u=0;u<135;u++){let f=r()*6.28,d=Math.sqrt(r())*303,l=384+d*Math.cos(f),p=384+d*Math.sin(f);for(let b=0;b<36;b++){let m=r()*6.28,x=r()*75;a.globalAlpha=.36+.57*r(),a.beginPath(),a.ellipse(l+Math.cos(m)*x,p+Math.sin(m)*x,6+r()*16,3+r()*7,m,0,6.29),a.fill()}}let c=n(new Se({map:n(new Nn(o)),transparent:!0,opacity:.43,color:2170189,depthWrite:!1})),h=n(new ne().rotateX(-Math.PI/2));for(let[u,f,d,l,p]of i){let b=t(h,c,u,f+.008,d,l,1,p);b.rotation.y=r()*.48-.24,b.userData.figure=!0}return e(0,0,0,"",({add:u})=>{for(let[f,d,l,p,b]of i){let m=f,x=l;for(let _=0;_<90;_++){_%6===0&&(m=f+p*(r()-.48),x=l+b*(r()-.5));let y=.12+.073*(_%6),v=m+y*(r()-.5)*2.5,w=x+y*(r()-.5)*1.4;if(w>7.67||w<.08||v<-5||v>62.73||v>5.94&&v<10.03||v>41.95&&v<46.09||v>48.96&&v<56.28)continue;let M=new Mn(1,7).rotateX(-Math.PI/2);M.attributes.position.setY(0,-.008),M.scale(.025+.022*r(),1,.033+.028*r()).rotateZ(.19*r()).rotateY(r()*6.28),u([16453493,14551617,16724358,16750530,13041757,16759589,16773075][Math.floor(r()*7)],M,v,d+.014,w)}}},!1),u=>{c.opacity=.44-.32*u}}var Q1={rehearsal:{bars:[[.34,.6],[4.04,.6],[8.64,.57],[12.09,.57],[16.39,.63],[20.09,.63]],strums:[.34,1.258,2.14,3.034,4.04,4.958,5.84,6.734,8.64,9.512,10.35,11.199,12.09,12.962,13.8,14.649,20.09,21.054,21.98,22.919],clarinet:[[.34,.522,69],[.94,.522,67],[1.54,.522,70],[2.14,.912,65],[12.09,.248,67],[12.375,.496,70],[12.945,.496,67],[13.515,1.083,65],[16.39,.134,69],[16.544,.414,70],[17.02,.822,77],[17.965,.274,76],[18.28,.548,74],[18.91,.274,69],[19.225,.239,70]],keys:[[.94,.312,58],[1.54,.312,58],[2.74,.312,58],[4.04,.134,64],[4.194,.388,65],[4.64,.522,67],[5.24,.522,72],[5.84,.522,70],[6.44,.456,67],[12.66,.296,67],[13.23,.296,67],[14.37,.296,67],[20.09,.548,67],[20.72,.822,72],[21.665,.274,70],[21.98,.548,69],[22.61,.479,67]]},concert:{bars:[[.34,.524],[2.96,.5246],[5.583,.5228],[8.197,.5259],[10.826,.5215],[13.434,.5271],[16.069,.5203],[18.671,.5283],[21.312,.5191],[23.908,.5295],[26.555,.5179],[29.145,.5306],[32.658,.5168],[35.242,.5317],[37.901,.57],[40.751,.75]],strums:[.34,1.142,1.912,2.693,2.96,3.763,4.534,5.316,5.583,6.383,7.151,7.93,8.197,9.001,9.774,10.558,10.826,11.624,12.391,13.168,13.434,14.24,15.015,15.8,16.069,16.865,17.63,18.405,18.671,19.479,20.256,21.043,21.312,22.107,22.87,23.643,23.908,24.718,25.496,26.285,26.555,27.348,28.109,28.881,29.145,29.957,30.737,31.527,32.658,33.449,34.209,34.979,35.242,36.056,36.837,37.63,37.901,38.773,39.611,40.46,40.751],clarinet:[[.34,.134,64],[.494,.322,65],[.864,.684,72],[1.65,.228,70],[1.912,.456,69],[2.436,.398,65],[2.96,.685,67],[3.747,.228,68],[4.009,.456,72],[4.534,.797,65],[5.583,.134,64],[5.737,.321,65],[6.106,.455,72],[6.629,.455,71],[7.151,.455,69],[7.674,.227,64],[7.936,.199,65],[10.826,.134,69],[10.98,.32,70],[11.348,.681,77],[12.13,.227,76],[12.391,.454,74],[12.912,.227,69],[13.173,.198,70],[13.434,.459,67],[13.961,.688,72],[14.752,.229,70],[15.015,.459,69],[15.542,.401,67],[21.312,.903,69],[22.35,.452,67],[22.87,.789,64],[23.908,.134,72],[24.062,.327,71],[24.437,.691,64],[25.232,.23,62],[25.496,.461,63],[26.026,.402,67],[29.145,.134,64],[29.299,.328,65],[29.676,.462,67],[30.206,.462,72],[30.737,.462,70],[31.267,.403,67],[32.658,.134,64],[32.812,.316,65],[33.175,.674,72],[33.95,.674,69],[34.725,.393,65],[37.901,.134,64],[38.055,.362,65],[38.471,.744,72],[39.326,.248,70],[39.611,.248,69],[39.896,.65,67],[40.751,1.89,69]],keys:[[.864,.272,62],[1.388,.272,62],[2.436,.272,62],[3.485,.273,60],[4.009,.273,60],[5.058,.273,60],[6.106,.272,60],[6.629,.272,60],[7.674,.272,60],[8.197,.686,69],[8.986,.229,70],[9.249,.458,69],[9.774,.458,66],[10.3,.229,63],[10.563,.2,62],[11.348,.271,58],[11.869,.271,58],[12.912,.271,58],[13.961,.274,64],[14.488,.274,64],[15.542,.274,64],[16.069,.134,64],[16.223,.319,65],[16.59,.679,72],[17.37,.226,69],[17.63,.453,74],[18.15,.395,72],[18.671,.23,67],[18.935,.46,70],[19.463,.46,67],[19.992,1.004,65],[21.831,.27,60],[22.35,.27,60],[23.389,.27,60],[24.437,.275,60],[24.967,.275,60],[26.026,.275,60],[26.555,.451,69],[27.073,.451,67],[27.591,.451,70],[28.109,.787,65],[29.676,.276,61],[30.206,.276,61],[31.267,.276,61],[33.175,.269,62],[33.692,.269,62],[34.725,.269,62],[35.242,.463,74],[35.774,.463,71],[36.306,.463,72],[36.837,.463,67],[37.369,.404,65],[38.471,.296,62],[39.041,.296,62],[40.181,.296,62],[40.751,2.1,57]]}};var Pf=2*Math.PI,Wr=n=>n<=0?0:n>=1?1:n*n*(3-2*n),If=(n,t,e)=>Wr(1+n/t)*Wr(1-n/e);function w_(n,t,e){let i=Q1[n?.name],s=n?.time,r=i?.bars.findLast(([u])=>s>=u-.15),o=r?(s-r[0])/r[1]:0,a=r?Wr(1+o*3)*Wr((5.25-o)*2):0,c=Math.sin(t*2.18+e*2.3)*.014+a*Math.sin(o*Pf/5+e*.75)*.036,h=(1-Math.cos(o*Pf-e*.47))*a;return{sway:c,nod:h,sec:s,track:i,beat:o,energy:a}}function T_(n){return(t,e,i,s,r,o)=>{let a=document.createElement("canvas");a.width=i,a.height=s;let c=a.getContext("2d");return c.translate(-t,-e),c.save(),r&&c.clip(new Path2D(r),"evenodd"),c.drawImage(n,t,e,i,s,t,e,i,s),c.restore(),o?.(c),h=>h.drawImage(a,t,e)}}function dr(n,t,e,i){n.translate(t,e),n.rotate(i),n.translate(-t,-e)}function qc(n,t,e){n.fillStyle=e,n.fill(new Path2D(t))}function A_(n,t){let e=n(176,395,310,337,"M176 395H444L450 461H486V654L323 679L298 732H176Z"),i=n(314,642,161,90,"M321 662Q386 671 417 647H475V732H321Z"),s="M374 168L384 161L407 174L500 180L612 330V395H511L490 305Q480 341 451 329L444 320Q397 363 342 365L321 372Q307 328 346 291L371 297Q424 290 433 272L442 252L453 245Z",r=n(160,32,445,410,"M160 32H610V450H160Z"+s,a=>{a.clip(new Path2D(s)),a.drawImage(t,275,299,48,69,307,288,74,86),a.drawImage(t,382,250,31,43,367,280,72,74),a.drawImage(t,375,237,38,71,397,239,65,78),a.drawImage(t,453,286,24,30,449,248,39,83)}),o=n(315,150,290,248,s);return(a,c,{sway:h,nod:u,sec:f,track:d})=>{a.save(),dr(a,331,685,-.053*u),i(a),a.restore(),e(a),a.translate(0,2+u*3.3),dr(a,348,415,h+.008*u),r(a);let l=0,p=0;if(d)for(let[b,m,x]of d.clarinet){let _=f-b;_<-.25||_>m+.32||(l=Math.max(l,Wr(1+_/.21)*Wr(1+(m-_)/.28)*(.066+(x-64)*.004)),p+=If(_,.07,.16))}dr(a,380,168,.04-l-.026*Math.sin(c*2.61)-.026*p),o(a)}}function E_(n){let t=n(800,402,441,330,"M800 473L984 408L1149 402L1241 491V732H800Z"),e=n(825,4,280,210,"M825 4H1105V173L1039 181L998 179L971 192L926 200L921 181L825 163Z"),i="M916 294Q918 288 925 287L928 277Q937 278 941 266L956 263L964 258Q1021 281 1048 282Q1069 282 1080 288L1079 293Q1099 305 1085 316Q1086 323 1077 326L1071 331Q1065 340 1054 336L1025 315Q949 327 916 304Z",s=n(786,6,537,524,"M786 148L929 172L957 184L992 166L1020 153L1105 165L1140 95H1323V474L1151 419Q1085 459 1001 426L939 528L819 478H786Z"+i,o=>{o.clip(new Path2D("M915 295Q926 247 964 256Q1014 278 1044 279Q1065 279 1083 288Q1107 316 1060 343L1024 319Q933 335 915 302Z")),o.fillStyle="#b45d2b",o.fillRect(914,240,209,119);let a=o.createLinearGradient(955,255,947,293);a.addColorStop(0,"#9b411b"),a.addColorStop(1,"#ffc586"),o.fillStyle=a,o.fillRect(913,253,112,72),qc(o,"M949 287L983 264L990 340L948 340Z","#6a3216");let c=o.createLinearGradient(986,264,1017,334);c.addColorStop(0,"#f4ae48"),c.addColorStop(.64,"#cd7622"),c.addColorStop(1,"#fda539"),o.fillStyle=c,o.fillRect(967,263,150,86);for(let[h,u]of[[30,"#914621"],[26,"#f4ae42"],[21,"#1b0b06"]])o.fillStyle=u,o.beginPath(),o.arc(1089,293,h,0,Pf),o.fill();qc(o,"M1007 305L1015 298L1058 351L1049 357Z","#592309"),o.lineWidth=1.45,o.strokeStyle="#ebc779";for(let h=0;h<5;h++)o.beginPath(),o.moveTo(1023+h*3.36,311+h*4.24),o.lineTo(1143+h*3.36,217+h*4.24),o.stroke()}),r=n(899,243,210,105,i);return(o,a,{sway:c,nod:h,sec:u,track:f})=>{t(o),o.translate(0,3+h*3),dr(o,1035,472,c-.007*h),s(o),o.save(),dr(o,1016,176,.038*Math.sin(2.85*a)+.029*h),e(o),o.restore();let d=.021*Math.sin(3.6*a);if(f)for(let l of f.strums){let p=u-l;p<-.22||p>.3||(d+=.205*If(p-.089,.124,.205)-.166*If(p+.063,.145,.116))}dr(o,940,290,d),o.shadowColor="#71220199",o.shadowBlur=8,o.shadowOffsetY=6,r(o)}}function C_(n,t){qc(n,`M1808 367H${1902+t}L${1880+t} 408L${1847+t} 402L1810 387Z`,"#402312");for(let i=0;i<7;i++){let s=i/7,r=(i+1)/7,o=1840+(94+t)*s,a=1850+(42+t)*s,c=1840+(94+t)*r,h=1850+(42+t)*r,u=207+22*s*s,f=373+18*s,d=c-o,l=n.createLinearGradient(o,u,c,u-(a-o)*d/(f-u));l.addColorStop(0,"#481819"),l.addColorStop(.37,"#a04f24"),l.addColorStop(.48,"#ffe7a6"),l.addColorStop(.72,"#e3ae64"),l.addColorStop(1,"#722219"),qc(n,`M${a-21} ${f+18}L${h-21} ${f+18}L${h+1} ${f}L${a-1} ${f-3}Z`,i%2?"#572813":"#733910"),qc(n,`M${o-1} ${u}L${c+1} ${207+22*r*r}L${h+1} ${f+4}L${a-1} ${f}Z`,l),n.strokeStyle="#ffd494",n.lineWidth=2.2,n.beginPath(),n.moveTo(o,u),n.lineTo((o+c)/2,u+6),n.lineTo(c,207+22*r*r),n.moveTo((o+c)/2,u+6),n.lineTo((a+h)/2,f),n.stroke(),n.strokeStyle="#bb7935",n.beginPath(),n.moveTo((a+h)/2,f),n.lineTo((a+h)/2-20,f+13),n.stroke()}}function R_(n){let t=n(1580,360,343,372,"M1580 365H1817L1833 424H1923V732H1580Z"),e=n(1606,0,233,181,"M1606 0H1839V164L1761 174L1711 163H1606Z"),i="M1581 316Q1597 275 1617 286Q1654 305 1687 298L1729 273L1736 277L1734 284Q1757 288 1748 309L1740 329L1731 334L1688 328Q1594 347 1581 316Z",s=n(1568,0,308,403,"M1568 159L1718 154L1753 145L1839 168L1853 372L1814 391L1706 389L1680 365H1568Z"+i,a=>{a.clip(new Path2D("M1687 296L1728 270L1743 275L1757 291L1742 339L1687 331Z")),a.fillStyle="#26334c",a.fillRect(1687,275,53,60),a.fillStyle="#a53117",a.fillRect(1705,274,24,66),a.translate(1716,276),a.rotate(-.062);for(let c=0;c<5;c++)a.fillStyle="#ad6a2a",a.fillRect(-2,c*14-3,52,15),a.fillStyle="#ffe4b0",a.fillRect(-2,c*14-2,52,13),c!==2&&(a.fillStyle="#211411",a.fillRect(17,c*14+6,35,6))}),r=n(1570,250,209,111,i),o=n(1821,208,166,235,"M1931 222L1886 387L1835 397L1849 432H1985V213Z");return(a,c,{sway:h,nod:u,sec:f,track:d,beat:l,energy:p})=>{t(a),a.translate(0,11+u*2),dr(a,1750,383,h+.004*u);let b=0,m=0;if(d)for(let[_,y,v]of d.keys){let w=f-_;w<-.65||w>y+.82||(m=Math.max(m,Wr(1+w/.6)*Wr(1+(y-w)/.77)),b+=If(w,.136,.27)*(.07+(v-61)*.016))}let x=3+Math.sin(c*2.7)*6+m*(20-39*Math.cos(l*Pf/2.5)*p);C_(a,x),a.save(),a.translate(x,0),o(a),a.restore(),s(a),a.save(),dr(a,1740,163,.044*Math.cos(2.09*c)+.042*u),e(a),a.restore(),dr(a,1606,310,.05*Math.sin(c*2.8)-b),r(a)}}function Lf(n,t){let e=[A_,E_,R_][t](T_(n),n),i=document.createElement("canvas");i.width=716,i.height=732;let s=i.getContext("2d"),r=-1;function o(a,c){let h=Math.floor((c?.time??a)*18);return h===r?!1:(r=h,s.clearRect(0,0,716,732),s.save(),s.translate(-t*716,0),e(s,a,w_(c,a,t)),s.restore(),!0)}return{frame:i,pose:o}}var Qn=Math.PI,P_="bloom corte pavers calce lemon stone peachsky afterglow walkcat props shutters doorway details supper fiera bottega orchard cypress-near workshop porters concert bandmates parade shop wave atelier proof stamp card";async function Vd(n){let t=P_.split(" ").concat(lf,ff);return Object.fromEntries(await Promise.all(t.map(async e=>[e,await n(e)])))}function Df(n,t){let e=new Fs({canvas:n,antialias:!0,alpha:!1});ao(e),e.shadowMap.enabled=!0,e.shadowMap.type=Bi;let i=new Li,s=new cn(45,1672/941,.08,140);i.background=new re(16764554),i.fog=new Ya(16768693,14,87);let r=new bi(16772832,3.31);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-12,right:12,top:10,bottom:-10,far:80}),r.shadow.bias=-24e-5,r.shadow.normalBias=.012;let o=new Fi(12504063,16362897,1.56);i.add(r,o,r.target);let a=new Set,c=U=>(a.add(U),U);function h(U,ut){let lt=t[U];if(ut){let[ie,se,ae,pe]=ut,ee=document.createElement("canvas");ee.width=ae,ee.height=pe,ee.getContext("2d").drawImage(lt,ie,se,ae,pe,0,0,ae,pe),lt=ee}let Ft=c(new Gn(lt));return Ft.colorSpace=nn,Ft.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),Ft.needsUpdate=!0,Ft}function u(U,ut,lt,Ft,ie,se=i){let ae=new Ke(c(U),c(ut));return ae.position.set(lt,Ft,ie),se.add(ae),ae}function f(U,ut={}){return c(new Se({map:U,...ut}))}function d(U,ut=16777215){return c(new Ni({map:U,color:ut}))}let l=new Map;function p(U){return l.has(U)||l.set(U,d(null,U)),l.get(U)}let b=hf(u,h),m=b.material.uniforms.day.value,x=h("peachsky"),_=b.material.uniforms.port.value,y=h("afterglow"),v=c(new ne),w=c(new Pe),M=[],S=[],g=[],T={},A=[],C=new Map,R=i;function N(U){R=new qe,i.add(R),T[U]=R}function B(U,ut,lt,Ft,ie,se,ae,pe=1){let ee=u(U,ut,lt,Ft,ie,R);return ee.scale.set(se,ae,pe),ee}let F=new Map;function z(U,ut,lt){let Ft=[U,ut,lt].join(":");if(!F.has(Ft)){let ie=w.clone(),{position:se,normal:ae,uv:pe}=ie.attributes;for(let ee=0;ee<se.count;ee++){let de=ae.getX(ee)?se.getZ(ee)*lt:se.getX(ee)*U,Fe=ae.getY(ee)?se.getZ(ee)*lt:se.getY(ee)*ut;pe.setXY(ee,de/1.63+.5,Fe/1.63+.5)}F.set(Ft,ie)}return F.get(Ft)}function k(U,ut,lt,Ft,ie,se,ae,pe=!0){let ee=U===ot?z(ie,se,ae):w,de=B(ee,typeof U=="number"?p(U):U,ut,lt,Ft,ie,se,ae);return de.castShadow=pe,de.receiveShadow=!0,de}function Z(U,ut){let lt=U+":"+ut;return C.has(lt)||C.set(lt,h(U,ut)),C.get(lt)}let ht=Z("pavers"),vt=Z("stone",[631,4,619,618]),ot=d(gt(vt,1,1));ot.color.setRGB(1.28,1.47,1.6);let Et=Z("calce"),rt=Z("stone",[629,629,623,623]);function gt(U,ut,lt){let Ft=c(U.clone());return Ft.wrapT=Ft.wrapS=U===ht?Mi:Sn,Ft.repeat.set(ut,lt),Ft}function K(U,ut,lt,Ft,ie,se=ht){let ae=se===ht?4:3,pe=B(v,d(gt(se,(ut-U)/ae,(Ft-lt)/ae)),(U+ut)/2,ie,(lt+Ft)/2,ut-U,Ft-lt);return pe.receiveShadow=!0,pe.rotation.x=-Qn/2,g.push(pe),pe}function X(U,ut,lt,Ft,ie,se,ae=0){let pe=B(v,f(U),ut,lt+se/2,Ft,ie,se);return pe.rotation.y=ae,M.push(pe.material),pe}function at(U,ut,lt,Ft,ie,se){let ae=X(U,ut,lt,Ft,ie,se);ae.material.transparent=!0,ae.material.alphaMap=mt(256,256,pe=>{for(let ee of[!0,!1]){let de=pe.createLinearGradient(0,0,ee?256:0,ee?0:256);de.addColorStop(0,"#000"),de.addColorStop(ee?.052:.095,"#fff"),(ee||lt>0)&&(de.addColorStop(.94,"#fff"),de.addColorStop(1,"#000")),pe.fillStyle=de,pe.fillRect(0,0,256,256),pe.globalCompositeOperation="multiply"}})}function j(U,ut,lt,Ft,ie=0,se=Et){let ae=B(v,d(gt(se,(ut-U)/5,Ft/5)),(U+ut)/2,lt+Ft/2,ie,ut-U,Ft);return ae.material.color.setRGB(1.24,1.02,1.12),ae.receiveShadow=!0,R===T.street&&(ae.userData.solid=!0),ae}function xt(){let U=document.createElement("canvas");U.width=U.height=128;let ut=U.getContext("2d"),lt=ut.createRadialGradient(64,64,0,64,64,64);return lt.addColorStop(0,"#fff"),lt.addColorStop(.36,"#ffffff99"),lt.addColorStop(1,"#ffffff00"),ut.fillStyle=lt,ut.fillRect(0,0,128,128),c(new Nn(U))}let wt=xt();function Ut(U,ut=R){let lt=new Rr(c(new tr({map:wt,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:fi})));return lt.scale.set(U,U,1),ut.add(lt),lt}function qt(U,ut,lt,Ft,ie){let se=u(v,f(wt,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),U,ie+.027,ut,R);return se.rotation.x=-Qn/2,se.scale.set(lt,Ft,1),se}function It(U,ut,lt,Ft,ie,se="",ae=!0,pe=0){let ee=pe||ie*U.image.width/U.image.height,de=B(v,f(U,{alphaTest:.45,side:ge}),ut,lt+ie/2,Ft,ee,ie);if(ae||(de.material.side=Pi),M.push(de.material),se&&(de.userData.id=se,A.push(de)),ae){let Fe=qt(ut,Ft,ee*.93,ee*.38,lt),ke=B(v,f(U,{alphaTest:.45,side:ge,colorWrite:!1,depthWrite:!1}),ut,lt+ie/2,Ft,ee,ie);ke.castShadow=!0,ke.rotation.y=Math.atan2(Tn.x,Tn.z),de.userData.figure=!0,de.material.transparent=!0,S.push({m:de,base:Fe,proxy:ke,width:ee})}return de}let pt=[[0,33,510,465],[516,0,502,504],[1026,0,510,497],[0,522,512,420],[520,520,493,493],[1026,518,510,471]].map(U=>Z("lemon",U)),Y=12615980,P=2310215,J=16768936,tt=c(new wn([[.085,0],[.08,.05],[.05,.09],[.06,.13],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]].map(([U,ut])=>new Dt(U,ut)),10));function Mt(...U){let ut=k(...U);return ut.userData.solid=!0,ut}function Q(U,ut,lt,Ft){let ie=ut-U,se=U+ie/2;Mt(ot,se,Ft+.12,lt,ie,.24,.34,!1),Mt(ot,se,Ft+.81,lt,ie,.14,.36);let ae=Math.floor(ie/.37),pe=c(new Is(tt,ot,ae));for(let ee=0;ee<ae;ee++)pe.setMatrixAt(ee,new Re().makeTranslation(U+(ee+.5)*ie/ae,Ft+.24,lt));pe.castShadow=pe.receiveShadow=!0,pe.userData.solid=!0,R.add(pe);for(let ee=U;ee<ut;ee+=5.7)Mt(ot,ee,Ft+.46,lt,.4,.92,.4),Mt(ot,ee,Ft+.92,lt,.5,.12,.51),$(ee,Ft+.19,lt-.15,1.08)}function yt(U,ut,lt,Ft){let ie=lt-ut;Mt(ot,U,Ft+.11,(ut+lt)/2,.24,.22,ie,!1),Mt(ot,U,Ft+.83,(ut+lt)/2,.31,.133,ie);for(let se=ut;se<=lt;se+=.44)B(tt,ot,U,Ft+.24,se,1,1,1).userData.solid=!0;for(let se of[ut,lt])Mt(ot,U,Ft+.46,se,.34,.92,.34),Mt(ot,U,Ft+.91,se,.42,.13,.42)}function Lt(U,ut){for(let lt=0;lt<12;lt++){let Ft=ut+(lt+1)*1.6/12,ie=k(ot,U+(lt+.5)/3,Ft-.8,1,1/3,1.6,14,!1);g.push(ie),k(J,U+lt/3,Ft-.04,1,.047,.07,14,!1).userData.solid=!0}}let G=Z("shutters"),Wt=Z("doorway"),Xt=Z("porters",[224,0,310,494]),I=$1({part:B,own:c,map:Z,contact:qt,touch:A});I.sprigs=[[0,70,618,500],[625,0,629,617],[0,630,619,624],[625,628,629,626]].map(U=>Z("bloom",U));let{pot:E,vine:$}=q1(I,pt);function it(U,ut,lt,Ft,ie,se=!1){let ae=B(v,f(null,{colorWrite:!1,depthWrite:!1,side:ge}),U,ut+1,lt,ie,2);return ae.userData.id=Ft,A.push(ae),z1(I,U,ut,lt,Ft,ie,se)}let ft=Z("supper",[45,75,314,738]);function Vt(U,ut,lt,Ft=.53){let ie=X(rt,U,ut-Ft*.5,lt,Ft,Ft);return ie.rotation.z=Qn/4,ie}N("street"),Z1(I,An),W1(I),H1(I,ot),B(new ne(Oe[1]-Oe[0],8).rotateX(-Qn/2),new gn({uniforms:b.material.uniforms,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 shore;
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
      }`}),(Oe[0]+Oe[1])/2,-9,4,1,1).renderOrder=-2,K(-6,6,-6,8,-1.6),Lt(6,-1.6),K(10,42,-6,8,0),Lt(42,0),K(46,49,-6,8,1.6),K(56.2,63,-6,8,1.6),Q(-6,6,7.91,-1.6),Q(10,42,7.91,0),Q(46,49,7.91,1.6),Q(56.2,63,7.91,1.6),yt(62.84,.28,7.9,1.6);for(let U of[48.86,56.34])yt(U,4.51,7.89,1.6);for(let U of[6,42]){let ut=la(U);k(ot,U+2,ut+1.28,7.86,4.74,.19,.34,!1).rotation.z=Math.atan(.4);for(let lt=0;lt<=10;lt++)k(P,U+lt*.4,ut+.16*lt+.29,7.86,.042,.58,.042,!1)}X(Wt,-5.14,-1.6,4,8,5,Qn/2).userData.solid=!0,X(G,.3,-1.6,0,11,6.49).userData.solid=!0;let $t=Z("porters",[1020,0,280,498]),Tt=f($t,{color:1839666,transparent:!0,opacity:.63,depthWrite:!1}),At=B(v,Tt,-1.8,-.59,.015,-1.14,2.02);At.userData.id="echo",A.push(At);let Gt=Me(-1.49,-.08,.07),fe=It(ft,-2.49,-1.6,5.51,1.98,"rosa"),V=Rf({group:R,own:c,map:Z,contact:qt,touch:A},-.55,-1.6,5.84);E(-4.42,6.77,-1.6,1,2.5),E(-4.3,6.1,-1.6,0,.94),E(3.45,1,-1.6,1,2.64),E(4.14,6.92,-1.6,0,1.06),E(3.36,7.09,-1.6,2,.87),j(5.8,10,-1.6,7),$(7.4,2.3,.21,2.8);for(let U of[6.5,7.5,8.5,9.5])Vt(U,la(U)+1.27,.024,.37);j(10,22,0,An);for(let U of[13.84,16.18,20.63])Vt(U,1.18,.014,.35);at(Z("bottega",[0,82,465,859]),11.74,2.72,.017,2.42,2.59),$(10.2,3.47,.214,2.03),$(14.34,4.1,.24,1.52,3),E(10.75,6.77,0,1,2.13),E(11.55,6.86,0,0,.83),Y1(I);let nt=Gd(I,16.71,1.047,.398,"handle"),ct=It(Z("props",[42,17,742,455]),18.2,3.9,.26,1.26,"linen",!1);k(P,19.15,An,.08,4.62,.06,.1,!1);for(let U of[16.91,21.39])k(Y,U,An,.08,.12,.13,.15,!1);let Rt=Z("props",[1200,510,270,328]),Zt=Array.from({length:4},(U,ut)=>Z("walkcat",[Math.floor(ut*443.5),444,443,443])),q=It(Rt,15.23,Oi(15.23),.22,.63,"cat",!1);q.material.side=ge;function Nt(U,ut,lt,Ft,ie){let se=[];for(let de=0;de<Ft;de++){let Fe=U+lt*(de+.5)/Ft,ke=de%2?J:ie,_n=k(ke,Fe,ut,0,lt/Ft+.003,.036,1,!1);_n.rotation.x=Math.atan(.17);let We=k(ke,Fe,ut,0,lt/Ft+.003,.18,.042,!1),On=B(c(new Qt(.5,.5,1,20)),p(ke),Fe,ut,0,lt/Ft,.25,.037);On.rotation.x=Qn/2,On.scale.set(lt/Ft,.04,.239),se.push({top:_n,edge:We,hem:On})}let ae=16298052,pe=I.model(U,ut,0,"",({box:de,curve:Fe,bead:ke,add:_n})=>{for(let We of[.042,lt-.042]){de(P,We,-.233,.048,.062,.55,.07);let On=new Qt(.022,.022,1.014,8).rotateX(Qn/2+Math.atan(.17));_n(P,On,We,-.119,.499),Fe(P,.021,[[We,-.475,.063],[We,-.439,.231],[We,-.231,.55],[We,-.195,.854],[We,-.194,.98]]),Fe(Y,.015,[[We,-.371,.326],[We,-.185,.253],[We,-.182,.136],[We,-.282,.12],[We,-.269,.193]]),ke(ae,We,-.453,.075,.043)}_n(Y,new Qt(.052,.052,lt+.139,12).rotateZ(Qn/2),lt/2,.018,.086)},!1),ee=I.model(U,ut,0,"",({add:de,bead:Fe,curve:ke})=>{de(P,new Qt(.032,.032,lt+.089,14).rotateZ(Qn/2),lt/2,0,0);for(let _n of[-.065,lt+.065])Fe(ae,_n,0,0,.054,.052,.052);for(let _n=0;_n<Ft;_n++){let We=[];for(let On=0;On<10;On++){let _i=On*Qn/9;We.push([(_n+.5-.5*Math.cos(_i))*lt/Ft,-.16-.119*Math.sin(_i),.021])}ke(16765317,.01,We,12)}},!1);return(de,Fe=0,ke=jt.rise)=>{let _n=ut+Fe*ke;for(let[We,{top:On,edge:_i,hem:Xs}]of se.entries())On.position.x=_i.position.x=Xs.position.x=U+lt*(We+.5)/Ft+Fe,On.scale.z=de*Math.hypot(1,.17),On.position.z=de/2,On.position.y=_n-.085*de,_i.position.z=de,_i.position.y=_n-.17*de-.09,Xs.position.z=de,Xs.position.y=_i.position.y-.07;for(let We of pe)We.position.set(U+Fe,_n,0),We.scale.z=de;for(let We of ee)We.position.set(U+Fe,_n-.17*de,de)}}function mt(U,ut,lt){let Ft=document.createElement("canvas");Ft.width=U,Ft.height=ut;let ie=Ft.getContext("2d");return ie.fillStyle="#fff",lt(ie),c(new Nn(Ft))}function Bt(U){return mt(60*U,60,ut=>{ut.fillRect(0,0,60*U,35);for(let lt=0;lt<U;lt++)ut.beginPath(),ut.ellipse(60*lt+30,34,30,26,0,0,Qn),ut.fill()})}let zt=mt(720,388,U=>{U.fillRect(0,0,720,388);for(let[ut,lt]of[[14,54],[76,54],[148,121],[283,121],[418,121],[553,121],[688,23]])U.globalCompositeOperation="destination-out",U.beginPath(),U.roundRect(ut,44,lt,172,[12,12,4,4]),U.fill(),U.globalCompositeOperation="source-over",U.fillRect(ut,94,lt,7),lt>100&&U.fillRect(ut+lt/2-3,44,6,172)}),Ct=U=>f(U,{color:2693445,transparent:!0,opacity:.58,depthWrite:!1});function Jt(U,ut=null,lt=0){let Ft=c(new ne),ie=B(Ft,Ct(ut),0,0,.04,1,1),se=lt?B(v,Ct(Bt(lt)),0,0,.04,1,df):null;return ie.userData.solid=!0,se&&(se.userData.solid=!0),ie.frustumCulled=!1,ie.userData.id=U,A.push(ie),(ae,pe,ee,de,Fe,ke,_n=!0)=>{if(ie.visible=_n,se){se.visible=_n;let On=Fe>0?ae:ee;se.position.set(On+Fe/2,Math.min(pe,de)-df/2,.04),se.scale.x=Math.abs(Fe)}let We=Ft.attributes.position;We.setXYZ(0,ae,pe,0),We.setXYZ(1,ee,de,0),We.setXYZ(2,ae+Fe,pe-ke,0),We.setXYZ(3,ee+Fe,de-ke,0),We.needsUpdate=!0,Ft.computeBoundingSphere()}}let Kt=Nt(Pn,Oi(Pn),1.97,7,14628129),me=Nt(Or,An,2.06,7,1144420),ve=Jt("slope",null,7),dn=Jt("linen",null,7),H=Me(Pn,Oi(Pn),.1),_t=Me(0,0,.11),Ot=mt(128,128,U=>{let ut=U.createRadialGradient(64,64,5,64,64,64);ut.addColorStop(0,"#fff8ba"),ut.addColorStop(1,"#ffcf4900"),U.fillStyle=ut,U.fillRect(0,0,128,128),U.translate(64,64),U.rotate(Qn/4),U.fillStyle="#8b400d",U.fillRect(-14,-14,28,28),U.fillStyle="#fffad5",U.fillRect(-10,-10,20,20)});for(let U of[H,_t])U.material.map=Ot,U.material.blending=Qs,U.material.depthTest=!1,U.renderOrder=10,U.material.color.set(16777215);let ce=Me(0,0,0);function Me(U,ut,lt){let Ft=new Rr(c(new tr({map:wt,color:16770183,blending:fi,transparent:!0,depthWrite:!1})));return R.add(Ft),Ft.position.set(U,ut,lt),Ft.scale.setScalar(.65),Ft}let He=Jt("climb",zt),_e=_f(I,"train",0,0,jt.depth-.65),en=Math.atan(jt.rise);A1(I);let Ye=[],ti=or.map((U,ut)=>{let lt=ut===2?1.82:1.46,Ft=U.x-(U.night?lt:0),ie=Nt(Ft,U.y,lt,6,[1476473,13582373,2185601][ut]),se;if(ut===2){let pe=Ft+lt/2;for(let ee of[0,.081])k(ee?Y:P,pe,U.y+.168+ee,.134,4.51*Math.hypot(1,jt.rise),ee?.036:.11,.092,!1).rotation.z=en;for(let ee of[-2.27,2.27])k(Y,pe+ee,U.y+.185+ee*jt.rise,.134,.16,.24,.18,!1);se=k(Y,pe,U.y+.1,.19,.18,.37,.18,!1)}Vt(U.from,U.bottom,.062,.54),Ye.push(Me(U.from,U.bottom,.14));let ae=Jt("canvas"+ut,null,6);return(pe,ee)=>{let de=ut===2?ee:0;ie(U.depth,de);let Fe=gf(U,pe,de),ke=U.y+de*jt.rise;se&&se.position.set(Ft+lt/2+de,ke+.1,.19),pe?ae(Ft+de+lt,ke,Ft+lt+Fe.x-U.x,Fe.y,-lt,0):ae(Ft+Fe.x-U.x,Fe.y,Ft+de,ke,lt,0)}}),li=or.at(-1).y,Jn=new qe;R.add(Jn);let Wn=p(12461090);function Vi(U,ut,lt,Ft,ie,se,ae,pe){let ee=u(U,ut,lt,Ft,ie,Jn);return ee.scale.set(se,ae,pe),ee.userData.id="parcel",ee.receiveShadow=!0,A.push(ee),ee}Vi(w,p(14656092),0,0,0,.87,.36,.52),Vi(w,p(16767635),0,.14,0,.89,.098,.54),Vi(w,Wn,0,0,0,.076,.39,.55),Vi(w,Wn,0,.01,0,.9,.069,.56);let mr=c(new oe(.12,.024,7,24));for(let U of[1,-1])Vi(mr,Wn,.125*U,.267,0,1.11,.55,1).rotation.z=U*.36,Vi(w,Wn,.134*U,.21,U*.052,.28,.018,.068).rotation.y=-.42;Vi(c(new Ge(.056,10,8)),Wn,0,.235,0,1,1,1),Jn.rotation.x=-Math.atan(.17);let Hs=Me(ar-.69,li+.26,.64),Ws=It(Xt,29.55,.57,.31,1.19,"call",!1),Hi=It(Xt,0,0,.28,.79,"ring",!1);Hi.userData.solid=!0,Ws.userData.solid=!0,j(22,25.46,0,5.56),j(25.46,28.28,0,7.08),j(28.28,42,0,10.54);for(let[U,ut,lt]of[[22,25.46,5.56],[25.46,28.28,7.08],[28.28,42,10.54]])k(ot,(U+ut)/2,lt,.018,ut-U+.084,.12,.23,!1);$(25.65,5.51,.23,1.85,3),$(29.17,7.49,.24,1.94,4),$(37.83,7.07,.12,2.32,4),$(40.3,7.56,.29,1.92,3),j(42,63,0,6.22);let gr=V1(I),_a=it(22.48,0,.24,"gate",1.12);E(22.23,6.58,0,1,2.55),E(25.29,.64,0,2,.88),E(28.69,.47,0,0,.94),It(Z("concert"),27.95,.74,.12,1.05,"poster",!1);for(let U of[23.4,27.2,30.02,35.85,41.73])U!==35.85&&$(U,U<29.5?4.21:5.07,.2,1.89,U===27.2?3:4),U>29.5&&E(U,6.8,0,1,U===35.85?2.47:1.63);for(let U of[30.55,41.16])Vt(U,4.02,.022,.38);it(40.05,ai(38.6),.23,"board",1.44),k(ot,40.27,ai(38.6)-.11,.42,3.46,.22,1,!1);let L=[8,738,1458].map(U=>Z("details",[U,30,706,214])).map((U,ut)=>{let lt=Oe[0]+ut*2.4,Ft=1.92,ie=It(U,lt+Tn.x*Ft+1.2,3,Ft,.82,"rig",!1,2.48),se=mt(672,190,ee=>{ee.drawImage(U.image,28,18,644,193,0,0,672,190),ee.globalCompositeOperation="source-in",ee.fillRect(0,0,672,190),ee.globalCompositeOperation="source-over",ee.fillRect(0,0,672,22)}),ae=Jt("rig",se);ie.material.side=ge;let pe=[.019,2.381].map(ee=>k(P,lt+Tn.x*Ft+ee,5,Ft,.019,3,.019,!1));return ee=>{let de=1.6-.218*ee;ie.position.y=de+Tn.y*Ft-.34;for(let Fe of pe)Fe.scale.y=6.03-(ie.position.y+.33),Fe.position.y=6.03-Fe.scale.y/2;ae(lt,de,lt+2.4,de,0,.72)}});j(49,56.2,-9,9);for(let[U,ut]of[[49,1],[56.2,-1]]){let lt=B(v,d(gt(vt,2.1,3),15577992),U,-3.7,4,8,10.6);lt.rotation.y=ut*Qn/2,lt.receiveShadow=!0;let Ft=B(v,ot,U+ut*.007,1.49,4,8,.22);Ft.rotation.y=ut*Qn/2}let et=Gd(I,48.6,2.25,.475,"rig");J1(I);let bt=[0,1,2].map(U=>{let ut=Z("bandmates",[U*716,0,716,732]),lt=It(ut,46+U,1.6,.45,1.72,"trio"),Ft=[Z("parade",[512*U,5,512,470]),Z("parade",[512*U,523,512,489])],ie,se;function ae(pe,ee){return ie||(ie=Lf(t.bandmates,U),se=c(new Nn(ie.frame)),se.colorSpace=nn,se.generateMipmaps=!1,se.minFilter=kn),ie.pose(pe,ee)&&(se.needsUpdate=!0),se}return{m:lt,idle:ut,strides:Ft,perform:ae}});for(let U of[45.78,48.41,56.6,61.74])$(U,4.4,.51,1.85),E(U,6.77,1.6,0,1.41);X1(I),X(G,59.6,1.6,.024,6.7,4.62),k(d(gt(vt,1.78,.86),15248242),59.45,1.625,1.42,5.98,.061,2.8,!1),k(Y,59.45,1.62,2.845,5.99,.064,.05,!1);for(let U of[56.67,62.24]){for(let ut of[.35,2.78]){k(P,U,4.055,ut,.093,4.862,.093);for(let lt of[1.82,2.05,5.911,6.343])k(Y,U,lt,ut,.15,.098,.15,!1);for(let lt of[-1,1])k(P,U+.224*lt,6.093,ut,.047,.686,.055,!1).rotation.z=lt*.8}E(U,2.16,1.66,2,.89)}k(P,59.45,6.41,1.58,6.33,.16,3.29,!1),k(Y,59.45,6.5,1.58,6.39,.066,3.32,!1);for(let[U,ut]of[[-1.56,1],[1.56,-1]])k(d(gt(ht,1.88,1.4),15175783),59.45+U,6.9,1.57,3.35,.13,3.19,!1).rotation.z=.245*ut;for(let U=0;U<17;U++){let ut=56.46+.374*U,lt=B(c(new Ge(.041,8,6)),f(null,{color:16774067}),ut,6.251-.177*Math.sin(Qn*U/16),3.11,1,1);k(P,ut,lt.position.y,lt.position.z-.055,.38,.013,.013,!1).rotation.z=-.093*Math.cos(Qn*U/16)}let D=j1(I,[[-3.14,-1.6,1.52,3.99,2.67],[-3,-1.6,6.52,3.55,2.3],[2.28,-1.6,6.53,5.2,2.65],[2.59,-1.6,1.25,3.77,2.12],[12.58,0,6.25,4.65,3.29],[16.51,0,6.62,4.13,2.44],[21.76,0,6.02,6.1,3.52],[22.52,0,1.03,5.22,1.85],[26.53,0,1.43,4.32,2.7],[29.21,0,6.17,5.74,2.85],[35.7,0,6.5,5.67,2.68],[40.05,0,6.53,3.76,2.52],[47.5,1.6,6.5,2.77,2.46],[59.45,1.6,6.37,6.23,2.88]]);N("roof"),R1({kit:I,ground:K,plaster:ot,mural:X,tile:rt,roof:An});let O=it(20.55,An,-5.4,"gate",1.87,!0);N("shop");let st=U1({kit:I,ground:K,wall:j,repeat:gt,mural:X,flat:f}),dt=C1({kit:I,zone:N,ground:K,pietra:vt,plaster:ot,flat:f,block:k,silhouette:mt,sprite:It,girl:$t,bushes:pt,pot:E});R=i;let St=S1(i,n,s,g,c),kt=oa(Z),Pt=B(v,f(null,{alphaTest:.47,side:ge}),0,0,0,1,1),te=B(v,f(null,{alphaTest:.47,side:ge,colorWrite:!1,depthWrite:!1}),0,0,0,1,1);te.castShadow=!0,M.push(Pt.material);let Ht=qt(0,0,.66,.33,0),Yt=[-1,1].map(()=>qt(0,0,.425,.231,0)),ue=Ut(.21),Le=Array.from({length:64},(U,ut)=>{let lt=B(c(new Ge(1,6,4)),p([14683477,16728691,16761911,15732838][ut%4]),0,0,0,.027,.008,.039);return lt.userData.phase=ut*.193%1,lt});K1(i,gt(Et,1,1));let Ie=new ir,Ae=new W;function Ve(U,ut,lt,Ft){return Ft.startsWith("gallery-")&&(s.position.x-U)*Math.sign(7-U)<.25?{visible:!1}:(Ae.set(U,ut,lt).project(s),Ft!=="player"&&St.cleared({point:new W(U,ut,lt)},Ae.x,Ae.y)?{visible:!1}:{x:(Ae.x+1)*50,y:(1-Ae.y)*50,visible:Ae.z>=-1&&Ae.z<=1})}function le(U,ut){Ie.setFromCamera({x:U,y:ut},s);let lt=Ie.intersectObjects([...A,...g],!1);for(let Ft of lt){let ie=Ft.object;if(!(!ie.visible||!ie.parent.visible||ie.parent.parent?.visible===!1)&&!(ie.userData.id&&St.cleared(Ft,U,ut)))return ie.userData.id||{x:Ft.point.x,z:Ft.point.z}}}let Bn=new re(9740250),Ce=new re(16777215),Ln=new re,yi=new re(16767412),vs=new re(2570089),xr=new re(12702207),Je=new re(16772832),yn=new re(11585020),Ms=new re(16758141),je=new re(15256063),bs=new re(16767431);function yr(U,ut,lt,Ft,ie){ao(e);let se=kr(U),ae=Ft,pe=!U.room&&!U.path&&(U.x>6&&U.x<10||U.x>42&&U.x<46)?.127:0,ee=U.room==="night"?1:U.dusk,de=ca(U),Fe=!U.room||U.room==="garden",ke=U.camera;s.position.set(ke.x,ke.y,ke.z),s.rotation.set(-ke.pitch,ke.yaw,0,"YXZ");let _n=(ke.x-U.x)*Math.sin(ke.yaw)+(ke.z-U.z)*Math.cos(ke.yaw),On=1-.34*(lt.embroidery?0:we((4-_n)/3,0,1));s.zoom!==On&&(s.zoom=On,s.updateProjectionMatrix()),s.updateMatrixWorld(),St.frame(U.x,se,U.z,U.room!=="shop"&&!lt.embroidery&&!["awning","rig","line","crank"].includes(ie)),b.material.uniforms.day.value=ut.supper?x:m,b.material.uniforms.port.value=ut.supper?y:_,b.material.uniforms.late.value=Number(ut.supper),b.material.uniforms.time.value=ae,b.material.uniforms.dusk.value=ee,r.target.position.set(U.x,se,U.z),r.position.set(U.x+Tn.x*(cr(U)?-11:11),se+Tn.y*11,U.z+Tn.z*11),i.fog.color.lerpColors(yi,vs,ee),r.color.lerpColors(ut.supper?Ms:Je,yn,ee),o.color.lerpColors(ut.supper?je:xr,Bn,ee),o.intensity=1.56-.31*ee,r.intensity=3.31-2.15*ee,Ln.lerpColors(ut.supper?bs:Ce,Bn,ee);for(let be of M)be.color.copy(Ln);T.street.visible=Fe,T.roof.visible=Fe,T.shop.visible=U.room==="shop",b.visible=!T.shop.visible,i.background.setHex(T.shop.visible?1453612:16764554),T.shop.visible&&st(ut),T.night.visible=U.room==="night",T.day.visible=U.room==="station",T.station.visible=T.night.visible||T.day.visible;let _i=Math.sin(ke.yaw),Xs=Math.cos(ke.yaw);for(let be of dt)be(ut);if(Fe){D(ee),O(ut.gate,ae),_a(ut.gate,ae),gr(ae),At.visible=Gt.visible=ut.supper,Gt.material.opacity=(lt.chime||0)*.96+.12+.1*Math.cos(3*ae),Gt.scale.setScalar(.53+(lt.chime||0)*.56),V(ut.laid,ut.placed,ut.platesOut),fe.scale.x=Math.abs(fe.scale.x)*((U.x-fe.position.x)*Xs-(U.z-fe.position.z)*_i>0?-1:1);let be=Ac(lt.crank),pn=Pc(lt.crank);Kt(be);let sn=zr(lt.line);if(me(sn.depth,sn.x-Or,0),cr(U)?(ve(Pn+1.97,Oi(Pn),2*Pn-pn.x+1.97,pn.y,-1.97,0),dn(sn.x+2.06,An,2*sn.x-sn.end.x+2.06,sn.end.y,-2.06,0)):(ve(pn.x,pn.y,Pn,Oi(Pn),1.97,0),dn(sn.end.x,sn.end.y,sn.x,An,2.06,0)),H.visible=ie==="line",_t.visible=H.visible&&!sn.joined,H.material.opacity=_t.material.opacity=.86+.14*Math.sin(5*ae),H.scale.setScalar(sn.joined?.85:.62),_t.scale.setScalar(.62),_t.position.set(sn.end.x,sn.end.y,.14),nt(-lt.crank*1.52),et(lt.levels[0]*.61-lt.levels[1]*.34+lt.levels[2]*.26),ct.visible=!ut.cloth||lt.flight<1,ct.visible){let zn=ut.cloth?lt.flight:0;ct.position.set(18.33+(U.x-18.33)*zn,4.58+(se-4.44)*zn+Math.sin(zn*Qn)*.49,.32),ct.scale.setScalar(1),ct.scale.x=2.06*(1-zn*.94),ct.scale.y=1.26*(1-zn*.94),ct.rotation.z=.034*Math.sin(ae*1.6)+zn}let _r=ie==="pet";U.stroke=1;let Ss=lt.cat<1&&ae>0,vr=Ss?15.23-(15.23-pn.x-.14)*(1-lt.cat):15.23;q.material.map=Ss?Zt[Math.floor(lt.cat*12)%4]:Rt,q.position.set(vr,Oi(vr)+(Ss?.19:.274),.22),q.rotation.y=ke.yaw;let zf=U.path==="linen"&&U.x>vr+.12,va=_r?.071+.013*Math.sin(ae*7.2):0;q.rotation.z=_r?.221+.032*Math.sin(ae*7.2):0,q.position.x-=va*.84,q.position.y+=va*.46,q.scale.set((Ss?.86:zf?-.519:.519)*Math.sign(Xs||1),Ss?.86:.63+va,1);let{x:kf,y:Zd}=Ic(U.lift);_e(kf+jt.length/2,Zd+jt.length/2*jt.rise);let Ei=jt.foot+jt.travel*U.lift,Ma=cr(U),ba=Ma?Ei+2*jt.depth*Tn.x:Ei;He(ba,ai(Ei),ba+jt.length,ai(Ei+jt.length),0,1.94),Ws.visible=ut.mirrors===4,Hi.visible=U.path==="car",Hi.position.set(Ei+2.1,ai(Ei+2.1)+1.01,.4);let Sa=mf(U.runner);for(let zn of ti)zn(Ma,Sa);Hs.position.x=ar-.69+Sa,Hs.position.y=li+.39+Sa*jt.rise,Jn.position.set(ar-.69+Sa,li+.11+Sa*jt.rise,.6),Jn.visible=Hs.visible=ut.loggia&&!ut.spoon,Hs.material.opacity=.54+.43*Math.sin(ae*3),Ye.forEach((zn,wa)=>{zn.visible=ut.loggia&&(!ut.spoon||!!U.path),zn.material.opacity=.39+.24*Math.sin(ae*2.1-wa)});let Jd=de==="wall"?pn:{x:Ei,y:ai(Ei)};ce.visible=de==="wall"&&!ut.cloth&&!U.path||de==="piazza"&&ut.mirrors===4&&!U.path,ce.position.set(Jd.x,Jd.y+.1,.14),ce.material.opacity=.61+.35*Math.sin(ae*3),L.forEach((zn,wa)=>zn(lt.levels[wa])),bt.forEach(({m:zn,idle:wa,strides:pm,perform:mm},Gf)=>{let tl=we((lt.band-(2-Gf)*.13)/.74,0,1),Vf=we((tl-.86)/.14,0,1),$d=tl*11.55+Vf*(.76+.21*Gf),Kd=Math.floor($d/.438)%4,Hf=tl>0&&tl<1,el=Hf&&Kd%2===0,nl=46.23+.78*Gf+$d,gm=Hf&&!el?.049:0,xm=ae&&!Hf&&Math.abs(U.x-nl)<14;zn.material.map=xm?mm(ae,lt.score):el?pm[Kd/2]:wa,zn.scale.set(el?1.68:1.72*716/732,el?1.61:1.72,1);let ym=.45+Vf*1.08,_m=we(Math.min(nl-Oe[0]+.75,Oe[1]+.75-nl)/.75,0,1);zn.position.set(nl,1.6+zn.scale.y/2+Vf*.056+gm*.45,ym-_m*.315),zn.userData.id=ut.concert?"encore":"trio"})}for(let{m:be,base:pn,proxy:sn,width:_r}of S){if(!be.parent.visible||be===fe&&(sn.visible=pn.visible=be.visible=!ut.indoors,ut.indoors))continue;be.rotation.y=ke.yaw,sn.rotation.y=Math.atan2(r.position.x-U.x,Tn.z*11),sn.material.map=be.material.map,sn.position.copy(be.position),sn.scale.copy(be.scale),pn.position.set(be.position.x,be.position.y-be.scale.y/2+.027,be.position.z);let Ss=be.position.x-U.x,vr=be.position.z-U.z,zf=Ss*_i+vr*Xs,va=Math.abs(Ss*Xs-vr*_i),kf=we((va-Math.abs(_r)*.27-.08)/.35,0,1),Ei=1-we((zf-.12)*3,0,1)*(1-kf);if(be.material.opacity=Ei,be.material.alphaTest=.45*Ei,be.visible=Ei>.03,pn.material.opacity=.48*Ei,be.userData.id==="trio"||be.userData.id==="encore"){let Ma=.5*be.scale.x*Math.abs(_i)+.064-be.position.z;if(Ma>0&&s.position.z>be.position.z){let ba=we(Ma/(s.position.z-be.position.z),0,.88);be.position.lerp(s.position,ba),be.scale.multiplyScalar(1-ba)}}}let Qc=de==="band"&&U.x>Oe[0]&&U.x<Oe[1],Of=ie==="pet";U.tentative=ie==="balance"&&lt.wonder,U.lookingUp=lt.wonder&&!U.walking;let qd=kt(Pt,U,se+pe,ke.yaw,Of),dm=Math.atan2(r.position.x-U.x,r.position.z-U.z);if(kt(te,U,se+pe,dm,Of),U.path||Qc){Of&&(Pt.position.x+=.059),U.path&&U.path!=="moon"&&(Pt.position.z-=.192);let be=Qc?1:U.path==="linen"?we(1-Math.abs(U.x-q.position.x),0,1):0,pn=we((.77*Math.abs(_i)-U.z+.294+be*.58)/(s.position.z-U.z),0,.26);Pt.position.lerp(s.position,pn),Pt.scale.multiplyScalar(1-pn)}Ht.position.set(U.x,se+pe+.024,U.z),te.visible=!lt.embroidery,Pt.visible=!lt.embroidery&&_n>.31,Pt.material.opacity=we((_n-.31)/.23,0,1),Pt.material.transparent=Pt.material.opacity<1,Pt.material.alphaTest=.47*Pt.material.opacity,Ht.visible=!U.path&&!Qc&&!lt.embroidery,Ht.material.opacity=qd?.09:.48,Yt.forEach((be,pn)=>{if(be.visible=Ht.visible&&qd,!be.visible)return;let sn=(pn?1:-1)*.407;be.material.opacity=.67,be.position.set(U.x+sn*Xs,se+pe+.026,U.z-sn*_i)}),ue.visible=!!U.path||Qc,ue.position.set(U.x,se+.023,.102),ue.material.opacity=lt.wonder?.91:.46+.31*Math.sin(ae*4),ue.scale.setScalar(lt.wonder?.71+.1*Math.sin(ae*5):.38),Le.forEach((be,pn)=>{let sn=(ae*.097+be.userData.phase)%1,_r=U.room?(U.room==="garden"?11:1)+10*(pn*.573%1):-4+66*(pn*.613%1),Ss=(U.room==="garden"?-6.8:.3)+6.5*Math.abs(Math.sin(pn*23));if(be.visible=U.room!=="shop"&&(!U.room||pn<13)&&Math.abs(_r-U.x)<14,!be.visible)return;let vr=U.room?se:la(_r);be.position.set(_r+Math.sin(ae+pn)*.36,vr+.021+(1-sn)*4.46,Ss+.26*Math.cos(ae+pn)),be.rotation.set(ae*1.24,pn+ae*.81,pn),be.scale.setScalar(.034*Math.min(1,(1-sn)*9,sn*9)),be.scale.y*=.22,be.scale.z*=.72}),e.render(i,s)}function jc(){for(let U of a)U.dispose();r.dispose(),e.dispose(),e.forceContextLoss()}let Bf;function um(...U){return Bf||(R=new qe,Bf=I1({renderer:e,bay:b,line:R,kit:I,pot:E,plaster:ot,bushes:pt}),R=i),St.frame(0,0,0,!1),ao(e),Bf(...U)}return{pick:le,project:Ve,draw:yr,dispose:jc,ride:um}}var I_=["w","a","s","d","arrowup","arrowleft","arrowdown","arrowright","q","e"],L_={up:"Climb the shadow",back:"Walk down the shadow",board:"Walk to the gate",switch:"Walk to the lemon tile",ring:"Walk to the bell",linen:"Cross the shadows",garden:"Walk up to the garden",parcel:"Climb to the parcel",off:"Walk to the paving"},Xr=matchMedia("(prefers-reduced-motion: reduce)").matches,pr=n=>document.getElementById(n),Hd=(n,t)=>{n.textContent!==t&&(n.textContent=t)};function tm({canvas:n,art:t,keys:e,sound:i,save:s,refresh:r,arrive:o,mode:a,ping:c,talk:h,story:u,names:f}){let d=Df(n,t),l,p,b,m,x,_,y,v=null,w=null,M=0,S=[],g,T=0,A=!1,C=pr("hotspots"),R=pr("walkControls"),N=pr("walkVerb"),B=pr("district");function F(Y,P){p=Y,b=P,l=Nc(p),l.dusk=cr(l)?1:0,l.runner=p.runner,l.camera=null,x=m=w=v=_=null,A=!1,y=!0,k(),n.hidden=!1,document.getElementById("game").classList.add("roaming")}function z(){x=m=l.crossing=null,A=!1,l.walking=!1,v!==null&&(Lc(l,v-l.lift),v=null),k()}function k(){p.high=l.path==="linen",p.position=Ed(l,v),p.x=p.high?Math.round(218+(l.x-di)*97):Math.round(we({home:(l.x+4)*143,wall:(l.x-8)*117,piazza:(l.x-22)*75,band:(l.x-44)*88}[p.area]||l.x*115,65,1590))}function Z(Y,P){l.joined=zr(p.line).joined||p.cloth,S=D1(l,p,P,Y),g=null,R.hidden=!1,C.replaceChildren();for(let J of S){let tt=document.createElement("button");tt.type="button",tt.className="pointTown"+(J.primary?" urge":""),tt.setAttribute("aria-label",J.label);let Mt=document.createElement("span");Mt.textContent=J.label,tt.append(Mt),tt.onclick=()=>at(J.action||J),tt.hidden=!0,C.append(tt),J.button=tt}n.setAttribute("aria-label",f[p.area]),l.camera&&qt()}function ht(){k(),r(),s()}function vt(Y){w=Y}function ot(Y){_==="encore"&&(_=null),gs(l)||(l.crossing=null),w=null,y=!1,l.yaw=Cc(l,l.yaw+Y)}function Et(Y,P,J){l.crossing=null;let tt=Dc(l,Y,P,Zi(p));l.path&&(tt.x=we(Y,...fa(l)),tt.z=.28),x={...tt,then:J},e.clear()}function rt(Y){let P=S.find(J=>J.id===Y);P&&at(P)}function gt(){v=l.lift?0:1,i.note(2,0,.5),i.spot(12.8,.56,.43),k(),s()}function K(Y,P){Cd(l,p,Y)&&(i.step(!0),ht(),P?P():Et(l.x+(Y==="car"?1.48:1.16),.28))}function X(Y){let{id:P}=Y;if(_=P,y=Y.road,!Y.road){if(vt(Y.view),l.path==="car"||ci(l)){if(["switch","back","up"].includes(P)){if(P==="up"&&l.path==="gold"&&co(p)){l.heading=-Math.PI/2,u("awning",J=>{l.preview=J},()=>X(Y));return}wd(l,p)&&(i.note({silk:0,gold:1,moon:2,car:4}[l.path],0,.61),P==="switch"&&i.song("nocturne",.65),l.path==="car"&&i.song("echo",.65),ht(),P==="switch"&&u("borrow"),l.path==="car"&&p.spoon&&c("There\u2019s the bell. One ride down, then home.",3.3));return}if(P==="ring"){gt();return}if(P==="board"||P==="parcel"){u(P);return}}if(P==="down"||P==="off"){Rd(l)&&(i.step(!1),ht(),Et(l.x,2.17));return}if(P==="call"){gt();return}if(P==="climb"){K("car");return}if(P==="train"){if(!p.visits.includes("station")&&p.mirrors===4){h([l.lift?"The bell by the print shop calls the car down.":"Look! The car\u2019s shadow comes right down to the paving."]);return}u(P);return}if(p.area==="wall"){if(!l.path&&["linen","slope","garden"].includes(P)){if(p.crank!==8){u("lookUp");return}K("linen",P==="slope"?null:()=>rt(P));return}if(l.path&&P==="linen"){l.joined?u("takeCloth"):u("line",()=>rt("linen"));return}if(P==="cat"&&(l.petSide=-1),l.path&&P==="garden"){u(P);return}}if(P==="table"&&p.spoon){u("supper");return}if(P==="echo"){u(P);return}if(P.startsWith("gallery-")){u("gallery",P.slice(8));return}Y.go&&Y.go()}}function at(Y){if(!Y||a()!=="world"||v!==null)return;if(Y.approach){vt(Y.view),Et(Y.stand,Y.near);return}let{id:P}=Y;p.area==="wall"&&!l.path&&p.crank===8&&["garden","linen"].includes(P)&&(Y={...Y,stand:di,near:.87}),Y.road?vt(-Math.sign(Y.stand-l.x)*Math.PI/2):(l.path||P==="lead"||P==="echo"||P==="climb"||["slope","linen","handle","table","rosa","encore"].includes(P))&&vt(Y.view),Et(Y.stand,Y.near,()=>{!Y.road&&Math.hypot(l.x-Y.x,l.z-Y.z)>.1&&(l.heading=oo(l,Y)),X(Y)}),Y.road&&(x.arrivalView=Y.view)}function j(){x||v!==null||(g?at(g):l.walking||c("Walk closer or click a marker.",2.1,!0))}function xt(Y,P){return Y==="shift"?(A=!0,!0):P?(j(),!0):I_.includes(Y)?(document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),Y==="q"||Y==="e"?ot(Y==="q"?.07:-.07):(gs(l)||(l.crossing=null),x=w=_=null,y=!1),e.add(Y),!0):!1}function wt(Y){let P=(Wt,Xt)=>Number(e.has(Wt))-Number(e.has(Xt)),J=P("q","e");if(J&&ot(Y*J*1.62),w!=null){let Wt=x?.arrivalView,Xt=Wt==null?0:we(1-Math.abs(x.x-l.x)/4.6,0,1),I=Xt?w+hn(Wt-w)*Xt:w,E=hn(I-l.yaw);l.yaw=hn(l.yaw+we(E,-Y*4.2,Y*4.2)),(Math.abs(E)<.031||Xr)&&(l.yaw=I,Wt==null&&(w=null))}if(v!==null){Lc(l,we(v-l.lift,-Y*.48,Y*.48)),v===l.lift&&(v=null,i.note(4,0,.4),ht(),!l.lift&&!l.path&&c("The shadow touches the paving.",3));return}let tt=P("d","a")+P("arrowright","arrowleft"),Mt=P("w","s")+P("arrowup","arrowdown"),Q={x:l.x,z:l.z},yt=gs(l);if(x){let Wt=x.x-l.x,Xt=x.z-l.z;if(!l.room&&Zi(p)){let[$,it]=Oe,ft=l.x<=$&&x.x>$?$:l.x>=it&&x.x<it?it:null;ft!==null&&l.z>1.02?(Wt=ft-l.x,Xt=.82-l.z):yt&&(Xt=0)}let I=Math.hypot(Wt,Xt),E=Y*(l.path?2.34:I>4.3?4.72:3.37);if(I>0){let $=Math.min(E,I)/I;lo(l,l.x+Wt*$,l.z+Xt*$,Zi(p))}}else Ad(l,tt,Mt,Y*(l.path?2.34:3.37),Zi(p));let Lt=Math.hypot(l.x-Q.x,l.z-Q.z);if(l.walking=Lt>1e-4,l.walking){let Wt=!l.path&&!l.room?.47:0,Xt=l.x+(l.x>Q.x?Wt:0),I=Q.x+(l.x<Q.x?Wt:0);l.slope=Math.sign(kr({...l,x:Xt})-kr({...l,x:I})),l.heading=yt||gs(l)?Math.sign(l.x-Q.x)*Math.PI/2:oo(Q,l);let E=Math.floor(l.distance/.471);l.distance+=Lt,Math.floor(l.distance/.471)!==E&&i.step(!!l.path||yt)}else(tt||Mt)&&(l.heading=Math.atan2(tt,Mt)-l.yaw);if(!l.room&&!p.concert&&Zi(p)&&(b.band=we((l.x-Oe[0])*.74/11.55,0,.46),l.x>=Oe[1])){x=null,l.walking=!1,vt(-.38),k(),u("cross");return}let G=ca(l);if(G!==p.area&&(p.area=G,k(),o(G),r()),a()==="world"&&!p.walkedShadow&&(l.path==="linen"&&l.x>=di+.94||gs(l)&&l.x>Oe[0]+.98)){l.heading=Math.PI/2,l.yaw=0,w=null,k();let Wt=l.path==="linen";u("balance",Xt=>Et((Wt?di:Oe[0])+2.75,Wt?.28:.33,()=>{y=!0,Xt()}));return}if(x&&(Math.hypot(x.x-l.x,x.z-l.z)<.014||Lt<1e-6&&Y>0)){x.arrivalView!=null&&w!=null&&vt(x.arrivalView);let Wt=x.then;x=null,l.walking=!1,k(),s(),Wt?.()}(l.walking||J)&&T-M>.77&&(k(),s(),M=T)}function Ut(Y){l.yaw=Cc(l,l.yaw);let P=a()==="talk"&&p.area==="band"&&!p.concert&&!b.wonder,J=a()==="rig"||P,tt=a()==="crank",Mt=J||tt,Q=l.room?0:we(Math.min(l.x-8,44-l.x)/2,0,1),yt=l.path?7.62:5.54+.57*Q,Lt=l.x,G=kr(l),Wt=l.z,Xt=l.yaw,I=.243-.021*Q;if(!l.room&&!l.path){let ft=we(Math.min(l.x-9,23-l.x)/2,0,1)*we(Math.cos(Xt)*1.6,0,1);yt+=(8.45-yt)*ft,I+=(.21-I)*ft}if(l.path&&(I=.233),(ci(l)||l.path==="car"&&p.loggia&&l.lift===1)&&(yt=10.32,I=.215,Math.abs(Math.sin(Xt))<.34&&(Lt+=(35.23-l.x)*.62*(1-Math.abs(Math.sin(Xt))/.34))),b.wonder&&(yt=4.98,I=.197,l.path==="linen"&&(Xt=1.32,Lt-=.46,Wt+=1.36)),J&&(Lt=53.58,Wt=.18,yt=12.15,G=1.55,I=.136,Xt=0),gs(l)&&!b.wonder&&(yt=8.34,I=.257),!l.room&&p.mirrors===4&&!l.path){let ft=we(Math.min(Lt-27.5,43-Lt)/2,0,1);yt+=(7.36-yt)*ft,I+=(.181-I)*ft}if(a()==="line"&&(Lt=17.17,Wt=.2,yt=7.56,G=2.08,I=.203,Xt=0),a()==="awning"&&(Lt=32.35,Wt=.28,yt=10.88,I=.252,Xt=0),tt&&(Lt=16.07,Wt=.18,yt=10.66,G=.93,I=.064,Xt=0),!l.room&&p.concert&&!Xr){let ft=we(1-Math.abs(l.x-Oe[1])*.46,0,1)*we((3.65-l.z)*.65,0,1)*we(1.95-Math.abs(Xt+.38)*3,0,1);Lt+=ft*1.36}let E=_==="encore"&&!x&&!Xr;E&&(Lt=59.23,yt=3.33,I=.203),a()==="echo"&&(Lt=-1.33,Wt=0,yt=5.42,G=-1.6,I=.255,Xt=0);let $=b.wonder&&l.path==="linen"?2.16:a()==="echo"?2.34:Mt?2.11:yt*.336+1.14,it=Rc(Lt,G,Wt,Xt,I,yt,$,!l.room&&!Ec(l)&&!Mt&&a()!=="echo",l.room);if(b.embroidery){l.camera={x:-.55,y:-.77,z:3.63,pitch:.18,yaw:Math.PI};return}if(!l.camera||Xr||Ec(l)&&(l.camera.z<.2||Math.abs(hn(Xt-l.camera.yaw))>.53))l.camera=it;else{let ft=1-Math.exp(-Y*(E?4.8:10));for(let Vt of["x","y","z","pitch"])l.camera[Vt]+=(it[Vt]-l.camera[Vt])*ft;l.camera.yaw=hn(l.camera.yaw+hn(Xt-l.camera.yaw)*ft)}}function qt(){let Y=d.project(l.x,kr(l)+1.09,l.z,"player");for(let tt of S){let Mt=d.project(tt.x,tt.y,tt.z,tt.id),Q=tt.button,yt=Mt.visible&&Mt.x>2.4&&Mt.x<97.6&&Mt.y>11.7&&Mt.y<87&&v===null;if(tt.visible=yt,Q.hidden=!yt,yt){let Wt=Math.abs(Y.x-Mt.x)<2.45&&Math.abs(Y.y-Mt.y)<6;Q.style.left=Mt.x+"%",Q.style.top=(Wt?Y.y-9:Mt.y)+"%",Q.classList.toggle("east",Mt.x>82),Q.classList.toggle("west",Mt.x<18)}let Lt=!!l.path&&!(tt.id==="linen"&&!l.joined)&&Ud(l,tt)>Fd&&L_[tt.id],G=Lt||tt.label;(tt.action||tt).label!==G&&(tt.action=Lt?{...tt,label:G,approach:!0}:null,Hd(Q.firstChild,G),Q.setAttribute("aria-label",G))}let P=L1(l,S,y,_);g=P?.action||P,C.classList.toggle("inspect",A);let J=x?"Walking\u2026":v!==null?"Carriage in motion":g?.label;Hd(B,cr(l)?"The moonlit piazza":f[p.area]),pr("walkUse").hidden=!J,Hd(N,J||""),pr("walkUse").disabled=!!x||v!==null;for(let tt of S)tt.button.classList.toggle("closeTo",tt===P&&!x&&!l.walking)}function It(Y,P){T=P,(a()==="world"||a()==="stride")&&wt(Y),p.area==="piazza"&&i.water(.045+.58*Math.exp(-((l.x-24.3)**2+(l.z-.42)**2)/18)),!(a()==="platform"||a()==="loggia")&&(l.dusk+=(Number(cr(l))-l.dusk)*Math.min(1,Y*(Xr?30:4)),l.runner+=we(p.runner-l.runner,-Y*6,Y*6),(Xr||l.path==="moon"||l.preview)&&(l.runner=p.runner),p.area==="wall"&&(l.x>10.45||p.peek)&&(b.cat=Xr?1:Math.min(1,b.cat+Y*.74)),Ut(Y),d.draw(l,p,b,Xr?0:P,a()),a()==="world"&&qt())}function pt(Y){let P=n.getBoundingClientRect();return d.pick((Y.clientX-P.left)*2/P.width-1,1-(Y.clientY-P.top)*2/P.height)}return n.onpointerdown=Y=>{!Y.isPrimary||a()!=="world"||(n.setPointerCapture(Y.pointerId),m={x:Y.clientX,y:Y.clientY,moved:!1})},n.onpointermove=Y=>{!m||!Y.isPrimary||!m.moved&&Math.hypot(Y.clientX-m.x,Y.clientY-m.y)<5||(m.moved=!0,ot((Y.clientX-m.x)*4.22/n.clientWidth),m.x=Y.clientX)},n.onpointerup=Y=>{if(!m||m.moved||a()!=="world"||v!==null)return;let P=pt(Y);if(p.area==="wall"&&!l.path&&P==="cat")rt(p.crank===8?"slope":"linen");else if(typeof P=="string"&&S.some(J=>J.id===P))rt(P);else if(P&&typeof P!="string"&&!l.path)_=null,y=!1,Et(P.x,P.z);else if(l.path){let J=n.getBoundingClientRect(),[tt,Mt]=fa(l);Et(Y.clientX<J.left+J.width*.5==Math.cos(l.yaw)>0?tt:Mt,.28)}m=null},n.onlostpointercapture=()=>{m=null},n.onclick=()=>{["talk","balance","release","pet"].includes(a())&&u("advance")},pr("walkUse").onclick=j,pr("turnL").onclick=()=>ot(.32),pr("turnR").onclick=()=>ot(-.32),{enter:F,pause:z,sync:k,update:Z,key:xt,tick:It,highlight:rt,guide:()=>rt(S.find(Y=>Y.primary)?.id),ride:d.ride,lookout:(Y,P)=>b1(d,Y,P,i,p),release:()=>{A=!1}}}function Nf({box:n,group:t,plane:e,surface:i}){let s=u=>new Se({map:i(224,280,f=>{f.translate(112,12),f.scale(2,2),u(f)}),alphaTest:.38,side:ge}),r=s(u=>{u.fillStyle="#392138",u.fill(new Path2D("M-18 17a18 18 0 1 0 36 0a18 18 0 1 0-36 0M-27 16a10 10 0 1 0 20 0a10 10 0 1 0-20 0M-13 29L-31 85Q-2 90 33 85L13 29Z M-49 45L-47 56L0 43L47 56L49 45L0 32Z")),u.fillStyle="#ed2919",u.fill(new Path2D("M-16 29L23 29L-11 39L-55 30L-38 20Z")),u.strokeStyle="#ff946c",u.lineWidth=2,u.stroke(new Path2D("M-47 29L-25 31L-11 35L14 30"))}),o=[!1,!0].map(u=>s(f=>{f.translate(0,5),f.fillStyle="#392138",f.fill(new Path2D("M-6 0H6L0 38H-12Z")),f.translate(-6,39),window.Sunset.paperFoot(f,-1,u,!1)})),a=[];function c(u,f){let d=t(0,0,0,u);e(0,-32,0,56,70,r,d).castShadow=!0,n(0,2,1,3,9,3,15049796,d);for(let l of[-1,1]){let p=t(l*6.5,-40,.5,d),b=e(0,-29.5,0,-l*56,70,o[1],p);b.castShadow=!0,l<0&&a.push({body:d,hinge:p,foot:b,missing:f})}}function h(u,f){for(let{body:d,hinge:l,foot:p,missing:b}of a)l.rotation.z=u*1.1,d.rotation.z=-.03+u*.09,p.material=o[b&&!f?0:1]}return{hang:c,pose:h}}var xi=Math.PI,Yr=xi/2,em=n=>Math.min(1,Math.max(0,n)),D_=(n,t,e)=>n+(t-n)*e;function nm(n){let{root:t,box:e,ball:i,cyl:s,plane:r,tex:o,mat:a,contact:c,mark:h,group:u,round:f,surface:d}=n,l=a(16768680,o("calce")),p=a(16772557,o("calce",65,127,727,822)),b=a(16767916,o("booth",388,615,719,160)),m=a(16768940,o("booth",224,506,695,67)),x=a(11396316,o("booth",434,27,706,404)),_=a(16640464,o("atelier",528,727,921,22)),y=a(16777215,o("atelier",241,319,78,76)),v=a(16777215,o("atelier",1649,313,85,81)),w=a(15246137,null,{roughness:.32,metalness:.28}),M=d(384,64,H=>{let _t=H.createLinearGradient(0,0,384,0);for(let[Ot,ce]of[[0,"#9c4927"],[.1,"#f3af5c"],[.2,"#d45319"],[.32,"#90341f"],[.44,"#f3821d"],[.47,"#ffdd86"],[.51,"#f78223"],[.66,"#a5381d"],[.78,"#cf6334"],[.93,"#ffbd6e"],[1,"#9c4927"]])_t.addColorStop(Ot,ce);H.fillStyle=_t,H.fillRect(0,0,384,64);for(let Ot=0;Ot<47;Ot++)H.fillStyle=Ot%2?"#86200619":"#ffb96427",H.fillRect(Ot*41%384,Ot*23%64,94,1)}),S=a(16772307,M,{roughness:.38,metalness:.24}),g=a(16773078,null,{roughness:.36}),T=2184315,A=1532262,C=14915393,R=3484722,N=12132646,B=16768672,F=16762985,z=6433565,k=16774363,Z=(H,..._t)=>new Se({map:o(H,..._t),alphaTest:.4,side:ge}),ht=H=>new Se({color:H,side:ge});function vt(H,_t,Ot=0,ce=0,Me=0,He=t){return n.mesh(H,Ot,ce,Me,_t,He)}function ot(H,_t,Ot,ce,Me,He){return vt(new wn(ce.map(([_e,en])=>new Dt(_e,en)),28),Me,H,_t,Ot,He)}function Et(H,_t,Ot,ce,Me,He,_e){return vt(new oe(ce,Me,6,28),He,H,_t,Ot,_e)}function rt(H,_t,Ot,ce){let Me=new si(H.map(He=>new W(...He)));return vt(new ri(Me,Math.max(5,H.length*3),_t,7),Ot,0,0,0,ce)}function gt(H,_t,Ot,ce,Me,He,_e){let en=new mn(H.map(([Ye,ti])=>new Dt(Ye,ti)));return vt(new Un(en,{depth:_t,bevelEnabled:!1}),Ot,ce,Me,He,_e)}function K(H,_t,Ot=0,ce=850){e((H+_t)/2,(Ot+ce)/2,-26,_t-H,ce-Ot,52,p),Ot||(e((H+_t)/2,14,5,_t-H,28,10,A),e((H+_t)/2,30,8,_t-H,5,16,_))}function X(H,_t,Ot){let Me=Ot<100?22:29,He=[[Ot,Ot],[-Ot,Ot],[-Ot,0]];for(let _e=1;_e<=15;_e++)He.push([-Ot*Math.cos(_e*xi/15),Ot*Math.sin(_e*xi/15)]);gt(He,51,14850913,H,_t,-52);for(let _e=0;_e<15;_e++){let en=_e*xi/15,Ye=en+xi/15-.01,ti=Ot+Me+(_e===7?9:0),li=[[Ot,en],[ti,en],[ti,Ye],[Ot,Ye]].map(([Jn,Wn])=>[Jn*Math.cos(Wn),Jn*Math.sin(Wn)]);gt(li,22,[15973509,16238993,15378549,16767650][_e%4],H,_t,-4)}for(let _e of[-1,1]){let en=H+_e*(Ot+Me*.5);e(en,_t/2,3,Me,_t,19,15973765),e(en,_t/2,14,Me*.7,_t,8,16768677);for(let Ye of[0,_t-31])e(en,Ye+15,11,Me+9,29,29,14322010),e(en,Ye+31,12,Me+15,9,39,B)}}K(-55,24),K(24,194,439),K(194,562),K(562,1116,0,221),K(562,1116,564),K(1116,1340),K(1340,1632,507),K(1632,1727),X(109,354,85),X(1486,361,146);for(let H of[625,762])e(836,H,26,1672,42,71,b),e(836,H-21,41,1672,8,51,m);for(let H of[66,335,655,981,1306,1601])e(H,663,208,39,50,483,b),e(H,603,30,43,31,73,m),e(H,620,87,34,27,112,b).rotation.x=-.53;let at=new Se({colorWrite:!1,depthWrite:!1,side:ge});function j(H,_t,Ot,ce,Me,He){let _e=r(_t,Ot,ce,Me,He,at,H);_e.castShadow=_e.receiveShadow=!1}let xt=u(0,0,0);j(xt,109,184,3,162,368),e(37,-18,-310,406,36,626,b,xt),e(-97,363,-336,48,741,673,l,xt),e(28,372,-607,377,765,49,l,xt),e(208,370,-316,42,750,549,b,xt);for(let H=0;H<13;H++){let _t=(H+1)*32,Ot=39-47*H;if(e(66,_t/2,Ot,255,_t,48,b,xt),e(66,_t,Ot+1,258,9,55,m,xt),e(66,_t-4,Ot+26,255,4,5,C,xt),H%2===0){let ce=ot(153,_t,Ot,[[8,0],[8,8],[5,14],[9,46],[4,65],[4,89],[8,94],[7,108]],b,xt);ce.rotation.y=H}}rt([[153,137,50],[153,532,-525]],9,m,xt),i(153,143,50,13,13,13,w,xt),h(109,xt,110,142,37),c(97,.5,54,154,64);let wt=u(243,497,38);rt([[0,39,-39],[0,61,1],[0,68,47],[0,28,47]],4,R,wt),s(0,34,47,8,33,27,R,wt),s(0,-4,47,26,18,48,ht(16768140),wt);for(let H of[-1,1])e(20*H,-3,58,4,49,5,R,wt).rotation.z=-H*.14;s(0,-28,47,26,13,9,R,wt),i(0,-39,47,8,9,8,w,wt);let Ut=d(128,128,H=>{let _t=H.createRadialGradient(64,64,8,64,64,64);_t.addColorStop(0,"#ffeda3b5"),_t.addColorStop(.38,"#ffb94069"),_t.addColorStop(1,"#ff982300"),H.fillStyle=_t,H.fillRect(0,0,128,128)}),qt=new Se({map:Ut,transparent:!0,depthWrite:!1,blending:fi});r(0,-2,84,196,196,qt,wt);let It=u(284,0,4);e(0,193,3,118,386,10,b,It),e(0,186,11,101,365,7,R,It),e(0,389,15,137,15,39,m,It);let pt=u(-51,0,20,It);pt.rotation.y=-.99,e(51,183,0,102,365,15,x,pt);for(let H of[91,264])e(51,H,8,81,153,6,_,pt),e(51,H,12,65,138,10,A,pt);i(90,170,18,8,8,9,w,pt);let Y=u(20,241,39,It);Y.rotation.z=-.11,rt([[-20,50,0],[-15,71,0],[14,71,0],[22,52,0]],4,z,Y),e(0,74,-7,10,11,31,w,Y),e(0,0,0,58,111,33,N,Y);for(let H of[-1,1])e(0,H*37,0,60,10,36,8790308,Y),e(0,H*37,19,16,12,4,w,Y);e(0,4,19,38,24,3,B,Y),rt([[23,49,16],[39,27,16],[36,-21,15]],2.5,N,Y),Et(36,-27,15,6,2,w,Y),e(36,-41,15,4,19,4,w,Y),e(33,-47,15,10,5,5,w,Y);for(let H of[0,1,2])e(-27+H*6,223,27,5,141,9,F,It).rotation.z=.1;c(307,1,77,64,62),h(286,It,301,242,79);let P=Z("marina");for(let H of[-1,0,1])r(737+H*2840,337,-742,2840,1362,P).scale.x*=H?-1:1;let J=u(1486,0,-6);e(0,-12,-245,781,24,500,14058849,J);for(let H=-7;H<=7;H++){let _t=H*54;ot(_t,0,-340,[[12,0],[12,9],[7,17],[8,25],[16,43],[14,65],[6,86],[6,102],[13,108],[13,116]],B,J)}e(0,118,-340,822,18,41,16768420,J),e(0,131,-340,822,12,53,k,J),e(0,5,-22,292,11,55,B,J);for(let H of[-1,1]){let _t=u(142*H,0,1,J);_t.rotation.y=-H*1.38,e(-H*68,178,0,136,355,15,A,_t);for(let Ot of[10,122])e(-H*Ot,178,10,18,350,8,_,_t);for(let Ot of[71,245]){e(-H*66,Ot,7,99,131,10,x,_t);for(let ce=0;ce<8;ce++)e(-H*66,Ot+14*ce-49,13,95,12,5,_,_t).rotation.x=.36}i(-H*119,148,20,8,8,8,w,_t)}j(J,0,187,6,284,374),h(1485,J,1486,167,8);let tt=u(1325,242,44);e(-14,0,-11,56,18,14,b,tt),e(1,0,3,64,7,8,w,tt),i(27,9,3,6,14,6,w,tt),rt([[-47,215,2],[-54,44,3],[-44,-22,5],[19,1,8]],2.5,z,tt),rt([[10,-2,5],[31,19,4],[43,7,6],[40,-11,7],[12,0,5]],4,N,tt);let Mt=u(839,220,5);for(let H of[-1,1]){e(270*H,172,-6,19,340,41,b,Mt);let _t=u(259*H,0,-2,Mt);_t.rotation.y=-H*1.94;for(let Ot of[0,104])e(-H*Ot,171,0,9,333,16,m,_t);for(let Ot of[8,120,230,333])e(-H*52,Ot,0,107,9,14,m,_t)}e(0,343,0,591,25,56,b,Mt),e(0,-2,21,609,19,120,m,Mt),e(0,-14,59,620,9,55,B,Mt),e(0,371,42,634,8,9,w,Mt);for(let H of[-1,1])i(319*H,371,42,11,11,11,w,Mt);function Q(H){let _t=new ne(1,1,32,22),{position:Ot,uv:ce}=_t.attributes;for(let _e=0;_e<Ot.count;_e++){let en=ce.getX(_e),Ye=1-ce.getY(_e),ti=Math.cos(en*9*xi+.6*Ye),li=272+11*Ye-31*Math.cos(Ye*xi*1.5)+(en-.5)*(103-57*Math.sin(Ye*xi));Ot.setXYZ(_e,li*H,362-(H<0?232:337)*Ye-32*en*Ye,47+12*ti+23*Ye),ce.setXY(_e,en,Ye)}H>0&&_t.index.array.reverse(),_t.computeVertexNormals();let Me=a(16773076,o("atelier",520,74,39,170),{side:ge});vt(_t,Me,0,0,0,Mt);for(let _e=-2;_e<=2;_e++)Et(H*(244+_e*18),365,42,10,2.2,w,Mt).rotation.y=Yr;let He=u(H*291,157,74,Mt);He.rotation.z=-H*.24,e(0,0,0,58,7,6,C,He),e(0,6,0,57,4,5,B,He),s(H*20,-21,0,3,9,33,C,He)}Q(1),Q(-1);let yt=u(852,489,-65),Lt=Nf(n);for(let H of[-1,1]){let _t=u(0,0,0,yt);_t.rotation.y=-.18*H,e(H*101,9,0,207,8,8,m,_t),rt([[193*H,9,0],[213*H,19,-4],[219*H,70,0]],3,w,_t),e(H*219,70,0,23,8,21,b,_t);for(let Ot=0;Ot<3;Ot++){let ce=u((39+65*Ot)*H,0,6,_t);Lt.hang(ce,H<0&&Ot===0)}}let G=u(1050,275,-77);e(-28,-29,0,156,9,18,b,G);for(let H of[-74,38])e(H,-36,24,13,14,63,w,G),e(H,-50,8,9,31,10,w,G);r(0,30,23,111,111,qt,G),s(0,0,0,18,22,36,w,G),s(0,32,0,17,15,33,ht(16771217),G),s(0,59,0,7,25,20,w,G),i(0,71,0,8,7,8,w,G);for(let H of[-1,1])e(H*15,34,2,4,42,4,R,G);let Wt=a(16639686,o("atelier",520,539,297,34)),Xt=a(9426136,o("atelier",540,543,109,24)),I=u(827,0,235);e(0,78,-1,599,148,157,x,I),e(0,14,1,609,14,160,_,I);for(let H of[-221,-74,74,221]){e(H,72,80,143,80,13,_,I),e(H,70,88,120,58,6,A,I),e(H,70,91,105,45,5,Xt,I);for(let _t of[-1,1])i(H+56*_t,71,92,3,3,2,w,I);e(H,131,80,144,30,15,Wt,I),i(H,130,90,9,4,5,w,I)}for(let H of[-290,-147,0,147,290])e(H,82,84,9,121,12,_,I),e(H,32,85,15,14,16,m,I);e(0,149,0,606,10,169,b,I),f(0,161,0,618,18,185,5,m,I),e(0,158,94,611,4,3,F,I),c(819,0,253,418,170);let E=a(16773076,o("workshop",151,327,43,105));e(-140,153,94,67,16,13,m,I);let $=new ne(1,1,22,15);for(let H=0;H<$.attributes.position.count;H++){let _t=$.attributes.uv.getX(H),Ot=$.attributes.uv.getY(H),ce=Math.sin(_t*xi*7+Ot*.7);$.attributes.position.setXYZ(H,_t*85+Ot*11,(1-Ot)*9*Math.cos(_t*4)+103*Ot,ce*5+Math.sin(Ot*xi)*7)}$.computeVertexNormals(),vt($,E,-193,53,106,I);let it=u(443,0,182);e(0,85,0,156,162,271,14258783,it);for(let H of[-1,1])e(H*72,76,142,15,140,20,B,it);f(0,78,137,126,112,14,6,R,it),f(0,73,146,98,73,11,5,2499377,it),e(0,69,153,82,55,6,4859422,it),e(0,117,156,85,6,12,w,it);for(let H=0;H<4;H++)i(-42+H*27,77,155,6,4,3,R,it);f(0,156,2,180,17,285,4,R,it);for(let H=-1;H<=1;H++)Et(0,167,H*86,32,3,2434092,it).rotation.x=Yr;c(423,0,245,152,150);let ft=u(437,170,251);ot(0,0,0,[[0,0],[40,0],[47,6],[50,54],[51,57],[0,57]],S,ft);for(let H of[6,51,57])Et(0,H,0,H<10?47:50,1.9,w,ft).rotation.x=Yr;for(let H of[-1,1])rt([[H*46,43,14],[H*65,46,16],[H*68,47,-12],[H*46,42,-15]],3,w,ft);ot(0,56,0,[[51,0],[52,3],[33,10],[12,14],[0,14]],w,ft),i(0,74,0,9,7,9,R,ft),h(437,ft,437,232,290);let Vt=d(64,128,H=>{let _t=H.createRadialGradient(32,64,0,32,64,42);_t.addColorStop(0,"#fffedc9c"),_t.addColorStop(1,"#fff3e400"),H.fillStyle=_t,H.fillRect(0,0,64,128)}),$t=Array.from({length:6},()=>r(0,0,0,44,88,new Se({map:Vt,transparent:!0,depthWrite:!1}),ft)),Tt=u(446,0,4);for(let H=0;H<5;H++)for(let _t=0;_t<3;_t++)e(-83+42*H,224+_t*42,0,41,41,12,(H+_t)%2?y:v,Tt);e(0,347,19,203,6,23,w,Tt);for(let[H,_t]of[[-55,34],[5,22],[58,28]]){let Ot=u(H,277+_t*.26,39,Tt);Ot.rotation.z=H*.003,e(0,41,0,8,57,6,b,Ot),Et(0,64,0,7,2,w,Ot),s(0,0,0,_t,_t*.84,15,S,Ot).rotation.x=Yr,Et(0,0,9,_t,2,w,Ot),Et(0,0,8,_t*.74,1,15108678,Ot)}let At=u(0,65,0,Tt);e(0,392,83,207,37,175,m,At),e(0,374,85,219,11,191,b,At),e(0,409,76,219,11,182,B,At),gt([[-96,0],[96,0],[44,139],[44,147],[-44,147],[-44,139]],142,16768689,0,414,0,At),e(0,550,70,101,13,156,b,At),e(0,466,146,59,59,9,v,At);for(let H of[-1,1])e(H*71,479,144,7,132,8,B,At).rotation.z=H*.365;let Gt=u(594,271,40);Gt.rotation.y=-.06,f(0,0,-3,131,86,47,12,b,Gt),f(0,0,19,124,81,9,8,w,Gt),e(0,0,24,119,75,3,a(16777215,o("workshop",146,678,433,244)),Gt);for(let H of[-1,1])i(H*41,-23,30,7,7,5,w,Gt);let fe=i(29,10,27,16,16,2,new Se({color:16768900,transparent:!0,opacity:.6}),Gt);h(585,Gt,590,281,71);let V=u(759,0,134);r(0,186,0,173,386,Z("supper",50,76,326,740),V).castShadow=!0,h(761,V,791,282,148);let nt=u(724,173,276);i(0,10,0,42,15,27,13463075,nt),i(0,15,0,40,14,24,15639368,nt);for(let H of[-17,0,17])i(H,25,0,4,3,15,16768931,nt).rotation.y=-.53;h(725,nt,725,188,306),c(837,170,260,137,63),f(828,175,246,144,9,107,4,m);let ct=Array.from({length:3},(H,_t)=>{let Ot=u(785+_t*33,180,226+_t%2*25);return ot(0,0,0,[[0,0],[9,0],[16,7],[17,16],[13,24],[4,28],[2,34],[0,34]],_t===1?14918237:15842676,Ot),i(-7,19,13,3,6,2,16768410,Ot),s(0,33,0,1,3,7,z,Ot),Ot}),Rt=u(833,183,284);e(-26,0,0,43,4,9,b,Rt),gt([[-5,-6],[66,4],[36,12],[-5,12]],2,12701395,0,0,0,Rt).rotation.x=Yr,Rt.rotation.y=.04;let Zt=u(1011,170,216);h(1008,Zt),f(0,3,0,177,9,102,4,g,Zt),f(0,8,0,148,5,82,2,6786448,Zt),rt([[4,0,-47],[4,68,-47],[4,76,-10],[4,57,3]],5,w,Zt);for(let H of[-1,1])s(H*24,13,-44,7,9,21,w,Zt),e(H*24,25,-44,26,5,5,g,Zt);let q=i(4,50,3,2,4,2,13232889,Zt),Nt=u(1e3,181,279);for(let H=-1;H<2;H++){let _t=u(H*64,20,0,Nt);_t.rotation.x=.41,s(0,0,0,30,26,6,g,_t).rotation.x=Yr,Et(0,0,3,26,2,A,_t),H===1&&(gt([[-15,-6],[15,-6],[10,-12],[-11,-12]],1,A,0,0,4,_t),gt([[-3,13],[-3,-4],[-14,-4]],1,A,0,0,4,_t),gt([[3,10],[3,-4],[12,-4]],1,A,0,0,4,_t),e(0,4,5,1.3,24,1,A,_t));for(let Ot of[-1,1])e(Ot*12,-16,8,4,16,5,m,_t)}h(1008,Nt,1008,205,288);let mt=u(1209,0,213);f(0,61,0,135,118,147,7,g,mt);for(let H of[13,107])e(0,H,0,139,8,151,A,mt);f(0,127,0,151,21,157,5,m,mt);let Bt=d(256,128,H=>{H.fillStyle="#205461",H.textAlign="center",H.textBaseline="middle",H.font="italic bold 64px Georgia",H.fillText("Farina",128,66),H.strokeStyle="#976532",H.lineWidth=3,H.beginPath(),H.ellipse(128,64,121,49,0,0,xi*2),H.stroke()});r(0,62,75,118,61,new Se({map:Bt,transparent:!0,depthWrite:!1}),mt),c(1211,.4,229,128,136),h(1200,mt,1200,104,286);let zt=u(1219,0,51);for(let H of[265,403,522]){e(0,H,0,169,14,99,m,zt),e(0,H-7,47,175,9,14,b,zt);for(let _t of[-1,1])e(_t*61,H-30,-17,14,12,63,b,zt).rotation.x=-.73}let Ct=o("workshop",884,826,128,111);Ct.wrapS=Sn,Ct.repeat.x=3;let Jt=a(16773072,Ct);for(let[H,_t,Ot,ce]of[[-25,410,0,1.05],[31,410,16,.6],[22,529,0,.94]]){let Me=u(H,_t,Ot,zt);Me.scale.setScalar(ce),ot(0,0,0,[[0,0],[24,0],[23,5],[29,29],[24,50],[15,62],[16,69],[20,73],[18,77],[14,77],[11,62],[0,54]],Jt,Me);for(let[He,_e]of[[21,6],[17,71]])Et(0,_e,0,He,2,T,Me).rotation.x=Yr;rt([[18,58,0],[37,61,0],[37,45,0],[24,31,0]],3,g,Me)}let Kt=u(-39,529,4,zt);s(0,13,0,25,20,26,S,Kt),s(0,27,0,28,28,7,S,Kt);for(let H=0;H<13;H++){let _t=i(18*Math.cos(H*2.4),32+H%3*6,14*Math.sin(H*2.4),13,19,8,H%2?3371082:8492342,Kt);_t.rotation.z=1.6*Math.cos(H*2.4)}for(let H=0;H<7;H++)i(-14-H*5,31-H*H*2,13+H*7,10,13,8,6323764,Kt).rotation.z=-.62;let me=u(4,272,8,zt);ot(0,0,0,[[0,0],[19,0],[20,5],[42,17],[46,28],[39,26],[33,20],[0,12]],A,me),Et(0,28,0,45,2,g,me).rotation.x=Yr;for(let H=0;H<6;H++){let _t=2*xi*H/5,Ot=H===5?0:25*Math.cos(_t),ce=H===5?0:23*Math.sin(_t),Me=H===5?49:31;i(Ot,Me,ce,15,12,13,16760084,me).rotation.z=H*.6,i(Ot+7,Me+9,ce,11,4,6,5603645,me).rotation.z=.51}let ve=Z("supper",667,204,125,118);for(let H of[1266,1582]){let _t=u(H,0,-129);ot(0,0,0,[[0,0],[24,0],[29,9],[39,56],[45,60],[45,69],[34,69],[0,35]],S,_t);for(let Ot of[-.65,.44])r(1,108,5,132,112,ve,_t).rotation.y=Ot}for(let[H,_t]of[[667,133],[966,120]]){e(H,204,-76,_t,51,43,S);for(let Ot=0;Ot<3;Ot++){let ce=r(H+(Ot-1)*38,247+Ot%2*9,-68+Ot*4,75,61,ve);ce.rotation.z=Ot*.32-.24}}let dn=3367473;rt([[1312,357,27],[1353,483,29],[1468,528,30],[1577,523,38],[1645,438,31]],3.5,dn);for(let H=0;H<35;H++){let _t=xi*(H+.1)/35,Ot=1486+173*Math.cos(_t),ce=355+183*Math.sin(_t),Me=i(Ot,ce,31,23,11,9,H%2===0?dn:6390577);Me.rotation.z=_t+(H%2?1:-1),H%5===1&&(r(Ot,ce,43,60,53,ve).rotation.z=_t-.7)}return(H,_t,Ot,ce,Me=-99)=>{let{p:He,s:_e}=H;Y.visible=!_e.cloth;let en=!_e.broadcastDone;fe.visible=en;let Ye=134;V.visible=!_e.cloth,V.rotation.y=Math.atan2(ce.position.x-759,ce.position.z-Ye),V.position.y=Math.sin(_t*2),Nt.visible=!_e.plates&&!_e.set&&!!He.hello,nt.position.x=He.crust?744:He.hello?D_(718,981,_e.reduced?0:em(1-(H.t-Ot)*1.8)):981,nt.scale.x=He.crust?.73:1,yt.visible=!!He.hello;let ti=_e.reduced?0:Math.sin(xi*em((H.t-Me)*1.4));Lt.pose(ti,_e.shoe),ct[0].position.x=785+(en?Math.sin(_t*1.6)*4:0),q.position.y=50-40*(_t*1.2%1)**3,q.visible=!_e.reduced&&_t*1.2%1>.5,$t.forEach((li,Jn)=>{let Wn=(_t*.44+Jn/6)%1;li.position.set(Math.sin(_t+Jn)*12+(Jn%2?15:-15),72+Wn*89,8),li.material.opacity=.44*Math.sin(xi*Wn)})}}var Wd=n=>640+(n-625)*3.2,im=n=>625+(n-640)/3.2,Zc=[{x:0,z:0,nx:0,nz:1,clearance:400},{x:-370,z:890,nx:1,nz:0,clearance:214},{x:2042,z:890,nx:-1,nz:0,clearance:214},{x:836,z:1790,nx:0,nz:-1,clearance:375}],xa=.515,Uf=Math.sqrt(1-xa*xa);function sm(n,t){return-Math.sin(t)*n.nx-Math.cos(t)*n.nz<xa}function rm(n,t,e){let i=Math.cos(e),s=Math.sin(e),r=1190,o=.39*((836-n)*i+(t-895)*s);for(let h of Zc){let u=-s*h.nx-i*h.nz;if(u<=0||u>=Uf)continue;let f=i*h.nx-s*h.nz,d=(n-h.x)*h.nx+(t-h.z)*h.nz,l=(h.clearance+r*xa-d)/Uf,p=Math.min(1,u/xa,(Uf-u)/(Uf-xa)),b=l-o*Math.sign(f);o+=Math.sign(f)*Math.max(0,b)*p*p*(3-2*p)}o=Math.max(-461,Math.min(461,o));let a=n+o*i,c=t-o*s;return{x:a+s*r,y:479,z:c+i*r,aimX:a,aimY:181,aimZ:c}}var N_={limonaia:{center:180,plant:["cypress"],bounds:[-332,154,351,702],depth:264},porto:{center:401,plant:["cypress"],bounds:[260,119,310,620],depth:291},garden:{center:348,plant:["lemon",0,516,507,505],bounds:[-224,515,309,308],depth:165}};function om({mesh:n,tex:t},e,i,s){let{center:r,plant:o,bounds:a,depth:c}=N_[s],h=new gn({uniforms:{landscape:{value:t(s)},center:{value:r},plant:{value:t(...o)},bounds:{value:new Qe(...a)},depth:{value:c}},vertexShader:`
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
      }`}),u=n(new ne(i,334),0,368,25,h,e);u.castShadow=u.receiveShadow=!1}function am(n,t,e,i,s){let{box:r,mat:o,tex:a,plane:c,ball:h,group:u,contact:f,cyl:d,surface:l}=n,p=o(16770247,a("booth",381,507,781,73)),b=o(11396059,a("booth",397,38,774,423)),m=o(15178061,null,{metalness:.18,roughness:.39}),x=16771517,_=16761192,y=4596001,v=2578784,w=(...rt)=>o(16777215,a(...rt));function M(rt,gt,K,X,at,j,...xt){return c(gt,K,X,at,j,o(16777215,a(...xt),{alphaTest:.41,side:ge}),rt)}function S(rt,gt,K,X,at,j=0){let xt=j===1,wt=j===2,Ut=u(gt,K,X,rt);Ut.scale.setScalar(at/(xt?204:94));let qt=wt?g("lemon",1191,308,185,150,2):g("lemon",701,367,133,117,2),It=[[15,0],[19,2],[19,6],[27,18],[29,28],[27,36],[21,43],[23,46],[23,49],[19,49],[19,44]];n.mesh(new wn(It.map(([P,J])=>new Dt(P,J)),32),0,0,0,o(16777215,qt),Ut),d(0,47,0,23.6,23.6,3,wt?2251142:10567198,Ut),d(0,49,0,19,19,1,4792601,Ut),xt&&(d(0,88,0,3,5,80,p,Ut).rotation.z=.035);let pt=xt?a("bloom",0,70,618,500):a("bloom",wt?625:0,630,619,624),Y=o(16777215,pt,{alphaTest:.39,side:ge});for(let P=0;P<5;P++){let J=P*Math.PI*2/5,tt=Math.sin(J),Mt=Math.cos(J),Q=u(16*tt,(xt?134:66)+P%2*5,16*Mt,Ut);Q.rotation.y=J,c(0,0,0,xt?112:75,xt?106:44,Y,Q).rotation.x=-.32,xt&&h(3,1,13,8,11,8,16757275,Q)}c(0,xt?168:79,0,xt?110:62,xt?106:63,Y,Ut).rotation.x=-1.19}function g(rt,gt,K,X,at,j){let xt=a(rt,gt,K,X,at);return xt.wrapS=Sn,xt.repeat.x=j,xt}let T=g("stone",636,5,610,612,3),A=o(t?16763827:16772555,T),C=o(t?12975346:16767395,g("booth",t?417:71,t?51:614,t?418:656,t?344:204,12)),R=o(16773591,g("stone",633,634,611,611,65)),N=l(64,256,rt=>{let gt=rt.createLinearGradient(0,0,0,256);for(let[K,X]of[[0,"#38101aa8"],[.15,"#30151f32"],[.56,"#fff0ca00"],[.89,"#7128232d"],[1,"#240d20a8"]])gt.addColorStop(K,X);rt.fillStyle=gt,rt.fillRect(0,0,64,256)}),B=new Se({map:N,transparent:!0,depthWrite:!1});for(let rt of[e,i,s]){let gt=u(rt===s?0:rt===e?-746:746,0,0,rt);r(0,480,-14,3272,960,28,A,gt).castShadow=!1,r(0,67,4,3272,134,8,C,gt).castShadow=!1,t||(c(0,154,5,3272,50,R,gt).castShadow=!1);let K=t?136:183;for(let[X,at,j,xt]of[[10,20,16,y],[22,4,19,m],[K-5,16,16,p],[K+4,4,19,_],[614,42,25,p],[588,11,22,m]])r(0,X,j/2,3272,at,j,xt,gt).castShadow=!1;c(0,362,10,3272,498,B,gt)}for(let rt of[-1e3,2672])r(rt,488,-31,2e3,976,50,A).castShadow=!1,r(rt,26,-1,2e3,52,14,p);for(let rt of[-48,1720]){r(rt,371,8,85,742,41,p),r(rt,371,30,56,742,8,b);for(let gt of[48,575])r(rt,gt,20,92,9,45,m)}for(let[rt,gt]of[[e,717],[e,-688],[i,-717],[i,688],[s,-874],[s,874]]){r(gt,327,17,54,654,34,p,rt),r(gt,337,36,31,590,5,b,rt);for(let K of[44,568])r(gt,K,22,66,14,42,m,rt)}function F(rt,gt,K,X,at,j){r(gt,K,10,X+38,at+38,23,y,rt),r(gt,K,20,X+29,at+29,12,p,rt),r(gt,K,26,X+16,at+16,6,m,rt),r(gt,K,29,X+8,at+8,4,x,rt),c(gt,K,32,X,at,j,rt)}let z=new Se({transparent:!0,depthWrite:!1,blending:fi,map:l(256,256,rt=>{let gt=rt.createRadialGradient(128,128,8,128,128,127);gt.addColorStop(0,"#ffdd8bb2"),gt.addColorStop(.33,"#ffb34b5c"),gt.addColorStop(1,"#ff873700"),rt.fillStyle=gt,rt.fillRect(0,0,256,256)})});function k(rt,gt,K){let X=u(gt,K,52,rt);r(0,8,-39,32,88,14,p,X),r(0,69,-18,8,8,78,y,X),d(0,50,0,9,9,43,m,X),d(0,37,0,6,32,24,m,X),d(0,0,0,25,18,53,new Se({color:16770988}),X);for(let at of[-1,1])r(at*19,0,13,4,58,5,y,X).rotation.z=-at*.12;d(0,-29,0,22,12,9,m,X),h(0,-41,0,8,11,8,m,X),c(0,6,-31,321,381,z,X),c(0,0,31,148,148,z,X)}function Z(rt,gt,K,X,at){let j=u(gt,0,5,rt);f(0,1,59,K*.85,149,j),r(0,X/2,14,K,X,27,b,j);let xt=[2319223,11946544,13866022,6656590];for(let wt=0;wt<6;wt++){let Ut=(wt-2.5)*K*.147,qt=X*.58+13,It=u(Ut,qt,69,j);It.scale.setScalar(.64+wt*5%4*.055),d(0,27,0,22,21,54,xt[wt%4],It),d(0,58,0,14,22,10,xt[wt%4],It),d(0,66,0,16,16,8,m,It),d(0,30,0,22.5,22.5,24,x,It),d(0,34,0,23,23,3,v,It)}for(let wt=0;wt<9;wt++){let Ut=47+(wt*7+at)%28;r((wt-4)*K*.097,13+Ut/2,64,K*.094,Ut,62,xt[wt%4],j),r((wt-4)*K*.097,10+Ut,96,K*.085,4,2,_,j)}for(let wt of[-1,1]){for(let Ut=0;Ut<4;Ut++){let qt=X*.205+20+Ut*11,It=u(wt*K*.2,qt,64,j);It.rotation.y=.04*Math.sin(Ut*8+wt),r(0,0,0,K*.32,10,60,xt[(Ut+1+wt)%4],It),r(0,0,29,K*.3,7,4,x,It)}S(j,wt*K*.25,X*.342+13,69,87,wt<0?2:0)}S(j,-K*.12,X*.74+13,67,96,2);for(let wt of[-1,1])r(wt*(K/2-3),X/2,49,18,X,98,p,j),r(wt*(K/2-4),X/2,99,5,X,3,m,j);for(let wt of[0,.205,.342,.58,.74,1])r(0,X*wt+6,53,K+22,14,112,p,j),r(0,X*wt+4,110,K+22,3,4,_,j);r(0,X+19,54,K+43,13,121,b,j),M(j,-K*.22,X-24,119,171,134,"lemon",0,516,507,505)}function ht(rt,gt,K,X){let at=u(gt,0,0,rt);r(0,368,13,K+54,374,22,b,at),om(n,at,K,X);for(let j of[-1,1])r(j*(K/2+10),368,36,26,358,42,p,at),r(j*(K/2+1),368,59,6,353,6,_,at),r(j*K*.215,368,36,12,339,17,p,at),r(j*K*.215,368,45,3,339,4,m,at),r(j*(K/2+79),565,43,12,21,29,m,at),h(j*(K/2+95),563,69,12,12,12,_,at);for(let j of[191,545])r(0,j,36,K+82,18,65,p,at);r(0,445,34,K,8,12,p,at),r(0,194,51,K+109,16,114,p,at),r(0,189,107,K+110,5,7,_,at),r(0,563,68,K+186,8,10,m,at);for(let j of[-1,1]){let xt=new ne(1,1,28,19),{position:wt,uv:Ut}=xt.attributes;for(let qt=0;qt<wt.count;qt++){let It=Ut.getX(qt),pt=1-Ut.getY(qt),Y=Math.cos(It*8*Math.PI+pt),P=Math.sin(pt*2.2);wt.setXYZ(qt,j*(K*.5+45*P-18)+(It-.5)*(134-74*P),558-pt*(351+13*(It-.5)*j)+Y*3,74+9*Y)}xt.computeVertexNormals(),n.mesh(xt,0,0,0,o(16771798,a("atelier",j<0?508:1425,75,59,379),{side:ge}),at),r(j*(K*.5+27),315,87,67,9,7,m,at).rotation.z=-j*.16}S(at,-K*.32,202,84,115,0),S(at,K*.32,202,76,92,2),M(at,K*.33,510,61,252,190,"lemon",514,516,490,504)}let vt=l(1024,584,rt=>{let gt=rt.createLinearGradient(0,0,0,548);gt.addColorStop(0,"#ffd78914"),gt.addColorStop(.65,"#ffd78350"),gt.addColorStop(1,"#ffdfa82d"),rt.fillStyle=gt,rt.transform(1,-.071,.59,1,24,91),rt.filter="blur(5px)";for(let K of[0,205,475])for(let X of[0,263])rt.fillRect(K,X,K===205?254:190,X===0?245:202)});function ot(rt,gt,K,X,at){let j=new Se({map:vt,transparent:!0,depthWrite:!1,blending:fi});return c(rt,.66,gt,K,X,j,n.ground).rotation.set(-Math.PI/2,0,at),j}ot(952,994,901,483,Math.PI),t||ot(1309,524,552,526,-Math.PI/2);let Et=ot(760,475,638,380,0);if(t){F(e,513,428,246,166,w("lens")),k(e,287,393);let rt=u(-12,362,21,e);r(0,0,0,414,282,32,p,rt),r(0,0,18,397,265,12,b,rt);for(let[j,xt,wt,Ut,qt,It,pt]of[[-65,17,218,146,.08,26,"rooftops"],[105,29,118,79,-.095,28,"stamp"],[71,-61,156,104,.042,30,"proof"]]){let Y=u(j,xt,It,rt);Y.rotation.z=qt,r(0,0,0,wt+14,Ut+14,2,x,Y),c(0,0,2,wt,Ut,w(pt),Y),h(0,Ut/2,6,5,5,5,m,Y)}Z(e,-444,295,522,1518),F(i,-505,343,275,184,w("card")),k(i,-280,369),F(i,33,410,311,155,w("afterglow")),F(i,55,211,168,110,w("passage"));let gt=u(433,0,91,i);f(0,0,0,252,127,gt);for(let j of[-1,1])for(let xt of[-54,54]){let wt=j*122;d(wt,11,xt,11,11,9,m,gt).rotation.z=Math.PI/2,r(wt,126,xt,12,221,12,p,gt),xt<0&&r(wt,310,xt,12,176,12,p,gt)}r(0,382,-54,260,11,12,p,gt);for(let[j,xt]of["passage","card","stamp","proof"].entries()){let wt=u(0,54+j*53,0,gt);wt.rotation.x=.12,r(0,0,0,251,9,119,p,wt),r(0,1,55,256,13,5,m,wt),r(0,9,0,173,6,98,x,wt),c(0,13,0,163,91,w(xt),wt).rotation.x=-Math.PI/2}for(let[j,xt]of["stamp","proof","passage"].entries()){let wt=(j-1)*76;r(wt,315,-45,72,108,3,x,gt),c(wt,315,-43,64,96,w(xt,412,0,628,941),gt),r(wt,373,-42,9,32,12,m,gt)}S(gt,155,2,59,125,0),ht(s,-60,660,"limonaia"),Z(s,584,321,515,77),k(s,-563,404);let K=u(-66,0,75,s);f(0,1,0,510,168,K),r(0,81,0,700,138,147,b,K),c(0,82,75,690,139,w("atelier",531,525,920,194),K);for(let j of[12,157])r(0,j,0,728,17,167,p,K);for(let j of[-1,1])r(j*349,82,73,11,140,11,m,K);let X=u(-590,0,158,s);for(let j=0;j<3;j++){let xt=u(0,191,0,X);xt.rotation.y=j*Math.PI*2/3;let wt=u(0,0,0,xt);wt.rotation.z=.31,d(0,-99,0,6,4,201,p,wt);for(let Ut of[-187,-88,-8])d(0,Ut,0,7,7,14,m,wt)}d(0,196,0,14,17,19,m,X),d(0,215,0,6,6,24,y,X);let at=u(0,232,0,X);at.rotation.order="YXZ",at.rotation.y=.62,at.rotation.z=1.95,d(0,0,0,19,12,150,m,at),d(0,-85,0,11,9,29,y,at);for(let[j,xt]of[[-97,11],[-71,15],[0,17],[45,20],[77,23]])d(0,j,0,xt,xt,9,_,at);d(0,83,0,18,18,3,v,at),f(-591,0,165,150,81,s),S(s,-735,0,81,145,2)}else{k(e,497,425),Z(e,-406,350,536,77);for(let[gt,K,X]of[[-11,393,142],[172,437,113],[310,329,91],[138,288,79]]){d(gt,K,22,X*.49,X*.53,13,v,e).rotation.x=Math.PI/2,d(gt,K,31,X*.44,X*.45,8,x,e).rotation.x=Math.PI/2;let at=new Mn(X*.39,44);n.mesh(at,gt,K,36,w("stone",640,642,601,601),e)}r(120,222,38,453,14,84,p,e),S(e,1,229,59,93,2),S(e,290,229,59,137,1),ht(i,-202,475,"porto"),k(i,201,412),F(i,442,372,234,156,w("stamp")),S(i,370,0,82,316,1),f(370,1,92,192,115,i),ht(s,0,677,"garden");for(let gt of[-1,1])F(s,gt*628,377,231,154,w(gt<0?"vespers":"proof")),S(s,gt*652,0,102,212,gt<0?2:0),f(gt*652,0,99,166,111,s);let rt=u(0,0,212,s);rt.scale.setScalar(188),Rf({group:rt,own:gt=>gt,touch:[],map:(gt,K)=>a(gt,...K),contact:(gt,K,X,at)=>f(188*gt,0,212+188*K,118*X,128*at,s)},0,0,0)(!1,!1,!1)}return rt=>{Et.opacity=t?rt:.76}}function cm(n){let t=Array.from({length:5},(e,i)=>n("pip",[434*i,0,434,724]));return(e,i,s)=>{let r=Math.round(Math.acos(-Math.sin(i))*4/Math.PI);e.material.map=t[r],e.scale.x=Math.cos(i)<0?-s:s}}var{PI:Gi}=Math;function lm(n){let{root:t,box:e,ball:i,cyl:s,plane:r,tex:o,mat:a,group:c,round:h,mark:u,contact:f,surface:d}=n,l=a(16760404,null,{metalness:.18,roughness:.36}),p=a(16767928,o("booth",89,623,627,173)),b=a(16773337,o("booth",249,514,776,66)),m=a(3234658),x=14584139,_=a(16768963,o("stone",637,7,603,602)),y=(...P)=>a(16777215,o(...P)),v=(...P)=>a(16777215,o(...P),{alphaTest:.4,side:ge});function w(P,J,tt,Mt,Q){s(P,J+Mt/2,tt,10,7,Mt,p,Q);for(let yt of[.09,.83])i(P,J+Mt*yt,tt,12,11,12,x,Q)}e(253,550,-18,506,1100,36,_),e(1124,550,-18,456,1100,36,_),e(701,106,-18,390,212,36,_),e(701,879,-18,390,442,36,_),e(1516,865,-18,328,470,36,_),e(1656,315,-18,32,630,36,_);for(let P of[697,1001])e(836,P,10,1672,27,45,b);e(667,24,14,1334,48,28,p);let M=c(701,212,0);u(740,M,717,430,44);let S=new Se({map:o("marina")});for(let P of[-1,0,1])r(703+P*2124,415,-522,2124,1058,S).scale.x*=P?-1:1;let g=[];for(let P of[-1,1]){e(P*202,223,-20,26,451,116,b,M),e(P*207,223,42,40,467,18,m,M),e(P*215,223,52,7,469,4,x,M);let J=c(P*187,0,4,M);g.push(J),e(-P*93,217,-7,186,434,17,m,J),r(-P*93,217,2,186,432,y("shutters",P<0?151:270,387,114,370),J);for(let Lt=43;Lt<402;Lt+=26)e(-P*93,Lt,4,139,5,9,2775388,J).rotation.x=-.33;for(let Lt of[68,361])e(-P*20,Lt,9,57,10,11,4729114,J);i(-P*171,211,14,6,6,8,l,J);let tt=20,Mt=new ne(92,443,tt,12),Q=Mt.attributes.position;for(let Lt=0;Lt<Q.count;Lt++){let G=Q.getX(Lt),Wt=Q.getY(Lt);Q.setXYZ(Lt,G*(.78+.26*Math.sin(Wt/72))+P*19*Math.cos(Wt/73),Wt+5*Math.sin(G/6),11*Math.sin(G/4+Wt/120))}Mt.computeVertexNormals();let yt=new Ke(Mt,a(16771798,o("atelier",P<0?494:1412,73,73,415),{side:ge}));yt.position.set(P*201,235,76),yt.castShadow=!0,M.add(yt)}e(0,452,38,464,23,79,b,M),e(0,0,14,468,27,144,b,M),e(0,-112,51,419,204,122,m,M),r(0,-106,113,413,181,y("atelier",531,527,913,195),M),e(0,-13,65,447,18,149,b,M),f(695,0,119,355,94);let T=new nr(16768917,0,1060,1.5);T.position.set(666,413,148),t.add(T);let A=c(225,0,0),C=[0,137,242,414,529,669];e(0,334,12,389,668,24,m,A);for(let P of[-1,1])e(P*196,334,63,18,668,126,b,A);for(let P=0;P<C.length;P++){let J=C[P];e(0,J+6,71,410,12,142,b,A)}for(let[P,J]of[[-94,12],[79,12],[100,149],[11,254]])for(let tt=0;tt<5;tt++){let Mt=c(P,J+7+tt*14,79,A);Mt.rotation.y=Math.sin(P+tt)*.09,e(0,0,0,112,14,81,[x,p,m][tt%3],Mt),e(0,0,40,105,10,3,16772032,Mt)}for(let P of[-1,1]){s(106*P,570,79,30,23,58,12145710,A),s(106*P,599,79,32,32,10,x,A);for(let J=0;J<3;J++)r(106*P,623,79,117,72,v("bloom",0,630,619,624),A).rotation.y=J*Math.PI/3}e(12,361,30,101,81,10,b,A),r(12,361,36,93,73,y("lens"),A);for(let P=0;P<12;P++){let J=59+P*21%34;e(-170+16*P,149+J/2,86,15,J,72,[11626295,15119228,2446423,10959398][P%4],A),e(-170+16*P,156+J/2,123,14,4,2,l,A)}for(let P=0;P<4;P++){let J=-100+59*P,tt=[3237907,11217434,16751887,81e3][P];s(J,462,95,20,23,66,tt,A),s(J,498,95,14,21,10,tt,A),s(J,508,95,15,16,11,x,A)}let R=c(426,367,149);s(0,0,0,25,20,62,6369062,R),s(0,0,0,26,21,48,new Se({color:16762218}),R),s(0,45,0,8,32,26,l,R);for(let P of[-1,1])s(P*18,0,16,2,2,58,p,R);let N=new nr(16755526,4700,366,1.43);N.position.set(0,0,48),R.add(N);let B=c(403,503,195);u(470,B,477,460,199),e(0,0,0,440,2,2,15849131,B);for(let P of[-220,220])s(P,94,0,1.7,1.7,188,15849131,B),i(P,0,0,4,4,4,l,B),e(P,188,-85,12,11,196,b,B),i(P,188,0,8,8,8,l,B);let F=Nf(n);for(let P=0;P<6;P++)F.hang(c(-169+P*67,-3,0,B),P===2);let z=c(207,0,262);f(0,0,14,355,211,z);for(let P of[-185,185])for(let J of[-99,99]){let tt=P<0?318:192;w(P,0,J,tt,z),i(P,tt,J,16,21,16,l,z),s(P,tt-22,J,14,14,9,x,z)}e(-187,184,0,19,211,184,p,z),e(-176,226,0,8,106,166,l,z),e(-171,226,0,6,96,157,m,z),r(-167,235,0,142,77,y("vespers"),z).rotation.y=Gi/2,e(-187,290,0,29,12,206,b,z);for(let P of[-82,82])e(-187,182,P,27,180,7,l,z);e(0,71,0,371,43,211,b,z),h(0,114,0,369,60,210,22,16770233,z),h(-128,164,0,101,53,191,25,16772296,z).rotation.z=-.29;let k=r(-81,193,26,145,107,v("nina",185,503,240,161),z);k.rotation.z=1.21;let Z=c(54,0,0,z),ht=d(768,1344,P=>{P.fillStyle="#b2211e",P.fillRect(0,0,768,1344);for(let J=0;J<8;J++)for(let tt=0;tt<14;tt++){let Mt=48+96*J,Q=48+96*tt,yt=(tt+J)%2,Lt=P.createRadialGradient(Mt-7,Q-6,5,Mt,Q,68);if(Lt.addColorStop(0,yt?"#ffd087":"#f96c39"),Lt.addColorStop(1,yt?"#e48542":"#ae201a"),P.fillStyle=Lt,P.fillRect(Mt-47,Q-47,94,94),P.strokeStyle="#ffedb7",P.lineWidth=1.8,P.setLineDash([7,6]),P.strokeRect(Mt-43,Q-43,86,86),!yt){P.fillStyle="#ffedb0";for(let G=0;G<6;G++){let Wt=G*Gi/3+.24;P.beginPath(),P.ellipse(Mt+15*Math.cos(Wt),Q+15*Math.sin(Wt),10,5,Wt,0,2*Gi),P.fill()}P.fillStyle="#fca324",P.beginPath(),P.arc(Mt,Q,6,0,Gi*2),P.fill()}}for(let J=0;J<1344;J++)P.fillStyle=J%3?"#ffe2a513":"#52173712",P.fillRect(0,J,768,1)}),vt=new ne(1,1,80,122),{position:ot,uv:Et}=vt.attributes;for(let P=0;P<ot.count;P++){let J=Et.getX(P),tt=1-Et.getY(P),Mt=247*(J-.5),Q=458*(tt-.5),yt=Math.max(0,Math.abs(Q)-85),Lt=Math.min(yt/30,Gi/2),G=Math.sin(J*Gi*16)*Math.sin(tt*Gi*28),Wt=Math.min(Math.abs(Q),85)+30*Math.sin(Lt),Xt=30*(1-Math.cos(Lt))+Math.max(0,yt-15*Gi),I=14*Math.exp(-((Mt+50)**2+Q**2)/5900);ot.setXYZ(P,Mt,178+I-Xt+1.6*G,Math.sign(Q)*Wt+Math.sin(Lt)*(G+Math.cos(Mt/7)*2.5))}vt.computeVertexNormals(),n.mesh(vt,0,0,0,a(16773846,ht,{side:ge}),Z),h(-104,170,0,46,50,200,21,16769460,Z),h(0,154,0,242,39,198,16,13849897,Z);for(let P of[-120,120]){let J=r(0,77,P,251,70,v("details",18,44,683,198),Z);P<0&&(J.rotation.y=Gi)}for(let P of[-103,103])h(4,52,P,388,13,9,3,x,z);let rt=c(316,248,157);u(270,rt,316,266,174),rt.rotation.y=.14,rt.rotation.x=-.13,e(0,0,0,128,99,13,p,rt),e(0,0,7,118,89,4,l,rt),r(0,0,10,109,78,y("ferry"),rt),e(316,193,108,129,13,135,b);for(let P of[269,363])w(P,0,158,189,t);let gt=c(972,0,236);u(1e3,gt,981,246,243),f(0,0,10,249,154,gt);for(let P of[-127,127])for(let J of[-72,72])w(P,0,J,159,gt);e(0,133,0,273,43,152,p,gt),r(0,133,77,264,40,y("workshop",263,350,281,51),gt),e(0,161,0,312,19,195,b,gt),r(0,171,0,178,129,y("rooftops"),gt).rotation.x=-Gi/2;let K=cm((P,J)=>o(P,...J)),X=r(9,249,7,110,172,a(16777215,null,{alphaTest:.4,side:ge}),gt),at=f(9,171,7,79,38,gt),j=e(89,175,26,74,5,5,16166695,gt);j.rotation.y=-1.35;let xt=o("workshop",866,849,115,116);xt.wrapS=Sn,xt.repeat.x=2;let wt=a(16772045,xt);function Ut(P,J,tt,Mt,Q){let yt=c(J,tt,Mt,P);yt.scale.setScalar(Q),s(0,27,0,19,16,54,wt,yt),s(0,55,0,20,20,4,l,yt),s(0,57,0,16,16,2,p,yt);for(let Lt=0;Lt<6;Lt++){let G=c((Lt-2.5)*3,49,-3+Lt%2*6,yt);G.rotation.z=(2.5-Lt)*.15;let Wt=45+Lt*13%21;s(0,Wt/2,0,2,2,Wt,Lt%2?x:l,G),i(0,Wt+3,0,3,7,3,p,G)}}Ut(A,-109,254,86,1.18),Ut(A,121,254,86,1.06),Ut(gt,118,171,-44,1),e(995,486,8,132,134,17,b),r(995,486,18,114,112,y("atelier",1652,302,91,87)),e(995,355,47,196,19,102,b);for(let P of[941,1002,1058]){let J=P===941?23:P===1002?31:17;i(P,365+J,48,22,J,21,16768963),s(P,372+J*2,48,15,10,18,m),s(P,381+J*2,48,16,16,3,l),s(P,368+J,48,22,22,7,1463158)}let qt=c(1221,0,100);u(1226,qt,1226,324,202),e(0,253,0,217,474,176,m,qt),r(0,253,89,211,464,y("doorway",540,360,446,657),qt);for(let P of[-100,100]){let J=c(Math.sign(P)*109,247,0,qt);J.rotation.y=Math.sign(P)*Gi/2,e(0,0,0,158,401,4,1591113,J);for(let tt of[-1,1])e(tt*71,0,4,6,380,4,11896135,J),e(0,tt*187,4,148,6,4,11896135,J),e(0,tt*93,3,122,163,7,3694686,J);e(P,249,94,12,448,18,b,qt);for(let tt of[-54,54])i(P,19,tt,16,21,16,p,qt)}for(let P of[37,472,494])e(0,P,1,242,16,205,b,qt);for(let P of[-11,11])i(P,228,105,8,8,11,l,qt);f(0,0,42,196,195,qt);let It=c(1496,0,0);u(1486,It,1496,249,13),e(0,325,-421,326,922,36,_,It),e(0,147,-395,171,124,24,p,It),r(0,147,-382,153,109,y("vespers"),It);for(let P of[-1,1])e(154*P,254,-207,21,769,415,_,It),e(145*P,317,22,24,634,78,b,It),e(145*P,311,65,13,606,10,x,It);e(0,625,14,339,47,102,b,It),e(0,645,15,355,17,121,x,It);for(let P=0;P<9;P++){let J=-23*P,tt=-20-P*42;e(0,J-14,tt,287,28,44,b,It),s(113,J+63,tt,5,6,129,p,It),i(113,J+127,tt,8,8,8,l,It)}e(113,47,-164,14,14,399,x,It).rotation.x=-.5,e(0,0,9,286,7,57,b,It);let pt=new nr(16756051,6400,611,1.38);pt.position.set(0,160,-220),It.add(pt);let Y=d(720,432,P=>{P.fillStyle="#94301e",P.fillRect(0,0,720,432);for(let[J,tt,Mt]of[[7,"#ffb854",3],[17,"#502134",10],[28,"#ffdc92",6],[58,"#ec8a42",3],[66,"#ffbe5b",5]])P.strokeStyle=tt,P.lineWidth=Mt,P.strokeRect(J,J,720-J*2,432-J*2);for(let J=45;J<708;J+=30)for(let tt=45;tt<406;tt+=31){P.save(),P.translate(J,tt),P.rotate(Gi/4);let Mt=J<70||J>650||tt<70||tt>362;P.fillStyle=Mt?"#ffdd91":"#ae4928",P.fillRect(-7,-7,14,14),P.restore()}for(let J of[164,360,556]){P.save(),P.translate(J,216),P.rotate(Math.PI/4);for(let[tt,Mt]of[[130,"#f4b351"],[123,"#4d2530"],[113,"#ffdb83"],[105,"#225a59"],[87,"#fbb461"],[76,"#a42b23"]])P.fillStyle=Mt,P.fillRect(-tt/2,-tt/2,tt,tt);P.fillStyle="#ffeab4";for(let tt=0;tt<8;tt++)P.rotate(Math.PI/4),P.beginPath(),P.ellipse(20,0,12,4,0,0,Math.PI*2),P.fill();P.restore()}for(let J=0;J<432;J++)P.fillStyle=J%3?"#ffe2a50c":"#52173728",P.fillRect(0,J,720,1)});return r(579,.35,901,651,389,a(16771794,Y),n.ground).rotation.x=-Gi/2,(P,J,tt,Mt,Q,yt)=>{g[0].rotation.y=Q*1.97,g[1].rotation.y=-Q*1.97,T.intensity=Q*44e3,B.visible=!P.s.down,F.pose(0,!P.p.kick||P.s.shoe),at.visible=X.visible=!P.p.pipGone,X.rotation.y=Math.atan2(Mt.position.x-981,Mt.position.z-243),K(X,X.rotation.y,110),n.spots.get(1e3).set(981,X.visible?246:174,243),j.visible=!P.s.pencil,k.visible=yt>=.58}}var{PI:Yd}=Math,{clamp:hm,lerp:ya}=wi,Jc=1672,$c=941,F_=new Pe,B_=new ne,O_=new Ge(1,20,12);function Xd(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),i);let s=new Nn(i);return s.colorSpace=nn,s.anisotropy=4,s}function z_(n){let t=new Map,e=[];function i(o,a,c,h,u){let f=[o,a,c,h,u].join("/");if(!t.has(f)){let l=function(){let p=n.art(o);if(!p)return!1;if(d.dispose(),h){let b=d.image;b.width=h,b.height=u,b.getContext("2d").drawImage(p,a,c,h,u,0,0,h,u)}else d.image=p;return d.needsUpdate=!0,!0},d=Xd(1,1,()=>{});l()||e.push(l),t.set(f,d)}return t.get(f)}function s(){for(let o=e.length-1;o>=0;o--)e[o]()&&e.splice(o,1)}let r=oa((o,a)=>i(o,...a));return{tex:i,load:s,nina:r}}function k_({tex:n}){let t=new qe,e=new qe,i=new Map,s=new Map,r=(_=16777215,y=null,v={})=>new no({color:_,map:y,roughness:.83,...v});function o(_,y,v,w,M){return y.position.set(v,w,M),(_||t).add(y),y}function a(_,y,v,w,M,S){typeof M=="number"&&(s.has(M)||s.set(M,r(M)),M=s.get(M));let g=o(S,new Ke(_,M),y,v,w);return g.castShadow=g.receiveShadow=!M.transparent&&!M.isMeshBasicMaterial,g}function c(_,y,v,w){return o(w,new qe,_,y,v)}function h(_,y,v,w,M,S,g,T,A){let C=a(_,y,v,w,T,A);return C.scale.set(M,S,g),C}let u=(_,y,v,w,M,S,g,T)=>h(F_,_,y,v,w,M,S,g,T),f=(_,y,v,w,M,S,g,T,A)=>a(new po(w,M,S,3,g),_,y,v,T,A),d=(_,y,v,w,M,S,g,T)=>h(O_,_,y,v,w,M,S,g,T),l=(_,y,v,w,M,S,g)=>h(B_,_,y,v,w,M,1,S,g),p=(_,y,v,w,M,S,g,T)=>a(new Qt(w,M,S,24),_,y,v,g,T),b=new Se({map:Xd(128,128,_=>{let y=_.createRadialGradient(64,64,2,64,64,64);y.addColorStop(0,"#230e22ac"),y.addColorStop(.55,"#2b102c81"),y.addColorStop(1,"#30092200"),_.fillStyle=y,_.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1});function m(_,y,v,w,M,S){let g=l(_,y+1,v,2*w,2*M,b,S);return g.rotation.x=-Yd/2,g}function x(_,y,v,w,M){return y.userData.spot=_,v!==void 0&&i.set(_,new W(v,w,M)),y}return{root:t,ground:e,group:c,tex:n,mat:r,box:u,round:f,ball:d,cyl:p,plane:l,mesh:a,contact:m,mark:x,spots:i,surface:Xd}}function G_(n,t){let e=k_(n),{root:i,ground:s,group:r,tex:o,box:a,plane:c,mat:h,contact:u,spots:f}=e,d=new Li;d.background=new re(16767917),d.add(i,s);let l=new bi(16769201,2.25);l.target.position.set(836,150,170),l.position.set(128,1110,885),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-1160,right:1160,top:920,bottom:-920,near:10,far:3200}),l.shadow.bias=-28e-5,l.shadow.normalBias=.95,l.shadow.radius=3;let p=new Fi(16773613,16755604,1.83);d.add(l,l.target,p);let b=o("pavers");b.wrapS=b.wrapT=Mi,b.repeat.set(4,4);let m=a(836,-12,800,3200,24,3200,h(15588038,b),s);m.castShadow=!1;let x=(t?lm:nm)(e),_=Zc.map(({x:R,z:N,nx:B,nz:F},z)=>{let k=z?new qe:i;return z&&d.add(k),k.position.set(R,0,N),k.rotation.y=Math.atan2(B,F),k}),y=am(e,t,..._.slice(1)),v=r(0,0,0,s),w=u(0,0,0,115,55,v),M=r(0,0,0,v);M.scale.setScalar(172);let S=c(0,0,0,1,1,new Se({alphaTest:.36,side:ge}),M);S.castShadow=!0;let g=Yd/2,T=0;function A(R,N,B,F,z,k,Z,ht,vt){n.load();let{p:ot}=R,Et=!t||!!ot.awake,rt=Wd(ot.y),gt=Math.atan2(F.matrixWorld.elements[8],F.matrixWorld.elements[10]);for(let at=0;at<Zc.length;at++)_[at].visible=sm(Zc[at],gt);y(k),v.visible=Et&&Z<.58;let K=ot.x-v.position.x,X=rt-v.position.z;z?(g=Math.atan2(K,-X),T+=Math.hypot(K,X)/M.scale.x):!t&&!R.s.cloth&&(R.busy||Math.abs(ot.x-761)<93)?g=Math.atan2(759-ot.x,rt-134):ot.y<680&&(g=0),v.position.set(ot.x,0,rt),w.rotation.z=vt,n.nina(S,{x:0,z:0,heading:g,distance:T,walking:z},0,vt),S.material.color.setHex(t&&!ot.open?15058626:16774894),w.scale.x=z?213:170,l.intensity=t?1.18+k*1.25:2.15,p.intensity=t?1.46+k*.58:1.91,x(R,N,B,F,t?k:ht,Z)}function C(R,N){let B=f.get(R)?.clone().project(N);if(B&&Math.abs(B.z)<=1)return B}return{scene:d,marker:C,pose:A,shell:i}}function fm(){let n=document.createElement("canvas"),t=n.getContext("webgl2",{antialias:!0,alpha:!1});if(!t)return null;let e=new Fs({canvas:n,context:t});e.setSize(Jc,$c,!1),e.shadowMap.enabled=!0,e.shadowMap.type=Bi;let i=new cn(33,Jc/$c,5,5500),s=[],r=new ir,o=new vi(new W(0,1,0),0),a,c;function h(f,d,l){if(!a)return null;if(r.setFromCamera(new Dt(f*2/Jc-1,1-d*2/$c),i),a.shell.visible)for(let b of l){let m=a.marker(b[0],i);if(m&&Math.hypot((m.x+1)*Jc/2-f,(1-m.y)*$c/2-d)<26)return{item:b}}if(a.shell.visible)for(let b of r.intersectObject(a.shell)){let m=b.object,x;for(;m&&m.visible;)x??=m.userData.spot,m=m.parent;if(m)continue;let _=l.find(([y])=>y===x);if(_)return{item:_}}let p=r.ray.intersectPlane(o,new W);return p?{x:hm(p.x,75,1580),y:hm(im(p.z),625,784)}:null}function u(f,d,l,p,b,m,x,_,y,v){if(t.isContextLost())return!1;c??=z_(f),a=s[+d]??=G_(c,d);let{p:w,c:M}=f,S=_*_*(3-2*_),g=rm(w.x,Wd(w.y),b);if(i.position.set(ya(g.x,490,S),ya(g.y,384,S),ya(g.z,893,S)),i.lookAt(ya(g.aimX,200,S),ya(g.aimY,188,S),ya(g.aimZ,273,S)),i.updateMatrixWorld(),a.pose(f,l,y,i,m,x,_,v,b),e.render(a.scene,i),M.drawImage(n,0,0),a.shell.visible&&!w.view&&!f.busy&&(!d||w.awake))for(let[T]of p){if(Math.abs(w.x-T)>=110&&!f.keys.has("shift"))continue;let A=a.marker(T,i);if(A)for(let[C,R]of[[12,"#421c27"],[8,"#fff1c9"],[4,"#bd5817"]])M.fillStyle=R,M.beginPath(),M.arc((A.x+1)*Jc/2,(1-A.y)*$c/2,C,0,2*Yd),M.fill()}return!0}return{pick:h,draw:u}}var ns=Math.PI,V_=ns*2,Ff=wi.clamp;function H_(n,t,e,i,s){let r=new Fs({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=new Li,a=new cn(51,1672/941,.065,280);r.setSize(1536,864,!1),r.shadowMap.enabled=!0,r.shadowMap.type=Bi,o.fog=new Xa(10403812,.0108),o.background=new re(5749503);let c=new bi(16772557,2.45);c.position.set(25,24,10),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:94}),c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.023,c.shadow.bias=-31e-5;let h=new Fi(16776191,16365210,1.68);o.add(c,h,c.target);let u=new qe;o.add(u);let f=new qe;o.add(f);let d=707,l=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,p=V=>V[Math.floor(l()*V.length)],b={block:new Pe,globe:new Ge(.5,14,10),tube:new Qt(.5,.5,1,16),cone:new ii(.5,1,16),leaf:new eo(.5,1),ring:new oe(.45,.05,8,24)},m=new mn;m.moveTo(-.5,0),m.lineTo(0,1),m.lineTo(.5,0),m.closePath(),b.roof=new Un(m,{depth:1,bevelEnabled:!1});let x=new Map,_=new Map,y=(V,nt=0,ct=0,Rt=0)=>{let Zt=new qe;return V.add(Zt),Zt.position.set(nt,ct,Rt),Zt},v=new Rn;function w(V,nt,ct,Rt,Zt,q,Nt,mt,Bt,zt=0,Ct=0,Jt=0){let Kt=nt===f;x.has(ct)||x.set(ct,new no({color:ct,roughness:.87}));let me=Kt?v:new Ke(b[V],x.get(ct));if(me.position.set(Rt,Zt,q),me.rotation.set(zt,Ct,Jt),me.scale.set(Nt,mt,Bt),Kt){let ve=V+ct;_.has(ve)||_.set(ve,{type:V,color:ct,items:[]}),me.updateMatrix(),_.get(ve).items.push(me.matrix.clone())}else nt.add(me),me.castShadow=me.receiveShadow=!0;return me}let M=(...V)=>w("block",...V),S=(...V)=>w("globe",...V),g=(...V)=>w("tube",...V),T=(...V)=>w("cone",...V),A=(...V)=>w("leaf",...V),C=(...V)=>w("ring",...V),R=16770734,N=1204069,B=12203300,F=7484958,z=14981678,k=2504251,Z=16775128,ht=new Ke(new Ge(184,64,32),new gn({side:$n,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
      float hash(vec2 x){return fract(sin(dot(x,vec2(42.13,133.3)))*43758.5);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){vec3 v=normalize(dir);float y=max(.0,v.y);
      vec3 col=mix(vec3(1.,.88,.77),vec3(.14,.58,.97),smoothstep(-.12,.24,y));
      vec2 p=v.xz/(y+.07)*1.6;
      float a=.6*noise(p)+.28*noise(2.4*p)+.12*noise(p*5.5);
      col=mix(col,vec3(1.,.975,.925),smoothstep(.53,.71,a)*smoothstep(.01,.15,y));
      gl_FragColor=vec4(col,1.);}`}));o.add(ht);let vt=new Ke(new ne(350,350),new gn({uniforms:{t:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform float t;varying vec3 p;
    void main(){vec3 v=p-cameraPosition;float d=length(v);float q=sin(3.1*p.x+2.*sin(p.z*1.7)+t)*sin(14.*p.z+3.*sin(p.x*1.63)-t*1.7);
    float r=sin(p.z*4.+p.x*1.4+.48*t);
    vec3 blue=mix(vec3(.045,.72,.73),vec3(.045,.38,.74),smoothstep(7.,50.,d)+.12*r);
    blue+=.08*q+smoothstep(.83,1.,q)*vec3(1.,.91,.68);
    blue=mix(blue,vec3(.96,.87,.73),smoothstep(58.,183.,d)*.88);gl_FragColor=vec4(blue,1.);}`}));vt.rotation.x=-ns/2,vt.position.y=-6.3,o.add(vt);function ot(V,nt,ct,Rt){g(f,F,V,nt+Rt*.13,ct,.16,Rt*.26,.16);for(let Zt=0;Zt<3;Zt++)A(f,[1790272,3170874,4748597][Zt],V+Zt*.07,nt+Rt*(.54+Zt*.08),ct,Rt*(.18-Zt*.02),Rt*.8,Rt*.19)}function Et(V,nt,ct,Rt=1){for(let Zt=0;Zt<21;Zt++){let q=l()*V_,Nt=Rt*l()*.45,mt=l()*.32*Rt+.1;A(f,p([2186034,6329394,4550958]),V+Math.sin(q)*Nt,nt+mt*.4,ct+Math.cos(q)*Nt,.27*Rt,mt,.27*Rt),A(f,p([12982596,16728695,16760362,Z]),V+Math.sin(q)*Nt,nt+mt,ct+Math.cos(q)*Nt,.145*Rt,.145*Rt,.145*Rt)}}function rt(V,nt,ct,Rt,Zt,q,Nt=!1){let mt=p([16764035,16756836,16617565,16768920,16772542,15965556]);M(f,mt,V,nt+Zt/2,ct,Rt,Zt,q),w("roof",f,mt,V-Rt/2,nt+Zt,ct,q,q*.234,Rt,0,ns/2);for(let Bt of[-1,1]){if(M(f,B,V,nt+Zt+.23*q/2,ct+Bt*q*.25,Rt+.32,.22,q*.61,Bt*.44),Nt)for(let zt=-Rt/2;zt<Rt/2;zt+=.21)g(f,13984054,V+zt,nt+Zt+.23*q/2+.1,ct+Bt*q*.25,.145,q*.61,.145,ns/2+Bt*.44);for(let zt=1;zt<=Math.min(3,Math.floor(Zt/2.2));zt++){let Ct=nt+Zt+1-zt*2.25,Jt=V+Bt*Rt*.5;M(f,R,Jt,Ct,ct,.15,1.38,.91),M(f,k,Jt+Bt*.08,Ct,ct,.09,1.21,.72);for(let Kt of[-1,1])M(f,N,Jt+Bt*.09,Ct,ct+Kt*.53,.07,1.19,.32)}for(let zt=0;zt<(Nt?3:2);zt++){let Ct=V+Rt*(zt/(Nt?3:2)-(Nt?.333:.25)),Jt=ct+Bt*(q/2+.03);for(let Kt=1;Kt<=Math.min(3,Math.floor(Zt/2.2));Kt++){let me=nt+Zt+1-Kt*2.25;M(f,R,Ct,me,Jt,.91,1.38,.14),M(f,k,Ct,me,Jt+Bt*.09,.72,1.21,.09);for(let ve of[-1,1])M(f,N,Ct+ve*.53,me,Jt+Bt*.11,.32,1.19,.07);Nt&&(M(f,R,Ct,me,Jt+Bt*.15,.04,1.16,.05),M(f,R,Ct,me+.11,Jt+Bt*.15,.78,.04,.05),M(f,F,Ct,me-.62,Jt+Bt*.26,.94,.22,.35),Et(Ct,me-.55,Jt+Bt*.25,.84))}}}}for(let V=0;V<49;V++){let nt=V*2.4,ct=76+25*l(),Rt=6+l()*18;A(f,4548249,Math.cos(nt)*ct,-6,Math.sin(nt)*ct,30+l()*27,Rt,25)}for(let V=0;V<20;V++){let nt=-27+l()*17,ct=-27-l()*16;A(f,13273184,nt,-6,ct,10,5+l()*5,10),nt<-16&&(rt(nt,-4,ct,3,4+l()*4,3),ot(nt+1.6,-3,ct,6))}let gt=-9,K=-36;g(f,R,gt,-3.2,K,5,6,5);for(let V=0;V<5;V++)g(f,V%2?B:Z,gt,.66+V*1.36,K,2.55-V*.18,1.38,2.55-V*.18);g(f,F,gt,6.8,K,2.74,.31,2.74),g(f,16768867,gt,7.46,K,1.43,1.1,1.43);for(let V=0;V<8;V++)g(f,k,gt+.75*Math.sin(V*ns/4),7.47,K+.75*Math.cos(V*ns/4),.07,1.2,.07);T(f,B,gt,8.49,K,2.44,1.16,2.44),S(f,z,gt,9.12,K,.3,.38,.3);for(let V=0;V<11;V++){let nt=-7+l()*51,ct=-14-l()*45;S(f,F,nt,-6.22,ct,3.6,.65,1.15),g(f,F,nt,-4.67,ct,.055,3.45,.055),T(f,V%4===0?16225612:Z,nt+.45,-4.75,ct,1,2.6,.2,0,0,.28),T(f,R,nt-.46,-5.1,ct,1.12,1.98,.18,0,0,-.42)}for(let V=0;V<4;V++)for(let nt=0;nt<9;nt++){let ct=-36+nt*4.55,Rt=-13+V*6.05;ct>-9||(rt(ct,-6.4,Rt,4.24,(V>0?4+1.95*V:2.8)+1.4*l(),4.32),ot(ct-2,-5,Rt+.6,9))}for(let V=0;V<7;V++)rt(-14+V*6,-1,9+l(),5.94,6+l()*4,5,!0);for(let V=0;V<8;V++)rt(16+V*4,-6.4,-10-l()*7,4,4+V*.28+3*l(),4.5);for(let V=0;V<18;V++){let nt=9+3.55*V,ct=-53+Math.sin(V*.48)*2.4,Rt=2.4+3*l();A(f,11827020,nt,-6,ct,8,Rt,10),rt(nt,-6+Rt*.37,ct,3.37,3+l()*3,3.5),V%3===0&&ot(nt+1.55,-5,ct+1.8,6.4),V>2&&V<14&&rt(nt-2,-5,ct-5,3.6,6+l()*4,3.8)}M(f,R,31.5,3,-57,2.3,13,2.3),M(f,Z,31.5,9.5,-57,2.65,.35,2.65),M(f,k,31.5,8.2,-55.84,1.08,1.72,.085),T(f,B,31.5,11,-57,3.4,3,3.4),S(f,z,31.5,12.6,-57,.44,.55,.44);let X=Array.from({length:6},()=>{let V=y(u);return{gull:V,wings:[-1,1].map(nt=>{let ct=y(V);return S(ct,Z,nt*.51,0,0,1.1,.074,.24),S(ct,Z,nt*1.2,-.06,0,.5,.055,.17,0,0,-nt*.27),ct})}}),at=44.4,j=t?at:0,xt=t?26*.305:0;function wt(V,nt){M(f,14459760,V-1,nt-5,0,14,9.91,10.5);for(let ct=0;ct<15;ct++)for(let Rt=0;Rt<20;Rt++)M(f,p([14847073,15111266,15637349,15773308]),V-7.65+Rt*.7,nt-.048,-4.9+ct*.7,.684,.095,.684);for(let ct=0;ct<15;ct++){let Rt=V-8+ct;g(f,R,Rt,nt+.5,-5,.22,1,.22),S(f,R,Rt,nt+.43,-5,.39,.51,.39),ct%7===0&&(M(f,R,Rt,nt+.7,-5,.5,1.4,.55),S(f,R,Rt,nt+1.62,-5,.46,.46,.46))}M(f,R,V-1,nt+1.02,-5,14.2,.22,.46);for(let ct of[-7,5])for(let Rt of[-4.35,4.28]){g(f,N,V+ct,nt+2.1,Rt,.21,4.2,.21);for(let Zt of[.17,3.75,4.1])g(f,z,V+ct,nt+Zt,Rt,.34,.16,.34);M(f,N,V+ct,nt+4.23,0,.34,.29,9.15)}for(let ct=0;ct<10;ct++)M(f,F,V-1,nt+4.38,ct-4.5,12.6,.22,.18);for(let ct=0;ct<76;ct++){let Rt=l()*12.5-7.25,Zt=-4.47+l()*.7,q=l()*.72;A(f,4682027,V+Rt,nt+3.97+q,Zt,1.1,.84,1.4),ct%4===0&&S(f,16761113,V+Rt,nt+3.46+q,Zt,.28,.4,.28),ct%3===0&&Et(V+Rt,nt+3.5+q,Zt+.45,1)}for(let ct of[-6.35,4.35,2.95,-4.98]){let Rt=-4.25+l()*.5;g(f,12076838,V+ct,nt+.38,Rt,.74,.8,.74),g(f,15961418,V+ct,nt+.72,Rt,.88,.2,.88),Et(V+ct,nt+.8,Rt,1.55)}for(let ct of[-7.35,5.36])ot(V+ct,nt,-2.96,5.3),ot(V+ct,nt,3.62,4.9);M(f,N,V-5.8,nt+1.63,-2.1,.15,3.26,.15),M(f,N,V-5.5,nt+3.12,-2.1,.99,.15,.15),g(f,z,V-5.14,nt+2.74,-2.1,.15,.77,.15),T(f,z,V-5.14,nt+2.2,-2.1,.8,.88,.8),g(f,z,V-5.14,nt+1.83,-2.1,.9,.12,.9),S(f,F,V-5.14,nt+1.71,-2.1,.19,.2,.19)}wt(0,0),wt(at,26*.305);let Ut=Math.atan(.305);for(let V of[-1.13,1.13])M(f,k,21,13*.305-.7,V,34,.2,.15,0,0,Ut);for(let V=0;V<43;V++)M(f,F,5+V*.75,(V*.75-3)*.305-.87,0,.22,.23,3.1,0,0,Ut);let qt=y(u,t?34:8,xt,0);M(qt,F,0,-.14,0,4.8,.3,3.4),M(qt,B,0,3.01,0,5.12,.31,3.75),M(qt,R,0,2.77,0,4.84,.25,3.48),g(qt,z,0,3.43,0,.53,.55,.53),S(qt,R,0,3.8,0,.44,.58,.44);for(let V of[-1,1]){M(qt,B,0,.52,V*1.6,4.8,1.04,.18);for(let nt=0;nt<=4;nt++)M(qt,R,-2.34+nt*1.17,1.86,V*1.6,.13,1.69,.16);M(qt,z,0,1.05,V*1.6,4.9,.1,.29);for(let nt of[-1,1])M(qt,B,V*2.33,.53,nt*1.18,.15,1.03,.94),M(qt,R,V*2.33,1.37,nt*.77,.17,2.71,.16),g(qt,z,V*2.46,.51,nt*1.17,.4,.11,.4,0,0,ns/2);M(qt,F,0,.45,V*1.22,4.45,.12,.53)}for(let{type:V,color:nt,items:ct}of _.values()){let Rt=new Is(b[V],x.get(nt),ct.length);ct.forEach((Zt,q)=>Rt.setMatrixAt(q,Zt)),Rt.castShadow=Rt.receiveShadow=!0,f.add(Rt)}_.clear();let It=y(u,j,xt+.011,1),pt=y(It),Y=y(pt,0,1.38,0),P=new Ke(new Mn(1,32),new Se({color:4397358,transparent:!0,opacity:.24,depthWrite:!1}));P.rotation.x=-ns/2,P.scale.set(.32,.23,1),P.position.set(0,-.006,.015),It.add(P);let J=16101252,tt=4596258,Mt=14101789,Q=[],yt=[];S(pt,Z,0,.92,0,.48,.56,.38),g(pt,N,0,.81,0,.5,.44,.4),T(pt,N,0,.846,0,.72,.64,.61),S(pt,N,0,.65,0,.622,.26,.51);for(let V of[-1,1]){let nt=y(pt,V*.139,.615,0);g(nt,J,0,-.24,0,.133,.48,.133),g(nt,Z,0,-.416,0,.15,.187,.15),S(nt,F,0,-.525,.042,.18,.18,.293),Q.push(nt);let ct=y(pt,.25*V,1,0);S(ct,Z,0,-.084,0,.177,.224,.185),g(ct,J,0,-.26,0,.114,.27,.114),S(ct,J,0,-.394,0,.132,.154,.127),yt.push(ct),S(Y,J,V*.345,-.02,0,.12,.165,.12),S(Y,k,V*.129,-.033,.307,.071,.106,.031),S(Y,Z,V*.129+.012,-.006,.325,.026,.03,.012),S(Y,15958632,V*.2,-.105,.251,.117,.059,.03,0,V*.7)}S(Y,J,0,0,0,.714,.668,.68),S(Y,J,0,-.078,.338,.062,.058,.052);for(let V of[-1,1])S(Y,F,V*.023,-.144,.306,.058,.013,.013,0,0,V*.27);S(Y,tt,0,.11,-.072,.825,.704,.772),S(Y,5910056,-.154,.23,.208,.536,.218,.251,.26,-.1,.3);for(let V=0;V<13;V++){let nt=-2.2+V*4.4/12;S(Y,V%3===0?5711910:tt,Math.sin(nt)*.31,-.008,-.305*Math.cos(nt),.229,.64,.19,-.15,0,-.17*Math.sin(nt))}g(pt,Mt,0,1.125,0,.496,.121,.452);let Lt=[0,1].map(V=>{let nt=y(pt,.1*V,1.11,-.19);return S(nt,Mt,0,-.02,-.34,.145,.069,.76),nt});M(pt,14516761,.221,.685,-.17,.322,.264,.174,0,.24,-.12),M(pt,F,.225,.735,-.173,.33,.018,.2,0,.24,-.12),M(pt,F,.04,.938,-.194,.045,.61,.031,0,0,.647),M(pt,z,.225,.714,-.28,.079,.086,.032),It.rotation.y=ns;let G=t?.35:.04,Wt=.19,Xt=null,I=0,E=0,$=-1,it=!1,ft=!1,Vt=new Set(["arrowleft","arrowright","arrowup","arrowdown","a","d","w","s","q","e"]),$t=new W,Tt=document.getElementById("lookHint"),At=matchMedia("(prefers-reduced-motion: reduce)").matches,Gt="WASD to walk \xB7 Q/E or drag to turn";n.onpointerdown=V=>{n.setPointerCapture(V.pointerId),Xt=[V.clientX,V.clientY]},n.onpointermove=V=>{Xt&&(G-=(V.clientX-Xt[0])*5/n.clientWidth,Wt=Ff(Wt+(V.clientY-Xt[1])*3/n.clientHeight,-.09,.76),Xt=[V.clientX,V.clientY])},n.onlostpointercapture=()=>{Xt=null};let fe={key:V=>Vt.has(V),get riding(){return $>=0},ride(){$=0,G=0,Wt=.19,It.visible=!1},update(V,nt){if(ft)return;I+=V,vt.material.uniforms.t.value=At?0:I,X.forEach(({gull:Nt,wings:mt},Bt)=>{let zt=Bt*.36+(At?0:I*.103);Nt.position.set(14+29*Math.sin(zt),4+Bt*.71+Math.sin(zt*4),-32+7*Math.cos(zt+Bt)),Nt.rotation.y=Math.atan2(7*Math.sin(zt+Bt),29*Math.cos(zt)),mt.forEach((Ct,Jt)=>Ct.rotation.z=(Jt?1:-1)*(.24+.25*Math.cos(zt*38)))});let ct=(Nt,mt)=>Number(nt.has(Nt))-Number(nt.has(mt));G+=ct("q","e")*V*1.85;let Rt=It.position,Zt=Math.cos(G),q=Math.sin(G);if($<0){let Nt=ct("d","a")+ct("arrowright","arrowleft"),mt=ct("s","w")+ct("arrowdown","arrowup"),Bt=Math.max(1,Math.hypot(Nt,mt)),zt=(Zt*Nt+q*mt)/Bt,Ct=(Zt*mt-q*Nt)/Bt,Jt=Ff(Rt.x+V*zt*3.65,j-6.96,j+4.8),Kt=Ff(Rt.z+V*Ct*3.65,-3.17,4.34),me=Math.hypot(Jt-Rt.x,Kt-Rt.z);if(me>1e-4){let ce=Math.atan2(zt,Ct)-It.rotation.y;It.rotation.y+=Math.atan2(Math.sin(ce),Math.cos(ce))*Math.min(1,V*15);let Me=Math.floor(E/ns);E+=me*4.16,Math.floor(E/ns)!==Me&&i(),Rt.set(Jt,xt+.011,Kt)}let ve=me>1e-4?1:0;for(let ce=0;ce<2;ce++)Q[ce].rotation.x=ve*Math.sin(E+ce*ns)*.55,yt[ce].rotation.x=-Q[ce].rotation.x*.77,Lt[ce].rotation.x=-.32+.14*ce+.19*ve+(At?0:.092*Math.sin(I*4+ce)),Lt[ce].rotation.y=.43-.21*ce+(At?0:.13*Math.sin(I*3));pt.position.y=Math.abs(Math.sin(E))*.055*ve+(At?0:.009*Math.sin(I*2.6));let dn=Math.hypot(Jt-j+5.14,Kt+2.1)<1.35;dn!==it&&(dn&&s(),Tt.textContent=dn?"The bell carries all the way across Mirella Bay.":Gt,it=dn);let H=Math.cos(Wt),_t=5.15;!t&&q>.01&&(_t=Math.min(_t,(j+5.25-Jt)/(H*q))),t&&q<-.01&&(_t=Math.min(_t,(j-7.74-Jt)/(H*q))),Wt>.1&&(_t=Math.min(_t,2.57/Math.sin(Wt))),Zt>.01&&(_t=Math.min(_t,(5.8-Kt)/(H*Zt))),_t=Math.max(_t,.39);let Ot=1.16+Math.max(0,2.2-_t)*.22;$t.set(Jt,Rt.y+Ot,Kt),a.position.set(Jt+q*H*_t,Rt.y+Ot+Math.sin(Wt)*_t,Kt+Zt*H*_t),It.visible=_t>1.1}else{$+=V;let Nt=Ff($/7,0,1),mt=Nt*Nt*(3-2*Nt),Bt=(t?1-mt:mt)*26;if(qt.position.set(8+Bt,Bt*.305,0),a.position.set(qt.position.x+.585,qt.position.y+1.86,.02),$t.set(a.position.x-q,a.position.y-Math.sin(Wt),a.position.z-Zt),Nt===1){e();return}}a.lookAt($t),ht.position.copy(a.position),c.position.set(a.position.x+25,24+xt,10),c.target.position.set(a.position.x,xt,0),r.render(o,a)},stop(){ft=!0;for(let V of Object.values(b))V.dispose();for(let V of x.values())V.dispose();for(let V of[ht,vt])V.geometry.dispose(),V.material.dispose();f.children.forEach(V=>V.dispose()),P.geometry.dispose(),P.material.dispose(),c.dispose(),r.dispose(),r.forceContextLoss()}};return fe.update(0,new Set),fe}return wm(W_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
